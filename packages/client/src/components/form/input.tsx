/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input as ShadcnInput } from '@/components/ui/input';
import { type HTMLInputTypeAttribute, type InputHTMLAttributes } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

export type InputProps = {
  type: HTMLInputTypeAttribute;
  placeholder: string;
  classNames?: string;
  registerProp: UseFormRegisterReturn;
} & InputHTMLAttributes<HTMLInputElement>;

const Input = ({
  type,
  placeholder,
  classNames,
  registerProp,
  ...props
}: InputProps) => {
  return (
    <ShadcnInput
      type={type}
      placeholder={placeholder}
      className={`rounded-full py-5.5 ${classNames}`}
      {...registerProp}
      {...props}
    />
  );
};

export default Input;
