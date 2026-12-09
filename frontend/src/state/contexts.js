import { createContext, useContext } from 'react'
import { INFO } from '../data/info.js'

export const MenuContext = createContext(null)
export const OrderContext = createContext(null)
export const UiContext = createContext(null)

export const useMenu = () => useContext(MenuContext)
export const useOrder = () => useContext(OrderContext)
export const useUi = () => useContext(UiContext)

// ---- menu ----
export const EMPTY_MENU = {
  status: 'loading',
  error: null,
  sections: { byId: {}, order: [] },
  items: { byId: {}, order: [] },
  optionGroups: { byId: {} },
  // The built-in info shows until the sheet's version arrives, so phone and hours are never blank.
  info: INFO,
  derived: { priceCeiling: 0, featuredIds: [], comboIds: [] },
}

export function menuReducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, status: 'loading', error: null }
    case 'loaded':
      return { ...action.menu, status: 'ready', error: null }
    case 'failed':
      return { ...state, status: 'error', error: action.error }
    default:
      return state
  }
}

export const STORAGE_KEY = 'yallah-order-v1'

export function orderReducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((l) => l.key === action.line.key)
      if (existing) {
        return lines.map((l) => (l.key === action.line.key ? { ...l, qty: l.qty + action.line.qty } : l))
      }
      return [...lines, action.line]
    }
    case 'qty':
      return lines
        .map((l) => (l.key === action.key ? { ...l, qty: Math.max(0, Math.min(99, l.qty + action.delta)) } : l))
        .filter((l) => l.qty > 0)
    case 'remove':
      return lines.filter((l) => l.key !== action.key)
    case 'clear':
      return []
    default:
      return lines
  }
}

export function loadOrder() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.unit === 'number' && l.qty > 0) : []
  } catch {
    return []
  }
}

/** Plain-text summary for clipboard / reading over the phone. */
export function orderText(lines, total) {
  const rows = lines.map((l) => {
    const extras = [l.size, ...l.choices].filter(Boolean).join(', ')
    return `${l.qty}× ${l.name}${extras ? ` (${extras})` : ''} — $${(l.unit * l.qty).toFixed(2)}`
  })
  return ['Yallah Express order', ...rows, `Total before tax: $${total.toFixed(2)}`].join('\n')
}
