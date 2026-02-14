import { DirectoryCategoryType } from '@contracts/shared/types/directory-types';
import type { PostType } from '@contracts/shared/types/post-types';

type FilterOptionValue = 'all' | PostType | DirectoryCategoryType;

export type SingleSelectFilterOption = {
  value: FilterOptionValue;
  label: string;
  icon?: React.ElementType;
  className?: string;
};
