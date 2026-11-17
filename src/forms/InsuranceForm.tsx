import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, type EntityFormProps } from '../components'
import { fromValue, toNumber, useForm } from '../hooks/useForm'
import { useVehicleOptions } from '../hooks/useOptions'
import type { InsuranceCreate, InsurancePolicy } from '../types'
import { todayISO } from '../utils/format'
import { policyTypeLabels, toOptions } from '../utils/labels'

function toFormValues(policy?: InsurancePolicy) {
  return {
    vehicle_id: policy ? String(policy.vehicle_id) : '',
    provider: policy?.provider ?? '',
    policy_number: policy?.policy_number ?? '',
    policy_type: policy?.policy_type ?? 'OSAGO',
    start_date: policy?.start_date ?? todayISO(),
    end_date: policy?.end_date ?? '',
    cost: fromValue(policy?.cost),
  }
}

type InsuranceFormValues = ReturnType<typeof toFormValues>

function toPayload(values: InsuranceFormValues): InsuranceCreate {
  return {
    vehicle_id: Number(values.vehicle_id),
    provider: values.provider.trim(),
    policy_number: values.policy_number.trim(),
    policy_type: values.policy_type as InsuranceCreate['policy_type'],
    start_date: values.start_date,
    end_date: values.end_date,
    cost: toNumber(values.cost),
  }
}

export function InsuranceForm({
  initial,
  submitting,
  error,
  onSubmit,
  onCancel,
}: EntityFormProps<InsurancePolicy, InsuranceCreate>) {
  const { values, register } = useForm<InsuranceFormValues>(toFormValues(initial))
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
        <FormField label="Страхова компанія" required>
          <Input {...register('provider')} required maxLength={128} />
        </FormField>
        <FormField label="Номер поліса" required>
          <Input {...register('policy_number')} required maxLength={64} />
        </FormField>
        <FormField label="Тип поліса" required>
          <Select {...register('policy_type')} options={toOptions(policyTypeLabels)} />
        </FormField>
        <FormField
          label="Вартість, грн"
          required
          hint={initial ? undefined : 'Витрату категорії «Страхування» буде створено автоматично'}
        >
          <Input {...register('cost')} type="number" min={0} step="0.01" required />
        </FormField>
        <FormField label="Початок дії" required>
          <Input {...register('start_date')} type="date" required />
        </FormField>
        <FormField label="Закінчення дії" required>
          <Input {...register('end_date')} type="date" min={values.start_date || undefined} required />
        </FormField>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
