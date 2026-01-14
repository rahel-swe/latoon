import AuthHeader from '@/components/auth-header';
import { SignInForm } from '@/components/form/sign-in-form';

const SingInPage = () => {
  return (
    <div className="grid gap-10 place-items-center">
      <AuthHeader />
      <SignInForm />
    </div>
  );
};

export default SingInPage;
