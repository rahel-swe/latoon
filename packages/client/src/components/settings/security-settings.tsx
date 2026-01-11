import React from 'react';
import { useSettings } from '../../context/settings-provider';
import { Switch } from '@/components/ui/switch';
import { ShieldCheck, ShieldOff, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SecuritySettings: React.FC = () => {
  const { state, dispatch } = useSettings();
  const security = state.data.security;

  const update = (patch: Partial<typeof security>) => {
    dispatch({
      type: 'UPDATE_SLICE',
      payload: { key: 'security', value: { ...security, ...patch } },
    });
  };

  return (
    <section className="rounded-lg p-6 space-y-4">
      {/* Two-factor authentication */}
      <div className="flex items-center justify-between py-3">
        <div>
          <div className="text-sm font-medium">Two-factor authentication</div>
          <div className="text-xs text-muted-foreground">
            Extra protection for your account
          </div>
        </div>
        <Switch
          checked={security.twoFA}
          onCheckedChange={(v) => update({ twoFA: !!v })}
          className="scale-120"
        >
          {security.twoFA ? (
            <ShieldCheck className=" text-primary" />
          ) : (
            <ShieldOff className=" text-muted-foreground" />
          )}
        </Switch>
      </div>

      {/* Change password */}
      <div className="flex items-center justify-between py-3">
        <div>
          <div className="text-sm font-medium">Password</div>
          <div className="text-xs text-muted-foreground">
            Keep your account secure by updating regularly
          </div>
        </div>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <KeyRound className="" />
          Change
        </Button>
      </div>
    </section>
  );
};

export default SecuritySettings;
