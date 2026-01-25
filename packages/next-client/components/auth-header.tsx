'use client';

import Link from 'next/link';
import { ArrowRightCircle } from 'lucide-react';
import ModeToggle from './toggle-mode';
import Image from 'next/image';
import { Button } from '@latoon/ui/components/button';

const AuthHeader = () => {
  return (
    <div className="grid place-items-center gap-4 w-full">
      <div className="flex items-center justify-between w-full">
        <Link href="/feed">
          <Button
            variant="outline"
            className="w-max md:ml-10 shadow-none cursor-pointer"
          >
            Skip
            <ArrowRightCircle />
          </Button>
        </Link>
        <ModeToggle className="scale-90" />
      </div>

      <Image
        src="/latoon_favicon.png"
        alt="Latoon Logo"
        width={55}
        height={55}
      />
    </div>
  );
};

export default AuthHeader;
