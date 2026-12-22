import { useEffect, useRef, useState } from 'react'

// Full-screen image viewer. Tap the picture to zoom in, drag/scroll to look around.
export default function Viewer({ images, index, onChange, onClose }) {
  const [zoomed, setZoomed] = useState(false)
  const stage = useRef(null)
  const closeBtn = useRef(null)
  const img = images[index]

  const go = (step) => {
    setZoomed(false)
    onChange((index + step + images.length) % images.length)
  }

  useEffect(() => {
    const overflow = document.body.style.overflow
    const opener = document.activeElement
    document.body.style.overflow = 'hidden'
    closeBtn.current.focus()
    return () => {
      document.body.style.overflow = overflow
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Start a zoomed page in its centre, and every new page from the top left
  useEffect(() => {
    const el = stage.current
    el.scrollLeft = zoomed ? (el.scrollWidth - el.clientWidth) / 2 : 0
    el.scrollTop = zoomed ? (el.scrollHeight - el.clientHeight) / 2 : 0
  }, [zoomed, index])

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className={`viewer__stage${zoomed ? ' viewer__stage--zoomed' : ''}`} ref={stage}>
        <img className="viewer__img" src={img.src} alt={`Page ${index + 1}`} onClick={() => setZoomed(!zoomed)} />
      </div>
      <button type="button" className="viewer__btn viewer__close" onClick={onClose} aria-label="Close viewer" ref={closeBtn}>×</button>
      <button type="button" className="viewer__btn viewer__prev" onClick={() => go(-1)} aria-label="Previous page">‹</button>
      <button type="button" className="viewer__btn viewer__next" onClick={() => go(1)} aria-label="Next page">›</button>
      <span className="viewer__count">{index + 1} / {images.length}</span>
    </div>
  )
}
