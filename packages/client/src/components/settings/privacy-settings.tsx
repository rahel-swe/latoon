import React from 'react';
import { useSettings } from '../../context/settings-provider';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { CircleCheck, Globe, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

const options = [
  {
    value: 'public',
    label: 'Public',
    description: 'Visible to everyone',
    icon: Globe,
  },
  {
    value: 'private',
    label: 'Private',
    description: 'Only you can see',
    icon: Lock,
  },
];

const PrivacySettings: React.FC = () => {
  const { state, dispatch } = useSettings();
  const privacy = state.data.privacy;

  const update = (patch: Partial<typeof privacy>) => {
    dispatch({
      type: 'UPDATE_SLICE',
      payload: { key: 'privacy', value: { ...privacy, ...patch } },
    });
  };

  return (
    <section className="rounded-lg p-6 shadow-sm">
      <RadioGroupPrimitive.Root
        value={privacy.profileVisibility}
        onValueChange={(v) =>
          update({ profileVisibility: v as 'public' | 'private' })
        }
        className="flex items-center gap-4"
      >
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <RadioGroupPrimitive.Item
              key={option.value}
              value={option.value}
              className={cn(
                'relative group flex items-center gap-2 px-4 py-2 rounded-md border text-sm cursor-pointer transition',
                'hover:bg-accent hover:text-accent-foreground',
                'data-[state=checked]:border-primary data-[state=checked]:bg-primary/10 data-[state=checked]:text-primary'
              )}
            >
              <CircleCheck className="absolute -top-2 -right-2 h-5 w-5 text-primary fill-blue-500 stroke-white group-data-[state=unchecked]:hidden" />
              <Icon className="hidden sm:block size-4" />
              <span className="font-medium">{option.label}</span>
              <p className="text-xs text-muted-foreground">
                {option.description}
              </p>
            </RadioGroupPrimitive.Item>
          );
        })}
      </RadioGroupPrimitive.Root>
    </section>
  );
};

export default PrivacySettings;
