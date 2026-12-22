// Realme: artboards 21-38 (POSM) and 39-46 (brandshop/sis design)
// 39-44 are pages 1-6 of the SIS The Mall Bangkhae drawing PDF (06/09/2566)
// 47-49 are the 1068 JAY ioT, TM Bang Kapi (renovation) drawing PDF (28/09/2566)
// 50 is the M shop Imperial World Samrong wall lightbox drawing PDF (24/07/2566)
// 51 is The Mall Bang Kapi (Power Buy) pillar wrap drawing PDF (01/06/2566)
// 52-52: TME 2023 event booth 4x4 drawing PDF (03/02/2566)
// 53-53: Wall lightbox Fashion Island drawing PDF (18/01/2566)
// 54-54: Wall lightbox TG Lotus Phichit drawing PDF (10/11/2565)
const urls = import.meta.glob('./assets/realme/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Each entry is [artboard number, width, height]; images in one row share a height
const toGroups = (rows) =>
  rows.map((row) =>
    row.map(([n, w, h]) => ({ n, w, h, src: urls[`./assets/realme/image-${n}.webp`] })),
  )

export const realmeShopGroups = toGroups([
  [[39, 2400, 1697]],
  [[40, 2400, 1697]],
  [[41, 2400, 1697]],
  [[42, 2400, 1697]],
  [[43, 2400, 1697]],
  [[44, 2400, 1697]],
  [[45, 1715, 1213]],
  [[46, 1715, 1213]],
  [[47, 2400, 1697]],
  [[48, 2400, 1697]],
  [[49, 2400, 1697]],
  [[50, 2400, 1697]],
  [[51, 2400, 1697]],
  [[52, 2400, 1697]],
  [[53, 2400, 1697]],
  [[54, 2400, 1697]],
])

export const realmePosmGroups = toGroups([
  [[21, 1955, 710]],
  [[22, 1954, 1121]],
  [[23, 986, 765], [24, 979, 692]],
  [[25, 829, 689], [26, 829, 934]],
  [[27, 996, 704], [29, 1300, 919]],
  [[28, 847, 1040], [35, 832, 1002]],
  [[30, 846, 1196], [31, 882, 1196], [34, 577, 1007]],
  [[32, 1828, 1246]],
  [[33, 377, 1002], [36, 599, 1597], [37, 610, 1597], [38, 599, 1597]],
])
