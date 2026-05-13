import React, { useState } from 'react';
type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
}
const sizeClasses: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl'
};
function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join('') || '?';
}
function Avatar({ src, alt, name, size = 'md', className = '' }: AvatarProps) {
  const [errored, setErrored] = useState(false);
  const showImage = src && !errored;
  const initials = getInitials(name);
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-background-elevated text-text-primary font-body font-medium overflow-hidden select-none ${sizeClasses[size]} ${className}`}
      aria-label={alt ?? name ?? 'User avatar'}
      role="img">
      
      {showImage ?
      <img
        src={src}
        alt={alt ?? name ?? ''}
        onError={() => setErrored(true)}
        className="h-full w-full object-cover" /> :


      <span aria-hidden="true">{initials}</span>
      }
    </span>);

}
export default Avatar;