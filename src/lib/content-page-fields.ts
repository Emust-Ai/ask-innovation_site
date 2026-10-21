import { content } from './content'
import { industries } from './industries'
import { plans } from './pricing'
import { textField as f } from './page-text'

const hero = (page: 'about' | 'pricing' | 'services') => [
  f('hero', 'hero_eyebrow', 'Small heading', content.fr[page].eyebrow, content.en[page].eyebrow),
  f('hero', 'hero_title', 'Headline', content.fr[page].title, content.en[page].title, 240),
  f('hero', 'hero_description', 'Introduction', content.fr[page].description, content.en[page].description, 1200),
]
const closing = [
  f('closing', 'closing_eyebrow', 'Small heading', 'VOTRE PROCHAINE ÉTAPE', 'YOUR NEXT STEP'),
  f('closing', 'closing_title', 'Heading', 'Précisons ensemble ', 'Let’s define '),
  f('closing', 'closing_emphasis', 'Highlighted words', 'votre projet.', 'your setup.'),
  f('closing', 'closing_button', 'Button label', 'Décrire mon besoin', 'Tell us what you need'),
]

export const aboutFields = [
  ...hero('about'),
  f('hero', 'hero_index', 'Page label', 'ASK / À PROPOS', 'ASK / ABOUT'),
  f('approach', 'approach_number', 'Section label', '01 / NOTRE APPROCHE', '01 / OUR APPROACH'),
  f('approach', 'approach_title', 'Heading', 'Partir de vos usages. ', 'Start with your workflow. '),
  f('approach', 'approach_emphasis', 'Highlighted words', 'Pas d’une promesse.', 'Not a promise.'),
  f('approach', 'approach_body_1', 'First paragraph', 'Les questions qui reviennent, les informations disponibles, les moments où une personne doit intervenir : ces éléments définissent le périmètre d’un assistant utile. Automatiser n’est pas une fin en soi.', 'Recurring questions, available information, and the moments that call for a person: these define the scope of a useful assistant. Automation is not a goal in itself.'),
  f('approach', 'approach_body_2', 'Second paragraph', 'Notre approche consiste à préciser avec vous les contenus, les canaux et les modalités de suivi avant la mise en place. Le projet doit correspondre à votre fonctionnement, plutôt que vous imposer un scénario générique.', 'Our approach is to agree on content, channels, and follow-up before setup. The project should fit the way you work, rather than impose a generic script.'),
  f('principles', 'principles_number', 'Section label', '02 / NOS CONVICTIONS', '02 / OUR PRINCIPLES'),
  f('principles', 'principles_eyebrow', 'Small heading', 'Ce qui guide nos choix', 'What guides our decisions'),
  f('principles', 'principles_title', 'Heading', 'Trois principes pour avancer.', 'Three principles to work by.'),
  f('principles', 'principle_1_title', 'First principle · heading', 'Un besoin précis.', 'A specific need.'),
  f('principles', 'principle_1_body', 'First principle · description', 'Commencer par une demande concrète, avec une réponse que votre entreprise peut vérifier.', 'Start with a concrete request and an answer your business can verify.'),
  f('principles', 'principle_2_title', 'Second principle · heading', 'Des limites claires.', 'Clear boundaries.'),
  f('principles', 'principle_2_body', 'Second principle · description', 'Dire ce que l’assistant peut traiter et ce qui reste du ressort d’une personne.', 'Be clear about what the assistant can handle and what belongs with a person.'),
  f('principles', 'principle_3_title', 'Third principle · heading', 'Un suivi partagé.', 'Shared follow-up.'),
  f('principles', 'principle_3_body', 'Third principle · description', 'Évaluer les échanges avec votre équipe pour identifier les contenus et les pratiques à améliorer.', 'Review conversations with your team to identify content and practices that need improvement.'),
  ...closing,
]

