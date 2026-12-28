---
type: Readme
title: bike-workshop
description: "An example app for ikarita: a small bike workshop in Next.js, with its map in the repository and a pull request that shows the comment of ikarita."
---

# Bike workshop

Maintained by adusingi. AI tools wrote much of the code.

This is an example for [ikarita](https://ikarita.dev), the map of your code. It is
no real shop. The app is small, but it runs: a mechanic starts a repair, ends it,
and the customer gets an e-mail and an invoice.

## See the map

- **In this repository:** [docs/ikarita/](docs/ikarita/README.md) has one page for
  each part of the code: what it does, what it uses and what uses it. ikarita writes
  these pages at each commit.
- **As a picture:** [open the live map](https://ikarita.dev/example). For the map of your
  own copy, clone the repository, [install ikarita](https://ikarita.dev), and run
  `ikarita open`.
- **In a pull request:** [this example](https://github.com/ikarita-dev/bike-workshop/pull/1)
  changes how a repair ends. The comment of ikarita names the changed parts and the
  URLs to check.

## Start the app

You need Node.js 20.9 or later, and Docker for the database.

```sh
cp .env.example .env
docker compose up --wait
npm ci
npm run build
npm start
```

Open <http://localhost:3000>. Log in with `mechanic@example.com` and the code
`123456`. The first start of the database makes the tables and some invented data.
To work on the code, use `npm run dev` in place of the last two commands.

Payments and e-mails are off until you set their keys in `.env`. The app says so on
the pages of an invoice and of a repair:

| To turn on | Set |
| --- | --- |
| Payments by card (Stripe) | `STRIPE_SECRET_KEY`. Send the event `checkout.session.completed` to `/api/payments`, and set `STRIPE_WEBHOOK_SECRET` |
| E-mails to the customers | `SMTP_URL` and `MAIL_FROM` |

Do not use this app for a real shop. The login is only an example: the app looks if
the browser has a session, not if the session is valid.

## Licence

Licensed under either of the [Apache License, Version 2.0](LICENSE-APACHE) or the
[MIT license](LICENSE-MIT), at your option.
