import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { vehiclesApi } from '../../api/vehicles'
import { FormField, Input, ResourcePage, Select, StatusBadge, type Column } from '../../components'
import { VehicleForm } from '../../forms/VehicleForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useAuth } from '../../hooks/useAuth'
import { useDebounce } from '../../hooks/useDebounce'
import type { Vehicle, VehicleStatus } from '../../types'
import { formatKm, formatNumber } from '../../utils/format'
import {
  fuelTypeLabels,
  technicalConditionLabels,
  technicalConditionTones,
  toOptions,
  vehicleStatusLabels,
  vehicleStatusTones,
} from '../../utils/labels'

const columns: Column<Vehicle>[] = [
  {
    key: 'vehicle',
    header: 'Автомобіль',
    render: (v) => (
      <div>
        <strong>
          {v.make} {v.model}
        </strong>
        <div className="text-muted" style={{ fontSize: 12 }}>
          {v.year} · {fuelTypeLabels[v.fuel_type]}
        </div>
      </div>
    ),
  },
  { key: 'plate', header: 'Держномер', render: (v) => <span className="nowrap">{v.license_plate}</span> },
  { key: 'vin', header: 'VIN', render: (v) => <code>{v.vin}</code> },
  { key: 'mileage', header: 'Пробіг', numeric: true, render: (v) => formatKm(v.mileage) },
  {
    key: 'consumption',
    header: 'л/100 км',
    numeric: true,
    render: (v) => formatNumber(v.fuel_consumption),
  },
  {
    key: 'condition',
    header: 'Техстан',
    render: (v) => (
      <StatusBadge value={v.technical_condition} labels={technicalConditionLabels} tones={technicalConditionTones} />
    ),
  },
  {
    key: 'status',
    header: 'Статус',
    render: (v) => <StatusBadge value={v.status} labels={vehicleStatusLabels} tones={vehicleStatusTones} />,
  },
]

interface VehiclesPageProps {
  /** `manage` = admin CRUD view, `view` = read-only list for all roles. */
  mode?: 'view' | 'manage'
}

export function VehiclesPage({ mode = 'view' }: VehiclesPageProps) {
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<VehicleStatus | ''>('')
  const debouncedSearch = useDebounce(search)
  const manage = mode === 'manage' && isAdmin

  return (
    <ResourcePage
      title={manage ? 'Керування автомобілями' : 'Автомобілі'}
      subtitle="Реєстр транспортних засобів підприємства"
      queryKey={queryKeys.vehicles}
      api={vehiclesApi}
      columns={columns}
      filters={{ search: debouncedSearch, status: status || undefined }}
      permissions={{ create: manage, edit: manage, remove: manage }}
      entityName={{ create: 'Додати автомобіль', edit: 'Редагування автомобіля' }}
      renderForm={(props) => <VehicleForm {...props} />}
      describeItem={(v) => `${v.make} ${v.model} (${v.license_plate})`}
      onRowClick={(v) => navigate(`/vehicles/${v.id}`)}
      headerActions={
        !manage && isAdmin ? (
          <Link to="/admin/vehicles" className="btn btn--secondary">
            Керувати
          </Link>
        ) : null
      }
      toolbar={
        <>
          <FormField label="Пошук">
            <Input
              type="search"
              placeholder="Марка, модель, номер, VIN"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </FormField>
          <FormField label="Статус">
            <Select
              value={status}
              onChange={(event) => setStatus(event.target.value as VehicleStatus | '')}
              options={toOptions(vehicleStatusLabels)}
              placeholder="Усі статуси"
            />
          </FormField>
        </>
      }
    />
  )
}
