'use client';

import React, { useState } from 'react';
import { Switch } from '@latoon/ui/components/switch';
import { ShieldCheck, ShieldOff, KeyRound } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';

const SecuritySettings: React.FC = () => {
  const [twoFA, setTwoFA] = useState(false);

  return (
    <section className="rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between py-3">
        <div>
          <div className="text-sm font-medium">Two-factor authentication</div>
          <div className="text-xs text-muted-foreground">
            Extra protection for your account
          </div>
        </div>
        <Switch
          checked={twoFA}
          onCheckedChange={(v) => setTwoFA(v)}
          className="scale-120"
        >
          {twoFA ? (
            <ShieldCheck className=" text-primary" />
          ) : (
            <ShieldOff className=" text-muted-foreground" />
          )}
        </Switch>
      </div>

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
