import React from 'react';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  padded?: boolean;
}
export interface CardSectionProps extends
  React.HTMLAttributes<HTMLDivElement> {}
function Card({
  elevated = false,
  padded = true,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-background rounded-lg border border-background-elevated ${elevated ? 'shadow-sm' : ''} ${padded ? 'p-6' : ''} ${className}`}
      {...props}>
      
      {children}
    </div>);

}
function CardHeader({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div
      className={`pb-4 mb-4 border-b border-background-elevated ${className}`}
      {...props}>
      
      {children}
    </div>);

}
function CardBody({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div className={`font-body text-text-primary ${className}`} {...props}>
      {children}
    </div>);

}
function CardFooter({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div
      className={`pt-4 mt-4 border-t border-background-elevated flex items-center justify-end gap-2 ${className}`}
      {...props}>
      
      {children}
    </div>);

}
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
export { CardHeader, CardBody, CardFooter };
export default Card;