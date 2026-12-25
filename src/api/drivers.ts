import type { Driver, DriverCreate, DriverFilters, DriverUpdate } from '../types'
import { createResourceApi } from './resource'

export const driversApi = createResourceApi<Driver, DriverCreate, DriverUpdate, DriverFilters>('/drivers')
