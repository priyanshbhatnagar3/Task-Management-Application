import React from 'react';

export const TaskCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm animate-pulse flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-full" />
          <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-full" />
        </div>
        <div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-lg" />
      </div>

      <div className="space-y-2">
        <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-3/4" />
        <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-lg w-full" />
        <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-lg w-2/3" />
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="flex gap-2">
          <div className="h-7 w-7 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          <div className="h-7 w-7 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export const StatCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm animate-pulse flex items-center justify-between">
      <div className="space-y-2">
        <div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-8 w-12 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
      <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
};
