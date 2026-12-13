import React, { useState } from 'react';
import { Volume2, Compass, Lightbulb, Trophy, X } from 'lucide-react';
import { Language } from '../types/game';
import { t } from '../data/i18n';
import { speakText, stopSpeaking, soundEngine } from '../utils/audio';

interface TutorialModalProps {
  lang: Language;
  onComplete: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ lang, onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: Compass,
      title: t(lang, 'tutorialStep1Title'),
      body: t(lang, 'tutorialStep1Body'),
      demoText: lang === 'id' ? 'Rimba Zamrud · Laguna Karang · Benteng Langit · Observatorium' : 'Emerald Jungle · Coral Lagoon · Sky Citadel · Observatory',
    },
    {
      icon: Lightbulb,
      title: t(lang, 'tutorialStep2Title'),
      body: t(lang, 'tutorialStep2Body'),
      demoText: lang === 'id' ? 'Contoh: 24 + 18 = 42 (Tekan tombol 1–4 atau klik jawaban)' : 'Example: 24 + 18 = 42 (Press keys 1–4 or click a choice)',
    },
    {
      icon: Trophy,
      title: t(lang, 'tutorialStep3Title'),
      body: t(lang, 'tutorialStep3Body'),
      demoText: lang === 'id' ? 'Kombo ×3 · 3 Bintang · Stiker & Lencana!' : 'Combo ×3 · 3 Stars · Stickers & Badges!',
    },
  ];

  const current = steps[step];
  const Icon = current.icon;

  const handleSpeak = () => {
    soundEngine.playClick();
    speakText(`${current.title}. ${current.body}`, lang);
  };

  const handleNext = () => {
    soundEngine.playClick();
    stopSpeaking();
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    soundEngine.playClick();
    stopSpeaking();
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t(lang, 'tutorialTitle')} · {step + 1}/{steps.length}
          </p>
          <button
            onClick={handleSkip}
            aria-label={t(lang, 'skipTutorial')}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl theme-bg-primary text-white shadow-md">
            <Icon className="w-8 h-8" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">
            {current.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {current.body}
          </p>
          <div className="mt-4 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200">
            {current.demoText}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={handleSpeak}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t(lang, 'readQuestion')}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSkip}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer whitespace-nowrap"
            >
              {t(lang, 'skipTutorial')}
            </button>
            <button
              onClick={handleNext}
              className="rounded-xl theme-bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm cursor-pointer whitespace-nowrap"
            >
              {step < steps.length - 1 ? t(lang, 'tutorialNext') : t(lang, 'tutorialFinish')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
