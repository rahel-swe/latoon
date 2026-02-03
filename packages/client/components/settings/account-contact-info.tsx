'use client';

import { splitPhoneNumber } from '@/helpers/splite-phone-number';
import { authClient } from '@/lib/auth-client';
import { RefreshCw } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from '@latoon/ui/components/sonner';
import InputField from '../form/input-field';
import PhoneField from '../form/phone-field';
import { Badge } from '@latoon/ui/components/badge';
import AccountSaveBar from './account-save-bar';

export type ContactFormType = {
  name: string;
  email: string;
  mobile: string;
  location: string;
  countryCode: string;
};

const AccountContactInfo = () => {
  const { data, isPending } = authClient.useSession();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { isDirty, errors, isSubmitting },
  } = useForm<ContactFormType>({
    defaultValues: {
      name: data?.user?.name ?? '',
      email: data?.user?.email ?? '',
      mobile: data?.user?.phoneNumber ?? '',
      location: data?.user?.location ?? '',
      countryCode: '+93',
    },
  });

  useEffect(() => {
    if (data?.user) {
      const { countryCode, mobile } = splitPhoneNumber(
        data?.user?.phoneNumber ?? '',
      );

      reset({
        name: data.user.name ?? '',
        email: data.user.email ?? '',
        mobile: mobile ?? '',
        location: data.user.location ?? '',
        countryCode: countryCode || '+93',
      });
    }
  }, [data?.user, reset]);

  if (isPending) return <p>Contact info loading....</p>;

  const onSubmit = async (values: ContactFormType) => {
    try {
      const fullNumber =
        !values.countryCode || !values.mobile
          ? ''
          : `${values.countryCode}${values.mobile}`;

      await authClient.updateUser({
        name: values.name,
        phoneNumber: fullNumber,
        location: values.location,
      });
      toast.success('Contact info updated successfully!');

      reset({
        name: values.name,
        mobile: values.mobile,
        location: values.location,
        countryCode: values.countryCode,
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message ?? 'Failed to update contact info.');
    }
  };

  const handleCancel = () => {
    if (data?.user) {
      const { countryCode, mobile } = splitPhoneNumber(
        data?.user?.phoneNumber ?? '',
      );

      reset({
        name: data.user.name ?? '',
        email: data.user.email ?? '',
        mobile: mobile ?? '',
        location: data.user.location ?? '',
        countryCode: countryCode ?? '+93',
      });
    }
    toast.info('Changes discarded');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg bg-card  py-0 sm:p-6 sm:pt-0"
    >
      <div className="ml-4 mb-6 sm:ml-0 ">
        <h3 className="font-semibold">Contact information</h3>
        <p className="text-sm text-muted-foreground">
          Update your personal details.
        </p>
      </div>

      <div className="grid grid-cols-1 place-items-center sm:grid-cols-2 gap-4">
        <InputField
          placeholder="Enter your full name"
          type="text"
          fieldName="name"
          fieldLabel="Name"
          fieldError={errors.name}
          register={register('name', {
            minLength: {
              value: 3,
              message: 'Name must be at least 3 characters',
            },
            maxLength: 30,
            required: {
              value: true,
              message: "Name shouldn't be empty",
            },
          })}
        />

        <InputField
          type="text"
          fieldName="location"
          fieldLabel="Location"
          fieldError={errors.location}
          placeholder="Enter your location"
          register={register('location', {
            minLength: {
              value: 2,
              message: 'Location must be at least 2 characters',
            },
            maxLength: 30,
          })}
        />

        <div className="sm:col-span-2 w-full md:flex md:items-center md:gap-4">
          <div className="relative w-full">
            <InputField
              type="email"
              fieldName="email"
              placeholder="Enter your email address"
              className="mb-5 md:mb-0"
              disabled
              register={register('email')}
              fieldLabel={'Email'}
            />

            <Badge
              variant="outline"
              className="absolute right-1.5 top-[1.85rem] cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
              onClick={() => toast.info('This feature is coming soon!')}
            >
              <RefreshCw />
              Change email
            </Badge>
          </div>

          <div className="relative w-full">
            <PhoneField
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
              // isPhoneNumberExist={!!data?.user.phoneNumber}
              defaultCountyCode={
                splitPhoneNumber(data?.user.phoneNumber ?? '').countryCode
              }
            />

            {data?.user.phoneNumber && (
              <Badge
                variant="outline"
                className="absolute right-1.5 top-7.5 cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
                onClick={() => toast.info('This feature is coming soon!')}
              >
                <RefreshCw />
                Verify number
              </Badge>
            )}
          </div>
        </div>
      </div>

      <AccountSaveBar
        isDirty={isDirty}
        isSubmitting={isSubmitting}
        handleCancel={handleCancel}
      />
    </form>
  );
};

export default AccountContactInfo;
