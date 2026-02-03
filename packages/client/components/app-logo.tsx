'use client';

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
      className={cn('flex items-center gap-x-2 text-lg', className)}
    >
      <Image
        src="/latoon_logo-512.png"
        alt="Latoon Logo"
        height={36}
        width={36}
      />
      <span className="text-gray-900 dark:text-gray-50 tracking-wide hidden sm:inline-block">
        {title}
      </span>
    </Link>
  );
};

export default AppLogo;
