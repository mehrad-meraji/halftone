# Trays from the Mullion kit: toggle group and tabs

Status: approved (keep the tray) and built (2026-12-09). Final values are in `docs/decisions.md`. Phase two of the kit refresh, third step (after buttons and fields). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

The kit's segmented control is a pressed-in tray holding a row of segments. The selected segment is a raised face. Halftone's `ht-toggle-group` and `ht-tabs` are already trays, but flat: a translucent tray and a plain light pill. Give both the kit's treatment, using the same well and the same face recipe as the fields and the button. Use measured values only, never the kit's code.

## Goals

- The tray is a well: `--ht-surface-sunken` with `--ht-shadow-well` and the hairline ring it already has.
- The selected item is a small version of the button's default face: gradient, top highlight, hairline edge, soft shadow.
- Both components use the same recipe, so a toggle group beside a tabs bar looks like one family.
- No API change. Sizes, orientation, `fit`, counts, prefix slots, parts, events and keyboard behaviour stay.
- Contrast: label and count text on the lightest and darkest point of the face, and on the tray and the hover fill, keep 4.5:1. Axe: 0 violations.

## Non-goals

- `ht-toggle` (the single pressed button) does not change. Its pressed state is an accent tint, a different job. It follows with the icon-button family later.
- No underline tabs (see Approaches). No new variants.
- No change to radii (tray 6px for the group, 10px for tabs, items concentric), heights, or focus outlines. The 2px items-apart spacing leaves no room for a gap-and-ring, so the existing 2px outline stays.
- No new tokens. The recipe uses `--ht-shadow-well` and local `color-mix` values.

## Constraints

- AGENTS.md: tokens only, no cross-component imports, JSDoc on public parts, each file stays copyable. `toggle-group.ts` holds both the group and its item, and `tabs.ts` holds `ht-tabs`, `ht-tab` and `ht-tab-panel`.
- `forced-colors` rules in the toggle group stay as they are.
- `prefers-reduced-motion` stays honoured.

## Approaches

1. **Tray, restyled as the kit's segmented control (chosen).** Same layout and markup as today. Only the tray fill, the selected face and the disabled opacity change. Small, safe, keeps vertical tabs and `fit` working.
2. **Kit underline tabs.** The kit's actual tabs are plain text on a hairline baseline with a 2px dark underline under the selected one and a paler underline on hover. It is the most faithful for tabs, but it drops the tray, needs new layouts for `fit` and vertical orientation, and makes `ht-tabs` look different from `ht-toggle-group`. Better as a separate `variant="underline"` later.

## Design (approach 1)

| Part | Rule |
|---|---|
| Tray (`ht-toggle-group` host, `ht-tabs` `.list`) | Fill `--ht-surface-sunken`. Shadow `var(--ht-shadow-well), inset 0 0 0 1px var(--ht-border)`. Replaces the 5% tint in tabs and the plain ring in the group. |
| Selected face | Gradient from `--ht-surface-raised` to the same colour mixed 6% toward black. Shadow `inset 0 1px 0 0 color-mix(in oklab, white 10%, transparent), 0 0 0 1px color-mix(in oklab, var(--ht-text) 10%, transparent), 0 6px 8px -6px color-mix(in oklab, black 30%, transparent)`. Replaces `--ht-shadow-sm` + border (group) and the `surface + white 12%` pill (tabs). |
| Labels | Unselected `--ht-text-muted`, selected `--ht-text` (group already does this). Tabs get the same: unselected `--ht-text-muted` (was `--ht-text`), selected `--ht-text`. Selected weight 500 in both. |
| Hover (unselected) | Unchanged: `--ht-text` at 7.5%. |
| Count (group) | Unchanged: `--ht-text-subtle`, `--ht-accent-text` when pressed. |
| Disabled | Opacity 0.4 (was 0.55 in the group, 0.5 in tabs). |
| Focus | Unchanged (2px outline). |
| Motion | Unchanged. The face gradient fades with the existing background and shadow transitions. |

## Files

`src/components/toggle-group/toggle-group.ts`, `src/components/tabs/tabs.ts`, `scripts/contrast.mjs` (rows below), `docs/decisions.md` (new entry), `AGENTS.md` (the styling line: add toggle group and tabs), `site/scripts/gen-components.mjs` (badges: toggle-group and tabs, clear the field ones), `site/src/content/docs/getting-started/about.mdx` (Shipped row).

New `contrast.mjs` rows, both themes: pressed label (`--ht-text`) and pressed count (`--ht-accent-text`) on the face's bottom stop; unselected tab label (`--ht-text-muted`) on the tray (sunken); tab label hover (`--ht-text`) on the hover fill over the tray; the group's existing rows re-checked.

## Verify

`npm run typecheck && npm run build`, `node scripts/contrast.mjs`, axe on every story in both themes, `npm test`, `npm run build --prefix site` (Node 22). Screenshots in light and dark of the toggle group (sizes, counts, icons, disabled item, pressed), tabs (default, `fit`, vertical, disabled tab), and the blocks that use them (`dashboard-01`, `search-results-01`, `inbox-01`).

## Left to the builder

The exact shadow size on the small face, if a screenshot shows it too heavy at 24px height. Hover text on tabs, if a contrast row forces it.
