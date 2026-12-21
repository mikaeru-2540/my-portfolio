import { useEffect, useState } from 'react'

// Tiny hash router: routes look like  #/work/bitkub/post-ad-artwork
// (hash routing avoids the GitHub Pages 404-on-refresh problem)
function parse() {
  const h = window.location.hash.replace(/^#/, '')
  return h.startsWith('/') ? h : '/'
}

export function useRoute() {
  const [path, setPath] = useState(parse)
  useEffect(() => {
    const onChange = () => setPath(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

export function Link({ to, children, ...rest }) {
  return (
    <a href={'#' + to} {...rest}>
      {children}
    </a>
  )
}

export function goTo(to) {
  window.location.hash = to
}
