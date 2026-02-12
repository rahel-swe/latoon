import AppLogo from '@/src/components/app-logo';
import OAuthButton from '@/src/components/form/oauth-button';
import {
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from '@latoon/ui/components/field';
import { Chrome, Facebook, Mail } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';

const WelcomePage = ({ params }: { params: { lang: 'en' | 'ps' | 'fa' } }) => {
  return (
    <div className="min-h-dvh welcome-bg grid md:grid-cols-2">
      <div className="bg-linear-to-t md:bg-linear-to-r from-background via-backdround via-backdround via-backdround to-background/0 w-full h-full md:h-full self-end grid place-items-center md:items-start md:justify-start py-6 md:pl-6">
        <div className="max-w-90 flex flex-col items-start justify-center gap-6 h-full mt-10 md:mt-0">
          <AppLogo
            imageHeight={60}
            imageWidth={60}
            titleClassnName="text-3xl text-white"
          />
          <div className="mb-6 md:mb-0">
            <h1 className="font-bold text-3xl max-w-90 ">
              Where communities find What matters.
            </h1>
            <p className="text-sm hidden md:block mt-3">
              We know how hard it is to navigate public life in Afghanistan.
              Latoon simplifies everything—find lost items, access public
              services, get emergency help, post notices, and learn—all in one
              spot.
            </p>
          </div>

          <FieldGroup className="mx-auto gap-4">
            <OAuthButton provider="Facebook" Icon={Facebook} />
            <OAuthButton provider="Google" Icon={Chrome} />
            <FieldSeparator>OR</FieldSeparator>
            <Link href="/sign-up">
              <OAuthButton
                variant={'secondary'}
                Icon={Mail}
                provider="Email"
                className="w-full"
              />
            </Link>
            <FieldDescription className="text-center">
              By continuing, you agree to our
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </FieldDescription>

            <FieldDescription className="text-center">
              Already have an account? <Link href={'/sign-in'}>Sign In</Link>
            </FieldDescription>
          </FieldGroup>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
