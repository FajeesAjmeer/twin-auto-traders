# Twin Auto Traders — V5

React / TypeScript / Vite website for Twin Auto Traders, a Japanese vehicle parts business in Sri Lanka. This source archive is a separate upgraded copy, not a live deployment. Existing V4 branding, routes, content, business contact destinations, SEO metadata and responsive automotive design are retained.

## Run locally (VS Code)

Extract the archive, open the `twin-auto-traders-upgraded` folder, and run:

```bash
npm ci
npm run dev
```

Use the Local URL printed in the terminal. For a phone on your trusted local Wi-Fi network, use `npm run dev -- --host 0.0.0.0` and open the printed Network URL on the phone. Do not use the basic Live Server extension to open Vite's source index.html directly. Stop the dev server when testing is done.

```bash
npm run build
npm run lint
npx tsc -p tsconfig.app.json --noEmit
```

The source archive excludes node_modules, generated dist, and local secrets. Vercel SPA routing configuration is retained.

## What's new in V5

- Deleted the invented sample testimonials. The review section only renders rows returned as approved by the existing Supabase review query, with nonempty names/text and valid ratings. Empty or unavailable review results leave no blank section. Verify existing live review records before publication; no database records or policies were changed.
- Removed the unused AdminReviews and ReviewForm source files, including their embedded administrator password. The read-only client review display remains. No new admin login or review submission system was created.
- Startup screen is shown on the first document load per browser tab session, and is skipped on refresh and subsequent navigation in that session. Minimum intro is 300ms plus 200ms fade (approximately 0.5 seconds for a ready page); actual load time can be longer. Independent failsafe unlocks the page at 2.5 seconds; reduced-motion users skip the animation. If session storage is blocked the short intro can replay.
- Shared scroll reveal now uses 48px travel and 0.9-second duration, while preserving the existing reduced-motion alternative.
- Original 10-second hero video: optimized H.264 MP4, 1280 × 720, 24fps, 767,506 bytes (0.77 MB), down from 3,047,566 bytes (about 75% smaller). Compression is lossy; the original ZIP remains unchanged. FFmpeg full-video SSIM versus source was 0.988692.
- Product enquiries retain brand/category preselection and add model, year, part needed and optional chassis/VIN. All entered details are encoded into a WhatsApp draft. Customer-entered text is kept in component state, rather than the site's query URL.
- Contact enquiry can open a prefilled email or WhatsApp draft. Full name and message are required, while email address is required only for the email option. Clicking a channel opens its draft; the customer reviews and sends it manually.
- Smaller professional Contact heading (max 54px desktop / 40px phone), smaller exact-shape TA emblem (29 × 21px desktop, 25 × 18px mobile), and footer social icons in black on neutral backgrounds. Hero facts now say "All island supply" / "All over Sri Lanka", with a link to Contact.
- Removed the rejected Google Maps embed URL. Until the owner supplies the real embed, the Contact location card links to Kalmunai in Google Maps; it does not display an unverified storefront pin or a broken iframe. The optional embed can be configured as explained below.

## Configure the real Google Maps embed (optional)

1. Open your verified business location in Google Maps.
2. Select Share, Embed a map and Copy HTML. Copy only the iframe's `src` URL.
3. Create `.env.local` in the project root and add:

```dotenv
VITE_GOOGLE_MAPS_EMBED_URL="PASTE_THE_REAL_GOOGLE_MAPS_EMBED_SRC_HERE"
```

4. Restart Vite. To use this on Vercel, set the same public environment variable before building. The app checks for an HTTPS Google Maps share/embed URL containing a pb parameter, but Google must validate the actual embed data. Test it online before deploying. Open Maps remains a regional location link until you configure the exact destination in Contact.tsx.

## Release validation and deployment

The production build and TypeScript check pass, and ESLint has zero errors and seven existing React Fast Refresh warnings. Browser validation uses local fixtures for external review requests, and intercepts external message drafts rather than sending them. No live website, review database, map service, mail account, or WhatsApp conversation was changed or verified. The existing dependencies have not been upgraded; review dependency audit findings, confirm business figures and live destinations, and back up the live website before publishing.

Original design assets and source media retained from the provided V4 archive; optimized video uses the same footage. The quality inspection illustration from V2 is AI-generated, not an actual photo of company employees or premises. Font licences are in `src/assets/fonts`.

Final local Chromium checks passed at 320, 390, 768 and 1440px: no horizontal scroll overflow or page errors; first-visit overlay took approximately 511–539ms, repeat loads skipped the overlay, and a simulated unavailable application bundle released it at 2501ms. Also verified the smaller heading/logo, five black social icons, generated WhatsApp drafts from both forms, conditional email validation, approved-only/empty/error review fixtures, and reduced-motion behavior. Live email and WhatsApp sending were not performed.
