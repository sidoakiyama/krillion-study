# Development and design operating guide

## Before changes
- Read current repository instructions, recent commits, and open issues. Inspect the current implementation and preserve concurrent work and existing features.
- Define the primary user action, target devices, intended visual identity, and observable acceptance criteria before implementing UI.
- For major redesigns, compare 2–3 genuinely different low-cost concepts against the current design and relevant professional products. Retain existing strengths; do not copy another product's artwork or layout. Small bug fixes do not need this process.

## Design and implementation
- Use a coherent visual language: role-based palette, intentional typography, spacing, silhouettes, scale, motion, and sound. Avoid generic dashboard/card grids, arbitrary badges, decorative noise, and excessive explanation unless appropriate to the product.
- Make the core user loop clear and enjoyable before expanding scope. Use explicit visual hierarchy, responsive desktop/tablet/phone layouts, keyboard focus, readable contrast, non-color status cues, and reduced-motion support where applicable.
- Use a suitable asset medium rather than forcing code-generated artwork; record licenses and credits. Test multilingual text and font fallbacks when relevant.
- Maintain project-specific design decisions and unresolved issues in existing documentation (or create DESIGN.md / QUALITY.md when useful). Keep this guide short; use existing build and test commands.

## Release evidence
- Validate relevant core flows and regression tests. Compare real before/after browser screenshots or equivalent native captures at matching viewport and scale; check initial loading and responsive states, not just final snapshots.
- Test interaction timing, input, navigation, and recovery from errors. For Web products, use Web Vitals as applicable; measure game/network latency separately.
- Assess visual quality against appropriate references and observable usability outcomes. Automated checks and AI self-ratings alone do not establish design quality. Seek optional human feedback for substantial design changes without treating small samples as statistical proof.
- Report only verified changes and evidence, plus untested areas. Do not equate version numbers, lines of code, or test counts with product quality. Prioritize root causes over cosmetic churn.

## Project priorities
Prioritize accurate source-grounded questions, useful explanations, clear mastery progress, and a low-friction study loop. Verify generated questions against source material, and report coverage gaps. Do not guarantee scores.

## Visual craft and interaction review
- Allocate detail and contrast according to importance: foreground subjects and meaningful state changes receive the strongest treatment; scenery and secondary information remain quiet. Inspect assets at actual game scale, with consistent lighting, grounding, proportions, and silhouette.
- Make the visual theme express real game state and progress, but keep time-critical information and input immediately readable. Treat predictable motion, meaningful feedback, and ease of input as separate quality checks. Keep input available during animation and respect reduced-motion/audio preferences.
- Compare before/after captures at identical viewport, game state, and motion settings. Evaluate art quality separately from layout and interaction quality; do not equate asset complexity or additional decoration with a more polished product.

## Gameplay composition and responsive height
- Design the primary game stage, essential HUD, controls, and secondary information as a single composition rather than defaulting to a website/dashboard. Use world-integrated information only when it remains legible; keep time-critical state explicit.
- For major layout changes, compare genuinely different compositions with the same assets, game state, viewport and timing. Measure input visibility, scrolling, and actual task flow separately from aesthetic preference.
- Test short as well as narrow viewports; prioritize primary input when screen height or the software keyboard limits space. Preserve settings, exit controls, keyboard order and accessibility. Avoid unnecessary in-match navigation and footer content. Do not equate a larger scene or full-screen presentation with higher quality.

## First-time experience and direct start
- Make the product identity, immediate goal and primary action visible without unnecessary scrolling or forced splash delays. Keep direct access for returning users.
- Teach controls in context through meaningful actions. Offer optional practice when useful, separate from competitive ratings and records; preserve skip and replay paths. Respect audio and motion preferences.
- Test initial load, direct start, practice where applicable, first feedback and replay on wide, narrow and short viewports. Measure primary action visibility, required steps and task completion separately from visual preference. Automated checks do not establish human comprehension, enjoyment or retention.

## Core-loop-first prototyping
- For new concepts, first build a small playable vertical slice: meaningful action, visible state change, clear feedback, completion and replay. Add surrounding features after validating the core; preserve required functionality in established products.
- Tie visual identity to real state changes rather than decoration alone. Test puzzle solvability or equivalent domain-specific invariants separately from difficulty, optimality and enjoyment; introduce new rules through small practice tasks where appropriate.
- Verify actual user flows at representative viewport sizes and test persistence on a real origin when relevant. Report blocked checks explicitly; a successful prototype without a controlled comparison does not establish superiority over another model or product.

## Visual identity before implementation
- User feedback is that the research prototypes still look distinctly AI-generated. Passing functional tests or changing colors, assets, and typography does not resolve that feedback. Inspect recurring compositional defaults across products (split hero/content layouts, generic stat blocks, pseudo-editorial labels) and reject them when they do not serve the game.
- Before major visual work, select a specific visual target using both relevant shipped games and non-game graphic references (e.g. physical games, illustration, packaging, signage, broadcast design). Identify 2–3 visual pillars, a characteristic composition and original motifs; choose rendering technology afterward. Create a representative gameplay mockup before building surrounding screens. Do not copy reference artwork.
- Compare the actual rendered screen to that target, not just to earlier AI drafts. Treat visual quality as an independent review gate; preserve existing strengths, and do not claim the AI-like appearance is resolved without credible visual evidence and preferably human feedback.

