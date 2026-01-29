'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@latoon/ui/components/select';
import type { PostFormType } from '@contracts/shared/types/post-types';

import { useController, useFormContext } from 'react-hook-form';
import type { CategoriesSelectItem } from '@/types/category-select-item';

const CategorySelect = ({
  isDisabled,
  items,
}: {
  isDisabled?: boolean;
  items: CategoriesSelectItem[];
}) => {
  const { control } = useFormContext<PostFormType>();
  const {
    field: { value, onChange },
  } = useController({
    name: 'category',
    control,
  });

  return (
    <Select value={value || ''} onValueChange={onChange}>
      <SelectTrigger className="min-w shadow-none" disabled={isDisabled}>
        <SelectValue placeholder="Select category" />
      </SelectTrigger>
      <SelectContent>
        {items.map(({ value, label, icon: Icon, className }) => (
          <SelectItem key={value} value={value}>
            <div className="flex items-center gap-2">
              {Icon && <Icon className={className} size={16} />}
              <span>{label}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CategorySelect;
