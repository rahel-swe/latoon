import { cn } from '@latoon/ui/lib/utils';
import LocaleAwareTextarea, {
   LocaleAwareTextareaProps,
} from './lacale-aware-textarea';

type Props = LocaleAwareTextareaProps;

const CommentContentInput = ({
   isSending,
   placeholder,
   className,
   maxLength,
   formName,
}: Props) => {
   return (
      <LocaleAwareTextarea
         isSending={isSending}
         formName={formName ?? 'content'}
         placeholder={placeholder}
         maxLength={maxLength}
         className={cn(
            'text-sm py-2 scrollbar-none max-h-50 overflow-y-auto min-h-4 shadow-none .. rounded-4xl border-0 dark:bg-transparent focus-visible:border-0 focus-visible:ring-0',
            className
         )}
      />
   );
};
export default CommentContentInput;
