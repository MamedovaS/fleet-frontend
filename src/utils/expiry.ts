import { daysUntil } from './format'
import type { Tone } from './labels'

export type ExpiryState = 'expired' | 'expiring' | 'ok'

/** Default warning window (days) for licenses / medical checks / policies. */
export const EXPIRY_WARNING_DAYS = 30

export function getExpiryState(date: string | null | undefined, warnDays = EXPIRY_WARNING_DAYS): ExpiryState {
  const days = daysUntil(date)
  if (days == null) return 'ok'
  if (days < 0) return 'expired'
  if (days <= warnDays) return 'expiring'
  return 'ok'
}

export const expiryTones: Record<ExpiryState, Tone> = {
  expired: 'danger',
  expiring: 'warning',
  ok: 'success',
}

export function describeExpiry(date: string | null | undefined): string {
  const days = daysUntil(date)
  if (days == null) return ''
  if (days < 0) return `прострочено ${Math.abs(days)} дн. тому`
  if (days === 0) return 'спливає сьогодні'
  return `залишилось ${days} дн.`
}
