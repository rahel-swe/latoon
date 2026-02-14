import ModeToggle from './toggle-mode';
import { cn } from '@latoon/ui/lib/utils';
import AppLogo from './app-logo';

const AuthHeader = ({ className }: { className?: string }) => {
  return (
    <div className={cn('grid place-items-center gap-4 w-full', className)}>
      <div className="flex items-center justify-between w-full">
        <AppLogo />
        <ModeToggle className="scale-90" />
      </div>
    </div>
  );
};

export default AuthHeader;
