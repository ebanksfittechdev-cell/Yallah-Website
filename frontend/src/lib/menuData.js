// Loads the raw menu tables and turns them into the normalized state the app reads.
//
// raw tables (the Google Sheet when its links are set in .env, otherwise src/data/*.js):
//   sections: [{ id, nav, title, kicker, note, art }]            always from src/data/sections.js
//   items:    [{ id, section, name, desc, prices, tags, art, serves, featured, available }]
//   options:  [{ id, appliesTo: { section } | { item }, label, type, choices, showIf }]
//   info:     { name, phone, address, hours, ... }                 see src/data/info.js
//
// normalized state (see normalizeMenu):
//   sections.byId / sections.order, items.byId / items.order, optionGroups.byId, info, derived

import { INFO } from '../data/info.js'
import { parseCsv } from './csv.js'
import { rowsToInfo, rowsToItems, rowsToOptions } from './sheet.js'

const KNOWN_TAGS = new Set(['veg', 'chicken', 'beef', 'shrimp', 'spicy'])

// Published-to-web CSV links, one per tab (see SHEET-SETUP.md). Unset = use the local file.
const ENV = import.meta.env ?? {}
const SHEET = {
  items: ENV.VITE_SHEET_ITEMS_CSV,
  options: ENV.VITE_SHEET_OPTIONS_CSV,
  info: ENV.VITE_SHEET_INFO_CSV,
}
const CACHE_KEY = 'yallah-sheet-v1:'

/**
 * One tab's rows: fresh from the sheet, else the last copy that loaded, else null (use local data).
 * A tab that fails never breaks the page.
 */
async function sheetRows(tab, problems) {
  const url = SHEET[tab]
  if (!url) return null
  try {
    const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    // An unpublished sheet answers with a Google sign-in page instead of CSV.
    if (/^\s*</.test(text)) throw new Error('got a web page, not CSV. Is the tab published to the web as CSV?')
    const rows = parseCsv(text)
    try {
      localStorage.setItem(CACHE_KEY + tab, text)
    } catch {
      /* storage full or blocked, fine */
    }
    return rows
  } catch (err) {
    let cached = null
    try {
      cached = localStorage.getItem(CACHE_KEY + tab)
    } catch {
      /* storage blocked */
    }
    problems.push(`Sheet tab "${tab}" didn't load (${err.message}); using ${cached ? 'the last copy that did' : 'the built-in menu'}`)
    return cached ? parseCsv(cached) : null
  }
}

/** Fetch the raw tables: sheet tabs where configured, local files for the rest. */
export async function loadMenu() {
  const problems = []
  const [{ SECTIONS }, itemRows, optionRows, infoRows] = await Promise.all([
    import('../data/sections.js'),
    sheetRows('items', problems),
    sheetRows('options', problems),
    sheetRows('info', problems),
  ])
  const items = itemRows ? rowsToItems(itemRows) : (await import('../data/items.js')).ITEMS
  const options = optionRows ? rowsToOptions(optionRows) : (await import('../data/options.js')).OPTIONS
  const info = infoRows ? rowsToInfo(infoRows, INFO, (msg) => problems.push(msg)) : INFO
  return { sections: SECTIONS, items, options, info, problems }
}

export const knownPrices = (item) => item.prices.map((p) => p.price).filter((p) => p != null)
export const minPrice = (item) => {
  const ps = knownPrices(item)
  return ps.length ? Math.min(...ps) : null
}

