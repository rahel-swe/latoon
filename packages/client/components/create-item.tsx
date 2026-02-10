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
};

const CreateItem = ({
  icon: Icon,
  title,
  description,
  label,
}: CreateItemProps) => {
  return (
    <Item variant={'muted'} size={'sm'}>
      <ItemMedia className="my-auto">
        <Icon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {title}
          <Badge className="text-[0.63rem] py-[1px]">{label}</Badge>
        </ItemTitle>
        <ItemDescription className="text-xs">{description}</ItemDescription>
      </ItemContent>
    </Item>
  );
};

export default CreateItem;
