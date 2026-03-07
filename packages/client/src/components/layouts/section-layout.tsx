import SectionHeader, {
  SectionHeaderProps,
} from '@/src/components/settings/section-header';
import { cn } from '@latoon/ui/lib/utils';
import React from 'react';

type SectionLayoutProps = {
  children: React.ReactNode;
  headerClassName?: string;
} & SectionHeaderProps;

const SectionLayout = ({
  children,
  title,
  className,
  headerClassName,
  titleClassName,
}: SectionLayoutProps) => {
  return (
    <div
      className={cn(
        'w-full max-w-3xl [@media(min-width:calc(53.6rem))]:border-x min-h-[calc(100dvh-4.5rem)] pb-6 relative mx-auto',
        className,
      )}
    >
      <SectionHeader
        title={title}
        className={headerClassName}
        titleClassName={titleClassName}
      />
      {children}
    </div>
  );
};

export default SectionLayout;
