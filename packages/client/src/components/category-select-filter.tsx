import type { PostCategoryType } from 'shared';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { cn } from '@/lib/utils';

type CategorySelectFilterProps = {
  onCategoryFilter: (value: PostCategoryType) => void;
  items: {
    id: string;
    value: PostCategoryType;
  }[];
  selectedCategory?: string;
};

const CategorySelectFilter = ({
  onCategoryFilter,
  items,
  selectedCategory,
}: CategorySelectFilterProps) => {
  return (
    <RadioGroup
      className="flex items-center p-4 flex-wrap"
      value={selectedCategory}
      defaultValue=""
      onValueChange={onCategoryFilter}
    >
      {items.map((item) => (
        <div key={item.value}>
          <RadioGroupItem
            value={item.value}
            className="peer sr-only"
            id={item.id}
          />
          <Label
            htmlFor={item.id}
            className={cn(
              'bg-secondary py-2.5 px-4 text-secondary-foreground peer-data-[state=checked]:bg-background peer-data-[state=checked]:border rounded-sm cursor-pointer capitalize'
            )}
          >
            {item.value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export default CategorySelectFilter;
