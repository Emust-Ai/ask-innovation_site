export type ScrambleLetter = { glyph: string; phase: 'hidden' | 'scrambled' | 'resolved' }
const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}'

// A short decoding frontier travels left to right. Original letter widths are
// reserved by the renderer, so random symbols never change the line wrapping.
export function heroScrambleFrame(text: string, progress: number, tick = 0): ScrambleLetter[] {
  const letters = Array.from(text)
  const settled = Math.floor(Math.max(0, Math.min(1, progress)) * letters.length)
  return letters.map((glyph, index) => {
    if (/\s/u.test(glyph) || index < settled) return { glyph, phase: 'resolved' }
    if (index >= settled + 5) return { glyph: '', phase: 'hidden' }
    return { glyph: symbols[(index * 17 + tick * 11) % symbols.length], phase: 'scrambled' }
  })
}
