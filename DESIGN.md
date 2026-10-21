---
name: "ASK Innovation"
description: "A living conversation on a dark stage with neon signals"
colors:
  night-void: "#090c12"
  night-stage: "#0b1018"
  night-surface: "#0f141d"
  quiet-surface: "#17202a"
  reading-white: "#edf2f8"
  muted-text: "#aab7c8"
  slate-rule: "#303945"
  neon-mint: "#84ffca"
  signal-cyan: "#91dcff"
  human-violet: "#c4a1ff"
  action-ink: "#0b2119"
  mint-hover: "#baffdf"
  field-surface: "#0f1721"
  field-text: "#e9eff7"
  field-rule: "#43526a"
  dashboard-surface: "#10141c"
  dashboard-muted: "#a3adbf"
  dashboard-rule: "#2a303c"
  dashboard-blue: "#79b6ff"
  outgoing-message: "#1d3d5b"
  incoming-message: "#2a2d39"
typography:
  display:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(48px, 4.75vw, 84px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(42px, 4.6vw, 72px)"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(21px, 1.9vw, 29px)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
  dashboard-body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "1.05cqw"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  field: "4px"
  compact: "5px"
  control: "6px"
  screen: "12px"
  dashboard-panel: ".6em"
  dashboard-message: "1em"
spacing:
  compact: "10px"
  control-inline: "22px"
  card-gap: "24px"
  section-inline: "4vw"
  section-inline-mobile: "5vw"
  section-block: "6svh"
  section-block-mobile: "65px"
components:
  button-primary:
    backgroundColor: "{colors.neon-mint}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.mint-hover}"
    textColor: "{colors.action-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "#ecf1f8"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "52px"
  contact-field:
    backgroundColor: "{colors.field-surface}"
    textColor: "{colors.field-text}"
    rounded: "{rounded.field}"
  navigation:
    backgroundColor: "{colors.night-stage}"
    textColor: "#b8c5d6"
    padding: "0 4vw"
    height: "72px"
  channel-chip:
    backgroundColor: "#1b2533"
    textColor: "#dce8f6"
    rounded: "{rounded.control}"
    padding: "9px 11px"
  article-card:
    backgroundColor: "transparent"
    textColor: "{colors.reading-white}"
    typography: "{typography.title}"
  dashboard-message:
    backgroundColor: "{colors.outgoing-message}"
    textColor: "#e6f2ff"
    rounded: "{rounded.dashboard-message}"
    padding: "1em 1.2em"
---

# Design System: ASK Innovation

## Overview

**Creative North Star: "The living conversation"**

The living conversation now unfolds on near-black, slate, and violet-tinted fields. Mint, cyan, and violet give the product states a clear visual identity. Broad display type, actual interface structure, and generous space make an immersive page readable. This records the user-approved dark/neon revision; the earlier mineral/petrol palette is superseded.

Motion is a primary part of the experience. A persistent dashboard, incoming question, AI response, and human handoff move through distinct states. Product clarity follows the Aircall reference; spatial depth and fluid pacing follow the Lusion reference. The shared public French and English routes carry the same type, palette, controls, direct navigation, and compact footer. Home-page choreography and section sequence are documented in .impeccable/surface-home.md.

**Key Characteristics:**

- Dark fields with mint, cyan, and violet state accents.
- Real component-based product UI with clearly fictional demonstration data.
- Full-screen narrative pacing, strong display type, and image-first articles.
- Manual exploration, visible focus, scene controls, and reduced-motion alternatives.

## Colors

The palette is a dark stage with luminous signals. Frontmatter values are normative; the sidecar ramps are derived swatch previews, not additional application colors. Semantic CSS variables on the public-site body resolve to these new values even where their historic variable names remain.

### Primary

- **Neon mint:** primary actions, selected controls, focus, AI foreground replies, and live status.
- **Night void / night stage:** document ground, hero, shared navigation, and footer.
- **Action ink / mint hover:** dark-on-mint button text and the brighter hover state.

### Secondary

- **Signal cyan:** channel and workspace emphasis, with a blue-toned incoming foreground question.
- **Human violet:** human handoff, journey accents, and selected editorial emphasis.
- **Dashboard blue:** the inbox’s selected tab and operational detail; outgoing messages retain a deep blue bubble and incoming messages a neutral slate bubble.

### Neutral

- **Night surface / quiet surface:** shared content and subdued supporting surfaces.
- **Reading white / muted text / slate rule:** reading hierarchy and structural separators.
- **Field surface / field text / field rule:** contact inputs and textareas.
- **Dashboard surface / dashboard muted / dashboard rule:** the dense product interface’s independent neutral scale.

**The Signal Rule.** Use neon to identify a next action, selected state, or conversation role. Keep long reading copy on the light neutral text scale.

## Typography

Display and headings use locally hosted Space Grotesk. Reading copy, controls, and interface text use locally hosted DM Sans. Both use Arial and sans-serif fallbacks. Headings use sentence case, tight spacing, and purposeful line breaks; emphasis changes color within the same face.

- **Display:** the hero uses the frontmatter display role. At widths from 1500px it uses clamp(66px, 4.7vw, 88px); at widths up to 700px it uses clamp(38px, 9.6vw, 62px) with a 1.05 line height.
- **Headline:** sectors and journal use the headline role. Workspace headings use clamp(38px, 3.6vw, 58px); voice uses clamp(42px, 4vw, 66px); statement and closing compositions have larger contextual scales. These are composed roles, not a rigid ratio.
- **Title:** article titles use the frontmatter title role, and become 24px on mobile. Foreground conversation statements use 23px at weight 500.
- **Body:** explanatory text generally uses 14–18px with 1.6–1.7 line heights. The hero paragraph caps at 500px; supporting paragraphs generally cap at 330–470px. The body token describes a common reading role, not every paragraph.
- **Label:** main actions use the label role; hero actions use 12px on desktop. Scene selectors use 11px, reducing to 9px on mobile, within generous clickable areas.
- **Dashboard body:** container-relative type and em dimensions scale the four-column product together. The interactive desktop workspace uses min(.97cqw, 14px); mobile uses 12px. This scale never replaces editorial reading type.

**The Reading Rule.** Keep product explanation and visible controls readable outside the miniature hero dashboard. The dashboard has its own proportional interface scale.

## Layout

The desktop home hero is a split stage with columns in a .92:1.08 ratio, a 3vw gap, and a 1650px maximum content width. The product scene caps at 850px and the interactive workspace at 1500px. Shared gutters are 4vw on desktop and 5vw on mobile. Major home sections use a minimum of 100svh; workspace, sector, and journal fields center their content with 6svh vertical padding. Dense mobile content may grow beyond a viewport to preserve legibility.

Below 1024px the hero stacks and the header stays in normal document flow. The brand and a 44px Menu control form the collapsed header. Opening Menu reveals the navigation, language selector, and demo action; Product and Sectors expand in place. The desktop header is 72px high and positioned at the document top. At 700px, sector and journal cards become horizontally scrollable rows with 88%-width cards and 16px gaps. Desktop journal cards form three equal columns with 24px gaps.

The journey introduction scrolls before a dedicated 280svh track and 100svh sticky stage. Pinning depends on whether the measured content fits, without a width cutoff. All three scenes share grid cells to reserve the tallest copy and conversation. Reduced motion and viewports too short for readable content use manual steps. The close and footer form one intended ending screen: at a 900px desktop height, the close is 640px and footer 260px; mobile uses a close minimum of 100svh minus 340px and a 340px footer minimum.

The full dashboard preserves workspace rail, conversation list, thread/composer, and inspector in 20.6% / 22.3% / 36% / 21.1% columns. The desktop workspace dashboard is 60svh high with a 720px maximum. Below 700px it is 720px high with a horizontal contact strip, conversation/composer, and compact inspector stacked vertically. Contact and Summary each expose useful content. The hero keeps the miniature four-column view as an inert visual artifact.

## Elevation & Depth

**The Product Depth Rule.** Use perspective and diffuse shadow on product surfaces and foreground conversation layers; ordinary text and article containers stay flat.

The hero window uses a broad downward shadow (0 30px 80px #0009); foreground messages use 0 25px 70px #0009. The journey device uses 0 30px 65px #05030955. The dashboard shell and inner panels rely on tonal separation and thin borders. Fine elliptical outlines, luminous dots, and voice rings are native supporting geometry; the design does not depend on a generic shadowed card grid.

## Shapes

Main actions and channel chips have modest corners using the control radius. The header action and motion control retain the compact radius; contact fields use the field radius. Dashboard shells, foreground message cards, sector images, and article images share the screen radius. Dense dashboard panels and bubbles use proportional em corners so the interface scales as one unit. Avatars, status dots, voice rings, and article arrow controls use circles; framing orbits are ellipses.

## Components

### Buttons and links

Mint-filled actions pair with dark text; outline actions use light text and a muted border. Standard actions have a 52px minimum height and 22px inline padding; desktop hero actions use 18px inline padding. Mobile hero actions share a row with a 46px minimum height. Hover lifts buttons 3px and moves the SVG arrow 3px up and right. Text links retain an underline and a 44px minimum target. Focus uses a 2px mint outline, normally offset 4px; dashboard controls use an inset offset of -2px.

### Navigation and footer

Product and Sectors open compact lists with three real destinations and a final Discover all link. The language selector lists Français and English and marks the current language. About, Plans and Journal remain direct links. Dropdowns dismiss on outside interaction, focus leaving the header, Escape, or selecting a link; Escape restores focus to the trigger. The mobile Menu disclosure contains these links and actions. Product and Sectors expand vertically at full width; Escape closes an open submenu first, then the menu and restores its trigger focus. Team links and the public team route are removed. The footer retains brand, contact, navigation and legal information, with bottom space reserved for the chat launcher.

### Fields and dashboard controls

Contact inputs have dark inset surfaces, a thin slate border, and modest corners. The product composer is a real local textarea with Reply and Private note selection, a send control disabled for empty drafts, and explicit text that nothing will be sent. Conversation selection, resolve state, Contact, and Summary work locally. Desktop assignment selects retain native interaction; compact mobile Contact shows the name and contact details. Dashboard search has a visible no-results state.

### Integration search

The home page includes a full-height connector index after the dashboard. A broad search field and native category selector filter the official local catalog by name and aliases, with six results per page. Tool logos retain their original colors on small neutral light wells for legibility. The index uses a dark blue-green field with mint headings and cyan catalog count; results are separated by fine rules. Short staggered arrivals respect the shared motion preference. The full JSON loads near the viewport; loading, retry, empty, and pagination states reserve result space. Search stays in the browser and works in French and English. Footer branding spells out ASK Innovation and dashboard demo workspaces use MyCompany. Sector detail fields and all example panels follow the dark palette.

### Image-first articles

Each journal card presents an image, compact metadata, then its title. The image uses a 1.38 aspect ratio, the screen radius, and an inset circular arrow at the lower right. Cards stay flat and borderless; image hover scales to 1.045 over .8s. A rights-confirmed CMS cover with alt text takes priority. Otherwise the authored geometric SVG covers in public/journal are chosen by article subject and use empty alt text as decorative images. Do not treat those drawings as photographic evidence.

### Conversation scene and journey

The hero reuses the production-structured dashboard behind four foreground states: incoming message, AI answer, human handoff, and unified workspace. All six configured channel types appear in the final state. Automatic states last 5200ms; principal transforms take 700–1000ms with cubic-bezier(.16,1,.3,1), and channel arrivals stagger by 45ms. The departing question has a bounded 3px blur. The miniature dashboard is inert and hidden from assistive technology; external scene controls and the visible sample-data caption carry its meaning.

Selecting a hero state pauses autoplay. Resume clears the manual and stale-focus pause flags; current document visibility and reduced motion still control playback. Keyboard focus inside the scene pauses autoplay. The floating global animation control was removed at the user’s request on 2026-10-19. Scene selection/resume, offscreen pausing, and system reduced motion remain.

The three-step journey supports Left/Right, Home, and End. In pinned layouts a deliberate tab selection updates native scroll to the corresponding segment; in other layouts it selects in place. The overview pairs the statement with three illustrative conversations, each running for 8s with a question entrance and unfolding reply. The channel network replaces the text marquee: six recognizable channel icons connect to one inbox and advance every 7.5s, with a waveform for calls. Both scenes support manual selection and resume, and stop when offscreen or hidden. The closing sculpture uses the three actual ASK mark shapes, layered to create depth, with a 13s separation/reassembly and tilt sequence. Reduced motion presents composed static states. Scroll geometry is cached on resize, with one scheduled frame per scroll update. Editorial content remains server rendered.

**The Motion Choice Rule.** Pause automatic motion when the document is hidden, the scene is offscreen, or the visitor selects a scene manually. Reduced motion removes loops and pinning while preserving deliberate manual exploration.

## Do's and Don'ts

### Do:

- **Do** use the current dark surfaces with mint, cyan, and violet emphasis.
- **Do** show concrete questions, responses, and human handoff with explicit sample-data labels.
- **Do** keep direct navigation, keyboard focus, both inspector tabs, and the local composer usable across layouts.
- **Do** preserve approved logos, image provenance, and configuration qualifications.
- **Do** provide pause and reduced-motion behavior whenever extending animation.

### Don't:

- **Don’t** invent results, customer quotes, integrations, or pricing claims.
- **Don’t** shrink the interactive mobile dashboard to the miniature hero scale.
- **Don’t** replace image-first journal cards with text-only rows or bring back the oversized footer wordmark.
- **Do** collapse mobile navigation into the labeled Menu control, as requested on 2026-10-20; keep desktop navigation directly visible.
- **Don’t** trap the wheel, require autoplay for comprehension, or promote inherited glyph icons and unrelated legacy accents into the system.

### Live chat and touch targets

The shared public layout loads the supplied ASK Chatwoot SDK once, after page load. A host-rendered expanded launcher uses “Discutons ensemble” in French and “Talk with us” in English; the conversation follows the selected locale and stays dark. The launcher samples the section beneath it and smoothly adopts its mint, cyan, or violet accent, with dark-on-light fallback. A cached anchor and one scheduled frame per scroll avoid repeated geometry reads. Open/close events synchronize the accessible button, restore focus, and leave the SDK in charge of conversation persistence. Unavailable chat links to Contact. The native widget is full-screen on small phones; desktop keeps a gap above the launcher. Footer bottom spacing protects legal links. Interactive dashboard controls have a 32px minimum height and 44px on touch/mobile, plus 6px gaps around the message field. Inert miniature previews preserve their proportions.

## Responsive behavior — October 2026

`responsive.css` is loaded after the section styles. On narrow screens the header uses 44px or larger targets and full-width Product/Sectors dropdowns with explicit close controls. Below 1024px, the Menu button reveals the navigation; desktop links remain directly visible. Browser focus loss without a new focus target does not dismiss a dropdown; outside taps, Escape and selecting a destination do.

The story pins wherever its measured frame fits the small viewport height, with normal motion enabled. The introduction sits above the track, preserving space for the three-step conversation on phones and tablets. Shared scene geometry prevents height changes; the progress indicator keeps a 28px gap, reduced to 20px on phones. Short viewports and reduced motion retain selectable steps with a matching hint. Story and progress blocks cannot shrink into each other.

At widths up to 900px the interactive dashboard uses a native conversation selector, readable 14px messages, 16px form fields, a scrollable message history, and a full summary below the conversation. The inert hero miniature keeps its proportional typography. The chat launcher becomes a 52px icon with its localized accessible name retained. Below 600px hero scene controls form two rows, channel choices form a three-column grid, and the channel inbox grows with its content. Main reading copy is 15–16px, controls 12–15px, and supporting labels 10–12px.

## Homepage authoring

Homepage headings, supporting copy, action labels, and illustrative conversations are editable in Payload under Website → Homepage / Accueil. French and English have independent saved text; blank fields restore that language's original wording. Headline fragments retain their authored line breaks and emphasis. Images, destinations, layout, and motion remain code-controlled. Articles use Posts, and shared navigation/footer wording stays in the shared components. Stable text keys and a single copy provider keep the animated hero and interactive dashboard consistent.
