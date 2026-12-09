# Settings pages from the Mullion kit: notifications and billing

Status: built. Follows `2026-12-10-kit-blocks.md` (reset password, new password, not found). Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md`.

## Intent

Two settings sub-pages are the biggest gaps left in the block set. Halftone's `settings-01` has one short notifications section (three switches and a frequency choice) and no billing page; `invoice-01` shows one invoice, not the account's billing. Add two blocks, `notifications-01` and `billing-01`, each a full settings sub-page. Take only the page type and its sections from the kit. Write the markup, copy and example data fresh from `ht-*` elements and `--ht-*` tokens, never from the kit.

## What each page holds

**`notifications-01`** (category Forms): a page title with a Save button; an events matrix (rows are events in groups, columns are channels: In App, Email, Chat, one checkbox per cell, with a note under it saying which alerts cannot be turned off); a Quiet Hours section (from and to times, days, and an "urgent alerts still come through" switch); a Daily Digest section (a switch, a send time, a channel, and what to include as checkboxes).

**`billing-01`** (category Billing): a page title with a Change Plan button; a Plan card (status tag, price, billing cycle, what is included, renewal date, Compare Plans and Cancel Plan); a Usage card (a meter per limit with used and limit, a reset date, and one sentence of forecast); a Payment Method card (card brand and last four digits, expiry, next charge, Update); a Billing Details list (invoice email, company, tax ID, Edit); and an Invoices table (number, date, amount, status tag, a Download icon button per row, and Download All).

## Goals

- Both blocks are built from existing components only: `ht-table`, `ht-checkbox`, `ht-switch`, `ht-select`, `ht-radio-group`, `ht-card`, `ht-description-list`, `ht-meter` or `ht-progress`, `ht-tag`, `ht-button`, `ht-icon`, `ht-alert-dialog` (named in the notes, not in the markup).
- They follow the block rules: `<name>-NN.html` and `.md`, `data-block` root, scoped selectors, tokens only, no script, notes with `## When to use` and `## How to adapt` (plus `## Wiring`, `## Do not`), a story export.
- They look like `settings-01`: a 960px reading width, the same title, lede and section rhythm, and they sit inside `app-shell-01`.
- Each is checked in light, dark and at 375px, with axe, and passes `node scripts/check-blocks.mjs <name>` and `npm run registry`.
- Phone width works without a horizontal scroll: the matrix keeps three narrow checkbox columns and lets the event text wrap; the invoices table drops its Date column at phone width, or stacks, as `list-01` does (the builder follows whichever `list-01` already does).

## Non-goals

- No new components, tokens or changes to existing blocks.
- No settings sub-navigation inside the blocks (the kit has General, Notifications, Members and Billing tabs). The notes say how to add it: put the pages in `app-shell-01` with `ht-nav-item` links, or use `ht-tabs` only when the tab content is on the same page.
- No payment form. The Payment Method card has an Update button only; the notes say to open the payment provider's hosted form, and never to collect card numbers in the app.
- No copy, example data or names taken from the kit.

## Constraints

- AGENTS.md block rules (above). Page-level `ht-card`s need an `h2` and a `<section>` root; no `<aside>` inside a section or main.
- Every checkbox in the matrix needs its own accessible name, for example `aria-label="Email: A run fails"`, because the visible label is the row. The notes say so.
- State is never colour alone: invoice status uses a tag with text; a meter near its limit adds text ("Almost full"), not just a colour.
- Example money and card data are plainly fake (a test card ending in 4242, round amounts).

## Approaches

1. **Matrix as a table of checkboxes (chosen).** Rows are events, columns are channels, a checkbox in each cell. Dense, scans well, adds a channel by adding a column, and agents recognise the pattern. Needs a clear accessible name per cell and a way to keep the event column readable at phone width.
2. **One row per event with a channel select.** Each event is a row with a multi-select of channels (or three switches inline). Simpler on a phone and simpler markup. Harder to compare events at a glance, and a multi-select hides the current choice until opened.

The billing page has one sensible structure (stacked cards); no fork there.

## Design (approach 1)

| Part | Rule |
|---|---|
| Layout | Root `<div data-block="…">` (like `settings-01`), `max-width: 960px`, title at 1.5rem in `--ht-font-display`, lede in `--ht-text-muted`. Page actions sit top right on wide screens and below the title on phones. |
| Notifications matrix | `ht-table` in an `ht-card`. Header row: Event, In App, Email, Chat. Group rows (Approvals, Runs, Workspace) as full-width subheading rows. Cells hold `ht-checkbox` with `aria-label`. Rows that cannot be turned off show a checked, disabled checkbox and a note under the table. |
| Quiet hours | `ht-switch` to turn on; two `ht-select` for From and To; `ht-radio-group` for Every Day, Weekdays, Weekends; an `ht-switch` "Urgent alerts still come through" that is on and explained. |
| Daily digest | `ht-switch`; `ht-select` for send time and channel; a group of `ht-checkbox` for what to include; a line saying where it goes and in which time zone. |
| Billing plan card | `ht-card` with an `ht-tag` for Active, the price large in `--ht-font-display`, an `ht-description-list` for cycle, included amount and renewal date, and two buttons: Compare Plans (default) and Cancel Plan (quiet). Cancel Plan opens an `ht-alert-dialog` (notes). |
| Usage | `ht-card` with one `ht-meter` per limit, label, "used / limit", and a one-line forecast ("At this pace you use about 40,000"). A meter at or above 90% shows the text "Almost full". |
| Payment method | `ht-card` with the brand and last four, expiry, next charge, and an Update button. |
| Billing details | `ht-description-list` in an `ht-card` with an Edit button. |
| Invoices | `ht-table` with Invoice, Date, Amount, Status (`ht-tag`), and an `ht-button` icon-only Download with `aria-label="Download invoice INV-0112"` per row, plus Download All in the card header. |

## Files

Per block: `src/blocks/notifications-01/notifications-01.html` and `.md`, `src/blocks/billing-01/billing-01.html` and `.md`, and two exports at the end of `src/blocks/blocks.stories.ts`. Shared: `docs/decisions.md` (one entry), `docs/a11y.md` (status line), `site/src/content/docs/getting-started/about.mdx` (a Shipped row). Block pages and counts are generated.

## Verify

`node scripts/check-blocks.mjs notifications-01 billing-01`, `npm run typecheck && npm run build` (registry), `npm test`, `npm run build --prefix site` (Node 22), axe over both block stories in light and dark, and screenshots in light, dark and at 375px. Specifically check: the matrix at 375px has no horizontal scroll and each checkbox has a unique accessible name; the meters' label, value and limit are read together; the invoices table keeps its header row and status text at phone width.

## Left to the builder

The example copy (dry, sentence case, labels in Title Case, per AGENTS.md). Whether the invoices table collapses or drops a column at phone width, following `list-01`. Whether `ht-meter` or `ht-progress` is the right element for a usage bar (use the one whose role matches "a measured amount out of a limit").
