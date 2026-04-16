import {
   Item,
   ItemContent,
   ItemDescription,
   ItemMedia,
   ItemTitle,
} from '@latoon/ui/components/item';

import { LucideIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { CreateType } from '../constants/create-items';

type CreateItemProps = {
   icon: LucideIcon;
   type: CreateType;
};

const CreateItem = ({ icon: Icon, type }: CreateItemProps) => {
   const tCreate = useTranslations('Create.CreateItem');

   return (
      <Item
         size={'sm'}
         className="flex-col items-center justify-center sm:bg-secondary sm:rounded-4xl"
      >
         <ItemMedia
            className="mx-auto bg-secondary md:bg-transparent size-11 sm:size-11.5"
            variant={'image'}
         >
            <Icon className={'text-muted-foreground sm:size-8'} />
         </ItemMedia>
         <ItemContent className="items-center justify-center text-center">
            <ItemTitle className="text-[0.7rem] sm:text-sm">
               {tCreate(`${type}.title`)}
            </ItemTitle>
            <ItemDescription className="text-xs hidden sm:block">
               {tCreate(`${type}.description`)}
            </ItemDescription>
         </ItemContent>
      </Item>
   );
};

export default CreateItem;
