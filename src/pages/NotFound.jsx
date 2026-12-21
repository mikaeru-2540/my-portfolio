import Shell from '../components/Shell'
import { Link } from '../router'

export default function NotFound() {
  return (
    <Shell>
      <section className="job">
        <h1 className="job__title">Not found</h1>
        <Link to="/">Back to home</Link>
      </section>
    </Shell>
  )
}
