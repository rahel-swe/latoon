import AppInputField from './app-input-field';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import {
   ServiceErrorKeys,
   ServiceFormType,
} from '@contracts/shared/types/service-type';
import { CardContent, CardTitle } from '@latoon/ui/components/card';

const ServiceFormContactAndSocial = () => {
   const tCreate = useTranslations('Create');
   const {
      register,
      formState: { errors },
   } = useFormContext<ServiceFormType>();

   return (
      <CardContent>
         <CardTitle className="my-6">
            {tCreate('ServiceForm.sections.contact.title')}
         </CardTitle>
         <div className="grid gap-4 md:grid-cols-2">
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
               translatedErrorMessage={tCreate(
                  errors.contact?.email?.message as ServiceErrorKeys
               )}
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
         </div>
         <CardTitle className="my-6">
            {tCreate('ServiceForm.sections.social.title')}
         </CardTitle>
         <div className="grid gap-4 md:grid-cols-2">
            <AppInputField
               fieldName="service-whatsapp"
               fieldError={errors.social?.first}
               placeholder={tCreate('ServiceForm.fields.first.placeholder')}
               type="text"
               register={register('social.first')}
               className="gap-2"
            />

            <AppInputField
               fieldName="service-linkedin"
               fieldError={errors.social?.second}
               placeholder={tCreate('ServiceForm.fields.second.placeholder')}
               type="text"
               register={register('social.second')}
               className="gap-2"
            />

            <AppInputField
               fieldName="service-facebook"
               fieldError={errors.social?.third}
               placeholder={tCreate('ServiceForm.fields.third.placeholder')}
               type="text"
               register={register('social.third')}
               className="gap-2"
            />

            <AppInputField
               fieldName="service-twitter"
               fieldError={errors.social?.fourth}
               placeholder={tCreate('ServiceForm.fields.fourth.placeholder')}
               type="text"
               register={register('social.fourth')}
               className="gap-2"
            />
         </div>
      </CardContent>
   );
};

export default ServiceFormContactAndSocial;
