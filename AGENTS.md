# Development and design operating guide — Study 40

## Apply by scope
- For bug fixes and small changes, inspect the current implementation, preserve concurrent work and existing features, fix the root cause and test the affected flows. Do not force a redesign or a lengthy design exercise.
- For new products or major visual changes, follow the process below. The user's feedback is that prior AI-made prototypes still looked AI-generated; aesthetic quality is not established by successful code, version numbers or test counts.

## 1. Understand the product
Read current repo instructions, recent commits and relevant issues. Capture the actual current screen and identify the primary action, distinctive gameplay/utility, audience, devices, existing strengths, required features and observable acceptance criteria. Do not invent metrics or assume source elements are simultaneously visible.

## 2. Explore before implementing
Select relevant shipped products and non-game references (e.g. toys, editorial, sports broadcasts, illustration). State what principle to transfer and what not to copy. For major visual work, compare 2–3 genuinely different spatial concepts/wireframes with matched content at desktop and phone sizes before selecting a palette or coding the surrounding UI. Define a few visual pillars and a signature interaction or motif that expresses the actual product. Reject weak directions early; retain existing strengths. Do not enforce a universal palette, pixel art, card layout, dark mode, full-screen style, asymmetry or typography. Avoid converging on generic dashboards, narrow mobile-like desktop stages, pseudo-editorial labels and decorative noise; use any such pattern only when it serves the task.

## 3. Create the representative experience
Develop a representative screen and a playable core loop (action, feedback, completion, replay) before expanding a new game. Keep existing functionality in established products. Choose suitable asset media after art direction; use original signature art and appropriately licensed supporting assets, verify provenance and record credits. For characters, establish proportions, silhouettes, key poses, lighting and asset consistency; compare at actual display scale. Check type hierarchy, optical spacing, contrast, composition, value hierarchy and material response. Compare small-size and monochrome assets when relevant. Avoid adding detail, visual effects or characters merely to decorate. Retain native readable text and localized font fallbacks; keep exact timer figures stable. Share proven behavior and test infrastructure, not a common visual skin.

## 4. Implement without compromising usability
Keep essential task information, controls, authoritative outcomes and navigation available; disclose optional detail when useful. Make direct start clear; teach controls in context, optional practice separate from competitive records. Preserve input/draft/IME, focus, game rules, timing, privacy, reconnect and accessibility where applicable. Use responsive desktop, tablet, narrow and short/keyboard layouts, readable contrast (WCAG AA 4.5:1 normal text, 3:1 large text where applicable), keyboard controls and non-color status cues. Keep motion and audio purposeful, nonblocking, optional/reduced where appropriate. No false confirmations or forced animation delays.

## 5. Critique, revise, decide
In a separate review pass, inspect actual matched-state before/after screenshots at equal viewport and scale, including initial load, meaningful state changes and errors. Compare with the chosen professional references, not just older AI drafts. Check art quality, composition, distinctive identity and desire to use separately from correctness, clarity and performance. For a visible issue, state the evidence, cause hypothesis, bounded change and what to preserve; compare intermediate alternatives, and revert unhelpful changes. If repeated edits fail to address the core visual problem, change direction rather than polishing indefinitely. Seek human preference/comprehension feedback where feasible; do not fabricate scores or treat subjective AI judgments as proof. Keep weak speculative redesigns out of production.

## 6. Verify and report
Run relevant existing build/test commands and core flows/regressions, actual browser/native captures, responsive and input checks, error/recovery and persistence checks as applicable. Measure relevant performance and game/network latency separately. Report verified results, qualitative observations, untested areas and blockers separately. Do not claim professional-level visual quality, reduced AI appearance or superiority to another model without credible comparative evidence. Keep design decisions and known issues in project documentation. No unnecessary rewrites or version inflation.

## Detailed research archive
The previous complete operating guide is preserved in [docs/design-guide-pre-study40.md](docs/design-guide-pre-study40.md). See [Study 36 pattern audit](https://github.com/sidoakiyama/time-clash/blob/main/docs/design-study-36-pattern-audit.md) and [Study 39](https://github.com/sidoakiyama/time-clash/blob/main/docs/design-study-39.md) for limitations and evidence. Study prototypes are not approved production designs.

## Project priorities
Prioritize accurate source-grounded questions, useful explanations, clear mastery progress, and a low-friction study loop. Verify generated questions against source material, and report coverage gaps. Do not guarantee scores.
- Candidate only: UI Pack (https://kenney.nl/assets/ui-pack); only use controls compatible with study focus and existing style.

## Studies 41–45 — applying a visual change
For relevant UI changes, compare the same task at start, mid-flow and completion, including a final error. Preserve hit areas and readable text when reshaping artwork. Check cropping at short and narrow sizes. Where helpful, repeat a product-specific cue from the prompt at the action and result. Match each source note to its question and correction, including the final missed item.
Distinguish guidance, implemented code and verified live behavior in reports. [Study notes](https://github.com/sidoakiyama/time-clash/blob/main/docs/design-study-45.md).
