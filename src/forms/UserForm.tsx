import type { FormEvent } from 'react'
import { FormActions, FormField, Input, Select, type EntityFormProps } from '../components'
import { useForm } from '../hooks/useForm'
import type { User, UserCreate } from '../types'
import { toOptions, userRoleLabels } from '../utils/labels'

function toFormValues(user?: User) {
  return {
    username: user?.username ?? '',
    full_name: user?.full_name ?? '',
    role: user?.role ?? 'dispatcher',
    is_active: user?.is_active ?? true,
    password: '',
  }
}

type UserFormValues = ReturnType<typeof toFormValues>

const MIN_PASSWORD_LENGTH = 6

/**
 * On edit the password is optional: an empty field keeps the current password
 * (the key is omitted from the PUT body).
 */
function toPayload(values: UserFormValues): UserCreate {
  const payload = {
    username: values.username.trim(),
    full_name: values.full_name.trim(),
    role: values.role as UserCreate['role'],
    is_active: values.is_active,
  }
  return (values.password ? { ...payload, password: values.password } : payload) as UserCreate
}

export function UserForm({ initial, submitting, error, onSubmit, onCancel }: EntityFormProps<User, UserCreate>) {
  const { values, register, registerCheckbox } = useForm<UserFormValues>(toFormValues(initial))
  const isEdit = Boolean(initial)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit(toPayload(values))
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="Логін" required>
          <Input {...register('username')} required minLength={3} maxLength={64} autoComplete="off" />
        </FormField>
        <FormField label="ПІБ" required>
          <Input {...register('full_name')} required maxLength={128} />
        </FormField>
        <FormField label="Роль" required>
          <Select {...register('role')} options={toOptions(userRoleLabels)} />
        </FormField>
        <FormField
          label={isEdit ? 'Новий пароль' : 'Пароль'}
          required={!isEdit}
          hint={isEdit ? 'Залиште порожнім, щоб не змінювати' : `Мінімум ${MIN_PASSWORD_LENGTH} символів`}
        >
          <Input
            {...register('password')}
            type="password"
            required={!isEdit}
            minLength={MIN_PASSWORD_LENGTH}
            autoComplete="new-password"
          />
        </FormField>
        <label className="checkbox span-2">
          <input type="checkbox" {...registerCheckbox('is_active')} />
          Обліковий запис активний
        </label>
      </div>
      <FormActions submitting={submitting} error={error} onCancel={onCancel} />
    </form>
  )
}
