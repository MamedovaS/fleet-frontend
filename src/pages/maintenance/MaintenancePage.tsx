import { useState } from 'react'
import { getErrorMessage } from '../../api/client'
import { maintenanceApi } from '../../api/maintenance'
import { maintenanceColumns } from '../../columns'
import { Button, FormField, ResourcePage, Select } from '../../components'
import { MaintenanceForm } from '../../forms/MaintenanceForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useAuth } from '../../hooks/useAuth'
import { useAction } from '../../hooks/useCrud'
import { usePendingItem } from '../../hooks/useCrudModal'
import { useVehicleOptions } from '../../hooks/useOptions'
import type { MaintenanceComplete, MaintenanceFilters, MaintenanceRecord, MaintenanceStatus } from '../../types'
import { formatMoney } from '../../utils/format'
import { maintenanceStatusLabels, maintenanceTypeLabels, toOptions } from '../../utils/labels'
import { CompleteMaintenanceDialog } from './CompleteMaintenanceDialog'

const columns = maintenanceColumns()
// Completing maintenance changes vehicle status and may create an expense.
const invalidate = [queryKeys.maintenance, queryKeys.vehicles, queryKeys.expenses, queryKeys.reports]

const isOpen = (record: MaintenanceRecord) => record.status === 'scheduled' || record.status === 'in_progress'

export function MaintenancePage() {
  const { isAdmin } = useAuth()
  const [filters, setFilters] = useState<MaintenanceFilters>({})
  const vehicles = useVehicleOptions()
  const completing = usePendingItem<MaintenanceRecord>()

  const start = useAction((id: number) => maintenanceApi.start(id), {
    invalidate,
    successMessage: 'Роботи розпочато, автомобіль переведено в статус «На ТО»',
    toastOnError: true,
  })
  const complete = useAction(
    ({ id, body }: { id: number; body: MaintenanceComplete }) => maintenanceApi.complete(id, body),
    { invalidate, successMessage: 'Техобслуговування виконано' },
  )

  const rowActions = (record: MaintenanceRecord) => (
    <>
      {record.status === 'scheduled' && (
        <Button
          size="sm"
          variant="secondary"
          onClick={() => start.mutate(record.id)}
          loading={start.isPending && start.variables === record.id}
        >
          Розпочати
        </Button>
      )}
      {isOpen(record) && (
        <Button
          size="sm"
          onClick={() => {
            complete.reset()
            completing.open(record)
          }}
        >
          Виконано
        </Button>
      )}
    </>
  )

  return (
    <>
      <ResourcePage
        title="Техобслуговування"
        subtitle="Планування та облік технічного обслуговування"
        queryKey={queryKeys.maintenance}
        api={maintenanceApi}
        columns={columns}
        filters={filters}
        invalidate={[queryKeys.vehicles]}
        permissions={{ create: true, edit: true, remove: isAdmin }}
        entityName={{ create: 'Запланувати ТО', edit: 'Редагування запису ТО' }}
        renderForm={(props) => <MaintenanceForm {...props} />}
        describeItem={(m) => `${maintenanceTypeLabels[m.type]} — ${m.vehicle.license_plate} (${formatMoney(m.cost)})`}
        rowActions={rowActions}
        toolbar={
          <>
            <FormField label="Статус">
              <Select
                value={filters.status ?? ''}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, status: (e.target.value || undefined) as MaintenanceStatus | undefined }))
                }
                options={toOptions(maintenanceStatusLabels)}
                placeholder="Усі статуси"
              />
            </FormField>
            <FormField label="Автомобіль">
              <Select
                value={filters.vehicle_id ?? ''}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, vehicle_id: e.target.value ? Number(e.target.value) : undefined }))
                }
                options={vehicles.options}
                placeholder="Усі автомобілі"
              />
            </FormField>
          </>
        }
      />

      <CompleteMaintenanceDialog
        record={completing.item}
        submitting={complete.isPending}
        error={complete.error ? getErrorMessage(complete.error) : null}
        onClose={completing.close}
        onSubmit={(body) =>
          completing.item && complete.mutate({ id: completing.item.id, body }, { onSuccess: completing.close })
        }
      />
    </>
  )
}
