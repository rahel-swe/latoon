import CreatePostMenu from './create-post-menu';
import NotificationMenu from './notification-menu';
import ProfileMenu from './profile-menu';

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-2 items-center">
        <CreatePostMenu />
        <NotificationMenu />
      </div>
      <ProfileMenu />
    </div>
  );
};

export default AppHeaderRight;
