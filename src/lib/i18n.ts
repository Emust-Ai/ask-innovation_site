export const languages = {
  fr: { label: 'Français', short: 'FR', direction: 'ltr', htmlLang: 'fr' },
  en: { label: 'English', short: 'EN', direction: 'ltr', htmlLang: 'en' },
  // Add a language here and in Payload's localization config to enable it everywhere.
  // ar: { label: 'العربية', short: 'AR', direction: 'rtl', htmlLang: 'ar' },
} as const

export type Locale = keyof typeof languages
export const locales = Object.keys(languages) as Locale[]
export const defaultLocale: Locale = 'fr'
export const isLocale = (value: string): value is Locale => value in languages
export const localizedPath = (locale: Locale, path = '') => `/${locale}${path ? `/${path.replace(/^\//, '')}` : ''}`
export const languageAlternates = (path = '') => Object.fromEntries(locales.map((locale) => [locale, localizedPath(locale, path)]))
export const industryPath = (locale: Locale, slug = '') => localizedPath(locale, `${locale === 'fr' ? 'metiers' : 'sectors'}${slug ? `/${slug}` : ''}`)
export const featuresPath = (locale: Locale) => localizedPath(locale, locale === 'fr' ? 'fonctionnalites' : 'features')

export const ui = {
  fr: {
    nav: { services: 'Métier', features: 'Fonctionnalités', about: 'À propos', pricing: 'Tarifs', team: 'Équipe', blog: 'Blog', contact: 'Contact' },
    demo: 'Réserver une démo', explore: 'Explorer les métiers', discover: 'Découvrir', read: 'Lire l’article', allArticles: 'Voir tous les articles',
    back: 'Retour au blog', contactUs: 'Parlons de votre projet', available: 'L’IA au service de la relation client',
    footer: 'Des conversations qui font avancer les choses.', footerSub: 'Des échanges pensés pour vos clients et vos équipes.',
    solutions: 'Métiers', company: 'Entreprise', legal: 'Informations', privacy: 'Confidentialité', terms: 'Conditions d’utilisation', cookies: 'Politique cookies', refunds: 'Rétractation & remboursements', notice: 'Mentions légales',
    rights: 'Tous droits réservés.', emptyBlog: 'De nouvelles idées arrivent bientôt.', language: 'Langue', menu: 'Ouvrir le menu',
    form: { name: 'Votre nom', email: 'Votre e-mail', company: 'Votre entreprise', message: 'Parlez-nous de votre projet', send: 'Envoyer le message', note: 'Ou écrivez-nous directement à', required: 'Tous les champs sont requis.', success: 'Votre message est prêt dans votre messagerie. À très vite !' },
  },
  en: {
    nav: { services: 'Sector', features: 'Features', about: 'About', pricing: 'Pricing', team: 'Team', blog: 'Blog', contact: 'Contact' },
    demo: 'Book a demo', explore: 'Explore sectors', discover: 'Explore', read: 'Read article', allArticles: 'All articles',
    back: 'Back to blog', contactUs: 'Let’s talk about your project', available: 'AI for better customer connections',
    footer: 'Conversations that move things forward.', footerSub: 'Conversations designed around people and teams.',
    solutions: 'Sectors', company: 'Company', legal: 'Information', privacy: 'Privacy', terms: 'Terms of use', cookies: 'Cookie policy', refunds: 'Withdrawal & refunds', notice: 'Legal notice',
    rights: 'All rights reserved.', emptyBlog: 'New ideas are coming soon.', language: 'Language', menu: 'Open menu',
    form: { name: 'Your name', email: 'Your email', company: 'Your company', message: 'Tell us about your project', send: 'Send message', note: 'Or email us directly at', required: 'All fields are required.', success: 'Your message is ready in your email app. Talk soon!' },
  },
} as const

export const demoUrl = 'https://outlook.office.com/bookwithme/user/96e8b95ee23149b39a34fee3471af197@ask-innovation.com/meetingtype/hNdwOB-oXkCJPztiTskekA2?anonymous&ismsaljsauthenabled&ep=mlink'
export const aiDemoPhone = { display: '+33 1 59 13 44 00', href: 'tel:+33159134400' } as const
