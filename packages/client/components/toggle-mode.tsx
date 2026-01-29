'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@latoon/ui/lib/utils';
import { Label } from '@latoon/ui/components/label';
import { useTheme } from 'next-themes';
import { RadioGroup, RadioGroupItem } from '@latoon/ui/components/radio-group';

const options = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export default function ModeToggle({
  shouldLabelShow,
  className,
}: {
  shouldLabelShow?: boolean;
  className?: string;
}) {
  const { setTheme, theme } = useTheme();

  return (
    <section className="rounded-lg p-4">
      <RadioGroup
        value={theme}
        onValueChange={(v) => setTheme(v as 'light' | 'dark' | 'system')}
        className={cn('flex items-center justify-center', className)}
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
                  'hover:bg-accent hover:text-accent-foreground',
                  'peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:text-primary',
                )}
              >
                <Icon className="h-4 w-4" />
                {shouldLabelShow && <span>{option.label}</span>}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
    </section>
  );
}
