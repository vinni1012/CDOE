import React from 'react';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const config = {
    low: {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      icon: ArrowDown,
      label: 'Low'
    },
    medium: {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
      icon: ArrowRight,
      label: 'Medium'
    },
    high: {
      bg: 'bg-orange-100',
      text: 'text-orange-800',
      icon: ArrowUp,
      label: 'High'
    }
  };

  const { bg, text, icon: Icon, label } = config[priority];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </span>
  );
};

export default PriorityBadge;