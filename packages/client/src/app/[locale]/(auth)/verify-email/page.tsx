import GoToGmailButton from '@/src/components/go-to-gmail-button';
import {
   Card,
   CardHeader,
   CardTitle,
   CardContent,
} from '@latoon/ui/components/card';
import { FieldSeparator } from '@latoon/ui/components/field';

const VerifyEmailPage = () => {
   return (
      <div className="flex items-center justify-center bg-background px-4 w-full">
         <Card className="w-full max-w-md border-none rounded-3xl h-full">
            <CardHeader className="text-center">
               <CardTitle className="mt-4 text-2xl font-normal">
                  Verify your email
               </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
               <p className="text-foreground/80 text-sm">
                  We’ve sent a verification link to your email address. Please
                  check your inbox and confirm to continue using Latoon.
               </p>

               <p className="text-sm font-medium text-foreground">
                  Open your email application
               </p>

               <FieldSeparator className="mb-4">Or</FieldSeparator>

               <GoToGmailButton />
            </CardContent>
         </Card>
      </div>
   );
};

export default VerifyEmailPage;
