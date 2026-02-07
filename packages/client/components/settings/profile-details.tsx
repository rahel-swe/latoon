'use client';

import { useForm } from 'react-hook-form';
import InputField from '../form/input-field';
import { toast } from '@latoon/ui/components/sonner';
import SettingsSectionHeader from './account-save-bar';
import { authClient } from '@/lib/auth-client';
import { User, MapPin, UserRound } from 'lucide-react';

export type ProfileFormype = {
  name: string;
  username: string;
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
      username: '',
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
    <form
      onSubmit={handleSubmit(onSave)}
      className="px-5 sm:px-6 flex flex-col gap-6"
    >
      <InputField
        placeholder="enter your full name"
        type="text"
        icon={User}
        fieldName="name"
        fieldLabel="Name"
        fieldError={errors.name}
        register={register('name', {
          minLength: {
            value: 3,
            message: 'Name must be at least 2 characters',
          },
          maxLength: 30,
          required: { value: true, message: "Name shouldn't be empty" },
        })}
      />

      <InputField
        placeholder="enter your user name"
        type="text"
        icon={UserRound}
        fieldName="username"
        fieldLabel="User Name"
        fieldError={errors.name}
        register={register('username', {
          minLength: {
            value: 3,
            message: 'username must be at least 4 characters',
          },
          maxLength: 30,
          required: { value: true, message: "username shouldn't be empty" },
        })}
      />

      <InputField
        type="text"
        icon={MapPin}
        fieldName="location"
        fieldLabel="Location"
        fieldError={errors.location}
        placeholder="enter your location"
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
