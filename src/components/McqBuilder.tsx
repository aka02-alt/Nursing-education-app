import {
  AlertCircle,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SAMPLE_MCQ_BY_LANG } from '../data/nursingSamples';
import { DIFFICULTY_OPTIONS, SPECIALTY_OPTIONS, UI_COPY } from '../i18n/translations';
import type { DifficultyId, Language, McqQuestion, McqSet, SpecialtyId } from '../types/nursing';

interface McqBuilderProps {
  language: Language;
}

function formatMcqsForCopy(mcqSet: McqSet, language: Language): string {
  const t = UI_COPY[language];
  const diffLabel = DIFFICULTY_OPTIONS.find((d) => d.id === mcqSet.difficultyId)?.[language] || mcqSet.difficultyId;
  const specLabel = SPECIALTY_OPTIONS.find((s) => s.id === mcqSet.specialtyId)?.[language] || mcqSet.specialtyId;
  const header = `${t.nclexBadge}\n${t.mcqTopicLabel}: ${mcqSet.topic}\n${t.specialtyLabel}: ${specLabel}\n${t.difficultyPrefix} ${diffLabel}\n${'='.repeat(40)}\n`;

  const body = mcqSet.questions
    .map((q, idx) => {
      const optionsText = q.options
        .map((opt, oIdx) => `   ${t.optionLetters[oIdx] || oIdx + 1}) ${opt}`)
        .join('\n');
      const correctLetter = t.optionLetters[q.correctIndex] || String(q.correctIndex + 1);
      return `${t.questionPrefix} ${idx + 1}: ${q.stem}\n${optionsText}\n${t.rationaleHeader} (${correctLetter}): ${q.options[q.correctIndex]}\n${t.rationaleLabel} ${q.rationale}`;
    })
    .join('\n\n');
  return `${header}\n${body}`;
}

