// Converts Google Sheet rows (from parseCsv) into the raw tables normalizeMenu accepts,
// and back again (used to generate sheet-template/*.csv).
//
// Items tab:   id | section | name | description | size 1 | price 1 | size 2 | price 2 | size 3 | price 3
//              | tags | icon | serves | featured | available
// Options tab: group | section | item | question | type | choice | price | hide on order | show if
//              (one row per choice; rows sharing a group form one question)
// Info tab:    field | value

import { formatClock } from './hours.js'

const YES = new Set(['yes', 'y', 'true', 'x', '1', '✓'])
const NO = new Set(['no', 'n', 'false', '0'])
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
const SIZES = [1, 2, 3]

export const ITEM_COLUMNS = ['id', 'section', 'name', 'description', 'size 1', 'price 1', 'size 2', 'price 2', 'size 3', 'price 3', 'tags', 'icon', 'serves', 'featured', 'available']
export const OPTION_COLUMNS = ['group', 'section', 'item', 'question', 'type', 'choice', 'price', 'hide on order', 'show if']
export const INFO_COLUMNS = ['field', 'value']

export const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const yes = (v) => YES.has(String(v ?? '').trim().toLowerCase())
const no = (v) => NO.has(String(v ?? '').trim().toLowerCase())

/** "$12.99" -> 12.99, "" -> null. Anything unreadable comes back as the original text so validation can flag it. */
export function parsePrice(v) {
  const s = String(v ?? '').trim()
  if (!s) return null
  const n = Number(s.replace(/[$,\s]/g, ''))
  return Number.isFinite(n) ? n : s
}

// ---------------------------------------------------------------- items

export function rowsToItems(rows) {
  return rows
    .filter((r) => r.name || r.id)
    .map((r) => {
      const prices = SIZES.map((n) => ({ label: r[`size ${n}`], price: parsePrice(r[`price ${n}`]) }))
        .filter((p) => p.label || p.price != null)
        .map((p) => (p.label ? p : { price: p.price }))
      const item = {
        id: r.id || `${r.section}-${slug(r.name)}`,
        section: r.section,
        name: r.name,
        prices,
      }
      if (r.description) item.desc = r.description
      if (r.tags) item.tags = r.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
      if (r.icon) item.art = r.icon.trim().toLowerCase()
      if (Number(r.serves) > 0) item.serves = Number(r.serves)
      if (yes(r.featured)) item.featured = true
      if (no(r.available)) item.available = false
      return item
    })
}

export function itemsToRows(items) {
  return items.map((i) => {
    const row = {
      id: i.id,
      section: i.section,
      name: i.name,
      description: i.desc ?? '',
      tags: (i.tags ?? []).join(', '),
      icon: i.art ?? '',
      serves: i.serves ?? '',
      featured: i.featured ? 'yes' : '',
      available: i.available === false ? 'no' : 'yes',
    }
    i.prices.forEach((p, n) => {
      row[`size ${n + 1}`] = p.label ?? ''
      row[`price ${n + 1}`] = p.price ?? ''
    })
    return row
  })
}

// ---------------------------------------------------------------- options

export function rowsToOptions(rows) {
  const groups = new Map()
  for (const r of rows) {
    if (!r.group) continue
    let g = groups.get(r.group)
    if (!g) {
      g = { id: r.group, appliesTo: null, label: '', type: 'single', choices: [], showIfGroup: '' }
      groups.set(r.group, g)
    }
    // Group-level columns only need filling on the group's first row; later rows may repeat them.
    if (!g.appliesTo && r.item) g.appliesTo = { item: r.item }
    if (!g.appliesTo && r.section) g.appliesTo = { section: r.section }
    if (!g.label && r.question) g.label = r.question
    if (r.type) g.type = /^(any|multi|many|several)/i.test(r.type) ? 'multi' : 'single'
    if (!g.showIfGroup && r['show if']) g.showIfGroup = r['show if']
    if (r.choice) {
      let id = slug(r.choice) || `choice-${g.choices.length + 1}`
      while (g.choices.some((c) => c.id === id)) id += '-2'
      const choice = { id, label: r.choice, price: parsePrice(r.price) ?? 0 }
      if (yes(r['hide on order'])) choice.silent = true
      g.choices.push(choice)
    }
  }
  // "show if" names another group: this one appears once that group moves off its first choice.
  return [...groups.values()].map(({ showIfGroup, ...g }) => {
    if (!g.label) g.label = g.id
    const target = groups.get(showIfGroup)
    if (showIfGroup) g.showIf = { group: showIfGroup, not: target?.choices[0]?.id ?? '' }
    return g
  })
}

export function optionsToRows(options) {
  return options.flatMap((g) =>
    g.choices.map((c, n) => ({
      group: g.id,
      section: n === 0 ? (g.appliesTo.section ?? '') : '',
      item: n === 0 ? (g.appliesTo.item ?? '') : '',
      question: n === 0 ? g.label : '',
      type: n === 0 ? (g.type === 'multi' ? 'any' : 'one') : '',
      choice: c.label,
      price: c.price,
      'hide on order': c.silent ? 'yes' : '',
      'show if': n === 0 ? (g.showIf?.group ?? '') : '',
    })),
  )
}

