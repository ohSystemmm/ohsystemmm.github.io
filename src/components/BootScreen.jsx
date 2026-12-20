import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function BootScreen({ buttonLabel, standbyTag, theme, onToggleTheme, onBoot }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        onBoot()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBoot])

  return (
    <main className="boot-stage" aria-label="System Standby">
      <button type="button" className="theme-toggle-btn boot-theme-toggle" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
        {theme === 'light' ? <Moon size={14} strokeWidth={2} aria-hidden="true" /> : <Sun size={14} strokeWidth={2} aria-hidden="true" />}
        <span className="theme-toggle-text">{theme === 'light' ? 'DARK' : 'LIGHT'}</span>
      </button>
      <div className="boot-center">
        <span className="boot-standby-label">{standbyTag}</span>
        <button type="button" className="boot-button" onClick={onBoot} aria-label={`Start (${buttonLabel})`}>
          <span className="boot-indicator" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
        <span className="boot-hint">PRESS [ENTER] OR CLICK TO BOOT</span>
      </div>
    </main>
  )
}