export const pricingFields = [
  ...hero('pricing'),
  f('hero', 'hero_index', 'Page label', 'ASK / TARIFS', 'ASK / PRICING'),
  f('plans', 'plans_number', 'Section label', '01 / OFFRES', '01 / PLANS'),
  f('plans', 'plans_eyebrow', 'Small heading', 'Choisissez votre point de départ', 'Choose where to begin'),
  f('plans', 'plans_title', 'Heading', 'Le bon plan pour chaque étape.', 'A plan for every stage.'),
  f('plans', 'plans_badge', 'Highlighted plan badge', 'POUR GRANDIR', 'FOR GROWTH'),
  f('plans', 'plans_period', 'Price period and tax label', 'HT / mois', 'excl. VAT / month'),
  f('plans', 'plans_account', 'Account label', 'par compte', 'per account'),
  f('plans', 'plans_button', 'Button label', 'Commencer', 'Get started'),
  f('plans', 'plans_button_accessible', 'Accessible button label', 'Commencer avec {plan}', 'Get started with {plan}', 200, 'Use {plan} for the plan name.'),
  f('plans', 'plans_note', 'Pricing note', 'Tarifs en euros HT par compte. La TVA applicable et le montant TTC seront communiqués avant tout engagement. Les conversations au-delà des volumes inclus sont facturées selon le plan choisi. Aucun paiement n’est réalisé sur ce site ; conditions et disponibilité à confirmer dans le devis ou le contrat.', 'Prices are in euros, excluding VAT, per account. Applicable VAT and the total including tax will be provided before you commit. Conversations above the included allowance are billed at the selected plan’s rate. No payment is made on this website; terms and availability are confirmed in a quote or contract.'),
  ...plans.en.flatMap((plan, index) => {
    const fr = plans.fr[index]
    return [
      f(`plan_${index}`, `plan_${index}_name`, 'Plan name', fr.name, plan.name),
      f(`plan_${index}`, `plan_${index}_price`, 'Displayed price', fr.price, plan.price, 80),
      f(`plan_${index}`, `plan_${index}_description`, 'Description', fr.description, plan.description),
      f(`plan_${index}`, `plan_${index}_features`, 'Included features', fr.features.join('\n'), plan.features.join('\n'), 4000, 'One feature per line. This changes the displayed text; plan links and billing behavior stay the same.'),
    ]
  }),
  f('faq', 'faq_number', 'Section label', '02 / FAQ', '02 / FAQ'),
  f('faq', 'faq_eyebrow', 'Small heading', 'Quelques réponses pour commencer', 'A few answers to get started'),
  f('faq', 'faq_title', 'Heading', 'Vous vous posez la question ?', 'Wondering about something?'),
  f('faq', 'faq_0_question', 'FAQ 1 · question', 'Les prix sont-ils par utilisateur ?', 'Are prices per user?'),
  f('faq', 'faq_0_answer', 'FAQ 1 · answer', 'Non. Les montants affichés pour Essentials et Premium sont par compte et hors taxes, avec trois utilisateurs minimum. Le montant TTC vous sera communiqué avant tout engagement.', 'No. The displayed Essentials and Premium prices are per account, excluding VAT, with a three-user minimum. You will receive the total including tax before committing.'),
  f('faq', 'faq_1_question', 'FAQ 2 · question', 'Comment sont facturées les conversations supplémentaires ?', 'How are additional conversations billed?'),
  f('faq', 'faq_1_answer', 'FAQ 2 · answer', 'Au-delà du volume inclus, le plan Essai gratuit indique 0,25 € par conversation ; Essentials et Premium indiquent 0,18 € par conversation. Le détail du décompte figure dans votre proposition.', 'Beyond the included allowance, the Free Trial lists €0.25 per conversation; Essentials and Premium list €0.18 per conversation. Your proposal explains how conversations are counted.'),
  f('faq', 'faq_2_question', 'FAQ 3 · question', 'Y a-t-il un engagement ?', 'Is there a commitment?'),
  f('faq', 'faq_2_answer', 'FAQ 3 · answer', 'L’Essai gratuit est sans engagement. Essentials et Premium prévoient un engagement annuel ; les modalités complètes sont précisées avant souscription.', 'The Free Trial has no commitment. Essentials and Premium have an annual commitment; full terms are provided before subscription.'),
  f('faq', 'faq_3_question', 'FAQ 4 · question', 'Puis-je payer directement sur ce site ?', 'Can I pay on this website?'),
  f('faq', 'faq_3_answer', 'FAQ 4 · answer', 'Non. Le bouton « Commencer » ouvre une demande de contact. Un devis et les conditions applicables, dont le montant TTC pour un consommateur, vous seront remis avant tout contrat.', 'No. “Get started” opens a contact request. A quote and applicable terms, including the tax-inclusive total for consumers, will be provided before any contract.'),
  ...closing,
]

