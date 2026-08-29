import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ReactNode;
  colorScheme?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'blue';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  colorScheme = 'indigo',
  onClick,
}) => {
  const colorMap = {
    indigo: {
      bg: 'from-brand-500/10 to-indigo-500/5',
      border: 'hover:border-brand-300 dark:hover:border-brand-800',
      iconBg: 'bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200/50 dark:border-brand-800/50',
    },
    emerald: {
      bg: 'from-emerald-500/10 to-teal-500/5',
      border: 'hover:border-emerald-300 dark:hover:border-emerald-800',
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50',
    },
    amber: {
      bg: 'from-amber-500/10 to-orange-500/5',
      border: 'hover:border-amber-300 dark:hover:border-amber-800',
      iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50',
    },
    rose: {
      bg: 'from-rose-500/10 to-pink-500/5',
      border: 'hover:border-rose-300 dark:hover:border-rose-800',
      iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/50',
    },
    blue: {
      bg: 'from-blue-500/10 to-sky-500/5',
      border: 'hover:border-blue-300 dark:hover:border-blue-800',
      iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/50',
    },
  };

  const currentTheme = colorMap[colorScheme];

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-card transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5' : ''
      } ${currentTheme.border}`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${currentTheme.bg} rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none`} />

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${currentTheme.iconBg}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};
