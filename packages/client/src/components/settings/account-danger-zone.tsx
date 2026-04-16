'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import { toast } from '@latoon/ui/components/sonner';

const AccountDangerZone = () => {
   return (
      <section className="rounded-lg border border-destructive/50 bg-destructive/5 p-4 sm:p-6 space-y-3">
         <h3 className="text-sm font-semibold text-destructive">Danger zone</h3>
         <p className="text-xs text-muted-foreground">
            Deleting your account removes all data and cannot be undone.
         </p>
         <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
               variant="destructive"
               onClick={() => toast.info('This feature is comming soon')}
            >
               <Trash2 className="h-4 w-4 mr-1" /> Delete account
            </Button>
         </div>
      </section>
   );
};

export default AccountDangerZone;
