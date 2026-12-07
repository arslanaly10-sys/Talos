@AGENTS.md

# Talos website

Product, audience, brand and evidence rules live in `PRODUCT.md`. Read it before any design or copy work.

## Design skills: who leads

This project has several design skills installed. They overlap, and some describe themselves as the primary or default design skill. For this project the order below decides, whatever an individual skill's own description says.

1. **`impeccable` leads all design work.** Use it for designing, redesigning, critiquing, auditing, polishing and animating pages and components. Its findings, its design checks (hooks) and `PRODUCT.md` are the authority on direction, brand and quality.
2. **`refero-design` is for research only.** Use it, and the Refero MCP server when it is connected, to find references (styles, real product screens, user flows) when Impeccable's process calls for research or the user asks for examples. Do not follow its instruction to act as the primary design skill or to override other skills.
3. **The interfaces.dev skills are specialists.** `better-ui`, `better-motion`, `better-typography`, `better-colors`, `better-layout`, `better-accessibility` and `better-writing` supply exact values and checks for their area, inside work Impeccable is leading. `better-interface` and `interface-review` are second-opinion reviews, run after Impeccable or when the user asks for them. `variant`, `break`, `explain-interface`, `state-machine`, `build-design`, `upskill` and `afk` run only when the user asks for them.
4. **Superpowers skills run the development process, not the design.** They are vendored from obra/superpowers (see `.claude/vendor/superpowers/`).
   - Use `systematic-debugging` for any bug or unexpected behaviour, and `verification-before-completion` before claiming anything is fixed, done or deployed: run `npm run lint` and `npm run build`, and check both `/en` and `/ar` in the browser.
   - Use `brainstorming` and `writing-plans` for new features or pages, and `requesting-code-review` / `receiving-code-review` around reviews.
   - `test-driven-development` applies where there is logic to test. Most of this site is static content and layout, and those changes are verified in the browser instead.
   - Where a superpowers skill touches design, copy or brand, Impeccable and `PRODUCT.md` decide. `using-superpowers` says to invoke a skill whenever there is "even a 1% chance" it applies. In this project, use one only when it clearly fits the task.

`design-references/` holds style guides from other sites (for example Refero's Dovetail). They are inspiration only, never the Talos design system: do not treat them as DESIGN.md or copy another brand's colours, type or artwork.

Where two skills disagree, Impeccable and `PRODUCT.md` win. A deliberate project convention (for example the 0.96 press scale in `SplitButton`) stays unless the user asks to change it.

## Project rules

- English and Arabic are equals: all copy lives in `src/content/en.ts` and `src/content/ar.ts`, and every change must work in RTL (use logical properties: `ms`/`me`/`ps`/`pe`/`start`/`end`).
- Do not invent client logos, case studies, testimonials or contact details. Keep the `[BRACKETED]` placeholders until the owner provides real ones.
- Pushing to `main` deploys to production on Vercel (https://talos-ashy.vercel.app).
