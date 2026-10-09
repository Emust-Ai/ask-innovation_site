import type { Locale } from './i18n'

type Copy = { title: string; description: string }
type Feature = { id: string; fr: Copy; en: Copy }
export type FeatureGroup = { id: string; fr: { label: string } & Copy; en: { label: string } & Copy; features: Feature[] }

// Only describe capabilities already covered by Ask Innovation's own site and
// supplied product information. Do not infer vendor, enterprise or compliance
// features from another product's marketing page.
export const featureGroups: FeatureGroup[] = [
  {
    id: 'channels',
    fr: { label: '01 / LES CANAUX', title: 'Joignable là où vos clients vous parlent.', description: 'La voix et les messages, selon les canaux activés pour votre organisation.' },
    en: { label: '01 / CHANNELS', title: 'Be reachable where customers contact you.', description: 'Voice and messaging on the channels enabled for your organization.' },
    features: [
      { id: 'voice', fr: { title: 'Assistant vocal', description: 'Un assistant IA peut accueillir les appels entrants et répondre aux questions courantes à partir de vos informations.' }, en: { title: 'Voice assistant', description: 'An AI assistant can answer incoming calls and handle common questions using your information.' } },
      { id: 'sms', fr: { title: 'SMS', description: 'Ajoutez les messages texte aux points de contact proposés à vos clients, selon votre configuration.' }, en: { title: 'SMS', description: 'Make text messages another way for customers to get in touch, depending on your setup.' } },
      { id: 'widget', fr: { title: 'Widget web', description: 'Offrez un point d’entrée par message directement sur votre site, selon l’option mise en place.' }, en: { title: 'Web widget', description: 'Offer a messaging entry point on your website when the widget is enabled.' } },
      { id: 'whatsapp', fr: { title: 'WhatsApp', description: 'Retrouvez les demandes reçues sur WhatsApp dans votre espace de travail lorsque ce canal est activé.' }, en: { title: 'WhatsApp', description: 'Find WhatsApp enquiries in your workspace when this channel is enabled.' } },
      { id: 'instagram', fr: { title: 'Instagram', description: 'Accompagnez les messages reçus sur Instagram selon la configuration retenue pour votre organisation.' }, en: { title: 'Instagram', description: 'Support messages received on Instagram according to your organization’s setup.' } },
      { id: 'telegram', fr: { title: 'Telegram', description: 'Répondez aux questions envoyées sur Telegram lorsque ce canal est activé.' }, en: { title: 'Telegram', description: 'Answer questions sent through Telegram when this channel is enabled.' } },
    ],
  },
  {
    id: 'assistance',
    fr: { label: '02 / IA ET ÉQUIPES', title: 'Une première réponse, avec l’humain pour la suite.', description: 'L’assistant utilise vos contenus ; vos équipes reprennent les situations qui le demandent.' },
    en: { label: '02 / AI AND PEOPLE', title: 'An initial answer, with people for what comes next.', description: 'The assistant uses your content; your team takes over when a request needs them.' },
    features: [
      { id: 'knowledge', fr: { title: 'Réponses fondées sur vos informations', description: 'L’assistant s’appuie sur les contenus et réponses que vous fournissez pour orienter les demandes courantes.' }, en: { title: 'Answers grounded in your information', description: 'The assistant uses the content and answers you provide to guide common enquiries.' } },
      { id: 'handoff', fr: { title: 'Relais vers votre équipe', description: 'Lorsqu’une situation nécessite une personne, votre équipe peut reprendre l’échange avec son contexte.' }, en: { title: 'Human handoff', description: 'When a situation needs a person, your team can take over with the conversation context.' } },
      { id: 'transcripts', fr: { title: 'Suivi des appels', description: 'Selon le déploiement, les appels peuvent être enregistrés et transcrits pour assurer le suivi, avec information des interlocuteurs.' }, en: { title: 'Call follow-up', description: 'Depending on the deployment, calls may be recorded and transcribed for follow-up, with callers informed.' } },
    ],
  },
  {
    id: 'workspace',
    fr: { label: '03 / ESPACE DE TRAVAIL', title: 'Vos messages et votre équipe au même endroit.', description: 'Un espace pour retrouver les échanges écrits et poursuivre les demandes qui nécessitent une intervention.' },
    en: { label: '03 / WORKSPACE', title: 'Messages and your team in one place.', description: 'A workspace to find written conversations and continue requests that need human attention.' },
    features: [
      { id: 'inbox', fr: { title: 'Boîte de réception', description: 'Retrouvez les messages sur les canaux de messagerie activés et conservez le contexte lors du relais à une personne.' }, en: { title: 'Conversation inbox', description: 'Find messages from enabled messaging channels and keep context when a person takes over.' } },
      { id: 'dashboard', fr: { title: 'Tableau de bord', description: 'Les offres Essai gratuit, Essentials et Premium comprennent un tableau de bord pour suivre vos conversations.' }, en: { title: 'Dashboard', description: 'The Free trial, Essentials and Premium plans include a dashboard for following conversations.' } },
      { id: 'setup', fr: { title: 'Configuration initiale', description: 'La mise en place initiale est incluse dans les offres Essai gratuit, Essentials et Premium. Son périmètre est défini avec vous.' }, en: { title: 'Initial setup', description: 'The Free trial, Essentials and Premium plans include initial setup. Its scope is agreed with you.' } },
    ],
  },
]

export const featurePageCopy: Record<Locale, { eyebrow: string } & Copy> = {
  fr: { eyebrow: 'Fonctionnalités / Ask Innovation', title: 'Une IA pour les demandes courantes. Vos équipes pour le reste.', description: 'Découvrez comment la voix, les messages et le relais humain peuvent fonctionner ensemble, à partir de vos informations.' },
  en: { eyebrow: 'Features / Ask Innovation', title: 'AI for common enquiries. Your team for the rest.', description: 'See how voice, messaging and human handoff can work together using your information.' },
}