- For graphic-design review, assess typography as composition (scale, weight, spacing, line-height, optical alignment, and locale-appropriate glyphs), not merely font choice. Make grayscale and thumbnail comparisons to inspect visual hierarchy before color styling; verify contrast on actual backgrounds (WCAG AA ordinary text 4.5:1, large text 3:1 where applicable), and communicate state with non-color cues as needed. Evaluate original brand/lettering and illustration separately from readability. Reject concept studies that still resemble generic Web layouts, lose useful desktop space, or offer no convincing visual advantage; preserve the existing product until the alternative is justified.

- For new or revised brand and illustration assets, compare materially different silhouettes or lettering concepts at equal scale and in monochrome, then inspect actual small-size raster outputs (e.g. 16/24/32/48 px for icons, actual gameplay size for characters). Use genuine transparent cutouts for reusable vector marks. Preserve a clear outline, consistent proportions and intentional internal detail; do not rely on color, glow or texture to distinguish roles. Test symbol meaning and distinctiveness with people when feasible; keep unsuccessful or unvalidated drafts out of production. Reference: Pentagram Firaxis identity, Apple HIG Icons, and Valve's Team Fortress 2 art-direction case study.

## Concept-to-asset workflow
- Decide personality, visual storytelling, pose, shape/value hierarchy, and lighting before choosing SVG, pixel sprites, painted raster assets, or 3D. Compare representative assets in the same real screen at target display size, not just enlarged in isolation. For characters, use an approved reference sheet with front/side or three-quarter views, proportions, palette, expressions, and key poses; derive gameplay sprites and portraits from that reference. Inspect alpha edges, contact/pivot alignment, and motion consistency. If using generated imagery, review every output for anatomy, consistency, unwanted text and source/licensing suitability; do not label unreviewed generated work as hand-drawn. Preserve existing assets and gameplay identifiers until replacements are validated. References: https://www.riotgames.com/en/portfolio-and-reel-suggestions ; https://saint11.art/pixel_articles/ ; https://www.youtube.com/watch?v=cYJ6d1ifSqA .

- For material and color studies, establish value hierarchy and a shared light direction before adding hue or texture. Distinguish material response (metal, cloth, wood, paint) using edge quality, highlight shape, roughness cues and controlled contrast; do not apply identical shine or decorative gradients to every surface. Compare flat, directional and other suitable treatments on the same geometry at actual display size, on intended backgrounds and in grayscale. Prefer simple flat marks for tiny functional icons when detail hurts recognition; reserve richer rendering for larger art where it serves the style. Record rejected experiments, and never treat this exercise as evidence of human preference. References: https://help.steampowered.com/en/faqs/view/0688-7692-4D5A-1935 and https://experienceleague.adobe.com/en/docs/substance-3d/general-knowledge/openpbr/openpbr-overview .

- Use deliberate variation in non-critical presentation (visual rhythm, expressive lettering, asymmetrical balance, context-specific humor) only when it reinforces the product's identity or state. Keep primary controls, touch targets, reading order and competitive information predictable and fair; do not randomize layout or use decorative imperfection to disguise generic design. Compare variants with identical content and actual flows, and distinguish a composition study from evidence of user preference. Reference: https://www.nngroup.com/articles/principles-visual-design/ and https://www.gdcvault.com/play/1034614/Independent-Games-Summit-Type-Matters .

## Asset sourcing and art direction
- Use original work for signature branding and gameplay motifs; consider licensed third-party art for supporting assets and generated art for concepts or suitable production assets after review. Never choose a source solely because it is available. Verify each asset's license, provenance, modification/redistribution rights, and record credits as applicable. Keep source files separate from exports. Compare actual same-state screen compositions at real display sizes and on intended backgrounds, including animation states when relevant. Review consistency of palette, line weight, perspective, silhouettes, light, alpha edges, and visual hierarchy; reject an asset if it weakens identity or readability. Do not copy another game's proprietary assets. Research 22 checked official CC0 pack listings but could not download or visually test them; candidates are not approvals.
- Candidate only: UI Pack (https://kenney.nl/assets/ui-pack); only use controls compatible with study focus and existing style.

## Avoid template convergence
- Before major visual changes, compare genuinely different spatial compositions in unstyled wireframes, not merely recolored skins. Review matched-state screenshots in a separate critique pass; explain why the chosen composition, imagery and motion suit this project's core action. Avoid replacing one generic style with another (e.g. cream editorial layouts, centered narrow stages, mandatory pixel art); no universal palette, font, layout or full-screen rule. Preserve existing strengths and functional/accessibility checks. See [cross-prototype audit](https://github.com/sidoakiyama/time-clash/blob/main/docs/design-study-36-pattern-audit.md). Human aesthetic preference remains unverified.
