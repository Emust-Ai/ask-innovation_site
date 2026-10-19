'use client'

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
      <h2 id="ask-integrations-title">{fr ? <>Vos outils ont<br /><em>déjà leur place.</em></> : <>Your tools.<br /><em>Already part of the picture.</em></>}</h2>
      <div><p>{fr ? 'Votre CRM, vos agendas, vos applications. Connectez ASK aux outils qui font tourner votre activité.' : 'Your CRM, calendars and apps. Connect ASK to the tools that keep your business moving.'}</p><span className="ask-catalog-count"><Plug size={17} aria-hidden="true" />{fr ? `${number(catalogInfo.count)} connecteurs compatibles` : `${number(catalogInfo.count)} compatible connectors`}</span></div>
    </div>
    <div className="ask-tool-filters" onFocus={() => setRequested(true)}>
      <div className="ask-tool-search"><Search size={22} aria-hidden="true" /><label className="ask-catalog-sr" htmlFor="ask-tool-search">{fr ? 'Rechercher un outil' : 'Search for a tool'}</label><input ref={input} id="ask-tool-search" type="search" autoComplete="off" spellCheck={false} value={query} onChange={event => { setQuery(event.target.value); setPage(0); setRequested(true) }} placeholder={fr ? 'Quel outil utilisez-vous ?' : 'Which tool do you use?'} aria-controls="ask-tool-results" />{query && <button type="button" onClick={() => { setQuery(''); setPage(0); input.current?.focus() }} aria-label={fr ? 'Effacer la recherche' : 'Clear search'}><X size={18} /></button>}</div>
      <label className="ask-tool-category"><span className="ask-catalog-sr">{fr ? 'Catégorie' : 'Category'}</span><select value={category} onChange={event => { setCategory(event.target.value); setPage(0); setRequested(true) }} aria-controls="ask-tool-results"><option value="">{fr ? 'Toutes les catégories' : 'All categories'}</option>{catalogInfo.categories.map(item => <option key={item.id} value={item.id}>{categoryLabel(item.id)}</option>)}</select></label>
    </div>
    <div className="ask-tool-result-meta" role="status" aria-atomic="true">{status === 'error' ? (fr ? 'Le catalogue est momentanément indisponible.' : 'The catalog is temporarily unavailable.') : !ready ? (fr ? 'Chargement du catalogue complet…' : 'Loading the full catalog…') : `${number(results.length)} ${fr ? (results.length === 1 ? 'connecteur trouvé' : 'connecteurs trouvés') : (results.length === 1 ? 'connector found' : 'connectors found')}`}</div>
    <div id="ask-tool-results" className="ask-tool-results" aria-busy={status === 'loading'}>
      {status === 'error' ? <div className="ask-tool-empty"><Plug size={30} aria-hidden="true" /><h3>{fr ? 'Réessayons la connexion.' : 'Let’s try that connection again.'}</h3><p>{fr ? 'Impossible de charger les outils. Réessayez dans un instant.' : 'We couldn’t load the tools. Please try again in a moment.'}</p><button className="ask-link" onClick={() => setAttempt(value => value + 1)}>{fr ? 'Réessayer' : 'Try again'}</button></div>
      : !ready && filtering ? <div className="ask-tool-empty"><p>{fr ? 'Recherche dans le catalogue…' : 'Searching the catalog…'}</p></div>
      : ready && !results.length ? <div className="ask-tool-empty"><Search size={30} aria-hidden="true" /><h3>{fr ? 'Pas encore trouvé ?' : 'Not finding your tool?'}</h3><p>{fr ? 'Essayez un autre nom ou une autre catégorie. Notre équipe peut aussi étudier votre outil avec vous.' : 'Try another name or category. Our team can also look into your tool with you.'}</p><div><button className="ask-link" onClick={clear}>{fr ? 'Réinitialiser' : 'Reset filters'}</button><Link className="ask-link" href={localizedPath(locale, 'contact')}>{fr ? 'Parlons de votre outil' : 'Tell us about your tool'}<ArrowUpRight size={16} /></Link></div></div>
      : <ul className="ask-tool-grid">{visible.map((tool, index) => <li key={tool.id} style={{ '--tool-index': index } as CSSProperties}><ToolLogo tool={tool} /><div><h3 title={tool.name}>{tool.name}</h3><p>{categoryLabel(tool.categories[0] || 'utility')}</p></div><Check className="ask-tool-check" size={17} aria-label={fr ? 'Compatible avec ASK' : 'Compatible with ASK'} role="img" /></li>)}</ul>}
    </div>
    <div className="ask-catalog-bottom"><p>{fr ? 'Connexion selon votre configuration et les accès fournis.' : 'Connections depend on your setup and the access you provide.'}</p><nav aria-label={fr ? 'Pages des connecteurs' : 'Connector pages'}><button type="button" disabled={!ready || page === 0} onClick={() => setPage(value => value - 1)} aria-label={fr ? 'Page précédente' : 'Previous page'}><ChevronLeft size={18} /></button><span>{page + 1} / {ready ? pageCount : Math.ceil(catalogInfo.count / pageSize)}</span><button type="button" disabled={!ready || page + 1 >= pageCount} onClick={() => setPage(value => value + 1)} aria-label={fr ? 'Page suivante' : 'Next page'}><ChevronRight size={18} /></button></nav></div>
  </section>
}
