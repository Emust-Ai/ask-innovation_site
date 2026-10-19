export type DrawingSection = { top: number; height: number; kind: string }

// The opening ribbon ends inside the film. A natural cubic spline makes both the
// tangent and curvature continuous; its vertical coordinate only moves forward.
export function connectionPath(sections: DrawingSection[], segment: 'opening' | 'return' = 'opening'): string {
  const returning = segment === 'return'
  const opening = sections.filter(section => (returning ? ['messages', 'team', 'tools'] : ['hero', 'intro', 'reel']).includes(section.kind))
  if (returning && !opening.length) return ''
  const layout = opening.length ? opening : [{ top: 0, height: 900, kind: 'hero' }]
  const points = [{ x: returning ? -100 : 1400, y: returning ? layout[0].top + 40 : Math.min(0, layout[0].top) - 100 }]
  for (const [index, section] of layout.entries()) {
    if (returning) {
      // Broad, uninterrupted bends through the chapters, like the original
      // ribbon. The renderer softly clears the artwork around readable copy.
      const x = index % 2 === 0 ? 1180 : 260
      const y = section.top + section.height * .65
      if (y > points.at(-1)!.y) points.push({ x, y })
      continue
    }
    const film = section.kind === 'reel'
    const y = section.top + Math.max(1, section.height) * (film ? .18 : .6)
    // The right margin stays clear of the opening headings and body copy.
    if (y > points.at(-1)!.y) points.push({ x: film ? 1220 : section.kind === 'hero' ? 1360 : 1385, y })
  }
  const last = layout.at(-1)!
  points.push({ x: returning ? 650 : 960, y: returning ? Math.max(points.at(-1)!.y + 1, last.top + last.height - 30) : Math.max(points.at(-1)!.y + 100, last.top + last.height * (last.kind === 'reel' ? .35 : 1)) })

  const n = points.length
  const spans = points.slice(1).map((point, i) => point.y - points[i].y)
  const second = Array<number>(n).fill(0)
  const diagonal = Array<number>(n).fill(1)
  const rhs = Array<number>(n).fill(0)
  // Solve for x''(y), with a relaxed, zero-curvature entrance and exit.
  for (let i = 1; i < n - 1; i++) {
    const left = spans[i - 1], right = spans[i]
    const slopeChange = (points[i + 1].x - points[i].x) / right - (points[i].x - points[i - 1].x) / left
    const factor = left / diagonal[i - 1]
    diagonal[i] = 2 * (left + right) - factor * (i > 1 ? left : 0)
    rhs[i] = 6 * slopeChange - factor * rhs[i - 1]
  }
  for (let i = n - 2; i > 0; i--) second[i] = (rhs[i] - spans[i] * second[i + 1]) / diagonal[i]

  const slopes = points.map((point, i) => {
    if (i === n - 1) {
      const h = spans[i - 1]
      return (point.x - points[i - 1].x) / h + h * (second[i - 1] + 2 * second[i]) / 6
    }
    const h = spans[i]
    return (points[i + 1].x - point.x) / h - h * (2 * second[i] + second[i + 1]) / 6
  })
  if (returning) {
    // Keep both handles at each interior knot in the visible canvas. Sharing
    // the limited slope preserves the tangent without sideways overshoot.
    for (let i = 1; i < n - 1; i++) {
      const x = points[i].x, before = spans[i - 1], after = spans[i]
      const low = Math.max(3 * (x - 1400) / before, 3 * (40 - x) / after)
      const high = Math.min(3 * (x - 40) / before, 3 * (1400 - x) / after)
      slopes[i] = Math.max(low, Math.min(high, slopes[i]))
    }
  }

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < n - 1; i++) {
    const from = points[i], to = points[i + 1], h = spans[i]
    const startSlope = slopes[i]
    const endSlope = slopes[i + 1]
    d += ` C ${from.x + startSlope * h / 3} ${from.y + h / 3} ${to.x - endSlope * h / 3} ${to.y - h / 3} ${to.x} ${to.y}`
  }
  return d
}

export function connectionArcAtY(points: { y: number; length: number }[], y: number) {
  if (!points.length || y <= points[0].y) return 0
  let low = 0, high = points.length - 1
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    if (points[mid].y <= y) low = mid
    else high = mid - 1
  }
  const from = points[low], to = points[Math.min(points.length - 1, low + 1)]
  const mix = Math.max(0, Math.min(1, (y - from.y) / Math.max(1, to.y - from.y)))
  return from.length + (to.length - from.length) * mix
}
export function reelExpansion(progress: number) {
  const t = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0))
  const ease = t * t * (3 - 2 * t)
  return { width: 58 + ease * 42, height: 48 + ease * 50, rotation: -7 * (1 - ease), radius: 28 * (1 - ease) }
}

export function connectionFollow(current: number, target: number, elapsed: number) {
  // A queued RAF timestamp can precede performance.now() after an expensive
  // resize measurement. Negative time must never move artwork away from its target.
  const dt = Math.max(0, Math.min(.05, Number.isFinite(elapsed) ? elapsed : 0))
  return current + (target - current) * (1 - Math.exp(-dt * 8))
}
