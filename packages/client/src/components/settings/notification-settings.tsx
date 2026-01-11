// src/components/settings/NotificationSettings.tsx
import { Checkbox } from '@/components/ui/checkbox';
import React from 'react';
import { useSettings } from '../../context/settings-provider';
import { Label } from '../ui/label';
import { cn } from '@/lib/utils';

const NotificationSettings: React.FC = () => {
  const { state, dispatch } = useSettings();
  const notifications = state.data.notifications;

  const update = (patch: Partial<typeof notifications>) => {
    dispatch({
      type: 'UPDATE_SLICE',
      payload: { key: 'notifications', value: { ...notifications, ...patch } },
    });
  };

  return (
    <section className="rounded-lg p-6 shadow-sm lg:flex-row items-center justify-around gap-4 flex flex-col">
      <Label
        className={cn(
          'cursor-pointer w-full flex items-center justify-between gap-4 rounded-lg border p-3 py-3',
          // base hover + transition
          'hover:bg-accent/10 transition-colors duration-150',
          // when the label itself reflects a checked state (if you use aria-checked)
          'has-[[aria-checked=true]]:border-primary-600 has-[[aria-checked=true]]:bg-primary/10',
          'dark:has-[[aria-checked=true]]:border-primary-700 dark:has-[[aria-checked=true]]:bg-primary/20'
        )}
      >
        <div>
          <div className="text-sm font-medium">Email notifications</div>
          <div className="text-xs text-muted-foreground">
            Receive updates by email
          </div>
        </div>

        <Checkbox
          id="toggle-email"
          checked={!!notifications.email}
          onCheckedChange={(checked: boolean) => update({ email: checked })}
          className={cn(
            'transition-colors duration-150',
            // checked visual
            'data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-600 data-[state=checked]:text-white',
            'dark:data-[state=checked]:border-primary-700 dark:data-[state=checked]:bg-primary-700',
            // focus ring for keyboard users
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'
          )}
        />
      </Label>

      <Label
        className={cn(
          'cursor-pointer w-full flex items-center justify-between gap-4 rounded-lg border p-3 py-3',
          'hover:bg-accent/10 transition-colors duration-150',
          'has-[[aria-checked=true]]:border-primary-600 has-[[aria-checked=true]]:bg-primary/10',
          'dark:has-[[aria-checked=true]]:border-primary-700 dark:has-[[aria-checked=true]]:bg-primary/20'
        )}
      >
        <div>
          <div className="text-sm font-medium">Push notifications</div>
          <div className="text-xs text-muted-foreground">
            Real-time alerts on your device
          </div>
        </div>

        <Checkbox
          id="toggle-push"
          checked={!!notifications.push}
          onCheckedChange={(checked: boolean) => update({ push: checked })}
          className={cn(
            'transition-colors duration-150',
            'data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-600 data-[state=checked]:text-white',
            'dark:data-[state=checked]:border-primary-700 dark:data-[state=checked]:bg-primary-700',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'
          )}
        />
      </Label>
    </section>
  );
};

export default NotificationSettings;
