import type { FieldError as Error } from 'react-hook-form';
import { FieldError, FieldLabel, Field as ShadcnField } from '../ui/field';
import Input, { type InputProps } from './input';
import { Button } from '../ui/button';
import { Eye } from 'lucide-react';

type FieldProps = {
  fieldName: string;
  fieldLabel: string;
  fiedError?: Error;
  onShowPassword?: () => void;
  showPasswordIcon?: boolean;
} & InputProps;

const InputField = ({
  fieldName,
  fieldLabel,
  fiedError,
  placeholder,
  type,
  onShowPassword,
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
        {showPasswordIcon && (
          <Button
            className="absolute top-1.5 right-2 hover:bg-transparent cursor-pointer"
            variant="ghost"
            size="icon"
            type="button"
            onClick={onShowPassword}
          >
            <Eye className="size-5" />
          </Button>
        )}
      </div>
      {fiedError && <FieldError errors={[fiedError]} />}
    </ShadcnField>
  );
};

export default InputField;
