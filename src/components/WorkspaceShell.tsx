import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileHeart,
  HelpCircle,
  Stethoscope,
} from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/nursing';
import { ClinicalCaseGenerator } from './ClinicalCaseGenerator';
import { ClinicalRubricEvaluator } from './ClinicalRubricEvaluator';
import { McqBuilder } from './McqBuilder';
import type { WorkspaceTab } from './Navbar';

interface WorkspaceShellProps {
  language: Language;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onBackToLanding: () => void;
}

export function WorkspaceShell({
  language,
  activeTab,
  onSelectTab,
  onBackToLanding,
}: WorkspaceShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const t = UI_COPY[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;
  const CollapseIcon =
    language === 'ar'
      ? sidebarCollapsed
        ? ChevronLeft
        : ChevronRight
      : sidebarCollapsed
        ? ChevronRight
        : ChevronLeft;

  const tabs: Array<{
    id: WorkspaceTab;
    label: string;
    desc: string;
    icon: typeof FileHeart;
  }> = [
    { id: 'cases', label: t.tabCases, desc: t.tabCasesDesc, icon: FileHeart },
    { id: 'mcq', label: t.tabMcq, desc: t.tabMcqDesc, icon: HelpCircle },
    { id: 'rubric', label: t.tabRubric, desc: t.tabRubricDesc, icon: ClipboardCheck },
  ];

  const activeTabInfo = tabs.find((item) => item.id === activeTab) || tabs[0];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 transition-colors dark:bg-[#09111E] print:bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-7 lg:px-8 print:block print:p-0">
        {/* Desktop Sidebar Navigation */}
        <aside
          aria-label={t.sidebarTitle}
          className={`no-print hidden shrink-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-[width] duration-200 lg:sticky lg:top-22 lg:flex lg:min-h-[calc(100vh-7.5rem)] dark:border-slate-800 dark:bg-[#0F1B2D] ${
            sidebarCollapsed ? 'w-20' : 'w-72'
          }`}
        >
          <div>
            {/* Sidebar Header */}
            <div
              className={`flex items-center border-b border-slate-100 pb-4 dark:border-slate-800 ${
                sidebarCollapsed ? 'justify-center' : 'justify-between gap-2'
              }`}
            >
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
                    <p className="truncate font-display text-sm font-bold text-[#0F2942] dark:text-white">
                      {t.sidebarTitle}
                    </p>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {t.sidebarSubtitle}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
                aria-label={sidebarCollapsed ? t.sidebarExpand : t.sidebarCollapse}
                title={sidebarCollapsed ? t.sidebarExpand : t.sidebarCollapse}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F2942] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
              >
                <CollapseIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Sidebar Tool Links */}
            <nav className="mt-4 space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    title={sidebarCollapsed ? tab.label : undefined}
                    className={`group flex w-full items-start gap-3 rounded-xl border p-3 transition-all duration-150 ${
                      language === 'ar' ? 'text-right' : 'text-left'
                    } ${
                      sidebarCollapsed ? 'justify-center px-0' : ''
                    } ${
                      isActive
                        ? 'border-[#0D9488]/40 bg-[#0F2942] text-white shadow-xs dark:border-teal-500/40 dark:bg-[#0D9488]'
                        : 'border-transparent bg-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-800 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? 'bg-white/15 text-teal-200 dark:bg-white/20 dark:text-white'
                          : 'bg-slate-100 text-[#0D9488] group-hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-400'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>

                    {!sidebarCollapsed && (
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-bold leading-snug">{tab.label}</p>
                        <p
                          className={`mt-0.5 line-clamp-2 text-[11px] leading-relaxed ${
                            isActive ? 'text-slate-200 dark:text-teal-50' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {tab.desc}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer: Back to Landing */}
          <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onBackToLanding}
              title={sidebarCollapsed ? t.backToHome : undefined}
              className={`flex h-10 w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0F2942] dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 ${
                sidebarCollapsed ? 'justify-center px-0' : 'justify-center'
              }`}
            >
              <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span className="truncate">{t.backToHome}</span>}
            </button>
          </div>
        </aside>

        {/* Main Workspace Content Column */}
        <div className="min-w-0 flex-1">
          {/* Mobile/Tablet Horizontal Navigation Bar */}
          <div className="no-print mb-6 flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 lg:hidden dark:border-slate-800">
            <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-[#0F2942] shadow-xs dark:bg-[#0D9488] dark:text-white'
                        : 'text-slate-600 hover:text-[#0F2942] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Section Header Banner (Desktop) */}
          <div className="no-print mb-6 hidden items-center justify-between border-b border-slate-200 pb-4 lg:flex dark:border-slate-800">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#0F2942] dark:text-white">
                {activeTabInfo.label}
              </h1>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{activeTabInfo.desc}</p>
            </div>
          </div>

          {/* Animated Tool Viewport */}
          <div key={`${activeTab}-${language}`} className="animate-page-enter">
            {activeTab === 'cases' && <ClinicalCaseGenerator language={language} />}
            {activeTab === 'mcq' && <McqBuilder language={language} />}
            {activeTab === 'rubric' && <ClinicalRubricEvaluator language={language} />}
          </div>
        </div>
      </div>
    </main>
  );
}
