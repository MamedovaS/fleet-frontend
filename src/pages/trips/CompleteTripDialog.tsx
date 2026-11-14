import { useState, type FormEvent } from 'react'
import { FormActions, FormField, Input, Modal } from '../../components'
import type { Trip, TripComplete } from '../../types'
import { formatKm, fromDateTimeInput, toDateTimeInput } from '../../utils/format'

interface CompleteTripDialogProps {
  trip: Trip | null
  submitting: boolean
  error: string | null
  onSubmit: (body: TripComplete) => void
  onClose: () => void
}

function CompleteTripForm({ trip, submitting, error, onSubmit, onClose }: CompleteTripDialogProps & { trip: Trip }) {
  const [endMileage, setEndMileage] = useState(trip.start_mileage != null ? String(trip.start_mileage) : '')
  const [returnAt, setReturnAt] = useState(() => toDateTimeInput(new Date()))
  const start = trip.start_mileage ?? 0
  const distance = endMileage === '' ? null : Number(endMileage) - start

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit({ end_mileage: Math.round(Number(endMileage)), return_at: fromDateTimeInput(returnAt) })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <p className="text-muted">
        Рейс №{trip.id}: {trip.route_from} → {trip.route_to}
      </p>
      <div className="form-grid">
        <FormField
          label="Кінцевий пробіг, км"
          required
          hint={`Початковий: ${formatKm(trip.start_mileage)}${distance != null && distance >= 0 ? ` · відстань ${formatKm(distance)}` : ''}`}
        >
          <Input
            type="number"
            min={start}
            value={endMileage}
            onChange={(event) => setEndMileage(event.target.value)}
            required
            autoFocus
          />
        </FormField>
        <FormField label="Дата та час повернення">
          <Input type="datetime-local" value={returnAt} onChange={(event) => setReturnAt(event.target.value)} />
        </FormField>
      </div>
      <FormActions
        submitting={submitting}
        error={error}
        errorTitle="Не вдалося завершити рейс"
        submitLabel="Завершити рейс"
        onCancel={onClose}
      />
    </form>
  )
}

/** Modal asking for the odometer value when completing a trip. */
export function CompleteTripDialog(props: CompleteTripDialogProps) {
  return (
    <Modal open={props.trip !== null} title="Завершення рейсу" onClose={props.onClose}>
      {props.trip && <CompleteTripForm key={props.trip.id} {...props} trip={props.trip} />}
    </Modal>
  )
}
