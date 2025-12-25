import type { User as UserType } from 'better-auth';
import { MessageCircleMore } from 'lucide-react';
import CreatePostMenubar from './create-post-menubar';
import NotificationMenubar from './notification-menubar';
import ProfileMenubar from './profile-menubar';
import { Button } from './ui/button';

const AppHeaderRight = ({ user }: { user: UserType }) => {
  return (
    <div className="flex items-center">
      <CreatePostMenubar />

      <Button variant={'outline'} size={'icon-sm'} className="">
        <MessageCircleMore />
      </Button>

      <NotificationMenubar />
      <ProfileMenubar user={user} />
    </div>
  );
};

export default AppHeaderRight;
