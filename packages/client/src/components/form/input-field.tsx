import type { FieldError as Error } from 'react-hook-form';
import { FieldError, FieldLabel, Field as ShadcnField } from '../ui/field';
import Input, { type InputProps } from './input';
import ShowPasswordButton from './show-password-button';

type FieldProps = {
  fieldName: string;
  fieldLabel: string;
  fiedError?: Error;

  showPasswordIcon?: boolean;
} & InputProps;

const InputField = ({
  fieldName,
  fieldLabel,
  fiedError,
  placeholder,
  type,

  showPasswordIcon,
  ...props
}: FieldProps) => {
  return (
    <ShadcnField>
      <FieldLabel htmlFor={fieldName}>{fieldLabel}</FieldLabel>
      <div className="relative">
        <Input
          type={type}
          placeholder={placeholder}
          aria-invalid={fiedError && true}
          {...props}
        />
        {showPasswordIcon && <ShowPasswordButton />}
      </div>
      {fiedError && <FieldError errors={[fiedError]} />}
    </ShadcnField>
  );
};

export default InputField;
