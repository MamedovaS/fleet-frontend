import type { DateRange } from '../types'
import { FormField, Input } from './FormField'

interface DateRangePickerProps {
  value: DateRange
  onChange: (value: DateRange) => void
  fromLabel?: string
  toLabel?: string
}

export function DateRangePicker({
  value,
  onChange,
  fromLabel = 'Дата з',
  toLabel = 'Дата по',
}: DateRangePickerProps) {
  return (
    <>
      <FormField label={fromLabel}>
        <Input
          type="date"
          value={value.date_from ?? ''}
          max={value.date_to || undefined}
          onChange={(event) => onChange({ ...value, date_from: event.target.value || undefined })}
        />
      </FormField>
      <FormField label={toLabel}>
        <Input
          type="date"
          value={value.date_to ?? ''}
          min={value.date_from || undefined}
          onChange={(event) => onChange({ ...value, date_to: event.target.value || undefined })}
        />
      </FormField>
    </>
  )
}
