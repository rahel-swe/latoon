import ModeToggle from './toggle-mode';
import { cn } from '@latoon/ui/lib/utils';
import AppLogo from './app-logo';

const AuthHeader = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'grid place-items-center w-full absolute top-5 px-6',
        className,
      )}
    >
      <div className="flex items-center justify-between w-full">
        <AppLogo />
        <ModeToggle className="" />
      </div>
    </div>
  );
};

export default AuthHeader;
