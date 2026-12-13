import React, { useState } from 'react';
import { ArrowLeft, Award, Lock, Check, Flame } from 'lucide-react';
import { AvatarAccessory, AvatarBase, Language, PlayerProfile } from '../types/game';
import { BADGES, DAILY_STREAK_REWARDS, STICKERS } from '../data/curriculum';
import { t } from '../data/i18n';
import { AvatarSvg } from './AvatarSvg';
import { soundEngine } from '../utils/audio';

interface RewardsViewProps {
  lang: Language;
  profile: PlayerProfile;
  onUpdateProfile: (updater: (prev: PlayerProfile) => PlayerProfile) => void;
  onBack: () => void;
}

const AVATAR_BASES: Array<{ id: AvatarBase; label: { id: string; en: string } }> = [
  { id: 'explorer', label: { id: 'Petualang', en: 'Explorer' } },
  { id: 'owl', label: { id: 'Burung Hantu', en: 'Scholar Owl' } },
  { id: 'astronaut', label: { id: 'Astronot', en: 'Astronaut' } },
  { id: 'otter', label: { id: 'Berang-berang', en: 'River Otter' } },
];

const AVATAR_COLORS = ['#0d9488', '#0284c7', '#4f46e5', '#d97706', '#e11d48', '#16a34a'];

const ACCESSORIES: Array<{ id: AvatarAccessory; cost: number; label: { id: string; en: string } }> = [
  { id: 'none', cost: 0, label: { id: 'Tanpa Aksesori', en: 'None' } },
  { id: 'hat', cost: 40, label: { id: 'Topi Penjelajah', en: 'Explorer Hat' } },
  { id: 'visor', cost: 60, label: { id: 'Kacamata Angkasa', en: 'Space Visor' } },
  { id: 'cape', cost: 80, label: { id: 'Jubah Pahlawan', en: 'Hero Cape' } },
  { id: 'crown', cost: 100, label: { id: 'Mahkota Juara', en: 'Champion Crown' } },
];

