import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@latoon/ui/components/item';

import { LucideIcon } from 'lucide-react';

type CreateItemProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const CreateItem = ({ icon: Icon, title, description }: CreateItemProps) => {
  return (
    <Item
      size={'sm'}
      className="flex-col items-center justify-center md:bg-secondary sm:rounded-4xl"
    >
      <ItemMedia
        className="mx-auto bg-secondary md:bg-transparent size-11 md:size-11.5"
        variant={'image'}
      >
        <Icon className={'text-muted-foreground md:size-8'} />
      </ItemMedia>
      <ItemContent className="items-center justify-center text-center">
        <ItemTitle className="text-[0.7rem] sm:text-sm">{title}</ItemTitle>
        <ItemDescription className="text-xs hidden md:block">
          {description}
        </ItemDescription>
      </ItemContent>
    </Item>
  );
};

export default CreateItem;
