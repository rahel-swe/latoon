import type { CategoriesSelectItem } from '@/types/category-select-item';
import { Label } from '@latoon/ui/components/label';
import { RadioGroup, RadioGroupItem } from '@latoon/ui/components/radio-group';
import { cn } from '@latoon/ui/lib/utils';

type CategorySelectFilterProps = {
  onCategoryFilter: (value: string) => void;
  items: CategoriesSelectItem[];
  checkedCategory?: string;
};

const CategorySelectFilter = ({
  onCategoryFilter,
  items,
  checkedCategory,
}: CategorySelectFilterProps) => {
  return (
    <RadioGroup
      className="flex items-center gap-2 p-4 overflow-x-auto overflow-y-hidden whitespace-nowrap sm:max-w-[calc(100vw-5.9rem)] scroll-auto-hide"
      defaultValue={checkedCategory || 'all'}
      onValueChange={onCategoryFilter}
    >
      {items.map((item) => (
        <div key={item.value}>
          <RadioGroupItem
            value={item.value}
            className="peer sr-only"
            id={item.value}
          />
          <Label
            htmlFor={item.value}
            className={cn(
              'bg-secondary py-2.5 px-4 w-max text-secondary-foreground dark:peer-data-[state=checked]:bg-white dark:peer-data-[state=checked]:text-background peer-data-[state=checked]:bg-black peer-data-[state=checked]:text-background rounded-sm cursor-pointer',
            )}
          >
            {item.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export default CategorySelectFilter;
