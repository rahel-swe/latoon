import apiClient from '@/src/lib/api-client';
import { Service, ServiceFormType } from '@contracts/shared/types/service-type';

export const getServices = (
   params: { cursor?: unknown; search?: string } = {}
) =>
   apiClient.get('/api/services', {
      params,
   });

export const getServiceById = async (
   id: string
): Promise<{ success: boolean; data: Service }> => {
   const res = await apiClient.get(`/api/services/${id}`);
   return res.data;
};

export const createService = async (data: ServiceFormType) => {
   const res = await apiClient.post('/api/services', data);
   return res.data;
};

export const updateService = async ({ id, ...data }: { id: string }) => {
   const res = await apiClient.put(`/api/services/${id}`, data);
   return res.data;
};

export const deleteService = async (id: string) => {
   const res = await apiClient.delete(`/api/services/${id}`);
   return res.data;
};
