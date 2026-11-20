import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components'
import { useAuth } from '../hooks/useAuth'
import { useUnreadCount } from '../hooks/useNotifications'
import { userRoleLabels } from '../utils/labels'

function NotificationBell() {
  const { data: count = 0 } = useUnreadCount()
  return (
    <Link to="/notifications" className="bell" title="Сповіщення" aria-label={`Сповіщення: ${count} непрочитаних`}>
      🔔
      {count > 0 && <span className="bell__count">{count > 99 ? '99+' : count}</span>}
    </Link>
  )
}

export function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    // Navigate first so the route guard does not append `?next=` for the page being left.
    navigate('/login', { replace: true })
    logout()
  }

  return (
    <header className="header">
      <NotificationBell />
      {user && (
        <div className="header__user">
          <span className="header__user-name">{user.full_name || user.username}</span>
          <span className="header__user-role">{userRoleLabels[user.role]}</span>
        </div>
      )}
      <Button variant="secondary" size="sm" onClick={handleLogout}>
        Вийти
      </Button>
    </header>
  )
}
