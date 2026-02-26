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
      className="flex items-center gap-2 p-4 overflow-x-auto whitespace-nowrap sm:max-w-[calc(100vw-6.5rem)] app-scrollbar-style scrollbar-h-0 scrollbar-track-rounded-full md:scrollbar-h-1.5 sm:mb-1"
      defaultValue={selectedValue || 'all'}
      onValueChange={onValueChange}
    >
      {children}
    </RadioGroup>
  );
};

export default SingleSelectFilter;
