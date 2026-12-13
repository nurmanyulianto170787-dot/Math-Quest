import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  LogOut,
  Heart,
  Star,
  Flame,
  ArrowRight,
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
} from 'lucide-react';
import {
  Language,
  MathQuestion,
  PlayerProfile,
  StageDef,
  WorldDef,
} from '../types/game';
import { t } from '../data/i18n';
import { STICKERS, BADGES } from '../data/curriculum';
import {
  soundEngine,
  speakPraise,
  speakText,
  speakWrongCue,
  stopSpeaking,
} from '../utils/audio';
import { AvatarSvg } from './AvatarSvg';
import { GuardianSvg } from './GuardianSvg';
import { VisualAidSvg } from './VisualAidSvg';

interface AdventureStageViewProps {
  mode: 'adventure' | 'daily' | 'practice';
  lang: Language;
  profile: PlayerProfile;
  world?: WorldDef;
  stage?: StageDef;
  questions: MathQuestion[];
  muted: boolean;
  onToggleMute: () => void;
  onAnswerRecorded: (q: MathQuestion, isCorrect: boolean, timeMs: number) => void;
  onStageComplete: (result: {
    mode: 'adventure' | 'daily' | 'practice';
    stageId?: string;
    grade: 3 | 4 | 5 | 6;
    score: number;
    correctCount: number;
    totalCount: number;
    stars: number;
    maxCombo: number;
    avgTimeSec: number;
    passed: boolean;
    rewardStickerId?: string;
  }) => string[];
  onExit: () => void;
  onRestart: () => void;
}

const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 56 + (i % 3) * 24;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 18,
    color: ['#facc15', '#2dd4bf', '#38bdf8', '#fb7185', '#a78bfa'][i % 5],
    size: 8 + (i % 3) * 4,
  };
});

