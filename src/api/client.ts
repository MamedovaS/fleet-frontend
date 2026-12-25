import axios, { AxiosError } from 'axios'
import { authStorage } from '../utils/storage'

export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1'

/** Shared axios instance used by every resource module. */
export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

/** Removes empty values so that filters like `status: ''` are not sent. */
function cleanParams(params: unknown): unknown {
  if (!params || typeof params !== 'object') return params
  return Object.fromEntries(
    Object.entries(params as Record<string, unknown>).filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    ),
  )
}

apiClient.interceptors.request.use((config) => {
  const token = authStorage.getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  config.params = cleanParams(config.params)
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const isLoginRequest = error.config?.url?.includes('/auth/login')
    if (error.response?.status === 401 && !isLoginRequest) {
      authStorage.clear()
      if (window.location.pathname !== '/login') {
        const next = encodeURIComponent(window.location.pathname + window.location.search)
        window.location.assign(`/login?next=${next}`)
      }
    }
    return Promise.reject(error)
  },
)

interface ValidationIssue {
  loc?: (string | number)[]
  msg?: string
}

/**
 * Converts any error thrown by the API layer into a human-readable message.
 * Handles `{detail: string}` (400/403/404/409) and FastAPI 422 `{detail: [...]}`.
 */
export function getErrorMessage(error: unknown, fallback = 'Сталася помилка. Спробуйте ще раз.'): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Сервер недоступний. Перевірте, чи запущено бекенд.'
    }
    const detail = (error.response.data as { detail?: unknown } | undefined)?.detail
    if (typeof detail === 'string') return detail
    if (Array.isArray(detail)) {
      return (detail as ValidationIssue[])
        .map((issue) => {
          const field = issue.loc?.filter((part) => part !== 'body').join('.')
          return field ? `${field}: ${issue.msg}` : issue.msg
        })
        .join('; ')
    }
    switch (error.response.status) {
      case 403:
        return 'Недостатньо прав для виконання дії.'
      case 404:
        return 'Запис не знайдено.'
      default:
        return fallback
    }
  }
  if (error instanceof Error) return error.message
  return fallback
}

/** Returns HTTP status of an API error, if any. */
export function getErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}
