import { Checkbox } from '@/components/ui/checkbox';
import React from 'react';
import { useSettings } from '../../context/settings-provider';
import { Label } from '@/components/ui/label';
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
    <section className="rounded-lg p-6 flex flex-col lg:flex-row items-center justify-around gap-4">
      <Label
        htmlFor="toggle-email"
        className={cn(
          'cursor-pointer w-full flex items-center justify-between gap-4 rounded-md border p-3 transition-colors duration-150',
          'hover:bg-accent hover:text-accent-foreground',
          'has-[[aria-checked=true]]:border-primary has-[[aria-checked=true]]:bg-primary/10 has-[[aria-checked=true]]:text-primary'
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
            'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'
          )}
        />
      </Label>

      <Label
        htmlFor="toggle-push"
        className={cn(
          'cursor-pointer w-full flex items-center justify-between gap-4 rounded-md border p-3 transition-colors duration-150',
          'hover:bg-accent hover:text-accent-foreground',
          'has-[[aria-checked=true]]:border-primary has-[[aria-checked=true]]:bg-primary/10 has-[[aria-checked=true]]:text-primary'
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
            'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'
          )}
        />
      </Label>
    </section>
  );
};

export default NotificationSettings;
