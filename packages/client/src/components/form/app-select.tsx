'use client';

import { cn } from '@latoon/ui/lib/utils';
import {
   Select,
   SelectContent,
   SelectGroup,
   SelectItem,
   SelectLabel,
   SelectTrigger,
   SelectValue,
} from '@latoon/ui/components/select';
import { ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

interface AppSelectProps {
   className?: string;
   selectFormName: 'type' | 'category';
   placeholder: string;
   children: ReactElement<typeof SelectItem>[];
}

const AppSelect = ({
   className,
   selectFormName,
   placeholder,
   children,
}: AppSelectProps) => {
   const { control } = useFormContext();

   return (
      <Controller
         control={control}
         name={selectFormName}
         render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
               <SelectTrigger
                  size="sm"
                  className={cn('border-0 gap-1 px-2', className)}
               >
                  <SelectValue placeholder={placeholder} />
               </SelectTrigger>
               <SelectContent position="popper" className="z-50">
                  <SelectGroup>
                     <SelectLabel>{placeholder}</SelectLabel>
                     {children}
                  </SelectGroup>
               </SelectContent>
            </Select>
         )}
      />
   );
};

export default AppSelect;
