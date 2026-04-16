import { cn } from '@latoon/ui/lib/utils';
import { Input } from '@latoon/ui/components/input';

type IconInputProps = React.ComponentProps<typeof Input> & {
   icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
   iconClassName?: string;
   className?: string;
   inputClassName?: string;
};

const InputWithIcon = ({
   className,
   icon: Icon,
   iconClassName,
   inputClassName,
   ...props
}: IconInputProps) => {
   return (
      <div className={cn('relative w-full', className)}>
         <Icon
            className={cn(
               'absolute top-3 inset-s-3.5 size-5 text-muted-foreground',
               iconClassName
            )}
         />
         <Input {...props} className={cn('ps-10.5 py-5.5', inputClassName)} />
      </div>
   );
};

export default InputWithIcon;
