import AuthHeader from '@/components/auth-header';
import { SignInForm } from '@/components/form/sign-in-form';

export default function SignInPage() {
  return (
    <div className="grid gap-10 place-items-center w-full">
      <AuthHeader />
      <SignInForm />
    </div>
  );
}
