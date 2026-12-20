import { useState } from 'react'
import { ChevronDown, Earth, Menu, Moon, Pin, Power, Sun, X } from 'lucide-react'

export default function TerminalHeader({navigation, activeSection, shutdownLabel, theme, onToggleTheme, onShutdown, onNavigate}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(false)

  const handleNavClick = (event, sectionId, subTarget = null) => {
    event.preventDefault()
    setMobileOpen(false)
    setProjectsOpen(false)
    onNavigate(sectionId, subTarget)
  }

  return (
    <>
      <header className="terminal-header">
        <div className="header-inner">
          <nav className="nav-left" aria-label="Primary Navigation">
            {navigation.map((item) => {
              const isActive = activeSection === item.id

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className={`nav-item-wrap ${projectsOpen ? 'is-open' : ''}`} onMouseEnter={() => setProjectsOpen(true)} onMouseLeave={() => setProjectsOpen(false)}>
                    <a href={item.href} className={`nav-link ${isActive ? 'is-active' : ''}`} onClick={(e) => handleNavClick(e, item.id, 'pinned')} aria-expanded={projectsOpen}>
                      <span>{item.label}</span>
                      <span className="nav-caret" aria-hidden="true">
                        <ChevronDown size={13} />
                      </span>
                    </a>

                    {projectsOpen && (
                      <div className="nav-dropdown" role="menu">
                        <a href="#projects-pinned" className="nav-dropdown-item" role="menuitem" onClick={(e) => handleNavClick(e, 'projects', 'pinned')}>
                          <span>PINNED PROJECTS</span>
                          <span className="nav-dropdown-tag" aria-hidden="true">
                            <Pin size={13} />
                          </span>
                        </a>
                        <a href="#projects-all" className="nav-dropdown-item" role="menuitem" onClick={(e) => handleNavClick(e, 'projects', 'all')}>
                          <span>ALL PUBLIC PROJECTS</span>
                          <span className="nav-dropdown-tag" aria-hidden="true">
                            <Earth size={13} />
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <a key={item.id} href={item.href} className={`nav-link ${isActive ? 'is-active' : ''}`} onClick={(e) => handleNavClick(e, item.id)}>
                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>

          <button type="button" className="mobile-menu-btn" onClick={() => setMobileOpen((prev) => !prev)} aria-expanded={mobileOpen} aria-label="Toggle navigation menu">
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>MENU</span>
          </button>

          <div className="header-controls">
            <button type="button" className="theme-toggle-btn" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
              {theme === 'light' ? <Moon size={14} strokeWidth={2} aria-hidden="true" /> : <Sun size={14} strokeWidth={2} aria-hidden="true" />}
              <span className="theme-toggle-text">{theme === 'light' ? 'DARK' : 'LIGHT'}</span>
            </button>
            <button type="button" className="shutdown-btn" onClick={onShutdown} aria-label="Shut down and return to start screen" title="Shut down">
              <span className="shutdown-dot" aria-hidden="true" />
              <Power size={14} strokeWidth={2.1} aria-hidden="true" />
              <span className="shutdown-text">{shutdownLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
          {navigation.map((item) => (
            <a key={item.id} href={item.href} className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`} onClick={(e) => handleNavClick(e, item.id, item.id === 'projects' ? 'pinned' : null)}>
              <span>{item.label}</span>
              <span aria-hidden="true">&gt;</span>
            </a>
          ))}
        </nav>
      )}
    </>
  )
}