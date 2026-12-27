import { useState } from 'react'
import { getErrorMessage } from '../../api/client'
import { reportsApi } from '../../api/reports'
import { Button, Card, DateRangePicker, PageHeader, Tabs } from '../../components'
import { useToast } from '../../hooks/useToast'
import type { DateRange, ReportKind } from '../../types'
import { lastNDaysRange } from '../../utils/format'
import { CostsReportView } from './CostsReportView'
import { UsageReportView } from './UsageReportView'
import { UtilizationReportView } from './UtilizationReportView'

const tabs: { key: ReportKind; label: string }[] = [
  { key: 'utilization', label: 'Завантаженість автомобілів' },
  { key: 'costs', label: 'Витрати на утримання' },
  { key: 'usage-analytics', label: 'Аналітика використання' },
]

export function ReportsPage() {
  const [kind, setKind] = useState<ReportKind>('utilization')
  const [range, setRange] = useState<DateRange>(() => lastNDaysRange(30))
  const [exporting, setExporting] = useState(false)
  const toast = useToast()

  const handleExport = async () => {
    setExporting(true)
    try {
      await reportsApi.exportCsv(kind, range)
    } catch (error) {
      toast.error(getErrorMessage(error, 'Не вдалося експортувати звіт'))
    } finally {
      setExporting(false)
    }
  }

  return (
    <>
      <PageHeader title="Звіти" subtitle="Аналітика роботи автопарку за обраний період" />
      <div className="stack">
        <Card flush>
          <Tabs tabs={tabs} active={kind} onChange={setKind} />
          <div className="toolbar" style={{ borderBottom: 'none' }}>
            <DateRangePicker value={range} onChange={setRange} />
            <Button variant="ghost" onClick={() => setRange(lastNDaysRange(30))}>
              Останні 30 днів
            </Button>
            <div className="toolbar__spacer" />
            <Button variant="secondary" onClick={handleExport} loading={exporting}>
              ⬇ Експорт CSV
            </Button>
          </div>
        </Card>

        {kind === 'utilization' && <UtilizationReportView range={range} />}
        {kind === 'costs' && <CostsReportView range={range} />}
        {kind === 'usage-analytics' && <UsageReportView range={range} />}
      </div>
    </>
  )
}
