---
title: Reset Password
category: Authentication
summary: Centred card with one email field and a Send Reset Link button, and a link back to sign in.
---

## When to use

- The "Forgot password?" step of an email and password sign-in. Link to it from `login-01`.
- Any step where a person asks for a link by email and nothing else.

## When not to use

- Changing a password while signed in. Use a section of `settings-01`, which also asks for the current password.
- Choosing the new password. That is `new-password-01`, on the page the emailed link opens.

## How to adapt

- Keep one field and one primary button. Do not add other fields to this page.
- Show the same confirmation whether or not the address has an account. Swap the form for `ht-banner tone="success"` with text like "Check your inbox. If that address has an account, a link is on its way." Keep the "Back to sign in" link below it.
- The sub line already says "if it has an account". Keep that wording if you rename the page.
- Put a format error on the field with `error="…"`. Never use an error to say that an address has no account.
- Set `autocomplete="email"`. Password managers use it.
- Say how long the link works in the confirmation ("It expires in 1 hour"), and add a "Send again" action that is disabled for a short time after each send.

## Wiring

- On submit, send the email to your server, then always show the confirmation. Rate-limit by address and by IP on the server.
- The emailed link opens `new-password-01` with a single-use token. Expire the token on use and after a short time.

## Do not

- Do not say whether an account exists. It lets anyone test which addresses are registered.
- Do not send the new password by email.
- Do not change the panel width above 440px.
