import type { Locale } from './i18n'

export type Plan = {
  id: string
  name: string
  description: string
  price: string
  features: string[]
  featured?: boolean
  custom?: boolean
}

export const plans: Record<Locale, Plan[]> = {
  fr: [
    {
      id: 'essai-gratuit', name: 'Essai gratuit', price: '0 €',
      description: 'Découverte sans engagement, un utilisateur minimum.',
      features: [
        'Jusqu’à 100 conversations chat',
        '0,25 € / conversation au-delà',
        'Durée illimitée',
        'Configuration initiale incluse',
        'Dashboard inclus',
        'Formation personnalisée de 30 min',
      ],
    },
    {
      id: 'essentials', name: 'Essentials', price: '79 €',
      description: 'Petites équipes et TPE, engagement annuel, trois utilisateurs minimum.',
      features: [
        'Jusqu’à 300 conversations chat',
        '0,18 € / conversation au-delà',
        'Durée illimitée',
        'Configuration initiale incluse',
        'Dashboard inclus',
        '1 application de messagerie / chat ou réseau social',
        'Engagement annuel',
        '3 utilisateurs minimum',
        'Formation : 120 € / heure',
      ],
    },
    {
      id: 'premium', name: 'Premium', price: '149 €', featured: true,
      description: 'Pour les équipes en croissance, jusqu’à 3 000 conversations et des fonctionnalités avancées.',
      features: [
        'Jusqu’à 3 000 conversations chat incluses',
        '0,18 € / conversation au-delà',
        'Durée illimitée',
        'Dashboard inclus',
        'Configuration initiale incluse',
        'Formation : 120 € / heure',
        '1 application de messagerie / chat ou réseau social',
        'Engagement annuel',
        '3 utilisateurs minimum',
        'Numéro additionnel : 5 € / mois',
      ],
    },
    {
      id: 'entreprise', name: 'Entreprise', price: 'Sur devis', custom: true,
      description: 'Solution sur mesure pour les grandes organisations, avec un déploiement personnalisé.',
      features: ['Offre spécifique', 'Devis sur mesure', 'Selon votre cahier des charges'],
    },
  ],
  en: [
    {
      id: 'essai-gratuit', name: 'Free trial', price: '€0',
      description: 'Explore with no commitment; minimum one user.',
      features: [
        'Up to 100 chat conversations',
        '€0.25 per additional conversation',
        'No fixed end date',
        'Initial setup included',
        'Dashboard included',
        '30-minute personalized training',
      ],
    },
    {
      id: 'essentials', name: 'Essentials', price: '€79',
      description: 'For small teams, annual commitment, minimum three users.',
      features: [
        'Up to 300 chat conversations',
        '€0.18 per additional conversation',
        'No fixed end date',
        'Initial setup included',
        'Dashboard included',
        '1 messaging/chat or social media app',
        'Annual commitment',
        'Minimum 3 users',
        'Training: €120 per hour',
      ],
    },
    {
      id: 'premium', name: 'Premium', price: '€149', featured: true,
      description: 'For growing teams, up to 3,000 conversations and advanced features.',
      features: [
        'Up to 3,000 chat conversations included',
        '€0.18 per additional conversation',
        'No fixed end date',
        'Dashboard included',
        'Initial setup included',
        'Training: €120 per hour',
        '1 messaging/chat or social media app',
        'Annual commitment',
        'Minimum 3 users',
        'Additional number: €5 per month',
      ],
    },
    {
      id: 'entreprise', name: 'Enterprise', price: 'Custom quote', custom: true,
      description: 'A tailored solution for larger organizations with a personalized rollout.',
      features: ['Specific offer', 'Tailored quote', 'Built around your requirements'],
    },
  ],
}
