import React from 'react';
import { Task, TaskStatus } from '../../types/index.js';
import { TaskStatusBadge } from './TaskStatusBadge.js';
import { TaskPriorityBadge } from './TaskPriorityBadge.js';
import { formatDate, isTaskOverdue } from '../../utils/formatDate.js';
import { Calendar, CheckCircle, Edit2, Trash2, AlertCircle } from 'lucide-react';

interface TaskListItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}

export const TaskListItem: React.FC<TaskListItemProps> = ({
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
      className={`group flex items-center justify-between p-4 bg-white dark:bg-slate-900 border rounded-xl transition-all duration-150 gap-4 ${
        isOverdue
          ? 'border-rose-300 dark:border-rose-900/60 bg-rose-50/20'
          : isCompleted
          ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50/40 opacity-80'
          : 'border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-800 shadow-sm'
      }`}
    >
      {/* Left: Complete Checkbox + Title & Description */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <button
          onClick={toggleComplete}
          className={`flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
            isCompleted
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-brand-500 bg-white dark:bg-slate-900'
          }`}
          title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {isCompleted && <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4
              className={`text-sm font-semibold truncate ${
                isCompleted
                  ? 'text-slate-400 dark:text-slate-500 line-through'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {task.title}
            </h4>
          </div>

          {task.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xl mt-0.5">
              {task.description}
            </p>
          )}
        </div>
      </div>

      {/* Middle: Badges & Due Date */}
      <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
        <TaskPriorityBadge priority={task.priority} />
        <TaskStatusBadge status={task.status} />

        <div className="w-28 text-right text-xs">
          {isOverdue ? (
            <span className="flex items-center justify-end gap-1 font-semibold text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-3.5 h-3.5" />
              {formatDate(task.dueDate)}
            </span>
          ) : task.dueDate ? (
            <span className="flex items-center justify-end gap-1 text-slate-500 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(task.dueDate)}
            </span>
          ) : (
            <span className="text-slate-400">No due date</span>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 rounded-lg transition-colors"
          title="Edit"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(task)}
          className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
