import { colorClasses } from '@/src/constants/create-items';
import { Badge } from '@latoon/ui/components/badge';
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
  label: string;
  color: string;
};

const CreateItem = ({
  icon: Icon,
  title,
  description,
  label,
  color,
}: CreateItemProps) => {
  return (
    <Item
      variant={'muted'}
      size={'sm'}
      className="flex-col items-center justify-center rounded-4xl hover:bg-muted/20 hover:border-border/30"
    >
      <Badge
        className={`text-[0.63rem] py-[0.5px] ${colorClasses[color].badge} text-foreground dark:text-black`}
      >
        {label}
      </Badge>
      <ItemMedia className="size-9.5 mx-auto" variant={'icon'}>
        <Icon className={`size-5.5 ${colorClasses[color].icon}`} />
      </ItemMedia>
      <ItemContent className="items-center justify-center text-center">
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription className="text-xs">{description}</ItemDescription>
      </ItemContent>
    </Item>
  );
};

export default CreateItem;
