import CreatePostMenu from './create-post-menu';
import NotificationMenu from './notification-menu';
import ProfileMenu from './profile-menu';

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-2 pr-1 sm:pr-2">
      <CreatePostMenu />

      <NotificationMenu />
      <ProfileMenu />
    </div>
  );
};

export default AppHeaderRight;
