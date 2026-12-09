---
title: Not Found
category: Feedback
summary: Centred 404 page with a heading, one sentence, Go Home and Go Back buttons, a short list of useful links and a search hint.
---

## When to use

- The page for any address the app does not have (404).
- A page the person may not see, when you prefer not to say it exists. Use the same page and the same words.

## When not to use

- A failed request on a page that otherwise works. Use `ht-empty-state tone="error"` inside that page, with a Retry action.
- An action that needs a sign-in. Send the person to `login-01` and back after.

## How to adapt

- Keep one primary button: Go Home. Go Back stays `variant="default"`.
- Point Go Home at the page a signed-in person lands on, and at the sign-in page for a signed-out person.
- Replace the three links with the three places people most often mean. Keep it to three to five.
- For a server error (500), change the eyebrow to "Error 500", the heading to "Something Broke", the sentence to say it is not their fault and that it is logged, and make the primary button "Try Again" (reload the page). Keep Go Home as the other button.
- The sentence is the product voice: short and dry. Replace it, do not remove it.
- Remove the search hint if the app has no search shortcut.

## Wiring

- Serve this page with the HTTP status 404 (or 500 for the server-error version). A friendly page with a 200 status confuses search engines and monitors.
- Go Back calls `history.back()`. If the person arrived from another site, send them Home instead.
- Log the missing path so broken links can be found.

## Do not

- Do not auto-redirect from this page. People need to see that the link failed.
- Do not blame the person. Do not make a joke of a lost record.
- Do not change the panel width above 480px.
