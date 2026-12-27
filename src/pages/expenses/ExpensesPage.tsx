import { useState } from 'react'
import { expensesApi } from '../../api/expenses'
import { expenseColumns } from '../../columns'
import { Badge, Button, DateRangePicker, FormField, ResourcePage, Select } from '../../components'
import { ExpenseForm } from '../../forms/ExpenseForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useAuth } from '../../hooks/useAuth'
import { useResourceList } from '../../hooks/useCrud'
import { useVehicleOptions } from '../../hooks/useOptions'
import type { ExpenseCategory, ExpenseFilters } from '../../types'
import { formatDate, formatMoney } from '../../utils/format'
import { expenseCategoryLabels, toOptions } from '../../utils/labels'

const columns = expenseColumns()

export function ExpensesPage() {
  const { isAdmin } = useAuth()
  const [filters, setFilters] = useState<ExpenseFilters>({})
  const vehicles = useVehicleOptions()
  // Same cache entry as the table inside ResourcePage, so no extra request is made.
  const list = useResourceList(queryKeys.expenses, expensesApi, filters)
  const total = (list.data ?? []).reduce((sum, expense) => sum + expense.amount, 0)

  const updateFilter = (patch: Partial<ExpenseFilters>) => setFilters((current) => ({ ...current, ...patch }))

  return (
    <ResourcePage
      title="Витрати"
      subtitle="Облік витрат на паливо, ремонт, страхування та обслуговування"
      queryKey={queryKeys.expenses}
      api={expensesApi}
      columns={columns}
      filters={filters}
      invalidate={[queryKeys.reports]}
      permissions={{ create: true, edit: true, remove: isAdmin }}
      entityName={{ create: 'Додати витрату', edit: 'Редагування витрати' }}
      renderForm={(props) => <ExpenseForm {...props} />}
      describeItem={(e) => `${expenseCategoryLabels[e.category]} від ${formatDate(e.date)} на ${formatMoney(e.amount)}`}
      headerActions={list.data && <Badge tone="primary">Разом: {formatMoney(total)}</Badge>}
      toolbar={
        <>
          <FormField label="Категорія">
            <Select
              value={filters.category ?? ''}
              onChange={(e) => updateFilter({ category: (e.target.value || undefined) as ExpenseCategory | undefined })}
              options={toOptions(expenseCategoryLabels)}
              placeholder="Усі категорії"
            />
          </FormField>
          <FormField label="Автомобіль">
            <Select
              value={filters.vehicle_id ?? ''}
              onChange={(e) => updateFilter({ vehicle_id: e.target.value ? Number(e.target.value) : undefined })}
              options={vehicles.options}
              placeholder="Усі автомобілі"
            />
          </FormField>
          <DateRangePicker value={filters} onChange={(range) => updateFilter(range)} />
          {Object.values(filters).some(Boolean) && (
            <Button variant="ghost" onClick={() => setFilters({})}>
              Скинути
            </Button>
          )}
        </>
      }
    />
  )
}
