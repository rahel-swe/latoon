import { SERVICE_CATEGORY_OPTIONS } from '@/src/constants/service-categories-options';
import { AppFile } from '@contracts/shared/types/entities-type';
import { ServiceFormType } from '@contracts/shared/types/service-type';
import { Button } from '@latoon/ui/components/button';
import { Field, FieldError, FieldLabel } from '@latoon/ui/components/field';
import { SelectItem } from '@latoon/ui/components/select';
import { cn } from '@latoon/ui/lib/utils';
import { Camera } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import MediaPreviewList from '../post/media-preview-list';
import AppInputField from './app-input-field';
import AppSelect from './app-select';
import LocaleAwareTextarea from './lacale-aware-textarea';
import LocationPicker from './location-picker';
import MediaPicker from './media-picker';
import { CardContent } from '@latoon/ui/components/card';

interface ServiceFormDetailsSectionProps {
   isSubmitting: boolean;
   onSetFileKeysToRemove?: (key: string) => void;
}

const ServiceFormMainContent = ({
   isSubmitting,
   onSetFileKeysToRemove,
}: ServiceFormDetailsSectionProps) => {
   const tCreate = useTranslations('Create');
   const {
      register,
      watch,
      setValue,
      formState: { errors },
   } = useFormContext<ServiceFormType>();

   const thumbnail = watch('thumbnail');

   const setThumbnail = (media: AppFile[]) => {
      const [file] = media;
      setValue('thumbnail', file, {
         shouldDirty: true,
         shouldValidate: true,
      });
   };

   const handleRemoveThumbnail = () => {
      if (thumbnail?.key) {
         onSetFileKeysToRemove?.(thumbnail.key);
      }
      setValue('thumbnail', undefined, {
         shouldDirty: true,
         shouldValidate: true,
      });
   };

   return (
      <CardContent className="grid gap-4 md:grid-cols-2">
         <AppInputField
            fieldName="service-name"
            // fieldLabel={tCreate('ServiceForm.fields.name.label')}
            fieldError={errors.name}
            placeholder={tCreate('ServiceForm.fields.name.placeholder')}
            type="text"
            register={register('name')}
            className="gap-2 md:col-span-2"
         />

         {/* Description  */}
         <Field className="gap-2 md:col-span-2">
            {/* <FieldLabel htmlFor="service-description">
               {tCreate('ServiceForm.fields.description.label')}
            </FieldLabel> */}

            <LocaleAwareTextarea
               formName="description"
               isSending={isSubmitting}
               placeholder={tCreate(
                  'ServiceForm.fields.description.placeholder'
               )}
               className="min-h-24 "
            />
            <FieldError errors={[errors.description]} />
         </Field>

         {/* Thumbnail */}
         <Field className="gap-2 md:col-span-2">
            {!thumbnail ? (
               <MediaPicker
                  disabled={isSubmitting}
                  multiple={false}
                  accept="image/*"
                  imageRole="medium"
                  onMediaChange={setThumbnail}
                  pickerTrigger={({ open, disabled }) => (
                     <Button
                        onClick={open}
                        disabled={disabled}
                        variant="outline"
                        className="border-dashed flex-col gap-2 min-h-28"
                     >
                        <Camera className="size-6" />
                        {tCreate('ServiceForm.fields.thumbnail.action')}
                     </Button>
                  )}
               />
            ) : (
               <MediaPreviewList
                  isSubmitting={isSubmitting}
                  mediaFiles={[thumbnail]}
                  onRemove={handleRemoveThumbnail}
               />
            )}
         </Field>

         <div className="flex gap-4 md:col-span-2">
            {/* Category */}
            <Field className="gap-2 w-min">
               <FieldLabel>
                  {tCreate('ServiceForm.fields.category.label')}
               </FieldLabel>
               <AppSelect
                  selectFormName="category"
                  placeholder={tCreate(
                     'ServiceForm.fields.category.placeholder'
                  )}
                  className={cn(
                     'border w-min py-4.5',
                     errors.category && 'border-destructive'
                  )}
               >
                  {SERVICE_CATEGORY_OPTIONS.map(
                     ({ key, icon: Icon, color: textColor }) => (
                        <SelectItem key={key} value={key}>
                           <Icon className={`size-4.5 ${textColor}`} />
                           <span>
                              {tCreate(`ServiceForm.categories.${key}`)}
                           </span>
                        </SelectItem>
                     )
                  )}
               </AppSelect>
               <FieldError errors={[errors.category]} />
            </Field>

            {/* Location */}
            <Field className="gap-2 max-w-28">
               <FieldLabel>
                  {tCreate('ServiceForm.fields.location.label')}
               </FieldLabel>
               <LocationPicker
                  disabled={isSubmitting}
                  triggerClassName="min-h-9"
               />
            </Field>
         </div>

         {/* Availability */}
         <AppInputField
            fieldName="service-availability"
            fieldLabel={tCreate('ServiceForm.fields.availability.label')}
            fieldError={errors.availability}
            placeholder={tCreate('ServiceForm.fields.availability.placeholder')}
            type="text"
            register={register('availability')}
            className="gap-2 md:col-span-2"
         />

         {/* Coverage Area */}
         <AppInputField
            fieldName="service-coverage"
            fieldLabel={tCreate('ServiceForm.fields.coverageArea.label')}
            fieldError={errors.coverageArea}
            placeholder={tCreate('ServiceForm.fields.coverageArea.placeholder')}
            type="text"
            register={register('coverageArea')}
            className="gap-2 md:col-span-2"
         />

         {/* Address */}
         <AppInputField
            fieldName="service-address"
            fieldLabel={tCreate('ServiceForm.fields.address.label')}
            fieldError={errors.address}
            placeholder={tCreate('ServiceForm.fields.address.placeholder')}
            type="text"
            register={register('address')}
            className="gap-2 md:col-span-2"
         />
      </CardContent>
   );
};

export default ServiceFormMainContent;
