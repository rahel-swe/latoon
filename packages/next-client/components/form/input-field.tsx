'use client';

import { cn } from '@/lib/utils';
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

type FieldProps = {
  fieldName: string;
  fieldLabel: string;
  fieldError?: Error;
  placeholder: string;
  type: React.HTMLInputTypeAttribute;
  register: UseFormRegisterReturn;
  showPasswordIcon?: boolean;
  inputClassName?: string;
  className?: string;
  disabled?: boolean;
};

const InputField = ({
  fieldName,
  fieldLabel,
  fieldError,
  placeholder,
  type,
  register,
  className,
  inputClassName,
  showPasswordIcon,
  disabled,
}: FieldProps) => {
  return (
    <ShadcnField className={cn('mx-auto max-w-90 gap-1', className)}>
      <FieldLabel htmlFor={fieldName}>{fieldLabel}</FieldLabel>
      <div className="relative">
        <Input
          type={type}
          id={fieldName}
          placeholder={placeholder}
          aria-invalid={!!fieldError}
          {...register}
          disabled={disabled}
          className={cn('py-5.5 w-full', inputClassName)}
        />
        {showPasswordIcon && <ShowPasswordButton />}
      </div>
      {fieldError && <FieldError errors={[fieldError]} />}
    </ShadcnField>
  );
};

export default InputField;
