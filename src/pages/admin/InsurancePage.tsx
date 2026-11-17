import { useState } from 'react'
import { insuranceApi } from '../../api/insurance'
import { insuranceColumns } from '../../columns'
import { FormField, ResourcePage, Select } from '../../components'
import { InsuranceForm } from '../../forms/InsuranceForm'
import { queryKeys } from '../../hooks/queryKeys'
import { useVehicleOptions } from '../../hooks/useOptions'
import { getExpiryState } from '../../utils/expiry'

const columns = insuranceColumns()

export function InsurancePage() {
  const [vehicleId, setVehicleId] = useState<number | undefined>()
  const vehicles = useVehicleOptions()

  return (
    <ResourcePage
      title="Страхові поліси"
      subtitle="ОСЦПВ та КАСКО автомобілів підприємства"
      queryKey={queryKeys.insurance}
      api={insuranceApi}
      columns={columns}
      filters={{ vehicle_id: vehicleId }}
      invalidate={[queryKeys.expenses, queryKeys.reports, queryKeys.vehicles]}
      permissions={{ create: true, edit: true, remove: true }}
      entityName={{ create: 'Додати поліс', edit: 'Редагування поліса' }}
      renderForm={(props) => <InsuranceForm {...props} />}
      describeItem={(p) => `поліс ${p.policy_number} (${p.vehicle.license_plate})`}
      rowClassName={(p) => (getExpiryState(p.end_date) === 'expired' ? 'is-highlighted' : undefined)}
      toolbar={
        <FormField label="Автомобіль">
          <Select
            value={vehicleId ?? ''}
            onChange={(e) => setVehicleId(e.target.value ? Number(e.target.value) : undefined)}
            options={vehicles.options}
            placeholder="Усі автомобілі"
          />
        </FormField>
      }
    />
  )
}
