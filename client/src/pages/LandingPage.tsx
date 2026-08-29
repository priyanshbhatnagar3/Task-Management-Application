import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button.js';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  BarChart3,
  ListTodo,
  Calendar,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <ListTodo className="w-6 h-6 text-brand-600" />,
      title: 'Smart Task Management',
      description: 'Organize tasks seamlessly with flexible List, Grid, and Kanban board views tailored for high-output individuals.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-emerald-600" />,
      title: 'Real-Time Productivity Analytics',
      description: 'Track momentum with live completion rate metrics, priority spectrums, and overdue alerts.',
    },
    {
      icon: <Calendar className="w-6 h-6 text-indigo-600" />,
      title: 'Due Dates & Overdue Prevention',
      description: 'Never miss a deadline. Visual status badges and urgency indicators keep your priorities front and center.',
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-600" />,
      title: 'Instant Search & Smart Filters',
      description: 'Find any task in milliseconds with debounced full-text search, status tabs, and multi-criteria sorting.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-600" />,
      title: 'Enterprise-Grade Security',
      description: 'Secured with JWT tokens, bcrypt password hashing, input sanitization, and isolated user scopes.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-rose-600" />,
      title: 'Polished SaaS Aesthetics',
      description: 'Designed with modern glassmorphism, responsive mobile layouts, and snappy micro-animations.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-400/20 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-700 dark:text-brand-300 text-xs font-bold mb-6 animate-fade-in shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Next-Gen Task Management Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-[1.1] mb-6">
            Master your workflow. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600">
              Achieve peak productivity.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            TaskFlow combines intuitive task organization, live productivity scores, and responsive Kanban boards to help you stay ahead of every deadline.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} className="w-full">
                Get Started for Free
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full">
                Explore Demo Account
              </Button>
            </Link>
          </div>

          {/* Quick checklist pills */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Instant demo sign-in
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              PostgreSQL & Prisma powered
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Engineered for seamless task execution
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              Everything you need to prioritize, collaborate, and execute with absolute clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-brand-700 via-indigo-700 to-purple-800 rounded-3xl p-8 sm:p-14 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Ready to elevate your productivity?
            </h2>
            <p className="text-base text-brand-100 mb-8 leading-relaxed">
              Join TaskFlow today. Manage your projects with speed, elegance, and peace of mind.
            </p>
            <Link to="/register">
              <Button
                size="lg"
                className="bg-white text-brand-700 hover:bg-slate-50 shadow-xl border-transparent"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Create Your Free Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