/** Validate the raw tables and index them by id. Bad rows are warned about and skipped. */
export function normalizeMenu(raw) {
  const problems = [...(raw.problems ?? [])]
  const warn = (msg) => problems.push(msg)

  // ---- sections ----
  const sections = { byId: {}, order: [] }
  for (const row of raw.sections) {
    if (!row?.id || !row.title) {
      warn(`Section skipped, it needs an id and a title: ${JSON.stringify(row)}`)
      continue
    }
    if (sections.byId[row.id]) {
      warn(`Duplicate section id "${row.id}", kept the first one`)
      continue
    }
    sections.byId[row.id] = { ...row, nav: row.nav || row.title, itemIds: [], optionGroupIds: [] }
    sections.order.push(row.id)
  }

  // ---- items ----
  const items = { byId: {}, order: [] }
  for (const row of raw.items) {
    const label = row?.id ?? row?.name ?? '(no id)'
    if (!row?.id || !row.name) {
      warn(`Item skipped, it needs an id and a name: ${label}`)
      continue
    }
    if (row.available === false) continue // hidden on purpose (sold out / off the menu)
    if (items.byId[row.id]) {
      warn(`Duplicate item id "${row.id}", kept the first one`)
      continue
    }
    const section = sections.byId[row.section]
    if (!section) {
      warn(`Item "${row.id}" skipped: section "${row.section}" doesn't exist`)
      continue
    }
    const prices = (row.prices ?? []).filter((p) => {
      const ok = p && (p.price === null || (typeof p.price === 'number' && Number.isFinite(p.price)))
      if (!ok) warn(`Item "${row.id}": bad price ${JSON.stringify(p)} ignored (prices must be numbers or null)`)
      return ok
    })
    if (!prices.length) {
      warn(`Item "${row.id}" skipped: it has no valid price`)
      continue
    }
    const tags = (row.tags ?? []).filter((t) => {
      if (!KNOWN_TAGS.has(t)) warn(`Item "${row.id}": unknown tag "${t}" ignored`)
      return KNOWN_TAGS.has(t)
    })
    items.byId[row.id] = {
      ...row,
      prices,
      tags,
      art: row.art || section.art, // resolved here so components never need the section for it
      optionGroupIds: [],
    }
    items.order.push(row.id)
    section.itemIds.push(row.id)
  }

  // ---- option groups ----
  const optionGroups = { byId: {} }
  for (const row of raw.options) {
    if (!row?.id || !row.choices?.length) {
      warn(`Option group skipped, it needs an id and choices: ${row?.id ?? '(no id)'}`)
      continue
    }
    if (optionGroups.byId[row.id]) {
      warn(`Duplicate option group id "${row.id}", kept the first one`)
      continue
    }
    const target = row.appliesTo?.section
      ? sections.byId[row.appliesTo.section]
      : row.appliesTo?.item
        ? items.byId[row.appliesTo.item]
        : null
    if (!target) {
      warn(`Option group "${row.id}" skipped: appliesTo ${JSON.stringify(row.appliesTo)} doesn't match anything`)
      continue
    }
    const choices = row.choices.map((c) => {
      if (typeof c.price === 'number' && Number.isFinite(c.price)) return c
      warn(`Option group "${row.id}": choice "${c.label}" has a bad price ${JSON.stringify(c.price)}, treated as free`)
      return { ...c, price: 0 }
    })
    optionGroups.byId[row.id] = { ...row, choices, type: row.type === 'multi' ? 'multi' : 'single' }
    target.optionGroupIds.push(row.id)
  }
  for (const g of Object.values(optionGroups.byId)) {
    if (g.showIf && !optionGroups.byId[g.showIf.group]) {
      warn(`Option group "${g.id}": showIf points at missing group "${g.showIf.group}", always shown instead`)
      delete g.showIf
    }
  }

  // ---- derived ----
  const allItems = items.order.map((id) => items.byId[id])
  const derived = {
    priceCeiling: Math.ceil(Math.max(0, ...allItems.flatMap(knownPrices))),
    featuredIds: allItems.filter((i) => i.featured).map((i) => i.id),
    comboIds: allItems.filter((i) => i.serves > 0 && knownPrices(i).length).map((i) => i.id),
  }

  if (problems.length) console.warn(`Menu data: ${problems.length} problem(s)\n- ${problems.join('\n- ')}`)

  return { sections, items, optionGroups, info: raw.info ?? INFO, derived, problems }
}
