import React, { useId } from 'react';
export interface InputProps extends
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  invalid?: boolean;
}
function Input({
  label,
  helperText,
  errorText,
  invalid,
  id,
  className = '',
  disabled,
  ...props
}: InputProps) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const isInvalid = invalid || Boolean(errorText);
  const describedById = errorText ?
  `${inputId}-error` :
  helperText ?
  `${inputId}-helper` :
  undefined;
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label &&
      <label
        htmlFor={inputId}
        className="font-body text-sm font-medium text-text-primary">
        
          {label}
        </label>
      }
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedById}
        className={`h-10 px-3 w-full font-body text-sm text-text-primary placeholder:text-text-subtle bg-background rounded-md border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-background disabled:bg-background-muted disabled:text-text-subtle disabled:cursor-not-allowed ${isInvalid ? 'border-status-missed focus:ring-status-missed' : 'border-background-elevated focus:border-accent focus:ring-accent'} ${className}`}
        {...props} />
      
      {errorText ?
      <p
        id={`${inputId}-error`}
        className="font-body text-xs text-status-missed">
        
          {errorText}
        </p> :
      helperText ?
      <p
        id={`${inputId}-helper`}
        className="font-body text-xs text-text-secondary">
        
          {helperText}
        </p> :
      null}
    </div>);

}
export default Input;