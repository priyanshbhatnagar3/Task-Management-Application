import React from 'react';
import { TaskStats } from '../../types/index.js';
import { CheckCircle2, TrendingUp, Zap } from 'lucide-react';

interface ProductivityScoreProps {
  stats: TaskStats | null;
}

export const ProductivityScore: React.FC<ProductivityScoreProps> = ({ stats }) => {
  const completionRate = stats?.completionRate ?? 0;
  const total = stats?.total ?? 0;
  const completed = stats?.completed ?? 0;

  const getMessage = (rate: number, count: number) => {
    if (count === 0) return 'Create your first task to start building momentum!';
    if (rate === 100) return 'Incredible! You have completed 100% of your tasks!';
    if (rate >= 75) return 'Outstanding productivity! You are crushing your goals.';
    if (rate >= 50) return 'Solid progress! Over halfway through your task list.';
    if (rate >= 25) return 'Good start. Keep focusing on high-priority items.';
    return 'Let’s tackle some tasks and boost your productivity score!';
  };

  return (
    <div className="bg-gradient-to-br from-brand-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-brand-500/30 border border-brand-400/30 flex items-center justify-center text-brand-300">
              <Zap className="w-4 h-4 text-brand-300" />
            </div>
            <h3 className="text-base font-semibold text-white/90">Productivity Momentum</h3>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-brand-200 border border-white/10">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            Live Sync
          </span>
        </div>

        {/* Progress Display */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                {completionRate}%
              </span>
              <span className="text-sm font-medium text-slate-300">completed</span>
            </div>
            <p className="text-xs text-brand-200/80 mt-1">
              {completed} of {total} total tasks resolved
            </p>
          </div>

          <div className="text-sm text-slate-300 max-w-xs sm:text-right">
            {getMessage(completionRate, total)}
          </div>
        </div>

        {/* Custom Modern Progress Bar */}
        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-brand-400 via-indigo-400 to-emerald-400 rounded-full transition-all duration-700 ease-out shadow-sm"
            style={{ width: `${Math.min(Math.max(completionRate, total === 0 ? 0 : 4), 100)}%` }}
          />
        </div>
      </div>

      {/* Mini Footer Checklist Badge */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{stats?.inProgress || 0} In Progress</span>
        </div>
        <div>
          <span>{stats?.todo || 0} To Do Remaining</span>
        </div>
      </div>
    </div>
  );
};
