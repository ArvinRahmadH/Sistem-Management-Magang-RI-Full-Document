import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import './ui.css';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  className = '',
}) => {
  const IconComponent =
    variant === 'success'
      ? CheckCircle2
      : variant === 'warning'
      ? AlertTriangle
      : variant === 'error'
      ? AlertCircle
      : Info;

  return (
    <div className={`ui-alert ui-alert-${variant} ${className}`.trim()} role="status">
      <span className="ui-alert-icon">
        <IconComponent size={18} />
      </span>
      <div className="ui-alert-content">
        {title && <div className="ui-alert-title">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
};
