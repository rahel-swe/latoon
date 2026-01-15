import type { PostCategoryType } from 'shared';

export type CategoriesSelectItem = {
  value: PostCategoryType;
  label: string;
  icon: React.ElementType;
  className?: string;
};
