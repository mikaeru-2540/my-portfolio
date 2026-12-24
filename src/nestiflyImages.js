// Nestifly / CI Branding: StockLend brand pages, in story order
// Sources: B = "Bm co.pdf", V = "VI.pdf", T = "PT.pdf" (page number after the letter)
// logo, proportion, colour, type, mood, pattern, online template, examples
const urls = import.meta.glob('./assets/nestifly-ci/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Each entry is [page number, width, height]
const toGroups = (rows) =>
  rows.map((row) =>
    row.map(([n, w, h]) => ({ n, w, h, src: urls[`./assets/nestifly-ci/page-${n}.webp`] })),
  )

export const nestiflyCiGroups = toGroups([
  [['01', 2400, 1350]], // B1
  [['02', 2400, 1350]], // B2
  [['03', 2400, 1350]], // B3
  [['04', 2400, 1350]], // B4
  [['05', 2400, 1350]], // B12
  [['06', 2400, 1350]], // B13
  [['07', 2400, 1350]], // B7
  [['08', 2400, 1350]], // B5
  [['09', 2400, 1350]], // B6
  [['10', 2400, 1350]], // B10
  [['11', 2400, 1350]], // B8
  [['12', 2400, 1350]], // B9
  [['13', 2400, 1350]], // T1
  [['14', 2400, 1350]], // T2
  [['15', 2400, 1350]], // T3
  [['16', 2400, 1350]], // T4
  [['17', 2400, 1350]], // T12
  [['18', 2400, 1350]], // T13
  [['19', 2400, 1350]], // T5
  [['20', 2400, 1350]], // T6
  [['21', 2400, 1350]], // T10
  [['22', 2400, 1350]], // T7
  [['23', 2400, 1350]], // T8
  [['24', 2400, 1350]], // T9
  [['25', 2400, 1350]], // T11
  [['26', 2400, 1350]], // T14
  [['27', 2400, 1350]], // T15
  [['28', 2400, 1350]], // T16
  [['29', 2400, 1350]], // V11
  [['30', 2400, 1350]], // V13
  [['31', 2400, 1350]], // V14
  [['32', 2400, 1350]], // B11
])
