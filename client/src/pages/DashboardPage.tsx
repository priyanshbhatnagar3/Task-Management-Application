import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useTasks } from '../hooks/useTasks.js';
import { PageHeader } from '../components/ui/PageHeader.js';
import { Button } from '../components/common/Button.js';
import { StatCard } from '../components/dashboard/StatCard.js';
import { ProductivityScore } from '../components/dashboard/ProductivityScore.js';
import { StatusDistributionChart } from '../components/dashboard/StatusDistributionChart.js';
import { PriorityBreakdown } from '../components/dashboard/PriorityBreakdown.js';
import { RecentTasksList } from '../components/dashboard/RecentTasksList.js';
import { TaskFormModal } from '../components/tasks/TaskFormModal.js';
import { ConfirmDialog } from '../components/common/ConfirmDialog.js';
import { Task } from '../types/index.js';
import { useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  Clock,
  Flame,
  Plus,
  CheckCircle2,
  AlertOctagon,
  ListTodo,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { tasks, stats, createTask, updateTask, patchStatus, deleteTask, setFilter } = useTasks();
  const navigate = useNavigate();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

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

  const handleStatCardClick = (statusFilter?: string, priorityFilter?: string) => {
    if (statusFilter) {
      setFilter('status', statusFilter);
    }
    if (priorityFilter) {
      setFilter('priority', priorityFilter);
    }
    navigate('/tasks');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Page Header */}
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'User'} 👋`}
        subtitle="Here is an overview of your productivity momentum and priority action items."
        actions={
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Create Task
          </Button>
        }
      />

      {/* 6 Key Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard
          title="Total Tasks"
          value={stats?.total || 0}
          icon={<ListTodo className="w-5 h-5" />}
          colorScheme="indigo"
          onClick={() => handleStatCardClick('ALL')}
        />
        <StatCard
          title="To Do"
          value={stats?.todo || 0}
          icon={<Clock className="w-5 h-5" />}
          colorScheme="indigo"
          onClick={() => handleStatCardClick('TODO')}
        />
        <StatCard
          title="In Progress"
          value={stats?.inProgress || 0}
          icon={<CheckSquare className="w-5 h-5" />}
          colorScheme="blue"
          onClick={() => handleStatCardClick('IN_PROGRESS')}
        />
        <StatCard
          title="Completed"
          value={stats?.completed || 0}
          icon={<CheckCircle2 className="w-5 h-5" />}
          colorScheme="emerald"
          onClick={() => handleStatCardClick('COMPLETED')}
        />
        <StatCard
          title="High Priority"
          value={stats?.highPriority || 0}
          icon={<Flame className="w-5 h-5" />}
          colorScheme="amber"
          onClick={() => handleStatCardClick(undefined, 'HIGH')}
        />
        <StatCard
          title="Overdue"
          value={stats?.overdue || 0}
          icon={<AlertOctagon className="w-5 h-5" />}
          colorScheme="rose"
          onClick={() => handleStatCardClick('ALL')}
        />
      </div>

      {/* Productivity Score Highlight Banner */}
      <div className="mb-8">
        <ProductivityScore stats={stats} />
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <StatusDistributionChart stats={stats} />
        <PriorityBreakdown stats={stats} />
      </div>

      {/* Recent Tasks List */}
      <div className="mb-8">
        <RecentTasksList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={patchStatus}
          onCreateTask={() => setIsCreateModalOpen(true)}
        />
      </div>

      {/* Create Task Modal */}
      <TaskFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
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
