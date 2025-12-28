export function validateGoogleMapsUrl(url: string): boolean {
  if (!url) return false;

  try {
    const parsed = new URL(url);
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:';

    // Normalize hostname for matching variations
    const host = parsed.hostname.toLowerCase();
    const isGoogleMapsHost =
      host.includes('google.com') ||
      host.includes('maps.google.com') ||
      host.includes('goo.gl') ||
      host.includes('maps.app.goo.gl') ||
      host.includes('google') ||
      host.includes('maps');

    return isHttp && isGoogleMapsHost;
  } catch {
    return false;
  }
}
