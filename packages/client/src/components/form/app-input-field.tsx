'use client';

import { cn } from '@latoon/ui/lib/utils';
import type {
   FieldError as Error,
   UseFormRegisterReturn,
} from 'react-hook-form';
import ShowPasswordButton from './show-password-button';
import {
   FieldError,
   FieldLabel,
   Field as ShadcnField,
} from '@latoon/ui/components/field';
import { Input } from '@latoon/ui/components/input';
import InputWithIcon from './input-with-icon';
import { useTranslations } from 'next-intl';
import type { AuthErrorKeys } from '@contracts/shared/types/auth-type';
import { LucideIcon } from 'lucide-react';
import { HTMLInputTypeAttribute } from 'react';

type FieldProps = {
   fieldName: string;
   fieldLabel?: string;
   fieldError?: Error;
   placeholder: string;
   type: HTMLInputTypeAttribute;
   register: UseFormRegisterReturn;
   showPasswordIcon?: boolean;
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
   register,
   className,
   inputClassName,
   iconClassName,
   showPasswordIcon,
   disabled,
   icon,
}: FieldProps) => {
   const tAuth = useTranslations('Auth');
   const translatedError = fieldError?.message
      ? tAuth(fieldError.message as AuthErrorKeys)
      : '';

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
               errors={[{ ...fieldError, message: translatedError }]}
            />
         )}
      </ShadcnField>
   );
};

export default AppInputField;
