import { MessageCircleMore } from 'lucide-react';
import { toast } from 'sonner';
import NotificationMenubar from './notification-menubar';
import PostTypesMenubar from './post-types-menubar';
import { Button } from './ui/button';
import UserAvatar from './user-avatar';
import { Link } from 'react-router-dom';

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-2 pr-1 sm:pr-2">
      <PostTypesMenubar />
      <Button
        variant={'outline'}
        size={'icon-sm'}
        onClick={() => toast.info('Messaging is coming soon!')}
      >
        <MessageCircleMore />
      </Button>

      <NotificationMenubar />
      <Link to={'/profile'}>
        <UserAvatar />
      </Link>
    </div>
  );
};

export default AppHeaderRight;