export function McqBuilder({ language }: McqBuilderProps) {
  const t = UI_COPY[language];
  const langSamples = SAMPLE_MCQ_BY_LANG[language];

  const [specialtyId, setSpecialtyId] = useState<SpecialtyId>('med_surg');
  const [difficultyId, setDifficultyId] = useState<DifficultyId>('critical_thinking');
  const [topic, setTopic] = useState<string>(langSamples.critical_thinking.topic);
  const [questionCount, setQuestionCount] = useState<number>(4);
  const [mcqSet, setMcqSet] = useState<McqSet>(langSamples.critical_thinking);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const samplesForLang = SAMPLE_MCQ_BY_LANG[language];
    if (mcqSet.generatedBy === 'sample') {
      const matched = samplesForLang[mcqSet.difficultyId] || samplesForLang.critical_thinking;
      setMcqSet(matched);
      setTopic(matched.topic);
      setSpecialtyId(matched.specialtyId);
      setDifficultyId(matched.difficultyId);
      setSelectedAnswers({});
    }
    setErrorMsg(null);
  }, [language]);

  const selectedSpec = SPECIALTY_OPTIONS.find((s) => s.id === specialtyId) || SPECIALTY_OPTIONS[0];
  const selectedDiff = DIFFICULTY_OPTIONS.find((d) => d.id === difficultyId) || DIFFICULTY_OPTIONS[2];

  async function handleGenerateMcq(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = topic.trim();
    if (!trimmed) {
      setErrorMsg(t.errors.missingTopic);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/generate-mcq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          topic: trimmed,
          specialtyId,
          specialtyName: selectedSpec[language],
          difficultyId,
          difficultyLabel: selectedDiff[language],
          count: questionCount,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Error generating MCQs');
      }

      setMcqSet(data as McqSet);
      setSelectedAnswers({});
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setIsLoading(false);
    }
  }

  function handleLoadSampleSet(level: DifficultyId) {
    const sample = langSamples[level];
    if (sample) {
      setDifficultyId(level);
      setSpecialtyId(sample.specialtyId);
      setTopic(sample.topic);
      setMcqSet(sample);
      setSelectedAnswers({});
      setErrorMsg(null);
    }
  }

  async function handleCopyAll() {
    try {
      await navigator.clipboard.writeText(formatMcqsForCopy(mcqSet, language));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2200);
    } catch {
      setErrorMsg(t.errors.clipboardFailed);
    }
  }

  async function handleCopySingle(q: McqQuestion, index: number) {
    try {
      const optionsText = q.options
        .map((opt, oIdx) => `${t.optionLetters[oIdx] || oIdx + 1}) ${opt}`)
        .join('\n');
      const text = `${t.questionPrefix} ${index + 1}: ${q.stem}\n${optionsText}\n${t.rationaleHeader}: ${q.options[q.correctIndex]}\n${t.rationaleLabel} ${q.rationale}`;
      await navigator.clipboard.writeText(text);
      setCopiedId(q.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setErrorMsg(t.errors.clipboardFailed);
    }
  }

  const activeSpecLabel = SPECIALTY_OPTIONS.find((s) => s.id === mcqSet.specialtyId)?.[language] || '';
  const activeDiffLabel = DIFFICULTY_OPTIONS.find((d) => d.id === mcqSet.difficultyId)?.[language] || '';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Control Deck */}
      <aside className="lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0F1B2D]">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 dark:border-slate-800">
            <HelpCircle className="h-5 w-5 text-[#0D9488] dark:text-teal-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-white">
              {t.mcqConfigTitle}
            </h2>
          </div>

          <form onSubmit={handleGenerateMcq} className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="mcq-specialty"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.specialtyLabel}
              </label>
              <select
                id="mcq-specialty"
                value={specialtyId}
                onChange={(e) => setSpecialtyId(e.target.value as SpecialtyId)}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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
                htmlFor="mcq-topic"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.mcqTopicLabel}
              </label>
              <textarea
                id="mcq-topic"
                rows={3}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={t.mcqTopicPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t.mcqDifficultyLabel}
              </span>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
                {DIFFICULTY_OPTIONS.map((level) => {
                  const active = difficultyId === level.id;
                  return (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setDifficultyId(level.id)}
                      className={`h-9 rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white text-[#0F2942] shadow-xs dark:bg-[#0D9488] dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {level[language]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="mcq-count"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {t.mcqCountLabel}
              </label>
              <select
                id="mcq-count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value={3}>3 {t.questionsUnit}</option>
                <option value={4}>4 {t.questionsUnit}</option>
                <option value={5}>5 {t.questionsUnit}</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                  <span>{t.generatingMcqBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>{t.generateMcqBtn}</span>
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
                onClick={() => handleLoadSampleSet(difficultyId)}
                className="inline-flex w-full items-center justify-center rounded-lg border border-rose-300 bg-white px-3 py-1.5 font-semibold text-rose-900 transition-colors hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100 dark:hover:bg-rose-900/60"
              >
                {t.errors.loadSampleInstead}
              </button>
            </div>
          )}

          {/* Ready Exam Samples */}
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.mcqReadySamplesTitle}
            </p>
            <div className="space-y-2">
              {DIFFICULTY_OPTIONS.map((level) => {
                const sample = langSamples[level.id];
                const isSelected = mcqSet.id === sample?.id;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => handleLoadSampleSet(level.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                      language === 'ar' ? 'text-right' : 'text-left'
                    } ${
                      isSelected
                        ? 'border-[#0D9488] bg-teal-50/70 font-semibold text-[#0F2942] dark:border-teal-500 dark:bg-teal-950/40 dark:text-white'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">{sample?.topic}</span>
                    <span className="shrink-0 text-[11px] font-semibold text-[#0D9488] dark:text-teal-400">
                      {level[language]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Questions Stage */}
      <section className="lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#0F1B2D]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#0D9488] dark:text-teal-400">{t.nclexBadge}</span>
                <span aria-hidden="true">·</span>
                <span>{activeSpecLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.difficultyPrefix} {activeDiffLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {mcqSet.questions.length} {t.questionsUnit}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F2942] dark:text-white">
                {mcqSet.topic}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowAllAnswers((prev) => !prev)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
              >
                {showAllAnswers ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>{t.hideAnswersBtn}</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{t.showAnswersBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2942] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#163A5C] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] whitespace-nowrap"
              >
                {copiedAll ? (
                  <>
                    <Check className="h-4 w-4 text-teal-200" aria-hidden="true" />
                    <span>{t.copiedExamBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{t.copyExamBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {mcqSet.questions.map((question, qIndex) => {
              const chosen = selectedAnswers[question.id];
              const revealRationale = showAllAnswers || chosen !== undefined;

              return (
                <article
                  key={question.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/40 p-5 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-[#0D9488] dark:text-teal-400">
                        {t.questionPrefix} {qIndex + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{question.clinicalDomain}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopySingle(question, qIndex)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0D9488] dark:text-slate-400 dark:hover:text-teal-400 whitespace-nowrap"
                    >
                      {copiedId === question.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>{t.copiedSingleBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.copySingleBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 text-base font-semibold leading-relaxed text-[#0F2942] dark:text-white">
                    {question.stem}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    {question.options.map((option, optIdx) => {
                      const isCorrect = optIdx === question.correctIndex;
                      const isSelected = chosen === optIdx;
                      const showCorrectStyle = revealRationale && isCorrect;
                      const showWrongStyle = !showAllAnswers && isSelected && !isCorrect;

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [question.id]: optIdx,
                            }))
                          }
                          className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                            language === 'ar' ? 'text-right' : 'text-left'
                          } ${
                            showCorrectStyle
                              ? 'border-emerald-500/70 bg-emerald-50/80 font-semibold text-emerald-950 dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showWrongStyle
                                ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-100'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0F1B2D] dark:text-slate-200 dark:hover:border-slate-700'
                          }`}
                        >
                          <span className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-bold text-[#0D9488] dark:text-teal-400">
                              {t.optionLetters[optIdx] || optIdx + 1}.
                            </span>
                            <span>{option}</span>
                          </span>
                          {showCorrectStyle && (
                            <CheckCircle2
                              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {revealRationale && (
                    <div className="mt-4 rounded-xl border border-teal-200/80 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-700 dark:border-teal-900/60 dark:bg-teal-950/25 dark:text-slate-200">
                      <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#0F766E] dark:text-teal-300">
                        <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {t.rationaleHeader} ({t.optionLetters[question.correctIndex]}):
                        </span>
                      </div>
                      <p>{question.rationale}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
