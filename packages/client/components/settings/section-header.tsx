import { cn } from '@latoon/ui/lib/utils';

export interface SectionHeaderProps {
  title: string;
  className?: string;
  titleClassName?: string;
}

const SectionHeader = ({
  title,
  className,
  titleClassName,
}: SectionHeaderProps) => {
  return (
    <div className={cn('border-b', className)}>
      <p
        className={cn(
          'px-4 py-4 text-xl font-semibold font-sans',
          titleClassName,
        )}
      >
        {title}
      </p>
    </div>
  );
};

export default SectionHeader;
