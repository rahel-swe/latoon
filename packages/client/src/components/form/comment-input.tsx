import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import UserAvatar from '../user-avatar';

const CommentInput = () => {
  return (
    <div className="relative max-w-95 w-full flex items-center">
      <UserAvatar className="absolute size-8 top-1.5 left-1.5" />
      <Textarea
        placeholder="Add a comment"
        className="text-sm pl-12 pr-14 h-auto py-3 rounded-xl focus-visible:ring-0 border shadow-none dark:border-none dark:focus-visible:border-none resize-none min-h-10 max-h-40 scrollbar-hide"
      />
      <Button
        size={'sm'}
        variant={'secondary'}
        className="absolute dark:bg-background/90 dark:hover:bg-background/85 right-1.5 bottom-1.5"
      >
        Send
      </Button>
    </div>
  );
};

export default CommentInput;
