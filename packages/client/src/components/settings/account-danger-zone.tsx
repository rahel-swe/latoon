import { LogOut, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { authClient } from '@/lib/auth-client';
import { useNavigate } from 'react-router-dom';

const AccountDangerZone = () => {
  const navigate = useNavigate();
  return (
    <section className="rounded-lg border border-destructive/50 bg-destructive/5 p-4 sm:p-6 space-y-3">
      <h3 className="text-sm font-semibold text-destructive">Danger zone</h3>
      <p className="text-xs text-muted-foreground">
        Deleting your account removes all data and cannot be undone.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button
          variant="outline"
          className="border-destructive text-destructive hover:bg-destructive/10"
          onClick={() => {
            authClient.signOut();
            navigate('/auth/login');
          }}
        >
          <LogOut className="h-4 w-4 mr-1" /> Sign out
        </Button>
        <Button variant="destructive">
          <Trash2 className="h-4 w-4 mr-1" /> Delete account
        </Button>
      </div>
    </section>
  );
};

export default AccountDangerZone;
