import React from 'react';
import { Input } from "@/components/ui/input";

type FormInputProps = {
  id: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  label: string;
  isFocused: boolean;
};

export function FormInput({
  id,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  className = '',
  onFocus,
  onBlur,
  label,
  isFocused
}: FormInputProps) {
  return (
    <div className="relative">
      <Input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`border-primary/20 focus:border-primary h-12 sm:h-14 pt-3 sm:pt-4 text-base bg-transparent ${
          isFocused || value ? "pt-3 sm:pt-4" : ""
        } ${className}`}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      <label
        htmlFor={id}
        className={`absolute left-3 transition-all duration-200 text-sm pointer-events-none ${
          isFocused || value
            ? "top-1 sm:top-2 text-xs text-primary"
            : "top-3 sm:top-4 text-muted-foreground"
        }`}
      >
        {label}
      </label>
    </div>
  );
} 