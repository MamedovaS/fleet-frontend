import type {
  CostsReport,
  DateRange,
  ReportKind,
  UsageAnalyticsReport,
  UtilizationReport,
} from '../types'
import { apiClient } from './client'

async function fetchReport<T>(kind: ReportKind, range: DateRange): Promise<T> {
  const { data } = await apiClient.get<T>(`/reports/${kind}`, {
    params: { ...range, format: 'json' },
  })
  return data
}

/** Extracts a file name from a `Content-Disposition` header, if present. */
function fileNameFromHeader(header: unknown): string | null {
  if (typeof header !== 'string') return null
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header)
  return match ? decodeURIComponent(match[1]) : null
}

function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export const reportsApi = {
  utilization: (range: DateRange) => fetchReport<UtilizationReport>('utilization', range),
  costs: (range: DateRange) => fetchReport<CostsReport>('costs', range),
  usageAnalytics: (range: DateRange) => fetchReport<UsageAnalyticsReport>('usage-analytics', range),

  /** Downloads a report as CSV (the request carries the auth header, so a plain link won't do). */
  async exportCsv(kind: ReportKind, range: DateRange): Promise<void> {
    const response = await apiClient.get<Blob>(`/reports/${kind}`, {
      params: { ...range, format: 'csv' },
      responseType: 'blob',
    })
    const fallbackName = `${kind}_${range.date_from ?? ''}_${range.date_to ?? ''}.csv`
    const fileName = fileNameFromHeader(response.headers['content-disposition']) ?? fallbackName
    triggerDownload(response.data, fileName)
  },
}
