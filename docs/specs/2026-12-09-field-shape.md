# Fields from the Mullion kit

Status: approved (field family) and built (2026-12-09). Final values are in `docs/decisions.md`. Phase two of the kit refresh, second step (after `2026-12-09-button-shape.md`). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

Give text fields the kit's look: a recessed "well" instead of a flat outline. The field reads as pressed into the page, with a soft shadow along the top inside edge and a thin light line under the bottom edge. Use measured values only, never the kit's code.

## Goals

- The field fill is the sunken surface. An inset shadow along the top and a 1px light line under the bottom give the recess.
- A solid `--ht-border-input` outline stays. The kit's own well has only a faint edge, which would fail WCAG 1.4.11 (3:1). This is the one place we deviate from the kit on purpose.
- Hover strengthens the outline. Focus is a 2px surface gap then a 2px ring, the same as `ht-button`. Invalid and disabled states keep working.
- Heights (28/32/36/40), the 6px radius, the 16px side padding, and every attribute, slot, part and event stay. No API change.
- Contrast: placeholder and text on the sunken fill keep 4.5:1. The outline keeps 3:1 against both the page side and the fill side. Axe: 0 violations.

## Non-goals

- No 44px height, no 14px radius, no kit padding. Fields keep pairing with buttons.
- No change to `ht-prompt`, `ht-emoji-picker`, `ht-number`, `ht-checkbox`, `ht-radio` or `ht-switch`. They get their own specs.
- No floating labels, no new states.

## Constraints

- AGENTS.md: tokens only, no cross-component imports, JSDoc on public parts, each file stays copyable.
- The well recipe is repeated in four files. Copy mode needs it from `tokens.css`, so it becomes one token (below) and not four copies of the numbers.
- `bare` inputs stay flat (no fill, no outline, no well).
- Fields sit on `--ht-surface`, `--ht-surface-muted` and `--ht-bg` in the blocks and stories. The look must read on all three.

## Approaches

1. **The field family (chosen).** Change `ht-input`, `ht-textarea`, `ht-select` and `ht-combobox` together. They already share one recipe (fill, border, top line, focus ring). If only `ht-input` changed, a form with an input next to a select would look broken. Four files, one pattern.
2. **`ht-input` alone.** The smallest diff and the strictest "one at a time". It leaves forms inconsistent until the other three follow.

## Design (approach 1)

One new token, set per theme in `src/tokens/tokens.css` (three places, as for all tokens):

| Token | Light | Dark |
|---|---|---|
| `--ht-shadow-well` | `inset 0 1px 2px oklch(0.19 0.01 270 / 0.12), 0 1px 0 oklch(1 0 0 / 0.85)` | `inset 0 1px 2px oklch(0 0 0 / 0.24), 0 1px 0 oklch(1 0 0 / 0.05)` |

Values are the kit's measured well shadow (ink 12% inside and white 85% below in light, black 24% and white 5% in dark), without the kit's faint edge ring.

| Part | Rule |
|---|---|
| Fill | `--ht-surface-sunken`. Replaces the 3% tint. |
| Outline | `1px solid var(--ht-border-input)`, as now. |
| Shadow | `var(--ht-shadow-well)`. Replaces `inset 0 1px 0 0 var(--ht-border-input)`. |
| Hover | Outline mixed 30% toward `--ht-text` in `oklab`. Only ever stronger, so contrast cannot drop. |
| Focus | `var(--ht-shadow-well), 0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus)`. Outline colour unchanged. |
| Invalid | Outline `--ht-danger`. Same well shadow. Focus ring uses `--ht-danger` after the gap. |
| Disabled | `.control` opacity 0.4 (kit value), cursor `not-allowed`. The message text below does not dim. |
| `bare` | Unchanged: no fill, no outline, no well. Focus uses the new gap and ring. |
| Motion | Border and box-shadow, 120ms `cubic-bezier(0.72, 0, 0.16, 1)`, as now. |

The same rules apply to the `.control` of `ht-textarea`, `ht-select` (the trigger) and `ht-combobox`. `ht-select`'s open list and `ht-combobox`'s list are not part of this change.

## Files

`src/tokens/tokens.css` (new token, three blocks), `src/components/input/input.ts`, `textarea/textarea.ts`, `select/select.ts`, `combobox/combobox.ts`, `scripts/contrast.mjs` (rows below), `docs/decisions.md` (new entry), `site/src/content/docs/foundations/color.mdx` or `spacing-and-radius.mdx` (a line for `--ht-shadow-well`), `site/scripts/gen-components.mjs` (swap the Button badge for these four), `site/src/content/docs/getting-started/about.mdx` (Shipped row), `AGENTS.md` (the styling line: fields now follow the kit too).

New `contrast.mjs` rows, both themes: placeholder (`--ht-text-subtle`) on sunken; input text on sunken (exists, re-check); outline against sunken (non-text, 3:1); outline against surface (non-text, 3:1, exists); hovered outline against surface and sunken.

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on all stories in both themes (run it again alone for any table scroll-region hit, which has been a timing flake), screenshots of the four fields in all sizes with prefix and suffix, invalid, disabled, bare, focus and hover, in light and dark, and of `login-01` and one wider form block. `npm test`, and `npm run build --prefix site` with Node 22.

## Left to the builder

Exact hover mix if a contrast row forces it. Whether `ht-select`'s custom list needs its radius or border tuned to sit under the new trigger.
