'use client';

import { ServiceFormType } from '@contracts/shared/types/service-type';
import { toast } from '@latoon/ui/components/sonner';
import { cn } from '@latoon/ui/lib/utils';
import { useEffect } from 'react';
import { FormProvider, UseFormReturn } from 'react-hook-form';
import ServiceFormContactSection from './service-form-contact-section';
import ServiceFormDetailsSection from './service-form-details-section';
import { Separator } from '@latoon/ui/components/separator';

type ServiceFormProps = {
   form: UseFormReturn<ServiceFormType>;
   onSetFileKeysToRemove?: (key: string) => void;
   toastMessage?: string;
   isUploading: boolean;
   isCreating?: boolean;
   isUpdating?: boolean;
};

const ServiceForm = ({
   form,
   onSetFileKeysToRemove,
   toastMessage,
   isCreating,
   isUploading = false,
   isUpdating = false,
}: ServiceFormProps) => {
   const {
      formState: { errors },
   } = form;

   const isSubmitting = isUploading || isCreating || isUpdating;
   const validateErrorMessage = errors.root?.message;

   useEffect(() => {
      if (toastMessage) toast.info(toastMessage, { duration: 3000 });
   }, [toastMessage]);

   return (
      <FormProvider {...form}>
         <div
            className={cn(
               'flex-1 overflow-y-auto app-scrollbar-style scrollbar-w-1 pb-6 space-y-6'
            )}
         >
            <ServiceFormDetailsSection
               isSubmitting={isSubmitting}
               onSetFileKeysToRemove={onSetFileKeysToRemove}
            />
            <Separator className="max-w-[65%] mx-auto" />
            <ServiceFormContactSection />
         </div>

         {validateErrorMessage && (
            <p className={'text-destructive ps-2 pb-2 text-sm'}>
               {validateErrorMessage}
            </p>
         )}
      </FormProvider>
   );
};

export default ServiceForm;
