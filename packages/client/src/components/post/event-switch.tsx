import { PostFormType } from '@contracts/shared/types/post-type';
import { Label } from '@latoon/ui/components/label';
import { Switch } from '@latoon/ui/components/switch';
import { useTranslations } from 'next-intl';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const EventSwitch = ({ disabled }: { disabled: boolean }) => {
   const { control } = useFormContext<PostFormType>();
   const tPostForm = useTranslations('Create.PostForm');

   return (
      <Controller
         control={control}
         name="event"
         render={({ field: { onChange, value } }) => (
            <div className="flex items-center space-x-2">
               <Switch
                  id="save-event"
                  checked={value}
                  disabled={disabled}
                  onCheckedChange={onChange}
               />
               <Label htmlFor="save-event">
                  {tPostForm('eventSwitchLabel')}
               </Label>
            </div>
         )}
      />
   );
};

export default EventSwitch;
