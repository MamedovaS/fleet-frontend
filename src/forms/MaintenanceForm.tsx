import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, Textarea, type EntityFormProps } from '../components'
import { fromValue, toNumber, toOptionalNumber, toOptionalString, useForm } from '../hooks/useForm'
import { useVehicleOptions } from '../hooks/useOptions'
import type { MaintenanceCreate, MaintenanceRecord } from '../types'
import { todayISO } from '../utils/format'
import { maintenanceTypeLabels, toOptions } from '../utils/labels'

function toFormValues(record?: MaintenanceRecord) {
  return {
    vehicle_id: record ? String(record.vehicle_id) : '',
    type: record?.type ?? 'oil_change',
    scheduled_date: record?.scheduled_date ?? todayISO(),
    description: record?.description ?? '',
    service_provider: record?.service_provider ?? '',
    cost: fromValue(record?.cost ?? 0),
    mileage_at_service: fromValue(record?.mileage_at_service),
  }
}

type MaintenanceFormValues = ReturnType<typeof toFormValues>

function toPayload(values: MaintenanceFormValues): MaintenanceCreate {
  return {
    vehicle_id: Number(values.vehicle_id),
    type: values.type as MaintenanceCreate['type'],
    scheduled_date: values.scheduled_date,
    description: toOptionalString(values.description),
    service_provider: toOptionalString(values.service_provider),
    cost: values.cost === '' ? 0 : toNumber(values.cost),
    mileage_at_service: toOptionalNumber(values.mileage_at_service),
  }
}

export function MaintenanceForm({
  initial,
  submitting,
  error,
  onSubmit,
  onCancel,
}: EntityFormProps<MaintenanceRecord, MaintenanceCreate>) {
  const { values, register } = useForm<MaintenanceFormValues>(toFormValues(initial))
  const vehicles = useVehicleOptions()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(toPayload(values))
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="Автомобіль" required className="span-2">
          <Select {...register('vehicle_id')} options={vehicles.options} placeholder="Оберіть автомобіль" required />
        </FormField>
        <FormField label="Вид робіт" required>
          <Select {...register('type')} options={toOptions(maintenanceTypeLabels)} />
        </FormField>
        <FormField label="Запланована дата" required>
          <Input {...register('scheduled_date')} type="date" required />
        </FormField>
        <FormField label="СТО / виконавець">
          <Input {...register('service_provider')} maxLength={128} />
        </FormField>
        <FormField label="Орієнтовна вартість, грн">
          <Input {...register('cost')} type="number" min={0} step="0.01" />
        </FormField>
        <FormField label="Пробіг на момент ТО, км">
          <Input {...register('mileage_at_service')} type="number" min={0} />
        </FormField>
        <FormField label="Опис робіт" className="span-2">
          <Textarea {...register('description')} rows={3} />
        </FormField>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
