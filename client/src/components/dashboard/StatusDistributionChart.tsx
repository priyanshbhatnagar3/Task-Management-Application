import React from 'react';
import { TaskStats } from '../../types/index.js';
import { PieChart } from 'lucide-react';

interface StatusDistributionChartProps {
  stats: TaskStats | null;
}

export const StatusDistributionChart: React.FC<StatusDistributionChartProps> = ({ stats }) => {
  const total = stats?.total || 0;
  const todo = stats?.todo || 0;
  const inProgress = stats?.inProgress || 0;
  const completed = stats?.completed || 0;

  const todoPercent = total > 0 ? Math.round((todo / total) * 100) : 0;
  const inProgressPercent = total > 0 ? Math.round((inProgress / total) * 100) : 0;
  const completedPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-card flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Status Breakdown
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-500">{total} Total</span>
        </div>

        {/* Multi-segment Progress Bar */}
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex gap-0.5 p-0.5 mb-6">
          <div
            style={{ width: `${todoPercent}%` }}
            className="bg-slate-400 dark:bg-slate-600 rounded-l-full transition-all duration-500"
            title={`To Do: ${todo} (${todoPercent}%)`}
          />
          <div
            style={{ width: `${inProgressPercent}%` }}
            className="bg-blue-500 transition-all duration-500"
            title={`In Progress: ${inProgress} (${inProgressPercent}%)`}
          />
          <div
            style={{ width: `${completedPercent}%` }}
            className="bg-emerald-500 rounded-r-full transition-all duration-500"
            title={`Completed: ${completed} (${completedPercent}%)`}
          />
        </div>

        {/* Legend & Details */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 dark:bg-slate-500" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">To Do</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-900 dark:text-slate-100">{todo}</span>
              <span className="text-slate-400">({todoPercent}%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-xs font-semibold text-blue-900 dark:text-blue-200">In Progress</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-blue-900 dark:text-blue-100">{inProgress}</span>
              <span className="text-blue-400">({inProgressPercent}%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">Completed</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-emerald-900 dark:text-emerald-100">{completed}</span>
              <span className="text-emerald-400">({completedPercent}%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
