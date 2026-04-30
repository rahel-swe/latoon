'use client';

import { useState } from 'react';
import { cn } from '@latoon/ui/lib/utils';
import { Button } from '@latoon/ui/components/button';
import { SERVICE_CATEGORY_OPTIONS } from '../constants/service-categories-options';

type SingleSelectFilterProps = {
   defaultValue?: string;
   includeAllOption?: boolean;
   allLabel?: string;
};

const SingleSelectFilter = ({
   defaultValue = 'all',
   includeAllOption = true,
   allLabel = 'All',
}: SingleSelectFilterProps) => {
   const [selected, setSelected] = useState(defaultValue);

   const handleClick = (value: string) => {
      setSelected(value);
   };

   return (
      <div className="flex items-center gap-2 px-2 pb-2 overflow-x-auto w-full min-w-0 app-scrollbar-style scrollbar-h-0 sm:scrollbar-h-1">
         {SERVICE_CATEGORY_OPTIONS.map((item) => (
            <Button
               key={item.key}
               type="button"
               variant={selected !== item.key ? 'secondary' : 'default'}
               onClick={() => handleClick(item.key)}
               className={cn('cursor-pointer')}
            >
               {item.key}
            </Button>
         ))}
      </div>
   );
};

export default SingleSelectFilter;
