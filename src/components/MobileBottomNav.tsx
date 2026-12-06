import React from 'react';
import { BookMarked, BookOpen, Compass, FlaskConical, Repeat, Trophy } from 'lucide-react';
import { AppView } from '../types/course';

interface MobileBottomNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  dueSrsCount: number;
}

const MOBILE_TABS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'نقشه راه', icon: Compass },
  { id: 'lesson', label: 'درس', icon: BookOpen },
  { id: 'glossary', label: 'نمادها', icon: BookMarked },
  { id: 'lab', label: 'آزمایشگاه', icon: FlaskConical },
  { id: 'srs', label: 'مرور', icon: Repeat },
  { id: 'progress', label: 'کارنامه', icon: Trophy },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  onNavigate,
  dueSrsCount,
}) => {
  return (
    <nav
      aria-label="منوی پایین موبایل"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-6 h-16 items-center">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active
                  ? 'text-sky-700 dark:text-sky-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] leading-none whitespace-nowrap">
                {tab.label}
                {tab.id === 'srs' && dueSrsCount > 0 ? ` (${dueSrsCount})` : ''}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
