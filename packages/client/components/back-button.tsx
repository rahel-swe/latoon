'use client';

import { Button } from '@latoon/ui/components/button';
import { ChevronLeft, LucideIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

const BackButton = ({
  title,
  isDisabled,
  icon: Icon,
}: {
  title?: string;
  isDisabled?: boolean;
  icon?: LucideIcon;
}) => {
  const router = useRouter();
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => router.back()}
      disabled={isDisabled}
      className="gap-1"
    >
      {Icon ? <Icon /> : <ChevronLeft />}
      {title}
    </Button>
  );
};

export default BackButton;
