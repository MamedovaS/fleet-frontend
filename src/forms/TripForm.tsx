import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, Textarea, type EntityFormProps } from '../components'
import { useForm } from '../hooks/useForm'
import { useDriverOptions, useVehicleOptions } from '../hooks/useOptions'
import type { Driver, Trip, TripCreate, Vehicle } from '../types'
import { fromDateTimeInput, toDateTimeInput } from '../utils/format'

// Only obviously unusable records are hidden; the remaining business rules
// (technical condition, license / medical expiry, busy driver…) are validated by the backend.
const isSelectableVehicle = (vehicle: Vehicle) => vehicle.status !== 'decommissioned'
const isSelectableDriver = (driver: Driver) => driver.status !== 'dismissed'

function toFormValues(trip?: Trip) {
  return {
    vehicle_id: trip ? String(trip.vehicle_id) : '',
    driver_id: trip ? String(trip.driver_id) : '',
    departure_at: trip ? trip.departure_at.slice(0, 16) : toDateTimeInput(new Date()),
    route_from: trip?.route_from ?? '',
    route_to: trip?.route_to ?? '',
    purpose: trip?.purpose ?? '',
  }
}

type TripFormValues = ReturnType<typeof toFormValues>

function toPayload(values: TripFormValues): TripCreate {
  return {
    vehicle_id: Number(values.vehicle_id),
    driver_id: Number(values.driver_id),
    departure_at: fromDateTimeInput(values.departure_at),
    route_from: values.route_from.trim(),
    route_to: values.route_to.trim(),
    purpose: values.purpose.trim() || null,
  }
}

export function TripForm({ initial, submitting, error, onSubmit, onCancel }: EntityFormProps<Trip, TripCreate>) {
  const { values, register } = useForm<TripFormValues>(toFormValues(initial))
  const vehicles = useVehicleOptions(isSelectableVehicle)
  const drivers = useDriverOptions(isSelectableDriver)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(toPayload(values))
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="Автомобіль" required>
          <Select
            {...register('vehicle_id')}
            options={vehicles.options}
            placeholder={vehicles.isLoading ? 'Завантаження…' : 'Оберіть автомобіль'}
            required
          />
        </FormField>
        <FormField label="Водій" required>
          <Select
            {...register('driver_id')}
            options={drivers.options}
            placeholder={drivers.isLoading ? 'Завантаження…' : 'Оберіть водія'}
            required
          />
        </FormField>
        <FormField label="Дата та час виїзду" required className="span-2">
          <Input {...register('departure_at')} type="datetime-local" required />
        </FormField>
        <FormField label="Звідки" required>
          <Input {...register('route_from')} required maxLength={128} placeholder="Київ" />
        </FormField>
        <FormField label="Куди" required>
          <Input {...register('route_to')} required maxLength={128} placeholder="Житомир" />
        </FormField>
        <FormField label="Мета поїздки" className="span-2">
          <Textarea {...register('purpose')} rows={2} />
        </FormField>
      </div>
      <FormActions
        submitting={submitting}
        error={error}
        errorTitle="Рейс не пройшов перевірку"
        submitLabel={initial ? 'Зберегти' : 'Запланувати рейс'}
        onCancel={onCancel}
      />
    </form>
  )
}
