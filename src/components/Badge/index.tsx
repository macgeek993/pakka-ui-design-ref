import React from 'react';
type BadgeVariant = 'neutral' | 'accent' | 'met' | 'partial' | 'missed';
type BadgeSize = 'sm' | 'md';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}
const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-background-muted text-text-secondary',
  accent: 'bg-accent text-white',
  met: 'bg-status-met text-white',
  partial: 'bg-status-partial text-text-primary',
  missed: 'bg-status-missed text-white'
};
const sizeClasses: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-0.5'
};
function Badge({
  variant = 'neutral',
  size = 'md',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center font-body font-medium rounded-sm uppercase tracking-wide ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}>
      
      {children}
    </span>);

}
export default Badge;