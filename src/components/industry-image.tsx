import Image from 'next/image'
import type { Industry } from '@/lib/industries'
import type { Locale } from '@/lib/i18n'

// Describe what is depicted, not a claim that these are real customers or staff.
const descriptions: Record<string, { fr: string; en: string }> = {
  healthcare: { fr: 'Une personne téléphone à l’accueil d’un établissement de santé, où une réceptionniste répond.', en: 'A person calls a healthcare reception desk, where a receptionist answers.' },
  fintech: { fr: 'Une personne appelle un service d’assurance et un conseiller oriente sa demande.', en: 'A person calls an insurance service and an advisor guides the inquiry.' },
  ecommerce: { fr: 'Un acheteur échange avec une commerçante au sujet d’un colis.', en: 'A shopper messages a shop owner about a parcel.' },
  marketplaces: { fr: 'Un acheteur échange avec un vendeur préparant un colis.', en: 'A buyer contacts a seller preparing a parcel.' },
  'b2b-saas': { fr: 'Une personne contacte une équipe de support logiciel au bureau.', en: 'A person contacts a software support team at the office.' },
  'public-sector': { fr: 'Un usager appelle un accueil de service public.', en: 'A resident calls a public service reception desk.' },
  education: { fr: 'Une personne échange avec l’accueil d’un établissement scolaire.', en: 'A person contacts the front desk of an educational institution.' },
  'beauty-wellness': { fr: 'Une cliente échange avec l’accueil d’un salon de bien-être.', en: 'A customer contacts a wellness studio reception desk.' },
  'local-businesses': { fr: 'Une cliente contacte un commerce de quartier, où la gérante lui répond.', en: 'A customer contacts a neighborhood shop and its owner answers.' },
  automotive: { fr: 'Un automobiliste appelle le service d’accueil d’un atelier automobile.', en: 'A driver calls an automotive service desk.' },
  pharmacies: { fr: 'Une personne appelle une pharmacie et l’équipe d’accueil répond.', en: 'A person calls a pharmacy and a front-desk worker answers.' },
  manufacturing: { fr: 'Un client contacte l’équipe d’assistance d’un site industriel.', en: 'A customer contacts a manufacturing support team.' },
  retail: { fr: 'Une personne contacte une vendeuse dans un magasin.', en: 'A shopper contacts a retail associate in a store.' },
  'travel-hospitality': { fr: 'Une voyageuse échange avec l’accueil d’un hôtel avant son séjour.', en: 'A traveler contacts a hotel reception desk before a stay.' },
  camping: { fr: 'Un vacancier contacte l’accueil d’un camping, près des arbres et des emplacements.', en: 'A guest contacts a campsite reception desk beside trees and camping pitches.' },
  'food-restaurants': { fr: 'Une personne contacte l’accueil d’un restaurant.', en: 'A customer contacts a restaurant host.' },
  'real-estate': { fr: 'Un futur locataire pose une question à une agente immobilière.', en: 'A prospective renter asks a real estate agent a question.' },
  'logistics-delivery': { fr: 'Une personne appelle au sujet d’un colis et un coordinateur répond.', en: 'A person calls about a parcel and a delivery coordinator answers.' },
  telecom: { fr: 'Une personne contacte le service d’assistance d’un fournisseur d’accès.', en: 'A person contacts an internet provider’s support team.' },
  nonprofits: { fr: 'Une personne échange avec la coordinatrice d’une association.', en: 'A person contacts a non-profit coordinator.' },
}

export function IndustryImage({ industry, locale, compact = false }: { industry: Industry; locale: Locale; compact?: boolean }) {
  return <Image
    className="industry-artwork"
    src={industryImageSrc(industry.slug)}
    width={1024}
    height={768}
    alt={industryImageAlt(industry, locale, compact)}
    sizes={compact ? '(max-width: 640px) 90vw, (max-width: 1050px) 45vw, 30vw' : '(max-width: 640px) 90vw, 50vw'}
    loading="lazy"
  />
}

// Version the replaced public-sector asset so Next's optimized image cache
// cannot continue serving the previous illustration for its cache lifetime.
export const industryImageSrc = (slug: string) => `/industries/${slug === 'public-sector' ? 'public-sector-v2' : slug}.jpg`
export const industryImageAlt = (industry: Industry, locale: Locale, compact = false) => compact ? '' : descriptions[industry.slug][locale]
