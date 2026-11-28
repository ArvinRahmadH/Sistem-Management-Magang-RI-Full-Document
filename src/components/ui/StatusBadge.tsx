import React from 'react';
import { RegistrationStatus, RequestStatus } from '../../types';
import { getAnyStatusLabel } from '../../utils/formatters';
import './ui.css';

interface StatusBadgeProps {
  status: RegistrationStatus | RequestStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const label = getAnyStatusLabel(status);
  return <span className={`ui-badge ui-badge-${status}`}>{label}</span>;
};
