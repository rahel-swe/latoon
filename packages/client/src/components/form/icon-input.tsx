import { cn } from '@/lib/utils';
import Input from './input';

type IconInputProps = React.ComponentProps<typeof Input> & {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconClassName?: string;
  className?: string;
};

const IconInput = ({
  className,
  icon: Icon,
  iconClassName,
  ...props
}: IconInputProps) => {
  return (
    <div className="relative">
      <Input {...props} className={cn('pl-7 placeholder:text-xs', className)} />
      <Icon className={cn('absolute size-4 top-2.5 left-2', iconClassName)} />
    </div>
  );
};

export default IconInput;
