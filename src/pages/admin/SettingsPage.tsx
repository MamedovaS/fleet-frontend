import { useQuery } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { getErrorMessage } from '../../api/client'
import { settingsApi } from '../../api/settings'
import { Alert, Button, Card, FormField, Input, PageHeader, QueryBoundary } from '../../components'
import { queryKeys } from '../../hooks/queryKeys'
import { useAction } from '../../hooks/useCrud'
import { fromValue, toNumber, useForm } from '../../hooks/useForm'
import type { Settings } from '../../types'

interface SettingField {
  name: keyof Settings
  label: string
  hint: string
  unit: string
}

const fields: SettingField[] = [
  {
    name: 'maintenance_interval_km',
    label: 'Інтервал ТО за пробігом',
    hint: 'Сповіщення «ТО за пробігом», коли з останнього ТО пройдено вказану відстань',
    unit: 'км',
  },
  {
    name: 'maintenance_reminder_days',
    label: 'Нагадування про планове ТО',
    hint: 'За скільки днів до запланованої дати ТО створювати сповіщення',
    unit: 'днів',
  },
  {
    name: 'insurance_reminder_days',
    label: 'Нагадування про страховку',
    hint: 'За скільки днів до закінчення поліса',
    unit: 'днів',
  },
  {
    name: 'license_reminder_days',
    label: 'Нагадування про посвідчення водія',
    hint: 'За скільки днів до закінчення терміну дії',
    unit: 'днів',
  },
  {
    name: 'medical_reminder_days',
    label: 'Нагадування про медогляд',
    hint: 'За скільки днів до закінчення терміну дії',
    unit: 'днів',
  },
]

type SettingsFormValues = Record<keyof Settings, string>

function toFormValues(settings: Settings): SettingsFormValues {
  return Object.fromEntries(fields.map((f) => [f.name, fromValue(settings[f.name])])) as SettingsFormValues
}

function SettingsForm({ settings }: { settings: Settings }) {
  const { values, register } = useForm<SettingsFormValues>(toFormValues(settings))
  const save = useAction((body: Settings) => settingsApi.update(body), {
    invalidate: [queryKeys.settings, queryKeys.notifications],
    successMessage: 'Налаштування збережено',
  })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const body = Object.fromEntries(
      fields.map((f) => [f.name, Math.round(toNumber(values[f.name]))]),
    ) as unknown as Settings
    save.mutate(body)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        {fields.map((field) => (
          <FormField key={field.name} label={`${field.label}, ${field.unit}`} hint={field.hint} required>
            <Input {...register(field.name)} type="number" min={1} required />
          </FormField>
        ))}
      </div>
      {save.error && <Alert tone="danger">{getErrorMessage(save.error)}</Alert>}
      <div className="form-actions">
        <Button type="submit" loading={save.isPending}>
          Зберегти налаштування
        </Button>
      </div>
    </form>
  )
}

export function SettingsPage() {
  const query = useQuery({ queryKey: [queryKeys.settings], queryFn: settingsApi.get })

  return (
    <>
      <PageHeader title="Налаштування системи" subtitle="Параметри нагадувань і планування техобслуговування" />
      <Card>
        <QueryBoundary {...query}>{(settings) => <SettingsForm settings={settings} />}</QueryBoundary>
      </Card>
    </>
  )
}
