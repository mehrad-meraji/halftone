# Colour refresh from the Mullion kit

Status: approved and built (2026-12-09). Final values are in `docs/decisions.md`. Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

The DIXI Mullion kit has light and dark colours we like. Move Halftone's neutrals to the same depth and feel. This is phase one. Phase two (shapes, one component at a time) is a separate spec.

## Goals

- Neutrals follow the kit's surface ladder, in light and dark.
- Text tiers and borders follow the kit's contrast steps.
- Token names do not change, so no component file changes and copy mode keeps working.
- Every pair in `scripts/contrast.mjs` still passes. Axe still reports 0 violations on all stories, light and dark.

## Non-goals

- No radii, shadows shapes, gradients, rims or wells. That is phase two.
- No new accent colour. No lime.
- No new tokens.

## Constraints

- Tokens live in three places in `src/tokens/tokens.css` (light, `prefers-color-scheme` dark, `[data-theme='dark']`). Keep them identical.
- `scripts/contrast.mjs` has its own copy of the values. Keep it in step.
- The docs site must show the change (see AGENTS.md "Docs site").

## Approaches

1. **Retune the values in place (chosen).** Same token names, new numbers. Small diff, no breaking change.
2. Add the kit's full ladder (`stage`, `panel`, `well`, `soft`) as new tokens. More faithful, but about 25 new variable names, a rename risk, and nothing uses them until phase two. Revisit in phase two when the sidebar and fields need a panel and a well.

## Design (approach 1)

Neutrals move from violet (hue 273 to 283) to a cool near-grey at hue 270. Chroma drops to the kit's level (0.004 to 0.015). The violet accent keeps standing out.

| Token | Light now | Light new | Dark now | Dark new |
|---|---|---|---|---|
| `--ht-bg` | .955 | .896 (kit ground) | .16 | .168 |
| `--ht-surface` | .995 | .982 (kit card) | .20 | .252 |
| `--ht-surface-muted` | .965 | .936 (kit soft) | .23 | .28 |
| `--ht-surface-sunken` | .94 | .909 (kit well) | .14 | .177 |
| `--ht-surface-raised` | .995 | 1.0 | .26 | .304 |
| `--ht-text` | .20 | .191 | .94 | .964 |
| `--ht-text-muted` | .45 | .426 | .74 | .80 |
| `--ht-text-subtle` | .50 | .50 | .68 | .68 |

Values are L (OKLCH lightness). Chroma and hue come from the kit (hue 255 to 265), set to 270 for all neutrals.

- **Borders become transparent.** `--ht-border` is the text colour at 8%, `--ht-border-strong` at 16%. They then work on every surface step. `--ht-border-input` stays solid and keeps its 3:1 rule.
- **Shadows lose their violet tint.** `--ht-shadow-*` use a neutral hue. Shapes stay as they are.
- **Unchanged:** accent, accent-soft, accent-text, focus, success, warning, danger, info, inverse, code colours, glass and dot screen formulas.
- **Tuning rule:** the numbers above are the start. If a pair fails `contrast.mjs` or axe, move the foreground, not the surface, and note it in the decision entry. Expect `--ht-text-subtle` on `--ht-bg` (light) and `--ht-accent-soft` on the new dark surface to need a nudge.

## Files

`src/tokens/tokens.css`, `scripts/contrast.mjs`, `docs/decisions.md` (new entry), `docs/a11y.md` (status line), `site/src/content/docs/foundations/color.mdx` (text says "violet-tinted neutrals"), `site/src/styles/theme.css` if it hardcodes neutrals.

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, `scripts/a11y-runner.js` on Storybook, then screenshots of a few stories in light and dark, and `npm run build --prefix site`.

## Left to the builder

Exact chroma per step, and any foreground nudges the contrast checks force.
