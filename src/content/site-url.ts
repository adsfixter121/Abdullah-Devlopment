/**
 * Canonical production origin — the one place the site URL is defined.
 * Override with NEXT_PUBLIC_SITE_URL (e.g. a custom domain); on Vercel the
 * production domain is picked up automatically. Server-side use only
 * (VERCEL_* vars aren't exposed to the browser).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://abdullah-al-nur.vercel.app")
).replace(/\/+$/, "");
