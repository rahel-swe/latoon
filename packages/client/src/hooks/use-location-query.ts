import { createLoader, parseAsFloat, useQueryStates } from 'nuqs';

const locationQueryConfig = {
   longitude: parseAsFloat,
   latitude: parseAsFloat,
};

export const useLocationQuery = () => {
   return useQueryStates(locationQueryConfig);
};

export const loadLocationQuery = createLoader(locationQueryConfig);
