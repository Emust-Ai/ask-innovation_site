import type { Locale } from './i18n'

export type PageKey = 'home' | 'services' | 'ask-mee' | 'ask-24' | 'ev-24' | 'about' | 'pricing' | 'team' | 'contact' | 'blog'
type Copy = { eyebrow: string; title: string; description: string }
type SiteCopy = Record<PageKey, Copy>

export const content: Record<Locale, SiteCopy> = {
  fr: {
    home: { eyebrow: 'L’intelligence au cœur de chaque échange', title: 'Une meilleure conversation change tout.', description: 'Aidez vos clients à trouver des réponses utiles. À la voix comme à l’écrit, notre IA peut s’appuyer sur votre expertise pour enrichir leurs échanges avec vos équipes.' },
    services: { eyebrow: 'Notre écosystème', title: 'Une intelligence. Plusieurs façons d’échanger.', description: 'Du premier message au relais humain, des solutions conçues pour accompagner les échanges sur les canaux connectés.' },
    'ask-mee': { eyebrow: '01 / Intelligence conversationnelle', title: 'Votre expertise, à portée de message.', description: 'Ask Mee utilise les informations que vous lui fournissez pour accompagner vos clients sur les canaux qu’ils utilisent déjà.' },
    'ask-24': { eyebrow: '02 / Support augmenté', title: 'Un support plus accessible, à votre façon.', description: 'Ask 24 associe intelligence artificielle et expertise humaine pour accompagner les demandes de vos clients selon la configuration retenue.' },
    'ev-24': { eyebrow: '03 / Mobilité électrique', title: 'Chaque recharge mérite une réponse.', description: 'EV 24 est conçu pour accompagner les conducteurs et les opérateurs de recharge avec une assistance spécialisée, selon les services et horaires configurés.' },
    about: { eyebrow: 'Qui nous sommes', title: 'La technologie est meilleure quand elle rapproche.', description: 'Nous créons une IA qui s’appuie sur ce que votre entreprise sait déjà, pour rendre chaque interaction plus utile et plus humaine.' },
    pricing: { eyebrow: 'Des solutions qui évoluent avec vous', title: 'Une offre à la mesure de vos ambitions.', description: 'Chaque organisation est différente. Construisons ensemble une solution adaptée à vos canaux, vos volumes et vos objectifs.' },
    team: { eyebrow: 'Les personnes derrière Ask', title: 'Des idées audacieuses. Des gens passionnés.', description: 'Une équipe qui réunit produit, technologie et relation client autour d’une conviction : l’IA doit servir les personnes.' },
    contact: { eyebrow: 'Faisons connaissance', title: 'La prochaine conversation commence ici.', description: 'Une question, une idée, un défi à relever ? Racontez-nous ce que vous imaginez et construisons la suite ensemble.' },
    blog: { eyebrow: 'Le journal Ask', title: 'Idées, perspectives & conversations.', description: 'Nos réflexions sur l’IA, la relation client, l’innovation et les nouvelles façons de travailler.' },
  },
  en: {
    home: { eyebrow: 'Intelligence behind every interaction', title: 'A better conversation changes everything.', description: 'Help customers find useful answers. Across voice and messaging, our AI can draw on your expertise to support better conversations with your team.' },
    services: { eyebrow: 'Our ecosystem', title: 'One intelligence. More ways to connect.', description: 'From the first message to human handoff, solutions designed to support conversations on connected channels.' },
    'ask-mee': { eyebrow: '01 / Conversational intelligence', title: 'Your expertise, one message away.', description: 'Ask Mee uses the information you provide to assist customers on the channels they already use.' },
    'ask-24': { eyebrow: '02 / Augmented support', title: 'Support that works around your team.', description: 'Ask 24 pairs artificial intelligence with human expertise to support customer requests according to your configuration.' },
    'ev-24': { eyebrow: '03 / Electric mobility', title: 'Every charge deserves an answer.', description: 'EV 24 is designed to support drivers and charging operators with specialist assistance, depending on the services and hours configured.' },
    about: { eyebrow: 'Who we are', title: 'Technology works best when it brings us closer.', description: 'We build AI around the knowledge your business already has, making every interaction more helpful and more human.' },
    pricing: { eyebrow: 'Solutions that grow with you', title: 'An offer built around your ambitions.', description: 'Every organization is different. Let’s shape a solution around your channels, your volumes and your goals.' },
    team: { eyebrow: 'The people behind Ask', title: 'Bold ideas. Passionate people.', description: 'A team bringing product, technology and customer experience together around one belief: AI should serve people.' },
    contact: { eyebrow: 'Let’s get to know each other', title: 'The next conversation starts here.', description: 'A question, an idea, a challenge? Tell us what you have in mind and let’s build what’s next together.' },
    blog: { eyebrow: 'The Ask journal', title: 'Ideas, perspectives & conversations.', description: 'Our thinking on AI, customer experience, innovation and new ways of working.' },
  },
}

export const productCopy = {
  fr: {
    'ask-mee': { label: 'L’assistant IA multicanal', detail: 'Des échanges assistés sur WhatsApp, Instagram, Telegram et votre site web, selon les canaux activés.', bullets: ['Connecté à vos connaissances métier', 'Disponible sur les canaux activés', 'Passage vers vos équipes'], quote: 'Des réponses guidées par votre savoir métier.' },
    'ask-24': { label: 'Le support client réinventé', detail: 'Une assistance conçue pour traiter les demandes courantes et transmettre les cas qui nécessitent une personne.', bullets: ['Horaires selon votre configuration', 'Suivi des échanges', 'IA et équipes, main dans la main'], quote: 'Plus de place pour les conversations qui comptent.' },
    'ev-24': { label: 'L’expertise au service de la recharge', detail: 'Une aide spécialisée pour les incidents de recharge, les questions tarifaires et l’expérience des conducteurs.', bullets: ['Aide au diagnostic à distance', 'Accompagnement des conducteurs', 'Une expérience de recharge plus sereine'], quote: 'Une aide pensée pour la mobilité électrique.' },
  },
  en: {
    'ask-mee': { label: 'The omnichannel AI assistant', detail: 'AI-assisted conversations on WhatsApp, Instagram, Telegram and your website, depending on the channels you enable.', bullets: ['Grounded in your business knowledge', 'Present on enabled channels', 'Handoff to your team'], quote: 'Answers informed by your business knowledge.' },
    'ask-24': { label: 'Customer support, reimagined', detail: 'Support designed to handle common requests and pass along situations that need a person.', bullets: ['Hours depend on your setup', 'Conversation history', 'AI and people working together'], quote: 'More room for the conversations that matter.' },
    'ev-24': { label: 'Expertise for charging journeys', detail: 'Specialist help with charging issues, pricing questions and the driver experience.', bullets: ['Remote troubleshooting guidance', 'Guidance for drivers', 'A smoother charging experience'], quote: 'Support designed for electric mobility.' },
  },
} as const
