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
