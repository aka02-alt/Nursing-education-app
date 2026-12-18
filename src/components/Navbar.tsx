import { Globe, Moon, Stethoscope, Sun } from 'lucide-react';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/nursing';

export type AppView = 'landing' | 'workspace';
export type WorkspaceTab = 'cases' | 'mcq' | 'rubric';

interface NavbarProps {
  language: Language;
  currentView: AppView;
  activeTab: WorkspaceTab;
  isDark: boolean;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onNavigateLanding: () => void;
  onNavigateWorkspace: (tab: WorkspaceTab) => void;
}

export function Navbar({
  language,
  currentView,
  activeTab,
  isDark,
  onToggleLanguage,
  onToggleTheme,
  onNavigateLanding,
  onNavigateWorkspace,
}: NavbarProps) {
  const t = UI_COPY[language];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#09111E]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onNavigateLanding}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] text-teal-300 dark:bg-teal-900/50 dark:text-teal-300">
            <Stethoscope className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-[#0F2942] whitespace-nowrap sm:text-base lg:text-lg dark:text-white">
            {t.brandTitle}
          </span>
        </button>

        {/* Zone 2: Clean Single-line Nav Links */}
        <nav
          aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300"
        >
          <button
            type="button"
            onClick={onNavigateLanding}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentView === 'landing'
                ? 'border-teal-600 font-semibold text-[#0F2942] dark:border-teal-400 dark:text-white'
                : 'border-transparent hover:border-slate-300 hover:text-[#0F2942] dark:hover:border-slate-600 dark:hover:text-white'
            }`}
          >
            {t.navHome}
          </button>
          <button
            type="button"
            onClick={() => onNavigateWorkspace('cases')}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentView === 'workspace' && activeTab === 'cases'
                ? 'border-teal-600 font-semibold text-[#0F2942] dark:border-teal-400 dark:text-white'
                : 'border-transparent hover:border-slate-300 hover:text-[#0F2942] dark:hover:border-slate-600 dark:hover:text-white'
            }`}
          >
            {t.navCases}
          </button>
          <button
            type="button"
            onClick={() => onNavigateWorkspace('mcq')}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentView === 'workspace' && activeTab === 'mcq'
                ? 'border-teal-600 font-semibold text-[#0F2942] dark:border-teal-400 dark:text-white'
                : 'border-transparent hover:border-slate-300 hover:text-[#0F2942] dark:hover:border-slate-600 dark:hover:text-white'
            }`}
          >
            {t.navMcq}
          </button>
          <button
            type="button"
            onClick={() => onNavigateWorkspace('rubric')}
            className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentView === 'workspace' && activeTab === 'rubric'
                ? 'border-teal-600 font-semibold text-[#0F2942] dark:border-teal-400 dark:text-white'
                : 'border-transparent hover:border-slate-300 hover:text-[#0F2942] dark:hover:border-slate-600 dark:hover:text-white'
            }`}
          >
            {t.navRubric}
          </button>
        </nav>

        {/* Zone 3: Bilingual AR/EN Switch, Theme Toggle, Primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-[#0F2942] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Globe className="h-3.5 w-3.5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
            <span>{language === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.toggleThemeLight : t.toggleThemeDark}
            title={isDark ? t.toggleThemeLight : t.toggleThemeDark}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <Sun className="h-4.5 w-4.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[#0F2942]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateWorkspace(currentView === 'workspace' ? activeTab : 'cases')}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:text-sm whitespace-nowrap"
          >
            {currentView === 'landing' ? t.launchWorkspace : t.workspaceLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
