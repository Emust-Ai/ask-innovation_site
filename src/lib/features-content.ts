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
    fr: { label: '01 / LES CANAUX', title: 'Présent là où vos clients vous contactent.', description: 'Choisissez les points de contact adaptés à votre activité. Leur disponibilité dépend de votre configuration.' },
    en: { label: '01 / CHANNELS', title: 'Be there wherever your customers reach out.', description: 'Choose the points of contact that fit your business. Availability depends on your setup.' },
    features: [
      { id: 'voice', fr: { title: 'Assistant vocal', description: 'Un assistant IA peut accueillir les appels entrants et répondre aux questions courantes à partir de vos informations.' }, en: { title: 'Voice assistant', description: 'An AI assistant can answer incoming calls and handle common questions using your information.' } },
      { id: 'sms', fr: { title: 'SMS', description: 'Ajoutez les messages texte aux points de contact proposés à vos clients, selon votre configuration.' }, en: { title: 'SMS', description: 'Make text messages another way for customers to get in touch, depending on your setup.' } },
      { id: 'widget', fr: { title: 'Widget web', description: 'Offrez un point d’entrée par message directement sur votre site, selon l’option mise en place.' }, en: { title: 'Web widget', description: 'Offer a messaging entry point on your website when the widget is enabled.' } },
      { id: 'whatsapp', fr: { title: 'WhatsApp', description: 'Gérez les demandes WhatsApp dans votre espace de travail lorsque ce canal est activé.' }, en: { title: 'WhatsApp', description: 'Manage WhatsApp inquiries in your workspace when the channel is enabled.' } },
      { id: 'instagram', fr: { title: 'Instagram', description: 'Poursuivez les échanges reçus sur Instagram, selon la configuration de votre compte.' }, en: { title: 'Instagram', description: 'Continue conversations received on Instagram, depending on your account setup.' } },
      { id: 'telegram', fr: { title: 'Telegram', description: 'Répondez aux questions envoyées sur Telegram lorsque ce canal est activé.' }, en: { title: 'Telegram', description: 'Answer questions sent through Telegram when this channel is enabled.' } },
    ],
  },
  {
    id: 'assistance',
    fr: { label: '02 / IA ET ÉQUIPES', title: 'L’IA accueille la demande. Votre équipe peut prendre le relais.', description: 'Définissez les informations à utiliser et les situations à confier à une personne.' },
    en: { label: '02 / AI AND PEOPLE', title: 'AI handles the first response. Your team can take it from there.', description: 'Define the information the assistant can use and the situations that call for human support.' },
    features: [
      { id: 'knowledge', fr: { title: 'Vos informations comme référence', description: 'Fournissez vos contenus métier et vos réponses de référence pour guider l’assistant sur les questions courantes.' }, en: { title: 'Your information as a reference', description: 'Give the assistant your business content and reference answers to guide its responses to common inquiries.' } },
      { id: 'handoff', fr: { title: 'Relais vers votre équipe', description: 'Lorsqu’un accompagnement humain est nécessaire, votre équipe peut reprendre avec l’historique disponible de la conversation.' }, en: { title: 'Human handoff', description: 'When human support is needed, your team can take over with the available conversation history.' } },
      { id: 'transcripts', fr: { title: 'Suivi des appels', description: 'Selon le déploiement, les appels peuvent être enregistrés et transcrits pour assurer le suivi, avec information des interlocuteurs.' }, en: { title: 'Call follow-up', description: 'Depending on the deployment, calls may be recorded and transcribed for follow-up, with callers informed.' } },
    ],
  },
  {
    id: 'workspace',
    fr: { label: '03 / ESPACE DE TRAVAIL', title: 'Retrouvez le fil de chaque demande.', description: 'Consultez les échanges et suivez les conversations depuis un espace commun.' },
    en: { label: '03 / WORKSPACE', title: 'Keep track of each request.', description: 'Review messages and track conversations in a shared workspace.' },
    features: [
      { id: 'inbox', fr: { title: 'Boîte de réception', description: 'Rassemblez les messages de vos canaux activés pour que votre équipe retrouve le contexte disponible avant de répondre.' }, en: { title: 'Conversation inbox', description: 'Bring messages from enabled channels together so your team can review the available context before replying.' } },
      { id: 'dashboard', fr: { title: 'Tableau de bord', description: 'Suivez vos conversations avec le tableau de bord inclus dans les offres Essai gratuit, Essentials et Premium.' }, en: { title: 'Dashboard', description: 'Track conversations with the dashboard included in the Free Trial, Essentials, and Premium plans.' } },
      { id: 'setup', fr: { title: 'Configuration initiale', description: 'Convenez avec nous du périmètre de mise en place. La configuration initiale est incluse dans ces trois offres.' }, en: { title: 'Initial setup', description: 'Agree on the setup scope with us. Initial configuration is included in these three plans.' } },
    ],
  },
]

export const featurePageCopy: Record<Locale, { eyebrow: string } & Copy> = {
  fr: { eyebrow: 'Fonctionnalités / ASK Innovation', title: 'Les outils pour accueillir, répondre et suivre.', description: 'Découvrez comment la voix, la messagerie et l’accompagnement humain s’articulent autour de vos informations métier.' },
  en: { eyebrow: 'Features / ASK Innovation', title: 'Tools to welcome, answer, and follow up.', description: 'See how voice, messaging, and human support work together, powered by your business information.' },
}
