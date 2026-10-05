import sharp from 'sharp'
import { readdir } from 'node:fs/promises'

const names = (await readdir('public/industries')).filter((name) => name.endsWith('.jpg')).sort()
const columns = 4
const width = 300
const height = 225
const labelHeight = 35
const gap = 12
const rows = Math.ceil(names.length / columns)
const sheetWidth = columns * width + (columns - 1) * gap
const sheetHeight = rows * (height + labelHeight) + (rows - 1) * gap
const layers = []

for (const [index, name] of names.entries()) {
  const x = (index % columns) * (width + gap)
  const y = Math.floor(index / columns) * (height + labelHeight + gap)
  layers.push({ input: await sharp(`public/industries/${name}`).resize(width, height, { fit: 'cover' }).toBuffer(), left: x, top: y })
  const label = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${labelHeight}"><rect width="100%" height="100%" fill="#f7f8f1"/><text x="5" y="24" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#203d32">${name.replace('.jpg', '')}</text></svg>`
  layers.push({ input: Buffer.from(label), left: x, top: y + height })
}

await sharp({ create: { width: sheetWidth, height: sheetHeight, channels: 3, background: '#f7f8f1' } })
  .composite(layers)
  .jpeg({ quality: 88 })
  .toFile('docs/INDUSTRY_ART_REVIEW.jpg')
console.log(`Previewed ${names.length} sector images in docs/INDUSTRY_ART_REVIEW.jpg`)
