import { useEffect, useMemo, useState } from 'react'
import { openStatus } from './hours.js'
import { useMenu } from '../state/contexts.js'

/** Live open/closed status from the current hours, refreshed every 30 seconds. */
export function useOpenStatus() {
  const { info } = useMenu()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])
  return useMemo(() => openStatus(info, new Date(now)), [info, now])
}
