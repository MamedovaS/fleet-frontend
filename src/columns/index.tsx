/**
 * Column definitions shared between list pages and the vehicle history tabs.
 * Factories accept options to hide the vehicle/driver column where it is redundant.
 */
import { Link } from 'react-router-dom'
import { Badge, StatusBadge, type Column } from '../components'
import type { Expense, InsurancePolicy, MaintenanceRecord, Trip } from '../types'
import { getExpiryState, expiryTones } from '../utils/expiry'
import { formatDate, formatDateTime, formatKm, formatMoney, formatNumber, formatVehicle } from '../utils/format'
import {
  expenseCategoryLabels,
  expenseCategoryTones,
  maintenanceStatusLabels,
  maintenanceStatusTones,
  maintenanceTypeLabels,
  policyTypeLabels,
  tripStatusLabels,
  tripStatusTones,
} from '../utils/labels'

interface ColumnOptions {
  withVehicle?: boolean
  withDriver?: boolean
}

function vehicleColumn<T extends { vehicle_id: number; vehicle: Parameters<typeof formatVehicle>[0] }>(): Column<T> {
  return {
    key: 'vehicle',
    header: 'Автомобіль',
    render: (row) => (
      <Link to={`/vehicles/${row.vehicle_id}`} onClick={(e) => e.stopPropagation()}>
        {formatVehicle(row.vehicle)}
      </Link>
    ),
  }
}

export function tripColumns({ withVehicle = true, withDriver = true }: ColumnOptions = {}): Column<Trip>[] {
  const columns: Column<Trip>[] = [
    { key: 'id', header: '№', render: (t) => t.id },
    {
      key: 'departure',
      header: 'Виїзд / повернення',
      render: (t) => (
        <div className="nowrap">
          {formatDateTime(t.departure_at)}
          {t.return_at && <div className="text-muted">{formatDateTime(t.return_at)}</div>}
        </div>
      ),
    },
    {
      key: 'route',
      header: 'Маршрут',
      render: (t) => (
        <div>
          {t.route_from} → {t.route_to}
          {t.purpose && (
            <div className="text-muted" style={{ fontSize: 12 }}>
              {t.purpose}
            </div>
          )}
        </div>
      ),
    },
  ]
  if (withVehicle) columns.push(vehicleColumn<Trip>())
  if (withDriver)
    columns.push({
      key: 'driver',
      header: 'Водій',
      render: (t) => (
        <Link to={`/drivers/${t.driver_id}`} onClick={(e) => e.stopPropagation()}>
          {t.driver?.full_name ?? `#${t.driver_id}`}
        </Link>
      ),
    })
  columns.push(
    { key: 'distance', header: 'Відстань', numeric: true, render: (t) => formatKm(t.distance_km) },
    {
      key: 'status',
      header: 'Статус',
      render: (t) => <StatusBadge value={t.status} labels={tripStatusLabels} tones={tripStatusTones} />,
    },
  )
  return columns
}

export function maintenanceColumns({ withVehicle = true }: ColumnOptions = {}): Column<MaintenanceRecord>[] {
  const columns: Column<MaintenanceRecord>[] = [
    {
      key: 'date',
      header: 'Дата',
      render: (m) => (
        <div className="nowrap">
          {formatDate(m.scheduled_date)}
          {m.completed_date && <div className="text-muted">викон.: {formatDate(m.completed_date)}</div>}
        </div>
      ),
    },
  ]
  if (withVehicle) columns.push(vehicleColumn<MaintenanceRecord>())
  columns.push(
    {
      key: 'type',
      header: 'Вид робіт',
      render: (m) => (
        <div>
          {maintenanceTypeLabels[m.type]}
          {m.description && (
            <div className="text-muted" style={{ fontSize: 12 }}>
              {m.description}
            </div>
          )}
        </div>
      ),
    },
    { key: 'provider', header: 'СТО', render: (m) => m.service_provider ?? '—' },
    { key: 'mileage', header: 'Пробіг', numeric: true, render: (m) => formatKm(m.mileage_at_service) },
    { key: 'cost', header: 'Вартість', numeric: true, render: (m) => formatMoney(m.cost) },
    {
      key: 'status',
      header: 'Статус',
      render: (m) => <StatusBadge value={m.status} labels={maintenanceStatusLabels} tones={maintenanceStatusTones} />,
    },
  )
  return columns
}

export function expenseColumns({ withVehicle = true }: ColumnOptions = {}): Column<Expense>[] {
  const columns: Column<Expense>[] = [
    { key: 'date', header: 'Дата', render: (e) => <span className="nowrap">{formatDate(e.date)}</span> },
    {
      key: 'category',
      header: 'Категорія',
      render: (e) => <StatusBadge value={e.category} labels={expenseCategoryLabels} tones={expenseCategoryTones} />,
    },
  ]
  if (withVehicle) columns.push(vehicleColumn<Expense>())
  columns.push(
    { key: 'description', header: 'Опис', render: (e) => e.description ?? '—' },
    {
      key: 'liters',
      header: 'Літри',
      numeric: true,
      render: (e) => (e.category === 'fuel' && e.liters != null ? `${formatNumber(e.liters)} л` : '—'),
    },
    { key: 'odometer', header: 'Одометр', numeric: true, render: (e) => formatKm(e.odometer) },
    { key: 'amount', header: 'Сума', numeric: true, render: (e) => <strong>{formatMoney(e.amount)}</strong> },
  )
  return columns
}

export function insuranceColumns({ withVehicle = true }: ColumnOptions = {}): Column<InsurancePolicy>[] {
  const columns: Column<InsurancePolicy>[] = [
    { key: 'number', header: 'Номер поліса', render: (p) => <strong>{p.policy_number}</strong> },
    {
      key: 'type',
      header: 'Тип',
      render: (p) => <Badge tone="info">{policyTypeLabels[p.policy_type] ?? p.policy_type}</Badge>,
    },
    { key: 'provider', header: 'Страховик', render: (p) => p.provider },
  ]
  if (withVehicle) columns.push(vehicleColumn<InsurancePolicy>())
  columns.push(
    {
      key: 'period',
      header: 'Діє',
      render: (p) => {
        const state = getExpiryState(p.end_date)
        return (
          <span className="nowrap">
            {formatDate(p.start_date)} — {formatDate(p.end_date)}{' '}
            {state !== 'ok' && (
              <Badge tone={expiryTones[state]}>{state === 'expired' ? 'закінчився' : 'спливає'}</Badge>
            )}
          </span>
        )
      },
    },
    { key: 'cost', header: 'Вартість', numeric: true, render: (p) => formatMoney(p.cost) },
  )
  return columns
}
