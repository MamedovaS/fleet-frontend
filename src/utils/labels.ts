import type {
  DriverStatus,
  ExpenseCategory,
  FuelType,
  MaintenanceStatus,
  MaintenanceType,
  NotificationType,
  PolicyType,
  Severity,
  TechnicalCondition,
  TripStatus,
  UserRole,
  VehicleStatus,
} from '../types'

/** Visual tone of a badge; mapped to CSS classes in StatusBadge. */
export type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'primary'

export const vehicleStatusLabels: Record<VehicleStatus, string> = {
  available: 'Доступний',
  in_trip: 'У рейсі',
  maintenance: 'На ТО',
  decommissioned: 'Списаний',
}

export const vehicleStatusTones: Record<VehicleStatus, Tone> = {
  available: 'success',
  in_trip: 'primary',
  maintenance: 'warning',
  decommissioned: 'neutral',
}

export const technicalConditionLabels: Record<TechnicalCondition, string> = {
  excellent: 'Відмінний',
  good: 'Добрий',
  fair: 'Задовільний',
  poor: 'Поганий',
}

export const technicalConditionTones: Record<TechnicalCondition, Tone> = {
  excellent: 'success',
  good: 'info',
  fair: 'warning',
  poor: 'danger',
}

export const fuelTypeLabels: Record<FuelType, string> = {
  petrol: 'Бензин',
  diesel: 'Дизель',
  gas: 'Газ',
  electric: 'Електро',
  hybrid: 'Гібрид',
}

export const driverStatusLabels: Record<DriverStatus, string> = {
  active: 'Активний',
  on_leave: 'У відпустці',
  dismissed: 'Звільнений',
}

export const driverStatusTones: Record<DriverStatus, Tone> = {
  active: 'success',
  on_leave: 'warning',
  dismissed: 'neutral',
}

export const tripStatusLabels: Record<TripStatus, string> = {
  planned: 'Заплановано',
  in_progress: 'У дорозі',
  completed: 'Завершено',
  cancelled: 'Скасовано',
}

export const tripStatusTones: Record<TripStatus, Tone> = {
  planned: 'info',
  in_progress: 'primary',
  completed: 'success',
  cancelled: 'neutral',
}

export const maintenanceStatusLabels: Record<MaintenanceStatus, string> = {
  scheduled: 'Заплановано',
  in_progress: 'Виконується',
  completed: 'Виконано',
  cancelled: 'Скасовано',
}

export const maintenanceStatusTones: Record<MaintenanceStatus, Tone> = {
  scheduled: 'info',
  in_progress: 'warning',
  completed: 'success',
  cancelled: 'neutral',
}

export const maintenanceTypeLabels: Record<MaintenanceType, string> = {
  oil_change: 'Заміна оливи',
  inspection: 'Техогляд',
  tire_change: 'Заміна шин',
  repair: 'Ремонт',
  brake_service: 'Гальмівна система',
  other: 'Інше',
}

export const expenseCategoryLabels: Record<ExpenseCategory, string> = {
  fuel: 'Паливо',
  repair: 'Ремонт',
  insurance: 'Страхування',
  maintenance: 'Техобслуговування',
  other: 'Інше',
}

export const expenseCategoryTones: Record<ExpenseCategory, Tone> = {
  fuel: 'primary',
  repair: 'danger',
  insurance: 'info',
  maintenance: 'warning',
  other: 'neutral',
}

export const notificationTypeLabels: Record<NotificationType, string> = {
  maintenance_due: 'Планове ТО',
  insurance_expiring: 'Закінчення страховки',
  license_expiring: 'Закінчення посвідчення',
  medical_check_due: 'Медогляд',
  mileage_service: 'ТО за пробігом',
}

export const severityLabels: Record<Severity, string> = {
  info: 'Інформація',
  warning: 'Попередження',
  critical: 'Критично',
}

export const severityTones: Record<Severity, Tone> = {
  info: 'info',
  warning: 'warning',
  critical: 'danger',
}

export const userRoleLabels: Record<UserRole, string> = {
  admin: 'Адміністратор',
  dispatcher: 'Диспетчер',
}

export const policyTypeLabels: Record<PolicyType, string> = {
  OSAGO: 'ОСЦПВ',
  KASKO: 'КАСКО',
}

/** Builds `<select>` options from a label map. */
export function toOptions<K extends string>(labels: Record<K, string>): { value: K; label: string }[] {
  return (Object.keys(labels) as K[]).map((value) => ({ value, label: labels[value] }))
}
