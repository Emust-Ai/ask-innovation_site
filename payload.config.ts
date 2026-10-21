import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig, type CollectionConfig } from 'payload'
import sharp from 'sharp'
import { locales } from './src/lib/i18n'
import { autoTranslate } from './src/lib/translate'
import { seedLegalDocuments } from './src/lib/seed-legal-documents'
import { seedEditorialPosts } from './src/lib/seed-blog-posts'
import { Homepage } from './src/cms/homepage'
import { ContentPages } from './src/cms/content-pages'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const adminOnly = ({ req }: { req: { user?: unknown } }) => Boolean(req.user && (req.user as { role?: string }).role === 'admin')
const canPublish = ({ req }: { req: { user?: unknown } }) => Boolean(req.user && ['admin', 'publisher'].includes((req.user as { role?: string }).role || ''))
const publishedOrEditor = ({ req }: { req: { user?: unknown } }) => req.user ? true : { _status: { equals: 'published' } }

const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: true,
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text' },
    { name: 'role', type: 'select', required: true, defaultValue: 'admin', options: [{ label: 'Admin', value: 'admin' }, { label: 'Blog publisher', value: 'publisher' }] },
  ],
}

const APIClients: CollectionConfig = {
  slug: 'api-clients',
  labels: { singular: 'API client', plural: 'API clients' },
  admin: { useAsTitle: 'name', description: 'Create API keys for publishing or CMS administration. Only admins can manage API clients and assign their role.' },
  auth: { useAPIKey: true, disableLocalStrategy: true },
  access: { admin: adminOnly, create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'select', required: true, defaultValue: 'publisher', options: [{ label: 'Blog publisher', value: 'publisher' }, { label: 'Admin', value: 'admin' }], admin: { description: 'Blog publisher can publish posts and manage media. Admin has full CMS access, including website text, accounts, and API clients.' } },
    { name: 'apiKey', type: 'text', admin: { description: 'Generate a key to use the selected role through the API. Use Revoke API Key to remove access.' } },
  ],
}

const Media: CollectionConfig = {
  slug: 'media',
  access: { read: ({ req }) => req.user ? true : { rightsConfirmed: { equals: true } }, create: canPublish, update: canPublish, delete: adminOnly },
  upload: { staticDir: path.resolve(dirname, 'media-storage'), imageSizes: [{ name: 'card', width: 960, height: 640 }] },
  fields: [
    { name: 'alt', type: 'text', required: true, localized: true, admin: { description: 'Describe what the image shows in this language. Do not use a filename or “image”.' } },
    { name: 'rightsConfirmed', type: 'checkbox', defaultValue: false, label: 'I verified the right to publish this image', admin: { description: 'Public pages hide unverified images. Confirm ownership, a valid licence, or permission before enabling.' } },
    { name: 'rightsSource', type: 'text', admin: { description: 'Internal record: photographer, licence, permission, or source URL. Check attribution requirements.' } },
  ],
}

const Posts: CollectionConfig = {
  slug: 'posts',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status', 'updatedAt'], description: 'French is the source language. With a translation provider configured on the server, saving a published French post fills missing English fields without overwriting edits.' },
  access: { read: publishedOrEditor, create: canPublish, update: canPublish, delete: adminOnly },
  versions: { drafts: true },
  hooks: { afterChange: [autoTranslate('posts', ['title', 'excerpt', 'body', 'seoTitle', 'seoDescription'])] },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { description: 'Shared URL slug across all languages. Spaces are converted to hyphens when creating or changing it.' }, hooks: { beforeValidate: [({ value, operation, originalDoc }) => {
      if (typeof value !== 'string' || (operation === 'update' && value === originalDoc?.slug)) return value
      return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    }] } },
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'excerpt', type: 'textarea', localized: true },
    { name: 'body', type: 'richText', localized: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'category', type: 'text', localized: true },
    { name: 'seoTitle', type: 'text', localized: true, admin: { position: 'sidebar' } },
    { name: 'seoDescription', type: 'textarea', localized: true, admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
  ],
}

const SitePages: CollectionConfig = {
  slug: 'site-pages',
  labels: { singular: 'Site page', plural: 'Site pages' },
  admin: { useAsTitle: 'key', description: 'Use the Website editors for Homepage, About, Pricing, and Métiers. Their previous hero values are preserved during setup. Site pages still controls the homepage search title/description and the heroes of the other pages.' },
  access: { read: () => true, create: adminOnly, update: adminOnly, delete: adminOnly },
  hooks: { afterChange: [autoTranslate('site-pages', ['eyebrow', 'title', 'description'])] },
  fields: [
    { name: 'key', type: 'select', required: true, unique: true, options: [
      { label: 'Home / Accueil', value: 'home' },
      { label: 'Métiers / Sectors', value: 'services' },
      { label: 'About / À propos', value: 'about' },
      { label: 'Pricing / Tarifs', value: 'pricing' },
      { label: 'Team / Équipe', value: 'team' },
      { label: 'Contact', value: 'contact' },
      { label: 'Blog', value: 'blog' },
    ] },
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'title', type: 'text', localized: true },
    { name: 'description', type: 'textarea', localized: true },
  ],
}

