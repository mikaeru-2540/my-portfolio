// Other / Agency artwork: Lavender Cosmetic posts
const urls = import.meta.glob('./assets/agency/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Same shape as bitkubGroups: one image per row, in file order
export const agencyGroups = Object.keys(urls)
  .sort()
  .map((key, i) => [{ n: i + 1, src: urls[key], w: 1600, h: 1600 }])