export const AdventureStageView: React.FC<AdventureStageViewProps> = ({
  mode,
  lang,
  profile,
  world,
  stage,
  questions,
  muted,
  onToggleMute,
  onAnswerRecorded,
  onStageComplete,
  onExit,
  onRestart,
}) => {
  const [phase, setPhase] = useState<'BRIEFING' | 'PLAYING' | 'PAUSED' | 'SUMMARY'>(
    mode === 'adventure' && stage ? 'BRIEFING' : 'PLAYING'
  );
  const [qIndex, setQIndex] = useState(0);
  const maxHearts = stage?.isBoss ? 4 : 3;
  const [hearts, setHearts] = useState(maxHearts);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);
  const [guardianMood, setGuardianMood] = useState<'idle' | 'happy' | 'hit'>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(profile.controls.timeLimitSec);
  const [celebrationBurstKey, setCelebrationBurstKey] = useState<number>(0);
  const [lastEarnedPoints, setLastEarnedPoints] = useState<number>(0);
  const [shakeKey, setShakeKey] = useState<number>(0);

  const qStartRef = useRef<number>(Date.now());
  const totalTimeRef = useRef<number>(0);

  const currentQ = questions[qIndex];
  const backdropUrl =
    world?.backdropImage || '/src/assets/images/world_emerald_jungle_1797138204594.jpg';

  const handleReadAloud = useCallback(() => {
    if (!currentQ || muted) return;
    soundEngine.playClick();
    setIsSpeaking(true);
    const ok = speakText(currentQ.spokenPrompt[lang], lang, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  }, [currentQ, lang, muted]);

  const handleReadLesson = () => {
    if (!stage || muted) return;
    soundEngine.playClick();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    const ok = speakText(`${stage.lessonTitle[lang]}. ${stage.lessonNarration[lang]}`, lang, () =>
      setIsSpeaking(false)
    );
    if (!ok) setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Auto-read lesson briefing when entering stage briefing
  useEffect(() => {
    if (phase === 'BRIEFING' && stage && profile.controls.voiceAutoRead && !muted) {
      const timer = setTimeout(() => {
        setIsSpeaking(true);
        const ok = speakText(
          `${stage.lessonTitle[lang]}. ${stage.lessonNarration[lang]}`,
          lang,
          () => setIsSpeaking(false)
        );
        if (!ok) setIsSpeaking(false);
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [phase, stage, lang, profile.controls.voiceAutoRead, muted]);

  // Auto-read question immediately when a new question appears (click only needed to replay!)
  useEffect(() => {
    if (phase === 'PLAYING' && currentQ) {
      qStartRef.current = Date.now();
      setTimeLeft(profile.controls.timeLimitSec);
      if (profile.controls.voiceAutoRead && !muted && selectedChoice === null) {
        const timer = setTimeout(() => {
          setIsSpeaking(true);
          const ok = speakText(currentQ.spokenPrompt[lang], lang, () => setIsSpeaking(false));
          if (!ok) setIsSpeaking(false);
        }, 160);
        return () => clearTimeout(timer);
      }
    }
  }, [
    qIndex,
    phase,
    currentQ,
    lang,
    profile.controls.voiceAutoRead,
    profile.controls.timeLimitSec,
    muted,
    selectedChoice,
  ]);

  // Countdown timer when configured
  useEffect(() => {
    if (phase !== 'PLAYING' || profile.controls.timeLimitSec === 0 || selectedChoice !== null) {
      return;
    }
    if (timeLeft <= 0) {
      handleSelectChoice(-1);
      return;
    }
    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft, selectedChoice, profile.controls.timeLimitSec]);

  const finishGame = useCallback(
    (finalScore: number, finalCorrect: number, finalMaxCombo: number, finalHearts: number) => {
      stopSpeaking();
      const passed = mode !== 'adventure' || finalHearts > 0;
      const ratio = questions.length > 0 ? finalCorrect / questions.length : 0;
      const stars = !passed ? 0 : ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
      const avgTimeSec =
        questions.length > 0 ? Math.round((totalTimeRef.current / questions.length / 1000) * 10) / 10 : 0;

      if (passed) {
        soundEngine.playStageClear();
      } else {
        soundEngine.playWrong();
      }

      const badges = onStageComplete({
        mode,
        stageId: stage?.id,
        grade: stage?.grade ?? currentQ?.grade ?? 4,
        score: finalScore,
        correctCount: finalCorrect,
        totalCount: questions.length,
        stars,
        maxCombo: finalMaxCombo,
        avgTimeSec,
        passed,
        rewardStickerId: passed ? stage?.rewardStickerId : undefined,
      });
      setNewlyUnlockedBadges(badges);
      setPhase('SUMMARY');
    },
    [mode, questions.length, stage, currentQ?.grade, onStageComplete]
  );

  const handleSelectChoice = useCallback(
    (choiceIdx: number) => {
      if (selectedChoice !== null || phase !== 'PLAYING' || !currentQ) return;
      stopSpeaking();
      setIsSpeaking(false);

      const elapsed = Date.now() - qStartRef.current;
      totalTimeRef.current += elapsed;
      setSelectedChoice(choiceIdx);

      const isCorrect = choiceIdx === currentQ.correctIndex;
      onAnswerRecorded(currentQ, isCorrect, elapsed);

      if (isCorrect) {
        const nextCombo = combo + 1;
        const nextMaxCombo = Math.max(maxCombo, nextCombo);
        const speedBonus = Math.max(0, 40 - Math.floor(elapsed / 500));
        const earned = 100 + nextCombo * 20 + speedBonus;
        setCombo(nextCombo);
        setMaxCombo(nextMaxCombo);
        setCorrectCount((c) => c + 1);
        setScore((s) => s + earned);
        setLastEarnedPoints(earned);
        setCelebrationBurstKey((k) => k + 1);
        setGuardianMood('hit');
        soundEngine.playCorrect(nextCombo);
        speakPraise(lang, nextCombo);
      } else {
        setCombo(0);
        setShakeKey((k) => k + 1);
        setGuardianMood('happy');
        soundEngine.playWrong();
        speakWrongCue(lang);
        if (mode === 'adventure') {
          setHearts((h) => Math.max(0, h - 1));
        }
      }
    },
    [selectedChoice, phase, currentQ, combo, maxCombo, mode, lang, onAnswerRecorded]
  );

  const handleNext = useCallback(() => {
    soundEngine.playClick();
    stopSpeaking();
    setGuardianMood('idle');
    if (mode === 'adventure' && hearts <= 0) {
      finishGame(score, correctCount, maxCombo, 0);
      return;
    }
    if (qIndex + 1 >= questions.length) {
      finishGame(score, correctCount, maxCombo, hearts);
      return;
    }
    setSelectedChoice(null);
    setShowHint(false);
    setQIndex((i) => i + 1);
  }, [mode, hearts, qIndex, questions.length, finishGame, score, correctCount, maxCombo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (phase === 'PLAYING') setPhase('PAUSED');
        else if (phase === 'PAUSED') setPhase('PLAYING');
        return;
      }
      if (phase !== 'PLAYING') return;
      if (['1', '2', '3', '4'].includes(e.key) && selectedChoice === null) {
        const idx = Number(e.key) - 1;
        if (currentQ && idx < currentQ.choices.length) {
          handleSelectChoice(idx);
        }
      } else if (e.key === 'Enter' && selectedChoice !== null) {
        e.preventDefault();
        handleNext();
      } else if (e.key === ' ') {
        e.preventDefault();
        handleReadAloud();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, selectedChoice, currentQ, handleSelectChoice, handleNext, handleReadAloud]);

  if (!currentQ) return null;

  const progressPct = Math.round(
    ((qIndex + (selectedChoice !== null ? 1 : 0)) / questions.length) * 100
  );
  const rewardSticker = stage ? STICKERS.find((s) => s.id === stage.rewardStickerId) : undefined;
  const answeredCorrectly = selectedChoice !== null && selectedChoice === currentQ.correctIndex;
  const answeredWrongly = selectedChoice !== null && selectedChoice !== currentQ.correctIndex;

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Animated Illustrated World Backdrop */}
      <motion.img
        src={backdropUrl}
        alt={world?.title[lang] || 'Adventure Arena'}
        referrerPolicy="no-referrer"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 dark:opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-900/45 to-slate-950/85" />

      {/* Unobstructed Perimeter HUD */}
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-8 py-3 bg-slate-950/65 text-white border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <AvatarSvg
            base={profile.avatar.base}
            color={profile.avatar.color}
            accessory={profile.avatar.accessory}
            size={42}
            className="shrink-0"
          />
          <div className="min-w-0">
            <div className="text-sm font-bold truncate">{profile.avatar.name}</div>
            <div className="text-xs text-slate-300 truncate">
              {mode === 'adventure' && stage
                ? stage.title[lang]
                : mode === 'daily'
                ? t(lang, 'dailyTitle')
                : t(lang, 'practiceTitle')}
            </div>
          </div>
        </div>

        {/* Center Status Cluster */}
        <div className="flex items-center gap-4 sm:gap-6 text-sm font-bold tabular-nums">
          {mode === 'adventure' && (
            <div className="flex items-center gap-1" aria-label={t(lang, 'heartsLabel')}>
              {Array.from({ length: maxHearts }, (_, i) => i + 1).map((n) => (
                <motion.div
                  key={n}
                  animate={
                    n === hearts + 1 && answeredWrongly
                      ? { scale: [1.4, 0.7, 1], rotate: [0, -15, 15, 0] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.35 }}
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      n <= hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {combo > 1 && (
            <motion.div
              key={combo}
              initial={{ scale: 0.7, y: 4 }}
              animate={{ scale: [1.2, 1], y: 0 }}
              className="flex items-center gap-1 text-amber-300"
            >
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>×{combo}</span>
            </motion.div>
          )}

          <motion.div
            key={score}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-slate-400 font-medium mr-1.5">{t(lang, 'scoreLabel')}</span>
            <span>{score}</span>
          </motion.div>

          {profile.controls.timeLimitSec > 0 && phase === 'PLAYING' && (
            <div className={`${timeLeft <= 5 ? 'text-rose-400 animate-pulse' : 'text-teal-300'}`}>
              {timeLeft}s
            </div>
          )}
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleMute}
            aria-label={muted ? t(lang, 'soundOff') : t(lang, 'soundOn')}
            className="rounded-lg bg-white/10 hover:bg-white/20 p-2 text-white cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              setPhase('PAUSED');
            }}
            aria-label={t(lang, 'pause')}
            className="rounded-lg bg-white/10 hover:bg-white/20 p-2 text-white cursor-pointer"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Playfield */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 py-4 flex flex-col justify-center gap-4">
        {/* Briefing Intro Screen (Voice Lesson Narration) */}
        {phase === 'BRIEFING' && stage && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28 }}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <motion.div
                className="shrink-0 flex flex-col items-center"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <GuardianSvg type={stage.guardianType} mood="idle" size={116} />
                <span className="mt-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {stage.guardianName[lang]}
                </span>
              </motion.div>

              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs font-bold theme-text-primary">
                  {t(lang, 'lessonIntro')} · Cambridge {stage.cambridgeCodes.join(', ')}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                  {stage.lessonTitle[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {stage.lessonNarration[lang]}
                </p>
                <div className="mt-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 px-4 py-2.5 text-sm font-medium text-teal-900 dark:text-teal-200">
                  {stage.lessonTip[lang]}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={handleReadLesson}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? t(lang, 'stopVoice') : t(lang, 'listenLesson')}</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  stopSpeaking();
                  setPhase('PLAYING');
                }}
                className="inline-flex items-center gap-2 rounded-xl theme-bg-primary px-6 py-3 text-sm font-bold text-white shadow-md cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t(lang, 'beginStage')}</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Active Gameplay */}
        {phase === 'PLAYING' && (
          <>
            {/* Animated Adventure Encounter Stage */}
            <div className="relative rounded-2xl bg-slate-950/65 border border-white/15 px-5 py-4 text-white overflow-visible">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
                <span>
                  {t(lang, 'questionOf')} {qIndex + 1} / {questions.length} · Cambridge{' '}
                  {currentQ.cambridgeCode}
                </span>
                <span className="tabular-nums">{progressPct}%</span>
              </div>

              <div className="relative flex items-center justify-between gap-4 py-1">
                {/* Stepping Stone Progress Track */}
                <div className="absolute left-12 right-14 top-1/2 -translate-y-1/2 h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-400 to-amber-300"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </div>

                {/* Energy Bolt Projectile when answered correctly */}
                {answeredCorrectly && (
                  <motion.div
                    key={`bolt_${celebrationBurstKey}`}
                    initial={{ left: '12%', opacity: 1, scale: 0.7 }}
                    animate={{ left: '84%', opacity: [1, 1, 0], scale: [0.8, 1.4, 0.5] }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-amber-300 text-slate-950 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                )}

                {/* Moving & Bouncing Player Avatar */}
                <motion.div
                  className="relative z-10"
                  animate={{
                    x: Math.round((qIndex / Math.max(1, questions.length - 1)) * 160),
                    y: answeredCorrectly ? [0, -16, 0] : [0, -4, 0],
                    scale: answeredCorrectly ? [1, 1.18, 1] : 1,
                  }}
                  transition={
                    answeredCorrectly
                      ? { duration: 0.45 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  <AvatarSvg
                    base={profile.avatar.base}
                    color={profile.avatar.color}
                    accessory={profile.avatar.accessory}
                    size={58}
                  />
                </motion.div>

                {/* Celebration Particle Burst + "Kamu Hebat!" Floating Banner */}
                {answeredCorrectly && (
                  <div
                    key={`burst_${celebrationBurstKey}`}
                    className="pointer-events-none absolute right-10 top-1/2 z-30"
                  >
                    {BURST_PARTICLES.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: p.x, y: p.y, scale: [0, 1.2, 0.4], opacity: [1, 1, 0] }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                        style={{
                          backgroundColor: p.color,
                          width: p.size,
                          height: p.size,
                        }}
                        className="absolute rounded-full"
                      />
                    ))}
                    <motion.div
                      initial={{ y: 8, opacity: 0, scale: 0.7 }}
                      animate={{ y: -38, opacity: [0, 1, 1, 0], scale: [0.8, 1.12, 1] }}
                      transition={{ duration: 1.25 }}
                      className="whitespace-nowrap -translate-x-1/2 rounded-xl bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-950 shadow-lg"
                    >
                      {lang === 'id' ? `Kamu hebat! +${lastEarnedPoints}` : `Awesome! +${lastEarnedPoints}`}
                    </motion.div>
                  </div>
                )}

                {/* Stage Guardian with Idle/Hit/Happy animation */}
                <motion.div
                  className="relative z-10"
                  animate={
                    guardianMood === 'hit'
                      ? { x: [0, 12, -8, 6, 0], rotate: [0, 14, -10, 0], scale: [1, 0.9, 1.05, 1] }
                      : guardianMood === 'happy'
                      ? { y: [0, -10, 0], scale: [1, 1.1, 1] }
                      : { y: [0, -5, 0] }
                  }
                  transition={
                    guardianMood === 'idle'
                      ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.45 }
                  }
                >
                  <GuardianSvg
                    type={stage?.guardianType || 'owl'}
                    mood={guardianMood}
                    size={62}
                  />
                </motion.div>
              </div>
            </div>

            {/* Question Card (shakes on wrong answer, pops cleanly on transition) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentQ.id}_${shakeKey}`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={
                  answeredWrongly
                    ? { opacity: 1, y: 0, scale: 1, x: [-10, 10, -7, 7, -3, 3, 0] }
                    : { opacity: 1, y: 0, scale: 1, x: 0 }
                }
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: answeredWrongly ? 0.38 : 0.2 }}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t(lang, `strand_${currentQ.strand}`)} · {currentQ.cambridgeObjective[lang]}
                    </p>
                    <h2 className="mt-2 text-lg sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {currentQ.prompt[lang]}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReadAloud}
                      title={t(lang, 'readQuestion')}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                        isSpeaking
                          ? 'theme-border-primary theme-text-primary bg-teal-50 dark:bg-teal-950/40'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                      <span className="hidden sm:inline">{t(lang, 'readQuestion')}</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        soundEngine.playClick();
                        setShowHint((s) => !s);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 cursor-pointer"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>{t(lang, 'hintBtn')}</span>
                    </motion.button>
                  </div>
                </div>

                {/* Expression & Visual Aid */}
                {(currentQ.expression || currentQ.visualAid) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70 p-4 flex flex-col sm:flex-row items-center justify-center gap-6"
                  >
                    {currentQ.visualAid && <VisualAidSvg aid={currentQ.visualAid} />}
                    {currentQ.expression && (
                      <div className="font-mono-math text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight text-center">
                        {currentQ.expression}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Hint Drawer */}
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-3 text-sm font-medium text-amber-900 dark:text-amber-200"
                  >
                    {currentQ.hint[lang]}
                  </motion.div>
                )}

                {/* 2x2 Choices Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentQ.choices.map((choice, idx) => {
                    const isPicked = selectedChoice === idx;
                    const isAnswer = idx === currentQ.correctIndex;
                    const answered = selectedChoice !== null;

                    let cardCls =
                      'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-teal-950/30 text-slate-900 dark:text-slate-100';
                    if (answered) {
                      if (isAnswer) {
                        cardCls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/30';
                      } else if (isPicked) {
                        cardCls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                      } else {
                        cardCls = 'border-slate-200 dark:border-slate-800 opacity-50';
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        disabled={answered}
                        whileHover={answered ? undefined : { scale: 1.02 }}
                        whileTap={answered ? undefined : { scale: 0.97 }}
                        animate={
                          answered && isAnswer
                            ? { scale: [1, 1.04, 1] }
                            : undefined
                        }
                        transition={{ duration: 0.2 }}
                        onClick={() => handleSelectChoice(idx)}
                        className={`min-h-[58px] rounded-2xl border-2 px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer disabled:cursor-default ${cardCls}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-200 shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="font-mono-math text-lg font-bold">{choice}</span>
                        </div>
                        {answered && isAnswer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                          </motion.div>
                        )}
                        {answered && isPicked && !isAnswer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation & Next Button */}
                {selectedChoice !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-4 ${
                      answeredCorrectly
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                        : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
                    }`}
                  >
                    <div className="text-sm">
                      <div
                        className={`font-extrabold ${
                          answeredCorrectly
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {answeredCorrectly
                          ? lang === 'id'
                            ? 'Kamu hebat! Jawabanmu benar!'
                            : t(lang, 'correctFeedback')
                          : t(lang, 'wrongFeedback')}
                      </div>
                      <p className="mt-0.5 text-slate-700 dark:text-slate-200">
                        {currentQ.explanation[lang]}
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleNext}
                      className="inline-flex items-center justify-center gap-2 rounded-xl theme-bg-primary px-5 py-3 text-sm font-bold text-white shadow-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{t(lang, 'nextQuestion')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </main>

      {/* Pause Modal */}
      {phase === 'PAUSED' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4">
          <div className="w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl text-center">
            <h2 className="text-2xl font-extrabold">{t(lang, 'pause')}</h2>
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setPhase('PLAYING');
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl theme-bg-primary py-3 text-sm font-bold text-white cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t(lang, 'resume')}</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onRestart();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 py-3 text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t(lang, 'restartStage')}</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  stopSpeaking();
                  onExit();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 py-3 text-sm font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t(lang, 'quitStage')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Victory / Game Over Modal with Animated Stars */}
      {phase === 'SUMMARY' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-2xl text-center"
          >
            {(() => {
              const passed = mode !== 'adventure' || hearts > 0;
              const ratio = questions.length > 0 ? correctCount / questions.length : 0;
              const stars = !passed ? 0 : ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
              const accuracyPct = Math.round(ratio * 100);
              const coinsEarned = passed ? Math.round(score / 15) + stars * 10 : 5;
              const xpEarned = Math.round(score / 10);

              return (
                <>
                  <div className="flex justify-center gap-2.5">
                    {[1, 2, 3].map((n) => (
                      <motion.div
                        key={n}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: n * 0.14, type: 'spring', stiffness: 260, damping: 14 }}
                      >
                        <Star
                          className={`w-11 h-11 ${
                            n <= stars
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                    {passed ? t(lang, 'stageVictory') : t(lang, 'stageDefeat')}
                  </h2>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {t(lang, 'scoreLabel')}
                      </div>
                      <div className="mt-1 text-lg font-extrabold tabular-nums">{score}</div>
                    </div>
                    <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {t(lang, 'accuracy')}
                      </div>
                      <div className="mt-1 text-lg font-extrabold tabular-nums">{accuracyPct}%</div>
                    </div>
                    <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {t(lang, 'coinsEarned')}
                      </div>
                      <div className="mt-1 text-lg font-extrabold tabular-nums">+{coinsEarned}</div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    +{xpEarned} XP · {correctCount}/{questions.length}{' '}
                    {lang === 'id' ? 'Benar' : 'Correct'}
                  </p>

                  {passed && rewardSticker && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 }}
                      className="mt-4 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3 flex items-center justify-center gap-3"
                    >
                      <span className="text-3xl">{rewardSticker.emoji}</span>
                      <div className="text-left">
                        <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
                          {t(lang, 'stickerUnlocked')}
                        </div>
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {rewardSticker.title[lang]}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {newlyUnlockedBadges.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 }}
                      className="mt-3 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 p-3"
                    >
                      <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center justify-center gap-1.5">
                        <Award className="w-4 h-4" />
                        <span>{t(lang, 'badgesUnlockedTitle')}</span>
                      </div>
                      <div className="mt-1 text-sm font-bold">
                        {newlyUnlockedBadges
                          .map((id) => BADGES.find((b) => b.id === id)?.title[lang] || id)
                          .join(' · ')}
                      </div>
                    </motion.div>
                  )}

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        onRestart();
                      }}
                      className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 py-3 text-sm font-bold cursor-pointer"
                    >
                      {t(lang, 'tryAgain')}
                    </button>
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        onExit();
                      }}
                      className="flex-1 rounded-xl theme-bg-primary py-3 text-sm font-bold text-white cursor-pointer"
                    >
                      {mode === 'adventure' ? t(lang, 'backToMap') : t(lang, 'backToTitle')}
                    </button>
                  </div>
                </>
              );
            })()}
          </motion.div>
        </div>
      )}
    </div>
  );
};
