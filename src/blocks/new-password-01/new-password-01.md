---
title: New Password
category: Authentication
summary: Centred card with a new password and a confirm field, a live checklist of the password rules, and a Save Password button.
---

## When to use

- The page an emailed reset link opens (see `reset-password-01`).
- A forced password change at first sign-in.

## When not to use

- Changing a password while signed in. That needs the current password too, so build it as a section of `settings-01`.
- Sign-up. Copy `login-01` and add the same rules list instead.

## How to adapt

- Keep the rules list and the field in step. Each rule is one `li`. Add `data-met` to a rule when the typed value passes it, and swap its icon from `minus` to `check-circle`. The block's CSS reads `data-met`, so nothing else changes.
- Change the rules to match your server's rules, exactly. The count and the wording must match what the server enforces, and the `minlength` on the field.
- Keep the hidden "Met:" and "Not met:" words. They make each rule's state readable without colour or icon.
- Show a mismatch as `error="Passwords do not match"` on the confirm field, after it loses focus, not on every keystroke.
- Show the account the page is for in the sub line, so a person on a shared machine sees whose password it changes.
- Set `autocomplete="new-password"` on both fields. Password managers then offer to generate and save one.
- Put server errors that are not about one field (link expired, link already used) in `ht-banner tone="danger"` above the form, with a link to `reset-password-01`.

## Wiring

- Run the same rules on the server. The checklist helps the person, it does not protect anything.
- Check against a list of common and leaked passwords on the server. The third rule in the markup is a stand-in for that check.
- On success, send the person to the app, signed in, or to `login-01` with a success banner. End other sessions if your policy says so.

## Do not

- Do not add a strength meter that only repeats the checklist.
- Do not ask for the current password on this page.
- Do not block paste on the fields.
- Do not change the panel width above 440px.
