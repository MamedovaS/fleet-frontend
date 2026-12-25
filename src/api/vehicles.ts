import type { Vehicle, VehicleCreate, VehicleFilters, VehicleHistory, VehicleUpdate } from '../types'
import { apiClient } from './client'
import { createResourceApi } from './resource'

export const vehiclesApi = {
  ...createResourceApi<Vehicle, VehicleCreate, VehicleUpdate, VehicleFilters>('/vehicles'),

  async history(id: number): Promise<VehicleHistory> {
    const { data } = await apiClient.get<VehicleHistory>(`/vehicles/${id}/history`)
    return data
  },
}
