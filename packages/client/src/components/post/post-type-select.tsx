'use client';

import { useCreateParams } from '@/src/hooks/use-create-params';
import { PostType } from '@contracts/shared/types/post-types';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import { cn } from '@latoon/ui/lib/utils';

import PostTypeBadge from './post-type-badge';
import { POST_TYPES_ITEMS } from '@/src/constants/post-types-items';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@latoon/ui/components/select';

interface PostTypeMenuProps {
  className?: string;
}

export const PostTypeSelect = ({ className }: PostTypeMenuProps) => {
  const [params, setParams] = useCreateParams();

  return (
    <Select
      value={params.type ?? 'news'}
      onValueChange={(value) => setParams({ type: value })}
    >
      <SelectTrigger size="sm" className={cn('border-0 gap-1 px-2', className)}>
        <SelectValue className="" placeholder="Select post type" />
      </SelectTrigger>
      <SelectContent position="popper" className="z-50">
        <SelectGroup>
          <SelectLabel>Select post type</SelectLabel>
          {POST_TYPES_ITEMS.map(({ key, label, icon: Icon, textColor }) => (
            <SelectItem key={key} value={key}>
              <Icon className={`size-4.5 ${textColor}`} />
              <span>{label}</span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default PostTypeSelect;
