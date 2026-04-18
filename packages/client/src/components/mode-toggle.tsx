'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@latoon/ui/components/radio-group';
import { cn } from '@latoon/ui/lib/utils';
import { Label } from '@latoon/ui/components/label';
import { useTheme } from 'next-themes';

const options = [
   { value: 'light', label: 'Light', icon: Sun },
   { value: 'dark', label: 'Dark', icon: Moon },
   { value: 'system', label: 'System', icon: Monitor },
];

export function ModeToggle({
   showLabel,
   className,
   labelClassName,
   iconSize,
}: {
   showLabel?: boolean;
   className?: string;
   labelClassName?: string;
   iconSize?: number;
}) {
   const { setTheme, theme } = useTheme();

   return (
      <RadioGroup
         value={theme}
         onValueChange={(v) => setTheme(v as 'light' | 'dark' | 'system')}
         className={cn('flex items-center justify-center gap-0', className)}
      >
         {options.map((option) => {
            const Icon = option.icon;
            return (
               <div key={option.value} className="flex items-center">
                  <RadioGroupItem
                     id={option.value}
                     value={option.value}
                     className="peer sr-only"
                  />
                  <Label
                     htmlFor={option.value}
                     className={cn(
                        'flex items-center gap-1 px-3 py-1.5 rounded-md border text-sm cursor-pointer transition',
                        'hover:bg-accent hover:text-accent-foreground text-muted-foreground',
                        'peer-data-[state=checked]:border-primary  peer-data-[state=checked]:text-primary',
                        labelClassName
                     )}
                  >
                     <Icon size={iconSize} />
                     {showLabel && <span>{option.label}</span>}
                  </Label>
               </div>
            );
         })}
      </RadioGroup>
   );
}
