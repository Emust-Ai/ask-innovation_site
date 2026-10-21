'use client'

import { useHomepageText } from './homepage-copy-provider'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Plug, Search, X } from 'lucide-react'
import catalogInfo from '@/data/integrations-featured.json'
import { filterIntegrations, indexIntegrations, type Integration, type SearchableIntegration } from '@/lib/integrations'
import { localizedPath, type Locale } from '@/lib/i18n'

const pageSize = 6
const featured = indexIntegrations(catalogInfo.featured)
const frenchCategories: Record<string, string> = {
  AI: 'Intelligence artificielle', Analytics: 'Analyse de données', Communication: 'Communication',
  Cybersecurity: 'Cybersécurité', 'Data & Storage': 'Données et stockage', 'Developer Tools': 'Outils de développement',
  Development: 'Développement', 'Finance & Accounting': 'Finance et comptabilité', HITL: 'Intervention humaine',
  Marketing: 'Marketing', Miscellaneous: 'Autres outils', Productivity: 'Productivité', Sales: 'Vente', Utility: 'Utilitaires', 'Core Nodes': 'Fonctions essentielles',
}

function ToolLogo({ tool }: { tool: Integration }) {
  const [failed, setFailed] = useState(false)
  return <span className="ask-tool-logo" aria-hidden="true">{tool.icon && !failed
    ? <img src={tool.icon} alt="" width={34} height={34} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
    : <Plug size={28} />}</span>
}

