---
title: Notifications
category: Forms
summary: Settings page with a matrix of events by channel, a Quiet Hours section and a Daily Digest section, saved as one form.
---

## When to use

- The notification preferences page of an app with more than one channel (in app, email, chat) and more than a few kinds of alert.
- Put it inside `app-shell-01`, next to the other settings pages. The block keeps a readable width of 960px on its own.

## When not to use

- Three or four on and off choices for one channel. Use the Notifications section of `settings-01` instead: a short list of `ht-switch` is enough.
- Per-project or per-thread notification settings. Those need their own control in the place they apply.

## How to adapt

- One row is one event, one column is one channel. Add a channel by adding one `ht-table-header` and one cell per row. Remove one the same way. Keep the header class `notif-chan` so the columns stay narrow.
- Each group of events is its own `ht-table`. The first header cell is the group name. This keeps every table valid, with no spanning cells.
- Every `ht-checkbox` needs a `label` that names the channel and the event ("Email: A run fails"). The visible text is the row, so without `label` a screen reader hears "checkbox" and nothing else.
- An alert that cannot be turned off for a channel is `checked disabled`, with a sentence under the matrix card title saying so. Never hide the checkbox: people need to see that it is on.
- Name every field in the form so the whole page submits as one form. Use one `name` per cell, as in the markup.
- Replace Quiet Hours and Daily Digest with the sections your app needs, or delete them. Keep one primary button: Save Changes. Send a Test stays `variant="default"`.
- Keep the sentence "Failures still come through" or its equivalent next to Quiet Hours. People should know what quiet hours do not hold back.
- Use the product voice for the lede: short and dry. Replace it, do not remove it.

## Wiring

- Save Changes posts the whole form. On success, show an `ht-toast`. On failure, keep the form as it is and show the error in an `ht-banner tone="danger"` above the form.
- Send a Test sends a test alert to every channel that is on, using the values on screen (not the saved ones). Show the result in an `ht-toast`.
- Time values are in the workspace time zone. Say which one near the digest.
- Turning off Quiet Hours or Daily Digest with its switch should disable the fields under it. Do this in your app code, not in the block.

## Do not

- Do not use one checkbox for a whole column or row with no way to see what it sets. Add a "Select all" only with a visible label.
- Do not let someone turn off every channel for an alert that needs a reply (approvals, security). Keep one channel on and disabled.
- Do not use colour alone for on and off. The checkbox already has a tick.
- Do not widen the page past 960px. A matrix that wide is hard to read across.
