import type { ReactNode } from 'react'
import { getErrorMessage } from '../api/client'
import { Alert } from './Alert'

export function Loader({ text = 'Завантаження…' }: { text?: string }) {
  return (
    <div className="loader">
      <span className="spinner" aria-hidden />
      <div>{text}</div>
    </div>
  )
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>
}

export function ErrorState({ error }: { error: unknown }) {
  return (
    <Alert tone="danger" title="Не вдалося завантажити дані">
      {getErrorMessage(error)}
    </Alert>
  )
}

interface QueryBoundaryProps<T> {
  isLoading: boolean
  error: unknown
  data: T | undefined
  children: (data: T) => ReactNode
}

/** Renders loader / error / content for a TanStack Query result. */
export function QueryBoundary<T>({ isLoading, error, data, children }: QueryBoundaryProps<T>) {
  if (isLoading) return <Loader />
  if (error) return <ErrorState error={error} />
  if (data === undefined) return null
  return <>{children(data)}</>
}
