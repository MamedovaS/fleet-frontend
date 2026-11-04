import type { ISODate } from './models'

export interface ReportPeriod {
  date_from: ISODate
  date_to: ISODate
}

export interface UtilizationItem {
  vehicle_id: number
  vehicle: string
  trips_count: number
  total_distance_km: number
  hours_in_use: number
  utilization_percent: number
}

export interface UtilizationReport {
  period: ReportPeriod
  items: UtilizationItem[]
  summary: {
    avg_utilization_percent: number
    total_distance_km: number
    total_trips: number
  }
}

export interface CostBreakdown {
  fuel: number
  repair: number
  insurance: number
  maintenance: number
  other: number
  total: number
}

export interface CostItem extends CostBreakdown {
  vehicle_id: number
  vehicle: string
  cost_per_km: number | null
}

export interface CostsReport {
  period: ReportPeriod
  items: CostItem[]
  summary: CostBreakdown
}

export interface UsageByDay {
  date: ISODate
  trips_count: number
  distance_km: number
}

export interface UsageByDriver {
  driver_id: number
  driver: string
  trips_count: number
  distance_km: number
}

export interface TopRoute {
  route: string
  trips_count: number
}

export interface UsageAnalyticsReport {
  period: ReportPeriod
  by_day: UsageByDay[]
  by_driver: UsageByDriver[]
  top_routes: TopRoute[]
  summary: {
    total_trips: number
    total_distance_km: number
    avg_trip_distance_km: number
    avg_trip_duration_hours: number
  }
}

export type ReportKind = 'utilization' | 'costs' | 'usage-analytics'