const LegalDocuments: CollectionConfig = {
  slug: 'legal-documents',
  labels: { singular: 'Legal document', plural: 'Legal documents' },
  admin: {
    useAsTitle: 'key',
    defaultColumns: ['key', '_status', 'updatedAt'],
    description: 'Privacy, website terms, legal notice, cookies and withdrawal/refunds. Edit FR and EN separately. Saving a draft does not change the live page; publishing a complete language does. Legal review and verified company details are still required before launch.',
  },
  access: {
    read: ({ req }) => adminOnly({ req }) ? true : { _status: { equals: 'published' } },
    create: adminOnly, update: adminOnly, delete: adminOnly,
  },
  versions: { drafts: true },
  fields: [
    { name: 'key', type: 'select', required: true, unique: true, options: [
      { label: 'Privacy policy / Politique de confidentialité', value: 'privacy' },
      { label: 'Website terms / Conditions d’utilisation', value: 'terms' },
      { label: 'Legal notice / Mentions légales', value: 'notice' },
      { label: 'Cookie policy / Politique cookies', value: 'cookies' },
      { label: 'Withdrawal & refunds / Rétractation et remboursements', value: 'refunds' },
    ] },
    { name: 'title', type: 'text', localized: true, required: true },
    { name: 'introduction', type: 'textarea', localized: true, required: true },
    { name: 'body', type: 'richText', localized: true, required: true, admin: { description: 'Write and review this language separately. Confirm legal facts, consumer terms, provider details and data-retention periods before publishing.' } },
  ],
}

const Team: CollectionConfig = {
  slug: 'team',
  admin: { useAsTitle: 'name' },
  access: { read: () => true, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', localized: true, required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'linkedin', type: 'text' },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { useAsTitle: 'name' },
  access: { read: () => true, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'company', type: 'text' },
    { name: 'quote', type: 'textarea', localized: true, required: true },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: { useAsTitle: 'question' },
  access: { read: () => true, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'question', type: 'text', localized: true, required: true },
    { name: 'answer', type: 'textarea', localized: true, required: true },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}

const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: { useAsTitle: 'email', defaultColumns: ['name', 'email', 'company', 'createdAt'] },
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', admin: { readOnly: true, description: 'Legacy field: no longer collected by the public form.' } },
    { name: 'message', type: 'textarea', required: true },
    { name: 'language', type: 'text' },
  ],
}

const SpecialtyPages: CollectionConfig = {
  slug: 'specialty-pages',
  labels: { singular: 'Specialty page', plural: 'Specialty pages' },
  admin: { useAsTitle: 'specialty', defaultColumns: ['specialty', 'status', 'updatedAt'], description: 'Generated once for each normalized specialty and reused on future visits. Content is editable per language.' },
  access: { read: ({ req }) => req.user ? true : { status: { equals: 'ready' } }, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'specialty', type: 'text', required: true },
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'status', type: 'select', required: true, defaultValue: 'generating', options: ['generating', 'ready'], admin: { readOnly: true } },
    { name: 'content', type: 'json', localized: true, admin: { description: 'Structured landing-page copy for the selected language. Edit with care: keep specialtyLabel, headline, intro, challenge, approach, outcome and three useCases.' } },
  ],
}

export default buildConfig({
  onInit: async (payload) => {
    try {
      await seedLegalDocuments(payload)
    } catch (error) {
      // A fresh DB without the schema still needs db:init / a migration.
      // Do not block unrelated public pages or overwrite any content.
      payload.logger.warn({ err: error, msg: 'Could not seed default legal drafts; verify the database schema and retry.' })
    }
    try {
      await seedEditorialPosts(payload)
    } catch (error) {
      payload.logger.warn({ err: error, msg: 'Could not seed the default blog articles; verify the database schema and retry.' })
    }
  },
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname, 'src') }, meta: { titleSuffix: ' | Ask Innovation' } },
  collections: [Users, APIClients, Media, Posts, SitePages, LegalDocuments, Team, Testimonials, Faqs, Inquiries, SpecialtyPages],
  globals: [Homepage, ...ContentPages],
  localization: { locales: locales.map((code) => ({ label: code.toUpperCase(), code })), defaultLocale: 'fr', fallback: false },
  editor: lexicalEditor(),
  // Run the one-time db:init command on a new database. Automatic push in every
  // Next dev worker can race and fail when two requests arrive at startup.
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./ask-innovation.db' }, push: process.env.PAYLOAD_DB_PUSH === 'true' }),
  secret: process.env.PAYLOAD_SECRET || 'development-only-secret-change-before-deploying',
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
