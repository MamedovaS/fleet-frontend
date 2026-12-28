import { lazy } from 'react'

/**
 * Chart-heavy and admin-only pages are code-split so that Recharts and admin
 * screens are not part of the initial bundle.
 */
export const DashboardPage = lazy(() => import('../pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
export const ReportsPage = lazy(() => import('../pages/reports/ReportsPage').then((m) => ({ default: m.ReportsPage })))
export const InsurancePage = lazy(() =>
  import('../pages/admin/InsurancePage').then((m) => ({ default: m.InsurancePage })),
)
export const UsersPage = lazy(() => import('../pages/admin/UsersPage').then((m) => ({ default: m.UsersPage })))
export const SettingsPage = lazy(() => import('../pages/admin/SettingsPage').then((m) => ({ default: m.SettingsPage })))
