import type { User, UserCreate, UserUpdate } from '../types'
import { createResourceApi } from './resource'

export const usersApi = createResourceApi<User, UserCreate, UserUpdate>('/users')
