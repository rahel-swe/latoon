import { Skeleton } from '@latoon/ui/components/skeleton';

const CreatePageSkeleton = () => {
   return (
      <div className="p-4 space-y-3">
         {/* Toolbar / Controls */}
         <div className="flex justify-center gap-2">
            <Skeleton className="w-10 h-10 rounded-full" />{' '}
            {/* Emoji picker placeholder */}
            <Skeleton className="w-10 h-10 rounded-xl" /> {/* Media button */}
            <Skeleton className="w-10 h-10 rounded-xl" /> {/* Location input */}
            <Skeleton className="w-20 h-9 rounded-xl" />{' '}
            {/* Post type select */}
         </div>

         {/* Textarea */}
         <Skeleton className="w-full h-50 rounded-4xl" />

         {/* Character counter */}
         <div className="flex justify-end">
            <Skeleton className="w-16 h-4 rounded-full" />
         </div>

         {/* Media preview */}
         <div className="flex gap-2 justify-center">
            <Skeleton className="w-45 h-40 rounded-xl" />
            <Skeleton className="w-45 h-40 rounded-xl" />
            <Skeleton className="w-45 h-40 rounded-xl" />
         </div>

         {/* Submit button */}
         <div className="flex justify-end absolute top-4 inset-e-4">
            <Skeleton className="w-20 h-9.5 rounded-xl" />
         </div>
      </div>
   );
};
export default CreatePageSkeleton;
