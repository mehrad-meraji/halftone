# Toggle, prompt and emoji search from the Mullion kit

Status: approved (toggle joins buttons) and built (2026-12-10). Final values are in `docs/decisions.md`. Phase two of the kit refresh, sixth step (after buttons, fields, trays, overlays and selection controls). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

Three controls are left on the old look. `ht-prompt` (a text box with a textarea and trailing actions) and the search box inside `ht-emoji-picker` are text-entry boxes, so they join the field family: a sunken well inside a solid 3:1 outline, a hover step, a gap-and-ring focus. `ht-toggle` (one button that stays pressed) has no direct twin in the kit. Its nearest relatives are the kit's icon button (a raised face; a flat ghost with an ink 5% hover and 8% press) and Halftone's own button, which already has the kit's face. Use measured values only, never the kit's code.

## Goals

- `ht-prompt` and the emoji search box look and behave like `ht-input` and `ht-textarea`: `--ht-surface-sunken`, `--ht-shadow-well`, the 1px `--ht-border-input` outline, a hover step (outline 30% toward `--ht-text`), focus as a 2px gap plus a 2px ring, disabled opacity 0.4.
- `ht-toggle` reads as a member of the button family, and its pressed state looks pressed in.
- No API change. Attributes, slots, parts, events, sizes (24, 28, 32 for the toggle), keyboard behaviour and form behaviour stay.
- Contrast: every label, placeholder, hint and icon on the new fills keeps its current ratio rule (4.5:1 text, 3:1 non-text). Axe: 0 violations.

## Non-goals

- `ht-number` is a rolling-digit display, not a field. It is not touched.
- No change to radii: prompt 10px, emoji search 6px, toggle 6px.
- No change to the prompt's auto-grow, max height, `ht-submit` event or placeholder hint.
- Other input-like parts (calendar day outline, steps, table) are not fields and stay.

## Constraints

- AGENTS.md: tokens only, no cross-component imports, copyable files, JSDoc for public parts.
- The outline stays `--ht-border-input` (WCAG 1.4.11).
- `forced-colors` and `prefers-reduced-motion` behaviour stays.
- Pressed must not rely on colour alone: the pressed toggle keeps its full-strength border.

## Approaches

1. **Toggle joins the button family (chosen).** The outline toggle takes the button's default face when unpressed. When pressed it turns accent-tinted and sinks: flat fill, an inset shadow, the label one pixel down, as the button does while held. The plain toggle stays flat and takes only the pressed look. A toggle then looks like a button that stays down.
2. **Toggle gets mechanics only.** Disabled 0.4 and a gap-and-ring focus. Look unchanged. Smaller, but the toggle would sit beside a kit-style button and a kit-style toggle group with the old flat look.

Prompt and emoji search have one sensible way: the field well. No fork.

## Design (approach 1)

| Part | Rule |
|---|---|
| Prompt `.box` | `background: var(--ht-surface-sunken)` (was `--ht-surface`), `box-shadow: var(--ht-shadow-well)`, border and radius as now. Hover: `border-color: color-mix(in oklab, var(--ht-border-input), var(--ht-text) 30%)` (was `--ht-text-muted`). |
| Prompt focus | `border-color` unchanged, shadow `var(--ht-shadow-well), 0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus)`. The soft neutral 3px halo goes. |
| Prompt disabled | `:host([disabled])` opacity 0.4 (was 0.55). |
| Emoji search `.search` | `background: var(--ht-surface-sunken)`, `box-shadow: var(--ht-shadow-well)` (replaces the 3% tint and the inset top line). Hover as the prompt. Focus: well plus 2px gap plus 2px ring. |
| Toggle, outline, unpressed | The button default face: gradient from `--ht-surface-raised` to the same mixed 6% toward black, a top highlight, a hairline edge (`--ht-text` at 10%), the small drop shadow. Replaces the transparent fill and `--ht-border-input` border. Hover nudges the face 4% toward `--ht-text`. |
| Toggle, plain, unpressed | Flat, as now. Hover is `--ht-text` at 7.5%. |
| Toggle, pressed (both) | Fill `--ht-accent-soft`, border `--ht-accent-text` at full strength, label `--ht-accent-text`, plus `inset 0 2px 4px color-mix(in oklab, black 14%, transparent)` and the label (and icon) 1px down. |
| Toggle focus | `0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus)` (was a 2px outline at 1px offset), as the button. |
| Toggle disabled | Opacity 0.4 (was 0.55). |

## Files

`src/components/prompt/prompt.ts`, `src/components/emoji-picker/emoji-picker.ts`, `src/components/toggle/toggle.ts`, `scripts/contrast.mjs`, `docs/decisions.md`, `docs/a11y.md` (status line), `AGENTS.md` (styling line), `site/scripts/gen-components.mjs` (badges: prompt, emoji-picker, toggle Updated; clear the checkbox, radio and switch ones), `site/src/content/docs/getting-started/about.mdx` (Shipped row).

New `contrast.mjs` rows, both themes: prompt placeholder and hint on the sunken fill; prompt text on the sunken fill; prompt outline vs sunken fill and vs page (the field rows already cover these values, add prompt-named rows); emoji search icon and placeholder on the sunken fill; toggle label (`--ht-text`) on the face's darker stop; pressed toggle label (`--ht-accent-text`) on `--ht-accent-soft` and on the same fill darkened by the inset shadow's deepest point (about 14% black at the top edge).

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on every story in both themes, `npm test`, `npm run build --prefix site` (Node 22). Screenshots in light and dark of: prompt (empty, with hint, focused, disabled, with actions), the emoji picker's search box, toggle (plain and outline, each size, pressed, disabled, with a prefix icon and a count), and `search-home-01` and `comments-01` (they use a prompt and an outline toggle).

## Left to the builder

The inset shadow strength on the pressed toggle, if 14% black reads too heavy at 24px height. Whether the label's 1px press shift also moves a prefix icon (it should, as one unit).
