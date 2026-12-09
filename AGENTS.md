# Halftone: rules for agents

- Components are Lit, TypeScript, **no decorators** (static `properties` + `declare` fields).
- One folder per component: `src/components/<name>/<name>.ts` and `<name>.stories.ts`. Tag is `ht-<name>`.
- A component file imports only `lit`. No cross-component imports, so the file stays copyable (copy mode). `npm run registry` fails the build if one does, and `halftone add` ships exactly these files.
- One folder is one `halftone add` unit. Elements that only make sense together (tabs, radio group, toast + toaster) live in one file. Never put runtime code in `*.stories.ts`: stories are not copied.
- Document every public attribute, slot, part and CSS variable with JSDoc (`@slot`, `@csspart`, `@cssprop`, `@fires`). The manifest and Storybook docs are generated from it.
- Style only through `--ht-*` tokens (`src/tokens/tokens.css`). It is a required stylesheet, so no per-use fallbacks. No hard-coded colors, radii or fonts.
- Visual language: radii 2/6/10px, Ostrich Sans (`--ht-font-title`, Heavy 700) for block page titles in capitals and Bold 600 for big numbers, Chakra Petch for other headings, IBM Plex Mono uppercase for eyebrows, Synonym for UI. Labels in Title Case, sentences in sentence case, dry tone.
- Component styles are being taken from sentry.io one component at a time (form controls done, see `docs/decisions.md`). Buttons, the text fields (input, textarea, select, combobox) and the trays (toggle group, tabs), selection controls (checkbox, radio, switch: the key-in-socket look, with the socket as the field well), the toggle (a button that stays pressed in), the prompt and the emoji search box (the field well) and floating panels (menu, popover, select, combobox, command, dialog, alert dialog, toast, tooltip) now follow the Mullion kit instead (button: gradient face, thin edge, long shadow, inset press; fields: a sunken well inside a solid 3:1 outline; trays: a well with a small raised face for the selected item; panels: a raised face, a top highlight and a long soft shadow from `--ht-surface-float` and `--ht-shadow-float`/`--ht-shadow-modal`; specs `docs/specs/2026-12-09-button-shape.md`, `2026-12-09-field-shape.md`, `2026-12-09-tray-shape.md`, `2026-12-09-overlay-shape.md`, `2026-12-09-selection-shape.md` and `2026-12-10-toggle-prompt-shape.md`), and other components move to the kit one at a time. Borrow the mechanics (sizes, borders, states, motion), not the colours; colours always come from `--ht-*` tokens. The kit is licensed: use measured values, never its code.
- Mark internals `@internal` or `#private`; Lit `state: true` props start with `_`. The manifest strips these.
- Form controls use `ElementInternals` (`static formAssociated = true`).
- Add every new component to `src/index.ts`, with a story covering each variant and the disabled state.
- Verify with `npm run typecheck && npm run build`, then check the story in Storybook.
- Accessibility: a control without a visible label forwards a host `aria-label` to its native element (never leave `aria-label` on a generic host). Field outlines use `--ht-border-input` (3:1). Mix tone colours toward `--ht-text`, not `black`, so dark mode works, and mix in `oklab` when the other colour has a different hue. After token or style changes run `scripts/a11y-runner.js` and `node scripts/contrast.mjs`; see `docs/a11y.md`.

## Blocks

- A block is a ready-made page section in `src/blocks/<name>-NN/`: `<name>-NN.html` (markup) and `<name>-NN.md` (notes). Names end in a two-digit number so variants can sit side by side (`login-01`, `login-02`).
- The HTML composes `ht-*` elements only. Its first element carries `data-block="<name>"`, and every selector in its `<style>` starts with `[data-block='<name>']`. No `<script>`: describe wiring in the notes. Tokens only, the same as components.
- The notes start with front matter (`title`, `category`, `summary`) and need `## When to use` and `## How to adapt`. Add `## When not to use`, `## Wiring` and `## Do not` when they have something to say. Write rules an agent can follow, not descriptions of the markup.
- The list of components is derived from the tags in the HTML. Never write it by hand.
- Page-level `ht-card`s: the card renders an `h3`, so give the block a `<section>` root and put an `h2` above the cards, or put your own `<h2 slot="header">` in the card. Do not put `<aside>` inside a `<section>`/`<main>` root (axe: complementary landmark must be top level); use a labelled `<section>`.
- `node scripts/check-blocks.mjs <name>` runs the block rules without building.
- Add one export per block to `src/blocks/blocks.stories.ts`. `npm run registry` fails on any broken rule, including a missing story.
- Tune a block by editing its notes when an agent gets it wrong, and its HTML when the default is wrong. Then check the story in light, dark and at phone width, and run axe over it (`scripts/a11y-runner.js`).

## Docs site

- The docs site (`site/`, published at mehrad-meraji.github.io/halftone) is the main reference for this library. A change is not done until the site shows it. It deploys from `main` on every push, with Storybook under `/storybook/`.
- Most of it is generated at build, so it follows the source by itself: component pages (from `custom-elements.json` and the stories), block pages (from `src/blocks/`), the decisions list (from `docs/decisions.md`), the counts on the About page, and the rules on the Contributing page (from this file). Change the source, not the generated page.
- These pages are written by hand. Check them in the same PR when your change touches what they say:
  - `getting-started/about.mdx`: what you get, the start cards, and the Roadmap table. Add a Shipped row for every feature that ships.
  - `getting-started/install.mdx`: install, copy and CLI commands.
  - `foundations/*`: tokens, type, spacing, motion, glass, dot screen.
  - `patterns/*`: forms, overlays, empty states.
  - `site/scripts/gen-components.mjs`: the `STATUS` badges (New, Updated). Mark a new or changed component, and clear old badges.
- `npm run build --prefix site` must pass. It regenerates every page, and then fails on a link to a page that no longer exists. CI runs it on every pull request.
