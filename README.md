# Ask Innovation website

A bilingual Ask Innovation website built with Next.js and Payload CMS. The public site is available at `/fr` and `/en`; the content admin is at `/admin`.

## Run locally

1. Install Node.js 20.9+ and run `npm install --legacy-peer-deps`.
2. Copy `.env.example` to `.env.local`. Set a long, random `PAYLOAD_SECRET`. The default `DATABASE_URL` points to a local SQLite file.
3. On a **new, empty database only**, run `npm run db:init` once to create the schema. This also creates the five bilingual legal drafts and the curated bilingual blog articles in the CMS. Existing local databases do not need this step.
4. Run `npm run dev` and visit `http://localhost:3000/fr`.
5. Open `http://localhost:3000/admin` and create the first editor account.

### Lighthouse checks

Run `npm run preview:production` to build and serve the optimized site at
`http://127.0.0.1:3001/fr`. This uses a separate `.next-production` directory.
Run Lighthouse against that URL in a browser profile with extensions disabled.
Development builds include debugging tools and unminified bundles that affect scores.
Use the same viewport and throttling settings when comparing reports. Check the hero
through all five stages and the pinned handoff section as well as the initial load.

The public site has built-in French and English copy, so it works before any CMS records are created. Use the **Website** editors for Homepage, About, Pricing, and Métiers. Use **Site pages** for the remaining page heroes and the homepage's search title/description. The admin also manages posts, images, team members, testimonials, FAQs and contact inquiries.

## Editing homepage text

Open `/admin/globals/homepage`, choose **FR** or **EN**, edit the relevant section, then **Save**. Saves update that language on the next page load. The editor covers section headings, paragraphs, button labels, animated examples, dashboard conversations/summaries, and tool-search wording. Text is grouped under **Page sections**, **Animated examples**, **Dashboard demo**, and **Voice notice**. Links, images, layout, and animation behavior stay in code; article content stays under **Posts**.

Fields start with the current site wording. Clear a field to restore its original wording in that language. The opening headline has three separately editable lines plus an optional full-headline override. Up to 25 saved versions are retained; restoring a version restores the homepage snapshot across languages. Only admins can save or restore homepage text. French and English are edited independently, with no automatic homepage translation.

For an existing **local SQLite** database, run `npm run setup:homepage-cms` once before starting the updated app. It creates a dated backup, adds the homepage tables and document-lock column, and initializes missing locales without replacing existing edits. Existing homepage hero overrides are carried forward. The command can be rerun safely. Initialize a new database with `npm run db:init` first. Managed/remote databases need the equivalent reviewed additive migration from `src/migrations/homepage-schema.ts` and a database backup; the setup script intentionally handles local files only.

`npm run test:homepage-cms` checks the additive schema, localized saves, partial updates, blank fallbacks, access control, and version restoration in an isolated in-memory SQLite database. It uses the test runner's force-exit option because Payload dependencies retain background handles after database cleanup.

## About, Pricing, and Métiers text

The **Website** group also has three plain-text editors:

- **About / À propos** (`/admin/globals/about-page`): hero, approach, principles, and closing invitation.
- **Pricing / Tarifs** (`/admin/globals/pricing-page`): hero, section labels, plan names, displayed prices, descriptions, features (one per line), pricing note, default FAQs, and closing invitation. Custom FAQ records still take priority and are edited under **FAQs**; the four default answers apply when there are no custom records. Pricing changes affect the displayed copy, not plan IDs, contact destinations, or any billing service.
- **Métiers / Sectors** (`/admin/globals/sectors-page`): directory and shared wording in the first tab; all 20 individual sectors in the second. Each sector has its name, directory description, introduction, daily-work paragraph, and three sample questions. Shared labels apply across sector detail pages. `{sector}` and `{count}` tokens insert the current sector name and sector count. Existing URLs, illustrations, and regulated-sector classifications stay in code.

Select **FR** or **EN** and save. Empty fields fall back to their original wording. These editors keep up to 25 saved versions; restoring a version restores both languages from that snapshot. Updated hero text also supplies the corresponding page's search title and description. Existing **Site pages** values are migrated once, after which these Website editors are authoritative for About, Pricing, and the sector directory.

