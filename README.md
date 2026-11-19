# Twin Auto Traders

Website for Twin Auto Traders, a Japanese auto spare parts business in Sri Lanka.

**Live:** https://twin-auto-traders.vercel.app

## Features

- Home page with hero section, services, Japanese parts, why-choose-us and testimonials sections
- About, Products, Contact and Support pages
- WhatsApp floating button and click-to-chat link
- Email enquiry form on the Contact page
- Customer review form with admin approval (Supabase)
- Privacy Policy and Terms pages
- Per-page SEO metadata

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend / data:** Supabase
- **Hosting:** Vercel

## Run locally

```bash
git clone https://github.com/FajeesAjmeer/twin-auto-traders.git
cd twin-auto-traders
npm install
npm run dev
```

The review feature needs Supabase credentials in a local `.env` file
(see `src/lib/supabase.ts` for the variable names). Do not commit this file.

## Build

```bash
npm run build
```

## Author

Built and maintained by [Fajees Ajmeer](https://github.com/FajeesAjmeer).
