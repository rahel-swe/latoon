import AuthHeader from '@/components/auth-header';
import { SignUpForm } from '@/components/form/sign-up-form';

const SignUpPage = () => {
  return (
    <div className="grid gap-10 place-items-center w-full">
      <AuthHeader />
      <SignUpForm />
    </div>
  );
};

export default SignUpPage;
