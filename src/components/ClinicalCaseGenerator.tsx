import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BriefcaseMedical,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileText,
  FlaskConical,
  HeartPulse,
  Loader2,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SAMPLE_CASES_BY_LANG } from '../data/nursingSamples';
import { SPECIALTY_OPTIONS, UI_COPY } from '../i18n/translations';
import type { ClinicalCase, Language, SpecialtyId } from '../types/nursing';

interface ClinicalCaseGeneratorProps {
  language: Language;
}

function formatCaseForCopy(c: ClinicalCase, language: Language): string {
  const t = UI_COPY[language];
  const specLabel = SPECIALTY_OPTIONS.find((s) => s.id === c.specialtyId)?.[language] || c.specialtyId;
  const metricsText = c.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ');
  const indicatorsText = c.indicators
    .map((l) => `- ${l.testName}: ${l.value} (${l.normalRange}) [${t.flagLabels[l.flag]}]`)
    .join('\n');
  const diagText = c.diagnoses
    .map(
      (n, idx) =>
        `${idx + 1}. [${n.code}] ${n.diagnosis} (${t.priorityLabel} ${t.priorityLabels[n.priority]})\n   ${t.relatedToLabel} ${n.relatedTo}\n   ${t.evidencedByLabel} ${n.evidencedBy}`,
    )
    .join('\n');
  const intText = c.interventions
    .map(
      (i, idx) =>
        `${idx + 1}. ${i.title}\n   ${i.action}\n   ${t.rationaleLabel} ${i.rationale}\n   ${t.outcomeLabel} ${i.expectedOutcome}`,
    )
    .join('\n');

  return [
    `${c.title}`,
    `${specLabel} · ${c.subjectProfile.unit}`,
    `${c.subjectProfile.name} (${c.subjectProfile.roleOrAge})`,
    `${c.isAdministrative ? t.chiefIssueAdmin : t.chiefIssueClinical} ${c.subjectProfile.chiefIssue}`,
    `\n${c.scenarioSummary}`,
    `\n${c.isAdministrative ? t.historyTitleAdmin : t.historyTitleClinical}:\n${c.backgroundHistory.map((h) => `- ${h}`).join('\n')}`,
    `\n${c.isAdministrative ? t.metricsTitleAdmin : t.metricsTitleClinical}:\n${metricsText}`,
    `\n${c.isAdministrative ? t.indicatorsTitleAdmin : t.indicatorsTitleClinical}:\n${indicatorsText}`,
    `\n${c.isAdministrative ? t.diagnosesTitleAdmin : t.diagnosesTitleClinical}:\n${diagText}`,
    `\n${c.isAdministrative ? t.interventionsTitleAdmin : t.interventionsTitleClinical}:\n${intText}`,
  ].join('\n');
}

