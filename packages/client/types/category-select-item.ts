import type { PostType } from '@contracts/shared/types/post-types';

type FilterOptionValue = 'all' | PostType;

export type FilterOption = {
  value: FilterOptionValue;
  label: string;
  icon?: React.ElementType;
  className?: string;
};