The edited pages remain server rendered. A small hydration boundary lets their existing scroll reveals start after the page content is ready, preventing the shared animation observer from changing attributes during hydration.

Run `npm run setup:content-pages-cms` on an existing local SQLite database before starting the updated app. It makes a dated database backup, adds only the new tables/required document-lock column, and seeds only missing locales while preserving prior hero edits. Re-running it keeps existing edits. Remote databases need the equivalent additive migration in `src/migrations/content-pages-schema.ts` through the deployment's normal migration process. `npm run test:content-pages-cms` verifies field editability, permissions, French/English separation, partial saves, version restoration, and unchanged sector/plan defaults.

## Publishing by API

Payload provides CRUD endpoints at `/api/posts`. Your first account at `/admin/create-first-user` is a human admin account: enter your email and password; no API key is needed there. Create a dedicated account under **API clients** in the admin, choose its **Role**, and save. Use **Generate New API Key** and copy the generated key. **Blog publisher** is the default: it can publish posts and manage media, but cannot edit website text or accounts. **Admin** grants full CMS API access, including website text, accounts, and other API clients. Only admins can create API clients or change their role; existing clients keep their current role.

Send `Authorization: api-clients API-Key YOUR_KEY` with requests. For example, use `POST /api/globals/homepage?locale=en` with a JSON body such as `{ "hero_your_customer": "Your customer hub" }` to update homepage text using an admin key. Keep admin keys in server-side secrets or your automation tool's credential store. Use **Revoke API Key** to revoke access. API clients use key authentication, not email/password login. `npm run test:api-clients` verifies key authentication, admin access to website editors, publisher restrictions, and revocation in an isolated in-memory database.

A post can also be edited in the admin afterward. The `slug` is shared by all languages; `title`, `excerpt`, `body`, category and SEO fields are localized.

The public site only shows published posts. Add a title for each language or configure automatic translation. Six bilingual posts are seeded on a database with the Posts schema: two carefully rewritten from themes on the earlier Ask Innovation blog, one original checklist and three factual company updates (ICNC26, Microsoft for Startups, SQY Cub). See `docs/BLOG_SOURCES.md` for source URLs and verification limits. Seeding skips existing slugs and never overwrites CMS edits; unpublish rather than delete a seeded post if you want it to stay off the site across restarts. `npx tsx scripts/seed-blog-posts.ts` can be run manually to retry after a database migration.

## AI translations

