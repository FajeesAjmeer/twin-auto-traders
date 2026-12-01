/**
 * Single source of truth for the site's production URL and shared SEO
 * defaults (used by usePageMeta for every page's canonical/OG tags).
 *
 * The canonical production host is www.twinautotraders.com. The apex
 * domain and the old twin-auto-traders.vercel.app domain 308-redirect to
 * it at the Vercel domain level. If the domain ever changes again, update
 * this AND the static copies in index.html, public/robots.txt and
 * public/sitemap.xml (those can't import from here).
 */
export const SITE_URL = "https://www.twinautotraders.com";

export const SITE_NAME = "Twin Auto Traders";

// Default social-share image (1200x630 — the size Facebook/WhatsApp/
// Twitter expect for a link preview card).
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const BUSINESS = {
  name: SITE_NAME,
  phone: "+94740505718",
  email: "twinautotraders@gmail.com",
  address: {
    locality: "Kalmunai",
    region: "Eastern Province",
    country: "LK",
  },
  sameAs: [
    "https://www.facebook.com/share/1HiqFvUcWe/",
    "https://www.instagram.com/twin_auto_traders",
    "https://www.tiktok.com/@twin_auto_traders",
  ],
};
