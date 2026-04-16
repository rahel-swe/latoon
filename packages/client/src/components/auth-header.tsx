import { cn } from '@latoon/ui/lib/utils';
import AppLogo from './app-logo';
import { ModeToggle } from './mode-toggle';

const AuthHeader = ({ className }: { className?: string }) => {
   return (
      <div
         className={cn(
            'grid place-items-center w-full absolute top-5 px-6',
            className
         )}
      >
         <div className="flex items-center justify-between w-full">
            <AppLogo />
            <ModeToggle iconSize={15} className="w-min justify-end" />
         </div>
      </div>
   );
};

export default AuthHeader;
