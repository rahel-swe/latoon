import type { DirectoryCategoryType, PostCategoryType } from 'shared';

type PostFilterCategoryType = 'all' | PostCategoryType | DirectoryCategoryType;

export type CategoriesSelectItem = {
  value: PostFilterCategoryType;
  label: string;
  icon?: React.ElementType;
  className?: string;
};
