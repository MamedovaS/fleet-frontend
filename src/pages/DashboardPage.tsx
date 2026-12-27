import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { dashboardApi } from '../api/dashboard'
import {
  Button,
  Card,
  DataTable,
  KpiCard,
  PageHeader,
  QueryBoundary,
  StatusBadge,
  type Column,
} from '../components'
import { queryKeys } from '../hooks/queryKeys'
import { VEHICLE_STATUSES, type Dashboard, type MaintenanceRecord } from '../types'
import { CHART_AXIS_COLOR, CHART_GRID_COLOR, vehicleStatusColors } from '../utils/chartColors'
import { formatDate, formatMoney, formatNumber, formatVehicle } from '../utils/format'
import {
  maintenanceStatusLabels,
  maintenanceStatusTones,
  maintenanceTypeLabels,
  vehicleStatusLabels,
} from '../utils/labels'

const maintenanceColumns: Column<MaintenanceRecord>[] = [
  { key: 'date', header: 'Дата', render: (m) => formatDate(m.scheduled_date) },
  { key: 'vehicle', header: 'Автомобіль', render: (m) => formatVehicle(m.vehicle) },
  { key: 'type', header: 'Вид робіт', render: (m) => maintenanceTypeLabels[m.type] },
  {
    key: 'status',
    header: 'Статус',
    render: (m) => <StatusBadge value={m.status} labels={maintenanceStatusLabels} tones={maintenanceStatusTones} />,
  },
]

function VehiclesByStatusChart({ data }: { data: Dashboard['vehicles_by_status'] }) {
  const rows = VEHICLE_STATUSES.map((status) => ({
    status,
    label: vehicleStatusLabels[status],
    count: data[status] ?? 0,
  }))

  return (
    <div className="chart-box">
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={CHART_GRID_COLOR} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: CHART_AXIS_COLOR, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: CHART_AXIS_COLOR, fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: 'rgba(42, 120, 214, 0.06)' }} formatter={(value) => [value, 'Автомобілів']} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={56}>
            {rows.map((row) => (
              <Cell key={row.status} fill={vehicleStatusColors[row.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function DashboardPage() {
  const navigate = useNavigate()
  const query = useQuery({ queryKey: [queryKeys.dashboard], queryFn: dashboardApi.get })

  return (
    <>
      <PageHeader title="Панель керування" subtitle="Поточний стан автопарку" />
      <QueryBoundary {...query}>
        {(data) => (
          <div className="stack">
            <div className="kpi-grid">
              <KpiCard
                label="Автомобілів"
                value={formatNumber(data.vehicles_total)}
                hint={`Доступно: ${data.vehicles_by_status.available ?? 0}`}
              />
              <KpiCard label="Активних водіїв" value={formatNumber(data.drivers_active)} />
              <KpiCard label="Рейсів у дорозі" value={formatNumber(data.trips_in_progress)} />
              <KpiCard label="Рейсів цього місяця" value={formatNumber(data.trips_this_month)} />
              <KpiCard label="Витрати цього місяця" value={formatMoney(data.expenses_this_month)} />
              <KpiCard
                label="Непрочитані сповіщення"
                value={formatNumber(data.unread_notifications)}
                hint={<Link to="/notifications">Переглянути сповіщення →</Link>}
              />
            </div>

            <div className="grid-2">
              <Card title="Автомобілі за статусом">
                <VehiclesByStatusChart data={data.vehicles_by_status} />
              </Card>
              <Card
                title="Найближче ТО"
                flush
                actions={
                  <Button variant="ghost" size="sm" onClick={() => navigate('/maintenance')}>
                    Усі записи
                  </Button>
                }
              >
                <DataTable
                  columns={maintenanceColumns}
                  rows={data.upcoming_maintenance}
                  getRowKey={(m) => m.id}
                  emptyText="Запланованих робіт немає"
                  onRowClick={(m) => navigate(`/vehicles/${m.vehicle_id}`)}
                />
              </Card>
            </div>
          </div>
        )}
      </QueryBoundary>
    </>
  )
}
