import { LoginForm } from '@/components/login-form';
import { SignupForm } from '@/components/singup-form';

const AuthPage = () => {
  return (
    <div className="grid place-items-center w-full">
      <SignupForm />
    </div>
  );
};

export default AuthPage;
