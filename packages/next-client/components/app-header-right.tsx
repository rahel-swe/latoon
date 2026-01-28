import CreateMenu from './create-menu';
import NotificationMenu from './notification-menu';
import ProfileMenu from './profile-menu';

const AppHeaderRight = () => {
  return (
    <div className="flex items-center gap-2">
      <CreateMenu />
      <NotificationMenu />
      <ProfileMenu />
    </div>
  );
};

export default AppHeaderRight;
