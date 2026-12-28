import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Loader } from '../components'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main">
        <Header />
        <main className="content">
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
