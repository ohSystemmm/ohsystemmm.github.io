import { useEffect, useState } from 'react'
import Home from './components/Home.jsx'
import NotFound from './components/NotFound.jsx'
import WorkInProgress from './components/WorkInProgress.jsx'
import siteConfig from './config/siteConfig.js'
import './App.css'

const ROOT_PATHS = new Set(['/', '/index.html'])

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  if (!ROOT_PATHS.has(pathname)) {
    return <NotFound />
  }

  return siteConfig.isWip ? <WorkInProgress /> : <Home />
}

export default App