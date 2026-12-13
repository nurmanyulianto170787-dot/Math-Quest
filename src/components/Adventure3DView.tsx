import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  Award,
  CheckCircle2,
  Compass,
  Flame,
  Heart,
  Lightbulb,
  LogOut,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  Language,
  MathQuestion,
  PlayerProfile,
  StageDef,
  WorldDef,
} from '../types/game';
import { BADGES, STICKERS, generateStageQuestions } from '../data/curriculum';
import { t } from '../data/i18n';
import {
  soundEngine,
  speakPraise,
  speakText,
  speakWrongCue,
  stopSpeaking,
} from '../utils/audio';
import { createProceduralTextures, getWorld3DPalette } from '../three/proceduralTextures';
import { animateAvatar3D, buildAvatar3D } from '../three/avatar3d';
import { buildObbyWorld3D, ObbyWorld3D, resolveObbyStep } from '../three/worldBuilder3d';
import { VisualAidSvg } from './VisualAidSvg';

interface Adventure3DViewProps {
  lang: Language;
  profile: PlayerProfile;
  world: WorldDef;
  stage: StageDef;
  questions: MathQuestion[];
  muted: boolean;
  onToggleMute: () => void;
  onAnswerRecorded: (q: MathQuestion, isCorrect: boolean, timeMs: number) => void;
  onStageComplete: (result: {
    mode: 'adventure';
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
  onSwitchTo2D: () => void;
  onRestart: () => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return true;
  }
}

// Pre-allocated scratch vectors/quaternions for zero-GC render loop
const _moveDir = new THREE.Vector3();
const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _camTarget = new THREE.Vector3();
const _desiredCamPos = new THREE.Vector3();

export const Adventure3DView: React.FC<Adventure3DViewProps> = ({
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
  onSwitchTo2D,
  onRestart,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  const maxHearts = stage.isBoss ? 4 : 3;
  const [hearts, setHearts] = useState(maxHearts);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [coinsCollected, setCoinsCollected] = useState(0);
  const [gatesCleared, setGatesCleared] = useState(0);
  const [paused, setPaused] = useState(false);
  const [summaryMode, setSummaryMode] = useState<'none' | 'victory' | 'defeat'>('none');
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);

  // Active Math Gate Modal State
  const [activeGateIndex, setActiveGateIndex] = useState<number | null>(null);
  const [gateQuestions, setGateQuestions] = useState<MathQuestion[]>(() => questions);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Backup question pool in case student answers a gate wrong and gets a fresh retry question
  const backupPoolRef = useRef<MathQuestion[]>([]);
  useEffect(() => {
    backupPoolRef.current = generateStageQuestions(stage.id, profile.controls.difficulty);
  }, [stage.id, profile.controls.difficulty]);

  const obbyWorldRef = useRef<ObbyWorld3D | null>(null);
  const qStartRef = useRef<number>(Date.now());
  const totalTimeRef = useRef<number>(0);
  const keysRef = useRef<Record<string, boolean>>({});
  const joyInputRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchSprintRef = useRef<boolean>(false);
  const jumpBufferRef = useRef<number>(0);

  // Synced refs for render loop so React state never tears down WebGL
  const loopStateRef = useRef({
    paused: false,
    modalOpen: false,
    summaryMode: 'none' as 'none' | 'victory' | 'defeat',
    celebrating: false,
    gatesCleared: 0,
    totalGates: questions.length,
  });
  useEffect(() => {
    loopStateRef.current.paused = paused;
    loopStateRef.current.modalOpen = activeGateIndex !== null;
    loopStateRef.current.summaryMode = summaryMode;
    loopStateRef.current.gatesCleared = gatesCleared;
  }, [paused, activeGateIndex, summaryMode, gatesCleared]);

  const callbacksRef = useRef({
    onCoinPickup: (count: number) => {
      soundEngine.playCoin();
      setCoinsCollected((c) => c + count);
      setScore((s) => s + count * 15);
    },
    onTriggerGate: (gateIdx: number) => {
      setActiveGateIndex((prev) => {
        if (prev !== null) return prev;
        qStartRef.current = Date.now();
        setSelectedChoice(null);
        setShowHint(false);
        return gateIdx;
      });
    },
    onReachTreasure: () => {
      const world3d = obbyWorldRef.current;
      if (!world3d || world3d.treasure.opened) return;
      if (loopStateRef.current.gatesCleared < loopStateRef.current.totalGates) return;

      world3d.treasure.opened = true;
      loopStateRef.current.celebrating = true;
      soundEngine.playTreasureOpen();
      stopSpeaking();

      setTimeout(() => {
        setSummaryMode('victory');
      }, 1350);
    },
  });

  // Finalize Victory / Defeat profile recording once when summaryMode switches
  const completedReportedRef = useRef(false);
  useEffect(() => {
    if (summaryMode === 'none' || completedReportedRef.current) return;
    completedReportedRef.current = true;
    const passed = summaryMode === 'victory';
    const denom = Math.max(1, totalAnswered);
    const ratio = correctCount / denom;
    const stars = passed ? (ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : 1) : 0;
    const avgTimeSec = Number((totalTimeRef.current / denom / 1000).toFixed(1));
    const finalScore = score + (passed ? 150 : 0);
    if (passed) {
      setScore(finalScore);
    }
    const unlocked = onStageComplete({
      mode: 'adventure',
      stageId: stage.id,
      grade: stage.grade,
      score: finalScore,
      correctCount,
      totalCount: questions.length,
      stars,
      maxCombo,
      avgTimeSec,
      passed,
      rewardStickerId: stage.rewardStickerId,
    });
    setNewlyUnlockedBadges(unlocked);
  }, [
    summaryMode,
    totalAnswered,
    correctCount,
    score,
    onStageComplete,
    stage.id,
    stage.grade,
    stage.rewardStickerId,
    questions.length,
    maxCombo,
  ]);

  const currentQuestion = activeGateIndex !== null ? gateQuestions[activeGateIndex] : undefined;

  // Auto-read aloud when a Math Gate modal opens
  useEffect(() => {
    if (activeGateIndex === null || !currentQuestion) return;
    if (profile.controls.voiceAutoRead && !muted) {
      const timer = setTimeout(() => {
        setIsSpeaking(true);
        const ok = speakText(currentQuestion.spokenPrompt[lang], lang, () => setIsSpeaking(false));
        if (!ok) setIsSpeaking(false);
      }, 180);
      return () => {
        clearTimeout(timer);
        stopSpeaking();
      };
    }
    return () => stopSpeaking();
  }, [activeGateIndex, currentQuestion, lang, muted, profile.controls.voiceAutoRead]);

  const handleReadAloud = useCallback(() => {
    if (!currentQuestion || muted) return;
    soundEngine.playClick();
    setIsSpeaking(true);
    const ok = speakText(currentQuestion.spokenPrompt[lang], lang, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  }, [currentQuestion, lang, muted]);

  const handleSelectAnswer = useCallback(
    (choiceIdx: number) => {
      if (activeGateIndex === null || !currentQuestion || selectedChoice !== null) return;
      const elapsed = Date.now() - qStartRef.current;
      totalTimeRef.current += elapsed;
      setSelectedChoice(choiceIdx);
      setTotalAnswered((n) => n + 1);

      const isCorrect = choiceIdx === currentQuestion.correctIndex;
      onAnswerRecorded(currentQuestion, isCorrect, elapsed);

      if (isCorrect) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        setCorrectCount((c) => c + 1);
        setScore((s) => s + 100 + nextCombo * 20);
        soundEngine.playCorrect(nextCombo);
        soundEngine.playGateOpen();
        speakPraise(lang, nextCombo);

        const gate = obbyWorldRef.current?.gates[activeGateIndex];
        if (gate && !gate.unlocked) {
          gate.unlocked = true;
          gate.padMat.color.setHex(0x10b981);
          gate.padMat.emissive.setHex(0x10b981);
          setGatesCleared((g) => g + 1);
        }

        // Auto-close gate modal after brief celebration so explorer sees the gate slide open!
        setTimeout(() => {
          setActiveGateIndex(null);
          setSelectedChoice(null);
          setShowHint(false);
        }, 1150);
      } else {
        setCombo(0);
        soundEngine.playWrong();
        speakWrongCue(lang);
        setHearts((prev) => {
          const next = prev - 1;
          if (next <= 0) {
            setTimeout(() => {
              setActiveGateIndex(null);
              setSummaryMode('defeat');
            }, 1350);
          }
          return next;
        });
      }
    },
    [activeGateIndex, currentQuestion, selectedChoice, onAnswerRecorded, combo, lang]
  );

  const handleRetryGateWithFreshQuestion = useCallback(() => {
    if (activeGateIndex === null) return;
    soundEngine.playClick();
    stopSpeaking();
    const fresh = backupPoolRef.current.shift() || generateStageQuestions(stage.id, profile.controls.difficulty)[0];
    if (fresh) {
      setGateQuestions((prev) => {
        const copy = [...prev];
        copy[activeGateIndex] = fresh;
        return copy;
      });
    }
    setSelectedChoice(null);
    setShowHint(false);
    qStartRef.current = Date.now();
  }, [activeGateIndex, stage.id, profile.controls.difficulty]);

  // Keyboard shortcuts for Math Gate Modal (1-4 to answer)
  useEffect(() => {
    if (activeGateIndex === null) return;
    const onModalKey = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key) && selectedChoice === null) {
        e.preventDefault();
        handleSelectAnswer(Number(e.key) - 1);
      } else if (e.key === ' ' && currentQuestion) {
        e.preventDefault();
        handleReadAloud();
      }
    };
    window.addEventListener('keydown', onModalKey);
    return () => window.removeEventListener('keydown', onModalKey);
  }, [activeGateIndex, selectedChoice, handleSelectAnswer, currentQuestion, handleReadAloud]);

  // Main Three.js Scene & Obby Physics Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const palette = getWorld3DPalette(world.id);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(palette.fogHex, palette.fogDensity);

    // Studio Reflection Environment on every device
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.2, 320);

    // 3-Point Lighting
    const hemiLight = new THREE.HemisphereLight(palette.hemiSkyHex, palette.hemiGroundHex, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(palette.sunHex, 1.9);
    sunLight.position.set(18, 32, 16);
    sunLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 95;
      sunLight.shadow.camera.left = -22;
      sunLight.shadow.camera.right = 22;
      sunLight.shadow.camera.top = 22;
      sunLight.shadow.camera.bottom = -22;
      sunLight.shadow.bias = -0.0006;
    }
    scene.add(sunLight);
    scene.add(sunLight.target);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-16, 14, -22);
    scene.add(rimLight);

    // Procedural Textures + Obby World + Avatar
    const textures = createProceduralTextures(palette, renderer.capabilities.getMaxAnisotropy());
    const obbyWorld = buildObbyWorld3D(questions.length, palette, textures);
    obbyWorldRef.current = obbyWorld;
    scene.add(obbyWorld.root);

    const avatarRig = buildAvatar3D(profile.avatar);
    scene.add(avatarRig.root);

    // Ground Contact Shadow Disc under Avatar
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 1.5),
      new THREE.MeshBasicMaterial({
        map: textures.contactShadow,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    scene.add(shadowDisc);

    // Physics State
    const playerPos = obbyWorld.startPosition.clone();
    const playerVel = new THREE.Vector3(0, 0, 0);
    let avatarYaw = Math.PI; // Facing -Z down the obby path
    let isGrounded = true;
    let coyoteTimer = 0;
    let latestCheckpointIdx = 0;

    // Camera Orbit State
    let camYaw = 0; // behind player looking toward -Z
    let camPitch = 0.42;
    let camDist = 9.8;
    _camTarget.copy(playerPos).add(new THREE.Vector3(0, 1.4, 0));

    // Pre-compile on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Input Listeners
    const onKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      keysRef.current[code] = true;
      if (code === 'Space' && !loopStateRef.current.modalOpen && !loopStateRef.current.paused) {
        e.preventDefault();
        jumpBufferRef.current = 0.14;
      }
      if (code === 'Escape' && loopStateRef.current.summaryMode === 'none' && !loopStateRef.current.modalOpen) {
        setPaused((p) => !p);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    let dragging = false;
    let lastPtrX = 0;
    let lastPtrY = 0;
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      camYaw -= dx * 0.0065;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0055, 0.2, 1.05);
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      camDist = THREE.MathUtils.clamp(camDist + e.deltaY * 0.006, 6.0, 15.5);
    };

    const domEl = renderer.domElement;
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    domEl.addEventListener('webglcontextlost', onContextLost);

    // Pacing helper for software WebGL (`fenceSync` afterDraw) vs hardware rAF
    const gl2 = isSoftwareGl ? (renderer.getContext() as WebGL2RenderingContext) : null;
    let disposed = false;
    let frameId = 0;
    let pollId = 0;
    let fallbackTimer = 0;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      if (gl2 && typeof gl2.fenceSync === 'function') {
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl2.flush();
        const deadline = performance.now() + 80;
        const check = () => {
          if (disposed) {
            if (sync) gl2.deleteSync(sync);
            return;
          }
          const signaled =
            !sync ||
            gl2.clientWaitSync(sync, 0, 0) !== gl2.TIMEOUT_EXPIRED ||
            performance.now() >= deadline;
          if (signaled) {
            if (sync) gl2.deleteSync(sync);
            cb();
          } else {
            pollId = requestAnimationFrame(check);
          }
        };
        pollId = requestAnimationFrame(check);
      } else {
        fallbackTimer = window.setTimeout(cb, 32);
      }
    };

    let lastTime = performance.now();
    let elapsedTotal = 0;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsedTotal += dt;

      // Animate water waves, coins, gate energy & chest lid smoothly
      textures.waterSurface.offset.x = (elapsedTotal * 0.028) % 1;
      textures.waterSurface.offset.y = (elapsedTotal * 0.015) % 1;
      textures.gateEnergy.offset.y = (elapsedTotal * 0.45) % 1;

      for (let i = 0; i < obbyWorld.coins.length; i++) {
        const c = obbyWorld.coins[i];
        if (!c.collected) {
          c.mesh.rotation.y = elapsedTotal * 2.6 + c.phase;
          c.mesh.position.y = c.y + Math.sin(elapsedTotal * 3.1 + c.phase) * 0.16;
        }
      }

      for (let g = 0; g < obbyWorld.gates.length; g++) {
        const gate = obbyWorld.gates[g];
        gate.orbMesh.rotation.y = elapsedTotal * 1.8 + g;
        gate.orbMesh.position.y = 5.45 + Math.sin(elapsedTotal * 2.8 + g) * 0.15;
        if (gate.unlocked && gate.openProgress < 1) {
          gate.openProgress = Math.min(1, gate.openProgress + dt * 2.5);
          gate.barrierMesh.position.y = 1.85 + gate.openProgress * 3.2;
          const bMat = gate.barrierMesh.material as THREE.MeshStandardMaterial;
          bMat.opacity = 0.78 * (1 - gate.openProgress);
          if (gate.openProgress >= 1) {
            gate.barrierMesh.visible = false;
          }
        }
      }

      // Treasure Chest animation & Guardian cheering bounce
      obbyWorld.treasure.auraRing.rotation.z = elapsedTotal * 0.85;
      obbyWorld.guardianGroup.position.y =
        obbyWorld.treasure.y + Math.abs(Math.sin(elapsedTotal * 2.8)) * 0.18;
      if (obbyWorld.treasure.opened && obbyWorld.treasure.openProgress < 1) {
        obbyWorld.treasure.openProgress = Math.min(1, obbyWorld.treasure.openProgress + dt * 1.9);
        obbyWorld.treasure.lidPivot.rotation.x = -obbyWorld.treasure.openProgress * 1.85;
        obbyWorld.treasure.gemCluster.position.y = 1.45 + obbyWorld.treasure.openProgress * 0.55;
        obbyWorld.treasure.gemCluster.rotation.y += dt * 2.2;
      }

      // Keyboard camera rotation (Q / E)
      if (keysRef.current['KeyQ']) camYaw += 1.9 * dt;
      if (keysRef.current['KeyE']) camYaw -= 1.9 * dt;

      let horizontalSpeed = 0;
      const canMove =
        !loopStateRef.current.paused &&
        !loopStateRef.current.modalOpen &&
        loopStateRef.current.summaryMode === 'none' &&
        !loopStateRef.current.celebrating;

      if (canMove) {
        let inputX = joyInputRef.current.x;
        let inputY = joyInputRef.current.y;
        if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) inputX -= 1;
        if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) inputX += 1;
        if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) inputY -= 1;
        if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) inputY += 1;

        const len = Math.hypot(inputX, inputY);
        if (len > 1) {
          inputX /= len;
          inputY /= len;
        }

        const isSprinting =
          Boolean(keysRef.current['ShiftLeft'] || keysRef.current['ShiftRight']) ||
          touchSprintRef.current;
        const maxSpeed = isSprinting ? 10.6 : 7.6;

        // Camera-relative movement direction
        _camForward.set(-Math.sin(camYaw), 0, -Math.cos(camYaw));
        _camRight.set(Math.cos(camYaw), 0, -Math.sin(camYaw));
        _moveDir
          .set(0, 0, 0)
          .addScaledVector(_camRight, inputX)
          .addScaledVector(_camForward, -inputY);

        if (_moveDir.lengthSq() > 0.001) {
          _moveDir.normalize();
          playerVel.x = THREE.MathUtils.damp(playerVel.x, _moveDir.x * maxSpeed, 14, dt);
          playerVel.z = THREE.MathUtils.damp(playerVel.z, _moveDir.z * maxSpeed, 14, dt);

          const targetYaw = Math.atan2(_moveDir.x, _moveDir.z);
          const diff = Math.atan2(Math.sin(targetYaw - avatarYaw), Math.cos(targetYaw - avatarYaw));
          avatarYaw += diff * Math.min(1, dt * 13);
        } else {
          playerVel.x = THREE.MathUtils.damp(playerVel.x, 0, 14, dt);
          playerVel.z = THREE.MathUtils.damp(playerVel.z, 0, 14, dt);
        }

        // Jump with Coyote Time & Jump Buffer
        if (isGrounded) coyoteTimer = 0.13;
        else coyoteTimer = Math.max(0, coyoteTimer - dt);

        if (jumpBufferRef.current > 0) {
          jumpBufferRef.current = Math.max(0, jumpBufferRef.current - dt);
          if (coyoteTimer > 0) {
            playerVel.y = 10.7;
            isGrounded = false;
            coyoteTimer = 0;
            jumpBufferRef.current = 0;
            soundEngine.playJump();
          }
        }

        const step = resolveObbyStep(playerPos, playerVel, obbyWorld, dt);
        isGrounded = step.isGrounded;

        if (step.bounced) {
          soundEngine.playBounce();
        }
        if (step.collectedCoinIds.length > 0) {
          callbacksRef.current.onCoinPickup(step.collectedCoinIds.length);
        }
        if (step.highestCheckpointIndex + 1 > latestCheckpointIdx) {
          latestCheckpointIdx = step.highestCheckpointIndex + 1;
        }
        if (step.fellInWater) {
          soundEngine.playSplash();
          const cp = obbyWorld.checkpoints[latestCheckpointIdx] || obbyWorld.startPosition;
          playerPos.copy(cp);
          playerVel.set(0, 0, 0);
          isGrounded = true;
        }
        if (step.triggeredGateIndex !== null) {
          callbacksRef.current.onTriggerGate(step.triggeredGateIndex);
        }
        if (step.nearTreasure) {
          callbacksRef.current.onReachTreasure();
        }

        horizontalSpeed = Math.hypot(playerVel.x, playerVel.z);

        // Position contact shadow smoothly on ground below avatar
        shadowDisc.position.set(playerPos.x, step.groundYBelow + 0.03, playerPos.z);
        const heightAboveGround = Math.max(0, playerPos.y - step.groundYBelow);
        const shadowScale = Math.max(0.42, 1 - heightAboveGround * 0.12);
        shadowDisc.scale.setScalar(shadowScale);
        (shadowDisc.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0.12,
          0.46 - heightAboveGround * 0.08
        );
      } else {
        playerVel.x = 0;
        playerVel.z = 0;
      }

      // Sync Avatar Transform & Kinematics
      avatarRig.root.position.copy(playerPos);
      avatarRig.root.rotation.y = avatarYaw;
      animateAvatar3D(
        avatarRig,
        dt,
        horizontalSpeed,
        isGrounded,
        loopStateRef.current.celebrating
      );

      // Follow Sun Light Shadow Frustum around player
      sunLight.position.set(playerPos.x + 18, playerPos.y + 32, playerPos.z + 16);
      sunLight.target.position.copy(playerPos);
      sunLight.target.updateMatrixWorld();

      // Smooth Third-Person Orbit Camera
      _camTarget.x = THREE.MathUtils.damp(_camTarget.x, playerPos.x, 10, dt);
      _camTarget.y = THREE.MathUtils.damp(_camTarget.y, playerPos.y + 1.45, 10, dt);
      _camTarget.z = THREE.MathUtils.damp(_camTarget.z, playerPos.z, 10, dt);

      const horizDist = Math.cos(camPitch) * camDist;
      const vertDist = Math.sin(camPitch) * camDist;
      _desiredCamPos.set(
        _camTarget.x + Math.sin(camYaw) * horizDist,
        _camTarget.y + vertDist,
        _camTarget.z + Math.cos(camYaw) * horizDist
      );
      camera.position.copy(_desiredCamPos);
      camera.lookAt(_camTarget);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      tick();
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(pollId);
      clearTimeout(fallbackTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('webglcontextlost', onContextLost);
      obbyWorld.dispose();
      textures.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (domEl.parentElement === container) {
        container.removeChild(domEl);
      }
    };
  }, [world.id, stage.id, questions.length, profile.avatar]);

  const unlockedSticker = useMemo(
    () => STICKERS.find((s) => s.id === stage.rewardStickerId),
    [stage.rewardStickerId]
  );

  const accuracyPct = useMemo(() => {
    const denom = Math.max(1, totalAnswered);
    return Math.round((correctCount / denom) * 100);
  }, [correctCount, totalAnswered]);

  const earnedStars = summaryMode === 'victory' ? (accuracyPct >= 90 ? 3 : accuracyPct >= 70 ? 2 : 1) : 0;

  // Virtual touch pad helper
  const handleTouchPad = (dx: number, dy: number) => {
    joyInputRef.current.x = dx;
    joyInputRef.current.y = dy;
  };

  if (webglError) {
    return (
      <div className="min-h-screen w-full bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-7 text-center shadow-2xl">
          <Compass className="w-12 h-12 text-amber-400 mx-auto" />
          <h2 className="mt-3 text-xl font-extrabold">
            {lang === 'id' ? 'Mode 3D Tidak Tersedia di Perangkat Ini' : '3D Mode Unavailable on This Device'}
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            {lang === 'id'
              ? 'Browser ini belum mengaktifkan akselerasi WebGL. Kamu tetap bisa memainkan semua soal di Mode Kuis 2D!'
              : 'WebGL is unavailable in this browser. You can still play the full stage in 2D Quiz mode!'}
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={onSwitchTo2D}
              className="w-full rounded-xl theme-bg-primary px-5 py-3 text-sm font-bold text-white cursor-pointer"
            >
              {t(lang, 'play2dShort')}
            </button>
            <button
              onClick={onExit}
              className="w-full rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 cursor-pointer"
            >
              {t(lang, 'quitStage')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 select-none">
      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Top HUD Overlay (No backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 p-3 sm:p-5 flex items-start justify-between gap-3">
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-slate-950/88 border border-white/15 px-3.5 py-2 text-white shadow-lg">
          <button
            onClick={() => {
              soundEngine.playClick();
              setPaused((p) => !p);
            }}
            aria-label={t(lang, 'pause')}
            className="rounded-xl bg-slate-800 hover:bg-slate-700 p-2 cursor-pointer"
          >
            <Pause className="w-4 h-4" />
          </button>
          <div className="min-w-0 pr-1">
            <div className="text-[11px] font-bold text-teal-300 truncate">{world.title[lang]}</div>
            <div className="text-xs sm:text-sm font-extrabold truncate max-w-[170px] sm:max-w-[260px]">
              {stage.title[lang]}
            </div>
          </div>
        </div>

        {/* Progress, Shields, Score & Audio Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
          <div className="flex items-center gap-1 rounded-2xl bg-slate-950/88 border border-white/15 px-3 py-2 text-white shadow-lg">
            {Array.from({ length: maxHearts }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-4 h-4 ${
                  idx < hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                }`}
              />
            ))}
          </div>

          <div className="rounded-2xl bg-slate-950/88 border border-white/15 px-3.5 py-2 text-xs font-extrabold text-white shadow-lg tabular-nums">
            {t(lang, 'gatesCleared')}: {gatesCleared}/{questions.length}
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-slate-950/88 border border-white/15 px-3.5 py-2 text-xs font-extrabold text-amber-300 shadow-lg tabular-nums">
            <span>+{coinsCollected * 15} XP</span>
            <span className="text-white/30">·</span>
            <span>{score}</span>
          </div>

          <button
            onClick={onToggleMute}
            aria-label={muted ? t(lang, 'soundOff') : t(lang, 'soundOn')}
            className="rounded-2xl bg-slate-950/88 border border-white/15 p-2.5 text-white hover:bg-slate-800 shadow-lg cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mission Status Banner */}
      {activeGateIndex === null && summaryMode === 'none' && !paused && (
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 z-10 px-4">
          <div className="rounded-2xl bg-slate-950/85 border border-teal-400/40 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-lg text-center whitespace-nowrap">
            {gatesCleared < questions.length
              ? t(lang, 'approachGateHint')
              : lang === 'id'
              ? 'Semua Gerbang Terbuka! Lompat ke Peti Harta Karun Emas!'
              : 'All Gates Cleared! Reach the Golden Treasure Chest!'}
          </div>
        </div>
      )}

      {/* Touch & Desktop Bottom Controls */}
      {activeGateIndex === null && summaryMode === 'none' && !paused && (
        <>
          {/* Mobile / Touch Virtual D-Pad + Jump/Sprint */}
          <div className="pointer-events-none absolute bottom-10 left-4 right-4 z-20 flex items-end justify-between md:hidden">
            <div className="pointer-events-auto grid grid-cols-3 gap-1.5 bg-slate-950/75 p-2 rounded-2xl border border-white/15">
              <div />
              <button
                onPointerDown={() => handleTouchPad(0, -1)}
                onPointerUp={() => handleTouchPad(0, 0)}
                onPointerLeave={() => handleTouchPad(0, 0)}
                className="w-11 h-11 rounded-xl bg-slate-800 active:bg-teal-600 text-white font-bold"
              >
                ▲
              </button>
              <div />
              <button
                onPointerDown={() => handleTouchPad(-1, 0)}
                onPointerUp={() => handleTouchPad(0, 0)}
                onPointerLeave={() => handleTouchPad(0, 0)}
                className="w-11 h-11 rounded-xl bg-slate-800 active:bg-teal-600 text-white font-bold"
              >
                ◀
              </button>
              <button
                onPointerDown={() => handleTouchPad(0, 1)}
                onPointerUp={() => handleTouchPad(0, 0)}
                onPointerLeave={() => handleTouchPad(0, 0)}
                className="w-11 h-11 rounded-xl bg-slate-800 active:bg-teal-600 text-white font-bold"
              >
                ▼
              </button>
              <button
                onPointerDown={() => handleTouchPad(1, 0)}
                onPointerUp={() => handleTouchPad(0, 0)}
                onPointerLeave={() => handleTouchPad(0, 0)}
                className="w-11 h-11 rounded-xl bg-slate-800 active:bg-teal-600 text-white font-bold"
              >
                ▶
              </button>
            </div>

            <div className="pointer-events-auto flex items-center gap-2.5">
              <button
                onPointerDown={() => {
                  touchSprintRef.current = true;
                }}
                onPointerUp={() => {
                  touchSprintRef.current = false;
                }}
                onPointerLeave={() => {
                  touchSprintRef.current = false;
                }}
                className="h-14 px-4 rounded-2xl bg-slate-900/90 border border-white/20 text-xs font-extrabold text-amber-300 active:scale-95"
              >
                {t(lang, 'sprintBtn')}
              </button>
              <button
                onPointerDown={() => {
                  jumpBufferRef.current = 0.14;
                }}
                className="h-16 w-16 rounded-2xl theme-bg-primary text-xs font-extrabold text-white shadow-xl border border-white/25 active:scale-95"
              >
                {t(lang, 'jumpBtn')}
              </button>
            </div>
          </div>

          {/* Desktop Controls Hint */}
          <div className="pointer-events-none hidden md:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-10 rounded-xl bg-slate-950/82 border border-white/10 px-4 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap">
            {t(lang, 'controls3dHint')}
          </div>
        </>
      )}

      {/* MATH GATE CHALLENGE MODAL */}
      {activeGateIndex !== null && currentQuestion && (
        <div className="fixed inset-0 z-30 bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-7 text-slate-900 dark:text-slate-100">
            {/* Gate Badge + Voice & Hint Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-xl bg-teal-600 text-white px-3 py-1.5 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'id'
                    ? `Rintangan Gerbang ${activeGateIndex + 1} / ${questions.length}`
                    : `Obstacle Gate ${activeGateIndex + 1} / ${questions.length}`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 px-2.5 py-1 text-xs font-extrabold">
                    <Flame className="w-3.5 h-3.5" />
                    {combo}x
                  </span>
                )}
                <button
                  onClick={handleReadAloud}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    isSpeaking
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{t(lang, 'readQuestion')}</span>
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setShowHint((h) => !h);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-200 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{t(lang, 'hintBtn')}</span>
                </button>
              </div>
            </div>

            {/* Question Text & Optional Visual Aid */}
            <h2 className="mt-4 text-lg sm:text-2xl font-extrabold leading-snug">
              {currentQuestion.prompt[lang]}
            </h2>

            {currentQuestion.expression && (
              <div className="mt-3 inline-block rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-lg sm:text-xl font-extrabold tracking-wide tabular-nums">
                {currentQuestion.expression}
              </div>
            )}

            {currentQuestion.visualAid && (
              <div className="mt-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-3 flex justify-center">
                <VisualAidSvg aid={currentQuestion.visualAid} />
              </div>
            )}

            {showHint && (
              <div className="mt-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-2.5 text-sm font-medium text-amber-900 dark:text-amber-200">
                {currentQuestion.hint[lang]}
              </div>
            )}

            {/* Answer Choices */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let btnCls =
                  'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-teal-500 hover:bg-teal-50/50 dark:hover:bg-teal-950/30';
                if (selectedChoice !== null) {
                  if (isCorrect) {
                    btnCls =
                      'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/30';
                  } else if (isSelected) {
                    btnCls =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-100';
                  } else {
                    btnCls = 'border-slate-200 dark:border-slate-800 opacity-55';
                  }
                }
                return (
                  <button
                    key={idx}
                    disabled={selectedChoice !== null}
                    onClick={() => handleSelectAnswer(idx)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-bold transition-all cursor-pointer disabled:cursor-default ${btnCls}`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-extrabold">
                        {idx + 1}
                      </span>
                      <span className="text-base break-words">{choice}</span>
                    </span>
                    {selectedChoice !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {selectedChoice !== null && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Banner */}
            {selectedChoice !== null && (
              <div
                className={`mt-4 rounded-2xl p-4 border ${
                  selectedChoice === currentQuestion.correctIndex
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                }`}
              >
                <div className="font-extrabold text-sm">
                  {selectedChoice === currentQuestion.correctIndex
                    ? lang === 'id'
                      ? 'Kamu Hebat! Gerbang Terbuka!'
                      : 'Great Job! Gate Unlocked!'
                    : t(lang, 'wrongFeedback')}
                </div>
                <p className="mt-1 text-sm">{currentQuestion.explanation[lang]}</p>

                {selectedChoice !== currentQuestion.correctIndex && hearts > 0 && (
                  <button
                    onClick={handleRetryGateWithFreshQuestion}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'id' ? 'Coba Soal Baru untuk Buka Gerbang' : 'Try a New Question'}
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PAUSE MODAL */}
      {paused && summaryMode === 'none' && (
        <div className="fixed inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 text-center text-slate-900 dark:text-slate-100 shadow-2xl">
            <h2 className="text-xl font-extrabold">{t(lang, 'pause')}</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stage.title[lang]}</p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setPaused(false);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl theme-bg-primary px-5 py-3 text-sm font-bold text-white cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t(lang, 'resume')}</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onRestart();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t(lang, 'restartStage')}</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onExit();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 px-5 py-3 text-sm font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t(lang, 'quitStage')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TREASURE VICTORY / DEFEAT SUMMARY MODAL */}
      {summaryMode !== 'none' && (
        <div className="fixed inset-0 z-40 bg-slate-950/82 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 text-center text-slate-900 dark:text-slate-100 shadow-2xl">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-500">
              <Trophy className="w-9 h-9" />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold">
              {summaryMode === 'victory' ? t(lang, 'treasureUnlocked') : t(lang, 'stageDefeat')}
            </h2>

            {summaryMode === 'victory' && (
              <div className="mt-3 flex items-center justify-center gap-2">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-9 h-9 ${
                      n <= earnedStars
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'scoreLabel')}
                </div>
                <div className="mt-1 text-lg font-extrabold tabular-nums">{score}</div>
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'accuracy')}
                </div>
                <div className="mt-1 text-lg font-extrabold tabular-nums">{accuracyPct}%</div>
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t(lang, 'gatesCleared')}
                </div>
                <div className="mt-1 text-lg font-extrabold tabular-nums">
                  {gatesCleared}/{questions.length}
                </div>
              </div>
            </div>

            {summaryMode === 'victory' && unlockedSticker && (
              <div className="mt-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 p-3.5 flex items-center justify-center gap-3">
                <span className="text-3xl">{unlockedSticker.emoji}</span>
                <div className="text-left">
                  <div className="text-xs font-bold text-teal-700 dark:text-teal-300">
                    {t(lang, 'stickerUnlocked')}
                  </div>
                  <div className="text-sm font-extrabold">{unlockedSticker.title[lang]}</div>
                </div>
              </div>
            )}

            {newlyUnlockedBadges.length > 0 && (
              <div className="mt-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 text-left">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                  <Award className="w-4 h-4" />
                  <span>{t(lang, 'badgesUnlockedTitle')}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {newlyUnlockedBadges.map((bId) => {
                    const b = BADGES.find((item) => item.id === bId);
                    if (!b) return null;
                    return (
                      <span
                        key={bId}
                        className="rounded-xl bg-white dark:bg-slate-800 px-2.5 py-1 text-xs font-bold"
                      >
                        {b.icon} {b.title[lang]}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onRestart();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t(lang, 'playAgain')}</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onExit();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl theme-bg-primary px-5 py-3 text-sm font-bold text-white cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t(lang, 'backToMap')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
