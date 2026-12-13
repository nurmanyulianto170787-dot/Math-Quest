export type Language = 'id' | 'en';

export type ThemeId = 'meadow' | 'ocean' | 'starlight' | 'forest';

export type GradeLevel = 3 | 4 | 5 | 6;

export type CambridgeStrand =
  | 'number'
  | 'calculation'
  | 'fractions'
  | 'geometry'
  | 'measurement'
  | 'algebra_data';

export type DifficultyTier = 'relaxed' | 'standard' | 'challenge';

export type GameScreen =
  | 'TITLE'
  | 'WORLD_MAP'
  | 'PLAYING'
  | 'ADVENTURE_3D'
  | 'PRACTICE_SETUP'
  | 'PRACTICE_PLAYING'
  | 'DAILY_CHALLENGE'
  | 'MULTIPLAYER'
  | 'REWARDS'
  | 'PARENT_DASHBOARD';

export type AvatarBase = 'explorer' | 'owl' | 'astronaut' | 'otter';
export type AvatarAccessory = 'none' | 'hat' | 'crown' | 'visor' | 'cape';

export interface AvatarConfig {
  base: AvatarBase;
  color: string;
  accessory: AvatarAccessory;
  name: string;
}

export interface VisualAid {
  type: 'fraction_circle' | 'rectangle' | 'number_line' | 'balance' | 'triangle' | 'bar_chart';
  numerator?: number;
  denominator?: number;
  widthLabel?: string;
  heightLabel?: string;
  start?: number;
  end?: number;
  highlight?: number;
  leftExpr?: string;
  rightExpr?: string;
  angleA?: string;
  angleB?: string;
  angleC?: string;
  bars?: Array<{ label: string; value: number }>;
}

export interface MathQuestion {
  id: string;
  grade: GradeLevel;
  strand: CambridgeStrand;
  cambridgeCode: string;
  cambridgeObjective: { id: string; en: string };
  prompt: { id: string; en: string };
  expression?: string;
  spokenPrompt: { id: string; en: string };
  choices: string[];
  correctIndex: number;
  hint: { id: string; en: string };
  explanation: { id: string; en: string };
  visualAid?: VisualAid;
}

export interface StageDef {
  id: string;
  worldId: string;
  stageNumber: 1 | 2 | 3 | 4;
  grade: GradeLevel;
  strands: CambridgeStrand[];
  cambridgeCodes: string[];
  isBoss: boolean;
  guardianName: { id: string; en: string };
  guardianType: 'owl' | 'monkey' | 'crab' | 'turtle' | 'golem' | 'falcon' | 'sphinx' | 'dragon';
  title: { id: string; en: string };
  lessonTitle: { id: string; en: string };
  lessonNarration: { id: string; en: string };
  lessonTip: { id: string; en: string };
  rewardStickerId: string;
}

export interface WorldDef {
  id: string;
  grade: GradeLevel;
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  cambridgeStageLabel: { id: string; en: string };
  backdropImage: string;
  accentHex: string;
  stages: StageDef[];
}

export interface BadgeDef {
  id: string;
  icon: string;
  title: { id: string; en: string };
  description: { id: string; en: string };
}

export interface StickerDef {
  id: string;
  title: { id: string; en: string };
  emoji: string;
  worldId: string;
  rarity: 'common' | 'rare' | 'epic';
}

export interface StageProgress {
  completed: boolean;
  stars: number; // 0-3
  bestScore: number;
  attempts: number;
}

export interface StrandStats {
  answered: number;
  correct: number;
  totalTimeMs: number;
}

export interface SessionRecord {
  id: string;
  dateIso: string;
  mode: 'adventure' | 'daily' | 'practice' | 'multiplayer';
  stageId?: string;
  grade: GradeLevel;
  questionsTotal: number;
  questionsCorrect: number;
  score: number;
  avgTimeSec: number;
}

export interface ParentalControls {
  targetGrade: GradeLevel | 'adaptive';
  difficulty: DifficultyTier;
  timeLimitSec: 0 | 30 | 20 | 15;
  voiceAutoRead: boolean;
  multiplayerEnabled: boolean;
}

export interface PlayerProfile {
  avatar: AvatarConfig;
  xp: number;
  coins: number;
  totalScore: number;
  bestCombo: number;
  streakDays: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
  dailyCompletedDate: string | null;
  claimedStreakDays: number[];
  unlockedBadges: string[];
  unlockedStickers: string[];
  unlockedAccessories: AvatarAccessory[];
  stageProgress: Record<string, StageProgress>;
  strandStats: Record<CambridgeStrand, StrandStats>;
  gradeStats: Record<GradeLevel, { answered: number; correct: number }>;
  sessions: SessionRecord[];
  tutorialCompleted: boolean;
  controls: ParentalControls;
  multiplayerWins: number;
}
