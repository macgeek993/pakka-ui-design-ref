import React, { useEffect } from 'react';
import { XIcon } from 'lucide-react';
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  closeOnBackdrop?: boolean;
}
const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-2xl'
};
function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}>
      
      <div
        className="absolute inset-0 bg-text-primary/40"
        onClick={() => closeOnBackdrop && onClose()}
        aria-hidden="true" />
      
      <div
        className={`relative w-full ${sizeClasses[size]} bg-background rounded-lg shadow-xl border border-background-elevated`}>
        
        <div className="flex items-start justify-between p-5 pb-3">
          <div className="min-w-0">
            {title &&
            <h2 className="font-heading text-xl text-text-primary leading-snug">
                {title}
              </h2>
            }
            {description &&
            <p className="mt-1 font-body text-sm text-text-secondary">
                {description}
              </p>
            }
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="ml-3 inline-flex h-8 w-8 items-center justify-center rounded-sm text-text-secondary hover:bg-background-muted hover:text-text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            
            <XIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-5 font-body text-text-primary">{children}</div>

        {footer &&
        <div className="px-5 pb-5 pt-3 border-t border-background-elevated flex items-center justify-end gap-2">
            {footer}
          </div>
        }
      </div>
    </div>);

}
export default Modal;