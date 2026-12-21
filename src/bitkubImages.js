// Bitkub / Post/Ad artwork images exported from Figma (frame 245:1018).
// Layout follows the design: image 1 is single, then pairs, then single...
// (n % 3 === 1 -> single, otherwise two images side by side with equal height)
import manifest from './assets/bitkub/manifest.json'

const urls = import.meta.glob('./assets/bitkub/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const images = manifest.map((m) => ({
  n: m.n,
  src: urls[`./assets/bitkub/${m.file}`],
  w: m.w,
  h: m.h,
}))

export const bitkubGroups = []
for (let i = 0; i < images.length; ) {
  const img = images[i]
  if (img.n % 3 === 1 || i === images.length - 1) {
    bitkubGroups.push([img])
    i += 1
  } else {
    bitkubGroups.push([img, images[i + 1]])
    i += 2
  }
}
