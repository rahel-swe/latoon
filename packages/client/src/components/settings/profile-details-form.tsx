'use client';

import { useForm } from 'react-hook-form';
import AppInputField from '../form/app-input-field';
import { authClient } from '@/src/lib/auth-client';
import { MapPin, UserRound, AtSign } from 'lucide-react';
import { useEffect } from 'react';
import { Button } from '@latoon/ui/components/button';

export type ProfileFormType = {
   name: string;
   username: string;
   location: string;
};

const ProfileDetails = () => {
   const { data, isPending, refetch, isRefetching } = authClient.useSession();
   const {
      register,
      reset,
      handleSubmit,
      formState: { isDirty, errors, isSubmitting },
   } = useForm<ProfileFormType>({
      defaultValues: {
         name: data?.user?.name ?? '',
         username: data?.user.username ?? '',
         location: data?.user?.location ?? '',
      },
   });

   useEffect(() => {
      if (data?.user) {
         reset({
            name: data.user.name ?? '',
            username: data.user.username ?? '',
            location: data.user.location ?? '',
         });
      }
   }, [data?.user, isRefetching, reset]);

   const onSave = async (values: ProfileFormType) => {
      await authClient.updateUser({
         name: values.name,
         username: values.username,
         location: values.location,
      });
      await refetch();
   };

   if (isPending) return <p>Pending...</p>;

   return (
      <form
         onSubmit={handleSubmit(onSave)}
         id="profile-form"
         className="px-5 sm:px-6 flex flex-col gap-6"
      >
         <AppInputField
            placeholder="Enter your full name"
            type="text"
            icon={UserRound}
            fieldName="name"
            fieldLabel="Name"
            fieldError={errors.name}
            register={register('name', {
               minLength: {
                  value: 3,
                  message: 'Name must be at least 3 characters',
               },
               maxLength: {
                  value: 30,
                  message: 'Name must be under 30 characters',
               },
               required: { value: true, message: "Name shouldn't be empty" },
            })}
         />

         <AppInputField
            placeholder="Enter your username"
            type="text"
            icon={AtSign}
            fieldName="username"
            fieldLabel="Username"
            fieldError={errors.username}
            register={register('username', {
               minLength: {
                  value: 4,
                  message: 'Username must be at least 4 characters',
               },
               maxLength: {
                  value: 16,
                  message: 'Username must be under 16 characters',
               },
            })}
         />

         <AppInputField
            type="text"
            icon={MapPin}
            fieldName="location"
            fieldLabel="Location"
            fieldError={errors.location}
            placeholder="Enter your location"
            register={register('location', {
               minLength: {
                  value: 2,
                  message: 'Location must be at least 2 characters',
               },
               maxLength: {
                  value: 30,
                  message: 'Location must be under 30 characters',
               },
            })}
         />
         {isDirty && (
            <Button
               type="submit"
               form="profile-form"
               className="cursor-pointer absolute top-3 right-4"
               disabled={isSubmitting}
            >
               Save
            </Button>
         )}
      </form>
   );
};

export default ProfileDetails;
