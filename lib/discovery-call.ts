const allowedHosts = new Set([
  "calendly.com",
  "www.calendly.com",
  "cal.com",
  "www.cal.com",
  "calendar.google.com",
  "calendar.app.google",
]);

export function getDiscoveryCallUrl(): string | null {
  const configured =
    process.env.NEXT_PUBLIC_DISCOVERY_CALL_URL?.trim();

  if (!configured) return null;

  try {
    const url = new URL(configured);

    if (
      url.protocol !== "https:" ||
      !allowedHosts.has(url.hostname) ||
      url.username ||
      url.password ||
      url.port ||
      url.pathname === "/"
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}
