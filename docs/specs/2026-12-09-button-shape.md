# ht-button shape from the Mullion kit

Status: approved (kit look, 6px shape) and built (2026-12-09). Final amounts are in `docs/decisions.md`. Phase two of the kit refresh, first component. Colours are done (`2026-12-09-colour-refresh.md`). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

Give `ht-button` the kit's button treatment: a soft gradient face with a bright top edge, a thin outer edge and a long soft shadow. Use only measured values from the kit, no code.

## Goals

- Faces look like the kit's: vertical gradient, inner top highlight, 1px outer edge, soft drop shadow.
- Pressed state is an inset shadow with a flat fill. Hover is a slightly lighter gradient.
- Focus is a 2px gap in the surface colour, then a 2px ring, on every variant.
- Variants, sizes, attributes, slots, parts and the `flush` dialog-footer mode keep working. No API change.
- Contrast stays at 4.5:1 for label text on the lightest and darkest stop of every face. Axe: 0 violations.

## Non-goals

- No pill radius and no kit sizes. See Approaches.
- No new variants (kit has `secondary` and `ghost`; Halftone already has `default` and `quiet`).
- No loading state, shortcut slot or icon-button change. Separate specs if wanted.
- No new global tokens. Gradient stops are local `color-mix` values inside the component.

## Constraints

- AGENTS.md: radii 2/6/10, tokens only, file imports only `lit`, no decorators, JSDoc for every public part.
- Mix accent faces toward white (top) and black (bottom) in `oklab`. This is allowed here because the accent and danger fills are the same mid-tone in both themes. Keep the top lift small (6% or less) so white text keeps 4.5:1.
- `ht-dialog` footers use `flush`. Flush keeps its flat fill and open bottom edge. Check it in the dialog story.
- Every other component that embeds `ht-button` (blocks, dialog, prompt, toast) must still look right.

## Approaches

1. **Kit surface on Halftone's shape (chosen).** Radius stays `--ht-radius-md` (6px). Sizes stay 24/28/32/36 so buttons still pair with inputs. The keycap plate and lift are replaced by the gradient face. Smallest change that gives the kit's look and keeps the radii rule.
2. **Full kit shape.** Pill radius (999px) and kit heights 36/40/44. It is the most faithful, but it breaks the radii rule in AGENTS.md, breaks the input pairing, and every block layout would shift.

Dropping the keycap lift is part of both options. The lift came from Sentry. It cannot live next to a gradient face and an inset press without looking busy.

## Design (approach 1)

All numbers are from the kit's measured button, translated to Halftone tokens.

| Part | Rule |
|---|---|
| Face, `default` | Vertical gradient from `--ht-surface-raised` to the same mixed 6% toward `--ht-text`. Light mode reads white to pale grey. Dark mode reads lifted grey to a slightly deeper grey. |
| Face, `primary` | `--ht-accent` mixed 6% toward white at the top, 8% toward black at the bottom. |
| Face, `danger` | Same recipe on `--ht-danger`. |
| Inner highlight | `inset 0 1px 0` white at 22% on primary and danger, white at 60% on default (light) and 8% (dark). |
| Outer edge | 1px ring (`0 0 0 1px`): text colour at 10% on default, the face mixed 45% toward black on primary and danger. |
| Shadow | `0 8px 12px -10px` black at 30% on default, `0 12px 20px -12px` black at 45% on primary and danger. Long, with negative spread, like the kit. |
| Hover | Gradient moves up about 4% in lightness. No movement. |
| Pressed | Flat face (the bottom stop), `inset 0 2px 4px` black at 35%, shadow drops to `0 2px 4px -2px`. Label shifts 1px down. |
| Focus | `0 0 0 2px var(--ht-surface), 0 0 0 4px var(--ht-focus)` added to the face shadows. Replaces the dotted inner border. |
| Disabled | Opacity 0.4 (kit value, was 0.55). Other controls follow when they get their turn. |
| `quiet` | Unchanged except the new focus ring. |
| `flush` | Flat fill, no gradient, no edge, as now. |
| Motion | 120ms `cubic-bezier(0.2, 0, 0, 1)` (`--ht-ease`) on background and box-shadow. The 3-stop bounce is removed with the lift. |

`::before` (plate) goes away. `::after` stays as the face layer only if the label needs to sit above it. The builder may fold both into one element with a `background` and `box-shadow`, as long as the `base` and `label` parts keep their meaning.

## Files

`src/components/button/button.ts`, `src/components/button/button.stories.ts` (add a pressed and hover state story if none exists), `scripts/contrast.mjs` (rows for the lightest and darkest stop of default, primary and danger), `docs/decisions.md` (new entry), `AGENTS.md` (the line that says component styles come from sentry.io: say buttons now follow the Mullion kit), `site/scripts/gen-components.mjs` (mark Button as Updated), `site/src/content/docs/getting-started/about.mdx` (Shipped row).

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on all stories in both themes, then screenshots of the button story (every variant and size, light and dark, plus hover, pressed, focus and disabled), the dialog footer story and two blocks. `npm run build --prefix site` with Node 22.

## Left to the builder

Exact percentages, if a contrast row forces a change. Whether to fold the two pseudo-elements into one.
