import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'open' | 'in-progress' | 'resolved';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    open: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      icon: AlertCircle,
      label: 'Open'
    },
    'in-progress': {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      icon: Clock,
      label: 'In Progress'
    },
    resolved: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      icon: CheckCircle,
      label: 'Resolved'
    }
  };

  const { bg, text, icon: Icon, label } = config[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </span>
  );
};

export default StatusBadge;