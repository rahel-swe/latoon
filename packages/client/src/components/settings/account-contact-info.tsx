import { authClient } from '@/lib/auth-client';
import { RefreshCw } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import InputField from '../form/input-field';
import PhoneField from '../form/phone-field';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { splitPhoneNumber } from '@/helpers/splite-phone-number';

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

  // Reset when user data arrives
  useEffect(() => {
    if (data?.user) {
      const { countryCode, mobile } = splitPhoneNumber(data?.user?.phoneNumber);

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
      const fullNumber = `${values.countryCode}${values.mobile}`;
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
      const { countryCode, mobile } = splitPhoneNumber(data?.user?.phoneNumber);

      reset({
        name: data.user.name ?? '',
        email: data.user.email ?? '',
        mobile: mobile ?? '',
        location: data.user.location ?? '',
        countryCode: countryCode ?? '',
      });
    }
    toast.info('Changes discarded');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg bg-card px-4 py-0 sm:p-6 md:pt-0 space-y-3"
    >
      <div>
        <h3 className="text-lg font-semibold">Contact information</h3>
        <p className="text-sm text-muted-foreground mt-1.5">
          Update your personal details.
        </p>
      </div>

      <div className="grid grid-cols-1 place-items-center sm:grid-cols-2 gap-4">
        <InputField
          placeholder="Enter your full name"
          type="text"
          fieldName="name"
          fieldLabel="Name"
          register={register('name')}
        />

        <InputField
          type="text"
          fieldName="location"
          fieldLabel="Location"
          placeholder="Enter your location"
          register={register('location')}
        />

        <div className="relative max-w-90 w-full">
          <InputField
            type="email"
            fieldName="email"
            placeholder="Enter your email address"
            className="py-5.5"
            disabled
            register={register('email')}
            fieldLabel={'Email'}
          />

          <Badge
            variant="outline"
            className="absolute right-1.5 top-13 cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
            onClick={() => toast.info('This feature is coming soon!')}
          >
            <RefreshCw />
            Change email
          </Badge>
        </div>

        <div className="relative max-w-90 w-full">
          <PhoneField
            control={control}
            mobileRegister={register('mobile')}
            mobileError={errors.mobile}
            defaultCountyCode={
              splitPhoneNumber(data?.user.phoneNumber).countryCode
            }
          />
          <Badge
            variant="outline"
            className="absolute right-1.5 top-[1.95rem] cursor-pointer ml-auto bg-secondary py-2 rounded-sm"
            onClick={() => toast.info('This feature is coming soon!')}
          >
            <RefreshCw />
            <span className="text-[0.57rem]">Change phone number</span>
          </Badge>
        </div>
      </div>

      {isDirty && (
        <div className="flex justify-end gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            size={'sm'}
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size={'sm'}
            variant={'secondary'}
            disabled={isSubmitting}
            className="px-4"
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      )}
    </form>
  );
};

export default AccountContactInfo;
