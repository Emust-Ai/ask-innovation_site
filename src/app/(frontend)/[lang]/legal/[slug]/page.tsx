import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { isLocale, languageAlternates, localizedPath, type Locale } from '@/lib/i18n'
import { legalDetails as info, legalIncomplete } from '@/lib/legal'

type Slug = 'notice' | 'privacy' | 'terms' | 'cookies' | 'refunds'
type Block = { heading: string; paragraphs?: string[]; items?: string[] }
type Document = { title: string; introduction: string; blocks: Block[] }
type Props = { params: Promise<{ lang: string; slug: string }> }
const slugs: Slug[] = ['notice', 'privacy', 'terms', 'cookies', 'refunds']
const missing = (value: string, locale: Locale) => value || (locale === 'fr' ? 'À compléter avant publication' : 'To be completed before publication')

function documentFor(locale: Locale, slug: Slug): Document {
  const fr = locale === 'fr'
  const controller = missing(info.entityName, locale)
  const email = info.privacyEmail
  if (slug === 'notice') return fr ? {
    title: 'Mentions légales', introduction: 'Identification de l’éditeur du site et de son hébergeur. Les champs manquants doivent être confirmés avant toute mise en ligne définitive.',
    blocks: [
      { heading: 'Éditeur du site', items: [`Dénomination sociale : ${controller}`, `Forme juridique : ${missing(info.legalForm, locale)}`, `Capital social : ${missing(info.shareCapital, locale)}`, `Siège social : ${missing(info.registeredAddress, locale)}`, `SIREN : ${missing(info.siren, locale)}`, `RCS : ${missing(info.rcs, locale)}`, `TVA intracommunautaire : ${missing(info.vat, locale)}`, `Directeur ou directrice de la publication : ${missing(info.publicationDirector, locale)}`, `Contact : ${info.contactEmail}`, `Téléphone : ${missing(info.phone, locale)}`] },
      { heading: 'Hébergement', items: [`Hébergeur : ${missing(info.hostName, locale)}`, `Adresse : ${missing(info.hostAddress, locale)}`, `Téléphone : ${missing(info.hostPhone, locale)}`] },
      { heading: 'Propriété intellectuelle', paragraphs: ['Les contenus, marques et visuels appartenant à Ask Innovation ou utilisés sous licence demeurent protégés par les droits applicables. Les droits des tiers sur leurs propres marques et contenus restent réservés. Les visuels fournis par les contributeurs doivent faire l’objet d’une vérification de leurs droits avant publication.'] },
    ],
  } : {
    title: 'Legal notice', introduction: 'Site publisher and hosting information. Missing details must be verified before publication.',
    blocks: [
      { heading: 'Site publisher', items: [`Legal name: ${controller}`, `Company form: ${missing(info.legalForm, locale)}`, `Share capital: ${missing(info.shareCapital, locale)}`, `Registered address: ${missing(info.registeredAddress, locale)}`, `SIREN: ${missing(info.siren, locale)}`, `Commercial register (RCS): ${missing(info.rcs, locale)}`, `VAT number: ${missing(info.vat, locale)}`, `Publication director: ${missing(info.publicationDirector, locale)}`, `Contact: ${info.contactEmail}`, `Phone: ${missing(info.phone, locale)}`] },
      { heading: 'Hosting', items: [`Host: ${missing(info.hostName, locale)}`, `Address: ${missing(info.hostAddress, locale)}`, `Phone: ${missing(info.hostPhone, locale)}`] },
      { heading: 'Intellectual property', paragraphs: ['Content, brands and visuals owned by Ask Innovation or used under licence remain protected by applicable rights. Third parties retain rights in their own material. Rights for contributor-provided images must be checked before publication.'] },
    ],
  }

  if (slug === 'privacy') return fr ? {
    title: 'Politique de confidentialité', introduction: 'Ce document décrit les traitements effectués par ce site vitrine. Les services de voix et de messagerie destinés aux clients nécessitent des informations contractuelles et des notices spécifiques.',
    blocks: [
      { heading: 'Responsable de traitement et contact', paragraphs: [`Responsable présumé de ce site : ${controller}. Adresse : ${missing(info.registeredAddress, locale)}. Pour toute question relative à vos données ou à vos droits : ${email}. L’identité juridique exacte doit être confirmée avant publication.`] },
      { heading: 'Données traitées sur ce site', items: ['Formulaire de contact : nom, adresse e-mail et contenu du message. Le nom de l’entreprise n’est plus demandé ; certains anciens messages peuvent encore le contenir jusqu’à décision sur leur durée de conservation.', 'Recherche par spécialité : description générique d’un métier ou secteur. Ne saisissez pas de nom, coordonnées, données de santé ou autres données personnelles. Le libellé et le contenu généré peuvent être publiés et conservés dans la bibliothèque de pages.', 'Administration : identifiants, rôle, journaux nécessaires à la sécurité et sessions de connexion des personnes autorisées.', 'Journaux techniques : les prestataires d’hébergement peuvent traiter des adresses IP, horodatages et URL pour faire fonctionner et sécuriser le site ; les paramètres effectifs restent à confirmer.'] },
      { heading: 'Finalités et bases juridiques', paragraphs: ['Les demandes de devis ou de démonstration sont traitées pour répondre à vos démarches précontractuelles ; les autres messages le sont sur la base de l’intérêt légitime à traiter les sollicitations reçues, sous réserve de validation juridique. Aucune inscription marketing n’est ajoutée au formulaire.', 'La recherche de spécialité utilise le secteur saisi pour fournir une page pertinente et éviter de rappeler inutilement le modèle IA. Le formulaire indique que les termes saisis peuvent être envoyés au fournisseur IA et publiés. La base juridique et la qualification des données éventuelles doivent être validées avant lancement.', 'La sécurité et l’authentification de l’administration relèvent de la gestion des accès et de la protection du site.'] },
      { heading: 'Destinataires et transferts', paragraphs: ['Les personnes autorisées au sein d’Ask Innovation et les prestataires techniques nécessaires au fonctionnement du site peuvent accéder aux données selon leurs missions. Les requêtes de génération sont envoyées au fournisseur du modèle IA configuré ; son identité juridique, la région de traitement et tout transfert hors EEE doivent être confirmés et documentés.', 'Le lien de réservation mène vers Microsoft Outlook uniquement lorsque vous cliquez dessus. Il n’est pas intégré automatiquement dans la page. Les liens vers des sites externes relèvent de leurs propres politiques.'] },
      { heading: 'Conservation', paragraphs: [`Demandes de contact : ${missing(info.contactRetention, locale)} après clôture de la demande, sous réserve d’obligations légales ou de litige. Aucune durée ne peut être annoncée comme définitive avant la décision de l’entreprise.`, 'Pages de spécialités : les libellés professionnels génériques sont conservés pour réutilisation. Si un libellé contient malgré tout des données personnelles, contactez-nous afin de demander son examen ou son retrait. Les durées des journaux techniques et des comptes administrateurs doivent être documentées avec l’hébergeur.'] },
      { heading: 'Vos droits', paragraphs: [`Selon la base juridique applicable, vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou vous opposer au traitement, et exercer les autres droits prévus par le RGPD. Écrivez à ${email}. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr).` , 'Aucune décision produisant des effets juridiques ou similaires sur une personne n’est prise automatiquement par ce site vitrine.'] },
      { heading: 'Produits vocaux et conversationnels', paragraphs: ['Les enregistrements d’appels, transcriptions et échanges traités dans les solutions vendues aux clients ne sont pas collectés par ce site vitrine. Leurs responsables de traitement, fondements juridiques, durées, sous-traitants et informations données aux personnes doivent être définis dans des documents propres à chaque déploiement. Chaque interlocuteur doit être informé de tout enregistrement au moment de l’appel.'] },
    ],
  } : {
    title: 'Privacy policy', introduction: 'This document describes the marketing website. Client voice and messaging deployments require separate contractual privacy information.',
    blocks: [
      { heading: 'Controller and contact', paragraphs: [`Proposed website controller: ${controller}. Registered address: ${missing(info.registeredAddress, locale)}. For privacy questions and rights requests: ${email}. The legal identity must be confirmed before publication.`] },
      { heading: 'Data handled by this website', items: ['Contact form: name, email address and message. The company name is no longer requested; older inquiries may still contain it until a retention period is set.', 'Specialty finder: a generic profession or sector. Do not provide names, contact details, health data or other personal information. The submitted label and generated page may be publicly displayed and retained for reuse.', 'Admin area: authorized users’ login information, roles and security sessions.', 'Technical logs: hosting providers may process IP addresses, timestamps and requested URLs to operate and protect the site; actual settings must be verified.'] },
      { heading: 'Purposes and legal bases', paragraphs: ['Quote and demo requests are handled to take steps at your request before a contract. Other enquiries may be handled on the legitimate interest in responding to messages, subject to legal review. The contact form does not enrol anyone in marketing.', 'The specialty finder uses a sector name to show a relevant page and reuse it rather than make repeat AI requests. The form explains that submitted terms may be sent to the AI provider and published. The legal basis and handling of any unexpected personal information must be validated before launch.', 'Admin authentication and logging support access management and site security.'] },
      { heading: 'Recipients and international transfers', paragraphs: ['Authorized Ask Innovation staff and necessary technical providers may access relevant data. Generation requests are sent to the configured AI model provider; its exact legal entity, processing region and any transfer outside the EEA must be confirmed and documented.', 'The Microsoft Outlook booking link is opened only when clicked and is not embedded or loaded on the page. External websites have their own privacy practices.'] },
      { heading: 'Retention', paragraphs: [`Contact requests: ${missing(info.contactRetention, locale)} after the enquiry is closed, subject to legal duties or disputes. No final period can be stated until the company decides.`, 'Generic specialty pages are retained for reuse. If a label unexpectedly contains personal data, contact us for review or removal. Hosting logs and admin account retention must be confirmed with the relevant providers.'] },
      { heading: 'Your rights', paragraphs: [`Depending on the legal basis, you can request access, correction, deletion or restriction, object to processing and exercise other GDPR rights by emailing ${email}. You may complain to the French regulator CNIL (cnil.fr).`, 'This marketing website does not make solely automated decisions with legal or similarly significant effects about individuals.'] },
      { heading: 'Voice and messaging products', paragraphs: ['Call recordings, transcripts and messages handled in customer deployments are not collected by this marketing site. The controller, lawful basis, retention, processors and notices must be defined for each deployment. Call participants should be informed of recording when the call begins.'] },
    ],
  }

  if (slug === 'terms') return fr ? {
    title: 'Conditions d’utilisation du site', introduction: 'Ces conditions concernent uniquement la consultation du site vitrine. Elles ne remplacent pas les conditions générales de vente ou le contrat d’abonnement aux services Ask Innovation.',
    blocks: [
      { heading: 'Éditeur et objet', paragraphs: [`Ce site est présenté par ${controller}. Il informe sur des solutions d’assistance vocale et de messagerie utilisant l’intelligence artificielle. Les coordonnées juridiques définitives figurent dans les mentions légales lorsqu’elles sont renseignées.`] },
      { heading: 'Informations et contenus générés', paragraphs: ['Les descriptions de services, articles et pages personnalisées par secteur sont illustratifs et ne constituent pas une offre contractuelle, un conseil professionnel ou une garantie de résultat. Les capacités, canaux et conditions effectives sont précisés dans le devis ou contrat applicable. Les pages générées par IA peuvent comporter des erreurs : elles doivent être vérifiées avant toute décision.', 'Ne saisissez pas de données personnelles, informations confidentielles ou données de santé dans le champ libre de spécialité. Les libellés génériques et les pages produites peuvent être affichés publiquement.'] },
      { heading: 'Utilisation du site', paragraphs: ['Vous pouvez consulter les informations et nous contacter à des fins licites. N’essayez pas d’altérer le fonctionnement du site, d’accéder à des espaces non autorisés ou d’y déposer des contenus illicites. Les droits impératifs des consommateurs ne sont pas limités par ces conditions.'] },
      { heading: 'Propriété intellectuelle et liens externes', paragraphs: ['Les contenus et éléments graphiques du site appartiennent à leurs titulaires respectifs ou sont utilisés sous licence. Les liens de réservation et de réseaux sociaux ouvrent des services externes soumis à leurs propres conditions ; aucun contenu de ces services n’est chargé automatiquement ici.'] },
      { heading: 'Commandes et contrats', paragraphs: ['Aucun paiement ni conclusion de contrat d’abonnement n’a lieu directement sur ce site. Si des offres sont faites à des consommateurs, des informations précontractuelles et CGV complètes, y compris le droit de rétractation, les caractéristiques et prix, les modalités d’exécution et le médiateur de la consommation, devront être remises avant tout engagement. La politique de rétractation et remboursements de ce site ne remplace pas ces documents.'] },
      { heading: 'Contact et droit applicable', paragraphs: [`Pour signaler un problème : ${info.contactEmail}. Le droit français s’applique sous réserve des protections impératives reconnues aux consommateurs et des règles de compétence applicables.`] },
    ],
  } : {
    title: 'Website terms of use', introduction: 'These terms cover use of the marketing website only. They do not replace the sales terms or subscription agreement for Ask Innovation services.',
    blocks: [
      { heading: 'Publisher and purpose', paragraphs: [`This website is presented by ${controller}. It describes AI-enabled voice and messaging services. Verified company details will be provided in the legal notice.`] },
      { heading: 'Information and generated content', paragraphs: ['Service descriptions, articles and AI-generated sector pages are illustrative, not a binding offer, professional advice or a guarantee of results. Actual capabilities and conditions must be agreed in a quote or contract. AI-generated pages may contain errors and should be checked before decisions are made.', 'Do not submit personal, confidential or health information in the specialty field. Generic terms and resulting pages may be publicly displayed.'] },
      { heading: 'Acceptable use', paragraphs: ['You may browse and contact us for lawful purposes. Do not interfere with the site, attempt unauthorized access or submit unlawful content. These terms do not limit mandatory consumer rights.'] },
      { heading: 'Intellectual property and external links', paragraphs: ['Site materials belong to their respective owners or are used under licence. Booking and social links open third-party services governed by their own terms; their content is not loaded automatically on this site.'] },
      { heading: 'Purchases and contracts', paragraphs: ['No subscription contract or payment is completed directly on this website. Consumer offers require full pre-contract information and sales terms before commitment, including price, service scope, withdrawal rights and the consumer mediator. This website’s refund information is not a substitute for those documents.'] },
      { heading: 'Contact and governing law', paragraphs: [`For website issues: ${info.contactEmail}. French law applies subject to mandatory consumer protections and applicable jurisdiction rules.`] },
    ],
  }

  if (slug === 'cookies') return fr ? {
    title: 'Politique relative aux cookies', introduction: 'Dans la version du site examinée, aucun outil de mesure d’audience, pixel publicitaire ou contenu tiers intégré n’est activé sur les pages publiques.',
    blocks: [
      { heading: 'Traceurs actuellement utilisés', paragraphs: ['Le site public ne charge pas de scripts analytiques ni de contenus intégrés de réseaux sociaux ou de réservation. Les polices sont hébergées localement. L’espace d’administration utilise des cookies de session nécessaires à l’authentification et à la sécurité des comptes autorisés.', 'L’hébergeur peut conserver des journaux techniques : il ne s’agit pas nécessairement de cookies, mais ces données peuvent relever du RGPD et sont décrites dans la politique de confidentialité après vérification des paramètres effectifs.'] },
      { heading: 'Pourquoi aucun bandeau de consentement ?', paragraphs: ['En l’absence de traceurs non essentiels sur les pages publiques, un bandeau « accepter les cookies » serait trompeur et n’est pas nécessaire pour ce code. Les cookies strictement nécessaires à l’administration peuvent bénéficier d’une exemption de consentement, sous réserve de leur configuration réelle.'] },
      { heading: 'Liens externes', paragraphs: ['Le bouton de réservation et les liens sociaux ne chargent aucun contenu externe avant que vous cliquiez. Après ouverture du service externe, sa propre politique de cookies s’applique.'] },
      { heading: 'Évolutions futures', paragraphs: ['Si des statistiques non exemptées, publicités, vidéos, cartes, widgets ou autres traceurs sont ajoutés, ils devront être bloqués avant consentement et un choix accepter/refuser aussi simple l’un que l’autre sera proposé. Cette page et les choix de consentement devront alors être mis à jour avant activation.'] },
    ],
  } : {
    title: 'Cookie policy', introduction: 'The reviewed version of this site has no public analytics, advertising pixels or embedded third-party content.',
    blocks: [
      { heading: 'Current technologies', paragraphs: ['Public pages do not load analytics scripts, social embeds or booking widgets. Fonts are hosted locally. The admin area uses session cookies needed for authorized login and security.', 'The hosting provider may keep technical access logs. These are not necessarily cookies but may involve personal data and must be described once the effective settings are verified.'] },
      { heading: 'Why there is no consent banner', paragraphs: ['With no non-essential trackers on public pages, an “accept cookies” banner would be misleading and is not currently needed for this code. Strictly necessary admin cookies may be exempt from consent, subject to their real configuration.'] },
      { heading: 'External links', paragraphs: ['Booking and social links do not load third-party content until you click. The external service then applies its own cookie policy.'] },
      { heading: 'Future changes', paragraphs: ['If non-exempt analytics, advertising, videos, maps, widgets or other trackers are introduced, they must be blocked until consent and visitors must be able to accept or refuse with equal ease. This notice and consent controls must be updated before activation.'] },
    ],
  }

  return fr ? {
    title: 'Rétractation et remboursements', introduction: 'Cette page présente les principes applicables aux consommateurs. Aucune commande ni paiement n’est réalisé sur ce site. Les conditions commerciales définitives doivent être fournies avant tout contrat.',
    blocks: [
      { heading: 'Contrats conclus à distance avec un consommateur', paragraphs: ['En règle générale, un consommateur dispose de 14 jours pour se rétracter d’un contrat de service conclu à distance, à compter de la conclusion du contrat, sans devoir justifier sa décision. Des exceptions prévues par la loi peuvent s’appliquer selon le type de prestation et les consentements recueillis avant son exécution.', 'Si le service commence pendant ce délai à la demande expresse du consommateur, un montant proportionnel à la prestation déjà fournie peut être dû dans les conditions prévues par la loi, sous réserve d’une information précontractuelle conforme. Un service entièrement exécuté avant la fin du délai peut, sous conditions légales, ne plus être rétractable. Le régime des contenus numériques fournis sans support matériel comporte des conditions spécifiques.'] },
      { heading: 'Comment exercer ce droit', paragraphs: [`Adressez une déclaration dénuée d’ambiguïté à ${info.contactEmail} avant l’expiration du délai. Indiquez votre nom, la référence et la date du contrat ainsi que votre demande de rétractation. Une formule type peut être utilisée : « Je vous notifie ma rétractation du contrat portant sur [service], conclu le [date], au nom de [nom], adresse [adresse], date [date]. »`, 'Les sommes dues au titre d’une rétractation valable sont remboursées selon les modalités et délais imposés par le Code de la consommation, en principe au plus tard 14 jours après notification. Les modalités concrètes de paiement et de remboursement doivent être précisées dans les CGV avant la vente.'] },
      { heading: 'Résiliation, incidents et autres remboursements', paragraphs: ['La résiliation d’un abonnement, l’indisponibilité d’un service et tout remboursement hors rétractation dépendent du contrat conclu et des droits légaux impératifs. Aucune clause de cette page n’écarte les garanties ou recours légaux du consommateur.', `Pour un litige non résolu, les coordonnées du médiateur de la consommation doivent être indiquées avant la vente : ${missing(info.consumerMediator, locale)}.`] },
      { heading: 'Clients professionnels', paragraphs: ['Pour les clients professionnels, les conditions de résiliation et de remboursement sont fixées par le contrat applicable, sous réserve des dispositions légales impératives éventuellement applicables. Aucune règle générale « tous paiements définitifs » n’est affichée ici.'] },
    ],
  } : {
    title: 'Withdrawal and refunds', introduction: 'This page outlines consumer principles. This website has no checkout or payment. Final commercial terms must be provided before a contract is agreed.',
    blocks: [
      { heading: 'Distance contracts with consumers', paragraphs: ['As a general rule, consumers have 14 days from a distance service contract’s conclusion to withdraw without giving reasons. Statutory exceptions may apply depending on the service and the express agreements obtained before performance.', 'If a service starts during that period at the consumer’s express request, a proportionate amount for services already provided may be payable where the statutory conditions and pre-contract information are met. Fully performed services and digital content supplied without a physical medium have specific statutory exceptions and conditions.'] },
      { heading: 'How to withdraw', paragraphs: [`Send an unambiguous notice to ${info.contactEmail} before the deadline with your name, contract reference and date, and a clear statement of withdrawal. For example: “I withdraw from the contract for [service], agreed on [date], name [name], address [address], date [date].”`, 'Amounts due after a valid withdrawal are refunded according to applicable French consumer law, normally within 14 days of notice. Specific payment and refund methods must be stated in the sales terms before purchase.'] },
      { heading: 'Cancellations, issues and other refunds', paragraphs: ['Subscription cancellation, service outages and other refunds depend on the applicable contract and mandatory legal rights. Nothing on this page removes statutory consumer remedies.', `Before consumer sales begin, the company must disclose the competent consumer mediator: ${missing(info.consumerMediator, locale)}.`] },
      { heading: 'Business customers', paragraphs: ['For business customers, cancellation and refunds are governed by the applicable agreement, subject to any mandatory legal provisions. This page does not impose a blanket “all sales final” rule.'] },
    ],
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  if (!isLocale(lang) || !slugs.includes(slug as Slug)) return {}
  const page = documentFor(lang, slug as Slug)
  return { title: page.title, description: page.introduction, robots: legalIncomplete ? { index: false, follow: true } : undefined, alternates: { canonical: `/${lang}/legal/${slug}`, languages: languageAlternates(`legal/${slug}`) } }
}

export default async function LegalPage({ params }: Props) {
  const { lang, slug } = await params
  if (!isLocale(lang) || !slugs.includes(slug as Slug)) notFound()
  const page = documentFor(lang, slug as Slug)
  const fr = lang === 'fr'
  return <article className="legal-page"><div className="wrap">
    <Link href={localizedPath(lang)} className="legal-back">← {fr ? 'Retour à l’accueil' : 'Back to home'}</Link>
    <span className="eyebrow"><span className="asterisk">✳</span> ASK / {fr ? 'INFORMATIONS' : 'INFORMATION'}</span>
    <h1>{page.title}</h1><p className="legal-intro">{page.introduction}</p>
    {legalIncomplete && <div className="legal-draft" role="note"><strong>{fr ? 'Document de travail — à valider avant publication définitive' : 'Working draft — requires review before final publication'}</strong><p>{fr ? 'Les informations juridiques de l’entreprise, de l’hébergeur, les durées de conservation et les CGV consommateurs ne sont pas encore toutes confirmées. Faites vérifier ces pages par un professionnel du droit français avant leur mise en ligne définitive.' : 'Company and hosting details, retention periods and consumer sales terms are not yet fully confirmed. Have these pages reviewed by a qualified French legal professional before final launch.'}</p></div>}
    <div className="legal-blocks">{page.blocks.map((block) => <section key={block.heading}><h2>{block.heading}</h2>{block.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{block.items && <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</div>
    <div className="legal-end"><span>{fr ? 'Une question sur ces informations ?' : 'Questions about this information?'}</span><a href={`mailto:${info.privacyEmail}`}>{info.privacyEmail}<ArrowUpRight size={17} /></a></div>
  </div></article>
}
