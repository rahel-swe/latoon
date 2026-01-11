import * as React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/theme-provider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const options = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

const AppearanceSettings: React.FC = () => {
  const { setTheme, theme } = useTheme();

  return (
    <section className="rounded-lg p-4">
      <RadioGroup
        value={theme}
        onValueChange={(v) => setTheme(v as 'light' | 'dark' | 'system')}
        className="flex items-center gap-2"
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
              <label
                htmlFor={option.value}
                className={cn(
                  'flex items-center gap-1 px-3 py-1.5 rounded-md border text-sm cursor-pointer transition',
                  'hover:bg-accent hover:text-accent-foreground',
                  'peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:text-primary'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{option.label}</span>
              </label>
            </div>
          );
        })}
      </RadioGroup>
    </section>
  );
};

export default AppearanceSettings;
