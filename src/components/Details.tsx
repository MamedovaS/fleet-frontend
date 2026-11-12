import type { ReactNode } from 'react'

/** Grid of label/value pairs used on detail pages. */
export function Details({ children }: { children: ReactNode }) {
  return <dl className="details">{children}</dl>
}

export function DetailItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="details__label">{label}</dt>
      <dd className="details__value">{value}</dd>
    </div>
  )
}
