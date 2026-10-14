import type { Locale } from './i18n'

type Section = { heading: string; paragraphs: string[]; items?: string[] }
type ArticleCopy = { title: string; excerpt: string; category: string; sections: Section[] }
export type EditorialArticle = { slug: string; publishedAt: string; originalSource?: string; fr: ArticleCopy; en: ArticleCopy }

// Rewritten editorial articles and restrained company updates, not copies of
// the old site's HTML. Do not reintroduce unverified ROI, availability,
// compliance, partnership, award or product-integration claims.
export const editorialArticles: EditorialArticle[] = [
  {
    slug: 'faire-vivre-la-connaissance-metier', publishedAt: '2026-10-09T09:00:00.000Z',
    originalSource: 'https://www.ask-innovation.com/intelligence-collective-ia-comment-transformer-votre-savoir-faire-en-avantage-concurrentiel/',
    fr: {
      title: 'Faire de votre savoir métier des réponses utiles',
      excerpt: 'Avant de demander à une IA de répondre aux clients, il faut rendre accessibles les réponses que votre équipe connaît déjà.',
      category: 'Méthode',
      sections: [
        { heading: 'La réponse existe souvent déjà', paragraphs: ['Les mêmes questions reviennent par téléphone et par message : horaires, accès, démarches, disponibilité d’un service. Les réponses sont parfois dispersées entre une FAQ, des documents internes et la mémoire de l’équipe. Le premier travail n’est pas de tout automatiser, mais de rassembler ces informations et de désigner les personnes qui peuvent les valider.'] },
        { heading: 'Commencer par un périmètre clair', paragraphs: ['Une base de réponses courte et à jour est plus utile qu’un grand ensemble de documents contradictoires. Classez les questions fréquentes, vérifiez la formulation des réponses et précisez les cas où l’assistant doit orienter vers une personne. Les horaires, tarifs ou procédures qui changent doivent avoir un responsable et une date de révision.'], items: ['Sélectionner quelques questions réellement récurrentes.', 'Identifier la source validée pour chaque réponse.', 'Définir le relais humain lorsque la réponse manque ou que la demande est sensible.'] },
        { heading: 'Tester avant d’élargir', paragraphs: ['Faites relire des exemples de conversations à votre équipe. Une bonne réponse doit être exacte, compréhensible et adaptée au canal utilisé. Lorsqu’une information n’est pas disponible, l’assistant doit le dire et transmettre la demande au bon interlocuteur, plutôt que deviner. Ce cycle de vérification permet d’améliorer les contenus au fil des questions reçues.', 'Cet article reprend et actualise un sujet abordé dans le blog précédent d’Ask Innovation, sans reprendre ses promesses de résultats ou d’intégrations non vérifiées.'] },
      ],
    },
    en: {
      title: 'Turn your team’s knowledge into useful answers',
      excerpt: 'Before asking AI to answer customers, make the answers your team already knows accessible and reliable.',
      category: 'Practical guide',
      sections: [
        { heading: 'The answer often already exists', paragraphs: ['The same questions arrive by phone and message: opening hours, directions, procedures or service availability. Answers may be scattered across a FAQ, internal documents and the team’s memory. The first step is not to automate everything. It is to collect that information and identify who can approve it.'] },
        { heading: 'Start with a clear scope', paragraphs: ['A short, current set of answers is more useful than a large collection of conflicting documents. Group common questions, check the wording and define when the assistant should bring in a person. Information that changes, such as hours, prices or procedures, needs an owner and a review date.'], items: ['Choose a few questions that genuinely recur.', 'Identify an approved source for each answer.', 'Define a human handoff when an answer is missing or a request is sensitive.'] },
        { heading: 'Test before expanding', paragraphs: ['Ask your team to review sample conversations. A good response should be accurate, easy to understand and appropriate for the channel. When information is unavailable, the assistant should say so and direct the request to the right person rather than guess. Reviewing these cases helps improve the content over time.', 'This article revisits a topic from Ask Innovation’s previous blog without repeating unverified outcome or integration claims.'] },
      ],
    },
  },
  {
    slug: 'ia-et-support-client-par-ou-commencer', publishedAt: '2026-10-09T10:00:00.000Z',
    originalSource: 'https://www.ask-innovation.com/le-support-client-reinvente-par-lia-conversationnelle-gains-concrets-et-roi/',
    fr: {
      title: 'IA et support client : par où commencer ?',
      excerpt: 'Un cadre simple pour choisir les demandes courantes à confier à l’IA, prévoir le relais humain et mesurer un pilote.',
      category: 'Relation client',
      sections: [
        { heading: 'Repérer les demandes adaptées', paragraphs: ['L’IA peut être utile lorsque la question appelle une réponse pratique et vérifiable : trouver un horaire, comprendre une étape ou identifier le bon contact. Une réclamation complexe, une situation personnelle ou une décision engageante demande souvent une personne. Le périmètre dépend de vos contenus, de vos équipes et des canaux effectivement activés.'] },
        { heading: 'Préparer le relais', paragraphs: ['Un assistant ne devrait pas forcer une réponse quand il manque des informations. Prévoyez une façon de transférer la conversation et son contexte : ce qui a été demandé, la réponse proposée et la raison du relais. L’équipe doit pouvoir corriger les contenus à l’origine d’une réponse inexacte.'], items: ['Définir les questions que l’assistant peut traiter.', 'Établir les situations qui déclenchent un relais humain.', 'Informer les personnes qu’elles échangent avec une IA et, pour la voix, de tout enregistrement applicable.'] },
        { heading: 'Mesurer sans promettre de miracle', paragraphs: ['Pour évaluer un pilote, observez les questions bien résolues, les reprises par l’équipe et les erreurs à corriger. Les mesures n’ont de sens que si elles correspondent à vos propres conversations et à une période définie. Aucun pourcentage de gain ne peut être déduit du seul fait d’utiliser une IA.', 'Ce guide actualise un thème du précédent blog Ask Innovation. Il écarte les affirmations générales de disponibilité permanente, de retour sur investissement et de conformité qui exigeraient une vérification propre à chaque déploiement.'] },
      ],
    },
    en: {
      title: 'AI in customer support: where should you start?',
      excerpt: 'A practical framework for choosing common inquiries, planning a human handoff, and evaluating a pilot.',
      category: 'Customer support',
      sections: [
        { heading: 'Find suitable inquiries', paragraphs: ['AI can help when a question has a practical, verifiable answer: finding opening hours, understanding a process, or reaching the right contact. A complex complaint, personal situation, or consequential decision often needs a person. The right scope depends on your content, team, and the channels you actually enable.'] },
        { heading: 'Plan the handoff', paragraphs: ['An assistant should not force an answer when information is missing. Plan how to pass along the conversation and its context: what was asked, the proposed reply and why a person needs to step in. Your team should also be able to correct the information behind an inaccurate response.'], items: ['Define the questions the assistant can handle.', 'Decide which situations trigger a human handoff.', 'Tell people when they interact with AI and, for voice, about any applicable call recording.'] },
        { heading: 'Measure without promising miracles', paragraphs: ['To evaluate a pilot, review questions answered well, cases taken over by your team and mistakes to correct. Measurements are meaningful only when based on your own conversations and a defined period. Using AI alone does not establish a percentage improvement.', 'This guide revisits a topic from Ask Innovation’s previous blog. It does not repeat general claims of permanent availability, return on investment or compliance that would need verification for each deployment.'] },
      ],
    },
  },
  {
    slug: 'preparer-une-ligne-vocale-ia', publishedAt: '2026-10-09T11:00:00.000Z',
    fr: {
      title: 'Avant de proposer un assistant vocal IA : six vérifications utiles',
      excerpt: 'Un assistant vocal peut accueillir les demandes courantes. Voici ce qu’il faut clarifier avant de mettre un numéro à disposition des clients.',
      category: 'Voix & IA',
      sections: [
        { heading: '1. Définir les questions auxquelles répondre', paragraphs: ['Commencez par des informations simples que votre équipe peut vérifier : horaires, accès, services et démarches générales. Évitez de laisser l’assistant improviser sur des situations sensibles ou des informations qui changent sans mise à jour.'] },
        { heading: '2. Savoir quand transférer', paragraphs: ['Prévoyez ce qui se passe si la question dépasse le périmètre de l’assistant, si une personne insiste ou si la réponse manque. Le relais doit préserver le contexte utile pour éviter de faire répéter toute l’histoire au client.'] },
        { heading: '3. Annoncer l’IA et les traitements', paragraphs: ['La personne appelée doit savoir qu’elle parle à une IA. Si l’appel est enregistré ou transcrit, l’information et les choix applicables doivent être présentés dès le début de l’échange. La durée de conservation et les accès aux données doivent être définis avec les prestataires concernés.'] },
        { heading: '4. Vérifier le fonctionnement réel', paragraphs: ['Testez le numéro depuis plusieurs situations : question courante, demande imprévue, silence, bruit et besoin d’un humain. Notez les réponses incorrectes pour ajuster les informations fournies à l’assistant.'] },
        { heading: '5. Clarifier horaires et tarifs', paragraphs: ['La disponibilité effective du service dépend de la configuration choisie. Vérifiez également ce qui est comptabilisé comme appel ou conversation et les éventuels coûts supplémentaires. Ne présentez pas la voix comme incluse dans un forfait chat tant que le contrat ne le confirme pas.'] },
        { heading: '6. Faire relire avant de publier', paragraphs: ['Une équipe métier doit valider les réponses. Pour les traitements de données et les secteurs réglementés, une revue juridique adaptée au déploiement est nécessaire. Ce guide aide à préparer les questions ; il ne remplace pas un avis juridique ni un test de la ligne réelle.'] },
      ],
    },
    en: {
      title: 'Before offering an AI voice line: six useful checks',
      excerpt: 'A voice assistant can handle common inquiries. Clarify these points before sharing a number with customers.',
      category: 'Voice & AI',
      sections: [
        { heading: '1. Define which questions to answer', paragraphs: ['Start with straightforward information your team can verify: hours, directions, services and general procedures. Do not let the assistant guess in sensitive situations or use changing information without an update process.'] },
        { heading: '2. Decide when to hand off', paragraphs: ['Plan what happens when a question exceeds the assistant’s scope, a caller asks for a person or an answer is unavailable. A handoff should preserve useful context so the customer does not have to start over.'] },
        { heading: '3. Disclose AI and data handling', paragraphs: ['Callers should know they are speaking with AI. If calls are recorded or transcribed, the applicable notice and choices should be provided at the start. Define retention periods and access with the relevant service providers.'] },
        { heading: '4. Test the actual service', paragraphs: ['Try the line with common questions, unexpected requests, silence, background noise and a request for a person. Record incorrect answers so the information provided to the assistant can be improved.'] },
        { heading: '5. Clarify hours and costs', paragraphs: ['Actual availability depends on the chosen setup. Confirm how calls or conversations are counted and whether additional costs apply. Do not present voice as included in a chat plan unless the contract confirms it.'] },
        { heading: '6. Review before launch', paragraphs: ['Have the business team approve responses. Data handling and regulated sectors also need legal review tailored to the deployment. This checklist prepares questions; it is not legal advice or a substitute for testing the real phone line.'] },
      ],
    },
  },
  {
    slug: 'ask-innovation-icnc26', publishedAt: '2026-10-09T08:00:00.000Z',
    originalSource: 'https://intercharge-network-conference.com/startups/ev24-by-ask-innovation',
    fr: {
      title: 'ASK Innovation à l’ICNC26 : parler du support aux conducteurs',
      excerpt: 'Le projet EV24 by Ask Innovation figure sur la page officielle du Start-up Award de l’ICNC26, consacré à la mobilité électrique.',
      category: 'Actualités',
      sections: [
        { heading: 'Une présence documentée à l’ICNC26', paragraphs: ['L’ICNC26 réunit à Berlin des acteurs de la recharge électrique. La page officielle du Start-up Award présente EV24 by Ask Innovation parmi les projets répertoriés. ASK Innovation a également évoqué sa participation à la conférence sur son canal LinkedIn.', 'Cette présence permet de présenter une approche de l’assistance aux conducteurs et d’échanger avec un écosystème concerné par les questions de recharge. La présence sur la liste ne signifie ni victoire ni sélection parmi les finalistes.'] },
        { heading: 'L’assistance fait partie du parcours de recharge', paragraphs: ['Lorsqu’un conducteur rencontre une difficulté, il cherche d’abord une explication claire et un interlocuteur. Selon les informations et les canaux disponibles, une première réponse peut orienter la demande ; une personne reste nécessaire pour les situations particulières.', 'Nous partageons ici une actualité de participation, et non une preuve chiffrée de performance ou la description d’intégrations techniques déjà vérifiées.'] },
        { heading: 'Source', paragraphs: ['Fiche publique du Start-up Award : intercharge-network-conference.com/startups/ev24-by-ask-innovation. Le statut et les résultats éventuels du concours ne sont pas revendiqués dans cet article.'] },
      ],
    },
    en: {
      title: 'ASK Innovation at ICNC26: discussing driver support',
      excerpt: 'EV24 by Ask Innovation appears on the official ICNC26 Start-up Award page focused on electric mobility.',
      category: 'Company news',
      sections: [
        { heading: 'A documented presence at ICNC26', paragraphs: ['ICNC26 brings together the EV charging industry in Berlin. The event’s official Start-up Award page lists EV24 by Ask Innovation among the participating projects. ASK Innovation has also described its participation in the conference on its LinkedIn channel.', 'The event is an opportunity to discuss support for EV drivers with people working in charging. Being listed does not mean winning the award or being selected as a finalist.'] },
        { heading: 'Support is part of the charging journey', paragraphs: ['When a driver runs into a problem, they need clear guidance and someone to contact. Depending on available information and channels, an initial answer can guide the request; individual situations may still need a person.', 'This is a participation update, not a numerical performance claim or confirmation of particular technical integrations.'] },
        { heading: 'Source', paragraphs: ['Public Start-up Award profile: intercharge-network-conference.com/startups/ev24-by-ask-innovation. This article does not claim a particular competition result.'] },
      ],
    },
  },
  {
    slug: 'ask-innovation-microsoft-for-startups', publishedAt: '2026-10-09T07:00:00.000Z',
    originalSource: 'https://www.ask-innovation.com/microsoft-for-startups-ask-innovation-2/',
    fr: {
      title: 'ASK Innovation annonce rejoindre Microsoft for Startups',
      excerpt: 'Retour sur l’annonce publiée par ASK Innovation en septembre 2026 concernant son intégration au programme Microsoft for Startups.',
      category: 'Actualités',
      sections: [
        { heading: 'Une annonce de l’équipe', paragraphs: ['Le 25 septembre 2026, ASK Innovation annonçait sur son précédent blog son intégration au programme Microsoft for Startups. Cette actualité s’inscrit dans le développement de ses projets autour de l’intelligence artificielle et de l’assistance client.', 'Nous republions cette information sous une forme plus concise. Elle ne constitue pas une certification du produit, une annonce de partenariat commercial exclusif ni une validation par Microsoft des résultats d’ASK Innovation.'] },
        { heading: 'Ce que nous voulons continuer à construire', paragraphs: ['Notre priorité reste de rendre les réponses utiles accessibles par la voix et la messagerie, à partir des informations fournies par chaque organisation, avec un relais vers les équipes lorsque la situation le nécessite.', 'Les fonctionnalités disponibles et les conditions de déploiement doivent être précisées pour chaque projet. Nous ne présentons pas l’accès à un programme d’accompagnement comme une garantie de performance pour les clients.'] },
        { heading: 'Publication initiale', paragraphs: ['Annonce publiée le 25 septembre 2026 sur l’ancien blog d’ASK Innovation. Les ressources, crédits éventuels et étapes du programme ne sont pas détaillés ici.'] },
      ],
    },
    en: {
      title: 'ASK Innovation announces Microsoft for Startups participation',
      excerpt: 'A concise update based on ASK Innovation’s September 2026 announcement about joining Microsoft for Startups.',
      category: 'Company news',
      sections: [
        { heading: 'An announcement from the team', paragraphs: ['On 25 September 2026, ASK Innovation announced on its former blog that it had joined the Microsoft for Startups programme. The update forms part of the company’s work on AI and customer assistance.', 'We are republishing the news in a shorter form. Participation is not a product certification, an exclusive commercial partnership or validation by Microsoft of ASK Innovation’s results.'] },
        { heading: 'The work ahead', paragraphs: ['Our focus remains making useful answers accessible through voice and messaging, using information supplied by each organization and bringing in the team when a request needs a person.', 'Available features and deployment terms must be agreed for each project. Participation in a startup programme is not a performance guarantee for customers.'] },
        { heading: 'Original announcement', paragraphs: ['Published on 25 September 2026 on ASK Innovation’s previous blog. Any programme resources, credits or milestones are outside the scope of this article.'] },
      ],
    },
  },
  {
    slug: 'ask-innovation-sqy-cub', publishedAt: '2026-10-09T06:00:00.000Z',
    originalSource: 'https://www.ask-innovation.com/ask-innovation-rejoint-la-nouvelle-promotion-de-lincubateur-sqy-cub/',
    fr: {
      title: 'ASK Innovation annonce intégrer une promotion de SQY Cub',
      excerpt: 'ASK Innovation avait annoncé en septembre 2026 rejoindre une promotion de l’incubateur SQY Cub à Saint-Quentin-en-Yvelines.',
      category: 'Actualités',
      sections: [
        { heading: 'Un ancrage dans l’écosystème local', paragraphs: ['Le 24 septembre 2026, ASK Innovation annonçait sur son précédent blog rejoindre une promotion accompagnée par SQY Cub. L’incubateur de Saint-Quentin-en-Yvelines présente des programmes destinés aux jeunes entreprises et aux projets innovants.', 'Cette annonce décrit une étape du parcours de l’équipe. Elle n’implique ni prix remporté, ni soutien financier, ni résultat commercial pour les clients.'] },
        { heading: 'Faire avancer des usages concrets', paragraphs: ['Les échanges avec d’autres équipes et entrepreneurs sont l’occasion de confronter une idée simple au terrain : une assistance IA doit répondre à des questions utiles et savoir laisser la main à une personne quand c’est nécessaire.', 'Nous continuerons à présenter les avancées de nos services à partir de fonctionnalités et de déploiements vérifiés, sans attribuer de résultats à l’accompagnement de l’incubateur.'] },
        { heading: 'Publication initiale', paragraphs: ['Annonce publiée le 24 septembre 2026 sur l’ancien blog d’ASK Innovation. Pour découvrir SQY Cub, consultez la présentation publique de l’incubateur sur le site de Saint-Quentin-en-Yvelines.'] },
      ],
    },
    en: {
      title: 'ASK Innovation announces its place in a SQY Cub cohort',
      excerpt: 'ASK Innovation announced in September 2026 that it had joined a cohort supported by the SQY Cub incubator.',
      category: 'Company news',
      sections: [
        { heading: 'Part of the local ecosystem', paragraphs: ['On 24 September 2026, ASK Innovation announced on its former blog that it had joined a SQY Cub cohort. The Saint-Quentin-en-Yvelines incubator describes programmes for young companies and innovative projects.', 'This is an update about the team’s journey. It does not imply an award, funding or a commercial outcome for customers.'] },
        { heading: 'Working on practical uses', paragraphs: ['Talking with other teams and founders is an opportunity to test a simple idea against reality: AI assistance should answer useful questions and know when to let a person take over.', 'We will continue to describe our services through verified features and deployments, without attributing results to participation in an incubator.'] },
        { heading: 'Original announcement', paragraphs: ['Published on 24 September 2026 on ASK Innovation’s previous blog. SQY Cub’s programmes are described on the public Saint-Quentin-en-Yvelines website.'] },
      ],
    },
  },
]

type LexicalNode = { type: string; version: number; [key: string]: unknown }
const text = (value: string): LexicalNode => ({ type: 'text', version: 1, detail: 0, format: 0, mode: 'normal', style: '', text: value })
const element = (type: string, children: LexicalNode[], extra: Record<string, unknown> = {}) => ({ type, version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children, ...extra })

export function editorialBody(copy: ArticleCopy) {
  return { root: element('root', copy.sections.flatMap((section) => [
    element('heading', [text(section.heading)], { tag: 'h2' }),
    ...section.paragraphs.map((paragraph) => element('paragraph', [text(paragraph)])),
    ...(section.items?.length ? [element('list', section.items.map((item) => element('listitem', [text(item)], { value: 1 })), { listType: 'bullet', start: 1, tag: 'ul' })] : []),
  ])) }
}
