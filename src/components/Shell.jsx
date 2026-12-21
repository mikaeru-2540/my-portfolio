import Menu from './Menu'
import Footer from './Footer'

export default function Shell({ children, className = '' }) {
  return (
    <div className={`page ${className}`.trim()}>
      <Menu />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
