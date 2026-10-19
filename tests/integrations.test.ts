import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { filterIntegrations, indexIntegrations, type Integration } from '../src/lib/integrations'

const catalog: Integration[] = JSON.parse(readFileSync(new URL('../public/data/integrations.json', import.meta.url), 'utf8'))
const indexed = indexIntegrations(catalog)

test('catalog preserves distinct connector packages and uses trusted HTTPS logo hosts', () => {
  assert.ok(catalog.length > 2000)
  assert.equal(new Set(catalog.map(tool => tool.id)).size, catalog.length)
  const green = catalog.filter(tool => tool.name === 'GREEN-API Trigger')
  assert.equal(green.length, 2)
  const hosts = new Set(['n8n.io', 'n8niostorageaccount.blob.core.windows.net', 'raw.githubusercontent.com'])
  for (const tool of catalog) {
    if (!tool.icon) continue
    const url = new URL(tool.icon)
    assert.equal(url.protocol, 'https:')
    assert.ok(hosts.has(url.hostname))
  }
})

test('visitors find tools by alias, case-insensitive name, and accent-insensitive terms', () => {
  for (const query of ['CSV', 'GOOGLE sheets', 'góogle shéets']) {
    assert.ok(filterIntegrations(indexed, query).some(tool => tool.name === 'Google Sheets'))
  }
  assert.ok(filterIntegrations(indexed, 'Outlook').some(tool => tool.name === 'Microsoft Outlook'))
  assert.equal(filterIntegrations(indexed, 'no-such-tool-812xyz').length, 0)
})

test('category and name filters combine without dropping unfiltered catalog records', () => {
  assert.equal(filterIntegrations(indexed, '  ').length, catalog.length)
  const slack = catalog.find(tool => tool.name === 'Slack')!
  assert.ok(filterIntegrations(indexed, 'slack', slack.categories[0]).some(tool => tool.id === slack.id))
  assert.equal(filterIntegrations(indexed, 'slack', 'nonexistent-category').length, 0)
})
