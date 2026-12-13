import { CambridgeStrand, GradeLevel, PlayerProfile, SessionRecord } from '../types/game';
import { WORLDS } from '../data/curriculum';

const STORAGE_KEY = 'mathquest_profile_v1';

export function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialProfile(): PlayerProfile {
  return {
    avatar: {
      base: 'explorer',
      color: '#0d9488',
      accessory: 'none',
      name: 'Explorer',
    },
    xp: 0,
    coins: 30,
    totalScore: 0,
    bestCombo: 0,
    streakDays: 1,
    lastPlayedDate: getTodayIso(),
    dailyCompletedDate: null,
    claimedStreakDays: [],
    unlockedBadges: [],
    unlockedStickers: [],
    unlockedAccessories: ['none'],
    stageProgress: {},
    strandStats: {
      number: { answered: 0, correct: 0, totalTimeMs: 0 },
      calculation: { answered: 0, correct: 0, totalTimeMs: 0 },
      fractions: { answered: 0, correct: 0, totalTimeMs: 0 },
      geometry: { answered: 0, correct: 0, totalTimeMs: 0 },
      measurement: { answered: 0, correct: 0, totalTimeMs: 0 },
      algebra_data: { answered: 0, correct: 0, totalTimeMs: 0 },
    },
    gradeStats: {
      3: { answered: 0, correct: 0 },
      4: { answered: 0, correct: 0 },
      5: { answered: 0, correct: 0 },
      6: { answered: 0, correct: 0 },
    },
    sessions: [],
    tutorialCompleted: false,
    controls: {
      targetGrade: 'adaptive',
      difficulty: 'standard',
      timeLimitSec: 0,
      voiceAutoRead: true,
      multiplayerEnabled: true,
    },
    multiplayerWins: 0,
  };
}

export function loadProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProfile();
    const parsed = JSON.parse(raw) as Partial<PlayerProfile> & { _v?: number };
    const base = createInitialProfile();
    const mergedControls = { ...base.controls, ...(parsed.controls || {}) };
    if (!parsed._v || parsed._v < 2) {
      mergedControls.voiceAutoRead = true;
    }
    const merged: PlayerProfile = {
      ...base,
      ...parsed,
      avatar: { ...base.avatar, ...(parsed.avatar || {}) },
      controls: mergedControls,
      strandStats: { ...base.strandStats, ...(parsed.strandStats || {}) },
      gradeStats: { ...base.gradeStats, ...(parsed.gradeStats || {}) },
    };
    return updateStreakOnVisit(merged);
  } catch {
    return createInitialProfile();
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...profile, _v: 2 }));
  } catch {
    // ignore quota errors
  }
}

function updateStreakOnVisit(profile: PlayerProfile): PlayerProfile {
  const today = getTodayIso();
  if (!profile.lastPlayedDate) {
    return { ...profile, lastPlayedDate: today, streakDays: 1 };
  }
  if (profile.lastPlayedDate === today) {
    return profile;
  }
  const prev = new Date(profile.lastPlayedDate + 'T00:00:00');
  const curr = new Date(today + 'T00:00:00');
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { ...profile, lastPlayedDate: today, streakDays: Math.min(profile.streakDays + 1, 30) };
  }
  return { ...profile, lastPlayedDate: today, streakDays: 1 };
}

export function evaluateBadges(profile: PlayerProfile): { updated: PlayerProfile; newlyUnlocked: string[] } {
  const have = new Set(profile.unlockedBadges);
  const newlyUnlocked: string[] = [];

  const grant = (id: string) => {
    if (!have.has(id)) {
      have.add(id);
      newlyUnlocked.push(id);
    }
  };

  const completedStages = Object.values(profile.stageProgress).filter((s) => s.completed);
  if (completedStages.length >= 1) grant('first_victory');
  if (profile.bestCombo >= 5) grant('combo_master');
  if (completedStages.some((s) => s.stars >= 3)) grant('three_star_hero');

  const worldDone = (worldId: string) => {
    const w = WORLDS.find((x) => x.id === worldId);
    return w ? w.stages.every((st) => profile.stageProgress[st.id]?.completed) : false;
  };
  if (worldDone('emerald_jungle')) grant('jungle_champion');
  if (worldDone('coral_lagoon')) grant('lagoon_champion');
  if (worldDone('sky_citadel')) grant('citadel_champion');
  if (worldDone('starlight_observatory')) grant('observatory_champion');

  if (profile.dailyCompletedDate) grant('daily_explorer');
  if (profile.sessions.some((s) => s.mode === 'practice')) grant('practice_scholar');
  if (profile.multiplayerWins >= 1) grant('battle_winner');

  const allStrandsCovered = (
    ['number', 'calculation', 'fractions', 'geometry', 'measurement', 'algebra_data'] as CambridgeStrand[]
  ).every((s) => (profile.strandStats[s]?.correct ?? 0) >= 3);
  if (allStrandsCovered) grant('all_strands_master');

  if (newlyUnlocked.length === 0) return { updated: profile, newlyUnlocked };

  // Also unlock cape accessory once user earns 3+ badges
  const accessories = new Set(profile.unlockedAccessories);
  if (have.size >= 3) accessories.add('cape');

  return {
    updated: {
      ...profile,
      unlockedBadges: Array.from(have),
      unlockedAccessories: Array.from(accessories),
    },
    newlyUnlocked,
  };
}

export function recordAnswerInProfile(
  profile: PlayerProfile,
  grade: GradeLevel,
  strand: CambridgeStrand,
  isCorrect: boolean,
  timeMs: number
): PlayerProfile {
  const prevStrand = profile.strandStats[strand];
  const prevGrade = profile.gradeStats[grade];
  return {
    ...profile,
    strandStats: {
      ...profile.strandStats,
      [strand]: {
        answered: prevStrand.answered + 1,
        correct: prevStrand.correct + (isCorrect ? 1 : 0),
        totalTimeMs: prevStrand.totalTimeMs + timeMs,
      },
    },
    gradeStats: {
      ...profile.gradeStats,
      [grade]: {
        answered: prevGrade.answered + 1,
        correct: prevGrade.correct + (isCorrect ? 1 : 0),
      },
    },
  };
}

export function appendSession(profile: PlayerProfile, session: SessionRecord): PlayerProfile {
  const sessions = [session, ...profile.sessions].slice(0, 25);
  return { ...profile, sessions };
}
