'use client';
import { cn } from '@latoon/ui/lib/utils';

import { POST_TYPES_ITEMS } from '@/src/constants/post-types-items';
import { PostFormType } from '@contracts/shared/types/post-types';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@latoon/ui/components/select';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslations } from 'next-intl';

interface PostTypeMenuProps {
  className?: string;
}

const PostTypeSelect = ({ className }: PostTypeMenuProps) => {
  const { control } = useFormContext<PostFormType>();
  const tCreate = useTranslations('Feed.postTypes');
  const tPostForm = useTranslations('Create.PostForm');

  return (
    <Controller
      control={control}
      name="type"
      // defaultValue="news"
      render={({ field }) => (
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger
            size="sm"
            className={cn('border-0 gap-1 px-2', className)}
          >
            <SelectValue placeholder={tPostForm('postTypePlaceHolder')} />
          </SelectTrigger>
          <SelectContent position="popper" className="z-50">
            <SelectGroup>
              <SelectLabel>{tPostForm('postTypePlaceHolder')}</SelectLabel>
              {POST_TYPES_ITEMS.map(({ key, icon: Icon, textColor }) => (
                <SelectItem key={key} value={key}>
                  <Icon className={`size-4.5 ${textColor}`} />
                  <span>{tCreate(`${key}.label`)}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    />
  );
};

export default PostTypeSelect;
