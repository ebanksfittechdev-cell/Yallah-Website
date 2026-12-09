import { useEffect, useMemo, useReducer } from 'react'
import { OrderContext, STORAGE_KEY, loadOrder, orderReducer } from './contexts.js'

export function OrderProvider({ children }) {
  const [lines, dispatch] = useReducer(orderReducer, undefined, loadOrder)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage full or blocked: the order just won't survive a reload.
    }
  }, [lines])

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const total = lines.reduce((n, l) => n + l.unit * l.qty, 0)
    return {
      lines,
      count,
      total,
      add: (line) => dispatch({ type: 'add', line }),
      changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [lines])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
