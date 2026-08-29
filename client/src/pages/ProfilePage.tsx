import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useTasks } from '../hooks/useTasks.js';
import { useToast } from '../hooks/useToast.js';
import { usersApi } from '../api/users.js';
import { PageHeader } from '../components/ui/PageHeader.js';
import { Button } from '../components/common/Button.js';
import { Input } from '../components/common/Input.js';
import { formatDate } from '../utils/formatDate.js';
import {
  User as UserIcon,
  Mail,
  Lock,
  Calendar,
  CheckCircle2,
  ListTodo,
  Shield,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { stats } = useTasks();
  const { success: toastSuccess, error: toastError } = useToast();

  // Profile Edit State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<{
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
  }>({});

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toastError('Name and email cannot be empty');
      return;
    }

    setIsUpdatingProfile(true);
    try {
      const res = await usersApi.updateProfile({ name: name.trim(), email: email.trim() });
      if (res.data) {
        updateUser(res.data);
        toastSuccess('Profile information updated successfully!');
      }
    } catch (err: any) {
      toastError(err.message || 'Failed to update profile');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: { currentPassword?: string; newPassword?: string; confirmPassword?: string } = {};

    if (!currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    if (!newPassword) {
      errors.newPassword = 'New password is required';
    } else if (newPassword.length < 8) {
      errors.newPassword = 'New password must be at least 8 characters';
    }
    if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setIsUpdatingPassword(true);
    setPasswordErrors({});

    try {
      await usersApi.updateProfile({
        currentPassword,
        newPassword,
      });
      toastSuccess('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      toastError(err.message || 'Failed to change password');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <PageHeader
        title="Account Settings"
        subtitle="Manage your personal profile, authentication credentials, and workspace preferences."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: User Overview Card & Activity Stats */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-card text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-brand-500 via-indigo-600 to-purple-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-brand-500/25 mb-4">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{user?.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{user?.email}</p>

            <div className="w-full mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Calendar className="w-4 h-4 text-brand-500" />
              <span>Joined {formatDate(user?.createdAt)}</span>
            </div>
          </div>

          {/* Productivity Summary Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-card">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-600" />
              Account Activity
            </h4>

            <div className="flex flex-col gap-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <ListTodo className="w-3.5 h-3.5 text-brand-500" />
                  Total Tasks
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {stats?.total || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  Completed Tasks
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {stats?.completed || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                <span className="text-slate-600 dark:text-slate-300">Completion Rate</span>
                <span className="font-bold text-brand-600 dark:text-brand-400">
                  {stats?.completionRate || 0}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Forms */}
        <div className="md:col-span-2 flex flex-col gap-8">
          {/* Personal Information Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-card">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
              Personal Information
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Update your display name and email address.
            </p>

            <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                leftIcon={<UserIcon className="w-4 h-4" />}
                required
              />

              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <div className="flex justify-end pt-3">
                <Button type="submit" isLoading={isUpdatingProfile}>
                  Update Profile
                </Button>
              </div>
            </form>
          </div>

          {/* Change Password Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-card">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
              Security & Password
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Ensure your account stays secure with an updated password.
            </p>

            <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  if (passwordErrors.currentPassword) {
                    setPasswordErrors((prev) => ({ ...prev, currentPassword: undefined }));
                  }
                }}
                error={passwordErrors.currentPassword}
                leftIcon={<Lock className="w-4 h-4" />}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (passwordErrors.newPassword) {
                      setPasswordErrors((prev) => ({ ...prev, newPassword: undefined }));
                    }
                  }}
                  error={passwordErrors.newPassword}
                  leftIcon={<Lock className="w-4 h-4" />}
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="Repeat new password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (passwordErrors.confirmPassword) {
                      setPasswordErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                    }
                  }}
                  error={passwordErrors.confirmPassword}
                  leftIcon={<Lock className="w-4 h-4" />}
                />
              </div>

              <div className="flex justify-end pt-3">
                <Button type="submit" variant="secondary" isLoading={isUpdatingPassword}>
                  Change Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
