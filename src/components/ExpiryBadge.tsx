import { formatDate } from '../utils/format'
import { describeExpiry, expiryTones, getExpiryState } from '../utils/expiry'
import { Badge } from './StatusBadge'

interface ExpiryBadgeProps {
  date: string | null | undefined
  warnDays?: number
}

/** Shows a date and highlights it when it is expired or expiring soon. */
export function ExpiryBadge({ date, warnDays }: ExpiryBadgeProps) {
  const state = getExpiryState(date, warnDays)
  if (state === 'ok') return <span>{formatDate(date)}</span>
  return (
    <Badge tone={expiryTones[state]} title={describeExpiry(date)}>
      {formatDate(date)} · {state === 'expired' ? 'прострочено' : 'спливає'}
    </Badge>
  )
}
