import React from 'react';
import './ui.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'default' | 'compact';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'default',
}) => {
  return (
    <div
      className={`ui-card ${padding === 'compact' ? 'ui-card-compact' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
