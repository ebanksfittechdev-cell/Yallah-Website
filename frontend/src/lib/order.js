// Pure order math. `groups` is the resolved list of option groups for an item
// (section groups + the item's own), from useMenu().groupsFor(item.id).

// How each section's items read on an order ("Chicken Shawarma" -> "Chicken Shawarma Bowl").
const SUFFIX = {
  bowls: ['Bowl', /bowl/i],
  wraps: ['Wrap', /wrap|sandwich/i],
  dinners: ['Dinner', /dinner/i],
  sides: ['(side)', /\(side\)|fries|wheat|rice|garlic|dressing|potatoes/i],
  salads: ['Salad', /salad/i],
}

export function lineName(item) {
  const [suffix, skip] = SUFFIX[item.section] ?? ['', null]
  if (!suffix || (skip && skip.test(item.name))) return item.name
  return `${item.name} ${suffix}`
}

export const visibleGroups = (groups, picks) =>
  groups.filter((g) => !g.showIf || (picks[g.showIf.group] && picks[g.showIf.group] !== g.showIf.not))

/** Starting selections: first choice of every single-choice group, nothing ticked in multi groups. */
export function defaultPicks(groups) {
  const picks = {}
  for (const g of groups) picks[g.id] = g.type === 'single' ? g.choices[0].id : []
  return picks
}

export function needsChoices(item, groups) {
  return item.prices.length > 1 || groups.length > 0 || item.prices[0].price == null
}

/** Price of one unit given a size index and option picks (null when the base price is unknown). */
export function unitPrice(item, groups, sizeIndex, picks) {
  const base = item.prices[sizeIndex]?.price
  if (base == null) return null
  let total = base
  for (const g of visibleGroups(groups, picks)) {
    const chosen = g.type === 'single' ? [picks[g.id]] : picks[g.id] ?? []
    for (const c of g.choices) if (chosen.includes(c.id)) total += c.price
  }
  return Math.round(total * 100) / 100
}

/** Order line for the given selections. Lines with identical selections merge. */
export function buildLine(item, groups, sizeIndex = 0, picks = defaultPicks(groups), qty = 1) {
  const choices = []
  const keyParts = [item.id, sizeIndex]
  for (const g of visibleGroups(groups, picks)) {
    const chosen = g.type === 'single' ? [picks[g.id]] : [...(picks[g.id] ?? [])].sort()
    keyParts.push(`${g.id}=${chosen.join('+')}`)
    for (const c of g.choices) {
      if (chosen.includes(c.id) && !c.silent) choices.push(c.label)
    }
  }
  return {
    key: keyParts.join('|'),
    itemId: item.id,
    name: lineName(item),
    size: item.prices[sizeIndex]?.label ?? null,
    choices,
    unit: unitPrice(item, groups, sizeIndex, picks),
    qty,
  }
}
