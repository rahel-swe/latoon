import type {
  FieldError as Error,
  UseFormRegisterReturn,
} from 'react-hook-form';
import { FieldError, FieldLabel, Field as ShadcnField } from '../ui/field';
import Input from './input';
import ShowPasswordButton from './show-password-button';
import { cn } from '@/lib/utils';

type FieldProps = {
  fieldName: string;
  fieldLabel: string;
  fiedError?: Error;
  placeholder: string;
  type: 'text' | 'email' | 'password' | 'number';
  register?: UseFormRegisterReturn;
  showPasswordIcon?: boolean;
  inputClassName?: string;
};

const InputField = ({
  fieldName,
  fieldLabel,
  fiedError,
  placeholder,
  type,
  register,
  inputClassName,
  showPasswordIcon,
}: FieldProps) => {
  return (
    <ShadcnField className="mx-auto max-w-90 gap-1">
      <FieldLabel htmlFor={fieldName}>{fieldLabel}</FieldLabel>
      <div className="relative">
        <Input
          type={type}
          placeholder={placeholder}
          aria-invalid={fiedError && true}
          {...register}
          className={cn('py-5.5  w-full', inputClassName)}
        />
        {showPasswordIcon && <ShowPasswordButton />}
      </div>
      {fiedError && <FieldError errors={[fiedError]} />}
    </ShadcnField>
  );
};

export default InputField;
