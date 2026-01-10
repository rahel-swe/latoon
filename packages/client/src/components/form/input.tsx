import { Input as ShadcnInput } from '@/components/ui/input';
import * as React from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

type InputIcons = {
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
};

export type InputProps = {
  className?: string;
  icons?: InputIcons;
  newIcon?: LucideIcon;
} & React.ComponentProps<'input'>;

const Input = ({ className, icons, ...props }: InputProps) => {
  const iconClass = 'absolute top-2 opacity-85 size-5';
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
