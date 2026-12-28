import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, Textarea, type EntityFormProps } from '../components'
import { fromValue, toNumber, toOptionalNumber, toOptionalString, useForm } from '../hooks/useForm'
import { useVehicleOptions } from '../hooks/useOptions'
import type { Expense, ExpenseCreate } from '../types'
import { todayISO } from '../utils/format'
import { expenseCategoryLabels, toOptions } from '../utils/labels'

function toFormValues(expense?: Expense) {
  return {
    vehicle_id: expense ? String(expense.vehicle_id) : '',
    category: expense?.category ?? 'fuel',
    amount: fromValue(expense?.amount),
    date: expense?.date ?? todayISO(),
    description: expense?.description ?? '',
    liters: fromValue(expense?.liters),
    odometer: fromValue(expense?.odometer),
  }
}

type ExpenseFormValues = ReturnType<typeof toFormValues>

function toPayload(values: ExpenseFormValues): ExpenseCreate {
  const isFuel = values.category === 'fuel'
  return {
    vehicle_id: Number(values.vehicle_id),
    category: values.category as ExpenseCreate['category'],
    amount: toNumber(values.amount),
    date: values.date,
    description: toOptionalString(values.description),
    liters: isFuel ? toOptionalNumber(values.liters) : null,
    odometer: toOptionalNumber(values.odometer),
  }
}

export function ExpenseForm({
  initial,
  submitting,
  error,
  onSubmit,
  onCancel,
}: EntityFormProps<Expense, ExpenseCreate>) {
  const { values, register } = useForm<ExpenseFormValues>(toFormValues(initial))
  const vehicles = useVehicleOptions()
  const isFuel = values.category === 'fuel'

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
        <FormField label="Категорія" required>
          <Select {...register('category')} options={toOptions(expenseCategoryLabels)} />
        </FormField>
        <FormField label="Дата" required>
          <Input {...register('date')} type="date" required />
        </FormField>
        <FormField label="Сума, грн" required>
          <Input {...register('amount')} type="number" min={0.01} step="0.01" required />
        </FormField>
        <FormField label="Показник одометра, км">
          <Input {...register('odometer')} type="number" min={0} />
        </FormField>
        {isFuel && (
          <FormField label="Заправлено, л" required>
            <Input {...register('liters')} type="number" min={0.1} step="0.01" required />
          </FormField>
        )}
        <FormField label="Опис" className="span-2">
          <Textarea {...register('description')} rows={2} />
        </FormField>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
