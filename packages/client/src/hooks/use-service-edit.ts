'use client';

import { useUploadServiceThumbnail } from '@/src/hooks/upload/use-upload-service-thumbnail';
import { useUpdateServiceMutation } from '@/src/queries/services-query';
import { serviceSchema } from '@contracts/shared/schemas/service-schema';
import type {
   Service,
   ServiceFormType,
} from '@contracts/shared/types/service-type';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { type Resolver, useForm } from 'react-hook-form';
import { useBProgressRouter } from './use-bprogress-router';
import { useState } from 'react';
import { fileSyncService } from '../services/file/file-sync-service';

export const useServiceEditForm = (
   service: Service,
   fileKeysToRemove: string[]
) => {
   const router = useBProgressRouter();
   const { uploadThumbnail, isUploading } = useUploadServiceThumbnail();
   const { mutate: updateService, isPending: isUpdating } =
      useUpdateServiceMutation();
   const queryClient = useQueryClient();
   const [editMessage, setEditMessage] = useState('');

   const defaultValues: ServiceFormType = {
      name: service.name,
      address: service.address,
      category: service.category,
      contact: service.contact,
      description: service.description,
      thumbnail: service.thumbnail,
      location: service.location,
      availability: service.availability,
      coverageArea: service.coverageArea,
   };

   const form = useForm<ServiceFormType>({
      resolver: zodResolver(serviceSchema) as Resolver<ServiceFormType>,
      defaultValues,
      mode: 'onChange',
      reValidateMode: 'onChange',
   });

   const handleSuccess = () => {
      router.replace('/service');
      queryClient.invalidateQueries({
         queryKey: ['services', 'detail', service._id],
      });
      setEditMessage('Service updated successfully!');
   };

   const commitServiceChanges = form.handleSubmit(async (values) => {
      const { files, success, message } = await fileSyncService({
         files: values.thumbnail ? [values.thumbnail] : undefined,
         fileKeysToRemove,
         uploadFiles: uploadThumbnail,
      });

      if (!success) {
         setEditMessage(
            message || 'Failed to update service. Please try again.'
         );
         return;
      }

      const payload: ServiceFormType = {
         ...values,
         thumbnail: values.thumbnail ? files[0] : undefined,
      };

      updateService(
         { id: service._id, ...payload },
         {
            onSuccess: handleSuccess,
            onError(error) {
               console.log(error.message);
               setEditMessage('Failed to update service. Please try again.');
            },
         }
      );
   });

   return {
      form,
      editMessage,
      commitServiceChanges,
      isUploading,
      isUpdating,
   };
};
