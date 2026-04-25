import { Button } from '@latoon/ui/components/button';
import { LogOut } from 'lucide-react';
import { useBProgressRouter } from '../hooks/use-bprogress-router';
import { authClient } from '../lib/auth-client';
import { cn } from '@latoon/ui/lib/utils';

const SignOutButton = ({
   title,
   iconClassName,
   className,
}: {
   title?: string;
   iconClassName?: string;
   className?: string;
}) => {
   const router = useBProgressRouter();
   const { isPending, data } = authClient.useSession();

   if (isPending || !data?.user) return;

   return (
      <Button
         onClick={async () => {
            await authClient.signOut();
            router.replace('/sign-in');
         }}
         variant={'destructive'}
         className={cn(
            'w-full text-sm bg-destructive/70 dark:bg-destructive/70 cursor-pointer hover:opacity-85',
            className
         )}
      >
         <LogOut className={cn('size-5.5', iconClassName)} /> {title}
      </Button>
   );
};

export default SignOutButton;
