import { tripsApi } from '../api/trips'
import type { TripComplete } from '../types'
import { queryKeys } from './queryKeys'
import { useAction } from './useCrud'

/** Trip state transitions (planned → in_progress → completed / cancelled). */
export function useTripActions() {
  // Transitions change vehicle status/mileage, so vehicles are refreshed too.
  const invalidate = [queryKeys.trips, queryKeys.vehicles, queryKeys.reports]

  const start = useAction((id: number) => tripsApi.start(id), {
    invalidate,
    successMessage: 'Рейс розпочато',
    toastOnError: true,
  })
  const complete = useAction(({ id, body }: { id: number; body: TripComplete }) => tripsApi.complete(id, body), {
    invalidate,
    successMessage: 'Рейс завершено',
  })
  const cancel = useAction((id: number) => tripsApi.cancel(id), {
    invalidate,
    successMessage: 'Рейс скасовано',
  })

  return { start, complete, cancel }
}
