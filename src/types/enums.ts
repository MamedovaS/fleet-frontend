/**
 * Enum-like union types mirroring the backend API contract.
 * Arrays of values are exported for building selects and filters.
 */

export const VEHICLE_STATUSES = ['available', 'in_trip', 'maintenance', 'decommissioned'] as const
export type VehicleStatus = (typeof VEHICLE_STATUSES)[number]

export const TECHNICAL_CONDITIONS = ['excellent', 'good', 'fair', 'poor'] as const
export type TechnicalCondition = (typeof TECHNICAL_CONDITIONS)[number]

export const FUEL_TYPES = ['petrol', 'diesel', 'gas', 'electric', 'hybrid'] as const
export type FuelType = (typeof FUEL_TYPES)[number]

export const DRIVER_STATUSES = ['active', 'on_leave', 'dismissed'] as const
export type DriverStatus = (typeof DRIVER_STATUSES)[number]

export const TRIP_STATUSES = ['planned', 'in_progress', 'completed', 'cancelled'] as const
export type TripStatus = (typeof TRIP_STATUSES)[number]

export const MAINTENANCE_STATUSES = ['scheduled', 'in_progress', 'completed', 'cancelled'] as const
export type MaintenanceStatus = (typeof MAINTENANCE_STATUSES)[number]

export const MAINTENANCE_TYPES = [
  'oil_change',
  'inspection',
  'tire_change',
  'repair',
  'brake_service',
  'other',
] as const
export type MaintenanceType = (typeof MAINTENANCE_TYPES)[number]

export const EXPENSE_CATEGORIES = ['fuel', 'repair', 'insurance', 'maintenance', 'other'] as const
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number]

export const NOTIFICATION_TYPES = [
  'maintenance_due',
  'insurance_expiring',
  'license_expiring',
  'medical_check_due',
  'mileage_service',
] as const
export type NotificationType = (typeof NOTIFICATION_TYPES)[number]

export const SEVERITIES = ['info', 'warning', 'critical'] as const
export type Severity = (typeof SEVERITIES)[number]

export const USER_ROLES = ['admin', 'dispatcher'] as const
export type UserRole = (typeof USER_ROLES)[number]

export const POLICY_TYPES = ['OSAGO', 'KASKO'] as const
export type PolicyType = (typeof POLICY_TYPES)[number]

export type EntityType = 'vehicle' | 'driver'
