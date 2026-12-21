import { Link, goTo, useRoute } from '../router'
import { useTheme } from '../theme'
import menuPhoto from '../assets/landing/menuphoto.webp'
import globe from '../assets/landing/globe.webp'
import sun from '../assets/landing/sun.webp'
import moon from '../assets/landing/moon.webp'

export default function Menu() {
  const path = useRoute()
  const { theme, toggle } = useTheme()

  const goWork = (e) => {
    e.preventDefault()
    if (path === '/') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      try {
        sessionStorage.setItem('scrollTo', 'work')
      } catch {
        /* ignore */
      }
      goTo('/')
    }
  }

  return (
    <header className="menu">
      <nav className="menu__pill">
        <Link to="/" className="menu__avatar" aria-label="Home">
          <img src={menuPhoto} alt="" />
        </Link>
        <a href="#/" className="menu__link" onClick={goWork}>
          Work
        </a>
        <Link to="/about" className="menu__link">
          About
        </Link>
      </nav>
      <div className="menu__tools">
        <button type="button" className="menu__icon" aria-label="Language">
          <img className="menu__globe" src={globe} alt="" />
        </button>
        <button
          type="button"
          className="menu__icon"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <img src={theme === 'dark' ? moon : sun} alt="" />
        </button>
      </div>
    </header>
  )
}
