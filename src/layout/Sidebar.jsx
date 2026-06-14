import { NavLink, useLocation } from 'react-router'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import './Sidebar.css'

const BOARDS_NAV_KEY = '/'

const Sidebar = () => {
  const { boards } = useSelector((state) => state.boardSlice)
  const location = useLocation()
  const isBoardsSection =
    location.pathname === BOARDS_NAV_KEY ||
    location.pathname.startsWith('/boards')
  const [expandedNav, setExpandedNav] = useState({ [BOARDS_NAV_KEY]: true })

  const toggleNav = (key) => {
    setExpandedNav((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const navItems = [
    {
      to: BOARDS_NAV_KEY,
      label: 'Boards',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="7" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="14" y="3" width="7" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      ),
      children: boards.map((board) => ({
        id: board.boardId,
        to: `/boards/${board.boardId}/${board.title}`,
        label: board.title,
      })),
      end: true,
    },
    {
      to: '/templates',
      label: 'Templates',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4 9h16M9 4v16" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      ),
    },
    {
      to: '/starred',
      label: 'Starred',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3.5z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="18" rx="1.5" fill="currentColor" />
            <rect x="14" y="3" width="7" height="10" rx="1.5" fill="currentColor" opacity="0.75" />
          </svg>
        </div>
        <span className="sidebar__title">Flowdeck</span>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        {navItems.map((item) => {
          const isExpandable = Array.isArray(item.children)
          const isExpanded =
            expandedNav[item.to] ??
            (item.to === BOARDS_NAV_KEY && isBoardsSection)

          if (isExpandable) {
            return (
              <div key={item.to} className="sidebar__nav-group">
                <button
                  type="button"
                  className={`sidebar__link sidebar__link--expandable${isExpanded ? ' sidebar__link--active' : ''}`}
                  onClick={() => toggleNav(item.to)}
                  aria-expanded={isExpanded}
                >
                  <span className="sidebar__link-icon">{item.icon}</span>
                  <span className="sidebar__link-label">{item.label}</span>
                  <span
                    className={`sidebar__chevron${isExpanded ? ' sidebar__chevron--open' : ''}`}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                {isExpanded && (
                  <div className="sidebar__subnav">
                    {item.children.length > 0 ? (
                      item.children.map((child) => (
                        <NavLink 
                          key={child.id}
                          to={child.to}
                          className={({ isActive }) =>
                            `sidebar__link sidebar__sublink${isActive ? ' sidebar__link--active' : ''}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))
                    ) : (
                      <span className="sidebar__empty">No boards yet</span>
                    )}
                  </div>
                )}
              </div>
            )
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
              }
            >
              <span className="sidebar__link-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          )
        })}

        <span className="sidebar__section-label">Workspaces</span>
        <button type="button" className="sidebar__link">
          <span className="sidebar__link-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.75" />
              <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </span>
          My Workspace
        </button>
      </nav>

      <div className="sidebar__footer">
        <button type="button" className="sidebar__user">
          <span className="sidebar__avatar">SK</span>
          <span className="sidebar__user-info">
            <span className="sidebar__user-name">Shilpa Bijalwan</span>
            <span className="sidebar__user-role">Free plan</span>
          </span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
