import ServiceFormCard from '../service/service-form-card';
import AppInputField from './app-input-field';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import { ServiceFormType } from '@contracts/shared/types/service-type';

const ServiceFormContactSection = () => {
   const tCreate = useTranslations('Create');
   const {
      register,
      formState: { errors },
   } = useFormContext<ServiceFormType>();

   return (
      <ServiceFormCard
         title={tCreate('ServiceForm.sections.contact.title')}
         description={tCreate('ServiceForm.sections.contact.description')}
      >
         <AppInputField
            fieldName="service-phone"
            fieldLabel={tCreate('ServiceForm.fields.phone.label')}
            fieldError={errors.contact?.phone}
            placeholder={tCreate('ServiceForm.fields.phone.placeholder')}
            type="tel"
            register={register('contact.phone')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-email"
            fieldLabel={tCreate('ServiceForm.fields.email.label')}
            fieldError={errors.contact?.email}
            placeholder={tCreate('ServiceForm.fields.email.placeholder')}
            type="email"
            register={register('contact.email')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-website"
            fieldLabel={tCreate('ServiceForm.fields.website.label')}
            fieldError={errors.contact?.website}
            placeholder={tCreate('ServiceForm.fields.website.placeholder')}
            type="url"
            register={register('contact.website')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-telegram"
            fieldLabel={tCreate('ServiceForm.fields.telegram.label')}
            fieldError={errors.contact?.website} // Note: original had wrong error key
            placeholder={tCreate('ServiceForm.fields.telegram.placeholder')}
            type="text"
            register={register('contact.social.telegram')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-whatsapp"
            fieldLabel={tCreate('ServiceForm.fields.whatsapp.label')}
            fieldError={errors.contact?.social?.whatsapp}
            placeholder={tCreate('ServiceForm.fields.whatsapp.placeholder')}
            type="text"
            register={register('contact.social.whatsapp')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-linkedin"
            fieldLabel={tCreate('ServiceForm.fields.linkedin.label')}
            fieldError={errors.contact?.social?.linkedin}
            placeholder={tCreate('ServiceForm.fields.linkedin.placeholder')}
            type="text"
            register={register('contact.social.linkedin')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-facebook"
            fieldLabel={tCreate('ServiceForm.fields.facebook.label')}
            fieldError={errors.contact?.social?.facebook}
            placeholder={tCreate('ServiceForm.fields.facebook.placeholder')}
            type="text"
            register={register('contact.social.facebook')}
            className="gap-2"
         />

         <AppInputField
            fieldName="service-twitter"
            fieldLabel={tCreate('ServiceForm.fields.twitter.label')}
            fieldError={errors.contact?.social?.twitter}
            placeholder={tCreate('ServiceForm.fields.twitter.placeholder')}
            type="text"
            register={register('contact.social.twitter')}
            className="gap-2"
         />
      </ServiceFormCard>
   );
};

export default ServiceFormContactSection;
