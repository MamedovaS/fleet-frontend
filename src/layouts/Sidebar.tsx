import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { navigation } from './navigation'

export function Sidebar() {
  const { user } = useAuth()
  const sections = navigation.filter((section) => !section.roles || (user && section.roles.includes(user.role)))

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">Автопарк</div>
      <nav>
        {sections.map((section) => (
          <div key={section.title} className="sidebar__section">
            <div className="sidebar__section-title">{section.title}</div>
            {section.items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className="sidebar__link">
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
