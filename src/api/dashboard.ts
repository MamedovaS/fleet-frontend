import type { Dashboard } from '../types'
import { apiClient } from './client'

export const dashboardApi = {
  async get(): Promise<Dashboard> {
    const { data } = await apiClient.get<Dashboard>('/dashboard')
    return data
  },
}
