import React from 'react';
type LinkTone = 'accent' | 'subtle';
export interface LinkProps extends
  React.AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: LinkTone;
  underline?: 'always' | 'hover' | 'none';
  external?: boolean;
}
const toneClasses: Record<LinkTone, string> = {
  accent: 'text-accent hover:text-accent-hover visited:text-accent-elevated',
  subtle:
  'text-text-secondary hover:text-text-primary visited:text-text-secondary'
};
const underlineClasses: Record<NonNullable<LinkProps['underline']>, string> = {
  always: 'underline underline-offset-2',
  hover: 'no-underline hover:underline underline-offset-2',
  none: 'no-underline'
};
function Link({
  tone = 'accent',
  underline = 'hover',
  external = false,
  className = '',
  children,
  target,
  rel,
  ...props
}: LinkProps) {
  const resolvedTarget = external ? target ?? '_blank' : target;
  const resolvedRel = external ? rel ?? 'noopener noreferrer' : rel;
  return (
    <a
      className={`font-body font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm ${toneClasses[tone]} ${underlineClasses[underline]} ${className}`}
      target={resolvedTarget}
      rel={resolvedRel}
      {...props}>
      
      {children}
    </a>);

}
export default Link;