'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@latoon/ui/lib/utils';

const AppLogo = ({
  title,
  className,
  showTitle,
}: {
  title?: string;
  className?: string;
  showTitle: boolean;
}) => {
  return (
    <Link
      href="#"
      className={cn('flex items-center gap-x-2 text-lg', className)}
    >
      <Image
        src="/latoon_favicon.png"
        alt="Latoon Logo"
        height={30}
        width={30}
      />
      {showTitle && (
        <span className="text-gray-900 dark:text-gray-50 tracking-wide">
          {title}
        </span>
      )}
    </Link>
  );
};

export default AppLogo;
