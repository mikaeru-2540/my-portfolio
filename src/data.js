// Content for the work pages. Routes follow claude/sitemap.md.
// Text is placeholder until real content is provided.
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const make = (name, titles, year = '2025') => ({
  slug: slugify(name),
  name,
  projects: titles.map((title) => ({
    slug: slugify(title),
    title,
    category: title,
    year,
    client: name,
    industry: 'Industry',
    description: 'Short project description goes here.',
  })),
})

export const jobs = [
  make('Nestifly', [
    'CI Branding',
    'Web design',
    'App design',
    'Post/Ad artwork',
    'Offline artwork',
  ]),
  make('Realme', ['brandshop/sis design', 'POSM']),
  make('Bitkub', ['Post/Ad artwork']),
  make('Other', ['Architecture design', 'Photo', 'Agency artwork']),
]

export const findJob = (slug) => jobs.find((j) => j.slug === slug)
export const findProject = (jobSlug, projectSlug) =>
  findJob(jobSlug)?.projects.find((p) => p.slug === projectSlug)
