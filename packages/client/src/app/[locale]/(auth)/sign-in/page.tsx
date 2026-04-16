import AuthHeader from '@/src/components/auth-header';
import { SignInForm } from '@/src/components/form/sign-in-form';

export default function SignInPage() {
   return (
      <div className="flex flex-col items-center justify-between w-full">
         <AuthHeader className="absolute top-6 px-6" />
         <SignInForm />
      </div>
   );
}
