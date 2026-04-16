'use client';

import { RadioGroup } from '@latoon/ui/components/radio-group';
import { Skeleton } from '@latoon/ui/components/skeleton';

const SingleSelectFilterSkeleton = ({ length = 4 }: { length?: number }) => {
   return (
      <RadioGroup
         className="flex items-center gap-2 p-4 overflow-x-auto whitespace-nowrap sm:max-w-[calc(100vw-6.5rem)] app-scrollbar-style scrollbar-track-rounded-full scrollbar-h-1.5 sm:mb-1"
         defaultValue="loading"
      >
         {/* Simulate multiple options */}
         {Array.from({ length }).map((_, i) => (
            <div key={i} className="flex items-center">
               {/* Hidden radio item placeholder */}
               <Skeleton className="sr-only h-0 w-0" />

               {/* Label placeholder */}
               <Skeleton className="h-9 w-20 rounded-sm" />
            </div>
         ))}
      </RadioGroup>
   );
};
export default SingleSelectFilterSkeleton;
