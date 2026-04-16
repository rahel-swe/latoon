import { PhoneNumberUtil } from 'google-libphonenumber';
const phoneUtil = PhoneNumberUtil.getInstance();

export const splitPhoneNumber = (phoneNumber: string) => {
   try {
      if (!phoneNumber) {
         return { countryCode: '+93', mobile: '' };
      }
      const parsed = phoneUtil.parse(phoneNumber);
      return {
         countryCode: `+${parsed.getCountryCode()}`,
         mobile: (parsed.getNationalNumber() ?? '').toString(),
      };
   } catch {
      return { countryCode: '+93', mobile: '' };
   }
};
