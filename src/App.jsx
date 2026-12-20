import { useCallback, useEffect, useState } from 'react'
import BootScreen from './components/BootScreen.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Home from './components/Home.jsx'
import MatrixSpotlight from './components/MatrixSpotlight.jsx'
import NotFound from './components/NotFound.jsx'
import TerminalHeader from './components/TerminalHeader.jsx'
import TerminalTransition from './components/TerminalTransition.jsx'
import WorkInProgress from './components/WorkInProgress.jsx'
import siteConfig from './config/siteConfig.js'
import './App.css'

const ROOT_PATHS = new Set(['/', '/index.html'])
const THEME_STORAGE_KEY = 'theme'
const SECTION_KEYS = {
  1: 'home',
  2: 'about',
  3: 'projects',
  4: 'contact',
}

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [powerState, setPowerState] = useState('standby') // 'standby' | 'booting' | 'online' | 'shutting-down'
  const [activeSection, setActiveSection] = useState('home')
  const [projectsTarget, setProjectsTarget] = useState('pinned')
  const [projectsNavNonce, setProjectsNavNonce] = useState(0)
  const [liveRepos, setLiveRepos] = useState(null)
  const [livePinned, setLivePinned] = useState(null)
  const [pinnedFailed, setPinnedFailed] = useState(false)
  const [contribData, setContribData] = useState(null)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = siteConfig.site.title
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }, [theme])

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  useEffect(() => {
    let cancelled = false

    const pinnedUrl = siteConfig.projects.githubPinnedApi
    if (pinnedUrl) {
      fetch(pinnedUrl)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled) {
            if (Array.isArray(data)) {
              setLivePinned(data)
            } else {
              setPinnedFailed(true)
            }
          }
        })
        .catch(() => {
          if (!cancelled) {
            setPinnedFailed(true)
          }
        })
    }

    const reposUrl = siteConfig.projects.githubReposApi
    if (reposUrl) {
      fetch(reposUrl, { headers: { Accept: 'application/vnd.github+json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && Array.isArray(data)) {
            setLiveRepos(data)
          }
        })
        .catch(() => {
          // Offline or rate-limited: static fallback remains active
        })
    }

    const contribUrl = siteConfig.projects.contributions?.apiUrl
    if (contribUrl) {
      fetch(contribUrl)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && data && Array.isArray(data.contributions)) {
            setContribData(data)
          }
        })
        .catch(() => {
          // Offline or blocked: static fallback remains active
        })
    }

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (powerState !== 'online') return undefined

    const handleKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      const nextSection = SECTION_KEYS[event.key]
      if (nextSection) {
        event.preventDefault()
        setActiveSection(nextSection)
        if (nextSection === 'projects') {
          setProjectsTarget('pinned')
          setProjectsNavNonce((n) => n + 1)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [powerState])

  const handleBootStart = useCallback(() => {
    setPowerState('booting')
  }, [])

  const handleBootComplete = useCallback(() => {
    setActiveSection('home')
    setProjectsTarget('pinned')
    setPowerState('online')
  }, [])

  const handleShutdownStart = useCallback(() => {
    setPowerState('shutting-down')
  }, [])

  const handleShutdownComplete = useCallback(() => {
    setPowerState('standby')
  }, [])

  const handleNavigate = useCallback((sectionId, subTarget = null) => {
    setActiveSection(sectionId)
    if (sectionId === 'projects') {
      setProjectsTarget(subTarget || 'pinned')
      setProjectsNavNonce((n) => n + 1)
    }
  }, [])

  if (!ROOT_PATHS.has(pathname)) {
    return (
      <>
        <CustomCursor />
        <NotFound />
      </>
    )
  }

  if (siteConfig.isWip) {
    return (
      <>
        <CustomCursor />
        <WorkInProgress />
      </>
    )
  }

  const spotlightEnabled = powerState === 'standby' || activeSection === 'home'

  return (
    <div className="terminal-shell">
      <CustomCursor />
      <MatrixSpotlight standby={powerState === 'standby'} enableSpotlight={spotlightEnabled} theme={theme} />
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-glow-left" />
        <div className="ambient-glow-right" />
      </div>
      <div className="scanlines" aria-hidden="true" />

      {powerState === 'standby' && (
        <BootScreen buttonLabel={siteConfig.boot.buttonLabel} standbyTag={siteConfig.boot.standbyTag} theme={theme} onToggleTheme={handleToggleTheme} onBoot={handleBootStart} />
      )}
      {powerState === 'booting' && (
        <TerminalTransition key="booting" mode="booting" brandName={siteConfig.site.os} host={siteConfig.site.host} logs={siteConfig.boot.bootLogs} onComplete={handleBootComplete} />
      )}

      {powerState === 'shutting-down' && (
        <TerminalTransition key="shutting-down" mode="shutting-down" brandName={siteConfig.site.os} host={siteConfig.site.host} logs={siteConfig.boot.shutdownLogs} onComplete={handleShutdownComplete} />
      )}

      {powerState === 'online' && (
        <div className="terminal-frame">
          <TerminalHeader navigation={siteConfig.navigation} activeSection={activeSection} shutdownLabel={siteConfig.boot.shutdownLabel} theme={theme} onToggleTheme={handleToggleTheme} onShutdown={handleShutdownStart} onNavigate={handleNavigate} />
          <Home config={siteConfig} activeSection={activeSection} projectsTarget={projectsTarget} projectsNavNonce={projectsNavNonce} livePinned={livePinned} pinnedFailed={pinnedFailed} liveRepos={liveRepos} contribData={contribData} />
          <footer className="terminal-statusbar" aria-label="Footer">
            <span>&copy; {siteConfig.site.year} {siteConfig.site.copyrightOwner}</span>
          </footer>
        </div>
      )}
    </div>
  )
}

export default App