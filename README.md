# Dr. Coffee

Trilingual (PT/EN/ES) menu and ordering site for **Dr. Coffee**, the coffee
counter of the Estácio Medical School | IDOMED Jaraguá do Sul, with real
Pix pre-payment. Built with Next.js (App Router) + TypeScript.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/` — routes, root layout (fonts, metadata), global styles (`globals.css`)
- `components/` — presentational + interactive sections (header, hero, menu,
  about, location, footer, cart drawer)
- `context/` — React contexts: language (`LanguageContext`), cart/checkout
  state machine (`CartContext`), toast messages (`ToastContext`)
- `lib/`
  - `menu-data.ts` — menu items, prices, per-language names/descriptions
  - `i18n.ts` — PT/EN/ES string dictionary
  - `pix.ts` — Pix "BR Code" (EMV/Bacen) payload builder + CRC-16 checksum
  - `local-store.ts` — tiny localStorage-backed store used via
    `useSyncExternalStore` for the language, cart and active-order state

## Editing the menu

Edit `lib/menu-data.ts` — each item has an id, category, price (BRL,
number), and a `name`/`desc` per language (`pt`/`en`/`es`).

## Editing Pix settings

Edit `PIX_CONFIG` in `lib/pix.ts` (pix key, receiver name, city). The
payload builder was diff-tested against the `pix-utils` reference library
and round-trip verified (rendered to a QR code and decoded independently)
before being ported here — see the comment at the top of the file.

QR codes are rendered client-side with the [`qrcode`](https://www.npmjs.com/package/qrcode)
package (`components/PixQRCode.tsx`).

## Known limitation

Payment confirmation is self-reported ("I've paid" is tapped by the
customer) — there's no backend wired up to verify the bank transfer
actually happened, and pickup codes are generated per-device rather than
from a shared counter (no shared order queue across customers/staff).
Both would need a small backend (or a hosted realtime store) to fix.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint
