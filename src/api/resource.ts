import { apiClient } from './client'

/** Standard CRUD operations exposed by every REST resource of the backend. */
export interface ResourceApi<T, TCreate, TUpdate, TFilters> {
  list(filters?: TFilters): Promise<T[]>
  get(id: number): Promise<T>
  create(body: TCreate): Promise<T>
  update(id: number, body: TUpdate): Promise<T>
  remove(id: number): Promise<void>
}

/**
 * Factory that builds a typed CRUD client for a REST resource
 * (`GET /R`, `GET /R/{id}`, `POST /R`, `PUT /R/{id}`, `DELETE /R/{id}`).
 */
export function createResourceApi<T, TCreate = Partial<T>, TUpdate = Partial<TCreate>, TFilters = object>(
  path: string,
): ResourceApi<T, TCreate, TUpdate, TFilters> {
  return {
    async list(filters) {
      const { data } = await apiClient.get<T[]>(path, { params: filters })
      return data
    },
    async get(id) {
      const { data } = await apiClient.get<T>(`${path}/${id}`)
      return data
    },
    async create(body) {
      const { data } = await apiClient.post<T>(path, body)
      return data
    },
    async update(id, body) {
      const { data } = await apiClient.put<T>(`${path}/${id}`, body)
      return data
    },
    async remove(id) {
      await apiClient.delete(`${path}/${id}`)
    },
  }
}
