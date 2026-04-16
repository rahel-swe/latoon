'use client';

import { useForm } from 'react-hook-form';
import { toast } from '@latoon/ui/components/sonner';
import AppInputField from '../form/app-input-field';
import PhoneField from '../form/phone-field';
import { Badge } from '@latoon/ui/components/badge';
import { Mail, RefreshCw } from 'lucide-react';
import { authClient } from '@/src/lib/auth-client';

export type AccountFormType = {
   email: string;
   mobile: string;
   countryCode: string;
};

const AccountAccess = () => {
   const { data, isPending } = authClient.useSession();

   const {
      register,
      handleSubmit,
      reset,
      control,
      formState: { isDirty, errors, isSubmitting },
   } = useForm<AccountFormType>({
      defaultValues: {
         email: data?.user?.email ?? '',
         mobile: data?.user?.phoneNumber ?? '',
         countryCode: '+93',
      },
   });

   const handleCancel = () => {
      reset({
         email: data?.user?.email ?? '',
         mobile: data?.user?.phoneNumber ?? '',
         countryCode: '+93',
      });
      toast.info('Account changes discarded');
   };

   const submitHandler = async (values: AccountFormType) => {
      // ********
      // try {
      //   if (onSave) {
      //     await onSave(values);
      //   } else {
      //     await authClient.updateUser({
      //       phoneNumber: `${values.countryCode}${values.mobile}`,
      //     });
      //   }
      //   toast.success('Account info updated successfully!');
      //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
      // } catch (err: any) {
      //   toast.error(err.message ?? 'Failed to update account info.');
      // }
   };

   if (isPending) return <p>Loading account info…</p>;

   return (
      <form onSubmit={handleSubmit(submitHandler)} className="">
         <div className="grid gap-6 px-3 sm:px-0">
            <div className="relative w-full">
               <AppInputField
                  type="email"
                  icon={Mail}
                  fieldName="email"
                  placeholder="Enter your email address"
                  disabled
                  register={register('email')}
                  fieldLabel="Email"
               />
               <Badge
                  variant="outline"
                  className="absolute right-1.5 top-[1.85rem] cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
                  onClick={() => toast.info('This feature is coming soon!')}
               >
                  <RefreshCw /> Change email
               </Badge>
            </div>

            <div className="relative w-full">
               <PhoneField
                  // ********
                  control={control}
                  mobileRegister={register('mobile', {
                     minLength: {
                        value: 7,
                        message: 'Phone number is too short',
                     },
                     maxLength: {
                        value: 15,
                        message: 'Phone number is too long',
                     },
                  })}
                  mobileError={errors.mobile}
                  defaultCountyCode={'+93'}
               />
               {data?.user?.phoneNumber && (
                  <Badge
                     variant="outline"
                     className="absolute right-1.5 top-7.5 cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
                     onClick={() => toast.info('This feature is coming soon!')}
                  >
                     <RefreshCw /> Verify number
                  </Badge>
               )}
            </div>
         </div>
      </form>
   );
};

export default AccountAccess;
