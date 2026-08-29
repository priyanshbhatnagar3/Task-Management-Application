import React from 'react';
import { TaskPriority } from '../../types/index.js';
import { PRIORITY_CONFIG } from '../../utils/constants.js';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';

interface TaskPriorityBadgeProps {
  priority: TaskPriority;
  size?: 'sm' | 'md';
}

export const TaskPriorityBadge: React.FC<TaskPriorityBadgeProps> = ({ priority, size = 'sm' }) => {
  const config = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.MEDIUM;

  const renderIcon = () => {
    switch (priority) {
      case 'HIGH':
        return <ArrowUp className="w-3 h-3 text-rose-500" strokeWidth={2.5} />;
      case 'MEDIUM':
        return <ArrowRight className="w-3 h-3 text-amber-500" strokeWidth={2.5} />;
      case 'LOW':
        return <ArrowDown className="w-3 h-3 text-emerald-500" strokeWidth={2.5} />;
      default:
        return null;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full border ${config.bg} ${config.text} ${config.border} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      {renderIcon()}
      <span>{config.label}</span>
    </span>
  );
};
