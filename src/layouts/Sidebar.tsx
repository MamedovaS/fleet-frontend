import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { navigation } from './navigation'

export function Sidebar() {
  const { user } = useAuth()
  const sections = navigation.filter((section) => !section.roles || (user && section.roles.includes(user.role)))

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">🚚</div>
        <span className="sidebar__brand-text">Автопарк</span>
      </div>
      <nav>
        {sections.map((section) => (
          <div key={section.title} className="sidebar__section">
            <div className="sidebar__section-title">{section.title}</div>
            {section.items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className="sidebar__link" title={item.label}>
                <span className="sidebar__icon" aria-hidden>
                  {item.icon}
                </span>
                <span className="sidebar__label">{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
