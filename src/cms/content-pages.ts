import type { Field, GlobalConfig } from 'payload'
import { contentPageDefinitions, type ContentPageSlug } from '../lib/content-page-fields'
import { resolvePageText } from '../lib/page-text'

export const ContentPages: GlobalConfig[] = (Object.keys(contentPageDefinitions) as ContentPageSlug[]).map(slug => {
  const definition = contentPageDefinitions[slug]
  const sections = Object.entries(definition.sections).map(([section, label]): Field => ({
    type: 'collapsible', label, admin: { initCollapsed: section !== 'hero' },
    fields: definition.fields.filter(field => field.section === section).map((field): Field => ({
      name: field.key, label: field.label, type: 'textarea', virtual: true, localized: true, maxLength: field.maxLength,
      admin: { readOnly: false, rows: Math.max(field.fr.length, field.en.length) > 90 ? 4 : 1, description: field.description || 'Plain text. Press Enter for a line break in headings and body text; no HTML needed. Leave blank to restore the original wording in this language.' },
    })),
  }))
  const sectorStart = Object.keys(definition.sections).findIndex(section => section.startsWith('sector_'))
  return {
    slug, dbName: definition.dbName, label: definition.label,
    admin: {
      group: 'Website',
      description: 'Choose FR or EN, edit a section, then Save. Text changes update that language on the next page load. Images, URLs, layout, and animations stay in place.',
      preview: (_doc, { locale }) => `/${locale || 'en'}/${slug === 'sectors-page' && locale === 'fr' ? 'metiers' : definition.path}`,
    },
    access: { read: () => true, update: ({ req }) => req.user?.role === 'admin', readVersions: ({ req }) => req.user?.role === 'admin' },
    versions: { max: 25 },
    hooks: {
      beforeChange: [({ data, originalDoc }) => {
        const source = { ...(originalDoc?.texts || {}), ...(data.texts || {}) }
        const texts: Record<string, string> = {}
        for (const field of definition.fields) {
          const value = data[field.key] !== undefined ? data[field.key] : source[field.key]
          if (value === null) texts[field.key] = ''
          else if (typeof value === 'string' && value.length <= field.maxLength) texts[field.key] = value
        }
        return { ...data, texts }
      }],
      afterRead: [({ doc, req }) => req.locale === 'fr' || req.locale === 'en' ? { ...doc, ...resolvePageText(definition.fields, req.locale, doc.texts) } : doc],
    },
    fields: [
      { name: 'texts', type: 'json', localized: true, admin: { hidden: true } },
      ...(sectorStart === -1 ? sections : [{ type: 'tabs', tabs: [{ label: 'Directory and shared wording', fields: sections.slice(0, sectorStart) }, { label: 'Individual sector pages', fields: sections.slice(sectorStart) }] } as Field]),
    ],
  }
})
