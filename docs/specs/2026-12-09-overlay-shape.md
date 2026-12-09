# Overlays from the Mullion kit: menu, tooltip, toast, dialog

Status: approved (all panels) and built (2026-12-09). A third token, `--ht-surface-float`, holds the face so it is not copied nine times. Sheet takes the face only. Final values are in `docs/decisions.md`. Phase two of the kit refresh, fourth step (after buttons, fields and trays). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

The kit's floating surfaces (menu, toast, modal) share one recipe: a raised face that fades from white to pale grey, a hairline ring inside the edge, a tight 1px contact shadow, and a long, soft drop shadow pulled in at the sides (negative spread). The tooltip is the dark button face with a short soft shadow. Halftone's overlays use a flat `--ht-surface` and one generic `--ht-shadow-md`. Give them the kit's recipe, using measured values only, never the kit's code.

## Goals

- One float recipe for every floating panel, so a menu, a select list and a dialog look like one family.
- The panel face matches the button face recipe: `--ht-surface-raised` to the same colour mixed 4% toward black (the button uses 6%; panels are large, so the fade is gentler).
- Depth comes from the shadow: a long soft drop that reads as lift, not as a grey smudge, in light and dark.
- No API change. Parts, slots, events, placement, motion and keyboard behaviour stay.
- Contrast: text on the lightest and darkest point of every changed face keeps 4.5:1. Axe: 0 violations.

## Non-goals

- No radius change. Halftone keeps 2/6/10px; the kit's 16/18/28px stay out (see the radii rule in AGENTS.md).
- No change to the glass variants (`glass` attribute). They keep their own background, rim and shadow tokens.
- No change to rich (tinted) toasts: a gradient over a tint muddies the tone, so rich toasts stay flat.
- No change to menu item sizes. The kit's 36px rows would make every menu taller.
- Scrim blur and timing stay.

## Constraints

- AGENTS.md: tokens only, no cross-component imports, each file stays copyable, JSDoc for public parts and CSS properties.
- Shadows are tokens, so two new ones are allowed in `src/tokens/tokens.css` in all three places (light `:root`, the dark media query, `[data-theme='dark']`), and mirrored in `scripts/contrast.mjs` only if a row needs them (shadows are not contrast inputs).
- `forced-colors` and `prefers-reduced-motion` rules stay as they are.

## Approaches

1. **Shared float tokens, applied to every floating panel (chosen).** Add `--ht-shadow-float` (menu, popover, select, combobox, command, toast, sidebar drawer) and `--ht-shadow-modal` (dialog, alert-dialog, sheet, lightbox). Swap `--ht-shadow-md` for them and give the panel the raised face. About 13 component files get a one-line shadow change plus a face line. Consistent, and one token change retunes all of them later.
2. **The four named components only, with local values.** Menu, tooltip, toast and dialog get the recipe. Select, combobox, popover, command and the rest keep the flat panel. Smaller diff, but a select list would sit beside a menu with a different look, and the values would be copied in four files.

## Design (approach 1)

| Part | Rule |
|---|---|
| `--ht-shadow-float` (new) | Light: `0 1px 2px oklch(0.19 0.01 270 / 0.1), 0 16px 32px -14px oklch(0.19 0.01 270 / 0.45)`. Dark: `0 1px 2px oklch(0 0 0 / 0.4), 0 16px 32px -14px oklch(0 0 0 / 0.6)`. From the kit's menu and toast shadow. |
| `--ht-shadow-modal` (new) | Same shape, bigger: light `0 1px 2px oklch(0.19 0.01 270 / 0.1), 0 32px 64px -24px oklch(0.19 0.01 270 / 0.45)`, dark `0 1px 2px oklch(0 0 0 / 0.4), 0 32px 64px -24px oklch(0 0 0 / 0.6)`. |
| Panel face (menu, popover, select, combobox, command, dialog, alert-dialog, sheet, toast) | `linear-gradient(var(--ht-surface-raised), color-mix(in oklab, var(--ht-surface-raised), black 4%))` replaces `var(--ht-surface)`. |
| Panel edge | Keep `border: 1px solid var(--ht-border-strong)`. Its inner hairline is already the kit's inset ring. Add `inset 0 1px 0 0 color-mix(in oklab, white 10%, transparent)` first in the shadow list for the top highlight. |
| Tooltip | Face: `linear-gradient(color-mix(in oklab, var(--ht-inverse), var(--ht-inverse-ink) 8%), var(--ht-inverse))`. Shadow `0 8px 16px -6px color-mix(in oklab, black 45%, transparent)` (kit's tooltip shadow). Radius, padding, arrow stay. |
| Toast (plain tones) | Panel face and `--ht-shadow-float`. Rich tones keep their flat tint and take `--ht-shadow-float` only. |
| Dialog | Panel face and `--ht-shadow-modal`. The header keeps its dot screen on `--ht-surface-muted`. |
| Scrim (small fix) | The scrim `oklch(0.12 0.02 295 / …)` in dialog, alert-dialog, command, sheet, sidebar and lightbox is still the old violet hue. Change hue 295 to 270 so it matches the grey neutrals from the colour refresh. |
| Menu item hover | Unchanged (`--ht-text` at 7.5%). Checked against the face's darker stop. |

## Files

`src/tokens/tokens.css`, `src/components/{menu,popover,select,combobox,command,dialog,alert-dialog,sheet,toast,tooltip,sidebar,lightbox}/*.ts` (shadow and face; lightbox and sidebar only if their panel is a floating surface, builder decides), `scripts/contrast.mjs`, `docs/decisions.md`, `AGENTS.md` (styling line), `site/src/content/docs/foundations/spacing-and-radius.mdx` (shadow rows), `site/src/content/docs/getting-started/about.mdx` (Shipped row), `site/scripts/gen-components.mjs` (badges: set the changed overlays to Updated, clear the tray ones).

New `contrast.mjs` rows, both themes: menu item text and hover text on the panel's darker stop; popover/select option text on the darker stop; dialog body text and muted text on the darker stop; tooltip text on both stops; toast title and description on the darker stop.

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on every story in both themes, `npm test`, `npm run build --prefix site` (Node 22). Screenshots in light and dark of: menu (with a submenu and a danger item), select list, tooltip (each placement), toast (plain and rich), dialog and alert dialog open over a busy page, and the glass variants (must look unchanged).

## Left to the builder

Whether lightbox and sidebar take the modal shadow or stay as they are. The exact top-highlight strength on the dark face, if it reads too bright in a screenshot.
