import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@latoon/ui/lib/utils';
import { useTranslations } from 'next-intl';
import { ChartNoAxesGantt, ChevronDown, ChevronsDown } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import LocaleSwitcher from './locale-switcher';
import AppTitle from './app-title';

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

            {title && <AppTitle className={titleClassnName} />}
         </div>
      </Link>
   );
};

export default AppLogo;
