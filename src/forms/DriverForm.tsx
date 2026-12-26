import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, type EntityFormProps } from '../components'
import { fromValue, toNumber, useForm } from '../hooks/useForm'
import type { Driver, DriverCreate } from '../types'
import { driverStatusLabels, toOptions } from '../utils/labels'

function toFormValues(driver?: Driver) {
  return {
    full_name: driver?.full_name ?? '',
    phone: driver?.phone ?? '',
    license_number: driver?.license_number ?? '',
    license_categories: driver?.license_categories ?? 'B',
    license_expiry: driver?.license_expiry ?? '',
    experience_years: fromValue(driver?.experience_years ?? 0),
    medical_check_date: driver?.medical_check_date ?? '',
    medical_check_expiry: driver?.medical_check_expiry ?? '',
    status: driver?.status ?? 'active',
  }
}

type DriverFormValues = ReturnType<typeof toFormValues>

function toPayload(values: DriverFormValues): DriverCreate {
  return {
    full_name: values.full_name.trim(),
    phone: values.phone.trim(),
    license_number: values.license_number.trim().toUpperCase(),
    license_categories: values.license_categories
      .split(',')
      .map((category) => category.trim().toUpperCase())
      .filter(Boolean)
      .join(','),
    license_expiry: values.license_expiry,
    experience_years: Math.round(toNumber(values.experience_years)),
    medical_check_date: values.medical_check_date,
    medical_check_expiry: values.medical_check_expiry,
    status: values.status as DriverCreate['status'],
  }
}

export function DriverForm({ initial, submitting, error, onSubmit, onCancel }: EntityFormProps<Driver, DriverCreate>) {
  const { values, register } = useForm<DriverFormValues>(toFormValues(initial))

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(toPayload(values))
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="ПІБ" required className="span-2">
          <Input {...register('full_name')} required maxLength={128} />
        </FormField>
        <FormField label="Телефон" required>
          <Input {...register('phone')} type="tel" required placeholder="+380..." />
        </FormField>
        <FormField label="Статус" required>
          <Select {...register('status')} options={toOptions(driverStatusLabels)} />
        </FormField>
        <FormField label="Номер посвідчення" required>
          <Input {...register('license_number')} required />
        </FormField>
        <FormField label="Категорії" required hint="Через кому, напр. B,C">
          <Input {...register('license_categories')} required pattern="[A-Za-z0-9 ,]+" />
        </FormField>
        <FormField label="Посвідчення дійсне до" required>
          <Input {...register('license_expiry')} type="date" required />
        </FormField>
        <FormField label="Стаж, років" required>
          <Input {...register('experience_years')} type="number" min={0} max={70} required />
        </FormField>
        <FormField label="Дата медогляду" required>
          <Input {...register('medical_check_date')} type="date" required />
        </FormField>
        <FormField label="Медогляд дійсний до" required>
          <Input
            {...register('medical_check_expiry')}
            type="date"
            min={values.medical_check_date || undefined}
            required
          />
        </FormField>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
