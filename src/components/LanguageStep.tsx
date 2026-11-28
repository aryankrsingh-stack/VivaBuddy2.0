import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Hash,
  Loader2,
  AlertCircle,
  Check,
  Volume2,
} from 'lucide-react';
import { VivaLanguage } from '../types/viva';

const MIN_QUESTIONS = 1;
const MAX_QUESTIONS = 50;
const QUESTION_PRESETS = [3, 5, 10, 15, 20];

interface LanguageStepProps {
  selectedLanguage: VivaLanguage;
  questionCount: number;
  timerSeconds: number | null;
  wordCount: number;
  selectedSubjectName: string | null;
  isGenerating: boolean;
  error: string | null;
  onSelectLanguage: (lang: VivaLanguage) => void;
  onChangeQuestionCount: (count: number) => void;
  onSelectTimer: (seconds: number | null) => void;
  onBack: () => void;
  onStartExaminer: () => void;
}

const LANGUAGE_OPTIONS: Array<{
  id: VivaLanguage;
  name: string;
  voiceLabel: string;
  description: string;
  sampleQuestion: string;
}> = [
  {
    id: 'english',
    name: 'English',
    voiceLabel: 'Indian English · en-IN',
    description: 'Formal Indian university viva style in clear academic English.',
    sampleQuestion: '“What does Faraday’s second law state about induced EMF?”',
  },
  {
    id: 'hindi',
    name: 'हिन्दी',
    voiceLabel: 'Indian Hindi · hi-IN',
    description: 'Questions and feedback in natural academic Hindi (Devanagari script).',
    sampleQuestion: '“फैराडे के दूसरे नियम के अनुसार प्रेरित EMF किस पर निर्भर करता है?”',
  },
  {
    id: 'hinglish',
    name: 'Hinglish',
    voiceLabel: 'Indian English · en-IN',
    description: 'Everyday college classroom mix of Hindi and English in Roman script.',
    sampleQuestion: '“Lenz’s law mein negative sign kyun aata hai? Short mein batao.”',
  },
];

const TIMER_CHOICES: Array<{ label: string; value: number | null }> = [
  { label: 'No Timer', value: null },
  { label: '45 sec', value: 45 },
  { label: '60 sec', value: 60 },
  { label: '90 sec', value: 90 },
];

function validateQuestionCountInput(raw: string): { valid: boolean; value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: `Please enter a whole number between ${MIN_QUESTIONS} and ${MAX_QUESTIONS}.`,
    };
  }
  if (trimmed.startsWith('-')) {
    return {
      valid: false,
      value: null,
      error: 'Negative numbers are not allowed. Enter a whole number from 1 to 50.',
    };
  }
  if (trimmed.includes('.')) {
    return {
      valid: false,
      value: null,
      error: 'Decimal values are not allowed. Enter a positive whole number (e.g., 1, 5, 12).',
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: 'Invalid input. Only whole numbers between 1 and 50 are accepted.',
    };
  }
  const parsed = Number.parseInt(trimmed, 10);
  if (parsed < MIN_QUESTIONS) {
    return {
      valid: false,
      value: null,
      error: `Minimum question count is ${MIN_QUESTIONS}.`,
    };
  }
  if (parsed > MAX_QUESTIONS) {
    return {
      valid: false,
      value: null,
      error: `Maximum question count is ${MAX_QUESTIONS}.`,
    };
  }
  return { valid: true, value: parsed, error: null };
}

