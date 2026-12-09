# Selection controls from the Mullion kit: checkbox, radio, switch

Status: approved (keep the key in a socket) and built (2026-12-09). Final values are in `docs/decisions.md`. Phase two of the kit refresh, fifth step (after buttons, fields, trays and overlays). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

The kit's checkbox, radio and switch are flat. Off: a raised white box with a 1px edge and a hairline shadow. On: a solid accent box with an accent edge. The switch is a 36x20 pill with a round knob and a soft knob shadow. Disabled is opacity 0.4, hover on a checked control is a 7% ink overlay, focus is a 2px gap plus a 2px ring.

Halftone's three controls are already a different idea, and a more tactile one: a recessed socket with a raised glossy key that appears when checked (the switch is a rail with a square knob). That is the same "well plus raised face" language the fields, buttons and trays now use. So the question here is not whether to copy the kit's flat look. It is how much of the kit's mechanics Halftone should take. Use measured values only, never the kit's code.

## Goals

- The socket of every selection control is the same well as the text fields: `--ht-surface-sunken` with `--ht-shadow-well` and the 1px `--ht-border-input` outline. Today the checkbox socket is a 3% tint with its own inset shadow, the radio is a gradient, and the switch rail is a 6% tint. All three differ from each other and from the fields.
- Disabled is opacity 0.4, as on the button, fields and trays (today 0.6).
- Keep: the glossy key, the squircle corners, the checked outline tint, the focus gap-and-ring, sizes (sm 16, md 24, lg 32), the 24px hit area at sm, motion, the group layouts, and the API.
- Contrast: the outline vs the page and vs the sunken socket stays 3:1. Switch rows stay as they are.

## Non-goals

- No flat redesign (see Approaches).
- No change to the switch knob colour. It uses `--ht-bg` so it keeps 3:1 against the accent track in both themes. A raised-face knob would fail that in dark mode.
- No new tokens.
- `ht-toggle` (single pressed button) follows with the icon-button family later.

## Constraints

- AGENTS.md: tokens only, no cross-component imports, copyable files, JSDoc for public parts.
- The outline must stay `--ht-border-input` (WCAG 1.4.11).
- `forced-colors` and `prefers-reduced-motion` behaviour stays.

## Approaches

1. **Keep the key in a socket, and make the socket the field well (chosen).** Small change in three files. The three controls then match the fields beside them in a form, and each other. Keeps what makes Halftone's controls distinct.
2. **Go flat like the kit.** Off: `--ht-surface-raised` box, 1px `--ht-border-input`, a hairline shadow. On: solid `--ht-accent` with an accent edge. Switch: a pill (36x20) with a round knob. Simpler CSS and the closest to the kit. It drops the key, the squircle and the rail, and makes these controls look unlike the fields' sunken wells. A pill also breaks the 2/6/10px radii rule (the radio is already round).

## Design (approach 1)

| Part | Rule |
|---|---|
| Checkbox `.box` | `background: var(--ht-surface-sunken)` (was a 3% tint), `box-shadow: var(--ht-shadow-well)` (was the local `--_well`). The focus ring list uses `var(--ht-shadow-well), 0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus)`. |
| Radio `.box` | Same fill and well. The sunken-to-3%-darker gradient goes. |
| Switch `.track` (off) | `background: var(--ht-surface-sunken)` and `box-shadow: var(--ht-shadow-well)`. On stays accent with its own inset shadow. |
| Hover, off | Outline goes toward the text colour by 30%, as on the fields: `color-mix(in oklab, var(--ht-border-input), var(--ht-text) 30%)` (was `--ht-text-muted`). |
| Disabled | Opacity 0.4 on all three (was 0.6). |
| Everything else | Unchanged. |

## Files

`src/components/checkbox/checkbox.ts`, `src/components/radio/radio.ts`, `src/components/switch/switch.ts`, `scripts/contrast.mjs`, `docs/decisions.md`, `AGENTS.md` (styling line), `site/scripts/gen-components.mjs` (badges: checkbox, radio, switch Updated; clear the overlay ones), `site/src/content/docs/getting-started/about.mdx` (Shipped row).

New `contrast.mjs` rows, both themes: checkbox and radio outline (`--ht-border-input`) vs `--ht-surface-sunken` and vs the page; hovered outline vs the same; switch off-state rail vs page (informational, as today the off rail has no outline).

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on every story in both themes, `npm test`, `npm run build --prefix site` (Node 22). Screenshots in light and dark of: checkbox (off, on, indeterminate, disabled, each size), radio group, switch (off, on, disabled), and a form block that mixes them with inputs.

## Left to the builder

Whether the checkbox socket needs a slightly lighter fill at `sm` (16px) if the well shadow reads too heavy. The off switch rail has no outline today. That is an existing gap against WCAG 1.4.11, softened by the knob's border and icon. Note it in the decision entry; do not widen the scope to fix it here.