export const RewardsView: React.FC<RewardsViewProps> = ({
  lang,
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [tab, setTab] = useState<'avatar' | 'badges' | 'stickers'>('avatar');

  const handleEquipOrBuyAccessory = (acc: AvatarAccessory, cost: number) => {
    soundEngine.playClick();
    if (profile.unlockedAccessories.includes(acc)) {
      onUpdateProfile((prev) => ({
        ...prev,
        avatar: { ...prev.avatar, accessory: acc },
      }));
      return;
    }
    if (profile.coins >= cost) {
      soundEngine.playBadgeUnlock();
      onUpdateProfile((prev) => ({
        ...prev,
        coins: prev.coins - cost,
        unlockedAccessories: [...prev.unlockedAccessories, acc],
        avatar: { ...prev.avatar, accessory: acc },
      }));
    }
  };

  const handleClaimStreakDay = (day: number, coins: number, accessory?: AvatarAccessory) => {
    if (profile.streakDays < day || profile.claimedStreakDays.includes(day)) return;
    soundEngine.playBadgeUnlock();
    onUpdateProfile((prev) => ({
      ...prev,
      coins: prev.coins + coins,
      claimedStreakDays: [...prev.claimedStreakDays, day],
      unlockedAccessories:
        accessory && !prev.unlockedAccessories.includes(accessory)
          ? [...prev.unlockedAccessories, accessory]
          : prev.unlockedAccessories,
    }));
  };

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

        <h1 className="text-lg sm:text-xl font-bold truncate">{t(lang, 'rewardsTitle')}</h1>

        <div className="text-sm font-bold tabular-nums whitespace-nowrap">
          {profile.coins} {lang === 'id' ? 'Koin' : 'Coins'}
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-8 py-6 flex flex-col gap-6">
        {/* Segmented tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl w-fit">
          {(['avatar', 'badges', 'stickers'] as const).map((key) => (
            <button
              key={key}
              onClick={() => {
                soundEngine.playClick();
                setTab(key);
              }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tab === key
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {t(lang, `${key}Tab`)}
            </button>
          ))}
        </div>

        {tab === 'avatar' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Avatar Preview Card */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col items-center text-center">
              <AvatarSvg
                base={profile.avatar.base}
                color={profile.avatar.color}
                accessory={profile.avatar.accessory}
                size={140}
              />
              <label className="mt-4 w-full text-left text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t(lang, 'playerName')}
              </label>
              <input
                type="text"
                maxLength={18}
                value={profile.avatar.name}
                onChange={(e) =>
                  onUpdateProfile((prev) => ({
                    ...prev,
                    avatar: { ...prev.avatar, name: e.target.value },
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {profile.xp} XP · {profile.unlockedBadges.length}/{BADGES.length} {t(lang, 'badgesTab')}
              </p>
            </div>

            {/* Customization Controls */}
            <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col gap-6">
              <div>
                <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {t(lang, 'chooseCharacter')}
                </h2>
                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {AVATAR_BASES.map((b) => {
                    const active = profile.avatar.base === b.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => {
                          soundEngine.playClick();
                          onUpdateProfile((prev) => ({
                            ...prev,
                            avatar: { ...prev.avatar, base: b.id },
                          }));
                        }}
                        className={`rounded-xl border p-3 flex flex-col items-center gap-2 cursor-pointer transition-all ${
                          active
                            ? 'theme-border-primary bg-teal-50/50 dark:bg-teal-950/30 ring-2 ring-teal-500/20'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <AvatarSvg base={b.id} color={profile.avatar.color} accessory="none" size={56} />
                        <span className="text-xs font-semibold">{b.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {t(lang, 'chooseColor')}
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      aria-label={`Color ${c}`}
                      onClick={() => {
                        soundEngine.playClick();
                        onUpdateProfile((prev) => ({
                          ...prev,
                          avatar: { ...prev.avatar, color: c },
                        }));
                      }}
                      style={{ backgroundColor: c }}
                      className={`h-10 w-10 rounded-full cursor-pointer transition-transform flex items-center justify-center ${
                        profile.avatar.color === c ? 'scale-110 ring-4 ring-slate-900/20 dark:ring-white/30' : ''
                      }`}
                    >
                      {profile.avatar.color === c && <Check className="w-5 h-5 text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {t(lang, 'chooseAccessory')}
                </h2>
                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {ACCESSORIES.map((acc) => {
                    const owned = profile.unlockedAccessories.includes(acc.id);
                    const equipped = profile.avatar.accessory === acc.id;
                    const canBuy = profile.coins >= acc.cost;
                    return (
                      <button
                        key={acc.id}
                        disabled={!owned && !canBuy}
                        onClick={() => handleEquipOrBuyAccessory(acc.id, acc.cost)}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          equipped
                            ? 'theme-border-primary bg-teal-50/50 dark:bg-teal-950/30 ring-2 ring-teal-500/20'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="text-sm font-bold">{acc.label[lang]}</div>
                        <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {equipped
                            ? lang === 'id' ? 'Dipakai' : 'Equipped'
                            : owned
                            ? lang === 'id' ? 'Terbuka · Pakai' : 'Unlocked · Equip'
                            : `${acc.cost} ${lang === 'id' ? 'Koin' : 'Coins'}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'badges' && (
          <div className="flex flex-col gap-6">
            {/* 7-Day Streak Reward Calendar */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Flame className="w-5 h-5 text-amber-500" />
                  <h2 className="text-base font-bold">{t(lang, 'streakCalendar')}</h2>
                </div>
                <span className="text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {profile.streakDays} {t(lang, 'streakDays')}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {DAILY_STREAK_REWARDS.map((r) => {
                  const reached = profile.streakDays >= r.day;
                  const claimed = profile.claimedStreakDays.includes(r.day);
                  return (
                    <button
                      key={r.day}
                      disabled={!reached || claimed}
                      onClick={() => handleClaimStreakDay(r.day, r.coins, r.accessory)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        claimed
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : reached
                          ? 'theme-border-primary bg-amber-50 dark:bg-amber-950/30 cursor-pointer shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 opacity-60'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {lang === 'id' ? `Hari ${r.day}` : `Day ${r.day}`}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {r.label[lang]}
                      </div>
                      <div className="mt-2 text-[11px] font-bold theme-text-primary">
                        {claimed
                          ? lang === 'id' ? 'Diklaim' : 'Claimed'
                          : reached
                          ? lang === 'id' ? 'Klaim!' : 'Claim!'
                          : lang === 'id' ? 'Terkunci' : 'Locked'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BADGES.map((b) => {
                const unlocked = profile.unlockedBadges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-2xl border p-5 flex items-start gap-4 ${
                      unlocked
                        ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm'
                        : 'border-slate-200/70 dark:border-slate-800/70 bg-slate-100/70 dark:bg-slate-900/40 opacity-65'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 ${
                        unlocked
                          ? 'theme-bg-primary text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {unlocked ? <Award className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {b.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {b.description[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'stickers' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {STICKERS.map((st) => {
              const unlocked = profile.unlockedStickers.includes(st.id);
              return (
                <div
                  key={st.id}
                  className={`rounded-2xl border p-5 flex flex-col items-center text-center ${
                    unlocked
                      ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm'
                      : 'border-slate-200/70 dark:border-slate-800/70 bg-slate-100/70 dark:bg-slate-900/40 opacity-60'
                  }`}
                >
                  <div className="text-5xl leading-none select-none">
                    {unlocked ? st.emoji : '❓'}
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {st.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 capitalize">
                    {st.rarity}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