export function ClinicalCaseGenerator({ language }: ClinicalCaseGeneratorProps) {
  const t = UI_COPY[language];
  const samples = SAMPLE_CASES_BY_LANG[language];

  const [specialtyId, setSpecialtyId] = useState<SpecialtyId>('med_surg');
  const [diagnosisInput, setDiagnosisInput] = useState<string>(samples[0].title);
  const [currentCase, setCurrentCase] = useState<ClinicalCase>(samples[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync sample case & prompt text when user toggles language (unless viewing a custom AI case)
  useEffect(() => {
    const langSamples = SAMPLE_CASES_BY_LANG[language];
    if (currentCase.generatedBy === 'sample') {
      const matched =
        langSamples.find((s) => s.specialtyId === currentCase.specialtyId) || langSamples[0];
      setCurrentCase(matched);
      setSpecialtyId(matched.specialtyId);
      setDiagnosisInput(matched.title);
    }
    setErrorMsg(null);
  }, [language]);

  const selectedSpecialtyObj = SPECIALTY_OPTIONS.find((s) => s.id === specialtyId) || SPECIALTY_OPTIONS[0];
  const isAdminSelected = Boolean(selectedSpecialtyObj.isAdministrative);

  async function handleGenerateCase(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = diagnosisInput.trim();
    if (!trimmed) {
      setErrorMsg(t.errors.missingDiagnosis);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/generate-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          specialtyId,
          specialtyName: selectedSpecialtyObj[language],
          isAdministrative: isAdminSelected,
          diagnosis: trimmed,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Error generating case');
      }

      setCurrentCase(data as ClinicalCase);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setIsLoading(false);
    }
  }

  function handleLoadSample(sample: ClinicalCase) {
    setErrorMsg(null);
    setSpecialtyId(sample.specialtyId);
    setDiagnosisInput(sample.title);
    setCurrentCase(sample);
  }

  function handleLoadBestMatchingSample() {
    const matched =
      samples.find((s) => s.specialtyId === specialtyId) ||
      (isAdminSelected ? samples.find((s) => s.isAdministrative) : samples[0]) ||
      samples[0];
    handleLoadSample(matched);
  }

  async function handleCopyCase() {
    try {
      await navigator.clipboard.writeText(formatCaseForCopy(currentCase, language));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setErrorMsg(t.errors.clipboardFailed);
    }
  }

  function renderFlag(flag: 'normal' | 'high' | 'low' | 'critical') {
    const label = t.flagLabels[flag] || flag;
    if (flag === 'critical') {
      return (
        <span className="inline-flex items-center gap-1 font-medium text-rose-700 dark:text-rose-400">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    if (flag === 'high' || flag === 'low') {
      return (
        <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  const caseSpecLabel =
    SPECIALTY_OPTIONS.find((s) => s.id === currentCase.specialtyId)?.[language] || currentCase.specialtyId;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Control Deck */}
      <aside className="lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F1B2D]">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 dark:border-slate-800">
            {isAdminSelected ? (
              <BriefcaseMedical className="h-5 w-5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
            ) : (
              <HeartPulse className="h-5 w-5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
            )}
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-white">
              {t.caseConfigTitle}
            </h2>
          </div>

          <form onSubmit={handleGenerateCase} className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="specialty-select"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.specialtyLabel}
              </label>
              <select
                id="specialty-select"
                value={specialtyId}
                onChange={(e) => {
                  const nextId = e.target.value as SpecialtyId;
                  setSpecialtyId(nextId);
                  const matchingSample = samples.find((s) => s.specialtyId === nextId);
                  if (matchingSample) {
                    setDiagnosisInput(matchingSample.title);
                  } else if (nextId === 'nursing_admin') {
                    setDiagnosisInput(
                      language === 'ar'
                        ? 'ارتفاع معدل دوران الممرضين ونقص التغطية في المناوبات الليلية'
                        : 'High ICU nurse turnover and mandatory overtime staffing crisis',
                    );
                  }
                }}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 transition-colors focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {SPECIALTY_OPTIONS.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec[language]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="diagnosis-input"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.casePromptLabel}
              </label>
              <textarea
                id="diagnosis-input"
                rows={4}
                value={diagnosisInput}
                onChange={(e) => setDiagnosisInput(e.target.value)}
                placeholder={isAdminSelected ? t.casePromptPlaceholderAdmin : t.casePromptPlaceholderClinical}
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                  <span>{t.generatingCaseBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>{t.generateCaseBtn}</span>
                </>
              )}
            </button>
          </form>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 space-y-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={handleLoadBestMatchingSample}
                className="inline-flex w-full items-center justify-center rounded-lg border border-rose-300 bg-white px-3 py-1.5 font-semibold text-rose-900 transition-colors hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100 dark:hover:bg-rose-900/60"
              >
                {t.errors.loadSampleInstead}
              </button>
            </div>
          )}

          {/* Ready Sample Scenarios */}
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.readySamplesTitle}
            </p>
            <div className="space-y-2">
              {samples.map((sample) => {
                const isActive = currentCase.id === sample.id;
                const sampleSpec =
                  SPECIALTY_OPTIONS.find((s) => s.id === sample.specialtyId)?.[language] || sample.specialtyId;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleLoadSample(sample)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                      language === 'ar' ? 'text-right' : 'text-left'
                    } ${
                      isActive
                        ? 'border-[#0D9488] bg-teal-50/70 font-semibold text-[#0F2942] dark:border-teal-500 dark:bg-teal-950/40 dark:text-white'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">{sample.title}</span>
                    <span className="shrink-0 text-[11px] font-medium text-[#0D9488] dark:text-teal-400">
                      {sampleSpec}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Scenario Stage */}
      <section className="lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0F1B2D]">
          {/* Header & Copy */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#0D9488] dark:text-teal-400">{caseSpecLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{currentCase.isAdministrative ? t.adminTypeTag : t.clinicalTypeTag}</span>
                <span aria-hidden="true">·</span>
                <span>{currentCase.generatedBy === 'ai' ? t.aiTag : t.sampleTag}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F2942] sm:text-2xl dark:text-white">
                {currentCase.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleCopyCase}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{t.copiedCaseBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.copyCaseBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* Profile & History */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0F2942] dark:text-white">
                <UserRound className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
                <span>{currentCase.isAdministrative ? t.profileTitleAdmin : t.profileTitleClinical}</span>
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {currentCase.subjectProfile.name} · {currentCase.subjectProfile.roleOrAge} ·{' '}
                {currentCase.subjectProfile.unit}
              </p>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                <strong className="font-semibold text-slate-800 dark:text-slate-100">
                  {currentCase.isAdministrative ? t.chiefIssueAdmin : t.chiefIssueClinical}
                </strong>{' '}
                {currentCase.subjectProfile.chiefIssue}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {currentCase.scenarioSummary}
              </p>
            </div>

            <div
              className={`border-t border-slate-100 pt-4 md:border-t-0 md:pt-0 dark:border-slate-800 ${
                language === 'ar' ? 'md:border-r md:pr-6' : 'md:border-l md:pl-6'
              }`}
            >
              <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0F2942] dark:text-white">
                <FileText className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
                <span>{currentCase.isAdministrative ? t.historyTitleAdmin : t.historyTitleClinical}</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {currentCase.backgroundHistory.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vital Signs / Admin KPIs */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0F2942] dark:text-white">
              <Activity className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
              <span>{currentCase.isAdministrative ? t.metricsTitleAdmin : t.metricsTitleClinical}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {currentCase.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0F2942] dark:text-slate-100">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Lab Results / Operational Indicators Table */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0F2942] dark:text-white">
              <FlaskConical className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
              <span>{currentCase.isAdministrative ? t.indicatorsTitleAdmin : t.indicatorsTitleClinical}</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className={`w-full text-sm ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-900/80 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3">
                      {currentCase.isAdministrative ? t.colTestAdmin : t.colTestClinical}
                    </th>
                    <th className="px-4 py-3">{t.colValue}</th>
                    <th className="px-4 py-3">
                      {currentCase.isAdministrative ? t.colNormalAdmin : t.colNormalClinical}
                    </th>
                    <th className="px-4 py-3">{t.colStatus}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {currentCase.indicators.map((ind, idx) => (
                    <tr key={idx} className="bg-white dark:bg-[#0F1B2D]">
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{ind.testName}</td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#0F2942] dark:text-teal-300">
                        {ind.value}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        {ind.normalRange}
                      </td>
                      <td className="px-4 py-3 text-xs">{renderFlag(ind.flag)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Diagnoses (NANDA / Management Root Causes) */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0F2942] dark:text-white">
              <ClipboardList className="h-4 w-4 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
              <span>{currentCase.isAdministrative ? t.diagnosesTitleAdmin : t.diagnosesTitleClinical}</span>
            </div>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {currentCase.diagnoses.map((diag, idx) => (
                <div key={idx} className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#0F2942] dark:text-white">
                      {idx + 1}. {diag.diagnosis}
                    </h4>
                    <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                      {currentCase.isAdministrative ? t.codeLabelAdmin : t.codeLabelClinical} {diag.code} ·{' '}
                      {t.priorityLabel} {t.priorityLabels[diag.priority]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    <strong className="font-semibold text-slate-800 dark:text-slate-200">{t.relatedToLabel}</strong>{' '}
                    {diag.relatedTo}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    <strong className="font-semibold text-slate-800 dark:text-slate-200">
                      {t.evidencedByLabel}
                    </strong>{' '}
                    {diag.evidencedBy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interventions / Solutions */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <h4 className="mb-4 font-display text-sm font-bold text-[#0F2942] dark:text-white">
              {currentCase.isAdministrative ? t.interventionsTitleAdmin : t.interventionsTitleClinical}
            </h4>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {currentCase.interventions.map((intervention, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <p className="font-display text-sm font-bold text-[#0F2942] dark:text-white">
                    {idx + 1}. {intervention.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {intervention.action}
                  </p>
                  <div className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    <p>
                      <strong className="text-[#0D9488] dark:text-teal-400">{t.rationaleLabel}</strong>{' '}
                      {intervention.rationale}
                    </p>
                    <p className="mt-1">
                      <strong className="text-[#0F2942] dark:text-slate-200">{t.outcomeLabel}</strong>{' '}
                      {intervention.expectedOutcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
