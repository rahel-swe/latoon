/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input as ShadcnInput } from '@/components/ui/input';
import { type HTMLInputTypeAttribute } from 'react';

export type InputProps = {
  type: HTMLInputTypeAttribute;
  placeholder: string;
  classNames?: string;
};

const Input = ({ type, placeholder, classNames, ...props }: InputProps) => {
  return (
    <ShadcnInput
      type={type}
      placeholder={placeholder}
      className={`rounded-full py-5.5 ${classNames}`}
      {...props}
    />
  );
};

export default Input;
