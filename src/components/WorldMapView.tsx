import React, { useState } from 'react';
import { ArrowLeft, Box, Lock, Play, Star, ShieldAlert } from 'lucide-react';
import { Language, PlayerProfile, StageDef, WorldDef } from '../types/game';
import { WORLDS } from '../data/curriculum';
import { t } from '../data/i18n';
import { soundEngine } from '../utils/audio';

interface WorldMapViewProps {
  lang: Language;
  profile: PlayerProfile;
  onSelectStage: (world: WorldDef, stage: StageDef) => void;
  onSelectStage3D: (world: WorldDef, stage: StageDef) => void;
  onBack: () => void;
}

export const WorldMapView: React.FC<WorldMapViewProps> = ({
  lang,
  profile,
  onSelectStage,
  onSelectStage3D,
  onBack,
}) => {
  const defaultWorldIndex =
    profile.controls.targetGrade === 'adaptive'
      ? 0
      : Math.max(0, profile.controls.targetGrade - 3);
  const [selectedWorldIdx, setSelectedWorldIdx] = useState(defaultWorldIndex);
  const world = WORLDS[selectedWorldIdx];

  // Determine stage unlock: Stage 1 of each world is open so learners of Grades 3-6 can start at their grade;
  // Stage 2 unlocks after Stage 1, Stage 3 (Boss) unlocks after Stage 2.
  const isStageUnlocked = (w: WorldDef, stageIdx: number): boolean => {
    if (stageIdx === 0) return true;
    const prevStage = w.stages[stageIdx - 1];
    return Boolean(profile.stageProgress[prevStage.id]?.completed);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Compact Game HUD Header */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <button
          onClick={() => {
            soundEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(lang, 'backToTitle')}</span>
        </button>

        <div className="text-center min-w-0">
          <h1 className="text-lg sm:text-xl font-bold truncate">{t(lang, 'worldMapTitle')}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{t(lang, 'worldMapSubtitle')}</p>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span>{profile.coins} {lang === 'id' ? 'Koin' : 'Coins'}</span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          <span>{profile.xp} XP</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-8 py-6 flex flex-col gap-6">
        {/* 4 Island Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {WORLDS.map((w, idx) => {
            const active = idx === selectedWorldIdx;
            const starsInWorld = w.stages.reduce((acc, st) => acc + (profile.stageProgress[st.id]?.stars ?? 0), 0);
            return (
              <button
                key={w.id}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedWorldIdx(idx);
                }}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  active
                    ? 'theme-border-primary bg-white dark:bg-slate-900 shadow-md ring-2 ring-teal-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900'
                }`}
              >
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'gradeLabel')} {w.grade} · {starsInWorld}/{w.stages.length * 3} ★
                </div>
                <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                  {w.title[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected World Showcase + 4 Stages */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-lg">
          <img
            src={world.backdropImage}
            alt={world.title[lang]}
            referrerPolicy="no-referrer"
            className="h-56 sm:h-64 w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-teal-300">
                {world.cambridgeStageLabel[lang]}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
                {world.title[lang]}
              </h2>
              <p className="mt-1 text-sm text-slate-200 max-w-xl">
                {world.subtitle[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Stage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {world.stages.map((st, idx) => {
            const unlocked = isStageUnlocked(world, idx);
            const prog = profile.stageProgress[st.id];
            const stars = prog?.stars ?? 0;

            return (
              <div
                key={st.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  unlocked
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm'
                    : 'border-slate-200/70 dark:border-slate-800/70 bg-slate-100/80 dark:bg-slate-900/40 opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>
                      {st.isBoss ? t(lang, 'bossStage') : `${t(lang, 'stageLabel')} ${st.stageNumber}`}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${stars} stars`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${n <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300 dark:text-slate-700'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    {st.isBoss && <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />}
                    <span>{st.title[lang]}</span>
                  </h3>

                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {st.lessonTitle[lang]}
                  </p>

                  <p className="mt-2 text-xs font-medium text-teal-700 dark:text-teal-300">
                    {st.strands.map((s) => t(lang, `strand_${s}`)).join(' · ')}
                  </p>

                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {t(lang, 'bestScore')}: {prog?.bestScore ?? 0} · {st.isBoss ? '12' : '10'} {lang === 'id' ? 'Soal' : 'Q'}
                  </p>
                </div>

                <div className="mt-5">
                  {unlocked ? (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => {
                          soundEngine.playClick();
                          onSelectStage3D(world, st);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl theme-bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm cursor-pointer whitespace-nowrap"
                      >
                        <Box className="w-4 h-4" />
                        <span>{t(lang, 'play3dShort')}</span>
                      </button>
                      <button
                        onClick={() => {
                          soundEngine.playClick();
                          onSelectStage(world, st);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{t(lang, 'play2dShort')}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>{t(lang, 'lockedHint')}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
