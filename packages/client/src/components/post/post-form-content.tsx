import { useLocaleTextStyle } from '@/src/hooks/locale/use-locale-text-style';
import { PostFormType } from '@contracts/shared/types/post-types';
import { Textarea } from '@latoon/ui/components/textarea';
import { cn } from '@latoon/ui/lib/utils';
import React from 'react';
import { useFormContext } from 'react-hook-form';

const PostFormContent = ({
  isSubmitting,
  placeholder,
}: {
  isSubmitting: boolean;
  placeholder: string;
}) => {
  const { localeStyle } = useLocaleTextStyle();
  const { register, watch } = useFormContext<PostFormType>();
  const content = watch('content');

  return (
    <Textarea
      dir={localeStyle(content).dir}
      className={cn(
        'rounded-4xl border-none min-h-min py-3 dark:bg-transparent focus-visible:border-0 focus-visible:ring-0 resize-none flex-1',
        localeStyle(content).localeClassName,
      )}
      placeholder={placeholder}
      {...register('content')}
      disabled={isSubmitting}
      maxLength={1500}
    />
  );
};

export default PostFormContent;
