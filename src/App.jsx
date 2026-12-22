import { useEffect } from 'react'
import './styles.css'
import { ThemeProvider } from './theme'
import { useRoute } from './router'
import Landing from './pages/Landing'
import About from './pages/About'
import Job from './pages/Job'
import Project from './pages/Project'
import NotFound from './pages/NotFound'

function Routes() {
  const path = useRoute()
  useEffect(() => {
    let pending = null
    try {
      pending = sessionStorage.getItem('scrollTo')
    } catch {
      /* ignore */
    }
    if (!pending) window.scrollTo(0, 0)
  }, [path])

  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return <Landing />
  if (parts[0] === 'about' && parts.length === 1) return <About />
  if (parts[0] === 'work' && parts.length === 2) return <Job jobSlug={parts[1]} />
  if (parts[0] === 'work' && parts.length === 3)
    return <Project jobSlug={parts[1]} projectSlug={parts[2]} />
  return <NotFound />
}

// each new path mounts a fresh wrapper, so the page fades in
function FadeRoutes() {
  const path = useRoute()
  return (
    <div className="route" key={path}>
      <Routes />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <FadeRoutes />
    </ThemeProvider>
  )
}
