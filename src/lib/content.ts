import type { Locale } from './i18n'

export type PageKey = 'home' | 'services' | 'about' | 'pricing' | 'team' | 'contact' | 'blog'
type Copy = { eyebrow: string; title: string; description: string }
type SiteCopy = Record<PageKey, Copy>

export const content: Record<Locale, SiteCopy> = {
  fr: {
    home: { eyebrow: 'Pour répondre à vos clients, sans perdre le fil', title: 'Vos appels et messages, avec la réactivité de l’IA et l’expertise de vos équipes.', description: 'ASK Innovation aide vos équipes à répondre aux questions courantes par téléphone et sur les canaux de messagerie activés. L’assistant s’appuie sur vos informations et passe le relais à une personne lorsque c’est nécessaire.' },
    services: { eyebrow: 'Exemples par métier', title: 'Des cas d’usage dans votre secteur.', description: 'Parcourez des exemples de questions par téléphone et par message. Chaque déploiement dépend de vos informations, de vos canaux et de votre équipe.' },
    about: { eyebrow: 'Qui nous sommes', title: 'La technologie est meilleure quand elle rapproche.', description: 'Nous créons une IA qui s’appuie sur ce que votre entreprise sait déjà, pour rendre chaque interaction plus utile et plus humaine.' },
    pricing: { eyebrow: 'Tarifs des assistants IA', title: 'Choisissez une offre pour vos échanges clients.', description: 'Comparez les volumes de conversations, les canaux inclus et les options. Aucun paiement sur ce site : le montant TTC et les conditions applicables sont confirmés avant tout engagement.' },
    team: { eyebrow: 'Les personnes derrière Ask', title: 'Des idées audacieuses. Des gens passionnés.', description: 'Une équipe qui réunit produit, technologie et relation client autour d’une conviction : l’IA doit servir les personnes.' },
    contact: { eyebrow: 'Faisons connaissance', title: 'La prochaine conversation commence ici.', description: 'Une question, une idée, un défi à relever ? Racontez-nous ce que vous imaginez et construisons la suite ensemble.' },
    blog: { eyebrow: 'Le blog Ask Innovation', title: 'Des idées pour mieux répondre à vos clients.', description: 'Des articles pratiques sur l’IA, la voix, la messagerie et la place des équipes dans la relation client.' },
  },
  en: {
    home: { eyebrow: 'Customer support without losing the conversation', title: 'Your calls and messages, combining AI responsiveness with your team’s expertise.', description: 'ASK Innovation helps your team answer common questions by phone and on enabled messaging channels. The assistant uses your information and hands off to a person when needed.' },
    services: { eyebrow: 'Examples by sector', title: 'Customer support use cases by sector.', description: 'Browse examples of questions by phone and message. Each deployment depends on your information, channels and team.' },
    about: { eyebrow: 'Who we are', title: 'Technology works best when it brings us closer.', description: 'We build AI around the knowledge your business already has, making every interaction more helpful and more human.' },
    pricing: { eyebrow: 'AI assistant pricing', title: 'Choose a plan for customer conversations.', description: 'Compare conversation volumes, included channels and options. There is no checkout on this site: the total including tax and applicable terms are confirmed before you commit.' },
    team: { eyebrow: 'The people behind Ask', title: 'Bold ideas. Passionate people.', description: 'A team bringing product, technology and customer experience together around one belief: AI should serve people.' },
    contact: { eyebrow: 'Let’s get to know each other', title: 'The next conversation starts here.', description: 'A question, an idea, a challenge? Tell us what you have in mind and let’s build what’s next together.' },
    blog: { eyebrow: 'The Ask Innovation blog', title: 'Ideas for better customer conversations.', description: 'Practical articles on AI, voice, messaging and the role of people in customer support.' },
  },
}
