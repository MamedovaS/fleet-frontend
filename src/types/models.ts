import type {
  DriverStatus,
  EntityType,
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
} from './enums'

/** ISO date string `YYYY-MM-DD`. */
export type ISODate = string
/** ISO datetime string `YYYY-MM-DDTHH:MM:SS`. */
export type ISODateTime = string

export interface User {
  id: number
  username: string
  full_name: string
  role: UserRole
  is_active: boolean
}

export interface VehicleShort {
  id: number
  make: string
  model: string
  license_plate: string
}

export interface Vehicle extends VehicleShort {
  year: number
  vin: string
  fuel_type: FuelType
  technical_condition: TechnicalCondition
  status: VehicleStatus
  mileage: number
  fuel_consumption: number
  purchase_date: ISODate | null
  notes: string | null
}

export interface DriverShort {
  id: number
  full_name: string
}

export interface Driver extends DriverShort {
  phone: string
  license_number: string
  license_categories: string
  license_expiry: ISODate
  experience_years: number
  medical_check_date: ISODate
  medical_check_expiry: ISODate
  status: DriverStatus
}

export interface Trip {
  id: number
  vehicle_id: number
  driver_id: number
  departure_at: ISODateTime
  return_at: ISODateTime | null
  route_from: string
  route_to: string
  purpose: string | null
  start_mileage: number | null
  end_mileage: number | null
  distance_km: number | null
  status: TripStatus
  vehicle: VehicleShort
  driver: DriverShort
}

export interface MaintenanceRecord {
  id: number
  vehicle_id: number
  type: MaintenanceType
  description: string | null
  scheduled_date: ISODate
  completed_date: ISODate | null
  mileage_at_service: number | null
  cost: number
  status: MaintenanceStatus
  service_provider: string | null
  vehicle: VehicleShort
}

export interface Expense {
  id: number
  vehicle_id: number
  category: ExpenseCategory
  amount: number
  date: ISODate
  description: string | null
  liters: number | null
  odometer: number | null
  vehicle: VehicleShort
}

export interface InsurancePolicy {
  id: number
  vehicle_id: number
  provider: string
  policy_number: string
  policy_type: PolicyType
  start_date: ISODate
  end_date: ISODate
  cost: number
  vehicle: VehicleShort
}

export interface Notification {
  id: number
  type: NotificationType
  severity: Severity
  title: string
  message: string
  entity_type: EntityType
  entity_id: number
  due_date: ISODate | null
  is_read: boolean
  created_at: ISODateTime
}

export interface Settings {
  maintenance_interval_km: number
  maintenance_reminder_days: number
  insurance_reminder_days: number
  license_reminder_days: number
  medical_reminder_days: number
}

export interface VehicleHistory {
  vehicle: Vehicle
  trips: Trip[]
  maintenance: MaintenanceRecord[]
  expenses: Expense[]
  insurance: InsurancePolicy[]
}

export interface Dashboard {
  vehicles_total: number
  vehicles_by_status: Partial<Record<VehicleStatus, number>>
  drivers_active: number
  trips_in_progress: number
  trips_this_month: number
  expenses_this_month: number
  unread_notifications: number
  upcoming_maintenance: MaintenanceRecord[]
}
