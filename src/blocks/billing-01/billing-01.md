---
title: Billing
category: Billing
summary: Billing page with the plan and its renewal, usage against each limit, the payment method, billing details, and a table of invoices with downloads.
---

## When to use

- The billing page of a paid workspace or account: what the plan is, what is used, how it is paid, and past invoices.
- Put it inside `app-shell-01`, next to the other settings pages. The block keeps a readable width of 960px on its own.
- The Download action on a row opens one invoice. Link the invoice number to `invoice-01` if you also show invoices in the app.

## When not to use

- One invoice with its lines. Use `invoice-01`.
- A pricing page for people who have no plan yet. This block assumes there is a plan.
- A shop checkout. This page never takes a payment itself.

## How to adapt

- Keep the order: plan, usage, payment, details, invoices. People look for the plan and the next charge first.
- Replace the usage bars with the limits your plans have. Each is an `ht-progress` with `label`, `value` and `max`, and a plain line of text under it ("31,240 of 50,000"). Never show only a bar.
- A limit at 90% or more gets `tone="warning"` and the words "Almost full". At 100% use `tone="danger"` and say what happens ("New runs wait until Dec 1").
- Keep the forecast sentence ("At this pace you use about 40,000") only if you can compute it. Remove it otherwise.
- Status is always a tag with text: Paid, Open, Failed, Refunded. Never colour alone.
- Every icon-only button in the invoice rows needs an `label` on its icon that names the invoice ("Download invoice INV-0112").
- Use plainly fake data in examples: a test card ending in 4242 and round amounts.
- On a phone the Date column drops. The invoice number and amount stay.
- Keep one primary button on the page: Change Plan. Compare Plans stays `variant="default"` and Cancel Plan stays `variant="quiet"`, so it is never the loudest thing.

## Wiring

- Cancel Plan: call `show()` on the `ht-alert-dialog`. Say what is lost and what is kept, and when it takes effect. On `confirm`, set `confirm-disabled` while the request runs, then show the new state on this page.
- Update (payment method): open your payment provider's hosted form or its own sheet. Never put card number fields in this app. Show only the brand, the last four digits and the expiry.
- Edit (billing details): open an `ht-dialog` or `ht-sheet` with an `ht-input` for each field. Check the tax ID format on the server.
- Download: link to a PDF the server signs for a short time. Download All returns a single archive.
- Change Plan and Compare Plans go to your plans page. Show the price change and the date it starts before the person confirms.

## Do not

- Do not show a full card number, ever. Do not log it.
- Do not hide the next charge and its date. It is the most important number on the page.
- Do not make Cancel Plan a primary or danger button on the page. The danger styling belongs in the confirmation dialog.
- Do not show usage as a percentage alone. People need the real numbers.
- Do not widen the page past 960px.
