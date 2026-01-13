import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea'; // swapped Input → Textarea
import UserAvatar from '../user-avatar';

const CommentInput = () => {
  return (
    <div className="relative max-w-95 w-full">
      <UserAvatar className="absolute size-9 top-1.5 left-2" />
      <Textarea
        placeholder="Add a comment"
        className="text-sm pl-14 h-auto py-3.5 rounded-xl focus-visible:ring-0 border shadow-none dark:border-none dark:focus-visible:border-none resize-none min-h-10 max-h-40 scrollbar-hide"
      />
      <Button
        size={'sm'}
        variant={'secondary'}
        className="absolute dark:bg-background/90 dark:hover:bg-background/85 right-2 top-2"
      >
        Send
      </Button>
    </div>
  );
};

export default CommentInput;
