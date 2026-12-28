import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, DataTable, KpiCard, QueryBoundary, type Column } from '../../components'
import { useReport } from '../../hooks/useReport'
import type { DateRange, UtilizationItem } from '../../types'
import { axisProps, vehicleTick, CHART_GRID_COLOR, CHART_PRIMARY } from '../../utils/chartColors'
import { formatKm, formatNumber, formatPercent } from '../../utils/format'

const columns: Column<UtilizationItem>[] = [
  { key: 'vehicle', header: 'Автомобіль', render: (i) => i.vehicle },
  { key: 'trips', header: 'Рейсів', numeric: true, render: (i) => formatNumber(i.trips_count) },
  { key: 'distance', header: 'Пробіг', numeric: true, render: (i) => formatKm(i.total_distance_km) },
  { key: 'hours', header: 'Годин у використанні', numeric: true, render: (i) => formatNumber(i.hours_in_use) },
  {
    key: 'utilization',
    header: 'Завантаженість',
    numeric: true,
    render: (i) => <strong>{formatPercent(i.utilization_percent)}</strong>,
  },
]

export function UtilizationReportView({ range }: { range: DateRange }) {
  const query = useReport('utilization', range)

  return (
    <QueryBoundary {...query}>
      {(report) => (
        <div className="stack">
          <div className="kpi-grid">
            <KpiCard label="Середня завантаженість" value={formatPercent(report.summary.avg_utilization_percent)} />
            <KpiCard label="Усього рейсів" value={formatNumber(report.summary.total_trips)} />
            <KpiCard label="Сумарний пробіг" value={formatKm(report.summary.total_distance_km)} />
          </div>
          <Card title="Завантаженість автомобілів, %">
            <div className="chart-box chart-box--tall">
              <ResponsiveContainer>
                <BarChart data={report.items} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke={CHART_GRID_COLOR} vertical={false} />
                  <XAxis dataKey="vehicle" {...axisProps} interval={0} tickFormatter={vehicleTick} />
                  <YAxis {...axisProps} unit="%" domain={[0, 'auto']} />
                  <Tooltip
                    cursor={{ fill: 'rgba(42, 120, 214, 0.06)' }}
                    formatter={(value) => [formatPercent(Number(value)), 'Завантаженість']}
                  />
                  <Bar dataKey="utilization_percent" fill={CHART_PRIMARY} radius={[4, 4, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card title="Деталізація по автомобілях" flush>
            <DataTable
              columns={columns}
              rows={report.items}
              getRowKey={(i) => i.vehicle_id}
              emptyText="За обраний період даних немає"
            />
          </Card>
        </div>
      )}
    </QueryBoundary>
  )
}
