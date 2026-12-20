// Only emit absolute SEO links when a real deployment origin is available.
function origin() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const configured = process.env.SITE_URL || (host && "https://" + host);
  if (!configured) return;
  const u = new URL(configured);
  if (
    u.protocol !== "https:" ||
    u.username ||
    u.password ||
    u.href !== u.origin + "/"
  )
    throw new Error(
      "SITE_URL must be an HTTPS origin with no path, credentials or query.",
    );
  return u.origin;
}

export const siteOrigin = origin();
export const shareImages = siteOrigin
  ? [{ url: siteOrigin + "/share.png", width: 1200, height: 630 }]
  : [];
