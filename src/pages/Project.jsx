import { useState } from 'react'
import { Link } from '../router'
import { findProject, findJob } from '../data'
import NotFound from './NotFound'
import { bitkubGroups } from '../bitkubImages'

const IMAGE_SLOTS = 7 // placeholder boxes until real images are added

export default function Project({ jobSlug, projectSlug }) {
  const [infoOpen, setInfoOpen] = useState(false)
  const job = findJob(jobSlug)
  const project = findProject(jobSlug, projectSlug)
  if (!job || !project) return <NotFound />

  // Only Bitkub / Post/Ad artwork has real images so far
  const groups =
    jobSlug === 'bitkub' && projectSlug === 'post-ad-artwork' ? bitkubGroups : null

  const info = [
    ['INFO', project.description],
    ['YEAR', project.year],
    ['CATEGORY', project.category],
    ['CLIENT', project.client],
    ['INDUSTRY', project.industry],
  ]

  return (
    <div className="project">
      <aside className={`project__info${infoOpen ? ' project__info--open' : ''}`}>
        <h1 className="project__title">{project.title}</h1>
        <dl className="project__list">
          {info.map(([k, v]) => (
            <div className="project__row" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="project__close-sheet" onClick={() => setInfoOpen(false)}>
          CLOSE
        </button>
      </aside>

      <div className="project__images">
        {groups
          ? groups.map((g, gi) => (
              <div className="project__group" key={gi}>
                {g.map((img) => (
                  <img
                    className="project__pic"
                    key={img.n}
                    src={img.src}
                    width={img.w}
                    height={img.h}
                    style={{ flex: g.length === 2 ? `${img.w / img.h} 1 0` : '1 1 0' }}
                    loading="lazy"
                    decoding="async"
                    alt=""
                  />
                ))}
              </div>
            ))
          : Array.from({ length: IMAGE_SLOTS }, (_, i) => (
              <div className="project__image" key={i} />
            ))}
      </div>

      <button
        type="button"
        className="project__info-btn"
        onClick={() => setInfoOpen(true)}
        aria-label="Show project info"
      >
        i
      </button>
      <Link to={`/work/${job.slug}`} className="project__x" aria-label="Back to job">
        ×
      </Link>
    </div>
  )
}
