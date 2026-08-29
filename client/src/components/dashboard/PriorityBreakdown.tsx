import React from 'react';
import { TaskStats } from '../../types/index.js';
import { Layers } from 'lucide-react';

interface PriorityBreakdownProps {
  stats: TaskStats | null;
}

export const PriorityBreakdown: React.FC<PriorityBreakdownProps> = ({ stats }) => {
  const total = stats?.total || 0;
  const high = stats?.highPriority || 0;
  const medium = stats?.mediumPriority || 0;
  const low = stats?.lowPriority || 0;

  const highPercent = total > 0 ? Math.round((high / total) * 100) : 0;
  const mediumPercent = total > 0 ? Math.round((medium / total) * 100) : 0;
  const lowPercent = total > 0 ? Math.round((low / total) * 100) : 0;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-card flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Priority Spectrum
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-500">{total} Tasks</span>
        </div>

        {/* Priority Progress Rows */}
        <div className="flex flex-col gap-4">
          {/* High */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="text-rose-700 dark:text-rose-400 font-semibold">High Priority</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">{high} ({highPercent}%)</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${highPercent}%` }}
                className="h-full bg-rose-500 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Medium */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="text-amber-700 dark:text-amber-400 font-semibold">Medium Priority</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">{medium} ({mediumPercent}%)</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${mediumPercent}%` }}
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Low */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Low Priority</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">{low} ({lowPercent}%)</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${lowPercent}%` }}
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
