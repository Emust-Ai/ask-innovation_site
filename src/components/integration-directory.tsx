'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import type { Locale } from '@/lib/i18n'

type Integration = { name: string; slug: string }

export function IntegrationDirectory({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [catalog, setCatalog] = useState<Integration[]>([])
  const [failed, setFailed] = useState(false)
  const [limit, setLimit] = useState(60)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fr = locale === 'fr'
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) { dialog.showModal(); inputRef.current?.focus() }
    if (!open && dialog.open) { dialog.close(); buttonRef.current?.focus() }
    document.dispatchEvent(new Event('experienceoverlay'))
    const previous = document.body.style.overflow
    if (open) document.body.style.overflow = 'hidden'
    // Search inputs consume Escape to clear themselves in Chromium. Close the
    // modal on the first Escape instead of requiring a surprising second one.
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false) } }
    dialog.addEventListener('keydown', escape)
    return () => { document.body.style.overflow = previous; dialog.removeEventListener('keydown', escape) }
  }, [open])
  useEffect(() => {
    if (!open || catalog.length) return
    setFailed(false)
    const controller = new AbortController()
    void fetch('/integrations/catalog.json', { signal: controller.signal }).then(response => { if (!response.ok) throw new Error('Catalog unavailable'); return response.json() }).then((data: Integration[]) => { setCatalog(data); setFailed(false) }).catch(error => { if (error.name !== 'AbortError') setFailed(true) })
    return () => controller.abort()
  }, [open, catalog.length])
  const filtered = catalog.filter(tool => tool.name.toLowerCase().includes(query.toLowerCase().trim()))
  return <><button ref={buttonRef} className="signal-pill" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">{fr ? 'Explorer les connexions' : 'Explore connections'}<ArrowUpRight size={18} aria-hidden="true" /></button><dialog ref={dialogRef} className="integration-directory" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} aria-labelledby="integration-directory-title"><div className="integration-directory-top"><span>ASK / {fr ? 'CONNEXIONS' : 'CONNECTIONS'}</span><button type="button" onClick={() => setOpen(false)} aria-label={fr ? 'Fermer les intégrations' : 'Close integrations'}><X size={23} aria-hidden="true" /></button></div><h2 id="integration-directory-title">{fr ? 'Trouvez votre connexion.' : 'Find your connection.'}</h2><p>{fr ? 'Un catalogue de connecteurs possibles pour préparer votre projet. Les intégrations ASK et les actions disponibles sont à confirmer avec notre équipe.' : 'A catalog of possible connectors to plan your project. ASK integrations and supported actions are confirmed with our team.'}</p><label className="integration-search"><Search size={19} aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher une intégration' : 'Search integrations'}</span><input ref={inputRef} type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(60) }} placeholder={fr ? 'Rechercher : Slack, HubSpot, Google…' : 'Search: Slack, HubSpot, Google…'} /></label><div className="integration-directory-count" aria-live="polite">{failed ? (fr ? 'Le catalogue est indisponible. Réessayez en rouvrant cette fenêtre.' : 'The directory is unavailable. Close and reopen to retry.') : catalog.length ? `${filtered.length} ${fr ? 'outils et connecteurs' : 'tools and connectors'}` : (fr ? 'Chargement du catalogue…' : 'Loading the directory…')}</div><ul className="integration-directory-grid">{filtered.slice(0, limit).map(tool => <li key={tool.slug}><span className="integration-initial" aria-hidden="true">{tool.name.slice(0, 2)}</span><span>{tool.name}</span></li>)}</ul>{filtered.length > limit && <button type="button" className="signal-pill signal-pill-outline" onClick={() => setLimit(value => value + 60)}>{fr ? 'Afficher la suite' : 'Show more'}<span aria-hidden="true">+</span></button>}{catalog.length > 0 && filtered.length === 0 && <p>{fr ? 'Aucun résultat. Essayez un autre nom.' : 'No matches. Try another name.'}</p>}<small className="integration-directory-note">{fr ? 'Disponibilité selon configuration, accès aux API et conditions des services concernés.' : 'Availability depends on configuration, API access, and the terms of the relevant services.'}</small></dialog></>
}
