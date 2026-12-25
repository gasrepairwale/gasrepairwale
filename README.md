# gasrepairwale.com

Next.js 15 site for Gas Repair Wale (Pune, Mumbai, Hyderabad).

## Where to change things

| What | File |
|---|---|
| Services, options, prices, visit fee, labour cap, warranty | `data/catalog.ts` |
| Areas, pin codes, landmarks | `data/areas.ts` |
| Phone numbers, addresses, email | `lib/site.ts` |
| Switch a category off or on (steam cleaning is off) | `HIDDEN_CATEGORIES` in `data/catalog.ts` |
| "Common problems" on category pages | `data/problems.ts` |
| Which taps send a Telegram message | `ALERTS` in `lib/track.ts` |
| Service photos (800 x 800 webp) | `public/images/services/` |

After changing prices or areas, update `UPDATED` in `app/sitemap.ts`.

## Run

```
npm install
npm run dev
npm run build
```

## Environment variables (`.env.local`)

| Name | Use |
|---|---|
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Booking and call/WhatsApp click alerts |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Booking emails |
| `MAIL_TO`, `MAIL_FROM` | Optional. Both default to `SMTP_USER` |
| `BOOKING_DRY_RUN=1` | Local testing: logs the booking, sends nothing |

A booking shows as successful only when Telegram or email accepts it.

## Test a build while `npm run dev` is running

```
NEXT_DIST_DIR=.next-check npx next build
NEXT_DIST_DIR=.next-check BOOKING_DRY_RUN=1 npx next start -p 3190
```

Building into `.next` while the dev server runs breaks its CSS.
