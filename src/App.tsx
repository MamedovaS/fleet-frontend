import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { DriverDetailPage } from './pages/drivers/DriverDetailPage'
import { DriversPage } from './pages/drivers/DriversPage'
import { ExpensesPage } from './pages/expenses/ExpensesPage'
import { LoginPage } from './pages/LoginPage'
import { MaintenancePage } from './pages/maintenance/MaintenancePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { NotificationsPage } from './pages/NotificationsPage'
import { TripsPage } from './pages/trips/TripsPage'
import { VehicleDetailPage } from './pages/vehicles/VehicleDetailPage'
import { VehiclesPage } from './pages/vehicles/VehiclesPage'
import { RequireAuth, RequireRole } from './routes/guards'
import { DashboardPage, InsurancePage, ReportsPage, SettingsPage, UsersPage } from './routes/lazyPages'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="vehicles" element={<VehiclesPage />} />
          <Route path="vehicles/:id" element={<VehicleDetailPage />} />
          <Route path="drivers" element={<DriversPage />} />
          <Route path="drivers/:id" element={<DriverDetailPage />} />
          <Route path="trips" element={<TripsPage />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="reports" element={<ReportsPage />} />

          <Route path="admin" element={<RequireRole roles={['admin']} />}>
            <Route path="vehicles" element={<VehiclesPage mode="manage" />} />
            <Route index element={<Navigate to="vehicles" replace />} />
            <Route path="drivers" element={<DriversPage mode="manage" />} />
            <Route path="insurance" element={<InsurancePage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
