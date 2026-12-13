import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Swords, Trophy, Users, WifiOff, Play } from 'lucide-react';
import { GradeLevel, Language, MathQuestion, PlayerProfile } from '../types/game';
import { generatePracticeQuestions } from '../data/curriculum';
import { t } from '../data/i18n';
import { soundEngine } from '../utils/audio';
import { AvatarSvg } from './AvatarSvg';
import { VisualAidSvg } from './VisualAidSvg';

interface MultiplayerViewProps {
  lang: Language;
  profile: PlayerProfile;
  isOnline: boolean;
  onRecordWin: () => void;
  onBack: () => void;
}

interface RoomPlayer {
  id: string;
  name: string;
  avatarBase: string;
  avatarColor: string;
  score: number;
  answeredCurrent: boolean;
  lastCorrect: boolean | null;
}

interface RoomState {
  code: string;
  grade: GradeLevel;
  hostId: string;
  status: 'waiting' | 'playing' | 'finished';
  currentIndex: number;
  totalQuestions: number;
  players: RoomPlayer[];
}

interface SocketQuestion {
  id: string;
  grade: GradeLevel;
  strand: string;
  cambridgeCode: string;
  prompt: { id: string; en: string };
  expression?: string;
  choices: string[];
  visualAid?: MathQuestion['visualAid'];
}

