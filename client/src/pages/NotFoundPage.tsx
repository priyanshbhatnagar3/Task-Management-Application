import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button.js';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';

export const NotFoundPage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 animate-fade-in">
      <div className="w-20 h-20 rounded-3xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6 shadow-sm border border-brand-200 dark:border-brand-800">
        <FileQuestion className="w-10 h-10" />
      </div>

      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">404</h1>
      <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-3">
        Page Not Found
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-8 leading-relaxed">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <Link to={isAuthenticated ? '/dashboard' : '/'}>
        <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
          {isAuthenticated ? 'Return to Dashboard' : 'Return to Home'}
        </Button>
      </Link>
    </div>
  );
};
