/**
 * Resolve the public site base URL automatically across Vercel, Netlify,
 * Cloudflare Pages, or explicit NEXT_PUBLIC_SITE_URL configuration.
 */
export function getSiteBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim().replace(/\/$/, "");
  if (vercelProd) return vercelProd.startsWith("http") ? vercelProd : `https://${vercelProd}`;

  const vercelPreview = process.env.VERCEL_URL?.trim().replace(/\/$/, "");
  if (vercelPreview) return vercelPreview.startsWith("http") ? vercelPreview : `https://${vercelPreview}`;

  const netlify = process.env.URL?.trim().replace(/\/$/, "");
  if (netlify) return netlify;

  const cfPages = process.env.CF_PAGES_URL?.trim().replace(/\/$/, "");
  if (cfPages) return cfPages;

  return "http://localhost:3000";
}