export const MultiplayerView: React.FC<MultiplayerViewProps> = ({
  lang,
  profile,
  isOnline,
  onRecordWin,
  onBack,
}) => {
  const [modeTab, setModeTab] = useState<'online' | 'local'>(
    isOnline && profile.controls.multiplayerEnabled ? 'online' : 'local'
  );
  const [grade, setGrade] = useState<GradeLevel>(
    profile.controls.targetGrade === 'adaptive' ? 4 : profile.controls.targetGrade
  );

  // Online WebSocket State
  const wsRef = useRef<WebSocket | null>(null);
  const [myPlayerId, setMyPlayerId] = useState<string | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [joinCode, setJoinCode] = useState('');
  const [onlineQuestion, setOnlineQuestion] = useState<SocketQuestion | null>(null);
  const [wsError, setWsError] = useState<string | null>(null);
  const [winRecorded, setWinRecorded] = useState(false);

  // Offline 2-Player Local Duel State
  const [localPhase, setLocalPhase] = useState<'SETUP' | 'DUEL' | 'RESULT'>('SETUP');
  const [localQuestions, setLocalQuestions] = useState<MathQuestion[]>([]);
  const [localIdx, setLocalIdx] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [p1Picked, setP1Picked] = useState<number | null>(null);
  const [p2Picked, setP2Picked] = useState<number | null>(null);
  const [roundWinnerMsg, setRoundWinnerMsg] = useState<string | null>(null);

  useEffect(() => {
    if (modeTab !== 'online' || !isOnline || !profile.controls.multiplayerEnabled) return;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
    wsRef.current = ws;

    ws.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        if (data.event === 'connected') {
          setMyPlayerId(data.playerId);
        } else if (data.event === 'room:update') {
          setRoom(data.room);
          setWsError(null);
        } else if (data.event === 'battle:question') {
          setRoom(data.room);
          setOnlineQuestion(data.question);
          setWinRecorded(false);
        } else if (data.event === 'battle:finished') {
          setRoom(data.room);
          setOnlineQuestion(null);
          soundEngine.playStageClear();
        } else if (data.event === 'error') {
          setWsError(data.message);
        }
      } catch {
        // ignore
      }
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [modeTab, isOnline, profile.controls.multiplayerEnabled]);

  useEffect(() => {
    if (room?.status === 'finished' && myPlayerId && !winRecorded) {
      const sorted = [...room.players].sort((a, b) => b.score - a.score);
      if (sorted[0]?.id === myPlayerId && sorted[0].score > 0) {
        setWinRecorded(true);
        onRecordWin();
      }
    }
  }, [room, myPlayerId, winRecorded, onRecordWin]);

  const sendSocket = (payload: Record<string, unknown>) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  };

  // Offline Local Duel helpers
  const startLocalDuel = () => {
    soundEngine.playClick();
    setLocalQuestions(generatePracticeQuestions(grade, 'all', 8, 'standard'));
    setLocalIdx(0);
    setP1Score(0);
    setP2Score(0);
    setP1Picked(null);
    setP2Picked(null);
    setRoundWinnerMsg(null);
    setLocalPhase('DUEL');
  };

  const handleLocalPick = (player: 1 | 2, choiceIdx: number) => {
    if (roundWinnerMsg) return;
    const q = localQuestions[localIdx];
    if (!q) return;

    if (player === 1 && p1Picked !== null) return;
    if (player === 2 && p2Picked !== null) return;

    if (player === 1) setP1Picked(choiceIdx);
    else setP2Picked(choiceIdx);

    if (choiceIdx === q.correctIndex) {
      soundEngine.playCorrect(1);
      if (player === 1) setP1Score((s) => s + 100);
      else setP2Score((s) => s + 100);
      setRoundWinnerMsg(
        player === 1
          ? `${t(lang, 'player1')} +100!`
          : `${t(lang, 'player2')} +100!`
      );
      setTimeout(() => {
        if (localIdx + 1 >= localQuestions.length) {
          soundEngine.playStageClear();
          setLocalPhase('RESULT');
        } else {
          setLocalIdx((i) => i + 1);
          setP1Picked(null);
          setP2Picked(null);
          setRoundWinnerMsg(null);
        }
      }, 900);
    } else {
      soundEngine.playWrong();
      // If both picked wrong, advance
      const otherPickedWrong =
        (player === 1 && p2Picked !== null && p2Picked !== q.correctIndex) ||
        (player === 2 && p1Picked !== null && p1Picked !== q.correctIndex);
      if (otherPickedWrong) {
        setRoundWinnerMsg(lang === 'id' ? `Jawaban benar: ${q.choices[q.correctIndex]}` : `Answer: ${q.choices[q.correctIndex]}`);
        setTimeout(() => {
          if (localIdx + 1 >= localQuestions.length) {
            setLocalPhase('RESULT');
          } else {
            setLocalIdx((i) => i + 1);
            setP1Picked(null);
            setP2Picked(null);
            setRoundWinnerMsg(null);
          }
        }, 1100);
      }
    }
  };

  const meOnline = room?.players.find((p) => p.id === myPlayerId);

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
          <h1 className="text-lg sm:text-xl font-bold truncate">{t(lang, 'multiplayerTitle')}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{t(lang, 'multiplayerSubtitle')}</p>
        </div>

        <div className="w-20" />
      </div>

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-8 py-6 flex flex-col gap-6">
        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl w-fit">
          <button
            onClick={() => {
              soundEngine.playClick();
              setModeTab('online');
            }}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              modeTab === 'online'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t(lang, 'onlineTab')}
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              setModeTab('local');
            }}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              modeTab === 'local'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t(lang, 'localTab')}
          </button>
        </div>

        {/* ONLINE WEBSOCKET BATTLE */}
        {modeTab === 'online' && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
            {!isOnline || !profile.controls.multiplayerEnabled ? (
              <div className="py-10 text-center flex flex-col items-center gap-3">
                <WifiOff className="w-10 h-10 text-amber-500" />
                <p className="text-base font-bold">
                  {!profile.controls.multiplayerEnabled
                    ? lang === 'id'
                      ? 'Multiplayer online dinonaktifkan di Kontrol Orang Tua.'
                      : 'Online multiplayer is disabled in Parental Controls.'
                    : lang === 'id'
                    ? 'Kamu sedang offline. Gunakan tab Duel 2 Pemain Offline!'
                    : 'You are currently offline. Switch to Offline 2-Player Duel!'}
                </p>
              </div>
            ) : !room ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Swords className="w-5 h-5 theme-text-primary" />
                    <span>{t(lang, 'createRoom')}</span>
                  </h2>
                  <div className="grid grid-cols-4 gap-2">
                    {([3, 4, 5, 6] as GradeLevel[]).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGrade(g)}
                        className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                          grade === g
                            ? 'theme-border-primary bg-teal-50 dark:bg-teal-950/40 theme-text-primary'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {t(lang, 'gradeLabel')} {g}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      sendSocket({
                        action: 'create_room',
                        name: profile.avatar.name,
                        avatarBase: profile.avatar.base,
                        avatarColor: profile.avatar.color,
                        grade,
                      });
                    }}
                    className="mt-auto rounded-xl theme-bg-primary py-3 text-sm font-bold text-white cursor-pointer"
                  >
                    {t(lang, 'createRoom')}
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Users className="w-5 h-5 theme-text-primary" />
                    <span>{t(lang, 'joinRoom')}</span>
                  </h2>
                  <input
                    type="text"
                    maxLength={4}
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder={t(lang, 'roomCodePlaceholder')}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-base font-mono-math font-bold uppercase tracking-widest"
                  />
                  {wsError && <p className="text-xs font-semibold text-rose-600">{wsError}</p>}
                  <button
                    disabled={joinCode.trim().length < 4}
                    onClick={() => {
                      soundEngine.playClick();
                      sendSocket({
                        action: 'join_room',
                        code: joinCode,
                        name: profile.avatar.name,
                        avatarBase: profile.avatar.base,
                        avatarColor: profile.avatar.color,
                      });
                    }}
                    className="mt-auto rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 py-3 text-sm font-bold cursor-pointer disabled:opacity-40"
                  >
                    {t(lang, 'joinRoom')}
                  </button>
                </div>
              </div>
            ) : room.status === 'waiting' ? (
              <div className="text-center flex flex-col items-center gap-5 py-4">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'waitingForPlayer')}
                </p>
                <div className="rounded-2xl border-2 border-dashed theme-border-primary px-8 py-4 text-4xl font-mono-math font-extrabold tracking-widest">
                  {room.code}
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-2">
                  {room.players.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center gap-3"
                    >
                      <AvatarSvg
                        base={p.avatarBase as PlayerProfile['avatar']['base']}
                        color={p.avatarColor}
                        accessory="none"
                        size={44}
                      />
                      <span className="text-sm font-bold">{p.name}</span>
                    </div>
                  ))}
                </div>
                {room.hostId === myPlayerId && (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      sendSocket({ action: 'start_battle' });
                    }}
                    className="mt-2 inline-flex items-center gap-2 rounded-xl theme-bg-primary px-6 py-3.5 text-sm font-bold text-white cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{t(lang, 'startBattle')}</span>
                  </button>
                )}
              </div>
            ) : room.status === 'playing' && onlineQuestion ? (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-500">
                    {t(lang, 'questionOf')} {room.currentIndex + 1}/{room.totalQuestions} · Cambridge {onlineQuestion.cambridgeCode}
                  </span>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-bold tabular-nums">
                    {room.players.map((p) => (
                      <span key={p.id} className={p.id === myPlayerId ? 'theme-text-primary' : ''}>
                        {p.name}: {p.score}
                      </span>
                    ))}
                  </div>
                </div>

                <h2 className="text-xl font-bold">{onlineQuestion.prompt[lang]}</h2>
                {(onlineQuestion.expression || onlineQuestion.visualAid) && (
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 flex flex-col items-center gap-3">
                    {onlineQuestion.visualAid && <VisualAidSvg aid={onlineQuestion.visualAid} />}
                    {onlineQuestion.expression && (
                      <div className="font-mono-math text-2xl font-bold">{onlineQuestion.expression}</div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {onlineQuestion.choices.map((c, idx) => (
                    <button
                      key={idx}
                      disabled={Boolean(meOnline?.answeredCurrent)}
                      onClick={() => {
                        soundEngine.playClick();
                        sendSocket({ action: 'submit_answer', choiceIndex: idx });
                      }}
                      className="min-h-[54px] rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-teal-500 px-5 py-3 text-left font-mono-math text-lg font-bold cursor-pointer disabled:opacity-60"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-6 flex flex-col items-center gap-4">
                <Trophy className="w-12 h-12 text-amber-500" />
                <h2 className="text-2xl font-extrabold">{t(lang, 'battleWinner')}</h2>
                <div className="w-full max-w-md flex flex-col gap-2.5">
                  {[...room.players]
                    .sort((a, b) => b.score - a.score)
                    .map((p, idx) => (
                      <div
                        key={p.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between font-bold tabular-nums"
                      >
                        <span>#{idx + 1} · {p.name}</span>
                        <span className="theme-text-primary">{p.score}</span>
                      </div>
                    ))}
                </div>
                <button
                  onClick={() => setRoom(null)}
                  className="mt-2 rounded-xl theme-bg-primary px-6 py-3 text-sm font-bold text-white cursor-pointer"
                >
                  {t(lang, 'playAgain')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* OFFLINE 2-PLAYER LOCAL DUEL */}
        {modeTab === 'local' && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
            {localPhase === 'SETUP' && (
              <div className="flex flex-col items-center text-center gap-5 py-4">
                <Swords className="w-12 h-12 theme-text-primary" />
                <div>
                  <h2 className="text-xl font-bold">{t(lang, 'localTab')}</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {lang === 'id'
                      ? 'Dua pemain berlomba menjawab cepat di satu layar — berfungsi 100% offline!'
                      : 'Two players race to solve first on one screen — works 100% offline!'}
                  </p>
                </div>
                <div className="flex gap-2">
                  {([3, 4, 5, 6] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGrade(g)}
                      className={`rounded-xl border px-4 py-2 text-sm font-bold cursor-pointer ${
                        grade === g
                          ? 'theme-border-primary bg-teal-50 dark:bg-teal-950/40 theme-text-primary'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {t(lang, 'gradeLabel')} {g}
                    </button>
                  ))}
                </div>
                <button
                  onClick={startLocalDuel}
                  className="rounded-xl theme-bg-primary px-7 py-3.5 text-sm font-bold text-white cursor-pointer"
                >
                  {t(lang, 'startBattle')}
                </button>
              </div>
            )}

            {localPhase === 'DUEL' && localQuestions[localIdx] && (
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between text-sm font-extrabold tabular-nums">
                  <span className="text-teal-600 dark:text-teal-400">
                    {t(lang, 'player1')}: {p1Score}
                  </span>
                  <span className="text-slate-500">
                    {localIdx + 1}/{localQuestions.length}
                  </span>
                  <span className="text-amber-600 dark:text-amber-400">
                    {t(lang, 'player2')}: {p2Score}
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-5 text-center">
                  <p className="text-base sm:text-lg font-bold">{localQuestions[localIdx].prompt[lang]}</p>
                  {localQuestions[localIdx].expression && (
                    <div className="mt-2 font-mono-math text-2xl font-extrabold">
                      {localQuestions[localIdx].expression}
                    </div>
                  )}
                  {roundWinnerMsg && (
                    <div className="mt-3 text-sm font-extrabold theme-text-primary">{roundWinnerMsg}</div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Player 1 Pad */}
                  <div className="rounded-2xl border border-teal-200 dark:border-teal-800 p-4">
                    <div className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-3">
                      {t(lang, 'player1')}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {localQuestions[localIdx].choices.map((c, idx) => (
                        <button
                          key={idx}
                          disabled={p1Picked !== null || Boolean(roundWinnerMsg)}
                          onClick={() => handleLocalPick(1, idx)}
                          className={`min-h-[52px] rounded-xl border-2 font-mono-math text-base font-bold cursor-pointer ${
                            p1Picked === idx
                              ? idx === localQuestions[localIdx].correctIndex
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                                : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                              : 'border-slate-200 dark:border-slate-700 hover:border-teal-500'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Player 2 Pad */}
                  <div className="rounded-2xl border border-amber-200 dark:border-amber-800 p-4">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-3">
                      {t(lang, 'player2')}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {localQuestions[localIdx].choices.map((c, idx) => (
                        <button
                          key={idx}
                          disabled={p2Picked !== null || Boolean(roundWinnerMsg)}
                          onClick={() => handleLocalPick(2, idx)}
                          className={`min-h-[52px] rounded-xl border-2 font-mono-math text-base font-bold cursor-pointer ${
                            p2Picked === idx
                              ? idx === localQuestions[localIdx].correctIndex
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                                : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                              : 'border-slate-200 dark:border-slate-700 hover:border-amber-500'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {localPhase === 'RESULT' && (
              <div className="text-center py-6 flex flex-col items-center gap-4">
                <Trophy className="w-12 h-12 text-amber-500" />
                <h2 className="text-2xl font-extrabold">
                  {p1Score === p2Score
                    ? t(lang, 'battleTie')
                    : p1Score > p2Score
                    ? `${t(lang, 'player1')} — ${t(lang, 'battleWinner')}`
                    : `${t(lang, 'player2')} — ${t(lang, 'battleWinner')}`}
                </h2>
                <p className="text-base font-bold tabular-nums">
                  {t(lang, 'player1')}: {p1Score} · {t(lang, 'player2')}: {p2Score}
                </p>
                <button
                  onClick={startLocalDuel}
                  className="rounded-xl theme-bg-primary px-6 py-3 text-sm font-bold text-white cursor-pointer"
                >
                  {t(lang, 'playAgain')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
