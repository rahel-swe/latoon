import { PostType } from '@contracts/shared/types/post-types';
import { parseAsString, useQueryStates } from 'nuqs';

export type PostComposerParamsType = {
  mode: 'new' | 'edit';
  type?: PostType;
  id?: string;
};

export function usePostComposerParams() {
  return useQueryStates({
    mode: parseAsString.withDefault('new'),
    type: parseAsString.withDefault('lost'),
    id: parseAsString.withDefault(''),
  });
}
