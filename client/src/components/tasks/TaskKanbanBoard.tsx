import React from 'react';
import { Task, TaskStatus } from '../../types/index.js';
import { TaskCard } from './TaskCard.js';
import { Plus } from 'lucide-react';

interface TaskKanbanBoardProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onCreateInColumn: (status: TaskStatus) => void;
}

export const TaskKanbanBoard: React.FC<TaskKanbanBoardProps> = ({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onCreateInColumn,
}) => {
  const columns: { id: TaskStatus; title: string; color: string; border: string }[] = [
    { id: 'TODO', title: 'To Do', color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', border: 'border-slate-200 dark:border-slate-800' },
    { id: 'IN_PROGRESS', title: 'In Progress', color: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-900/60' },
    { id: 'COMPLETED', title: 'Completed', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-900/60' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {columns.map((col) => {
        const columnTasks = tasks.filter((t) => t.status === col.id);

        return (
          <div
            key={col.id}
            className="flex flex-col bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 min-h-[450px]"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200/60 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{col.title}</h3>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${col.color}`}
                >
                  {columnTasks.length}
                </span>
              </div>

              <button
                onClick={() => onCreateInColumn(col.id)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg transition-colors"
                title={`Add task to ${col.title}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Column Tasks */}
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[700px] pr-1">
              {columnTasks.length > 0 ? (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                  />
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <p className="text-xs text-slate-400 font-medium">No tasks in {col.title}</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
