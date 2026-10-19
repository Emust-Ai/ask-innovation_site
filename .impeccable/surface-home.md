# Home and public site

Mode: Persuade. Audience: mixed evaluation audience. Primary path: understand the product, explore it, then book a demo. Proof: component-based product UI and approved customer logos.

## Direction contract

**THESIS:** Every customer conversation has a clear next step. A tangible question moves from first contact to a useful answer and human follow-up.

**OWN-WORLD:** Dark mode with neon mint, cyan, and violet. Near-black and slate fields, broad display lettering, clean reading type, spatial product scenes, and precise interface detail. This explicit user choice replaces the earlier light/mineral/petrol palette. DESIGN.md records the current tokens.

**STORY:** See calls and messages converge, inspect an illustrative exchange, understand the scope and handoff, explore the dashboard and product, browse sectors and articles, then book or write.

**FIRST VIEWPORT:** Direct navigation above a full-screen split stage. The headline and product/demo actions occupy the left; a production-structured dashboard and foreground conversation occupy the right. Mobile stacks the composition under two rows of direct navigation. Main sections use full-screen pacing; there is no below-fold teaser requirement.

**FORM:** Product-led editorial stage with one persistent dashboard and an orchestrated conversation. Historical seed status: seed: none (unavailable), because the earlier skill engine download failed. No new seed or approved comp was produced for this revision; the explicit dark/neon, dashboard-reference, navigation, article, footer, and full-screen user pins carry direction.

**REFERENCE FIDELITY:** Recreate the supplied dashboard screenshot’s workspace rail, conversation list, central thread/composer, and right inspector in the same order and 20.6% / 22.3% / 36% / 21.1% proportions. Dark colors are the requested adaptation. Names, contact information, counters, and messages are fictional. Reuse the same AskDashboard component in the animated hero and interactive workspace. The hero version is inert; the larger version supports conversation selection, local composition, resolve, Contact, and Summary.

**MOTION PRIORITY:** The user ranks animation first. Aircall supplies product clarity and a persistent interface with foreground states; Lusion supplies spatial depth and fluid pacing. ASK unfolds a message, AI answer, human handoff, and unified dashboard over four hero states. Six channel labels converge around the hero dashboard. A native sticky journey covers first contact, response, and human handoff. The overview unfolds example replies, a visual channel network routes messages into one inbox, the workspace tilts into focus, and the closing ASK mark separates and reassembles in depth. Preserve manual selection, resume, offscreen/document visibility pause, global pause, and reduced motion. No wheel interception or continuous decorative scroll line.

**LAYOUT:** Main desktop home sections have a minimum height of 100svh. The eligible journey uses 280svh with a 100svh sticky stage; eligible mobile uses 270svh. The desktop close/footer pair is 640px + 260px at a 900px viewport. At 390 × 844, the hero and close/footer each fit one intended screen. The mobile interactive dashboard is 720px high, with a horizontal contact strip and visible compact Contact or Summary; its surrounding section may grow for readable copy and controls.

**NAVIGATION AND ENDING:** Product and Sectors are dropdowns with three real destinations plus Discover all; the language dropdown lists Français and English. About, Plans, and Journal remain direct links, with the second mobile header row preserved. No Menu button. The team page is not shown publicly: its route, links and sitemap entry are removed, while CMS records are retained. The compact footer preserves brand, contact and legal information. Keep legal links unobscured by the icon-only 36px motion button positioned 12px from the bottom/right. The closing artwork is a dimensional assembly of the actual ASK mark, replacing the outline speech bubble and orbits.

**ARTICLES AND ASSETS:** Journal cards show an image before metadata and title. Use a CMS cover when its URL, rightsConfirmed, and alt are present; otherwise use authored geometric SVG artwork from public/journal. Preserve approved customer logos from public/trust-logos in their original colors: monochrome filters erase internal detail in Éoliberty and WattzHub. Existing sector image provenance is unchanged. Channel marks come from Simple Icons with provenance in public/channel-logos/README.md; calls, SMS and web use Lucide. No invented metrics, testimonials, integrations, or photographic claims for diagrams.

**FOLLOW-UP SCENES:** The formerly empty overview now has a split composition with an animated illustrative transcript: WhatsApp opening hours, web order tracking guidance, then voice handoff. Replies unfold in mint or violet over 8s cycles. The channel text marquee is replaced with six channel icons connected to a compact inbox; selecting a channel changes the sample conversation, and calls display a waveform. A 5s automatic cycle can be resumed after manual selection. Both scenes respect global pause, document visibility, offscreen state and reduced motion.

**PERFORMANCE:** Editorial content stays server rendered. Cache scroll geometry on resize and schedule one frame per scroll update. Use CSS transforms and opacity, with bounded blur only on the departing question. No added animation dependency or canvas download.

## Evidence and finish record

The final implementation is documented in DESIGN.md and .impeccable/design.json. Sources: redesign-night.css (final override authority), dashboard.css, redesign.css, redesign-motion.css, AskDashboard, hero/flow/motion/home components, shared header/footer, and article-cover selection.

Review evidence lives in .impeccable/review/night-*.jpg and night-finish-review.md. The final scoped review in night-finish-verdict.md returned ship for the three scored fixes: mobile Contact content, stale-focus resume, and footer-link overlap. Refreshed desktop/mobile captures show the completed interface and mobile footer; runtime evidence confirms resumed stage progression and no legal-link overlap. This document does not claim a still-image review proves continuous motion quality.

Two inherited cascade conflicts found during documentation are also resolved in redesign-motion.css: the handoff state no longer supplies a light device background, so the night device surface remains active; in-view statement emphasis now uses var(--ask-acid), preserving the current mint token. Source and browser verification confirm both changes. TypeScript, the production webpack build, and final recaptures passed. Main homepage desktop/mobile behavior and selected product/pricing routes were checked; no all-route or Lighthouse score certification is claimed.

The earlier night-detector.json reports 308 advisories (232 color, 66 type, 10 radius) against the superseded system and zero primary findings. Those results are historical pre-refresh evidence. The new system is extracted from reused live rules; old declarations, unused selectors, and isolated legacy values are not blanket-approved or promoted to tokens to silence a detector.

The follow-up revision passed the production build and TypeScript check. Browser checks covered the new overview and channel scenes at desktop/mobile sizes, manual selection/resume and automatic progression, closing motion/global pause, product/sector dropdown lists, Escape dismissal, language switching, and a product section destination. No browser console errors were captured. The removed team routes show the framework not-found content with noindex (Next streams these responses with HTTP 200); they are absent from public links and the sitemap. Follow-up screenshots are saved as review/showcase-*.jpg. This is a scoped verification, not a new full-site design review.
