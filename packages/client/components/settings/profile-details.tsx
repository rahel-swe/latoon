'use client';

import { useForm } from 'react-hook-form';
import InputField from '../form/input-field';
import { toast } from '@latoon/ui/components/sonner';
import SaveBar from './account-save-bar';
import { authClient } from '@/lib/auth-client';
import { Mail, User, LocateIcon, MapPinned } from 'lucide-react';

export type ProfileFormype = {
  name: string;
  location: string;
};

const ProfileDetails = () => {
  const { data, isPending } = authClient.useSession();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty, errors, isSubmitting },
  } = useForm<ProfileFormype>({
    defaultValues: {
      name: data?.user?.name ?? '',
      location: data?.user?.location ?? '',
    },
  });

  const handleCancel = () => {
    // ********
    reset({});
    toast.info('Profile changes discarded');
  };

  const onSave = () => {};

  return (
    <form onSubmit={handleSubmit(onSave)} className="px-5 sm:px-6">
      <InputField
        placeholder="Enter your full name"
        type="text"
        icon={User}
        fieldName="name"
        fieldLabel="Name"
        fieldError={errors.name}
        register={register('name', {
          minLength: {
            value: 3,
            message: 'Name must be at least 3 characters',
          },
          maxLength: 30,
          required: { value: true, message: "Name shouldn't be empty" },
        })}
      />

      <InputField
        type="text"
        icon={MapPinned}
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
    </form>
  );
};

export default ProfileDetails;
