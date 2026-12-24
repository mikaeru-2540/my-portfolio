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

    // Touch devices keep native scrolling: any per-frame JS there shows up as stutter
    const lenis = window.matchMedia('(pointer: coarse)').matches || document.documentElement.classList.contains('lite') ? null : new Lenis({ lerp: 0.09 })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    if (lenis) frame = requestAnimationFrame(raf)

    const words = root.querySelectorAll('.word')
    const bio = root.querySelector('.profile__bio')
    let lit = 0
    const onScroll = () => {
      if (!bio) return
      const vh = window.innerHeight
      const done = Math.min(1, Math.max(0, (vh * 0.95 - bio.getBoundingClientRect().top) / (vh * 0.45)))
      const next = Math.ceil(done * words.length)
      if (next === lit) return
      lit = next
      words.forEach((w, i) => w.classList.toggle('word--on', i < next))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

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
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      io.disconnect()
      lenis?.destroy()
      root.classList.remove('motion')
    }
  }, [ref])
}
