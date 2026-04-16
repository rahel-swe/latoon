import {
   useInfiniteQuery,
   useMutation,
   useQuery,
   useQueryClient,
} from '@tanstack/react-query';
import type {
   Service,
   ServiceFormType,
} from '@contracts/shared/types/service-type';
import {
   getServices,
   getServiceById,
   createService,
   updateService,
   deleteService,
} from '../services/services-service';
import { serviceKeys } from './query-keys/services-key';
import { useServiceQueryStore } from '../store/service-query-store';
import { InfiniteServicesQueryResponse } from '../types/service-entities';

export const useInfiniteServicesQuery = () => {
   const serviceQuery = useServiceQueryStore((s) => s.serviceQuery);

   return useInfiniteQuery<InfiniteServicesQueryResponse>({
      queryKey: serviceKeys.list({
         ...serviceQuery,
      }),
      queryFn: async ({ pageParam = null }) => {
         const { data } = await getServices({
            cursor: pageParam,
            // search: serviceQuery.search,
         });

         return data;
      },
      initialPageParam: null,
      getNextPageParam: (lastPage) =>
         lastPage.pagination?.nextCursor ?? undefined,
   });
};

export const useServiceByIdQuery = (serviceId: string) =>
   useQuery<{ data: Service }>({
      queryKey: serviceKeys.detail(serviceId),
      queryFn: () => getServiceById(serviceId),
      enabled: !!serviceId,
   });

export const useCreateServiceMutation = () => {
   const queryClient = useQueryClient();

   return useMutation<Service, Error, ServiceFormType>({
      mutationKey: serviceKeys.mutation('create'),
      mutationFn: createService,
      onSuccess: () => {
         queryClient.invalidateQueries({
            queryKey: serviceKeys.all,
         });
      },
   });
};

export const useUpdateServiceMutation = () => {
   const queryClient = useQueryClient();

   return useMutation<
      Service,
      Error,
      Partial<ServiceFormType> & { id: string }
   >({
      mutationKey: serviceKeys.mutation('update'),
      mutationFn: updateService,
      onSuccess: (_, { id }) => {
         queryClient.invalidateQueries({
            queryKey: serviceKeys.all,
         });

         queryClient.invalidateQueries({
            queryKey: serviceKeys.detail(id),
         });
      },
   });
};

export const useDeleteServiceMutation = () => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: serviceKeys.mutation('delete'),
      mutationFn: deleteService,
      onSuccess: (_, id) => {
         queryClient.invalidateQueries({
            queryKey: serviceKeys.all,
         });

         queryClient.invalidateQueries({
            queryKey: serviceKeys.detail(id),
         });
      },
   });
};
