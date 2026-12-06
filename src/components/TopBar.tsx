import React from 'react';
import {
  BookMarked,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  Moon,
  Repeat,
  Sun,
  Trophy,
} from 'lucide-react';
import { AppView, ThemeMode } from '../types/course';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  dueSrsCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onResumeLesson: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'نقشه راه', icon: Compass },
  { id: 'lesson', label: 'استودیو درس', icon: BookOpen },
  { id: 'glossary', label: 'نمادها و ثابت‌ها', icon: BookMarked },
  { id: 'lab', label: 'آزمایشگاه', icon: FlaskConical },
  { id: 'srs', label: 'مرور فاصله‌دار', icon: Repeat },
  { id: 'progress', label: 'کارنامه', icon: Trophy },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  dueSrsCount,
  theme,
  onToggleTheme,
  onResumeLesson,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[52px] md:h-16 flex items-center justify-between gap-3 md:gap-5">
        {/* Zone 1: Brand Identity */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
        >
          <span className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-sky-600 text-white flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </span>
          <span className="font-bold text-sm lg:text-base tracking-tight whitespace-nowrap">
            آکادمی ریاضیات فیزیک
          </span>
        </button>

        {/* Zone 2: Desktop Navigation (Single-line, clean spacing) */}
        <nav aria-label="ناوبری اصلی" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs lg:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
                {item.id === 'srs' && dueSrsCount > 0 && (
                  <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                    ({dueSrsCount})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Action Cluster */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'تغییر به تم روشن' : 'تغییر به تم تاریک'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onResumeLesson}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-700 text-white text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
          >
            ادامه درس فعال
          </button>
        </div>
      </div>
    </header>
  );
};
