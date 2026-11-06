import type { Expense, ExpenseCreate, ExpenseFilters, ExpenseUpdate } from '../types'
import { createResourceApi } from './resource'

export const expensesApi = createResourceApi<Expense, ExpenseCreate, ExpenseUpdate, ExpenseFilters>('/expenses')
