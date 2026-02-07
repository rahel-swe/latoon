'use client';

import { Button } from '@latoon/ui/components/button';
import { Separator } from '@latoon/ui/components/separator';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

const SettingsSectionHeader = ({
  isSubmitting,
  rightComponent,
}: {
  isSubmitting?: boolean;
  rightComponent?: ReactNode;
}) => {
  const router = useRouter();

  return (
    <div>
      <div className="flex items-center justify-between px-4 pt-4.5">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="gap-1"
        >
          <ChevronLeft />
          Back
        </Button>
        {rightComponent}
      </div>
      <Separator className="mt-4" />
    </div>
  );
};

export default SettingsSectionHeader;
