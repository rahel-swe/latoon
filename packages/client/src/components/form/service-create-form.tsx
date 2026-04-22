'use client';

import { useServiceCreate } from '@/src/hooks/use-service-create';
import ServiceForm from './service-form';
import CreateHeader from '../create-header';

const ServiceCreateForm = () => {
   const {
      form,
      commitServiceChanges,
      createMessage,
      isUploading,
      isCreating,
   } = useServiceCreate();

   const { isSubmitting } = form.formState;

   return (
      <>
         <CreateHeader
            type={'service'}
            mode={'new'}
            commitCreateChanges={commitServiceChanges}
            isSubmitting={isUploading || isCreating || isSubmitting}
         />
         <ServiceForm
            form={form}
            toastMessage={createMessage}
            isUploading={isUploading}
            isCreating={isCreating}
         />
      </>
   );
};

export default ServiceCreateForm;
