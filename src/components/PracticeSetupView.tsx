import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Play } from 'lucide-react';
import { CambridgeStrand, GradeLevel, Language, PlayerProfile } from '../types/game';
import { GRADE_TOPIC_HIGHLIGHTS } from '../data/curriculum';
import { t } from '../data/i18n';
import { soundEngine } from '../utils/audio';

interface PracticeSetupViewProps {
  lang: Language;
  profile: PlayerProfile;
  onStartPractice: (grade: GradeLevel, strand: CambridgeStrand | 'all', count: number) => void;
  onBack: () => void;
}

const TOPICS: Array<CambridgeStrand | 'all'> = [
  'all',
  'number',
  'calculation',
  'fractions',
  'geometry',
  'measurement',
  'algebra_data',
];

export const PracticeSetupView: React.FC<PracticeSetupViewProps> = ({
  lang,
  profile,
  onStartPractice,
  onBack,
}) => {
  const initialGrade: GradeLevel =
    profile.controls.targetGrade === 'adaptive' ? 4 : profile.controls.targetGrade;
  const [grade, setGrade] = useState<GradeLevel>(initialGrade);
  const [strand, setStrand] = useState<CambridgeStrand | 'all'>('all');
  const [count, setCount] = useState<number>(15);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <button
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(lang, 'backToTitle')}</span>
        </button>

        <div className="text-center min-w-0">
          <h1 className="text-lg sm:text-xl font-bold truncate">{t(lang, 'practiceTitle')}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{t(lang, 'practiceSubtitle')}</p>
        </div>

        <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 whitespace-nowrap">
          {t(lang, 'offlineReady')}
        </span>
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1 px-4 sm:px-8 py-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm flex flex-col gap-7">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl theme-bg-primary text-white">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{t(lang, 'practiceTitle')}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t(lang, 'practiceSubtitle')}</p>
            </div>
          </div>

          {/* Grade selector */}
          <div>
            <label className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {t(lang, 'selectGrade')}
            </label>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([3, 4, 5, 6] as GradeLevel[]).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    soundEngine.playClick();
                    setGrade(g);
                  }}
                  className={`rounded-xl border py-3 px-4 text-sm font-bold transition-all cursor-pointer ${
                    grade === g
                      ? 'theme-border-primary bg-teal-50/70 dark:bg-teal-950/40 theme-text-primary ring-2 ring-teal-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {t(lang, 'gradeLabel')} {g} · Stage {g}
                </button>
              ))}
            </div>
          </div>

          {/* Topic selector */}
          <div>
            <label className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {t(lang, 'selectTopic')}
            </label>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TOPICS.map((tp) => {
                const subtext =
                  tp === 'all'
                    ? lang === 'id'
                      ? 'Gabungan seluruh 6 topik Cambridge Stage ' + grade
                      : 'Mixed drill across all 6 Cambridge Stage ' + grade + ' strands'
                    : GRADE_TOPIC_HIGHLIGHTS[grade][tp][lang];
                return (
                  <button
                    key={tp}
                    onClick={() => {
                      soundEngine.playClick();
                      setStrand(tp);
                    }}
                    className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      strand === tp
                        ? 'theme-border-primary bg-teal-50/70 dark:bg-teal-950/40 ring-2 ring-teal-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className={`text-sm font-bold ${strand === tp ? 'theme-text-primary' : 'text-slate-900 dark:text-slate-100'}`}>
                      {tp === 'all' ? t(lang, 'allTopics') : t(lang, `strand_${tp}`)}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                      {subtext}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question count */}
          <div>
            <label className="text-sm font-bold text-slate-700 dark:text-slate-200">
              {t(lang, 'selectCount')}
            </label>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[10, 15, 20, 30].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    soundEngine.playClick();
                    setCount(c);
                  }}
                  className={`flex-1 rounded-xl border py-3 text-sm font-bold tabular-nums cursor-pointer ${
                    count === c
                      ? 'theme-border-primary bg-teal-50/70 dark:bg-teal-950/40 theme-text-primary ring-2 ring-teal-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {c} {lang === 'id' ? 'Soal' : 'Questions'}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onStartPractice(grade, strand, count);
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl theme-bg-primary py-4 text-base font-bold text-white shadow-md cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{t(lang, 'startPractice')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
