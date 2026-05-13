import React, { Component } from 'react';
type TextVariant =
'display' |
'h1' |
'h2' |
'h3' |
'body' |
'bodyLg' |
'bodySm' |
'caption';
type TextTone = 'primary' | 'secondary' | 'subtle' | 'accent';
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  tone?: TextTone;
  as?: keyof JSX.IntrinsicElements;
}
const variantClasses: Record<TextVariant, string> = {
  display: 'font-heading text-5xl leading-tight tracking-tight',
  h1: 'font-heading text-4xl leading-tight tracking-tight',
  h2: 'font-heading text-3xl leading-snug',
  h3: 'font-heading text-2xl leading-snug',
  bodyLg: 'font-body text-lg leading-relaxed',
  body: 'font-body text-base leading-relaxed',
  bodySm: 'font-body text-sm leading-normal',
  caption: 'font-body text-xs leading-normal tracking-wide'
};
const toneClasses: Record<TextTone, string> = {
  primary: 'text-text-primary',
  secondary: 'text-text-secondary',
  subtle: 'text-text-subtle',
  accent: 'text-accent'
};
const defaultElement: Record<TextVariant, keyof JSX.IntrinsicElements> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  bodyLg: 'p',
  body: 'p',
  bodySm: 'p',
  caption: 'span'
};
function Text({
  variant = 'body',
  tone = 'primary',
  as,
  className = '',
  children,
  ...props
}: TextProps) {
  const Component = (as ?? defaultElement[variant]) as React.ElementType;
  return (
    <Component
      className={`${variantClasses[variant]} ${toneClasses[tone]} ${className}`}
      {...props}>
      
      {children}
    </Component>);

}
export default Text;