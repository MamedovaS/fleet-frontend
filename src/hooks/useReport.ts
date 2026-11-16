import { useQuery } from '@tanstack/react-query'
import { reportsApi } from '../api/reports'
import type { CostsReport, DateRange, ReportKind, UsageAnalyticsReport, UtilizationReport } from '../types'
import { queryKeys } from './queryKeys'

interface ReportByKind {
  utilization: UtilizationReport
  costs: CostsReport
  'usage-analytics': UsageAnalyticsReport
}

const fetchers: { [K in ReportKind]: (range: DateRange) => Promise<ReportByKind[K]> } = {
  utilization: reportsApi.utilization,
  costs: reportsApi.costs,
  'usage-analytics': reportsApi.usageAnalytics,
}

export function useReport<K extends ReportKind>(kind: K, range: DateRange) {
  return useQuery({
    queryKey: [queryKeys.reports, kind, range],
    queryFn: () => fetchers[kind](range) as Promise<ReportByKind[K]>,
  })
}
