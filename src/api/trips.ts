import type { Trip, TripComplete, TripCreate, TripFilters, TripUpdate } from '../types'
import { apiClient } from './client'
import { createResourceApi } from './resource'

export const tripsApi = {
  ...createResourceApi<Trip, TripCreate, TripUpdate, TripFilters>('/trips'),

  async start(id: number): Promise<Trip> {
    const { data } = await apiClient.post<Trip>(`/trips/${id}/start`)
    return data
  },

  async complete(id: number, body: TripComplete): Promise<Trip> {
    const { data } = await apiClient.post<Trip>(`/trips/${id}/complete`, body)
    return data
  },

  async cancel(id: number): Promise<Trip> {
    const { data } = await apiClient.post<Trip>(`/trips/${id}/cancel`)
    return data
  },
}
