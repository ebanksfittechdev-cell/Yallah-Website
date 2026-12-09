const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '')

// Common alternate spellings, so "shwarma" or "kebab" still find things.
const ALIASES = [
  ['shwarma', 'shawarma'],
  ['schwarma', 'shawarma'],
  ['kebab', 'kabob'],
  ['kebob', 'kabob'],
  ['kofta', 'kafta'],
  ['baklawa', 'baklava'],
  ['babaganoush', 'baba ghanouge'],
  ['baba ganoush', 'baba ghanouge'],
  ['tabouli', 'tabbouleh'],
  ['tabouleh', 'tabbouleh'],
  ['kibbeh', 'kibbee'],
  ['veggie', 'vegetarian'],
  ['soda', 'beverages'],
  ['pop', 'beverages'],
  ['coke', 'coca-cola'],
]

/** Precompute the searchable text for every item in the normalized menu. */
export function buildSearchIndex(menu) {
  return menu.items.order.map((id) => {
    const item = menu.items.byId[id]
    const section = menu.sections.byId[item.section]
    return {
      item,
      section,
      name: norm(item.name),
      hay: norm(
        [item.name, section.title, item.desc ?? '', item.tags.join(' '), item.tags.includes('veg') ? 'vegetarian' : ''].join(' '),
      ),
    }
  })
}

/** Subsequence match score: higher is better, -1 means no match. */
function fuzzy(needle, hay) {
  let score = 0
  let hi = 0
  let streak = 0
  for (const ch of needle) {
    const found = hay.indexOf(ch, hi)
    if (found === -1) return -1
    streak = found === hi ? streak + 1 : 0
    score += 1 + streak * 2 - Math.min(found - hi, 6) * 0.2
    if (found === 0 || hay[found - 1] === ' ') score += 3
    hi = found + 1
  }
  return score
}

export function searchIndex(index, raw, limit = 12) {
  let q = norm(raw.trim())
  if (!q) return []
  for (const [from, to] of ALIASES) q = q.replaceAll(from, to)
  const words = q.split(/\s+/).filter(Boolean)

  const scored = []
  for (const e of index) {
    let total = 0
    let ok = true
    for (const w of words) {
      let s
      if (e.name.includes(w)) s = 40 + (e.name.startsWith(w) ? 20 : 0)
      else if (e.hay.includes(w)) s = 18
      else s = fuzzy(w, e.name)
      if (s < w.length * 0.6) {
        ok = false
        break
      }
      total += s
    }
    if (ok) scored.push({ item: e.item, section: e.section, score: total })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit)
}
