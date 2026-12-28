import type { ExpenseCategory, VehicleStatus } from '../types'

/**
 * Categorical palette in fixed slot order (validated for colour-vision deficiency).
 * Slots are assigned to entities, never cycled by rank.
 */
export const CHART_PALETTE = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4'] as const

/** Single-series charts use slot 1. */
export const CHART_PRIMARY = CHART_PALETTE[0]

export const vehicleStatusColors: Record<VehicleStatus, string> = {
  available: '#1baf7a',
  in_trip: '#2a78d6',
  maintenance: '#eda100',
  decommissioned: '#94a3b8',
}

export const expenseCategoryColors: Record<ExpenseCategory, string> = {
  fuel: CHART_PALETTE[0],
  repair: CHART_PALETTE[1],
  insurance: CHART_PALETTE[2],
  maintenance: CHART_PALETTE[3],
  other: CHART_PALETTE[4],
}

/** Surface colour used for the 2px gap between adjacent/stacked marks. */
export const CHART_SURFACE = '#ffffff'
export const CHART_GRID_COLOR = '#e3e8ef'
export const CHART_AXIS_COLOR = '#64748b'

export const axisProps = {
  tick: { fill: CHART_AXIS_COLOR, fontSize: 12 },
  axisLine: false,
  tickLine: false,
} as const

/** "Make Model (PLATE)" → "PLATE" for compact category-axis ticks; the tooltip keeps the full name. */
export function vehicleTick(label: string): string {
  const match = /\(([^)]+)\)\s*$/.exec(label)
  return match ? match[1] : label
}
