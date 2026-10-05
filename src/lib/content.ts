import type { Locale } from './i18n'

export type PageKey = 'home' | 'services' | 'about' | 'pricing' | 'team' | 'contact' | 'blog'
type Copy = { eyebrow: string; title: string; description: string }
type SiteCopy = Record<PageKey, Copy>

export const content: Record<Locale, SiteCopy> = {
  fr: {
    home: { eyebrow: 'L’intelligence au cœur de chaque échange', title: 'Une meilleure conversation change tout.', description: 'Aidez vos clients à trouver des réponses utiles. À la voix comme à l’écrit, notre IA peut s’appuyer sur votre expertise pour enrichir leurs échanges avec vos équipes.' },
    services: { eyebrow: 'Les métiers / Ask Innovation', title: 'Votre métier, vos conversations.', description: 'Chaque secteur a ses questions, ses rythmes et ses moments décisifs. Explorez des pistes pensées pour votre réalité, de la voix à la messagerie.' },
    about: { eyebrow: 'Qui nous sommes', title: 'La technologie est meilleure quand elle rapproche.', description: 'Nous créons une IA qui s’appuie sur ce que votre entreprise sait déjà, pour rendre chaque interaction plus utile et plus humaine.' },
    pricing: { eyebrow: 'Des solutions qui évoluent avec vous', title: 'Une offre à la mesure de vos ambitions.', description: 'Chaque organisation est différente. Construisons ensemble une solution adaptée à vos canaux, vos volumes et vos objectifs.' },
    team: { eyebrow: 'Les personnes derrière Ask', title: 'Des idées audacieuses. Des gens passionnés.', description: 'Une équipe qui réunit produit, technologie et relation client autour d’une conviction : l’IA doit servir les personnes.' },
    contact: { eyebrow: 'Faisons connaissance', title: 'La prochaine conversation commence ici.', description: 'Une question, une idée, un défi à relever ? Racontez-nous ce que vous imaginez et construisons la suite ensemble.' },
    blog: { eyebrow: 'Le journal Ask', title: 'Idées, perspectives & conversations.', description: 'Nos réflexions sur l’IA, la relation client, l’innovation et les nouvelles façons de travailler.' },
  },
  en: {
    home: { eyebrow: 'Intelligence behind every interaction', title: 'A better conversation changes everything.', description: 'Help customers find useful answers. Across voice and messaging, our AI can draw on your expertise to support better conversations with your team.' },
    services: { eyebrow: 'Sectors / Ask Innovation', title: 'Your sector. Your conversations.', description: 'Every industry has different questions, rhythms and important moments. Explore ideas shaped around your world, from voice to messaging.' },
    about: { eyebrow: 'Who we are', title: 'Technology works best when it brings us closer.', description: 'We build AI around the knowledge your business already has, making every interaction more helpful and more human.' },
    pricing: { eyebrow: 'Solutions that grow with you', title: 'An offer built around your ambitions.', description: 'Every organization is different. Let’s shape a solution around your channels, your volumes and your goals.' },
    team: { eyebrow: 'The people behind Ask', title: 'Bold ideas. Passionate people.', description: 'A team bringing product, technology and customer experience together around one belief: AI should serve people.' },
    contact: { eyebrow: 'Let’s get to know each other', title: 'The next conversation starts here.', description: 'A question, an idea, a challenge? Tell us what you have in mind and let’s build what’s next together.' },
    blog: { eyebrow: 'The Ask journal', title: 'Ideas, perspectives & conversations.', description: 'Our thinking on AI, customer experience, innovation and new ways of working.' },
  },
}
