import type {
  Driver,
  Expense,
  InsurancePolicy,
  ISODate,
  ISODateTime,
  MaintenanceRecord,
  User,
  Vehicle,
} from './models'
import type {
  DriverStatus,
  ExpenseCategory,
  MaintenanceStatus,
  TripStatus,
  VehicleStatus,
} from './enums'

/* ---------- Request / response bodies ---------- */

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: 'bearer'
  user: User
}

export type UserCreate = Omit<User, 'id'> & { password: string }
export type UserUpdate = Partial<UserCreate>

export type VehicleCreate = Omit<Vehicle, 'id'>
export type VehicleUpdate = Partial<VehicleCreate>

export type DriverCreate = Omit<Driver, 'id'>
export type DriverUpdate = Partial<DriverCreate>

export interface TripCreate {
  vehicle_id: number
  driver_id: number
  departure_at: ISODateTime
  route_from: string
  route_to: string
  purpose?: string | null
}
export type TripUpdate = Partial<TripCreate>

export interface TripComplete {
  end_mileage: number
  return_at?: ISODateTime
}

export type MaintenanceCreate = Omit<
  MaintenanceRecord,
  'id' | 'vehicle' | 'status' | 'completed_date'
> & {
  status?: MaintenanceStatus
  completed_date?: ISODate | null
}
export type MaintenanceUpdate = Partial<MaintenanceCreate>

export interface MaintenanceComplete {
  completed_date?: ISODate
  cost?: number
  mileage_at_service?: number
}

export type ExpenseCreate = Omit<Expense, 'id' | 'vehicle'>
export type ExpenseUpdate = Partial<ExpenseCreate>

export type InsuranceCreate = Omit<InsurancePolicy, 'id' | 'vehicle'>
export type InsuranceUpdate = Partial<InsuranceCreate>

export interface UnreadCount {
  count: number
}

export interface CheckResult {
  created: number
}

/* ---------- Query filters ---------- */

export interface VehicleFilters {
  status?: VehicleStatus
  search?: string
}

export interface DriverFilters {
  status?: DriverStatus
  search?: string
}

export interface DateRange {
  date_from?: ISODate
  date_to?: ISODate
}

export interface TripFilters extends DateRange {
  status?: TripStatus
  vehicle_id?: number
  driver_id?: number
}

export interface MaintenanceFilters {
  status?: MaintenanceStatus
  vehicle_id?: number
}

export interface ExpenseFilters extends DateRange {
  category?: ExpenseCategory
  vehicle_id?: number
}

export interface InsuranceFilters {
  vehicle_id?: number
}

export interface NotificationFilters {
  unread_only?: boolean
}
