import type { ReactNode } from 'react';
import {
  BarChart3,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Library,
  NotebookPen,
  Repeat,
  Settings2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PageRoute } from '../types';

const NAV_ITEMS: Array<{
  page: PageRoute;
  label: string;
  mobileLabel: string;
  icon: typeof LayoutDashboard;
}> = [
  { page: 'dashboard', label: 'Dashboard', mobileLabel: 'Home', icon: LayoutDashboard },
  { page: 'pathway', label: 'Pathway', mobileLabel: 'Pathway', icon: Compass },
  { page: 'library', label: 'Activity Library', mobileLabel: 'Library', icon: Library },
  { page: 'reflections', label: 'Reflect', mobileLabel: 'Reflect', icon: NotebookPen },
  { page: 'practices', label: 'My Practices', mobileLabel: 'Practices', icon: Repeat },
  { page: 'progress', label: 'Progress', mobileLabel: 'Progress', icon: BarChart3 },
];

export function Layout({ children }: { children: ReactNode }) {
  const { route, navigate, nickname } = useApp();
  const activeNav = route.page === 'activity' ? 'library' : route.page;

  return (
    <div className="min-h-screen flex flex-col bg-sand-50 text-ink-900">
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-2.5 shrink-0 min-h-[44px]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-600 text-white shadow-sm">
              <GraduationCap size={19} />
            </span>
            <span className="font-display font-semibold text-lg text-ink-900 tracking-tight whitespace-nowrap">
              INSPIREMinds
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.page;
              const Icon = item.icon;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => navigate(item.page)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-lavender-600 text-white shadow-sm'
                      : 'text-ink-600 hover:bg-lavender-50 hover:text-lavender-700'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {nickname && (
              <span className="hidden sm:inline-flex h-9 items-center rounded-full bg-white border border-ink-100 px-3.5 text-sm text-ink-700 max-w-[140px] truncate">
                Hi, {nickname}
              </span>
            )}
            <button
              type="button"
              onClick={() => navigate('admin')}
              className={`btn text-sm px-3.5 py-2 rounded-full border whitespace-nowrap shrink-0 ${
                route.page === 'admin'
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-700 border-ink-200 hover:border-ink-400'
              }`}
              aria-label="Open Admin Dashboard"
            >
              <Settings2 size={15} />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12">
        {children}
      </main>

      <footer className="hidden md:block border-t border-ink-100 bg-white/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 text-center text-xs text-ink-400 leading-relaxed">
          INSPIREMinds · Learn, Reflect, Grow — an everyday habit-building and reflection
          platform for college students. Content marked “Simulated example” is illustrative.
          Practices are everyday self-discovery activities, not therapy or medical advice.
        </div>
      </footer>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-ink-100 bg-white/95 backdrop-blur px-1 h-14 grid grid-cols-6 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.page;
          const Icon = item.icon;
          return (
            <button
              key={item.page}
              type="button"
              onClick={() => navigate(item.page)}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-lg px-1 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-lavender-700 bg-lavender-50'
                  : 'text-ink-500 hover:text-ink-800'
              }`}
            >
              <Icon size={18} />
              <span className="truncate max-w-full">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
