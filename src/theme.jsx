import { createContext, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

const lite = navigator.userAgent.includes('Edg/')
document.documentElement.classList.toggle('lite', lite)

function initial() {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initial)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  // The two themes cross-fade: opacity is cheap for every browser to animate.
  // Browsers without View Transitions, and reduced motion, switch instantly.
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    if (!document.startViewTransition || lite || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next)
      return
    }
    let paused = []
    const transition = document.startViewTransition(async () => {
      flushSync(() => setTheme(next))
      document.documentElement.dataset.theme = next
      // Hold the page still during the fade: redrawing moving layers makes it stutter.
      // One-off entrances (the pet popping in again) are jumped to their end.
      document.getAnimations().forEach((anim) => {
        if (anim.effect?.getTiming().iterations === Infinity) {
          anim.pause()
          paused.push(anim)
        } else anim.finish()
      })
      // decode the newly shown pictures before the first frame, not during it
      const shown = [...document.images].filter((img) => img.complete && img.getClientRects().length)
      await Promise.all(shown.map((img) => img.decode().catch(() => {})))
    })
    transition.finished.finally(() => paused.forEach((anim) => anim.play()))
  }
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)