import { useParams } from 'react-router-dom'
import { driversApi } from '../../api/drivers'
import { tripsApi } from '../../api/trips'
import { tripColumns } from '../../columns'
import {
  Alert,
  Card,
  DataTable,
  DetailItem,
  Details,
  ExpiryBadge,
  PageHeader,
  QueryBoundary,
  StatusBadge,
} from '../../components'
import { queryKeys } from '../../hooks/queryKeys'
import { useResourceItem, useResourceList } from '../../hooks/useCrud'
import type { Driver } from '../../types'
import { describeExpiry, getExpiryState } from '../../utils/expiry'
import { formatDate } from '../../utils/format'
import { driverStatusLabels, driverStatusTones } from '../../utils/labels'

const columns = tripColumns({ withDriver: false })

function DocumentWarnings({ driver }: { driver: Driver }) {
  const checks = [
    { label: 'Посвідчення водія', date: driver.license_expiry },
    { label: 'Медогляд', date: driver.medical_check_expiry },
  ]
    .map((doc) => ({ ...doc, state: getExpiryState(doc.date) }))
    .filter((doc) => doc.state !== 'ok')

  if (checks.length === 0) return null

  return (
    <div className="stack">
      {checks.map((doc) => (
        <Alert
          key={doc.label}
          tone={doc.state === 'expired' ? 'danger' : 'warning'}
          title={doc.state === 'expired' ? `${doc.label}: термін дії минув` : `${doc.label}: термін спливає`}
        >
          Дійсний до {formatDate(doc.date)} ({describeExpiry(doc.date)}). Водія не буде допущено до рейсу з
          простроченими документами.
        </Alert>
      ))}
    </div>
  )
}

export function DriverDetailPage() {
  const id = Number(useParams().id)
  const driverQuery = useResourceItem(queryKeys.drivers, driversApi, id)
  const tripsQuery = useResourceList(queryKeys.trips, tripsApi, { driver_id: id })

  return (
    <QueryBoundary {...driverQuery}>
      {(driver) => (
        <>
          <PageHeader
            back={{ to: '/drivers', label: 'До списку водіїв' }}
            title={driver.full_name}
            subtitle={driver.phone}
            actions={<StatusBadge value={driver.status} labels={driverStatusLabels} tones={driverStatusTones} />}
          />
          <div className="stack">
            <DocumentWarnings driver={driver} />
            <Card title="Документи та кваліфікація">
              <Details>
                <DetailItem label="Номер посвідчення" value={driver.license_number} />
                <DetailItem label="Категорії" value={driver.license_categories} />
                <DetailItem label="Посвідчення дійсне до" value={<ExpiryBadge date={driver.license_expiry} />} />
                <DetailItem label="Стаж" value={`${driver.experience_years} р.`} />
                <DetailItem label="Останній медогляд" value={formatDate(driver.medical_check_date)} />
                <DetailItem label="Медогляд дійсний до" value={<ExpiryBadge date={driver.medical_check_expiry} />} />
              </Details>
            </Card>
            <Card title="Рейси водія" flush>
              <DataTable
                columns={columns}
                rows={tripsQuery.data}
                loading={tripsQuery.isLoading}
                getRowKey={(t) => t.id}
                emptyText="Рейсів ще не було"
              />
            </Card>
          </div>
        </>
      )}
    </QueryBoundary>
  )
}