Translation is **not enabled until a provider is configured**. Keep API keys in server-side environment variables (`.env.local` locally, or your host's secret settings), not in the browser or a public CMS field.

**Option A: Azure Translator.** Create a Translator resource in the Azure portal. The F0 tier currently includes up to 2 million characters of standard text translation per month. Set:

```
AZURE_TRANSLATOR_KEY=...
AZURE_TRANSLATOR_REGION=... # only required for regional or multi-service resources
```

The global endpoint is used by default; use `AZURE_TRANSLATOR_ENDPOINT` if Azure supplies a custom endpoint. This translates article text, titles, summaries and SEO fields while preserving rich-text formatting and links. Check the translated copy before relying on it for public marketing claims.

**Option B: an OpenAI-compatible model (including an Azure OpenAI v1 deployment).** Set:

```
AI_TRANSLATION_BASE_URL=https://your-openai-compatible-provider.example/v1
AI_TRANSLATION_API_KEY=...
AI_TRANSLATION_MODEL=...
```

For Azure OpenAI v1, the base URL is `https://YOUR-RESOURCE.openai.azure.com/openai/v1` and the model is your deployment name. If the endpoint requires the `api-key` header, also set `AI_TRANSLATION_AUTH_HEADER=api-key`. The provider must support `/chat/completions` with JSON output (`response_format: {type: 'json_object'}`). If both providers are configured, Azure Translator takes priority.

Once configured, saving a **published French** post in the admin translates its missing English fields. This also works for posts that were published before the provider was set up: open the French version and save it again. Existing English editorial changes are not overwritten. Translation failures are logged and do not block the source publication. A production editorial workflow should add a review/translation status and background jobs if translation volume or provider latency increases.

## Adding a language

Add the language to `src/lib/i18n.ts`, translate its UI dictionary, page defaults in `src/lib/content.ts`, feature catalogue in `src/lib/features-content.ts`, and the editorial section copy in the page components, then restart/deploy. Payload's locale list and SEO language links are derived from the same registry. Page heroes and articles can then be managed in that locale in the admin. Right-to-left direction is supported by the layout and logical CSS properties; a new right-to-left language still needs visual QA and an appropriate font. Adding a locale is not zero-code yet: body copy beyond the editable page heroes is currently authored in the page components.

## Deployment notes

The default SQLite file and local `media-storage` directory are for development or a persistent single-server deployment. Uploaded files are kept **outside `public/`** so unverified media cannot bypass CMS access rules through direct static URLs. **Do not deploy this configuration to an ephemeral/serverless filesystem.** Before production on Vercel or similar, connect a persistent database (for example a managed libSQL/Turso database using `DATABASE_URL` and its auth token), use persistent object storage for uploads with equivalent access controls, add migrations, and configure your site URL and secrets. Set up SMTP or a notification integration if contact inquiries should trigger email; submissions are currently stored in the admin and their retention period must be decided.

The existing site's demo booking and LinkedIn destinations are preserved. The old external legal links and several dead/placeholder destinations have been replaced with local routes; the legal documents are drafts pending review.

The brand mark is available as a transparent vector at `public/ask-innovation-mark.svg`. Header and footer use the same paths with theme-aware colors; the browser icon uses the mark on a dark tile.

## Legal pages in the CMS

Admins can edit **Legal documents** at `/admin/collections/legal-documents`: privacy policy, website terms, legal notice, cookies, and withdrawal/refunds. The five bilingual drafts appear automatically when Payload starts **after the database schema exists**. Select FR or EN in the admin's language selector, edit the title, introduction and formatted body, then save as a draft or publish. Existing edits and published documents are never replaced by the defaults. Published content for a locale appears on its public page; a missing/unpublished translation falls back to the built-in draft for that locale. The legal draft warning and noindex remain controlled by verified `LEGAL_*` settings and `LEGAL_PAGES_APPROVED`—CMS publishing alone is **not** legal sign-off.

For an existing persistent database without the `legal-documents` tables, back it up and apply the Payload schema in a controlled migration **before** starting the new site version. Starting the CMS then seeds only missing drafts; `npx tsx scripts/seed-legal-documents.ts` can be run manually if you need to retry. This does not create missing database tables by itself. Legal copy is **not** automatically machine-translated; a qualified reviewer should approve each language.

## Métiers / Sectors directory

The public navigation now leads to `/fr/metiers` and `/en/sectors`, with original Ask Innovation content for 20 industry categories, including camping, and three illustrative customer questions on each page. The categories are common industry names; descriptions, examples and artwork are original to this site. Legacy solution and product URLs redirect to the sector directory instead of breaking. AI specialty generation code and saved pages are preserved for later use.

The public specialty finder is currently hidden via `specialtyExplorerEnabled` in `src/lib/features.ts`. Turn it on there to restore the homepage, sector-directory, and saved-specialty-page form sections; its existing API and saved pages have not been removed.

The homepage uses the **Connection** experience: a fixed studio palette, a scroll-drawn line, a film that expands as you scroll, and a bilingual conversation preview with three selectable examples. The preview runs locally; it does not send messages or call an AI model. CMS hero overrides and published blog posts remain supported. The live voice-assistant test number is a separate click-to-call link. The multichannel inbox simulation remains on the features page.

Chapter links use native smooth scrolling for intentional jumps. Ordinary scrolling is unchanged. The scroll drawing sleeps at rest; the film pauses outside the viewport, behind dialogs, in background tabs, and when global motion is paused. Reduced motion and data saving disable film autoplay; a visitor may explicitly choose to play it. The searchable connector directory lists possibilities to assess for a project, rather than claiming every catalog entry is an existing ASK integration.

The bilingual `/fr/fonctionnalites` and `/en/features` pages group the capabilities currently described for Ask Innovation: enabled communication channels, answers grounded in supplied information, human handoff, call follow-up, and the workspace. The interactive inbox there is also a simulation. These pages deliberately do not claim unverified automation, SLA, audit logging, SSO, granular roles, agent-capacity controls, additional channels or certifications. Listed prices count **chat** conversations; voice scope and pricing must be confirmed separately.

Each curated sector has a distinct, AI-generated editorial illustration stored in `public/industries/`, used on both its directory card and detail page. The healthcare scene depicts general front-desk guidance, not medical advice. Card art is decorative alongside the card title; detail illustrations have localized alt text and a disclosure caption. These are served locally, with no third-party image requests at runtime. `scripts/generate-industry-images.ps1` contains the prompts for the additional sectors, including camping; it uses `AI_IMAGE_API_KEY` and `AI_IMAGE_URL` from the ignored `.env` and skips existing files (generation incurs Azure usage charges). The three originally approved concepts remain in `public/industry-concepts/`.
The reviewed contact sheet is `docs/INDUSTRY_ART_REVIEW.jpg`; regenerate it locally with `node scripts/preview-industry-images.mjs`.

## Legal and privacy pre-launch checklist

Read `docs/COMPLIANCE_REVIEW.md` before deploying. The bilingual legal notice, privacy policy, website terms, cookie policy and withdrawal/refunds page are **drafts**. They are visible for review but not indexed while verified French company/host details, the contact retention period, consumer mediator and legal sign-off remain outstanding. Fill the `LEGAL_*` variables in `.env.example` with verified information and seek qualified French legal review before setting `LEGAL_PAGES_APPROVED=true`.

The current public code has no analytics, ad pixels or third-party embeds, so it does not show a misleading cookie-consent banner. Admin login cookies are essential. Fonts are self-hosted under the SIL OFL licences in `public/licenses/`; booking and social links load only when clicked. If any optional tracker or embed is added later, reassess and block it until appropriate consent. New contact submissions request only name, email and message and require a privacy-notice acknowledgement; this is **not** a marketing opt-in. Uploaded images need verified publication rights and descriptive alt text before they appear publicly. Existing unverified images have not been deleted.

## Personalized specialty pages

The homepage and Solutions page include a specialty finder. A visitor enters their trade or industry, and the site checks a normalized key (case, accents, and extra spacing are ignored). If a ready page already exists, the saved French or English page opens **without another AI call**. Otherwise, a generative model supplies sector-specific context and conversation topics in both languages in one request; the site combines those with copy grounded in verified Ask Innovation capabilities. The result is saved under **Specialty pages**, and future visitors see that same page. Editors can adjust or remove generated pages in the admin. Concurrent requests for a specialty reuse the same in-progress reservation.

Before creating a page, the finder also checks for close existing specialties. Known cross-language industry terms (such as doctor, medical practice and healthcare) resolve to the oldest saved page in that sector. Newly generated pages can include search aliases in both languages, and conservative typo/token matching catches other near-equivalents. When a match is uncertain, the site does not merge unrelated businesses. Previously generated duplicate pages are kept intact; new searches favor the original page.

This feature needs a **generative model**, not Azure Translator alone. Add `AI_GENERATION_BASE_URL`, `AI_GENERATION_API_KEY`, and `AI_GENERATION_MODEL` to the server-side environment. Azure OpenAI v1 works with `https://YOUR-RESOURCE.openai.azure.com/openai/v1`; use the deployment name as the model and set `AI_GENERATION_AUTH_HEADER=api-key` if needed. If these settings are blank, the site reuses an already configured `AI_TRANSLATION_*` model. Without a model, the form shows a setup message instead of saving fake AI content.

For example, a DeepSeek-V4-Flash deployment on Azure Foundry can be used for **both** translation and page generation. Configure only `AI_TRANSLATION_BASE_URL` (the resource's `/openai/v1` base URL), `AI_TRANSLATION_API_KEY`, `AI_TRANSLATION_MODEL` (your exact deployment name), and `AI_TRANSLATION_AUTH_HEADER=api-key` if your endpoint uses Azure key authentication. Leave the four `AI_GENERATION_*` settings blank. Azure Translator and Azure Foundry model keys are different services; if `AZURE_TRANSLATOR_KEY` is also configured, it takes precedence for blog translation, while the DeepSeek model still handles specialty pages.

The prompt disallows invented statistics, customer references and guarantees, but review public AI-generated copy for brand accuracy. The endpoint has basic input validation and local rate limits; add a shared limiter and bot protection before a high-traffic launch to control API spend across servers.
