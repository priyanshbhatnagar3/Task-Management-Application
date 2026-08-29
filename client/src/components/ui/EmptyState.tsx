import React from 'react';
import { CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { Button } from '../common/Button.js';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "You're all caught up!",
  description = 'No tasks found. Enjoy your free time or add a new task to stay ahead.',
  icon,
  actionLabel = 'Create Task',
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl animate-fade-in my-6">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-50 to-indigo-100 dark:from-brand-950/60 dark:to-indigo-900/40 text-brand-600 flex items-center justify-center mb-4 shadow-sm border border-brand-200/40 dark:border-brand-800/40">
        {icon || <CheckCircle2 className="w-8 h-8 text-brand-600 dark:text-brand-400" />}
      </div>

      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-2">
        {title}
        {title.includes('caught up') && <Sparkles className="w-4 h-4 text-amber-500" />}
      </h3>

      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-6 leading-relaxed">
        {description}
      </p>

      {onAction && (
        <Button onClick={onAction} leftIcon={<Plus className="w-4 h-4" />}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
