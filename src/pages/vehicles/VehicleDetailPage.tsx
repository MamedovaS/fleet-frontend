import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { vehiclesApi } from '../../api/vehicles'
import { expenseColumns, insuranceColumns, maintenanceColumns, tripColumns } from '../../columns'
import {
  Card,
  DataTable,
  DetailItem,
  Details,
  KpiCard,
  PageHeader,
  QueryBoundary,
  StatusBadge,
  Tabs,
} from '../../components'
import { queryKeys } from '../../hooks/queryKeys'
import type { VehicleHistory } from '../../types'
import { formatDate, formatKm, formatMoney, formatNumber } from '../../utils/format'
import {
  fuelTypeLabels,
  technicalConditionLabels,
  technicalConditionTones,
  vehicleStatusLabels,
  vehicleStatusTones,
} from '../../utils/labels'

type HistoryTab = 'trips' | 'maintenance' | 'expenses' | 'insurance'

const tripCols = tripColumns({ withVehicle: false })
const maintenanceCols = maintenanceColumns({ withVehicle: false })
const expenseCols = expenseColumns({ withVehicle: false })
const insuranceCols = insuranceColumns({ withVehicle: false })

function HistoryTabs({ history }: { history: VehicleHistory }) {
  const [tab, setTab] = useState<HistoryTab>('trips')

  return (
    <Card flush>
      <Tabs
        active={tab}
        onChange={setTab}
        tabs={[
          { key: 'trips', label: 'Рейси', count: history.trips.length },
          { key: 'maintenance', label: 'Техобслуговування', count: history.maintenance.length },
          { key: 'expenses', label: 'Витрати', count: history.expenses.length },
          { key: 'insurance', label: 'Страхування', count: history.insurance.length },
        ]}
      />
      {tab === 'trips' && <DataTable columns={tripCols} rows={history.trips} getRowKey={(r) => r.id} />}
      {tab === 'maintenance' && (
        <DataTable columns={maintenanceCols} rows={history.maintenance} getRowKey={(r) => r.id} />
      )}
      {tab === 'expenses' && <DataTable columns={expenseCols} rows={history.expenses} getRowKey={(r) => r.id} />}
      {tab === 'insurance' && <DataTable columns={insuranceCols} rows={history.insurance} getRowKey={(r) => r.id} />}
    </Card>
  )
}

function VehicleSummary({ history }: { history: VehicleHistory }) {
  const stats = useMemo(() => {
    const completed = history.trips.filter((t) => t.status === 'completed')
    return {
      trips: completed.length,
      distance: completed.reduce((sum, t) => sum + (t.distance_km ?? 0), 0),
      expenses: history.expenses.reduce((sum, e) => sum + e.amount, 0),
    }
  }, [history])

  return (
    <div className="kpi-grid">
      <KpiCard label="Пробіг" value={formatKm(history.vehicle.mileage)} />
      <KpiCard label="Завершених рейсів" value={formatNumber(stats.trips)} />
      <KpiCard label="Пройдено у рейсах" value={formatKm(stats.distance)} />
      <KpiCard label="Загальні витрати" value={formatMoney(stats.expenses)} />
    </div>
  )
}

export function VehicleDetailPage() {
  const id = Number(useParams().id)
  const query = useQuery({
    queryKey: [queryKeys.vehicles, 'history', id],
    queryFn: () => vehiclesApi.history(id),
    enabled: !Number.isNaN(id),
  })

  return (
    <QueryBoundary {...query}>
      {(history) => {
        const v = history.vehicle
        return (
          <>
            <PageHeader
              back={{ to: '/vehicles', label: 'До списку автомобілів' }}
              title={`${v.make} ${v.model}`}
              subtitle={`${v.license_plate} · VIN ${v.vin}`}
              actions={<StatusBadge value={v.status} labels={vehicleStatusLabels} tones={vehicleStatusTones} />}
            />
            <div className="stack">
              <Card title="Характеристики">
                <Details>
                  <DetailItem label="Рік випуску" value={v.year} />
                  <DetailItem label="Тип пального" value={fuelTypeLabels[v.fuel_type]} />
                  <DetailItem label="Витрата" value={`${formatNumber(v.fuel_consumption)} л/100 км`} />
                  <DetailItem
                    label="Технічний стан"
                    value={
                      <StatusBadge
                        value={v.technical_condition}
                        labels={technicalConditionLabels}
                        tones={technicalConditionTones}
                      />
                    }
                  />
                  <DetailItem label="Дата придбання" value={formatDate(v.purchase_date)} />
                  <DetailItem label="Примітки" value={v.notes || '—'} />
                </Details>
              </Card>
              <VehicleSummary history={history} />
              <HistoryTabs history={history} />
            </div>
          </>
        )
      }}
    </QueryBoundary>
  )
}
