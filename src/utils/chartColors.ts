import type { ExpenseCategory, VehicleStatus } from '../types'

/** Categorical palette (kept in sync with --chart-* CSS variables). */
export const CHART_PALETTE = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#64748b', '#7c3aed'] as const

export const vehicleStatusColors: Record<VehicleStatus, string> = {
  available: '#16a34a',
  in_trip: '#2563eb',
  maintenance: '#f59e0b',
  decommissioned: '#94a3b8',
}

export const expenseCategoryColors: Record<ExpenseCategory, string> = {
  fuel: '#2563eb',
  repair: '#dc2626',
  insurance: '#0891b2',
  maintenance: '#f59e0b',
  other: '#94a3b8',
}

export const CHART_GRID_COLOR = '#e3e8ef'
export const CHART_AXIS_COLOR = '#64748b'
