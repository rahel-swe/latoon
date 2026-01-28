import { Button } from '@latoon/ui/components/button';
import { Textarea } from '@latoon/ui/components/textarea';
import UserAvatar from '../user-avatar';

const CommentInput = () => {
  return (
    <div className="relative w-full flex items-center gap-2">
      <UserAvatar className="size-8.5 self-start mt-1.5" />
      <Textarea
        placeholder="Add a comment"
        className="text-sm pl-4 pr-14 h-auto pt-2.5 rounded-xl focus-visible:ring-0 border shadow-none dark:border-none dark:focus-visible:border-none resize-none min-h-10 max-h-40 scrollbar-hide wrap-break-word whitespace-pre-wrap"
      />
      <Button
        size={'sm'}
        variant={'secondary'}
        className="absolute dark:bg-background/90 dark:hover:bg-background/50 right-[0.3rem] bottom-1"
      >
        Send
      </Button>
    </div>
  );
};

export default CommentInput;
