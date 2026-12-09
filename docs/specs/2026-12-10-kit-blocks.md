# Blocks from the Mullion kit's screens

Status: approved (three small pages) and built (2026-12-10). Final notes are in `docs/decisions.md`. Last item of the kit refresh. Research: vault note `Projects/halftone/ideas/2026-12-09-mullion-kit-comparison.md` (screen list).

## Intent

The kit has 30 screens. Halftone has 20 blocks. Compare them, find the page types Halftone lacks, and add blocks for the best gaps. A block is a page section an agent can copy and adapt (`src/blocks/<name>-NN/`, rules in AGENTS.md). Take only the page type and its structure from the kit, never its markup, copy or names. Every block is written fresh from `ht-*` elements and `--ht-*` tokens, with its own text.

## What the kit has, and what Halftone already covers

| Kit screen | Halftone block | Status |
|---|---|---|
| Overview | `dashboard-01` | covered |
| Sign in | `login-01` | covered |
| Settings, Settings members | `settings-01`, `members-01` | covered |
| Workflows, Workflows compact, Folder | `list-01` | covered (compact is a density, not a page) |
| Workflow detail, Run detail | `detail-01` | covered |
| Run history, Live queue | `activity-feed-01`, `log-viewer-01`, `status-01` | covered |
| New workflow (3 steps) | `wizard-01` | covered |
| Workflows empty / error / loading | `patterns/empty-states`, `ht-empty-state`, `ht-skeleton` | covered as patterns |
| Workflows menu, Workflows modal, Command palette | components `ht-menu`, `ht-dialog`, `ht-command` | covered as components |
| **Reset password** | none | **gap** |
| **New password** (with a requirements checklist) | none | **gap** |
| **Two-step check** (6-digit code) | none | gap, needs a code input (see below) |
| **Not found** (404) | none; `interstitial-01` is a different page | **gap** |
| **Settings: Notifications** (event by channel matrix) | none; `settings-01` has one switch list | **gap** |
| **Settings: Billing** (plan, usage, payment method, invoices) | `invoice-01` is one invoice, not the billing page | **gap** |
| **Integrations** (cards with connect state) | none | gap |
| **Approvals** (queue with approve and reject) | none | gap |
| **Mullion AI** (chat page with a prompt box) | none | gap, and it uses `ht-prompt` |

## Goals

- Add blocks for the gaps whose parts all exist as Halftone components today.
- Each block follows the block rules: `<name>-NN.html` and `.md`, `data-block` root, selectors scoped to it, tokens only, no script, notes with `## When to use` and `## How to adapt` (plus `## Wiring` and `## Do not` where they help), a story export in `src/blocks/blocks.stories.ts`.
- Each block is checked in light, dark and at phone width, and with axe.
- `node scripts/check-blocks.mjs <name>` and `npm run registry` pass.

## Non-goals

- No new components. Two gaps would need one (a 6-digit code input for the two-step check; none for the rest). The two-step check is left out until a code input exists, because a block that fakes it with six unrelated inputs teaches agents a bad pattern.
- No copy of the kit's text, names, numbers or layout details beyond the page type. Blocks use neutral example content, as the current blocks do.
- No change to existing blocks, tokens or components.

## Constraints

- AGENTS.md block rules (above). Page-level `ht-card`s need an `h2` and a `<section>` root; no `<aside>` inside a section or main.
- The site generates block pages and counts from `src/blocks/`. Hand-written pages to check: `getting-started/about.mdx` (a Shipped row), and `patterns/*` only if a pattern page names a block.
- Wiring is described in the notes, not in a script.

## Approaches

1. **Small centred pages first (chosen).** Three blocks: `reset-password-01`, `new-password-01` and `not-found-01`. They finish the sign-in family, add the missing error page, and use only existing components in a layout like `login-01` and `interstitial-01`. Low risk and quick to review. The bigger pages (`notifications-01`, `billing-01`, `chat-01`, `integrations-01`, `approvals-01`) follow in later specs, one batch at a time, with the same workflow.
2. **The six best gaps in one go.** Add `notifications-01`, `billing-01` and `chat-01` as well. More value at once. A bigger review, and the three big pages need real design decisions (matrix layout, usage meters, chat message list) that deserve their own fork.

## Design (approach 1)

| Block | Page | Components | Notes |
|---|---|---|---|
| `reset-password-01` (Authentication) | A centred card: title, one sentence, an email field, a primary Send Link button, a link back to sign in. A second state in the notes (not markup): the confirmation text shown after sending. | `ht-card`, `ht-input`, `ht-button`, `ht-link` if present, else `ht-button variant="quiet"` as a link | Field error wiring for an unknown address is described in `## Wiring`. Never say whether the account exists (the notes say why). |
| `new-password-01` (Authentication) | A centred card: a new-password field and a confirm field, a live requirements checklist (length, a number or symbol, not a common password) with a check or dot per rule, a Save Password button. | `ht-card`, `ht-input` (type password), `ht-icon`, `ht-button`, `ht-progress` or `ht-meter` for strength only if it reads well | The checklist is a list in the block with `aria-live="polite"` text. Notes say to check the rules on the server too. |
| `not-found-01` (Feedback) | A centred page: a large mono eyebrow "404", a heading, one sentence, a primary Go Home button and a quiet Go Back button, and a short list of useful links. | `ht-empty-state` if it fits, else `ht-card`; `ht-button`; `ht-kbd` for the search shortcut hint | Notes cover the server-error variant (500 with a Retry) as a How to adapt step, not a second block. |

Each block's notes carry the rules an agent can follow (what to keep, what to swap, what not to do), as the current blocks do.

## Files

Per block: `src/blocks/<name>-NN/<name>-NN.html`, `src/blocks/<name>-NN/<name>-NN.md`, one export in `src/blocks/blocks.stories.ts`. Shared: `docs/decisions.md` (one entry), `site/src/content/docs/getting-started/about.mdx` (a Shipped row). The component lists and block pages are generated.

## Verify

`node scripts/check-blocks.mjs <name>` for each, `npm run typecheck && npm run build` (registry), `npm test`, `npm run build --prefix site` (Node 22), axe over each block story in both themes, and screenshots in light, dark and at phone width (375px).

## Left to the builder

The exact example copy (dry, sentence case, labels in Title Case, per AGENTS.md). Whether `ht-empty-state` or a plain card suits the 404 page. Whether a strength meter earns its place in `new-password-01`; leave it out if it only repeats the checklist.
