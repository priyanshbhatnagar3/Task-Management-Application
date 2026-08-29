import React from 'react';
import { Task, TaskStatus } from '../../types/index.js';
import { TaskListItem } from '../tasks/TaskListItem.js';
import { EmptyState } from '../ui/EmptyState.js';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RecentTasksListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onCreateTask: () => void;
}

export const RecentTasksList: React.FC<RecentTasksListProps> = ({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onCreateTask,
}) => {
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Recent Action Items
            </h3>
          </div>
        </div>

        <Link
          to="/tasks"
          className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 flex items-center gap-1 transition-colors"
        >
          View all tasks
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {recentTasks.length > 0 ? (
        <div className="flex flex-col gap-3">
          {recentTasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No tasks yet"
          description="Your task list is clean and fresh. Add your first task to get started!"
          onAction={onCreateTask}
        />
      )}
    </div>
  );
};
