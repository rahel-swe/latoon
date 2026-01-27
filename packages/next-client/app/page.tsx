'use client';
import Image from 'next/image';
import { Button } from '@latoon/ui/components/button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center font-sans bg-background">
      <div className="flex flex-col gap-2">
        <Link href={'/sign-up'}>
          <Button className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]">
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Sign up
          </Button>
        </Link>
        <Link href={'/sign-in'}>
          <Button variant={'outline'} className="flex w-full h-12 rounded-full">
            Sign In
          </Button>
        </Link>
      </div>
    </main>
  );
}
