'use client';
import {
   EmojiPicker as ShadcnEmojiPicker,
   EmojiPickerSearch,
   EmojiPickerContent,
   EmojiPickerFooter,
} from '@latoon/ui/components/emoji-picker';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@latoon/ui/components/popover';
import { InputGroupButton } from '@latoon/ui/components/input-group';
import { Smile } from 'lucide-react';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { PostFormType } from '@contracts/shared/types/post-type';

const EmojiPicker = ({ isSubmitting }: { isSubmitting: boolean }) => {
   const [isOpen, setIsOpen] = useState(false);
   const { getValues, setValue } = useFormContext<PostFormType>();

   return (
      <Popover onOpenChange={setIsOpen} open={isOpen}>
         <PopoverTrigger asChild>
            <InputGroupButton
               variant="outline"
               size="icon-sm"
               disabled={isSubmitting}
            >
               <Smile />
            </InputGroupButton>
         </PopoverTrigger>
         <PopoverContent className="w-fit p-0">
            <ShadcnEmojiPicker
               className="h-85.5"
               onEmojiSelect={({ emoji }) => {
                  setIsOpen(false);
                  setValue('content', getValues('content') + emoji);
               }}
            >
               <EmojiPickerSearch />
               <EmojiPickerContent />
               <EmojiPickerFooter />
            </ShadcnEmojiPicker>
         </PopoverContent>
      </Popover>
   );
};

export default EmojiPicker;
