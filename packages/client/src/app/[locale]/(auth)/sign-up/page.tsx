import AuthHeader from '@/src/components/auth-header';
import { SignUpForm } from '@/src/components/form/sign-up-form';

const SignUpPage = () => {
   return (
      <div className="grid gap-10 place-items-center w-full">
         <AuthHeader className="absolute top-6 px-6" />
         <SignUpForm />
      </div>
   );
};

export default SignUpPage;
