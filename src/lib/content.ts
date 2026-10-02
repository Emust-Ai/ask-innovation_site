import type { Locale } from './i18n'

export type PageKey = 'home' | 'services' | 'ask-mee' | 'ask-24' | 'ev-24' | 'about' | 'pricing' | 'team' | 'contact' | 'blog'
type Copy = { eyebrow: string; title: string; description: string }
type SiteCopy = Record<PageKey, Copy>

export const content: Record<Locale, SiteCopy> = {
  fr: {
    home: { eyebrow: 'L’intelligence au cœur de chaque échange', title: 'Une meilleure conversation change tout.', description: 'Donnez à chaque client une réponse juste, au bon moment. À la voix comme à l’écrit, notre IA transforme votre expertise en expériences qui comptent.' },
    services: { eyebrow: 'Notre écosystème', title: 'Une intelligence. Toutes vos conversations.', description: 'Du premier message à la résolution, des solutions conçues pour écouter, comprendre et agir sur chaque canal.' },
    'ask-mee': { eyebrow: '01 / Intelligence conversationnelle', title: 'Votre expertise, à portée de message.', description: 'Ask Mee donne vie à vos connaissances avec un assistant IA qui répond avec précision, sur les canaux que vos clients utilisent déjà.' },
    'ask-24': { eyebrow: '02 / Support augmenté', title: 'Un support présent. Même quand vous ne l’êtes pas.', description: 'Ask 24 associe intelligence artificielle et expertise humaine pour accompagner vos clients à chaque étape, de jour comme de nuit.' },
    'ev-24': { eyebrow: '03 / Mobilité électrique', title: 'Chaque recharge mérite une réponse.', description: 'EV 24 accompagne les conducteurs et les opérateurs de recharge avec une assistance spécialisée, rapide et disponible à tout instant.' },
    about: { eyebrow: 'Qui nous sommes', title: 'La technologie est meilleure quand elle rapproche.', description: 'Nous créons une IA qui s’appuie sur ce que votre entreprise sait déjà, pour rendre chaque interaction plus utile et plus humaine.' },
    pricing: { eyebrow: 'Des solutions qui évoluent avec vous', title: 'Une offre à la mesure de vos ambitions.', description: 'Chaque organisation est différente. Construisons ensemble une solution adaptée à vos canaux, vos volumes et vos objectifs.' },
    team: { eyebrow: 'Les personnes derrière Ask', title: 'Des idées audacieuses. Des gens passionnés.', description: 'Une équipe qui réunit produit, technologie et relation client autour d’une conviction : l’IA doit servir les personnes.' },
    contact: { eyebrow: 'Faisons connaissance', title: 'La prochaine conversation commence ici.', description: 'Une question, une idée, un défi à relever ? Racontez-nous ce que vous imaginez et construisons la suite ensemble.' },
    blog: { eyebrow: 'Le journal Ask', title: 'Idées, perspectives & conversations.', description: 'Nos réflexions sur l’IA, la relation client, l’innovation et les nouvelles façons de travailler.' },
  },
  en: {
    home: { eyebrow: 'Intelligence behind every interaction', title: 'A better conversation changes everything.', description: 'Give every customer the right answer at the right moment. Across voice and messaging, our AI turns your expertise into experiences that matter.' },
    services: { eyebrow: 'Our ecosystem', title: 'One intelligence. Every conversation.', description: 'From the first message to the final resolution, solutions built to listen, understand and act across every channel.' },
    'ask-mee': { eyebrow: '01 / Conversational intelligence', title: 'Your expertise, one message away.', description: 'Ask Mee brings your knowledge to life with an AI assistant that responds accurately on the channels your customers already use.' },
    'ask-24': { eyebrow: '02 / Augmented support', title: 'Support that shows up. Even when you can’t.', description: 'Ask 24 pairs artificial intelligence with human expertise to guide your customers at every step, day and night.' },
    'ev-24': { eyebrow: '03 / Electric mobility', title: 'Every charge deserves an answer.', description: 'EV 24 supports drivers and charging operators with fast, specialist assistance whenever they need it.' },
    about: { eyebrow: 'Who we are', title: 'Technology works best when it brings us closer.', description: 'We build AI around the knowledge your business already has, making every interaction more helpful and more human.' },
    pricing: { eyebrow: 'Solutions that grow with you', title: 'An offer built around your ambitions.', description: 'Every organization is different. Let’s shape a solution around your channels, your volumes and your goals.' },
    team: { eyebrow: 'The people behind Ask', title: 'Bold ideas. Passionate people.', description: 'A team bringing product, technology and customer experience together around one belief: AI should serve people.' },
    contact: { eyebrow: 'Let’s get to know each other', title: 'The next conversation starts here.', description: 'A question, an idea, a challenge? Tell us what you have in mind and let’s build what’s next together.' },
    blog: { eyebrow: 'The Ask journal', title: 'Ideas, perspectives & conversations.', description: 'Our thinking on AI, customer experience, innovation and new ways of working.' },
  },
}

export const productCopy = {
  fr: {
    'ask-mee': { label: 'L’assistant IA multicanal', detail: 'Des réponses pertinentes sur WhatsApp, Instagram, Telegram et votre site web. Une seule intelligence, partout où la conversation commence.', bullets: ['Connecté à vos connaissances métier', 'Disponible sur vos canaux préférés', 'Passage fluide vers vos équipes'], quote: 'La bonne réponse, là où vos clients vous parlent.' },
    'ask-24': { label: 'Le support client réinventé', detail: 'Une assistance qui comprend les demandes, guide vers la résolution et sait quand faire intervenir un humain.', bullets: ['Assistance à toute heure', 'Suivi unifié des échanges', 'IA et équipes, main dans la main'], quote: 'Plus de temps pour les conversations qui comptent.' },
    'ev-24': { label: 'L’expertise au service de la recharge', detail: 'Une aide spécialisée pour les incidents de recharge, les questions tarifaires et l’expérience des conducteurs.', bullets: ['Diagnostic à distance', 'Accompagnement des conducteurs', 'Une expérience de recharge plus sereine'], quote: 'La mobilité avance quand l’aide est toujours là.' },
  },
  en: {
    'ask-mee': { label: 'The omnichannel AI assistant', detail: 'Relevant answers on WhatsApp, Instagram, Telegram and your website. One intelligence, wherever the conversation begins.', bullets: ['Grounded in your business knowledge', 'Present on your customers’ channels', 'Seamless handoff to your team'], quote: 'The right answer, wherever your customers reach out.' },
    'ask-24': { label: 'Customer support, reimagined', detail: 'Support that understands requests, guides customers to a resolution and knows when a person should step in.', bullets: ['Assistance around the clock', 'One view of every conversation', 'AI and people working together'], quote: 'More time for the conversations that matter.' },
    'ev-24': { label: 'Expertise for every charging journey', detail: 'Specialist help with charging issues, pricing questions and a better experience for drivers.', bullets: ['Remote troubleshooting', 'Guidance for drivers', 'A smoother charging experience'], quote: 'Mobility moves forward when help is always there.' },
  },
} as const
