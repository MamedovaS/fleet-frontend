import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, Textarea, type EntityFormProps } from '../components'
import { fromValue, toNumber, toOptionalString, useForm } from '../hooks/useForm'
import type { Vehicle, VehicleCreate } from '../types'
import { fuelTypeLabels, technicalConditionLabels, toOptions, vehicleStatusLabels } from '../utils/labels'

const MAX_YEAR = new Date().getFullYear() + 1

function toFormValues(vehicle?: Vehicle) {
  return {
    make: vehicle?.make ?? '',
    model: vehicle?.model ?? '',
    year: fromValue(vehicle?.year ?? new Date().getFullYear()),
    vin: vehicle?.vin ?? '',
    license_plate: vehicle?.license_plate ?? '',
    fuel_type: vehicle?.fuel_type ?? 'diesel',
    technical_condition: vehicle?.technical_condition ?? 'good',
    status: vehicle?.status ?? 'available',
    mileage: fromValue(vehicle?.mileage ?? 0),
    fuel_consumption: fromValue(vehicle?.fuel_consumption ?? ''),
    purchase_date: vehicle?.purchase_date ?? '',
    notes: vehicle?.notes ?? '',
  }
}

type VehicleFormValues = ReturnType<typeof toFormValues>

function toPayload(values: VehicleFormValues): VehicleCreate {
  return {
    make: values.make.trim(),
    model: values.model.trim(),
    year: toNumber(values.year),
    vin: values.vin.trim().toUpperCase(),
    license_plate: values.license_plate.trim().toUpperCase(),
    fuel_type: values.fuel_type as VehicleCreate['fuel_type'],
    technical_condition: values.technical_condition as VehicleCreate['technical_condition'],
    status: values.status as VehicleCreate['status'],
    mileage: Math.round(toNumber(values.mileage)),
    fuel_consumption: toNumber(values.fuel_consumption),
    purchase_date: toOptionalString(values.purchase_date),
    notes: toOptionalString(values.notes),
  }
}

export function VehicleForm({
  initial,
  submitting,
  error,
  onSubmit,
  onCancel,
}: EntityFormProps<Vehicle, VehicleCreate>) {
  const { values, register } = useForm<VehicleFormValues>(toFormValues(initial))

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(toPayload(values))
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="Марка" required>
          <Input {...register('make')} required maxLength={64} />
        </FormField>
        <FormField label="Модель" required>
          <Input {...register('model')} required maxLength={64} />
        </FormField>
        <FormField label="Рік випуску" required>
          <Input {...register('year')} type="number" min={1950} max={MAX_YEAR} required />
        </FormField>
        <FormField label="Держномер" required>
          <Input {...register('license_plate')} required maxLength={16} placeholder="AA1234BB" />
        </FormField>
        <FormField label="VIN" required hint="17 символів" className="span-2">
          <Input
            {...register('vin')}
            required
            minLength={17}
            maxLength={17}
            pattern="[A-HJ-NPR-Za-hj-npr-z0-9]{17}"
            title="17 символів: латинські літери (крім I, O, Q) та цифри"
          />
        </FormField>
        <FormField label="Тип пального" required>
          <Select {...register('fuel_type')} options={toOptions(fuelTypeLabels)} />
        </FormField>
        <FormField label="Технічний стан" required>
          <Select {...register('technical_condition')} options={toOptions(technicalConditionLabels)} />
        </FormField>
        <FormField label="Статус" required>
          <Select {...register('status')} options={toOptions(vehicleStatusLabels)} />
        </FormField>
        <FormField label="Пробіг, км" required>
          <Input {...register('mileage')} type="number" min={0} required />
        </FormField>
        <FormField label="Витрата пального, л/100 км" required>
          <Input {...register('fuel_consumption')} type="number" min={0} step="0.1" required />
        </FormField>
        <FormField label="Дата придбання">
          <Input {...register('purchase_date')} type="date" />
        </FormField>
        <FormField label="Примітки" className="span-2">
          <Textarea {...register('notes')} rows={3} />
        </FormField>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
