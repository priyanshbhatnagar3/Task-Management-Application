import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import { PageHeader } from '../components/ui/PageHeader.js';
import { Button } from '../components/common/Button.js';
import { TaskFilterBar } from '../components/tasks/TaskFilterBar.js';
import { TaskCard } from '../components/tasks/TaskCard.js';
import { TaskListItem } from '../components/tasks/TaskListItem.js';
import { TaskKanbanBoard } from '../components/tasks/TaskKanbanBoard.js';
import { TaskFormModal } from '../components/tasks/TaskFormModal.js';
import { ConfirmDialog } from '../components/common/ConfirmDialog.js';
import { TaskCardSkeleton } from '../components/ui/SkeletonLoader.js';
import { EmptyState } from '../components/ui/EmptyState.js';
import { Task, TaskStatus } from '../types/index.js';
import { Plus } from 'lucide-react';

export const TasksPage: React.FC = () => {
  const {
    tasks,
    filters,
    isLoading,
    createTask,
    updateTask,
    patchStatus,
    deleteTask,
    setFilter,
    resetFilters,
  } = useTasks();

  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'kanban'>('grid');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createDefaultStatus, setCreateDefaultStatus] = useState<TaskStatus>('TODO');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCreateInColumn = (status: TaskStatus) => {
    setCreateDefaultStatus(status);
    setIsCreateModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
  };

  const handleDelete = (task: Task) => {
    setDeletingTask(task);
  };

  const confirmDelete = async () => {
    if (!deletingTask) return;
    setIsDeleting(true);
    try {
      await deleteTask(deletingTask.id);
      setDeletingTask(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const hasSearchOrFilters =
    (filters.status && filters.status !== 'ALL') ||
    (filters.priority && filters.priority !== 'ALL') ||
    (filters.search && filters.search.trim() !== '');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Page Header */}
      <PageHeader
        title="Tasks"
        subtitle="Manage, filter, and track all your tasks across statuses and priorities."
        badge={
          <span className="text-xs font-bold px-2.5 py-1 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 rounded-full border border-brand-200 dark:border-brand-800">
            {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
          </span>
        }
        actions={
          <Button
            onClick={() => {
              setCreateDefaultStatus('TODO');
              setIsCreateModalOpen(true);
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Create Task
          </Button>
        }
      />

      {/* Filter, Search and View Switcher Bar */}
      <TaskFilterBar
        filters={filters}
        onFilterChange={setFilter}
        onReset={resetFilters}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* Task Views Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <TaskCardSkeleton key={i} />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          title={hasSearchOrFilters ? 'No matching tasks found' : "You're all caught up!"}
          description={
            hasSearchOrFilters
              ? 'Try adjusting your search keywords, status filter, or priority filter.'
              : 'You have no tasks remaining. Take a break or create a new task to stay organized.'
          }
          actionLabel={hasSearchOrFilters ? 'Reset Filters' : 'Create Task'}
          onAction={
            hasSearchOrFilters
              ? resetFilters
              : () => {
                  setCreateDefaultStatus('TODO');
                  setIsCreateModalOpen(true);
                }
          }
        />
      ) : viewMode === 'kanban' ? (
        <TaskKanbanBoard
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={patchStatus}
          onCreateInColumn={handleCreateInColumn}
        />
      ) : viewMode === 'list' ? (
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={patchStatus}
            />
          ))}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={patchStatus}
            />
          ))}
        </div>
      )}

      {/* Create Task Modal */}
      <TaskFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        defaultStatus={createDefaultStatus}
        onSubmit={async (data) => {
          await createTask(data);
        }}
      />

      {/* Edit Task Modal */}
      <TaskFormModal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        initialTask={editingTask}
        onSubmit={async (data) => {
          if (editingTask) {
            await updateTask(editingTask.id, data);
          }
        }}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={confirmDelete}
        title="Delete Task"
        message={`Are you sure you want to permanently delete "${deletingTask?.title}"? This action cannot be undone.`}
        confirmText="Delete Task"
        isLoading={isDeleting}
      />
    </div>
  );
};
