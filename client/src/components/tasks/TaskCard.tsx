import React from 'react';
import { Task, TaskStatus } from '../../types/index.js';
import { TaskStatusBadge } from './TaskStatusBadge.js';
import { TaskPriorityBadge } from './TaskPriorityBadge.js';
import { formatDate, isTaskOverdue } from '../../utils/formatDate.js';
import { Calendar, CheckCircle, Clock, Edit2, Trash2, AlertCircle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const isCompleted = task.status === 'COMPLETED';
  const isOverdue = isTaskOverdue(task.dueDate, task.status);

  const toggleComplete = () => {
    onStatusChange(task.id, isCompleted ? 'TODO' : 'COMPLETED');
  };

  return (
    <div
      className={`group relative bg-white dark:bg-slate-900 border rounded-2xl p-5 transition-all duration-200 hover:shadow-md flex flex-col justify-between gap-4 ${
        isOverdue
          ? 'border-rose-300 dark:border-rose-900/60 bg-rose-50/20 dark:bg-rose-950/10'
          : isCompleted
          ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40 opacity-80'
          : 'border-slate-200/80 dark:border-slate-800 hover:border-brand-200 dark:hover:border-brand-900/50 shadow-card'
      }`}
    >
      <div>
        {/* Top Badges & Quick Action */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <TaskStatusBadge status={task.status} />
            <TaskPriorityBadge priority={task.priority} />
          </div>

          <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 rounded-lg transition-colors"
              title="Edit Task"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(task)}
              className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Task Title & Complete Checkbox */}
        <div className="flex items-start gap-3">
          <button
            onClick={toggleComplete}
            className={`mt-1 flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'border-slate-300 dark:border-slate-600 hover:border-brand-500 bg-white dark:bg-slate-900'
            }`}
            title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {isCompleted && <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          <div className="flex-1 min-w-0">
            <h4
              className={`text-base font-semibold leading-snug break-words transition-colors ${
                isCompleted
                  ? 'text-slate-400 dark:text-slate-500 line-through'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {task.title}
            </h4>

            {task.description && (
              <p
                className={`text-sm mt-1.5 line-clamp-3 leading-relaxed break-words ${
                  isCompleted
                    ? 'text-slate-400 dark:text-slate-600'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer Details */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
        {/* Due Date Indicator */}
        <div className="flex items-center gap-1.5">
          {isOverdue ? (
            <span className="flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400 bg-rose-100/70 dark:bg-rose-950/60 px-2 py-0.5 rounded-md">
              <AlertCircle className="w-3.5 h-3.5" />
              Overdue: {formatDate(task.dueDate)}
            </span>
          ) : task.dueDate ? (
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              Due {formatDate(task.dueDate)}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              No due date
            </span>
          )}
        </div>

        {/* Quick Status Selector */}
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          className="bg-transparent text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border-0 focus:ring-0 cursor-pointer font-medium p-0"
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
    </div>
  );
};
