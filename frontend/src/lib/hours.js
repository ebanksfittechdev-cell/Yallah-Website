const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Day of week (0 = Sun) and minutes since midnight in the restaurant's time zone. */
export function restaurantNow(timeZone, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type) => parts.find((p) => p.type === type)?.value
  return {
    day: WEEKDAYS.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

export function formatClock(minutes) {
  const h = Math.floor(minutes / 60) % 24 // 1440 (midnight close) -> 12 AM
  const m = minutes % 60
  const suffix = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`
}

export function formatDuration(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (!h) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

/**
 * { open, label, detail, today } describing the restaurant right now, from info.hours.
 * e.g. open: "Open now" / "closes in 2h 14m"; closed: "Closed" / "opens Tue 11 AM".
 */
export function openStatus(info, date = new Date()) {
  const { day, minutes } = restaurantNow(info.timeZone, date)
  const today = info.hours[day]

  if (today.open != null && minutes >= today.open && minutes < today.close) {
    const left = today.close - minutes
    return {
      open: true,
      closingSoon: left <= 45,
      label: 'Open now',
      detail: `closes in ${formatDuration(left)}`,
      today: day,
    }
  }

  // Find the next opening, starting later today.
  for (let offset = 0; offset < 8; offset++) {
    const d = (day + offset) % 7
    const h = info.hours[d]
    if (h.open == null) continue
    if (offset === 0 && minutes >= h.open) continue
    const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : h.short
    return {
      open: false,
      label: 'Closed',
      detail: `opens ${when} ${formatClock(h.open)}`,
      today: day,
    }
  }
  return { open: false, label: 'Closed', detail: '', today: day }
}
