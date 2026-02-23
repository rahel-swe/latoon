import { RadioGroup } from '@latoon/ui/components/radio-group';
import { ReactNode } from 'react';

type SingleSelectFilterProps = {
  onValueChange: (value: string) => void;
  selectedValue?: string;
  children: ReactNode;
};

const SingleSelectFilter = ({
  onValueChange,
  selectedValue,
  children,
}: SingleSelectFilterProps) => {
  return (
    <RadioGroup
      className="flex items-center gap-2 p-4 overflow-x-auto overflow-y-hidden whitespace-nowrap sm:max-w-[calc(100vw-6.5rem)] scroll-auto-hide"
      defaultValue={selectedValue || 'all'}
      onValueChange={onValueChange}
    >
      {children}
    </RadioGroup>
  );
};

export default SingleSelectFilter;
