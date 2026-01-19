import { Link } from 'react-router-dom';
import { useSidebar } from './ui/sidebar';

const AppLogo = ({ title }: { title?: string }) => {
  const { open, isMobile } = useSidebar();

  return (
    <Link to="#" className={`flex items-center gap-x-2 text-lg `}>
      <img src="/assets/latoon_favicon.png" className="size-7" />
      {(open || isMobile) && (
        <span className="font-semibold text-gray-900 dark:text-gray-50 tracking-wide">
          {title}
        </span>
      )}
    </Link>
  );
};

export default AppLogo;
