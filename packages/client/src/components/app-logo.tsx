import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@latoon/ui/lib/utils';

const AppLogo = ({
  title = true,
  titleClassnName,
  className,
  imageHeight,
  imageWidth,
}: {
  title?: boolean;
  titleClassnName?: string;
  className?: string;
  imageHeight?: number;
  imageWidth?: number;
}) => {
  return (
    <Link href="/">
      <div className={cn('flex gap-x-2 text-lg', className)}>
        <Image
          src="/latoon_logo-512.png"
          alt="Latoon Logo"
          height={imageHeight ?? 40}
          width={imageWidth ?? 40}
          unoptimized
        />
        {title && (
          <span
            className={cn(
              'text-gray-900 dark:text-gray-50 tracking-wide text-xl font-semibold self-end',
              titleClassnName,
            )}
          >
            Latoon
          </span>
        )}
      </div>
    </Link>
  );
};

export default AppLogo;
