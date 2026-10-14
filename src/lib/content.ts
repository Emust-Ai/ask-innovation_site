import type { Locale } from './i18n'

export type PageKey = 'home' | 'services' | 'about' | 'pricing' | 'team' | 'contact' | 'blog'
type Copy = { eyebrow: string; title: string; description: string }
type SiteCopy = Record<PageKey, Copy>

export const content: Record<Locale, SiteCopy> = {
  fr: {
    home: { eyebrow: 'L’IA pour votre accueil client', title: 'Un assistant conversationnel pour vos appels et messages. Vos équipes gardent la main.', description: 'ASK Innovation utilise l’IA et vos informations métier pour répondre aux questions courantes, sur les canaux activés. Une demande particulière ? Votre équipe reprend l’échange avec le contexte disponible.' },
    services: { eyebrow: 'Exemples par métier', title: 'Votre métier. Ses questions du quotidien.', description: 'Accueil, informations pratiques, orientation : découvrez les demandes qui reviennent dans votre secteur et les situations à réserver à un professionnel.' },
    about: { eyebrow: 'Qui nous sommes', title: 'Une technologie utile commence sur le terrain.', description: 'Nous partons des questions de vos clients et des méthodes de votre équipe pour définir la place de l’IA dans votre activité.' },
    pricing: { eyebrow: 'Tarifs des assistants IA', title: 'Choisissez une offre pour vos échanges clients.', description: 'Comparez les volumes de conversations, les canaux inclus et les options. Aucun paiement sur ce site : le montant TTC et les conditions applicables sont confirmés avant tout engagement.' },
    team: { eyebrow: 'Les personnes derrière ASK', title: 'Produit, technologie et relation client.', description: 'Découvrez les personnes qui portent les choix techniques, opérationnels et commerciaux d’ASK Innovation.' },
    contact: { eyebrow: 'Parlons de votre projet', title: 'Que souhaitez-vous mettre en place ?', description: 'Un canal à ouvrir, des questions récurrentes ou une offre à préciser : envoyez-nous votre demande pour préparer un échange concret.' },
    blog: { eyebrow: 'Le blog ASK Innovation', title: 'Des repères pour vos projets IA.', description: 'Guides pratiques, points de vigilance et actualités d’ASK Innovation pour éclairer vos choix.' },
  },
  en: {
    home: { eyebrow: 'AI for your customer front desk', title: 'A conversational assistant for customer calls and messages. Your team stays in control.', description: 'ASK Innovation uses AI and your business information to answer common questions on enabled channels. A request needs a closer look? Your team takes over with the available context.' },
    services: { eyebrow: 'Examples by sector', title: 'Your industry. Its everyday questions.', description: 'Explore recurring requests about access, practical information, and next steps—and the situations that belong with a professional.' },
    about: { eyebrow: 'Who we are', title: 'Useful technology starts with real needs.', description: 'We start with your customers’ questions and your team’s working practices to define where AI fits in your business.' },
    pricing: { eyebrow: 'AI assistant pricing', title: 'Choose a plan for customer conversations.', description: 'Compare conversation volumes, included channels and options. There is no checkout on this site: the total including tax and applicable terms are confirmed before you commit.' },
    team: { eyebrow: 'The people behind ASK', title: 'Product, technology, and customer experience.', description: 'Meet the people responsible for ASK Innovation’s technical, operational, and commercial direction.' },
    contact: { eyebrow: 'Tell us about your project', title: 'What would you like to set up?', description: 'A new channel, recurring questions, or a plan to clarify: send us your request so we can prepare a focused discussion.' },
    blog: { eyebrow: 'The ASK Innovation blog', title: 'Practical guidance for your AI projects.', description: 'Explore implementation guides, important considerations, and ASK Innovation news to inform your next step.' },
  },
}