export const sectorFields = [
  ...hero('services'),
  f('hero', 'hero_index', 'Directory page label', 'ASK / MÉTIERS', 'ASK / SECTORS'),
  f('directory', 'directory_number', 'Section label', '01 / LES MÉTIERS', '01 / SECTORS'),
  f('directory', 'directory_eyebrow', 'Small heading', '{count} secteurs à parcourir', 'Browse {count} sectors', 160, 'Use {count} for the number of sectors.'),
  f('directory', 'directory_title', 'Heading', 'Trouvez votre secteur.', 'Find your sector.'),
  f('directory', 'directory_description', 'Description', 'Chaque page propose des exemples de questions et de relais humain. Le fonctionnement réel se définit avec votre équipe.', 'Each page shows sample questions and human handoff. The actual setup is defined with your team.'),
  f('directory', 'directory_button', 'Card link label', 'Découvrir ce métier', 'Explore this sector'),
  f('detail', 'detail_eyebrow', 'Sector page small heading', 'Métiers / Ask Innovation', 'Sectors / Ask Innovation'),
  f('detail', 'detail_index', 'Sector page label', 'ASK / VOTRE MÉTIER', 'ASK / YOUR SECTOR'),
  f('detail', 'story_number', 'Daily work section label', '01 / VOTRE QUOTIDIEN', '01 / YOUR DAY-TO-DAY'),
  f('detail', 'story_eyebrow', 'Daily work small heading', 'Les besoins de vos interlocuteurs', 'What your customers need'),
  f('detail', 'story_title', 'Daily work heading', 'L’accueil client : {sector}.', 'Customer support in {sector}.', 240, 'Use {sector} for the current sector name.'),
  f('detail', 'story_body_title', 'Daily work paragraph heading', 'Ce que vos équipes rencontrent', 'What your team encounters'),
  f('detail', 'image_caption', 'Illustration caption', 'Illustration conceptuelle générée par IA', 'AI-generated concept illustration'),
  f('examples', 'questions_number', 'Examples section label', '02 / EN PRATIQUE', '02 / IN PRACTICE'),
  f('examples', 'questions_eyebrow', 'Examples small heading', 'Exemples illustratifs', 'Illustrative examples'),
  f('examples', 'questions_title', 'Examples heading', 'Trois demandes, trois points de départ.', 'Three requests. Three starting points.'),
  f('examples', 'question_0_description', 'Voice example explanation', 'Cette question peut être orientée vers vos informations de référence par l’assistant vocal, selon le périmètre défini.', 'The voice assistant can guide this question using your reference information, within the agreed scope.'),
  f('examples', 'question_1_description', 'Message example explanation', 'Par message, l’IA peut s’appuyer sur vos contenus pour proposer une première réponse, sur les canaux que vous avez activés.', 'Over messaging, AI can draw on your content for an initial response on the channels you enable.'),
  f('examples', 'question_2_description', 'Handoff example explanation', 'Pour un accompagnement individuel, votre équipe peut reprendre avec le contexte disponible de la demande.', 'For individual support, your team can take over with the available context of the request.'),
  f('examples', 'regulated_note', 'Regulated sector note', 'Exemples d’orientation générale uniquement : aucune décision médicale, financière ou administrative automatisée n’est proposée ici. Le traitement des données sensibles et les obligations sectorielles doivent être évalués pour chaque déploiement.', 'General guidance examples only: no automated medical, financial or administrative decisions are offered here. Sensitive data and sector-specific duties must be assessed for each deployment.'),
  f('closing', 'closing_eyebrow', 'Small heading', 'ET POUR VOTRE ÉQUIPE ?', 'WHAT ABOUT YOUR TEAM?'),
  f('closing', 'closing_title', 'Heading', 'Parlons de ce qui compte dans votre métier.', 'Let’s talk about what matters in your sector.'),
  f('closing', 'closing_button', 'Demo button label', 'Réserver une démo', 'Book a demo'),
  f('closing', 'closing_back', 'Directory link label', 'Voir tous les métiers', 'See all sectors'),
  ...industries.flatMap(industry => [
    ...(['name', 'teaser', 'intro', 'dayToDay'] as const).map(key => f(`sector_${industry.slug}`, sectorKey(industry.slug, key), { name: 'Sector name', teaser: 'Directory card description', intro: 'Page introduction', dayToDay: 'Daily work paragraph' }[key], industry.fr[key], industry.en[key])),
    ...[0, 1, 2].map(index => f(`sector_${industry.slug}`, sectorKey(industry.slug, `question_${index}`), `Example ${index + 1} · customer question`, industry.fr.questions[index], industry.en.questions[index], 300)),
  ]),
]

export function sectorKey(slug: string, field: string) { return `sector_${slug.replaceAll('-', '_')}_${field}` }

export const contentPageDefinitions = {
  'about-page': { label: 'About / À propos', dbName: 'about_page', path: 'a-propos', legacy: 'about', fields: aboutFields, sections: { hero: 'Opening', approach: 'Our approach', principles: 'Our principles', closing: 'Closing invitation' } },
  'pricing-page': { label: 'Pricing / Tarifs', dbName: 'pricing_page', path: 'tarifs', legacy: 'pricing', fields: pricingFields, sections: { hero: 'Opening', plans: 'Plan labels and pricing note', ...Object.fromEntries(plans.en.map((plan, i) => [`plan_${i}`, plan.name])), faq: 'Default FAQ (custom FAQs remain in FAQs)', closing: 'Closing invitation' } },
  'sectors-page': { label: 'Métiers / Sectors', dbName: 'sectors_page', path: 'sectors', legacy: 'services', fields: sectorFields, sections: { hero: 'Directory opening', directory: 'Directory cards', detail: 'Shared sector page labels', examples: 'Shared example explanations', closing: 'Shared closing invitation', ...Object.fromEntries(industries.map(industry => [`sector_${industry.slug}`, `${industry.fr.name} / ${industry.en.name}`])) } },
} as const
export type ContentPageSlug = keyof typeof contentPageDefinitions
