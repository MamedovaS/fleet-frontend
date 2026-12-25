import { createContext } from 'react'

export type ToastKind = 'info' | 'success' | 'error'

export interface ToastContextValue {
  show: (message: string, kind?: ToastKind) => void
  success: (message: string) => void
  error: (message: string) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
