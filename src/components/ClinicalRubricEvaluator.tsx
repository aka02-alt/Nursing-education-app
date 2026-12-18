import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Printer,
  RotateCcw,
  Save,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  INITIAL_RUBRIC_CRITERIA,
  INITIAL_SAVED_EVALUATIONS,
  STUDENT_PRESETS_BY_LANG,
} from '../data/nursingSamples';
import { RUBRIC_CRITERIA_META, UI_COPY } from '../i18n/translations';
import type { Language, RubricCriterion, RubricRating, SavedEvaluation } from '../types/nursing';

interface ClinicalRubricEvaluatorProps {
  language: Language;
}

const STORAGE_KEY = 'nursing-assistant-rubric-history-v2';

const RATING_FACTORS: Record<RubricRating, number> = {
  excellent: 1.0,
  satisfactory: 0.75,
  needs_improvement: 0.45,
};

function computeScoreAndGrade(criteria: RubricCriterion[], language: Language): {
  totalScore: number;
  gradeLabel: string;
} {
  const t = UI_COPY[language];
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0) || 100;
  const earned = criteria.reduce((sum, c) => sum + c.weight * RATING_FACTORS[c.rating], 0);
  const totalScore = Math.round((earned / totalWeight) * 100);

  let gradeLabel = t.gradeLabels.needsImprovement;
  if (totalScore >= 90) gradeLabel = t.gradeLabels.excellent;
  else if (totalScore >= 80) gradeLabel = t.gradeLabels.veryGood;
  else if (totalScore >= 70) gradeLabel = t.gradeLabels.satisfactory;

  return { totalScore, gradeLabel };
}

function getCriterionName(id: string, language: Language): string {
  const meta = RUBRIC_CRITERIA_META[id];
  if (!meta) return id;
  return language === 'ar' ? meta.arName : meta.enName;
}

function getCriterionDesc(id: string, language: Language): string {
  const meta = RUBRIC_CRITERIA_META[id];
  if (!meta) return '';
  return language === 'ar' ? meta.arDesc : meta.enDesc;
}

