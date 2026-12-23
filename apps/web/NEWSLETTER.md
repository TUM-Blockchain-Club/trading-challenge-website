# Trading Challenge email updates

This is an interest list. Competition registration is separate.

The [main website](https://github.com/TUM-Blockchain-Club/website/blob/fcf9b23cb7832b7f104ca68acaffa029ae8492b9/docs/newsletter-mailgun-integration.md)
accepts an email and source plus a honeypot. Its token and confirmation route
would discard name and school. This app uses the same database-free approach
with its own list, consent text and secret. No change to the main site is needed.

## Before enabling

Confirm the Challenge list and sender with TUM Blockchain. Review the privacy
notice for the four fields, set a retention period and include an unsubscribe
link in campaigns. Limit POST traffic to the signup route at the hosting edge
before enabling mail. Keep test and production lists separate.

Set the following **server-only** values on the web app. Never prefix them
with NEXT_PUBLIC or commit their values. If using pnpm dev, put local settings
in apps/web/.env.local so Next loads them directly.

| Variable | Purpose |
| --- | --- |
| MAILGUN_API_KEY | Raw Mailgun EU API key with permission to send messages and manage list members |
| MAILGUN_DOMAIN | Verified sending domain only, without a scheme, path or email address |
| NEWSLETTER_FROM | Approved sender name and address |
| TRADING_NEWSLETTER_LIST | Dedicated Challenge mailing list address |
| TRADING_NEWSLETTER_SECRET | Independent, randomly generated secret of at least 32 characters |
| TRADING_NEWSLETTER_ORIGIN | Canonical HTTPS site origin without a trailing slash |

After changing Vercel settings, deploy the TUM Blockchain project
`trading-challenge-website` again. Open the [official form](https://trading.tum-blockchain.com/#newsletter)
to check the deployment. All four Get notified links use this destination
when copied or opened in another tab. GET /api/newsletter reports availability for the
current origin without sending mail. A configured deployment on an alternate
host returns the public signup URL instead of accepting details there.
Without configuration, POST returns 503 and the dialog offers the general
club newsletter. The independent `trading-challenge-website-web` deployment
also offers the official form link without collecting details or needing credentials.

## Troubleshooting email delivery

On the canonical host, GET /api/newsletter checks the [Mailgun EU sending domain](https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domains/get-v4-domains--name-).
Each server shares the result for one minute. Invalid authentication, a missing
domain or an inactive domain disables the form. A domain lookup timeout or
forbidden read leaves the send attempt available. An enabled form alone does
not verify delivery or list membership.

In the [production logs](https://vercel.com/tumblockchains-projects/trading-challenge-website/logs),
search for `Newsletter Mailgun`. The app logs only the operation (`domain`, `send`
or `subscribe`) and a status or failure category. For a failed `send`, check
the raw API key for 401, its sending permission for 403, the verified domain
and EU region for 404, and the sender address and message fields for 400.
For 429, 5xx or a timeout, check provider availability and limits before retrying.
List settings affect only the later `subscribe` operation. Do not rotate
the confirmation secret to troubleshoot a send failure.

## Signup and confirmation

1. POST /api/newsletter accepts firstName, lastName, school and email as JSON.
   The website field is a bot trap. The route sends a plain-text email via
   [Mailgun EU](https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/messages/post-v3--domain-name--messages).
2. The encrypted token carries the fields for 48 hours. GET /api/newsletter/confirm
   displays a confirmation button. GET and HEAD are read-only. Only POST adds the member to the
   [Mailgun list](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/mailing-lists).
   The member address and name are accompanied by firstName, lastName, school,
   source and double opt-in timestamps and consent version in member variables.
3. No pending signup table is used. Treat links as sensitive and omit query
   strings from logs. A link can be reused until expiry, including after an
   unsubscribe. Rotating the secret or changing the origin, list or consent
   version invalidates all outstanding links.

Run `pnpm build` then `node --test apps/web/tests/*.mjs` from the root with Node 24+
to check the rendered signup links, local search and mocked mail requests.
Before launch, use an approved test recipient
and test list to verify delivery, confirmation, member fields and unsubscribe.