export function IntegrationCatalog({ locale }: { locale: Locale }) {
  const t = useHomepageText(locale)
  const fr = locale === 'fr'
  const root = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [requested, setRequested] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [catalog, setCatalog] = useState<SearchableIntegration[] | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(0)
  const categoryLabel = (id: string) => {
    const name = catalogInfo.categories.find(item => item.id === id)?.name || id
    return fr ? frenchCategories[name] || name : name
  }

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setRequested(true); observer.disconnect() }
    }, { rootMargin: '700px' })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!requested) return
    const controller = new AbortController()
    const timeout = window.setTimeout(() => { controller.abort(); setStatus('error') }, 15000)
    setStatus('loading')
    fetch('/data/integrations.json', { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Catalog unavailable')
        const entries: Integration[] = await response.json()
        if (!Array.isArray(entries) || !entries.length || !entries.every(entry => typeof entry.name === 'string' && Array.isArray(entry.aliases) && Array.isArray(entry.categories))) throw new Error('Invalid catalog')
        return indexIntegrations(entries)
      })
      .then(entries => { setCatalog(entries); setStatus('ready') })
      .catch(() => { if (!controller.signal.aborted) setStatus('error') })
      .finally(() => window.clearTimeout(timeout))
    return () => { controller.abort(); window.clearTimeout(timeout) }
  }, [requested, attempt])

  const filtering = Boolean(query.trim() || category)
  const results = useMemo(() => {
    if (!catalog) return filtering ? [] : featured
    const matches = filterIntegrations(catalog, query, category)
    if (filtering) return matches
    const featuredIds = new Set(featured.map(tool => tool.id))
    return [...featured, ...matches.filter(tool => !featuredIds.has(tool.id))]
  }, [catalog, filtering, query, category])
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize))
  const visible = results.slice(page * pageSize, (page + 1) * pageSize)
  const number = (value: number) => value.toLocaleString(fr ? 'fr-FR' : 'en-US')
  const ready = status === 'ready'
  const clear = () => { setQuery(''); setCategory(''); setPage(0); input.current?.focus() }

  return <section ref={root} className="ask-integrations" id="integrations" aria-labelledby="ask-integrations-title">
    <div className="ask-integrations-head">
      <h2 id="ask-integrations-title">{<>{t('integrations_your_tools')}<br /><em>{t('integrations_already_part_of_the_picture')}</em></>}</h2>
      <div><p>{t('integrations_your_crm_calendars_and_apps_connect')}</p><span className="ask-catalog-count"><Plug size={17} aria-hidden="true" />{fr ? `${number(catalogInfo.count)} connecteurs compatibles` : `${number(catalogInfo.count)} compatible connectors`}</span></div>
    </div>
    <div className="ask-tool-filters" onFocus={() => setRequested(true)}>
      <div className="ask-tool-search"><Search size={22} aria-hidden="true" /><label className="ask-catalog-sr" htmlFor="ask-tool-search">{t('integrations_search_for_a_tool')}</label><input ref={input} id="ask-tool-search" type="search" autoComplete="off" spellCheck={false} value={query} onChange={event => { setQuery(event.target.value); setPage(0); setRequested(true) }} placeholder={t('integrations_which_tool_do_you_use')} aria-controls="ask-tool-results" />{query && <button type="button" onClick={() => { setQuery(''); setPage(0); input.current?.focus() }} aria-label={t('integrations_clear_search')}><X size={18} /></button>}</div>
      <label className="ask-tool-category"><span className="ask-catalog-sr">{t('integrations_category')}</span><select value={category} onChange={event => { setCategory(event.target.value); setPage(0); setRequested(true) }} aria-controls="ask-tool-results"><option value="">{t('integrations_all_categories')}</option>{catalogInfo.categories.map(item => <option key={item.id} value={item.id}>{categoryLabel(item.id)}</option>)}</select></label>
    </div>
    <div className="ask-tool-result-meta" role="status" aria-atomic="true">{status === 'error' ? (t('integrations_the_catalog_is_temporarily_unavailable')) : !ready ? (t('integrations_loading_the_full_catalog')) : `${number(results.length)} ${fr ? (results.length === 1 ? 'connecteur trouvé' : 'connecteurs trouvés') : (results.length === 1 ? 'connector found' : 'connectors found')}`}</div>
    <div id="ask-tool-results" className="ask-tool-results" aria-busy={status === 'loading'}>
      {status === 'error' ? <div className="ask-tool-empty"><Plug size={30} aria-hidden="true" /><h3>{t('integrations_lets_try_that_connection_again')}</h3><p>{t('integrations_we_couldnt_load_the_tools_please')}</p><button className="ask-link" onClick={() => setAttempt(value => value + 1)}>{t('integrations_try_again')}</button></div>
      : !ready && filtering ? <div className="ask-tool-empty"><p>{t('integrations_searching_the_catalog')}</p></div>
      : ready && !results.length ? <div className="ask-tool-empty"><Search size={30} aria-hidden="true" /><h3>{t('integrations_not_finding_your_tool')}</h3><p>{t('integrations_try_another_name_or_category_our')}</p><div><button className="ask-link" onClick={clear}>{t('integrations_reset_filters')}</button><Link className="ask-link" href={localizedPath(locale, 'contact')}>{t('integrations_tell_us_about_your_tool')}<ArrowUpRight size={16} /></Link></div></div>
      : <ul className="ask-tool-grid">{visible.map((tool, index) => <li key={tool.id} style={{ '--tool-index': index } as CSSProperties}><ToolLogo tool={tool} /><div><h3 title={tool.name}>{tool.name}</h3><p>{categoryLabel(tool.categories[0] || 'utility')}</p></div><Check className="ask-tool-check" size={17} aria-label={t('integrations_compatible_with_ask')} role="img" /></li>)}</ul>}
    </div>
    <div className="ask-catalog-bottom"><p>{t('integrations_connections_depend_on_your_setup_and')}</p><nav aria-label={t('integrations_connector_pages')}><button type="button" disabled={!ready || page === 0} onClick={() => setPage(value => value - 1)} aria-label={t('integrations_previous_page')}><ChevronLeft size={18} /></button><span>{page + 1} / {ready ? pageCount : Math.ceil(catalogInfo.count / pageSize)}</span><button type="button" disabled={!ready || page + 1 >= pageCount} onClick={() => setPage(value => value + 1)} aria-label={t('integrations_next_page')}><ChevronRight size={18} /></button></nav></div>
  </section>
}
