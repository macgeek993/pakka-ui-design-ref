import React, { useId } from 'react';
import { ChevronDownIcon } from 'lucide-react';
export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}
export interface SelectProps extends
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  invalid?: boolean;
  placeholder?: string;
  options: SelectOption[];
}
function Select({
  label,
  helperText,
  errorText,
  invalid,
  placeholder,
  options,
  id,
  className = '',
  disabled,
  value,
  defaultValue,
  ...props
}: SelectProps) {
  const reactId = useId();
  const selectId = id ?? reactId;
  const isInvalid = invalid || Boolean(errorText);
  const describedById = errorText ?
  `${selectId}-error` :
  helperText ?
  `${selectId}-helper` :
  undefined;
  const showPlaceholder = placeholder !== undefined;
  const resolvedDefault =
  value === undefined && defaultValue === undefined && showPlaceholder ?
  '' :
  defaultValue;
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label &&
      <label
        htmlFor={selectId}
        className="font-body text-sm font-medium text-text-primary">
        
          {label}
        </label>
      }
      <div className="relative">
        <select
          id={selectId}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedById}
          value={value}
          defaultValue={resolvedDefault}
          className={`h-10 pl-3 pr-9 w-full appearance-none font-body text-sm text-text-primary bg-background rounded-md border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-background disabled:bg-background-muted disabled:text-text-subtle disabled:cursor-not-allowed ${isInvalid ? 'border-status-missed focus:ring-status-missed' : 'border-background-elevated focus:border-accent focus:ring-accent'} ${className}`}
          {...props}>
          
          {showPlaceholder &&
          <option value="" disabled>
              {placeholder}
            </option>
          }
          {options.map((opt) =>
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          )}
        </select>
        <ChevronDownIcon
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 ${disabled ? 'text-text-subtle' : 'text-text-secondary'}`} />
        
      </div>
      {errorText ?
      <p
        id={`${selectId}-error`}
        className="font-body text-xs text-status-missed">
        
          {errorText}
        </p> :
      helperText ?
      <p
        id={`${selectId}-helper`}
        className="font-body text-xs text-text-secondary">
        
          {helperText}
        </p> :
      null}
    </div>);

}
export default Select;