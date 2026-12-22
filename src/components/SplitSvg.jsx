import { useLayoutEffect, useRef } from 'react'

// Outlined headings are one <path>. Split it into letters so each can pop up on its own.
// Holes (inside "a", "o"...) stay with the letter that contains them.
export default function SplitSvg({ svg, label, delay = 0 }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const host = ref.current
    host.innerHTML = svg
    const root = host.querySelector('svg')
    const path = root?.querySelector('path')
    if (!path) return
    root.setAttribute('aria-hidden', 'true')
    const ns = 'http://www.w3.org/2000/svg'
    const parts = path.getAttribute('d').split(/(?=M)/).filter(Boolean)
    const boxes = parts.map((d) => {
      const p = document.createElementNS(ns, 'path')
      p.setAttribute('d', d)
      root.appendChild(p)
      const b = p.getBBox()
      p.remove()
      return { d, x: b.x, y: b.y, r: b.x + b.width, b: b.y + b.height }
    })
    const inside = (a, o) => a.x >= o.x - 0.5 && a.y >= o.y - 0.5 && a.r <= o.r + 0.5 && a.b <= o.b + 0.5
    const letters = []
    boxes
      .sort((a, b) => (b.r - b.x) * (b.b - b.y) - (a.r - a.x) * (a.b - a.y))
      .forEach((s) => {
        const owner = letters.find((l) => inside(s, l))
        if (owner) owner.d += s.d
        else letters.push({ ...s })
      })
    // reading order: line by line, then left to right
    const lineH = Math.max(...letters.map((l) => l.b - l.y))
    letters.sort((a, b) => Math.round((a.b - b.b) / lineH) || a.x - b.x)
    letters.forEach((l, i) => {
      const p = document.createElementNS(ns, 'path')
      p.setAttribute('d', l.d)
      p.setAttribute('class', 'letter')
      p.style.animationDelay = `${delay + i * 45}ms`
      root.appendChild(p)
    })
    path.remove()
  }, [svg, delay])

  return <span className="split" ref={ref} role="img" aria-label={label} />
}
