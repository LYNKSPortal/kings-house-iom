# Kings' House — Website

A complete rebuild of [kingshouse.im](https://www.kingshouse.im) — a historic Georgian
guest house on Queens Promenade, Douglas, Isle of Man.

## Stack

- **Next.js 16** (App Router, React 19, Server Components)
- **TypeScript**, **Tailwind CSS v4**
- **Motion** for scroll-triggered animations (respects `prefers-reduced-motion`)
- **Resend** for the contact form (server-side, honeypot spam protection)

## Develop

```bash
npm install
cp .env.example .env.local   # add RESEND_API_KEY for the contact form
npm run dev
```

## Environment variables

| Var | Purpose |
| --- | ------- |
| `RESEND_API_KEY` | Contact form email delivery (required in production) |
| `CONTACT_FROM` | Verified Resend sender address |
| `CONTACT_TO` | Recipient (defaults to bookings@kingshouse.im) |

Without `RESEND_API_KEY` the form returns a friendly error and the rest of the
site is unaffected.

## Deploy

Deploy to Vercel — no extra config needed. Security headers and redirects
(`/about` → `/history`) live in `next.config.ts`. Bookings link out to the
existing system at `book.kingshouse.im`.
