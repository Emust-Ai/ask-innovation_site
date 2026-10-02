# Ask Innovation — pre-launch legal and privacy review

**Status: draft, not legal advice. Reviewed against the site code on 2026-10-02. Do not treat this as a compliance certification.** Ask Innovation sells to businesses **and consumers**. A qualified French legal professional should review the final legal identity, consumer sales process, contracts and data processing before launch.

## Launch blockers — confirm these facts

- [ ] Complete `LEGAL_*` settings in the server environment: exact legal name and form, registered address, capital, SIREN/RCS, VAT number, publication director, telephone, web host's name/address/phone, consumer mediator, and contact/privacy address. The existing website has shown different phone numbers; verify the current one. A city/region is not a registered-office address. Keep `LEGAL_PAGES_APPROVED=false` until the facts and text are reviewed.
- [ ] Select and implement a documented retention period for contact inquiries. **No automatic deletion is active.** Existing form records remain in the database until a policy and deletion process are agreed. Determine technical-log and account retention with the real hosting provider.
- [ ] Finalize consumer CGV **before any B2C sale**, with service scope, total price and taxes, payment, delivery/performance, subscription/cancellation, statutory withdrawal, statutory remedies and a consumer mediator. The website terms page is *not* a substitute for consumer CGV. No payment/checkout exists in this code today.
- [ ] Confirm the real controller/processor split for client voice and messaging products, call-recording lawful basis, caller and agent notices at the start of interaction, purpose, opt-out or alternative route, limited retention, access controls, DPA/subprocessors, and any DPIA for high-risk processing. These product data flows are **outside this marketing website** and are not made compliant by its privacy page.
- [ ] Ensure people are clearly told when they interact with an AI voice agent or chatbot. Assess the EU AI Act Article 50 transparency duties applicable since August 2026 and verify the actual product UI and call scripts, not only this marketing site. If any deployment handles medical information, assess GDPR Article 9 special-category data and whether a DPIA is required.
- [ ] If the voice system is used for outbound sales calls or automated telemarketing to consumers, obtain specific French legal advice on the consent requirements in force since August 2026; do not treat a contact-form enquiry as consent to marketing calls.
- [ ] Confirm the AI provider's legal entity, processing region, data retention/training terms, and any international transfer safeguards. This matters if visitors accidentally submit personal data to the specialty finder, and for customer conversation data used in product deployments.
- [ ] Review all user-uploaded media licences and required attribution before checking **rights confirmed** in the admin. One existing upload has not been verified and is now hidden from public pages and the public media endpoint. Do not assume a downloaded image is free to use. Check blog text, team photos, logos and testimonials separately before publishing.
- [ ] Audit existing `Site pages`, Posts and Specialty pages content for claims about uptime, accuracy, savings, bookings, integrations, privacy/security and conversion rates. This code softened some defaults, but CMS-authored copy and historic generated pages are still editable. Generated pages are accessible to visitors but set to **noindex** until editorial review.

## Audit of the marketing site implementation

| Area | Current state | Action / caveat |
| --- | --- | --- |
| Public tracking | No Google Analytics, advertising pixel, session replay or tracking SDK in the reviewed code. No automatic social/video/booking iframe. | Recheck production hosting, tag manager and any new embeds. If non-exempt trackers are added, block them before consent and provide equally easy accept/refuse and withdrawal controls. |
| Fonts | DM Sans and Space Grotesk are served locally. Licences are in `public/licenses/`. | No Google Fonts request is made by the public site. Additional Arabic font work is needed if Arabic is launched. |
| External services | Outlook booking and LinkedIn are **links**; they load only after a visitor clicks. The AI provider is called server-side for a new generic specialty. | Confirm service providers' terms, processing region and privacy notices. Third-party sites set their own cookies after navigation. |
| Cookies | The public page set no cookie in the local production test. The admin uses authentication/session cookies. | No public cookie consent banner is warranted **for this code as it stands**. Verify actual cookie names, lifetimes, preference storage and hosting/CDN behavior in production. Do not add optional trackers without revisiting consent. |
| Contact form | Now collects name, email and message; no optional company field or newsletter sign-up. It requires an acknowledgement linked to the privacy page, validates on the server, has a honeypot and a basic per-process rate limit. | The acknowledgement is not a marketing opt-in and is not used as a substitute for choosing a GDPR lawful basis. Decide retention. Add a shared rate limiter / bot protection before high traffic. Older records may still contain a company name. |
| Specialty finder | Input is limited to a generic trade/sector, with a warning and acknowledgement that new text may be sent to an AI provider and publicly displayed. Known equivalent sectors reuse cached pages. | Filtering cannot reliably detect all names or sensitive data. Add moderation/deletion procedures. New AI calls cost money; the rate limit is process-local and can be bypassed at scale. |
| Uploaded images | Media requires alt text and a rights confirmation field. Unconfirmed images are not shown in blog/team pages and public media requests are denied. | A checkbox is not proof of ownership. Keep licences, releases and attribution requirements on file. |
| Reviews | No testimonial/review is rendered on public pages at present. | If enabled later, require real customers' permission, accurate attribution and substantiation; do not use fabricated reviews. |
| Accessibility | Skip link, keyboard focus styles, native form labels/checkboxes, visible action labels and descriptive image/illustration names were added. Automated Lighthouse checks were used. | Automated tests cannot certify WCAG/RGAA. Test keyboard-only navigation, zoom, screen readers and error states manually. Determine whether Article 47/RGAA or EU accessibility rules apply to the actual company/service. |
| Hosting/security | Local SQLite and local media files are used for development; the site's contact records and admin live there. | Use persistent production database/storage, a strong stable `PAYLOAD_SECRET`, backups, restricted admin access, TLS and documented incident response. The current per-process abuse limits are not a production-wide control. |

## Relevant French/EU guidance consulted

- [Mandatory legal information for a company website — Service Public](https://entreprendre.service-public.fr/vosdroits/F37351)
- [RGPD transparency (Article 13) — CNIL](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3)
- [CNIL practical guidance for a brochure/contact website](https://www.cnil.fr/fr/rgpd-en-pratique-communiquer-en-ligne)
- [CNIL cookie and tracker rules](https://cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite)
- [CNIL guidance on telling callers about recording](https://www.cnil.fr/fr/cnil-direct/question/enregistrement-ou-ecoute-des-conversations-telephoniques-faut-il-informer-ses)
- [CNIL on electronic and telephone marketing opt-in/opt-out](https://www.cnil.fr/fr/cnil-direct/question/opt-opt-out-ca-veut-dire-quoi)
- [CNIL on retention periods](https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees)
- [Distance-sale withdrawal rights for consumers — Service Public](https://www.service-public.fr/particuliers/vosdroits/F10485)
- [E-commerce obligations — Service Public](https://entreprendre.service-public.fr/vosdroits/F23455)
- [EU AI Act transparency rules — EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng)
- [Accessibility of certain products and services since June 2025 — DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/professionnels-vos-produits-et-services-doivent-etre-conformes-la-directive-accessibilite)
- [French online accessibility threshold for large companies — Légifrance](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038811937)

This file is a technical/compliance checklist, not a substitute for a legal opinion or a full audit of the hosted production environment and the separate voice/chat products.
