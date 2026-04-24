'use client';

import ServiceForm from './service-form';
import { useServiceEditForm } from '@/src/hooks/use-service-edit';
import { Service } from '@contracts/shared/types/service-type';
import { useState } from 'react';
import CreateHeader from '../create-header';

const ServiceEditForm = ({ service }: { service: Service }) => {
   const [fileKeysToRemove, setFileKeysToRemove] = useState<string[]>([]);
   const { form, commitServiceChanges, editMessage, isUploading, isUpdating } =
      useServiceEditForm(service, fileKeysToRemove);
   const { isSubmitting, isDirty } = form.formState;

   return (
      <>
         <CreateHeader
            type={'service'}
            mode={'edit'}
            disabled={!isDirty}
            commitCreateChanges={commitServiceChanges}
            isSubmitting={isUpdating || isUploading || isSubmitting}
         />
         <ServiceForm
            form={form}
            toastMessage={editMessage}
            isUploading={isUploading}
            isUpdating={isUpdating}
            onSetFileKeysToRemove={(key) =>
               setFileKeysToRemove((prev) =>
                  prev.includes(key) ? prev : [...prev, key]
               )
            }
         />
      </>
   );
};

export default ServiceEditForm;
