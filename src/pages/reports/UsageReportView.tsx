import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, DataTable, KpiCard, QueryBoundary, type Column } from '../../components'
import { useReport } from '../../hooks/useReport'
import type { DateRange, TopRoute, UsageByDay, UsageByDriver } from '../../types'
import { axisProps, CHART_GRID_COLOR, CHART_PRIMARY } from '../../utils/chartColors'
import { formatDate, formatKm, formatNumber } from '../../utils/format'

const driverColumns: Column<UsageByDriver>[] = [
  { key: 'driver', header: 'Водій', render: (d) => d.driver },
  { key: 'trips', header: 'Рейсів', numeric: true, render: (d) => formatNumber(d.trips_count) },
  { key: 'distance', header: 'Пробіг', numeric: true, render: (d) => formatKm(d.distance_km) },
]

const routeColumns: Column<TopRoute>[] = [
  { key: 'route', header: 'Маршрут', render: (r) => r.route },
  { key: 'trips', header: 'Рейсів', numeric: true, render: (r) => formatNumber(r.trips_count) },
]

const shortDate = (value: string) => formatDate(value).slice(0, 5)

/** One series per chart: trips and kilometres have different scales, so no dual axis. */
function DailyLineChart({
  data,
  dataKey,
  label,
  format,
}: {
  data: UsageByDay[]
  dataKey: 'trips_count' | 'distance_km'
  label: string
  format: (value: number) => string
}) {
  return (
    <div className="chart-box">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
          <CartesianGrid stroke={CHART_GRID_COLOR} vertical={false} />
          <XAxis dataKey="date" {...axisProps} tickFormatter={shortDate} minTickGap={16} />
          <YAxis {...axisProps} allowDecimals={dataKey === 'distance_km'} />
          <Tooltip
            labelFormatter={(value) => formatDate(String(value))}
            formatter={(value) => [format(Number(value)), label]}
          />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={CHART_PRIMARY}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function UsageReportView({ range }: { range: DateRange }) {
  const query = useReport('usage-analytics', range)

  return (
    <QueryBoundary {...query}>
      {(report) => (
        <div className="stack">
          <div className="kpi-grid">
            <KpiCard label="Усього рейсів" value={formatNumber(report.summary.total_trips)} />
            <KpiCard label="Сумарний пробіг" value={formatKm(report.summary.total_distance_km)} />
            <KpiCard label="Середня відстань рейсу" value={formatKm(report.summary.avg_trip_distance_km)} />
            <KpiCard
              label="Середня тривалість рейсу"
              value={`${formatNumber(report.summary.avg_trip_duration_hours)} год`}
            />
          </div>

          <div className="grid-2">
            <Card title="Кількість рейсів по днях">
              <DailyLineChart data={report.by_day} dataKey="trips_count" label="Рейсів" format={formatNumber} />
            </Card>
            <Card title="Пробіг по днях, км">
              <DailyLineChart data={report.by_day} dataKey="distance_km" label="Пробіг" format={formatKm} />
            </Card>
          </div>

          <div className="grid-2">
            <Card title="Використання по водіях" flush>
              <DataTable
                columns={driverColumns}
                rows={report.by_driver}
                getRowKey={(d) => d.driver_id}
                emptyText="Немає даних"
              />
            </Card>
            <Card title="Популярні маршрути" flush>
              <DataTable
                columns={routeColumns}
                rows={report.top_routes}
                getRowKey={(r) => r.route}
                emptyText="Немає даних"
              />
            </Card>
          </div>
        </div>
      )}
    </QueryBoundary>
  )
}
