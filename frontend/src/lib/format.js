export const money = (n) => (n == null ? 'Ask in store' : `$${n.toFixed(2)}`)

export const cx = (...parts) => parts.filter(Boolean).join(' ')
