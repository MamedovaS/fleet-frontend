import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Modal } from '../../components'
import { fromValue, toNumber, useForm } from '../../hooks/useForm'
import type { MaintenanceComplete, MaintenanceRecord } from '../../types'
import { formatVehicle, todayISO } from '../../utils/format'
import { maintenanceTypeLabels } from '../../utils/labels'

interface CompleteMaintenanceDialogProps {
  record: MaintenanceRecord | null
  submitting: boolean
  error: string | null
  onSubmit: (body: MaintenanceComplete) => void
  onClose: () => void
}

function CompleteMaintenanceForm({
  record,
  submitting,
  error,
  onSubmit,
  onClose,
}: CompleteMaintenanceDialogProps & { record: MaintenanceRecord }) {
  const { values, register } = useForm({
    completed_date: todayISO(),
    cost: fromValue(record.cost || ''),
    mileage_at_service: fromValue(record.mileage_at_service),
  })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const body: MaintenanceComplete = { completed_date: values.completed_date }
    if (values.cost !== '') body.cost = toNumber(values.cost)
    if (values.mileage_at_service !== '') body.mileage_at_service = Math.round(toNumber(values.mileage_at_service))
    onSubmit(body)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <p className="text-muted">
        {maintenanceTypeLabels[record.type]} · {formatVehicle(record.vehicle)}
      </p>
      <div className="form-grid">
        <FormField label="Дата виконання" required>
          <Input {...register('completed_date')} type="date" required />
        </FormField>
        <FormField label="Фактична вартість, грн" hint="Якщо > 0 — автоматично створиться витрата">
          <Input {...register('cost')} type="number" min={0} step="0.01" />
        </FormField>
        <FormField label="Пробіг на момент ТО, км">
          <Input {...register('mileage_at_service')} type="number" min={0} />
        </FormField>
      </div>
      <FormActions
        submitting={submitting}
        error={error}
        errorTitle="Не вдалося завершити ТО"
        submitLabel="Позначити виконаним"
        onCancel={onClose}
      />
    </form>
  )
}

export function CompleteMaintenanceDialog(props: CompleteMaintenanceDialogProps) {
  return (
    <Modal open={props.record !== null} title="Завершення техобслуговування" onClose={props.onClose}>
      {props.record && <CompleteMaintenanceForm key={props.record.id} {...props} record={props.record} />}
    </Modal>
  )
}
