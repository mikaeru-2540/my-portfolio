import { useEffect, useState } from 'react'
import Lenis from 'lenis'

export function useIsMobile() {
  const q = '(max-width: 900px)'
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

// Landing page motion: smooth scroll, pinned hero, scroll reveals, word-by-word bio
export function useLandingMotion(ref) {
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    root.classList.add('motion')

    const lenis = new Lenis({ lerp: 0.09 })
    const words = root.querySelectorAll('.word')
    const bio = root.querySelector('.profile__bio')
    let frame
    const tick = (time) => {
      lenis.raf(time)
      const hero = root.querySelector('.hero-layer')?.offsetHeight ?? 0
      root.style.setProperty('--sy', `${Math.min(window.scrollY, hero)}px`)
      if (bio) {
        const top = bio.getBoundingClientRect().top
        const vh = window.innerHeight
        const done = Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.45)))
        words.forEach((w, i) => w.classList.toggle('word--on', i < done * words.length))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }),
      { threshold: 0 },
    )
    root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      lenis.destroy()
      root.classList.remove('motion')
    }
  }, [ref])
}
