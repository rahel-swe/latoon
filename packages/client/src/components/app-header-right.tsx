import type { User } from 'better-auth';
import { MessageCircleMore } from 'lucide-react';
import PostTypesMenubar from './post-types-menubar';
import NotificationMenubar from './notification-menubar';
import ProfileMenubar from './profile-menubar';
import { Button } from './ui/button';
import { toast } from 'sonner';

const AppHeaderRight = ({ user }: { user: User }) => {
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
      <ProfileMenubar user={user} />
    </div>
  );
};

export default AppHeaderRight;
