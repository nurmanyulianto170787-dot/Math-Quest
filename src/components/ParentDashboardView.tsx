import React, { useMemo, useState } from 'react';
import { ArrowLeft, Lock, Printer, RotateCcw } from 'lucide-react';
import {
  CambridgeStrand,
  DifficultyTier,
  GradeLevel,
  Language,
  PlayerProfile,
} from '../types/game';
import { t } from '../data/i18n';
import { soundEngine } from '../utils/audio';

interface ParentDashboardViewProps {
  lang: Language;
  profile: PlayerProfile;
  onUpdateProfile: (updater: (prev: PlayerProfile) => PlayerProfile) => void;
  onResetProfile: () => void;
  onBack: () => void;
}

const STRANDS: CambridgeStrand[] = [
  'number',
  'calculation',
  'fractions',
  'geometry',
  'measurement',
  'algebra_data',
];

export const ParentDashboardView: React.FC<ParentDashboardViewProps> = ({
  lang,
  profile,
  onUpdateProfile,
  onResetProfile,
  onBack,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const gateChallenge = useMemo(() => ({ a: 14, b: 6, ans: 84 }), []);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState(false);
  const [tab, setTab] = useState<'overview' | 'controls'>('overview');
  const [confirmReset, setConfirmReset] = useState(false);

  const totals = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let timeMs = 0;
    for (const s of STRANDS) {
      answered += profile.strandStats[s].answered;
      correct += profile.strandStats[s].correct;
      timeMs += profile.strandStats[s].totalTimeMs;
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const avgSec = answered > 0 ? (timeMs / answered / 1000).toFixed(1) : '0.0';
    return { answered, correct, accuracy, avgSec };
  }, [profile.strandStats]);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    if (Number(gateInput.trim()) === gateChallenge.ans) {
      setUnlocked(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
        <div className="px-4 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t(lang, 'backToTitle')}</span>
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <form
            onSubmit={handleGateSubmit}
            className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-lg text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl theme-bg-primary text-white">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="mt-4 text-xl font-bold">{t(lang, 'parentGateTitle')}</h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {t(lang, 'parentGateDesc')}
            </p>
            <div className="mt-4 font-mono-math text-2xl font-extrabold">
              {gateChallenge.a} × {gateChallenge.b} = ?
            </div>
            <input
              type="number"
              inputMode="numeric"
              value={gateInput}
              onChange={(e) => setGateInput(e.target.value)}
              className="mt-4 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-center font-mono-math text-lg font-bold"
              autoFocus
            />
            {gateError && (
              <p className="mt-2 text-xs font-semibold text-rose-600">{t(lang, 'parentGateWrong')}</p>
            )}
            <button
              type="submit"
              className="mt-4 w-full rounded-xl theme-bg-primary py-3 text-sm font-bold text-white cursor-pointer"
            >
              {t(lang, 'parentGateVerify')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Header (hidden on print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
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

        <h1 className="text-lg sm:text-xl font-bold">{t(lang, 'parentTitle')}</h1>

        <button
          onClick={() => {
            soundEngine.playClick();
            window.print();
          }}
          className="inline-flex items-center gap-2 rounded-xl theme-bg-primary px-4 py-2 text-sm font-semibold text-white cursor-pointer whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          <span>{t(lang, 'printReport')}</span>
        </button>
      </div>

      {/* Print-only Report Masthead */}
      <div className="hidden print-only px-8 pt-6 pb-4 border-b border-slate-300">
        <h1 className="text-2xl font-extrabold">MathQuest Adventure — Cambridge Primary Progress Report</h1>
        <p className="text-sm text-slate-600 mt-1">
          Student: {profile.avatar.name} · Generated: {new Date().toLocaleDateString()} · Streak: {profile.streakDays} days
        </p>
      </div>

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-8 py-6 flex flex-col gap-6">
        <div className="no-print flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl w-fit">
          {(['overview', 'controls'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                soundEngine.playClick();
                setTab(k);
              }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap ${
                tab === k
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t(lang, `${k}Tab`)}
            </button>
          ))}
        </div>

        {(tab === 'overview' || typeof window !== 'undefined') && (
          <div className={tab === 'overview' ? 'flex flex-col gap-6' : 'hidden print:flex print:flex-col print:gap-6'}>
            {/* 4 KPI Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'totalQuestions')}
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tabular-nums">{totals.answered}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'overallAccuracy')}
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tabular-nums">{totals.accuracy}%</div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'avgResponse')}
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tabular-nums">{totals.avgSec}s</div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'streakDays')}
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tabular-nums">{profile.streakDays}</div>
              </div>
            </div>

            {/* Cambridge Strand Mastery */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <h2 className="text-base font-bold">{t(lang, 'cambridgeMastery')}</h2>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {STRANDS.map((s) => {
                  const st = profile.strandStats[s];
                  const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
                  return (
                    <div key={s} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold">{t(lang, `strand_${s}`)}</span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          {pct}% ({st.correct}/{st.answered})
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full theme-bg-primary rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Sessions Table */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <h2 className="text-base font-bold">{t(lang, 'recentSessions')}</h2>
              {profile.sessions.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{t(lang, 'noSessions')}</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                        <th className="py-2 pr-4">Date</th>
                        <th className="py-2 pr-4">Mode</th>
                        <th className="py-2 pr-4">{t(lang, 'gradeLabel')}</th>
                        <th className="py-2 pr-4">{t(lang, 'accuracy')}</th>
                        <th className="py-2">{t(lang, 'scoreLabel')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.sessions.slice(0, 10).map((ses) => (
                        <tr key={ses.id} className="border-b border-slate-100 dark:border-slate-800/60">
                          <td className="py-2.5 pr-4">{ses.dateIso}</td>
                          <td className="py-2.5 pr-4 capitalize">{ses.mode}</td>
                          <td className="py-2.5 pr-4">{ses.grade}</td>
                          <td className="py-2.5 pr-4">
                            {ses.questionsCorrect}/{ses.questionsTotal} (
                            {Math.round((ses.questionsCorrect / Math.max(1, ses.questionsTotal)) * 100)}%)
                          </td>
                          <td className="py-2.5 font-bold">{ses.score}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'controls' && (
          <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col gap-6">
            {/* Target Grade */}
            <div>
              <label className="text-sm font-bold">{t(lang, 'targetGradeSetting')}</label>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {(['adaptive', 3, 4, 5, 6] as Array<GradeLevel | 'adaptive'>).map((g) => (
                  <button
                    key={String(g)}
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile((prev) => ({
                        ...prev,
                        controls: { ...prev.controls, targetGrade: g },
                      }));
                    }}
                    className={`rounded-xl border px-4 py-2 text-sm font-semibold cursor-pointer ${
                      profile.controls.targetGrade === g
                        ? 'theme-border-primary bg-teal-50 dark:bg-teal-950/40 theme-text-primary'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {g === 'adaptive' ? t(lang, 'adaptiveGrade') : `${t(lang, 'gradeLabel')} ${g}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="text-sm font-bold">{t(lang, 'difficultySetting')}</label>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['relaxed', 'standard', 'challenge'] as DifficultyTier[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile((prev) => ({
                        ...prev,
                        controls: { ...prev.controls, difficulty: d },
                      }));
                    }}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                      profile.controls.difficulty === d
                        ? 'theme-border-primary bg-teal-50 dark:bg-teal-950/40 theme-text-primary'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {d === 'relaxed'
                      ? t(lang, 'diffRelaxed')
                      : d === 'standard'
                      ? t(lang, 'diffStandard')
                      : t(lang, 'diffChallenge')}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Time Limit */}
            <div>
              <label className="text-sm font-bold">{t(lang, 'timerSetting')}</label>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {([0, 30, 20, 15] as const).map((sec) => (
                  <button
                    key={sec}
                    onClick={() => {
                      soundEngine.playClick();
                      onUpdateProfile((prev) => ({
                        ...prev,
                        controls: { ...prev.controls, timeLimitSec: sec },
                      }));
                    }}
                    className={`rounded-xl border px-4 py-2 text-sm font-semibold cursor-pointer tabular-nums ${
                      profile.controls.timeLimitSec === sec
                        ? 'theme-border-primary bg-teal-50 dark:bg-teal-950/40 theme-text-primary'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {sec === 0 ? t(lang, 'timerOff') : `${sec}s`}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="flex flex-col gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <span className="text-sm font-semibold">{t(lang, 'voiceAutoSetting')}</span>
                <input
                  type="checkbox"
                  checked={profile.controls.voiceAutoRead}
                  onChange={(e) =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      controls: { ...prev.controls, voiceAutoRead: e.target.checked },
                    }))
                  }
                  className="h-5 w-5 accent-teal-600"
                />
              </label>

              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <span className="text-sm font-semibold">{t(lang, 'multiplayerSetting')}</span>
                <input
                  type="checkbox"
                  checked={profile.controls.multiplayerEnabled}
                  onChange={(e) =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      controls: { ...prev.controls, multiplayerEnabled: e.target.checked },
                    }))
                  }
                  className="h-5 w-5 accent-teal-600"
                />
              </label>
            </div>

            {/* Reset Progress */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => {
                  if (!confirmReset) {
                    setConfirmReset(true);
                  } else {
                    onResetProfile();
                    setConfirmReset(false);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-2.5 text-sm font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{confirmReset ? t(lang, 'resetConfirm') : t(lang, 'resetProgress')}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
