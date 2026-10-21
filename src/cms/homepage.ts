import type { Field, GlobalConfig } from 'payload'
import { homepageFields, homepageSections } from '../lib/homepage-fields'
import { resolveHomepageCopy } from '../lib/homepage-copy'

type Section = keyof typeof homepageSections
const sectionFields = (sections: Section[]): Field[] => sections.map(section => ({
  type: 'collapsible',
  label: homepageSections[section],
  admin: { initCollapsed: section !== 'hero' },
  fields: homepageFields.filter(field => field.section === section).map((field): Field => ({
    name: field.key,
    label: field.label,
    type: 'textarea',
    virtual: true,
    localized: true,
    maxLength: field.maxLength,
    // Virtual fields default to read-only in Payload; these inputs save through our packing hook.
    admin: { readOnly: false, rows: Math.max(field.fr.length, field.en.length) > 90 ? 4 : 1, description: 'Plain text. Press Enter for a line break in headings and body text; no HTML needed. Leave blank to restore the original wording.' },
  })),
}))

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage / Accueil',
  admin: {
    group: 'Website',
    description: 'Edit homepage text in FR or EN using the language selector. Save changes to update that language. Layout, images, links, and animations stay in place. Blog articles are edited in Posts.',
    preview: (_doc, { locale }) => `/${locale || 'en'}`,
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === 'admin',
    readVersions: ({ req }) => req.user?.role === 'admin',
  },
  versions: { max: 25 },
  hooks: {
    beforeChange: [({ data, originalDoc }) => {
      const source = { ...(originalDoc?.texts || {}), ...(data.texts || {}) }
      const stored: Record<string, string> = {}
      for (const field of homepageFields) {
        // Payload includes omitted virtual fields as undefined during partial updates.
        const value = data[field.key] !== undefined ? data[field.key] : source[field.key]
        if (value === null) stored[field.key] = ''
        else if (typeof value === 'string' && value.length <= field.maxLength) stored[field.key] = value
      }
      return { ...data, texts: stored }
    }],
    afterRead: [({ doc, req }) => req.locale === 'fr' || req.locale === 'en'
      ? { ...doc, ...resolveHomepageCopy(req.locale, doc.texts) }
      : doc],
  },
  fields: [{ name: 'texts', type: 'json', localized: true, admin: { hidden: true } }, {
    type: 'tabs',
    tabs: [
      { label: 'Page sections', fields: sectionFields(['hero', 'overview', 'journey', 'channels', 'workspace', 'integrations', 'voice', 'sectors', 'journal', 'closing']) },
      { label: 'Animated examples', fields: sectionFields(['heroScene', 'everyday', 'channelScene']) },
      { label: 'Dashboard demo', fields: sectionFields(['dashboard']) },
      { label: 'Voice notice', fields: sectionFields(['voiceNotice']) },
    ],
  }],
}
