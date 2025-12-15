import { IconInnerShadowTop } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

const AppLogo = ({ title }: { title?: string }) => {
  return (
    <Link to="#" className="flex items-center gap-x-1.5 text-lg">
      <IconInnerShadowTop className="size-6.5 text-primary" />
      <span className="font-semibold">{title}</span>
    </Link>
  );
};

export default AppLogo;
