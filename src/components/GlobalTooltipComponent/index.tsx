import React from 'react';
import { Tooltip, OverlayTrigger } from 'react-bootstrap';

interface GlobalTooltipProps {
  children: React.ReactElement;
  text: string;
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
  delay?: number | { show: number; hide: number };
  trigger?: any;
  className?: string;
}

const GlobalTooltip: React.FC<GlobalTooltipProps> = ({
  children,
  text,
  placement = 'top',
  delay = { show: 200, hide: 150 },
  trigger = ['hover', 'focus'],
  className = ''
}) => {
  const renderTooltip = (props: any) => (
    <Tooltip {...props} className={`tooltipBoxQa adjustThePadding ${className}`}>
      {text}
    </Tooltip>
  );

  // Don't render tooltip if text is empty or "Not set"
  if (!text || text === 'Not set' || text.trim() === '') {
    return children;
  }

  return (
    <OverlayTrigger
      placement={placement}
      delay={delay}
      overlay={renderTooltip}
      trigger={trigger}
    >
      {children}
    </OverlayTrigger>
  );
};

export default GlobalTooltip;