function buildSmartFeedback(
  studentName: string,
  criteria: RubricCriterion[],
  totalScore: number,
  language: Language,
): string {
  const name = studentName.trim() || (language === 'ar' ? 'الطالب/ة' : 'The student');
  const excellentSkills = criteria.filter((c) => c.rating === 'excellent').map((c) => getCriterionName(c.id, language));
  const satisfactorySkills = criteria
    .filter((c) => c.rating === 'satisfactory')
    .map((c) => getCriterionName(c.id, language));
  const improveSkills = criteria
    .filter((c) => c.rating === 'needs_improvement')
    .map((c) => getCriterionName(c.id, language));

  if (language === 'en') {
    const parts: string[] = [];
    if (totalScore >= 90) {
      parts.push(
        `${name} achieved an exemplary clinical and leadership performance (${totalScore}%), demonstrating strong adherence to evidence-based nursing standards.`,
      );
    } else if (totalScore >= 75) {
      parts.push(
        `${name} demonstrated solid clinical competence (${totalScore}%) with clear opportunities for targeted skill refinement.`,
      );
    } else {
      parts.push(
        `${name} scored ${totalScore}%; structured simulation remediation and supervised clinical coaching are recommended prior to the next rotation.`,
      );
    }

    if (excellentSkills.length > 0) {
      parts.push(`Key strengths: mastery in ${excellentSkills.join(', ')}.`);
    }
    if (satisfactorySkills.length > 0) {
      parts.push(`Developing steadily: ${satisfactorySkills.join(', ')} through deliberate practice.`);
    }
    if (improveSkills.length > 0) {
      const guidance: string[] = [];
      if (criteria.find((c) => c.id === 'patient-safety' && c.rating === 'needs_improvement')) {
        guidance.push('two-identifier verification and infection control protocols');
      }
      if (criteria.find((c) => c.id === 'medication-admin' && c.rating === 'needs_improvement')) {
        guidance.push('the Six Rights of medication administration under direct supervision');
      }
      if (criteria.find((c) => c.id === 'leadership' && c.rating === 'needs_improvement')) {
        guidance.push('prioritization, safe delegation, and decisive clinical judgment');
      }
      if (criteria.find((c) => c.id === 'communication' && c.rating === 'needs_improvement')) {
        guidance.push('structured SBAR handoff communication');
      }
      if (criteria.find((c) => c.id === 'documentation' && c.rating === 'needs_improvement')) {
        guidance.push('timely, objective EHR charting');
      }
      parts.push(
        `Priority coaching focus (${improveSkills.join(', ')}): reinforce ${
          guidance.length > 0 ? guidance.join(', and ') : 'core procedural checklists with the preceptor'
        }.`,
      );
    }
    return parts.join(' ');
  }

  const parts: string[] = [];
  if (totalScore >= 90) {
    parts.push(`حقق ${name} أداءً إكلينيكياً وإدارياً متميزاً بنسبة (${totalScore}%) يعكس التزاماً عالياً بالمعايير التمريضية المهنية.`);
  } else if (totalScore >= 75) {
    parts.push(`أظهر ${name} مستوىً إكلينيكياً جيداً بنسبة (${totalScore}%) مع قابلية واضحة للتطوير في بعض الجوانب التطبيقية.`);
  } else {
    parts.push(`حصل ${name} على درجة (${totalScore}%)، ويُوصى بخطة تدريب إشرافية مكثفة قبل المناوبة القادمة.`);
  }

  if (excellentSkills.length > 0) {
    parts.push(`نقاط القوة البارزة: التميز في (${excellentSkills.join('، ')}).`);
  }
  if (satisfactorySkills.length > 0) {
    parts.push(`مهارات بمستوى مرضي قابلة للارتقاء: (${satisfactorySkills.join('، ')}) عبر الممارسة المنتظمة.`);
  }
  if (improveSkills.length > 0) {
    const guidance: string[] = [];
    if (criteria.find((c) => c.id === 'patient-safety' && c.rating === 'needs_improvement')) {
      guidance.push('مراجعة التحقق الثنائي من هوية المريض وإجراءات مكافحة العدوى');
    }
    if (criteria.find((c) => c.id === 'medication-admin' && c.rating === 'needs_improvement')) {
      guidance.push('تطبيق الحقوق الستة لإعطاء الدواء تحت إشراف مباشر');
    }
    if (criteria.find((c) => c.id === 'leadership' && c.rating === 'needs_improvement')) {
      guidance.push('التدرب على ترتيب الأولويات السريرية والتفويض الآمن واتخاذ القرار');
    }
    if (criteria.find((c) => c.id === 'communication' && c.rating === 'needs_improvement')) {
      guidance.push('تطبيق نموذج SBAR أثناء تسليم المناوبة والتواصل العلاجي');
    }
    if (criteria.find((c) => c.id === 'documentation' && c.rating === 'needs_improvement')) {
      guidance.push('التوثيق التمريضي الفوري والدقيق للعلامات الحيوية والتدخلات');
    }
    parts.push(
      `أولويات التحسين الفورية (${improveSkills.join('، ')}): يُنصح بالتركيز على ${
        guidance.length > 0 ? guidance.join('، و') : 'مراجعة الخطوات الإجرائية مع المشرف'
      }.`,
    );
  }
  return parts.join(' ');
}

