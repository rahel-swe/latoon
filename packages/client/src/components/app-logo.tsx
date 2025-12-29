import { IconInnerShadowTop } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { useSidebar } from './ui/sidebar';

const AppLogo = ({ title }: { title?: string }) => {
  const { open, isMobile } = useSidebar();

  return (
    <Link
      to="#"
      className={`flex items-center gap-x-1.5 text-lg mt-2 ${
        !open && 'pt-0.5'
      }`}
    >
      <IconInnerShadowTop className="size-6.5 text-primary ml-1" />
      {(open || isMobile) && (
        <span className="font-semibold text-gray-900 dark:text-gray-50">
          {title}
        </span>
      )}
    </Link>
  );
};

export default AppLogo;
