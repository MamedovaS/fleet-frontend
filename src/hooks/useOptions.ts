import { useMemo } from 'react'
import { driversApi } from '../api/drivers'
import { vehiclesApi } from '../api/vehicles'
import type { SelectOption } from '../components/FormField'
import type { Driver, Vehicle } from '../types'
import { formatVehicle } from '../utils/format'
import { queryKeys } from './queryKeys'
import { useResourceList } from './useCrud'

/** Vehicles as `<select>` options; optionally only those matching `filter`. */
export function useVehicleOptions(filter?: (vehicle: Vehicle) => boolean) {
  const query = useResourceList(queryKeys.vehicles, vehiclesApi)
  const options = useMemo<SelectOption<number>[]>(
    () =>
      (query.data ?? [])
        .filter((vehicle) => (filter ? filter(vehicle) : true))
        .map((vehicle) => ({ value: vehicle.id, label: formatVehicle(vehicle) })),
    [query.data, filter],
  )
  return { options, vehicles: query.data ?? [], isLoading: query.isLoading }
}

/** Drivers as `<select>` options; optionally only those matching `filter`. */
export function useDriverOptions(filter?: (driver: Driver) => boolean) {
  const query = useResourceList(queryKeys.drivers, driversApi)
  const options = useMemo<SelectOption<number>[]>(
    () =>
      (query.data ?? [])
        .filter((driver) => (filter ? filter(driver) : true))
        .map((driver) => ({ value: driver.id, label: driver.full_name })),
    [query.data, filter],
  )
  return { options, drivers: query.data ?? [], isLoading: query.isLoading }
}
