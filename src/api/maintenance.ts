import type {
  MaintenanceComplete,
  MaintenanceCreate,
  MaintenanceFilters,
  MaintenanceRecord,
  MaintenanceUpdate,
} from '../types'
import { apiClient } from './client'
import { createResourceApi } from './resource'

export const maintenanceApi = {
  ...createResourceApi<MaintenanceRecord, MaintenanceCreate, MaintenanceUpdate, MaintenanceFilters>(
    '/maintenance',
  ),

  async start(id: number): Promise<MaintenanceRecord> {
    const { data } = await apiClient.post<MaintenanceRecord>(`/maintenance/${id}/start`)
    return data
  },

  async complete(id: number, body: MaintenanceComplete): Promise<MaintenanceRecord> {
    const { data } = await apiClient.post<MaintenanceRecord>(`/maintenance/${id}/complete`, body)
    return data
  },
}
