'use client';

import {
   FieldError,
   FieldLabel,
   Field as ShadcnField,
} from '@latoon/ui/components/field';
import { Input } from '@latoon/ui/components/input';
import { cn } from '@latoon/ui/lib/utils';
import { LucideIcon } from 'lucide-react';
import { HTMLInputTypeAttribute } from 'react';
import type {
   FieldError as Error,
   UseFormRegisterReturn,
} from 'react-hook-form';
import InputWithIcon from './input-with-icon';
import ShowPasswordButton from './show-password-button';

type FieldProps = {
   fieldName: string;
   fieldLabel?: string;
   fieldError?: Error;
   placeholder: string;
   type: HTMLInputTypeAttribute;
   register: UseFormRegisterReturn;
   showPasswordIcon?: boolean;
   translatedErrorMessage?: string;
   inputClassName?: string;
   className?: string;
   disabled?: boolean;
   iconClassName?: string;
   icon?: LucideIcon;
};

const AppInputField = ({
   fieldName,
   fieldLabel,
   fieldError,
   placeholder,
   type,
   translatedErrorMessage,
   register,
   className,
   inputClassName,
   iconClassName,
   showPasswordIcon,
   disabled,
   icon,
}: FieldProps) => {
   return (
      <ShadcnField className={cn('mx-auto gap-1', className)}>
         {fieldLabel && (
            <FieldLabel htmlFor={fieldName}>{fieldLabel}</FieldLabel>
         )}
         <div className="relative">
            {icon ? (
               <InputWithIcon
                  icon={icon}
                  iconClassName={iconClassName}
                  type={type}
                  id={fieldName}
                  placeholder={placeholder}
                  aria-invalid={!!fieldError}
                  {...register}
                  disabled={disabled}
                  inputClassName={cn(inputClassName)}
               />
            ) : (
               <Input
                  type={type}
                  id={fieldName}
                  placeholder={placeholder}
                  aria-invalid={!!fieldError}
                  {...register}
                  disabled={disabled}
                  className={cn(inputClassName)}
               />
            )}
            {showPasswordIcon && <ShowPasswordButton />}
         </div>
         {fieldError && (
            <FieldError
               errors={[
                  {
                     ...fieldError,
                     message: translatedErrorMessage ?? fieldError.message,
                  },
               ]}
            />
         )}
      </ShadcnField>
   );
};

export default AppInputField;
