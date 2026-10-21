'use client'

import { useEffect, useState, type ReactNode } from 'react'

// Streamed CMS content must hydrate before the shared reveal observer decorates it.
export function PageMotionBoundary({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return <div data-motion-ready={ready} style={{ display: 'contents' }}>{children}</div>
}
