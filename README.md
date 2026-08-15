# Landing Page Message Auditor

Compare an ad with its landing page and expose promise, audience, offer, CTA, and language mismatches before they waste campaign traffic.

[![Verify](https://github.com/Jamilof1/landing-page-message-auditor/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Jamilof1/landing-page-message-auditor/actions/workflows/ci.yml)
[View in Jamil Darwish's portfolio](https://jamildarwish.com/#marketing-systems-lab) · [MIT License](./LICENSE)

![Landing Page Message Auditor interface](./public/preview.png)

## What it proves

- Transparent message-match scoring and gap detection
- Separate checks for audience, offer, CTA, headline, and body copy
- Optional bring-your-own-key AI critique through a server-side proxy
- Actionable findings in a premium, responsive workspace

## Quick start

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Jamilof1/landing-page-message-auditor.git
cd landing-page-message-auditor
npm install
npm run dev
```

Demo mode needs no key. For AI critique, copy `.env.example` to `.env`, add `AI_API_KEY`, and restart. The secret remains on the local server.

## Commands

```bash
npm run dev
npm test
npm run build
npm start
```

React, TypeScript, Vite, Vitest, plain CSS, and a dependency-free Node proxy. Local analysis stays in the browser; AI mode sends the displayed copy only after an explicit click. Treat the score as a review aid, then validate changes with real conversion data.

MIT License. Built by [Jamil Darwish](https://jamildarwish.com/).
