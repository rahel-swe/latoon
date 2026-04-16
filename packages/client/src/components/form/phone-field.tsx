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

import { Input } from '@latoon/ui/components/input';
import { countryCodes } from '@/src/constants/country-codes';
import { AccountFormType } from '../settings/account-access';

type PhoneFieldProps = {
   control: Control<AccountFormType>;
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
      <Field className={cn('gap-1 w-full')}>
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
                  {countryCodes.map((c) => (
                     <SelectItem
                        key={c.name}
                        value={c.code}
                        className="flex gap-2"
                     >
                        {c.label + ' ' + c.code}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>

            <Input
               type="tel"
               inputMode="tel"
               placeholder="Enter your phone number"
               aria-invalid={!!mobileError}
               {...mobileRegister}
               className="py-5.5 w-full flex-1 no-spin placeholder:text-[0.8rem]"
               // disabled={isPhoneNumberExist}
            />
         </div>
         {mobileError && <FieldError errors={[mobileError]} />}
      </Field>
   );
};

export default PhoneField;
