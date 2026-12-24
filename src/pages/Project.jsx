import { useState } from 'react'
import { Link } from '../router'
import { findProject, findJob } from '../data'
import NotFound from './NotFound'
import { bitkubGroups } from '../bitkubImages'
import { architectureGroups } from '../architectureImages'
import { agencyGroups } from '../agencyImages'
import { realmeShopGroups, realmePosmGroups } from '../realmeImages'
import { nestiflyCiGroups } from '../nestiflyImages'
import Viewer from '../components/Viewer'

const IMAGE_SLOTS = 7 // placeholder boxes until real images are added

export default function Project({ jobSlug, projectSlug }) {
  const [infoOpen, setInfoOpen] = useState(false)
  const [viewing, setViewing] = useState(null) // index of the full-screen image
  const job = findJob(jobSlug)
  const project = findProject(jobSlug, projectSlug)
  if (!job || !project) return <NotFound />

  // Projects that have real images so far
  const realImages = {
    'bitkub/post-ad-artwork': bitkubGroups,
    'other/architecture-design': architectureGroups,
    'other/agency-artwork': agencyGroups,
    'realme/brandshop-sis-design': realmeShopGroups,
    'realme/posm': realmePosmGroups,
    'nestifly/ci-branding': nestiflyCiGroups,
  }
  const groups = realImages[`${jobSlug}/${projectSlug}`] ?? null

  // Drawings and boards with small text can be opened full screen
  const canZoom = [
    'other/architecture-design',
    'other/agency-artwork',
    'realme/brandshop-sis-design',
    'nestifly/ci-branding',
  ].includes(`${jobSlug}/${projectSlug}`)
  const pages = canZoom ? groups.flat() : []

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
                {g.map((img) => {
                  const pic = (
                    <img
                      className="project__pic"
                      key={img.n}
                      src={img.src}
                      width={img.w}
                      height={img.h}
                      style={{ flex: g.length > 1 ? `${img.w / img.h} 1 0` : '1 1 0', '--ar': img.w / img.h }}
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  )
                  return canZoom ? (
                    <button
                      type="button"
                      className="project__open"
                      key={img.n}
                      onClick={() => setViewing(pages.indexOf(img))}
                      aria-label={`Open page ${pages.indexOf(img) + 1} full screen`}
                    >
                      {pic}
                    </button>
                  ) : (
                    pic
                  )
                })}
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

      {viewing !== null && (
        <Viewer images={pages} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
      )}
    </div>
  )
}
