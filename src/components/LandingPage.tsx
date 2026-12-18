import { ArrowLeft, ArrowRight, ClipboardCheck, FileHeart, HelpCircle, Stethoscope } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types/nursing';
import type { WorkspaceTab } from './Navbar';

interface LandingPageProps {
  language: Language;
  onStartWorkspace: (tab?: WorkspaceTab) => void;
}

export function LandingPage({ language, onStartWorkspace }: LandingPageProps) {
  const [imageError, setImageError] = useState(false);
  const t = UI_COPY[language];
  const DirectionArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const features: Array<{
    tab: WorkspaceTab;
    index: string;
    title: string;
    subtitle: string;
    description: string;
    meta: string;
    icon: typeof FileHeart;
  }> =
    language === 'ar'
      ? [
          {
            tab: 'cases',
            index: '01.',
            title: 'مولد الحالات السريرية والإدارية',
            subtitle: 'خطط الرعاية NANDA وإدارة التمريض',
            description:
              'إعداد سيناريوهات سريرية وإدارية متكاملة تشمل العلامات الحيوية أو مؤشرات الأداء الإداري، التاريخ المرضي أو الوظيفي، والتشخيصات والحلول المبنية على الدليل.',
            meta: '6 تخصصات تشمل إدارة التمريض · خطط مترابطة',
            icon: FileHeart,
          },
          {
            tab: 'mcq',
            index: '02.',
            title: 'منشئ أسئلة الاختبارات',
            subtitle: 'معايير الاختبارات العالمية NCLEX',
            description:
              'توليد أسئلة اختيار من متعدد بمستويات التذكر والتطبيق والتفكير النقدي عبر التخصصات السريرية والإدارية مع التعليل العلمي وخيار النسخ الفوري.',
            meta: 'تعليل علمي دقيق · نسخ بنقرة واحدة',
            icon: HelpCircle,
          },
          {
            tab: 'rubric',
            index: '03.',
            title: 'تقييم الطلاب إكلينيكياً وإدارياً',
            subtitle: 'قوائم الملاحظة في المستشفى والإدارة',
            description:
              'تقييم مهارات سلامة المريض، إعطاء الأدوية، القيادة واتخاذ القرار، التواصل، والتوثيق مع احتساب الدرجة تلقائياً وصياغة ملاحظات توجيهية بناءة.',
            meta: 'حساب فوري للدرجة · سجل تقييمات متكامل',
            icon: ClipboardCheck,
          },
        ]
      : [
          {
            tab: 'cases',
            index: '01.',
            title: 'Clinical & Admin Case Generator',
            subtitle: 'NANDA Care Plans & Nursing Leadership',
            description:
              'Generate comprehensive clinical or nursing administration cases including vital signs or operational KPIs, medical/staffing history, NANDA or root-cause diagnoses, and interventions.',
            meta: '6 specialties incl. Nursing Admin · Evidence-based',
            icon: FileHeart,
          },
          {
            tab: 'mcq',
            index: '02.',
            title: 'NCLEX Exam MCQ Builder',
            subtitle: 'Recall, Application & Critical Thinking',
            description:
              'Author NCLEX-style multiple choice questions tailored by lecture topic, nursing specialty, and cognitive level—complete with scientific rationales and one-click exam copy.',
            meta: 'Full scientific rationales · One-click copy',
            icon: HelpCircle,
          },
          {
            tab: 'rubric',
            index: '03.',
            title: 'Clinical & Management Rubric',
            subtitle: 'Hospital & Leadership Rotation Grading',
            description:
              'Evaluate patient safety, medication administration, leadership & decision-making, communication, and documentation with automated weighted scoring and coaching feedback.',
            meta: 'Automated weighted score · Saved student log',
            icon: ClipboardCheck,
          },
        ];

  return (
    <main className="bg-slate-50 transition-colors dark:bg-[#09111E]">
      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:bg-[#0B1526]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Text Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-sm font-semibold text-[#0D9488] dark:text-teal-400">
              {t.heroKicker}
            </p>
            <h1
              className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0F2942] sm:text-4xl lg:text-[2.65rem] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartWorkspace('cases')}
                className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#0F2942] px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#163A5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-[#0D9488] dark:hover:bg-[#0F766E] whitespace-nowrap"
              >
                <span>{t.heroCta}</span>
                <DirectionArrow className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-sm text-slate-500 dark:text-slate-400">{t.heroSubNote}</span>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#0F2942] dark:text-white">
                  {t.stat1Val}
                </p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">{t.stat1Label}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#0D9488] dark:text-teal-400">
                  {t.stat2Val}
                </p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">{t.stat2Label}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#0F2942] dark:text-white">
                  {t.stat3Val}
                </p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">{t.stat3Label}</p>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              {!imageError ? (
                <img
                  src="/src/assets/images/hero_nursing_simulation_1797549135665.jpg"
                  alt={t.heroFallbackTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F2942] to-[#0D9488] p-8 text-center text-white">
                  <Stethoscope className="mb-4 h-14 w-14 text-teal-200" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">{t.heroFallbackTitle}</p>
                  <p className="mt-2 max-w-sm text-sm text-slate-200">{t.heroFallbackDesc}</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09111E]/85 via-[#09111E]/35 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-teal-200">{t.heroImageCaptionTop}</p>
                <p className="mt-1 font-display text-base font-semibold">{t.heroImageCaptionBottom}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Feature Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold text-[#0F2942] sm:text-3xl dark:text-white">
            {t.featuresHeading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {t.featuresSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onStartWorkspace(item.tab)}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-slate-800 dark:bg-[#0F1B2D] dark:hover:border-teal-500/60 ${
                  language === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-[#0D9488] dark:text-teal-400">
                      {item.index}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] transition-colors group-hover:bg-[#0D9488] group-hover:text-white dark:bg-teal-950/60 dark:text-teal-300 dark:group-hover:bg-teal-600 dark:group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0F2942] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0D9488] dark:text-teal-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{item.meta}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] transition-colors group-hover:text-[#0D9488] dark:text-slate-200 dark:group-hover:text-teal-400 whitespace-nowrap">
                    <span>{t.openTool}</span>
                    <DirectionArrow
                      className={`h-4 w-4 transition-transform ${
                        language === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiet Academic Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-[#0B1526]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <p className="font-medium text-[#0F2942] dark:text-slate-200">{t.footerText}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onStartWorkspace('cases')}
              className="hover:text-[#0D9488] dark:hover:text-teal-400"
            >
              {t.navCases}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onStartWorkspace('mcq')}
              className="hover:text-[#0D9488] dark:hover:text-teal-400"
            >
              {t.navMcq}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onStartWorkspace('rubric')}
              className="hover:text-[#0D9488] dark:hover:text-teal-400"
            >
              {t.navRubric}
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
