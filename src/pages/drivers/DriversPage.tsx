import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { driversApi } from '../../api/drivers'
import { ExpiryBadge, FormField, Input, ResourcePage, Select, StatusBadge, type Column } from '../../components'
import { DriverForm } from '../../forms/DriverForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useAuth } from '../../hooks/useAuth'
import { useDebounce } from '../../hooks/useDebounce'
import type { Driver, DriverStatus } from '../../types'
import { getExpiryState } from '../../utils/expiry'
import { driverStatusLabels, driverStatusTones, toOptions } from '../../utils/labels'

const columns: Column<Driver>[] = [
  {
    key: 'name',
    header: 'Водій',
    render: (d) => (
      <div>
        <strong>{d.full_name}</strong>
        <div className="text-muted" style={{ fontSize: 12 }}>
          {d.phone}
        </div>
      </div>
    ),
  },
  {
    key: 'license',
    header: 'Посвідчення',
    render: (d) => (
      <div>
        {d.license_number}
        <div className="text-muted" style={{ fontSize: 12 }}>
          Кат.: {d.license_categories}
        </div>
      </div>
    ),
  },
  { key: 'experience', header: 'Стаж', numeric: true, render: (d) => `${d.experience_years} р.` },
  { key: 'license_expiry', header: 'Посвідчення до', render: (d) => <ExpiryBadge date={d.license_expiry} /> },
  { key: 'medical', header: 'Медогляд до', render: (d) => <ExpiryBadge date={d.medical_check_expiry} /> },
  {
    key: 'status',
    header: 'Статус',
    render: (d) => <StatusBadge value={d.status} labels={driverStatusLabels} tones={driverStatusTones} />,
  },
]

/** Active drivers with an expired license or medical check are highlighted. */
function hasExpiredDocuments(driver: Driver): boolean {
  return (
    getExpiryState(driver.license_expiry) === 'expired' || getExpiryState(driver.medical_check_expiry) === 'expired'
  )
}

interface DriversPageProps {
  mode?: 'view' | 'manage'
}

export function DriversPage({ mode = 'view' }: DriversPageProps) {
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<DriverStatus | ''>('')
  const debouncedSearch = useDebounce(search)
  const manage = mode === 'manage' && isAdmin

  return (
    <ResourcePage
      title={manage ? 'Керування водіями' : 'Водії'}
      subtitle="База водіїв: посвідчення, стаж, медогляди"
      queryKey={queryKeys.drivers}
      api={driversApi}
      columns={columns}
      filters={{ search: debouncedSearch, status: status || undefined }}
      permissions={{ create: manage, edit: manage, remove: manage }}
      entityName={{ create: 'Додати водія', edit: 'Редагування водія' }}
      renderForm={(props) => <DriverForm {...props} />}
      describeItem={(d) => d.full_name}
      onRowClick={(d) => navigate(`/drivers/${d.id}`)}
      rowClassName={(d) => (d.status === 'active' && hasExpiredDocuments(d) ? 'is-highlighted' : undefined)}
      headerActions={
        !manage && isAdmin ? (
          <Link to="/admin/drivers" className="btn btn--secondary">
            Керувати
          </Link>
        ) : null
      }
      toolbar={
        <>
          <FormField label="Пошук">
            <Input
              type="search"
              placeholder="ПІБ, телефон, посвідчення"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </FormField>
          <FormField label="Статус">
            <Select
              value={status}
              onChange={(event) => setStatus(event.target.value as DriverStatus | '')}
              options={toOptions(driverStatusLabels)}
              placeholder="Усі статуси"
            />
          </FormField>
        </>
      }
    />
  )
}