export function LanguageStep({
  selectedLanguage,
  questionCount,
  timerSeconds,
  wordCount,
  selectedSubjectName,
  isGenerating,
  error,
  onSelectLanguage,
  onChangeQuestionCount,
  onSelectTimer,
  onBack,
  onStartExaminer,
}: LanguageStepProps) {
  const [countInput, setCountInput] = useState<string>(String(questionCount));

  useEffect(() => {
    setCountInput(String(questionCount));
  }, [questionCount]);

  const countValidation = validateQuestionCountInput(countInput);

  const handleCountInputChange = (raw: string) => {
    setCountInput(raw);
    const check = validateQuestionCountInput(raw);
    if (check.valid && check.value !== null) {
      onChangeQuestionCount(check.value);
    }
  };

  const handlePresetClick = (preset: number) => {
    setCountInput(String(preset));
    onChangeQuestionCount(preset);
  };

  const canStart = !isGenerating && countValidation.valid;
  const activeCount = countValidation.value ?? questionCount;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6"
    >
      <div className="mb-8">
        <p className="text-xs font-medium text-[#14B8A6]">
          Step 2 of 5 · Viva Setup
          {selectedSubjectName ? ` · ${selectedSubjectName}` : ''}
          {` · ${wordCount.toLocaleString()} words loaded`}
        </p>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] text-balance">
          Choose language, question count, and pacing
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400">
          Your examiner will ask questions and give feedback in your chosen language. You are always
          free to answer in English, Hindi, or Hinglish.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-7">
        {/* Language Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = selectedLanguage === option.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectLanguage(option.id)}
                className={`relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer disabled:opacity-60 ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#2563EB]/15 shadow-lg shadow-[#2563EB]/10'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-[#F8FAFC]">
                      {option.name}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-white/20 bg-transparent text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#14B8A6]">
                    <Volume2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{option.voiceLabel}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {option.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-3.5">
                  <p className="text-[11px] font-medium text-slate-400">Sample examiner style</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {option.sampleQuestion}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Question Count (1 to 50) */}
        <div className="border-t border-white/[0.08] pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#14B8A6]">
                <Hash className="h-5 w-5" />
              </div>
              <div>
                <label htmlFor="question-count-input" className="text-sm font-semibold text-[#F8FAFC]">
                  Number of Viva Questions
                </label>
                <p className="mt-0.5 text-xs text-slate-400">
                  Enter any whole number from 1 to 50, or pick a quick preset.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  id="question-count-input"
                  type="text"
                  inputMode="numeric"
                  value={countInput}
                  disabled={isGenerating}
                  onChange={(e) => handleCountInputChange(e.target.value)}
                  aria-invalid={!countValidation.valid}
                  aria-describedby="question-count-feedback"
                  placeholder="1–50"
                  className={`w-24 rounded-xl border bg-[#101827]/85 px-3.5 py-2 text-center font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums focus:outline-none focus:ring-2 transition-colors min-h-[42px] ${
                    countValidation.valid
                      ? 'border-white/15 focus:border-[#2563EB] focus:ring-[#2563EB]/30'
                      : 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30'
                  }`}
                />

                <div
                  className="inline-flex items-center rounded-xl border border-white/10 bg-[#101827]/70 p-1"
                  role="group"
                  aria-label="Quick question count presets"
                >
                  {QUESTION_PRESETS.map((preset) => {
                    const isPresetActive = countValidation.valid && countValidation.value === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        disabled={isGenerating}
                        onClick={() => handlePresetClick(preset)}
                        className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                          isPresetActive
                            ? 'bg-[#14B8A6] text-[#101827] font-semibold'
                            : 'text-slate-400 hover:text-slate-100'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p
                id="question-count-feedback"
                role={!countValidation.valid ? 'alert' : undefined}
                className={`text-xs ${
                  countValidation.valid ? 'text-slate-400' : 'text-red-300 font-medium'
                }`}
              >
                {countValidation.valid
                  ? `Examiner will prepare exactly ${activeCount} progressive question${activeCount === 1 ? '' : 's'}.`
                  : countValidation.error}
              </p>
            </div>
          </div>
        </div>

        {/* Optional Question Timer */}
        <div className="border-t border-white/[0.08] pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-[#8B5CF6]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F8FAFC]">Optional Per-Question Timer</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Simulate exam pacing or keep it untimed. You can toggle the timer anytime during the viva.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#101827]/70 p-1 shrink-0">
              {TIMER_CHOICES.map((choice) => {
                const active = timerSeconds === choice.value;
                return (
                  <button
                    key={choice.label}
                    type="button"
                    disabled={isGenerating}
                    onClick={() => onSelectTimer(choice.value)}
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3.5 text-sm text-red-200"
          >
            <AlertCircle className="h-5 w-5 mt-0.5 shrink-0 text-red-400" />
            <div>
              <p className="font-semibold text-red-100">Could not prepare viva questions</p>
              <p className="mt-0.5 text-red-200/90">{error}</p>
            </div>
          </div>
        )}

        {/* Loading Notice */}
        {isGenerating && (
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10 px-5 py-4">
            <Loader2 className="h-5 w-5 animate-spin text-[#14B8A6] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#F8FAFC]">
                Preparing your {activeCount} progressive viva question{activeCount === 1 ? '' : 's'}...
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Reading your study notes to craft Definition, Why/How, Formula, Application, and What-if questions.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            disabled={isGenerating}
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white disabled:opacity-40 whitespace-nowrap cursor-pointer min-h-[46px]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Notes</span>
          </button>

          <button
            type="button"
            disabled={!canStart}
            onClick={onStartExaminer}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer min-h-[46px]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Preparing Examiner...</span>
              </>
            ) : (
              <>
                <span>
                  Start {activeCount}-Question Viva
                </span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
