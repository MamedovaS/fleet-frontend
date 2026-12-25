import type { ReactNode } from 'react'
import type { Tone } from '../utils/labels'

interface BadgeProps {
  tone?: Tone
  children: ReactNode
  title?: string
}

export function Badge({ tone = 'neutral', children, title }: BadgeProps) {
  return (
    <span className={`badge badge--${tone}`} title={title}>
      {children}
    </span>
  )
}

interface StatusBadgeProps<K extends string> {
  value: K
  labels: Record<K, string>
  tones?: Partial<Record<K, Tone>>
}

/** Renders an enum value as a coloured badge using label/tone maps from `utils/labels`. */
export function StatusBadge<K extends string>({ value, labels, tones }: StatusBadgeProps<K>) {
  return <Badge tone={tones?.[value] ?? 'neutral'}>{labels[value] ?? value}</Badge>
}