export function ClinicalRubricEvaluator({ language }: ClinicalRubricEvaluatorProps) {
  const t = UI_COPY[language];
  const presets = STUDENT_PRESETS_BY_LANG[language];

  const [studentName, setStudentName] = useState<string>(
    language === 'ar' ? 'نورة عبد الله القحطاني' : 'Noura Abdullah Al-Qahtani',
  );
  const [studentId, setStudentId] = useState<string>('NUR-442089');
  const [clinicalUnit, setClinicalUnit] = useState<string>(
    language === 'ar' ? 'قسم الباطنية والقيادة التمريضية' : 'Medical-Surgical & Leadership Unit',
  );
  const [criteria, setCriteria] = useState<RubricCriterion[]>(INITIAL_RUBRIC_CRITERIA);
  const [customFeedback, setCustomFeedback] = useState<string | null>(null);
  const [copiedReport, setCopiedReport] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [history, setHistory] = useState<SavedEvaluation[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_SAVED_EVALUATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  // Keep default name/unit synced cleanly on language switch if untouched
  useEffect(() => {
    if (studentName === 'نورة عبد الله القحطاني' && language === 'en') {
      setStudentName('Noura Abdullah Al-Qahtani');
    } else if (studentName === 'Noura Abdullah Al-Qahtani' && language === 'ar') {
      setStudentName('نورة عبد الله القحطاني');
    }
    if (clinicalUnit === 'قسم الباطنية والقيادة التمريضية' && language === 'en') {
      setClinicalUnit('Medical-Surgical & Leadership Unit');
    } else if (clinicalUnit === 'Medical-Surgical & Leadership Unit' && language === 'ar') {
      setClinicalUnit('قسم الباطنية والقيادة التمريضية');
    }
    setCustomFeedback(null);
  }, [language]);

  const { totalScore, gradeLabel } = useMemo(
    () => computeScoreAndGrade(criteria, language),
    [criteria, language],
  );

  const autoFeedback = useMemo(
    () => buildSmartFeedback(studentName, criteria, totalScore, language),
    [studentName, criteria, totalScore, language],
  );

  const displayedFeedback = customFeedback !== null ? customFeedback : autoFeedback;

  function handleRatingChange(criterionId: string, rating: RubricRating) {
    setCustomFeedback(null);
    setCriteria((prev) => prev.map((c) => (c.id === criterionId ? { ...c, rating } : c)));
  }

  function handleLoadPreset(preset: (typeof presets)[number]) {
    setValidationError(null);
    setCustomFeedback(null);
    setStudentName(preset.studentName);
    setStudentId(preset.studentId);
    setClinicalUnit(preset.clinicalUnit);
    setCriteria((prev) =>
      prev.map((c) => ({
        ...c,
        rating: preset.ratings[c.id] || 'satisfactory',
      })),
    );
  }

  function handleResetForm() {
    setValidationError(null);
    setCustomFeedback(null);
    setStudentName('');
    setStudentId('');
    setCriteria(INITIAL_RUBRIC_CRITERIA.map((c) => ({ ...c, rating: 'satisfactory' })));
  }

  function handleSaveEvaluation() {
    if (!studentName.trim()) {
      setValidationError(t.errors.missingStudentName);
      return;
    }
    setValidationError(null);

    const record: SavedEvaluation = {
      id: `eval-${Date.now()}`,
      studentName: studentName.trim(),
      studentId: studentId.trim() || '-',
      clinicalUnit: clinicalUnit.trim() || '-',
      date: new Date().toISOString().slice(0, 10),
      totalScore,
      gradeLabel,
      criteria: criteria.map((c) => ({ ...c })),
      feedback: displayedFeedback,
    };

    setHistory((prev) => [record, ...prev]);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  function handleDeleteHistory(id: string) {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleCopyReport() {
    const reportText = [
      `${t.rubricTitle}`,
      `${t.studentNameLabel}: ${studentName || '-'} | ${t.studentIdLabel}: ${studentId || '-'}`,
      `${t.clinicalUnitLabel}: ${clinicalUnit}`,
      `${t.scoreCardTitle}: ${totalScore}% (${gradeLabel})`,
      `\n${criteria
        .map(
          (c) =>
            `- ${getCriterionName(c.id, language)} (${c.weight}%): ${t.ratingLabels[c.rating]}`,
        )
        .join('\n')}`,
      `\n${t.feedbackLabel}:\n${displayedFeedback}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(reportText);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2200);
    } catch {
      setValidationError(t.errors.clipboardFailed);
    }
  }

  function getScoreColorClasses(score: number): string {
    if (score >= 90) {
      return 'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200';
    }
    if (score >= 70) {
      return 'border-teal-200 bg-teal-50/70 text-[#0F2942] dark:border-teal-900/60 dark:bg-teal-950/35 dark:text-teal-200';
    }
    return 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200';
  }

  const ratingOrder: RubricRating[] = ['excellent', 'satisfactory', 'needs_improvement'];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 print:block">
      {/* Rubric Matrix */}
      <section className="no-print lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0F1B2D]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <ClipboardCheck className="h-5 w-5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#0F2942] dark:text-white">
                  {t.rubricTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.rubricSubtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.studentId}
                  type="button"
                  onClick={() => handleLoadPreset(preset)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0D9488] hover:text-[#0F2942] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Student Info Inputs */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="student-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.studentNameLabel}
              </label>
              <input
                id="student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={t.studentNamePlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="student-id"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.studentIdLabel}
              </label>
              <input
                id="student-id"
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder={t.studentIdPlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="clinical-unit"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.clinicalUnitLabel}
              </label>
              <input
                id="clinical-unit"
                type="text"
                value={clinicalUnit}
                onChange={(e) => setClinicalUnit(e.target.value)}
                placeholder={t.clinicalUnitPlaceholder}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {validationError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {/* 5 Criteria Rows */}
          <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {criteria.map((criterion) => {
              const name = getCriterionName(criterion.id, language);
              const desc = getCriterionDesc(criterion.id, language);

              return (
                <div
                  key={criterion.id}
                  className="flex flex-col justify-between gap-4 p-4 sm:p-5 lg:flex-row lg:items-center"
                >
                  <div className="max-w-lg">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-[#0F2942] dark:text-white">
                        {name}
                      </h3>
                      <span className="font-mono text-xs font-medium text-[#0D9488] tabular-nums dark:text-teal-400">
                        ({criterion.weight}%)
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {desc}
                    </p>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label={name}
                    className="grid shrink-0 grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
                  >
                    {ratingOrder.map((ratingVal) => {
                      const active = criterion.rating === ratingVal;
                      let activeStyle =
                        'bg-white text-[#0F2942] shadow-xs dark:bg-[#0D9488] dark:text-white';
                      if (active && ratingVal === 'excellent') {
                        activeStyle =
                          'bg-emerald-600 text-white shadow-xs dark:bg-emerald-600 dark:text-white';
                      } else if (active && ratingVal === 'satisfactory') {
                        activeStyle =
                          'bg-[#0F2942] text-white shadow-xs dark:bg-[#0D9488] dark:text-white';
                      } else if (active && ratingVal === 'needs_improvement') {
                        activeStyle =
                          'bg-amber-600 text-white shadow-xs dark:bg-amber-600 dark:text-white';
                      }

                      return (
                        <button
                          key={ratingVal}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleRatingChange(criterion.id, ratingVal)}
                          className={`h-9 rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? activeStyle
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          {t.ratingLabels[ratingVal]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feedback Editor & Actions */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="feedback-box"
                className="text-sm font-bold text-[#0F2942] dark:text-white"
              >
                {t.feedbackLabel}
              </label>
              {customFeedback !== null && (
                <button
                  type="button"
                  onClick={() => setCustomFeedback(null)}
                  className="text-xs font-medium text-[#0D9488] hover:underline dark:text-teal-400"
                >
                  {t.restoreAutoFeedback}
                </button>
              )}
            </div>
            <textarea
              id="feedback-box"
              rows={4}
              value={displayedFeedback}
              onChange={(e) => setCustomFeedback(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-800 focus:border-[#0D9488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.resetFormBtn}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                {copiedReport ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{t.copiedReportBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{t.copyReportBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Printer className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
                <span>{t.printPdfBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveEvaluation}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0D9488] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] whitespace-nowrap"
              >
                {savedNotice ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.savedEvalBtn}</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>{t.saveEvalBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Score Summary & History */}
      <aside className="no-print space-y-6 lg:col-span-4">
        <div className={`rounded-2xl border p-6 shadow-xs ${getScoreColorClasses(totalScore)}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">{t.scoreCardTitle}</span>
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-mono text-4xl font-extrabold tabular-nums">{totalScore}%</span>
            <span className="font-display text-lg font-bold">· {gradeLabel}</span>
          </div>
          <p className="mt-2 text-xs opacity-90">
            {t.studentSummaryPrefix} {studentName.trim() || t.noNameFallback} · {clinicalUnit}
          </p>

          <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-current transition-all duration-300"
              style={{ width: `${totalScore}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F1B2D]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4.5 w-4.5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#0F2942] dark:text-white">
                {t.historyTitle}
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {history.length}
            </span>
          </div>

          {history.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{t.historyEmpty}</p>
          ) : (
            <div className="mt-4 space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#0F2942] dark:text-white">{item.studentName}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.clinicalUnit} · <span className="font-mono tabular-nums">{item.date}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold tabular-nums text-[#0D9488] dark:text-teal-400">
                        {item.totalScore}%
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteHistory(item.id)}
                        aria-label={item.studentName}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.feedback}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Formal Printable Academic Evaluation Sheet (visible only in print / Save as PDF) */}
      <div className="print-only hidden w-full bg-white p-6 text-slate-900 lg:col-span-12">
        <div className="border-b-2 border-[#0F2942] pb-4">
          <p className="text-xs font-semibold text-[#0D9488]">{t.brandTitle}</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2942]">{t.printReportHeader}</h2>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-slate-300 p-4 text-sm">
          <div>
            <span className="font-semibold text-slate-600">{t.studentNameLabel}: </span>
            <span className="font-bold text-slate-900">{studentName.trim() || t.noNameFallback}</span>
          </div>
          <div>
            <span className="font-semibold text-slate-600">{t.studentIdLabel}: </span>
            <span className="font-mono font-semibold text-slate-900">{studentId.trim() || '-'}</span>
          </div>
          <div>
            <span className="font-semibold text-slate-600">{t.clinicalUnitLabel}: </span>
            <span className="font-semibold text-slate-900">{clinicalUnit.trim() || '-'}</span>
          </div>
          <div>
            <span className="font-semibold text-slate-600">{t.printDateLabel} </span>
            <span className="font-mono tabular-nums text-slate-900">{new Date().toISOString().slice(0, 10)}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-300 bg-slate-50 px-5 py-3">
          <span className="text-sm font-bold text-[#0F2942]">{t.scoreCardTitle}</span>
          <span className="font-mono text-xl font-extrabold tabular-nums text-[#0F2942]">
            {totalScore}% · {gradeLabel}
          </span>
        </div>

        <table className={`mt-5 w-full border-collapse border border-slate-300 text-sm ${language === 'ar' ? 'text-right' : 'text-left'}`}>
          <thead>
            <tr className="bg-slate-100 text-xs font-bold text-[#0F2942]">
              <th className="border border-slate-300 px-3 py-2.5">{t.printCompetencyCol}</th>
              <th className="border border-slate-300 px-3 py-2.5">{t.printWeightCol}</th>
              <th className="border border-slate-300 px-3 py-2.5">{t.printRatingCol}</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => (
              <tr key={c.id}>
                <td className="border border-slate-300 px-3 py-2.5 font-medium text-slate-900">
                  {getCriterionName(c.id, language)}
                </td>
                <td className="border border-slate-300 px-3 py-2.5 font-mono tabular-nums text-slate-700">
                  {c.weight}%
                </td>
                <td className="border border-slate-300 px-3 py-2.5 font-semibold text-slate-900">
                  {t.ratingLabels[c.rating]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 rounded-xl border border-slate-300 p-4">
          <p className="text-xs font-bold text-[#0F2942]">{t.feedbackLabel}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">{displayedFeedback}</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-10 pt-4 text-xs text-slate-700">
          <div className="border-t border-slate-400 pt-2">
            <p className="font-semibold">{t.printSignatureInstructor}</p>
          </div>
          <div className="border-t border-slate-400 pt-2">
            <p className="font-semibold">{t.printSignatureStudent}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
