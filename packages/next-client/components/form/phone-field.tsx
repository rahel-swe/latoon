import { cn } from '@latoon/ui/lib/utils';
import {
  useController,
  type Control,
  type FieldError as Error,
  type UseFormRegisterReturn,
} from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@latoon/ui/components/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@latoon/ui/components/select';

import type { ContactFormType } from '../settings/account-contact-info';
import { Input } from '@latoon/ui/components/input';

type PhoneFieldProps = {
  control: Control<ContactFormType>;
  mobileRegister?: UseFormRegisterReturn;
  mobileError?: Error;
  defaultCountyCode?: string;
  // isPhoneNumberExist: boolean;
};

const PhoneField = ({
  control,
  mobileRegister,
  mobileError,
  // isPhoneNumberExist,
  defaultCountyCode,
}: PhoneFieldProps) => {
  const { field } = useController({
    control,
    name: 'countryCode',
    defaultValue: '+93',
  });

  const targetCountryCode = field.value || defaultCountyCode;

  return (
    <Field className={cn('mx-auto max-w-90 gap-1 w-full')}>
      <FieldLabel htmlFor="mobile">Phone</FieldLabel>
      <div className="flex items-center gap-2 w-full">
        <Select onValueChange={field.onChange} value={targetCountryCode}>
          <SelectTrigger
            className="w-min py-5.5"
            //  disabled={isPhoneNumberExist}
          >
            <SelectValue placeholder="Code" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="+93">🇦🇫 +93</SelectItem>
            <SelectItem value="+1">🇺🇸 +1</SelectItem>
            <SelectItem value="+44">🇬🇧 +44</SelectItem>
            <SelectItem value="+91">🇮🇳 +91</SelectItem>
            <SelectItem value="+61">🇦🇺 +61</SelectItem>
          </SelectContent>
        </Select>

        <Input
          type="number"
          placeholder="Enter your phone number"
          aria-invalid={!!mobileError}
          {...mobileRegister}
          className="py-5.5 w-full flex-1 hide-number-icon"
          // disabled={isPhoneNumberExist}
        />
      </div>
      {mobileError && <FieldError errors={[mobileError]} />}
    </Field>
  );
};

export default PhoneField;
