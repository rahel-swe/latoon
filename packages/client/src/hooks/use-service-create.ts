'use client';

import { useCreateServiceMutation } from '@/src/queries/services-query';
import { serviceSchema } from '@contracts/shared/schemas/service-schema';
import type { ServiceFormType } from '@contracts/shared/types/service-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { type Resolver, useForm } from 'react-hook-form';
import { useBProgressRouter } from './use-bprogress-router';
import { useState } from 'react';
import { useUploadServiceThumbnail } from './upload/use-upload-service-thumbnail';
import { fileSyncService } from '../services/file/file-sync-service';

export const useServiceCreate = () => {
   const router = useBProgressRouter();

   const { mutate: createService, isPending: isCreating } =
      useCreateServiceMutation();
   const { uploadThumbnail, isUploading } = useUploadServiceThumbnail();

   const [createMessage, setCreateMessage] = useState('');

   const defaultValues: ServiceFormType = {
      name: '',
      address: '',
      category: 'utility-service',
      contact: {
         phone: '',
      },
   };

   const form = useForm<ServiceFormType>({
      resolver: zodResolver(serviceSchema) as Resolver<ServiceFormType>,
      defaultValues,
      mode: 'onChange',
      reValidateMode: 'onChange',
   });

   const handleSuccess = () => {
      router.replace('/service');
      setCreateMessage('Service created successfully!');
   };

   const commitServiceChanges = form.handleSubmit(async (values) => {
      const { files, success, message } = await fileSyncService({
         files: values.thumbnail ? [values.thumbnail] : undefined,
         uploadFiles: uploadThumbnail,
      });

      if (!success) {
         setCreateMessage(
            message || 'Failed to create service. Please try again.'
         );
         return;
      }

      const payload: ServiceFormType = {
         ...values,
         thumbnail: values.thumbnail ? files[0] : undefined,
      };

      createService(payload, {
         onSuccess: handleSuccess,
         onError: () => {
            setCreateMessage('Failed to create service. Please try again.');
         },
      });
   });

   return {
      form,
      createMessage,
      commitServiceChanges,
      isCreating,
      isUploading,
   };
};
