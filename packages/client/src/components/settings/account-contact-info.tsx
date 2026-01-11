import type { User } from 'better-auth';
import { Input } from '../ui/input';

const AccountContactInfo = ({ user }: { user: User }) => {
  return (
    <section className="rounded-lg bg-card px-4 py-0 sm:p-6 space-y-3">
      <h3 className="text-sm font-semibold">Contact information</h3>
      <p className="text-xs text-muted-foreground">
        Update your personal details.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Name</label>
          <Input
            defaultValue={user.name ?? ''}
            placeholder="Enter your full name"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Email</label>
          <Input
            defaultValue={user.email ?? ''}
            type="email"
            placeholder="Enter your email address"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Mobile</label>
          <Input
            defaultValue={user.phoneNumber ?? ''}
            placeholder="Enter your phone number"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Location</label>
          <Input
            defaultValue={'Afghanistan'}
            placeholder="Enter your location"
          />
        </div>
      </div>
    </section>
  );
};

export default AccountContactInfo;
