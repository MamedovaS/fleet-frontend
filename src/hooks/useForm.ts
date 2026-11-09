import { useCallback, useState, type ChangeEvent } from 'react'

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

/**
 * Minimal controlled-form state. Values are kept as they come from inputs;
 * conversion to API payloads happens in each form's `toPayload` function.
 */
export function useForm<T extends Record<string, string | boolean>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues)

  const setValue = useCallback(<K extends keyof T>(name: K, value: T[K]) => {
    setValues((current) => ({ ...current, [name]: value }))
  }, [])

  /** Binds a text-like input / select / textarea to a string field. */
  const register = useCallback(
    <K extends keyof T>(name: K) => ({
      name: String(name),
      value: String(values[name] ?? ''),
      onChange: (event: ChangeEvent<FieldElement>) => setValue(name, event.target.value as T[K]),
    }),
    [values, setValue],
  )

  /** Binds a checkbox to a boolean field. */
  const registerCheckbox = useCallback(
    <K extends keyof T>(name: K) => ({
      name: String(name),
      checked: Boolean(values[name]),
      onChange: (event: ChangeEvent<HTMLInputElement>) => setValue(name, event.target.checked as T[K]),
    }),
    [values, setValue],
  )

  const reset = useCallback((next: T) => setValues(next), [])

  return { values, setValue, register, registerCheckbox, reset }
}

/* ---------- Helpers for converting form strings to payload values ---------- */

export const toNumber = (value: string): number => Number(value.replace(',', '.'))

export const toOptionalNumber = (value: string): number | null =>
  value.trim() === '' ? null : toNumber(value)

export const toOptionalString = (value: string): string | null => (value.trim() === '' ? null : value.trim())

export const fromValue = (value: string | number | null | undefined): string =>
  value === null || value === undefined ? '' : String(value)
