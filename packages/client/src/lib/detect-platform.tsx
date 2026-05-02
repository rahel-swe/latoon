export type Platform =
   | 'facebook'
   | 'instagram'
   | 'linkedin'
   | 'twitter'
   | 'unknown';

export const detectPlatform = (url: string): Platform => {
   try {
      const { hostname } = new URL(url);
      const domain = hostname.replace('www.', '');

      if (domain.includes('facebook.com')) return 'facebook';
      if (domain.includes('instagram.com')) return 'instagram';
      if (domain.includes('linkedin.com')) return 'linkedin';
      if (domain.includes('twitter.com') || domain.includes('x.com'))
         return 'twitter';

      return 'unknown';
   } catch {
      return 'unknown';
   }
};
