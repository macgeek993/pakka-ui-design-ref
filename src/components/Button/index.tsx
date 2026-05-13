import React from 'react';
type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';
export interface ButtonProps extends
  React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}
const variantClasses: Record<ButtonVariant, string> = {
  primary:
  'bg-accent text-white hover:bg-accent-hover focus-visible:ring-accent disabled:bg-background-elevated disabled:text-text-subtle',
  secondary:
  'bg-background-muted text-text-primary hover:bg-background-elevated focus-visible:ring-accent disabled:bg-background-muted disabled:text-text-subtle',
  ghost:
  'bg-transparent text-accent hover:bg-background-muted focus-visible:ring-accent disabled:text-text-subtle'
};
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm rounded-sm',
  md: 'h-10 px-4 text-sm rounded-md',
  lg: 'h-12 px-6 text-base rounded-md'
};
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-body font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}>
      
      {children}
    </button>);

}
export default Button;