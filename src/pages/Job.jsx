import Shell from '../components/Shell'
import { Link } from '../router'
import { findJob } from '../data'
import NotFound from './NotFound'

export default function Job({ jobSlug }) {
  const job = findJob(jobSlug)
  if (!job) return <NotFound />
  return (
    <Shell>
      <section className="job">
        <p className="job__label">Job</p>
        <h1 className="job__title">{job.name}</h1>
        <div className="grid grid--2">
          {job.projects.map((p) => (
            <Link to={`/work/${job.slug}/${p.slug}`} className="card" key={p.slug}>
              <div className="card__media card__media--wide" />
              <div className="card__meta">
                <span className="card__title">{p.title}</span>
                <span className="card__tag">{p.client}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  )
}
