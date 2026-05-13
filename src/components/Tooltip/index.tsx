import React, { useState, useId, cloneElement } from 'react';
type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipProps {
  content: React.ReactNode;
  placement?: TooltipPlacement;
  children: React.ReactElement;
  className?: string;
}
const placementClasses: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2'
};
function Tooltip({
  content,
  placement = 'top',
  children,
  className = ''
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();
  const show = () => setVisible(true);
  const hide = () => setVisible(false);
  const trigger = cloneElement(children, {
    'aria-describedby': visible ? tooltipId : undefined,
    onMouseEnter: (e: React.MouseEvent) => {
      show();
      children.props.onMouseEnter?.(e);
    },
    onMouseLeave: (e: React.MouseEvent) => {
      hide();
      children.props.onMouseLeave?.(e);
    },
    onFocus: (e: React.FocusEvent) => {
      show();
      children.props.onFocus?.(e);
    },
    onBlur: (e: React.FocusEvent) => {
      hide();
      children.props.onBlur?.(e);
    }
  });
  return (
    <span className={`relative inline-flex ${className}`}>
      {trigger}
      <span
        role="tooltip"
        id={tooltipId}
        className={`pointer-events-none absolute z-40 px-2 py-1 rounded-sm bg-text-primary text-background font-body text-xs whitespace-nowrap shadow-md transition-opacity duration-150 ${placementClasses[placement]} ${visible ? 'opacity-100' : 'opacity-0'}`}>
        
        {content}
      </span>
    </span>);

}
export default Tooltip;