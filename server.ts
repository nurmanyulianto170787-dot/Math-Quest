import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import { generatePracticeQuestions } from './src/data/curriculum.ts';
import type { GradeLevel, MathQuestion } from './src/types/game.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface PlayerInRoom {
  id: string;
  name: string;
  avatarBase: string;
  avatarColor: string;
  score: number;
  answeredCurrent: boolean;
  lastCorrect: boolean | null;
  ws: WebSocket;
}

interface BattleRoom {
  code: string;
  grade: GradeLevel;
  hostId: string;
  status: 'waiting' | 'playing' | 'finished';
  players: PlayerInRoom[];
  questions: MathQuestion[];
  currentIndex: number;
  questionStartedAt: number;
  roundTimer?: NodeJS.Timeout;
}

const rooms = new Map<string, BattleRoom>();

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return rooms.has(code) ? generateRoomCode() : code;
}

function safeSend(ws: WebSocket, payload: unknown) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function serializeRoom(room: BattleRoom) {
  return {
    code: room.code,
    grade: room.grade,
    hostId: room.hostId,
    status: room.status,
    currentIndex: room.currentIndex,
    totalQuestions: room.questions.length,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      avatarBase: p.avatarBase,
      avatarColor: p.avatarColor,
      score: p.score,
      answeredCurrent: p.answeredCurrent,
      lastCorrect: p.lastCorrect,
    })),
  };
}

function broadcastRoom(room: BattleRoom, event: string, extra: Record<string, unknown> = {}) {
  const payload = { event, room: serializeRoom(room), ...extra };
  for (const p of room.players) {
    safeSend(p.ws, payload);
  }
}

function advanceRound(room: BattleRoom) {
  if (room.roundTimer) {
    clearTimeout(room.roundTimer);
    room.roundTimer = undefined;
  }
  const nextIdx = room.currentIndex + 1;
  if (nextIdx >= room.questions.length) {
    room.status = 'finished';
    broadcastRoom(room, 'battle:finished');
    return;
  }
  room.currentIndex = nextIdx;
  room.questionStartedAt = Date.now();
  for (const p of room.players) {
    p.answeredCurrent = false;
    p.lastCorrect = null;
  }
  const q = room.questions[nextIdx];
  broadcastRoom(room, 'battle:question', {
    question: {
      id: q.id,
      grade: q.grade,
      strand: q.strand,
      cambridgeCode: q.cambridgeCode,
      prompt: q.prompt,
      expression: q.expression,
      choices: q.choices,
      visualAid: q.visualAid,
    },
    timeLimitMs: 20000,
  });

  room.roundTimer = setTimeout(() => {
    advanceRound(room);
  }, 20500);
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', activeRooms: rooms.size });
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    try {
      const pathname = new URL(req.url || '/', 'http://localhost').pathname;
      if (pathname === '/ws') {
        wss.handleUpgrade(req, socket, head, (ws) => {
          wss.emit('connection', ws, req);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', (ws) => {
    let joinedRoomCode: string | null = null;
    let playerId = `p_${Math.random().toString(36).slice(2, 10)}`;

    safeSend(ws, { event: 'connected', playerId });

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as {
          action: string;
          code?: string;
          name?: string;
          avatarBase?: string;
          avatarColor?: string;
          grade?: GradeLevel;
          choiceIndex?: number;
        };

        if (msg.action === 'create_room') {
          const code = generateRoomCode();
          const grade: GradeLevel = msg.grade && [3, 4, 5, 6].includes(msg.grade) ? msg.grade : 4;
          const player: PlayerInRoom = {
            id: playerId,
            name: (msg.name || 'Player 1').slice(0, 18),
            avatarBase: msg.avatarBase || 'explorer',
            avatarColor: msg.avatarColor || '#0d9488',
            score: 0,
            answeredCurrent: false,
            lastCorrect: null,
            ws,
          };
          const room: BattleRoom = {
            code,
            grade,
            hostId: playerId,
            status: 'waiting',
            players: [player],
            questions: [],
            currentIndex: -1,
            questionStartedAt: 0,
          };
          rooms.set(code, room);
          joinedRoomCode = code;
          broadcastRoom(room, 'room:update');
          return;
        }

        if (msg.action === 'join_room') {
          const code = (msg.code || '').trim().toUpperCase();
          const room = rooms.get(code);
          if (!room) {
            safeSend(ws, { event: 'error', message: 'Room not found' });
            return;
          }
          if (room.status !== 'waiting') {
            safeSend(ws, { event: 'error', message: 'Battle already started' });
            return;
          }
          if (room.players.length >= 4) {
            safeSend(ws, { event: 'error', message: 'Room is full' });
            return;
          }
          const existing = room.players.find((p) => p.id === playerId);
          if (!existing) {
            room.players.push({
              id: playerId,
              name: (msg.name || `Player ${room.players.length + 1}`).slice(0, 18),
              avatarBase: msg.avatarBase || 'owl',
              avatarColor: msg.avatarColor || '#0284c7',
              score: 0,
              answeredCurrent: false,
              lastCorrect: null,
              ws,
            });
          }
          joinedRoomCode = code;
          broadcastRoom(room, 'room:update');
          return;
        }

        if (msg.action === 'start_battle') {
          if (!joinedRoomCode) return;
          const room = rooms.get(joinedRoomCode);
          if (!room || room.hostId !== playerId || room.status !== 'waiting') return;
          room.questions = generatePracticeQuestions(room.grade, 'all', 8, 'standard');
          room.status = 'playing';
          room.currentIndex = -1;
          for (const p of room.players) {
            p.score = 0;
          }
          advanceRound(room);
          return;
        }

        if (msg.action === 'submit_answer') {
          if (!joinedRoomCode) return;
          const room = rooms.get(joinedRoomCode);
          if (!room || room.status !== 'playing') return;
          const player = room.players.find((p) => p.id === playerId);
          const q = room.questions[room.currentIndex];
          if (!player || !q || player.answeredCurrent) return;

          const isCorrect = msg.choiceIndex === q.correctIndex;
          player.answeredCurrent = true;
          player.lastCorrect = isCorrect;
          if (isCorrect) {
            const elapsedMs = Date.now() - room.questionStartedAt;
            const speedBonus = Math.max(0, Math.round((20000 - elapsedMs) / 250));
            player.score += 100 + speedBonus;
          }

          broadcastRoom(room, 'room:update');

          if (room.players.every((p) => p.answeredCurrent)) {
            setTimeout(() => {
              if (room.status === 'playing') {
                advanceRound(room);
              }
            }, 900);
          }
        }
      } catch {
        // ignore malformed socket messages
      }
    });

    ws.on('close', () => {
      if (!joinedRoomCode) return;
      const room = rooms.get(joinedRoomCode);
      if (!room) return;
      room.players = room.players.filter((p) => p.id !== playerId);
      if (room.players.length === 0) {
        if (room.roundTimer) clearTimeout(room.roundTimer);
        rooms.delete(joinedRoomCode);
      } else {
        if (room.hostId === playerId) {
          room.hostId = room.players[0].id;
        }
        broadcastRoom(room, 'room:update');
      }
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: { server },
        hmr: process.env.DISABLE_HMR === 'true' ? false : true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  server.listen(port, '0.0.0.0', () => {
    console.log(`MathQuest server running on http://0.0.0.0:${port}`);
  });
}

startServer();
