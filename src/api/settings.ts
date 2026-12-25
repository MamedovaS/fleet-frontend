import type { Settings } from '../types'
import { apiClient } from './client'

export const settingsApi = {
  async get(): Promise<Settings> {
    const { data } = await apiClient.get<Settings>('/settings')
    return data
  },

  async update(body: Partial<Settings>): Promise<Settings> {
    const { data } = await apiClient.put<Settings>('/settings', body)
    return data
  },
}
