export function validateMapUrl(url: string): boolean {
  if (!url) return false;

  try {
    const parsed = new URL(url);
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:';

    const host = parsed.hostname.toLowerCase();

    const validHosts = new Set([
      'maps.google.com',
      'maps.app.goo.gl',
      'www.google.com',
      'www.bing.com',
      'maps.apple.com',
      'www.openstreetmap.org',
    ]);

    const isKnownHost = validHosts.has(host);

    // Require path to look like a map link
    const hasMapPath =
      parsed.pathname.startsWith('/maps') ||
      parsed.pathname.includes('/place') ||
      parsed.pathname.includes('/search') ||
      parsed.pathname.includes('/directions');

    // Special case: www.google.com must have /maps path
    if (host === 'www.google.com' && !parsed.pathname.startsWith('/maps')) {
      return false;
    }

    return isHttp && isKnownHost && hasMapPath;
  } catch {
    return false;
  }
}
