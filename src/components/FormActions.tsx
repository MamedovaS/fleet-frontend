import { Alert } from './Alert'
import { Button } from './Button'

interface FormActionsProps {
  submitting: boolean
  error?: string | null
  submitLabel?: string
  errorTitle?: string
  onCancel: () => void
}

/** Error banner + Cancel/Save buttons shown at the bottom of every entity form. */
export function FormActions({
  submitting,
  error,
  submitLabel = 'Зберегти',
  errorTitle = 'Не вдалося зберегти',
  onCancel,
}: FormActionsProps) {
  return (
    <>
      {error && (
        <Alert tone="danger" title={errorTitle}>
          {error}
        </Alert>
      )}
      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Скасувати
        </Button>
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </>
  )
}

/** Props shared by all create/edit entity forms. */
export interface EntityFormProps<T, TPayload> {
  initial?: T
  submitting: boolean
  error: string | null
  onSubmit: (payload: TPayload) => void
  onCancel: () => void
}
