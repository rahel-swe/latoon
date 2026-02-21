import { createLoader, parseAsString, useQueryStates } from 'nuqs';

const createParams = {
  // mode: parseAsString.withDefault('new'),
  // type: parseAsString.withDefault(''),
  id: parseAsString.withDefault(''),
};

export const useCreateParams = () => {
  return useQueryStates(createParams);
};

export const loadCreateParams = createLoader(createParams);
