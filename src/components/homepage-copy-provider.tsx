'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { getHomepageText, type HomepageCopy } from '@/lib/homepage-copy'
import type { Locale } from '@/lib/i18n'

const HomepageCopyContext = createContext<HomepageCopy | undefined>(undefined)

export function HomepageCopyProvider({ copy, children }: { locale: Locale; copy: HomepageCopy; children: ReactNode }) {
  return <HomepageCopyContext.Provider value={copy}>{children}</HomepageCopyContext.Provider>
}

export function useHomepageText(locale: Locale) {
  return getHomepageText(locale, useContext(HomepageCopyContext))
}
