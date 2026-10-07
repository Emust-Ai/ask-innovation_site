import assert from 'node:assert/strict'
import { test } from 'node:test'
import { featuredIndustries, getIndustry, industries } from '../src/lib/industries'
import { industryPath } from '../src/lib/i18n'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { industryImageAlt, industryImageSrc } from '../src/components/industry-image'
import sharp from 'sharp'

test('all 20 sectors have unique bilingual pages and three example questions', () => {
  assert.equal(industries.length, 20)
  assert.equal(new Set(industries.map((industry) => industry.slug)).size, 20)
  for (const industry of industries) {
    assert.ok(industry.fr.name && industry.en.name && industry.fr.intro && industry.en.intro)
    assert.equal(industry.fr.questions.length, 3)
    assert.equal(industry.en.questions.length, 3)
    assert.equal(getIndustry(industry.slug), industry)
  }
})

test('camping has its own bilingual page beside travel and hospitality', () => {
  const campsite = getIndustry('camping')
  assert.ok(campsite)
  assert.match(campsite.fr.name, /Camping/i)
  assert.match(campsite.en.name, /Camp/i)
  assert.ok(industries.indexOf(campsite) > industries.findIndex((industry) => industry.slug === 'travel-hospitality'))
})

test('homepage features three existing sectors', () => {
  assert.equal(featuredIndustries.length, 3)
  for (const slug of featuredIndustries) assert.ok(getIndustry(slug))
})

test('sector links use the correct locale-specific base path', () => {
  assert.equal(industryPath('fr'), '/fr/metiers')
  assert.equal(industryPath('en'), '/en/sectors')
  assert.equal(industryPath('fr', 'healthcare'), '/fr/metiers/healthcare')
  assert.equal(industryPath('en', 'healthcare'), '/en/sectors/healthcare')
})

test('every sector has a distinct local image and cards keep images decorative', async () => {
  const healthcare = getIndustry('healthcare')!
  assert.match(industryImageAlt(healthcare, 'en'), /A person calls a healthcare reception desk/)
  assert.equal(industryImageSrc(healthcare.slug), '/industries/healthcare.jpg')
  assert.equal(industryImageSrc('public-sector'), '/industries/public-sector-v2.jpg')
  assert.equal(industryImageAlt(healthcare, 'fr', true), '')
  const hashes = await Promise.all(industries.map(async ({ slug }) => {
    const buffer = readFileSync(`public${industryImageSrc(slug)}`)
    assert.ok(buffer.length > 20_000, `${slug} is a real image`)
    const metadata = await sharp(buffer).metadata()
    assert.equal(metadata.format, 'jpeg')
    assert.equal(metadata.width, 1024)
    assert.equal(metadata.height, 768)
    return createHash('sha256').update(buffer).digest('hex')
  }))
  assert.equal(new Set(hashes).size, industries.length)
})
