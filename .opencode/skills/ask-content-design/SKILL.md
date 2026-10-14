---
name: ASK Content and Interface Review
description: Use when writing, translating, or reviewing ASK Innovation marketing copy, AI and human-handoff explanations, pricing language, meeting disclosures, channel icons, or light/dark interface readability. Applies the user's editorial review with American English and aligned French copy.
---

# ASK content and interface review

## Scope and authority

Apply this skill to ASK Innovation website copy and related interface reviews. Read `references/editorial-examples.md` before editing the reviewed areas. Examples are editorial guidance, not evidence that a capability exists.

Work only within the user's current request. Creating or loading this skill does not authorize changing all website copy, CMS records, brand assets, or deployment settings. Preserve existing CMS edits. Do not commit, push, or merge unless requested.

## Voice and language

- Use **American English**, not British English: `inquiries`, `organization`, `personalized`, `optimize`, and `center`. This is the user's latest preference and supersedes the British spelling notes in their review image.
- Keep French natural and professional; adapt the intent rather than translating English word for word.
- Sound clear, confident, approachable, and customer-focused. Prefer active verbs, short sentences, and concrete benefits over literal translations or technical descriptions.
- Explain what the visitor can do and why it helps. Avoid vague phrases such as “needs them,” “the rest,” or “conversations that move things forward” when a more specific explanation fits.
- Keep headlines concise, but do not remove AI disclosure, conditions on enabled channels, or the team's control of human handoff to make a slogan shorter.
- Use consistent terms: “AI assistant,” “your team,” “business information,” “workspace,” and “conversation history,” according to the actual feature.

## Claims and clarity

- Confirm proposed wording against implementation, approved product information, and existing compliance notes before treating it as fact.
- Do not add unsupported integrations, partnerships, certifications, performance results, autonomous actions, or guarantees. Illustrative domain labels are not integrations.
- Do not name the underlying support platform.
- Keep channel availability conditional when appropriate: “when the channel is enabled.” Do not imply every customer has every channel.
- Explain both sides of the workflow: the AI assistant handles supported common inquiries using supplied business information; the team can take over when human support is needed.
- Distinguish capability from outcome. Prefer “your team can take over” to guarantees of immediate or seamless escalation unless verified.
- Preserve simulation disclosures. The inbox demo is local; never imply demo messages are sent or live AI responses are generated.
- Use customer-friendly pricing descriptions, but verify plan names, inclusions, units, and terms. Do not turn internal draft assumptions into public promises.
- Before a visitor books a meeting with an AI agent, make that fact explicit in the booking interface. Do not call it a human-team meeting. Mention a human alternative only if one actually exists.

## Interface and icons

- Prefer recognizable official channel icons when suitable assets are available and their usage terms permit it. Inspect existing assets first; do not invent logos or imply a partnership.
- Keep visible channel names alongside icons. Icons must not be the only way to identify a control.
- Treat decorative icons as hidden from assistive technology; label interactive controls and expose selected states.
- Check icon contrast in selected, unselected, hover, and focus states in both themes. A pale cyan icon on a pale lavender selection is not acceptable: use a darker selected icon.
- Light mode should be deliberately designed: warm off-white surfaces, slate text, restrained violet/teal accents, and soft shadows. Do not leave white neon text or lime captions on pastel surfaces.
- Dark mode retains the neon identity, readable text, native scrolling, normal cursors, and reduced-motion support.
- Aim for at least 4.5:1 contrast for normal text, 3:1 for large text and meaningful icons/control boundaries, and 44–48px interactive targets where feasible.

## Workflow

1. Locate all affected copy and components, including French/English defaults, runtime CMS overrides, and localized routes. Read applicable repository instructions before coding.
2. Identify the visitor's task, the actual feature, its conditions, and any disclosure that must remain.
3. Draft concise American-English wording and an idiomatic French equivalent. Review adjacent headlines and calls to action for consistency.
4. Check the draft for unsupported claims and unintended changes in meaning. Use the examples as a starting point, not a mandatory script.
5. Apply only authorized edits. Preserve CMS content and unrelated user work.
6. For UI changes, check both themes, desktop/mobile, selection/focus states, and reduced motion. For copy, check wrapping and localization.
7. Run relevant tests and the production build. Use actual Lighthouse reports when claiming audit scores; disclose unverified coverage or failing checks rather than reporting full success.
8. Summarize what changed and any remaining product/compliance questions.

## Final review checklist

- American spelling is consistent across authored English copy.
- French and English communicate the same capability and conditions.
- Headline and supporting copy explain a real customer benefit.
- AI participation and human handoff are clear.
- Enabled-channel restrictions and simulation notices remain intact.
- Pricing and meeting language matches verified behavior.
- Channel icons are recognizable and readable in every applicable state.
- Light mode has no leftover neon-on-pastel text.
- Validation claims match checks actually completed.
