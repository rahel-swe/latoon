import AuthHeader from '@/src/components/auth-header';
import { SignInForm } from '@/src/components/form/sign-in-form';

export default function SignInPage() {
  return (
    <div className="grid gap-10 place-items-center w-full">
      <AuthHeader />
      <SignInForm />
    </div>
  );
}
