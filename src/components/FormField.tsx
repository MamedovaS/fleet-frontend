import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

interface FormFieldProps {
  label: string
  required?: boolean
  hint?: ReactNode
  error?: string | null
  className?: string
  children: ReactNode
}

/** Label + control + hint/error wrapper used by every form. */
export function FormField({ label, required, hint, error, className = '', children }: FormFieldProps) {
  return (
    <label className={`field ${className}`}>
      <span className="field__label">
        {label}
        {required && <span className="field__required">*</span>}
      </span>
      {children}
      {error ? <span className="field__error">{error}</span> : hint && <span className="field__hint">{hint}</span>}
    </label>
  )
}

export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`input ${className}`} {...props} />
}

export function Textarea({ className = '', ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`textarea ${className}`} {...props} />
}

export interface SelectOption<V extends string | number = string> {
  value: V
  label: string
}

interface SelectProps<V extends string | number> extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption<V>[]
  /** When provided, adds an empty first option (e.g. "Усі"). */
  placeholder?: string
}

export function Select<V extends string | number>({
  options,
  placeholder,
  className = '',
  ...props
}: SelectProps<V>) {
  return (
    <select className={`select ${className}`} {...props}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
