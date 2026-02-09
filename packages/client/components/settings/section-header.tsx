import { Separator } from '@latoon/ui/components/separator';
import { cn } from '@latoon/ui/lib/utils';

const SectionHeader = ({
  title,
  className,
  titleClassName,
}: {
  title: string;
  className?: string;
  titleClassName?: string;
}) => {
  return (
    <div className={cn('mb-8', className)}>
      <p
        className={cn(
          'px-4 pt-4 text-xl font-semibold font-sans',
          titleClassName,
        )}
      >
        {title}{' '}
      </p>
      <Separator className="mt-4" />
    </div>
  );
};

export default SectionHeader;
