import type { DirectoryCategoryType, PostCategoryType } from 'contracts';

type PostFilterCategoryType = 'all' | PostCategoryType | DirectoryCategoryType;

export type CategoriesSelectItem = {
  value: PostFilterCategoryType;
  label: string;
  icon?: React.ElementType;
  className?: string;
};
