import React from 'react';
import { useSettings } from '../../context/settings-provider';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

const options = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

const AppearanceSettings: React.FC = () => {
  const { state, dispatch } = useSettings();
  const appearance = state.data.appearance;

  const update = (patch: Partial<typeof appearance>) => {
    dispatch({
      type: 'UPDATE_SLICE',
      payload: { key: 'appearance', value: { ...appearance, ...patch } },
    });
  };

  return (
    <section className="rounded-lg shadow-sm p-4">
      <RadioGroupPrimitive.Root
        value={appearance.theme}
        onValueChange={(v) =>
          update({ theme: v as 'light' | 'dark' | 'system' })
        }
        className="flex items-center gap-2"
      >
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <RadioGroupPrimitive.Item
              key={option.value}
              value={option.value}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded-md border text-sm cursor-pointer transition',
                'hover:bg-accent hover:text-accent-foreground',
                'data-[state=checked]:border-primary data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{option.label}</span>
            </RadioGroupPrimitive.Item>
          );
        })}
      </RadioGroupPrimitive.Root>
    </section>
  );
};

export default AppearanceSettings;
