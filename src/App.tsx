import { useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Navbar, type AppView, type WorkspaceTab } from './components/Navbar';
import { WorkspaceShell } from './components/WorkspaceShell';
import type { Language } from './types/nursing';

const LANG_STORAGE_KEY = 'nursing-assistant-lang';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });

  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('cases');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('nursing-assistant-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nursing-assistant-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  function handleToggleLanguage() {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }

  function handleNavigateWorkspace(tab: WorkspaceTab = 'cases') {
    setActiveTab(tab);
    setCurrentView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleNavigateLanding() {
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#09111E] dark:text-slate-100">
      <Navbar
        language={language}
        currentView={currentView}
        activeTab={activeTab}
        isDark={isDark}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateLanding={handleNavigateLanding}
        onNavigateWorkspace={handleNavigateWorkspace}
      />

      <div key={`${currentView}-${language}`} className="animate-page-enter">
        {currentView === 'landing' ? (
          <LandingPage language={language} onStartWorkspace={handleNavigateWorkspace} />
        ) : (
          <WorkspaceShell
            language={language}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onBackToLanding={handleNavigateLanding}
          />
        )}
      </div>
    </div>
  );
}
