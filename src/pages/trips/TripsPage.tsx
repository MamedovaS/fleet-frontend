import { useState } from 'react'
import { getErrorMessage } from '../../api/client'
import { tripsApi } from '../../api/trips'
import { tripColumns } from '../../columns'
import { Button, ConfirmDialog, DateRangePicker, FormField, ResourcePage, Select } from '../../components'
import { TripForm } from '../../forms/TripForm'
import { usePendingItem } from '../../hooks/useCrudModal'
import { useDriverOptions, useVehicleOptions } from '../../hooks/useOptions'
import { queryKeys } from '../../hooks/queryKeys'
import { useTripActions } from '../../hooks/useTripActions'
import type { Trip, TripFilters, TripStatus } from '../../types'
import { toOptions, tripStatusLabels } from '../../utils/labels'
import { CompleteTripDialog } from './CompleteTripDialog'

const columns = tripColumns()

export function TripsPage() {
  const [filters, setFilters] = useState<TripFilters>({})
  const vehicles = useVehicleOptions()
  const drivers = useDriverOptions()
  const { start, complete, cancel } = useTripActions()
  const completing = usePendingItem<Trip>()
  const cancelling = usePendingItem<Trip>()

  const updateFilter = (patch: Partial<TripFilters>) => setFilters((current) => ({ ...current, ...patch }))
  const toId = (value: string) => (value ? Number(value) : undefined)

  const rowActions = (trip: Trip) => (
    <>
      {trip.status === 'planned' && (
        <Button
          size="sm"
          onClick={() => start.mutate(trip.id)}
          loading={start.isPending && start.variables === trip.id}
        >
          Розпочати
        </Button>
      )}
      {trip.status === 'in_progress' && (
        <Button
          size="sm"
          onClick={() => {
            complete.reset()
            completing.open(trip)
          }}
        >
          Завершити
        </Button>
      )}
      {(trip.status === 'planned' || trip.status === 'in_progress') && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            cancel.reset()
            cancelling.open(trip)
          }}
        >
          Скасувати
        </Button>
      )}
    </>
  )

  return (
    <>
      <ResourcePage
        title="Рейси"
        subtitle="Облік використання транспорту: виїзди, водії, маршрути"
        queryKey={queryKeys.trips}
        api={tripsApi}
        columns={columns}
        filters={filters}
        invalidate={[queryKeys.vehicles]}
        permissions={{ create: true }}
        entityName={{ create: 'Новий рейс', edit: 'Редагування рейсу' }}
        renderForm={(props) => <TripForm {...props} />}
        describeItem={(t) => `рейс №${t.id}`}
        rowActions={rowActions}
        emptyText="Рейсів за обраними фільтрами не знайдено"
        toolbar={
          <>
            <FormField label="Статус">
              <Select
                value={filters.status ?? ''}
                onChange={(e) => updateFilter({ status: (e.target.value || undefined) as TripStatus | undefined })}
                options={toOptions(tripStatusLabels)}
                placeholder="Усі статуси"
              />
            </FormField>
            <FormField label="Автомобіль">
              <Select
                value={filters.vehicle_id ?? ''}
                onChange={(e) => updateFilter({ vehicle_id: toId(e.target.value) })}
                options={vehicles.options}
                placeholder="Усі автомобілі"
              />
            </FormField>
            <FormField label="Водій">
              <Select
                value={filters.driver_id ?? ''}
                onChange={(e) => updateFilter({ driver_id: toId(e.target.value) })}
                options={drivers.options}
                placeholder="Усі водії"
              />
            </FormField>
            <DateRangePicker value={filters} onChange={(range) => updateFilter(range)} />
            {Object.values(filters).some(Boolean) && (
              <Button variant="ghost" onClick={() => setFilters({})}>
                Скинути
              </Button>
            )}
          </>
        }
      />

      <CompleteTripDialog
        trip={completing.item}
        submitting={complete.isPending}
        error={complete.error ? getErrorMessage(complete.error) : null}
        onClose={completing.close}
        onSubmit={(body) =>
          completing.item && complete.mutate({ id: completing.item.id, body }, { onSuccess: completing.close })
        }
      />

      <ConfirmDialog
        open={cancelling.item !== null}
        title="Скасування рейсу"
        message={
          cancelling.item &&
          `Скасувати рейс №${cancelling.item.id} (${cancelling.item.route_from} → ${cancelling.item.route_to})?`
        }
        confirmLabel="Скасувати рейс"
        danger
        loading={cancel.isPending}
        error={cancel.error ? getErrorMessage(cancel.error) : null}
        onConfirm={() => cancelling.item && cancel.mutate(cancelling.item.id, { onSuccess: cancelling.close })}
        onCancel={cancelling.close}
      />
    </>
  )
}
