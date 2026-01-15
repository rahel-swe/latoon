import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import UserAvatar from '../user-avatar';

const CommentInput = () => {
  return (
    <div className="relative w-full flex items-center gap-2">
      <UserAvatar className="size-8.5 self-start mt-2" />
      <Textarea
        placeholder="Add a comment"
        className="text-sm pl-4 pr-14 h-auto py-3 rounded-xl focus-visible:ring-0 border shadow-none dark:border-none dark:focus-visible:border-none resize-none min-h-10 max-h-40 scrollbar-hide wrap-break-word whitespace-pre-wrap"
      />
      <Button
        size={'sm'}
        variant={'secondary'}
        className="absolute dark:bg-background/90 dark:hover:bg-background/70 right-1.5 bottom-1.5"
      >
        Send
      </Button>
    </div>
  );
};

export default CommentInput;