// ---------------------------------------------------------------- info

/** "11 AM", "11:30am", "8pm", "20:00", "noon" -> minutes since midnight (null if unreadable). */
function parseTime(s) {
  const t = s.trim().toLowerCase()
  if (t === 'noon') return { minutes: 720, meridiem: true }
  if (t === 'midnight') return { minutes: 1440, meridiem: true }
  const m = t.match(/^(\d{1,2})(?::(\d{2}))?\s*(a|p)?\.?m?\.?$/)
  if (!m) return null
  let h = Number(m[1])
  const min = Number(m[2] ?? 0)
  if (h > 23 || min > 59) return null
  if (m[3] === 'p' && h < 12) h += 12
  if (m[3] === 'a' && h === 12) h = 0
  return { minutes: h * 60 + min, meridiem: Boolean(m[3]) }
}

/** "11 AM - 8 PM" -> { open: 660, close: 1200 }; "closed" -> { open: null, close: null }; unreadable -> null. */
export function parseHours(text) {
  const t = String(text ?? '').trim()
  if (!t || /^closed$/i.test(t)) return { open: null, close: null }
  const parts = t.split(/\s*(?:-|–|—|\bto\b)\s*/i)
  if (parts.length !== 2) return null
  const open = parseTime(parts[0])
  const close = parseTime(parts[1])
  if (!open || !close) return null
  let closeMin = close.minutes
  // Closing at "12 AM" / "0:00" means midnight at the end of the day.
  if (closeMin === 0) closeMin = 1440
  // "11-8" with no am/pm: the close must be in the evening.
  if (closeMin <= open.minutes && !close.meridiem) closeMin += 720
  if (closeMin <= open.minutes) return null
  return { open: open.minutes, close: closeMin }
}

const formatHours = (h) => (h.open == null ? 'closed' : `${formatClock(h.open)} - ${formatClock(h.close)}`)

/**
 * Info rows over the defaults from src/data/info.js. Blank or unreadable values keep the default.
 * `warn` receives a message for anything that couldn't be read.
 */
export function rowsToInfo(rows, defaults, warn = () => {}) {
  const v = {}
  for (const r of rows) {
    const key = String(r.field ?? '').trim().toLowerCase().replace(/\s+/g, ' ')
    if (key && r.value) v[key] = r.value.trim()
  }
  const info = { ...defaults, hours: defaults.hours.map((h) => ({ ...h })) }

  if (v.name) info.name = v.name
  if (v.tagline) info.tagline = v.tagline
  if (v.phone) {
    const digits = v.phone.replace(/\D/g, '')
    info.phone = v.phone
    info.phoneHref = `tel:+${digits.length === 10 ? `1${digits}` : digits}`
  }
  if (v['address line 1'] || v['address line 2']) {
    info.address = [v['address line 1'] ?? defaults.address[0], v['address line 2'] ?? defaults.address[1]].filter(Boolean)
    info.mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address.join(' ')).replace(/%20/g, '+')}`
  }
  if (v['order online']) {
    const url = /^https?:\/\//i.test(v['order online']) ? v['order online'] : `https://${v['order online']}`
    info.orderOnline = url
    info.orderOnlineLabel = url.replace(/^https?:\/\//i, '').replace(/\/$/, '')
  }
  if (v.instagram) {
    const handle = v.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/\/.*$/, '')
    info.instagram = { handle, href: `https://www.instagram.com/${handle}` }
  }
  if (v.facebook) {
    const href = /^https?:\/\//i.test(v.facebook) ? v.facebook : `https://www.facebook.com/${v.facebook.replace(/^@/, '')}`
    info.facebook = { ...defaults.facebook, href }
  }
  if (v['delivery apps']) info.delivery = v['delivery apps'].split(',').map((s) => s.trim()).filter(Boolean)

  DAYS.forEach((day, d) => {
    if (!(day in v)) return
    const h = parseHours(v[day])
    if (h) Object.assign(info.hours[d], h)
    else warn(`Info: couldn't read ${day} hours "${v[day]}" (try "11 AM - 8 PM" or "closed"), kept ${formatHours(defaults.hours[d])}`)
  })
  return info
}

export function infoToRows(info) {
  return [
    { field: 'phone', value: info.phone },
    { field: 'address line 1', value: info.address[0] },
    { field: 'address line 2', value: info.address[1] ?? '' },
    { field: 'order online', value: `https://${info.orderOnlineLabel}` },
    { field: 'instagram', value: info.instagram.handle },
    { field: 'facebook', value: info.facebook.href },
    { field: 'delivery apps', value: info.delivery.join(', ') },
    ...DAYS.map((day, d) => ({ field: day, value: formatHours(info.hours[d]) })),
  ]
}
