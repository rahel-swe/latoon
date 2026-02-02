import type { DirectoryCategoryType } from '@contracts/shared/types/directory-types';
import type { PostCategoryType } from '@contracts/shared/types/post-types';

type PostFilterCategoryType = 'all' | PostCategoryType | DirectoryCategoryType;

export type CategoriesSelectItem = {
  value: PostFilterCategoryType;
  label: string;
  icon?: React.ElementType;
  className?: string;
};
