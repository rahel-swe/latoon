'use client';

import { useServiceCreate } from '@/src/hooks/use-service-create';
import { Separator } from '@latoon/ui/components/separator';
import { toast } from '@latoon/ui/components/sonner';
import { useEffect } from 'react';
import { FormProvider } from 'react-hook-form';
import CreateHeader from '../create-header';
import ServiceFormContactSection from './service-form-contact-section';
import ServiceFormDetailsSection from './service-form-details-section';

const ServiceForm = () => {
   const {
      commitServiceChanges,
      createMessage: toastMessage,
      form,
      isCreating,
      isUploading,
   } = useServiceCreate();
   const isSubmitting = isCreating || isUploading;

   // After success or fail the provided toast message
   useEffect(() => {
      if (toastMessage) toast.info(toastMessage, { duration: 3000 });
   }, [toastMessage]);

   return (
      <>
         <CreateHeader
            type={'service'}
            mode={'new'}
            commitCreateChanges={commitServiceChanges}
            isSubmitting={isSubmitting}
         />
         <FormProvider {...form}>
            <div className="flex-1 min-h-0 overflow-y-auto app-scrollbar-style scrollbar-w-1 pb-6 flex flex-col gap-y-7 w-full">
               <ServiceFormDetailsSection />
               <Separator className="max-w-[65%] mx-auto" />
               <ServiceFormContactSection />
            </div>
         </FormProvider>
      </>
   );
};

export default ServiceForm;
