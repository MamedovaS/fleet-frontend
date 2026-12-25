import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getErrorMessage } from '../api/client'
import type { ResourceApi } from '../api/resource'
import { queryKeys, type QueryKeyRoot } from './queryKeys'
import { useToast } from './useToast'

/** Fetches a resource list; the filters object is part of the cache key. */
export function useResourceList<T, F>(
  key: QueryKeyRoot,
  api: Pick<ResourceApi<T, unknown, unknown, F>, 'list'>,
  filters?: F,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: [key, 'list', filters ?? {}],
    queryFn: () => api.list(filters),
    enabled: options.enabled ?? true,
  })
}

/** Fetches a single resource by id. */
export function useResourceItem<T>(
  key: QueryKeyRoot,
  api: Pick<ResourceApi<T, unknown, unknown, unknown>, 'get'>,
  id: number | undefined,
) {
  return useQuery({
    queryKey: [key, 'item', id],
    queryFn: () => api.get(id as number),
    enabled: id !== undefined && !Number.isNaN(id),
  })
}

interface ActionOptions {
  /** Additional query roots to refresh on success (the dashboard is always refreshed). */
  invalidate?: QueryKeyRoot[]
  successMessage?: string
  /** Show a toast on error (forms usually display the error inline instead). */
  toastOnError?: boolean
}

/**
 * A mutation that invalidates related caches and shows a toast on success.
 * Used for CRUD as well as for state transitions (start/complete/cancel…).
 */
export function useAction<TVariables, TResult = unknown>(
  fn: (variables: TVariables) => Promise<TResult>,
  { invalidate = [], successMessage, toastOnError = false }: ActionOptions = {},
) {
  const queryClient = useQueryClient()
  const toast = useToast()

  return useMutation({
    mutationFn: fn,
    onSuccess: async () => {
      await Promise.all(
        [...invalidate, queryKeys.dashboard].map((root) =>
          queryClient.invalidateQueries({ queryKey: [root] }),
        ),
      )
      if (successMessage) toast.success(successMessage)
    },
    onError: (error) => {
      if (toastOnError) toast.error(getErrorMessage(error))
    },
  })
}

/** Create / update / remove mutations for a resource with automatic cache invalidation. */
export function useResourceMutations<T, TCreate, TUpdate>(
  key: QueryKeyRoot,
  api: Pick<ResourceApi<T, TCreate, TUpdate, unknown>, 'create' | 'update' | 'remove'>,
  options: { invalidate?: QueryKeyRoot[] } = {},
) {
  const invalidate = [key, ...(options.invalidate ?? [])]

  const create = useAction((body: TCreate) => api.create(body), {
    invalidate,
    successMessage: 'Запис створено',
  })
  const update = useAction(({ id, body }: { id: number; body: TUpdate }) => api.update(id, body), {
    invalidate,
    successMessage: 'Зміни збережено',
  })
  const remove = useAction((id: number) => api.remove(id), {
    invalidate,
    successMessage: 'Запис видалено',
  })

  return { create, update, remove }
}
