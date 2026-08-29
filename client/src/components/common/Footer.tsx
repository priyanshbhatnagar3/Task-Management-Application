import React from 'react';
import { CheckSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-brand-600 text-white flex items-center justify-center">
            <CheckSquare className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-200">TaskFlow</span>
          <span>&copy; {new Date().getFullYear()} TaskFlow Inc. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="hover:text-brand-600 transition-colors">
            Dashboard
          </Link>
          <Link to="/tasks" className="hover:text-brand-600 transition-colors">
            Tasks
          </Link>
          <Link to="/profile" className="hover:text-brand-600 transition-colors">
            Profile
          </Link>
        </div>
      </div>
    </footer>
  );
};
