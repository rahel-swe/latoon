'use client';

import React, { useState } from 'react';
import { Switch } from '@latoon/ui/components/switch';
import { ShieldCheck, ShieldOff, KeyRound } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import {
   Card,
   CardDescription,
   CardHeader,
   CardTitle,
} from '@latoon/ui/components/card';

const SecuritySettings: React.FC = () => {
   const [twoFA, setTwoFA] = useState(false);

   return (
      <Card className="rounded-none sm:px-0 p-6 border-0 border-t">
         <CardHeader className="px-0 gap-y-3">
            <div className="flex items-center gap-x-2">
               <ShieldCheck className="text-muted-foreground" />
               <CardTitle>Security</CardTitle>
            </div>

            <CardDescription>
               Manage your account’s protection with two‑factor authentication
               and password controls to keep your data safe.
            </CardDescription>
         </CardHeader>

         <div className="flex items-center justify-between py-3">
            <div>
               <div className="text-sm font-medium">
                  Two-factor authentication
               </div>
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
            <Button
               variant="outline"
               size="sm"
               className="flex items-center gap-2"
            >
               <KeyRound className="" />
               Change
            </Button>
         </div>
      </Card>
   );
};

export default SecuritySettings;
