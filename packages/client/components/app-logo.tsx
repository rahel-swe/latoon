import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@latoon/ui/lib/utils';

const AppLogo = ({
  title,
  className,
}: {
  title?: string;
  className?: string;
}) => {
  return (
    <Link
      href="/feed"
      
    >
    <div className={cn('flex gap-x-2 text-lg', className)}>
      <Image
        src="/latoon_logo-512.png"
        alt="Latoon Logo"
        height={40}
        width={40}
        />
      <span className="text-gray-900 dark:text-gray-50 tracking-wide text-xl font-semibold self-end">
        {title}
      </span>
      </div>
        </Link>
  );
};

export default AppLogo;
