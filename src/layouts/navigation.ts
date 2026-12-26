import type { UserRole } from '../types'

export interface NavItem {
  to: string
  label: string
  icon: string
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
      { to: '/', label: 'Панель', icon: '📊', end: true },
      { to: '/notifications', label: 'Сповіщення', icon: '🔔' },
      { to: '/reports', label: 'Звіти', icon: '📈' },
    ],
  },
  {
    title: 'Автопарк',
    items: [
      { to: '/vehicles', label: 'Автомобілі', icon: '🚗' },
      { to: '/drivers', label: 'Водії', icon: '🧑‍✈️' },
      { to: '/trips', label: 'Рейси', icon: '🛣️' },
      { to: '/maintenance', label: 'Техобслуговування', icon: '🔧' },
      { to: '/expenses', label: 'Витрати', icon: '💳' },
    ],
  },
  {
    title: 'Адміністрування',
    roles: ['admin'],
    items: [
      { to: '/admin/vehicles', label: 'Автомобілі', icon: '🚙' },
      { to: '/admin/drivers', label: 'Водії', icon: '🪪' },
      { to: '/admin/insurance', label: 'Страхові поліси', icon: '🛡️' },
      { to: '/admin/users', label: 'Користувачі', icon: '👥' },
      { to: '/admin/settings', label: 'Налаштування', icon: '⚙️' },
    ],
  },
]
