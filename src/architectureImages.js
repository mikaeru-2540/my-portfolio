// Other / Architecture design: pages of the portfolio PDF (pages 4-37).
// Pages 1-3 (cover, contents, resume with personal data) are left out on purpose.
const urls = import.meta.glob('./assets/architecture/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Same shape as bitkubGroups: one image per row, in page order
export const architectureGroups = Object.keys(urls)
  .sort()
  .map((key, i) => [{ n: i + 1, src: urls[key], w: 1600, h: 1132 }])
