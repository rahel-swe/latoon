import { Input as ShadcnInput } from '@/components/ui/input';
import { type Icon } from '@tabler/icons-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

type InputIcons = {
  leftIcon?: Icon;
  rightIcon?: Icon;
};

export type InputProps = {
  className?: string;
  icons?: InputIcons;
  newIcon?: Icon;
} & React.ComponentProps<'input'>;

const Input = ({ className, icons, ...props }: InputProps) => {
  const iconClass = 'absolute top-2 opacity-85';
  return (
    <div className="relative">
      {icons?.leftIcon && <icons.leftIcon className={`${iconClass} left-2`} />}
      <ShadcnInput
        className={cn(
          `${icons?.leftIcon && 'pl-10'} ${icons?.rightIcon && 'pr-10'}`,
          className
        )}
        {...props}
      />
      {icons?.rightIcon && (
        <icons.rightIcon className={`${iconClass} + right-2`} />
      )}
    </div>
  );
};

export default Input;
