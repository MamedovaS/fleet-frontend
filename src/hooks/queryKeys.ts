/** Root query keys for TanStack Query; invalidating a root refreshes all nested queries. */
export const queryKeys = {
  vehicles: 'vehicles',
  drivers: 'drivers',
  trips: 'trips',
  maintenance: 'maintenance',
  expenses: 'expenses',
  insurance: 'insurance',
  users: 'users',
  notifications: 'notifications',
  dashboard: 'dashboard',
  settings: 'settings',
  reports: 'reports',
} as const

export type QueryKeyRoot = (typeof queryKeys)[keyof typeof queryKeys]
