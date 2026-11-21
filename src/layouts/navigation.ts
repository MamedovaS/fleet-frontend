import type { UserRole } from '../types'

export interface NavItem {
  to: string
  label: string
  /** Exact match for the active state (used for "/"). */
  end?: boolean
}

export interface NavSection {
  title: string
  items: NavItem[]
  /** Roles that can see the section; visible to everyone when omitted. */
  roles?: UserRole[]
}

export const navigation: NavSection[] = [
  {
    title: 'Огляд',
    items: [
      { to: '/', label: 'Панель', end: true },
      { to: '/notifications', label: 'Сповіщення' },
      { to: '/reports', label: 'Звіти' },
    ],
  },
  {
    title: 'Автопарк',
    items: [
      { to: '/vehicles', label: 'Автомобілі' },
      { to: '/drivers', label: 'Водії' },
      { to: '/trips', label: 'Рейси' },
      { to: '/maintenance', label: 'Техобслуговування' },
      { to: '/expenses', label: 'Витрати' },
    ],
  },
  {
    title: 'Адміністрування',
    roles: ['admin'],
    items: [
      { to: '/admin/vehicles', label: 'Автомобілі' },
      { to: '/admin/drivers', label: 'Водії' },
      { to: '/admin/insurance', label: 'Страхові поліси' },
      { to: '/admin/users', label: 'Користувачі' },
      { to: '/admin/settings', label: 'Налаштування' },
    ],
  },
]
