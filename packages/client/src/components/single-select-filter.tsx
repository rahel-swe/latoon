import type { SingleSelectFilterOption } from '@/src/types/filter-types';
import { Label } from '@latoon/ui/components/label';
import { RadioGroup, RadioGroupItem } from '@latoon/ui/components/radio-group';
import { cn } from '@latoon/ui/lib/utils';

type SingleSelectFilterProps = {
  onValueChange: (value: string) => void;
  options: SingleSelectFilterOption[];
  selectedValue?: string;
};

const SingleSelectFilter = ({
  onValueChange,
  options,
  selectedValue,
}: SingleSelectFilterProps) => {
  return (
    <RadioGroup
      className="flex items-center gap-2 p-4 overflow-x-auto overflow-y-hidden whitespace-nowrap sm:max-w-[calc(100vw-5.9rem)] scroll-auto-hide"
      defaultValue={selectedValue || 'all'}
      onValueChange={onValueChange}
    >
      {options.map((option) => (
        <div key={option.value}>
          <RadioGroupItem
            value={option.value}
            className="peer sr-only"
            id={option.value}
          />
          <Label
            htmlFor={option.value}
            className={cn(
              'bg-secondary py-2.5 px-4 w-max text-secondary-foreground dark:peer-data-[state=checked]:bg-white dark:peer-data-[state=checked]:text-background peer-data-[state=checked]:bg-black peer-data-[state=checked]:text-background rounded-sm cursor-pointer',
            )}
          >
            {option.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export default SingleSelectFilter;
