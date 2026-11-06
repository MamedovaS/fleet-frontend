import type { InsuranceCreate, InsuranceFilters, InsurancePolicy, InsuranceUpdate } from '../types'
import { createResourceApi } from './resource'

export const insuranceApi = createResourceApi<
  InsurancePolicy,
  InsuranceCreate,
  InsuranceUpdate,
  InsuranceFilters
>('/insurance')
