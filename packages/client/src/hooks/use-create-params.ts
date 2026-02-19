import { PostType } from '@contracts/shared/types/post-types';
import { parseAsString, useQueryStates } from 'nuqs';

export type CreateParamsType = {
  mode: 'new' | 'edit';
  type?: PostType;
  id?: string;
};

export function useCreateParams() {
  return useQueryStates({
    mode: parseAsString.withDefault('new'),
    type: parseAsString.withDefault(''),
    id: parseAsString.withDefault(''),
  });
}
