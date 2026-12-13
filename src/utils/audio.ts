import { Language } from '../types/game';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      stopSpeaking();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.14,
    delay = 0,
    slideToFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.025);
  }

  public playClick() {
    this.playTone(580, 0.055, 'triangle', 0.07);
  }

  // Joyful celebration fanfare for correct answers
  public playCorrect(combo = 1) {
    const boost = Math.min(combo - 1, 4) * 35;
    // Sparkling rising triad + high celebration bell
    this.playTone(523.25 + boost, 0.14, 'triangle', 0.16, 0);
    this.playTone(659.25 + boost, 0.14, 'triangle', 0.16, 0.07);
    this.playTone(783.99 + boost, 0.18, 'triangle', 0.18, 0.14);
    this.playTone(1046.5 + boost, 0.34, 'sine', 0.2, 0.21);
    // Harmony sparkle
    this.playTone(1318.5 + boost, 0.28, 'sine', 0.09, 0.25);
  }

  // Distinct unmistakable wrong-answer "uh-oh" descending tone
  public playWrong() {
    this.playTone(310, 0.18, 'sawtooth', 0.08, 0, 240);
    this.playTone(215, 0.32, 'sawtooth', 0.09, 0.16, 145);
    this.playTone(150, 0.28, 'triangle', 0.1, 0.16, 110);
  }

  public playStageClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.26, 'triangle', 0.16, i * 0.09);
    });
  }

  public playBadgeUnlock() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, i) => {
      this.playTone(n, 0.25, 'sine', 0.16, i * 0.08);
    });
  }

  public playTick() {
    this.playTone(880, 0.04, 'sine', 0.05);
  }

  public playJump() {
    this.playTone(280, 0.14, 'sine', 0.11, 0, 540);
  }

  public playBounce() {
    this.playTone(320, 0.12, 'triangle', 0.13, 0, 680);
    this.playTone(540, 0.18, 'sine', 0.11, 0.07, 980);
  }

  public playCoin() {
    this.playTone(987.77, 0.09, 'sine', 0.11, 0);
    this.playTone(1318.51, 0.18, 'sine', 0.12, 0.06);
  }

  public playGateOpen() {
    this.playTone(440, 0.14, 'triangle', 0.12, 0, 660);
    this.playTone(660, 0.18, 'triangle', 0.12, 0.09, 880);
    this.playTone(1046.5, 0.28, 'sine', 0.14, 0.16);
  }

  public playTreasureOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.34, 'triangle', 0.15, idx * 0.08);
    });
  }

  public playSplash() {
    this.playTone(240, 0.22, 'sine', 0.09, 0, 110);
  }
}

export const soundEngine = new SoundEngine();

export function formatMathForSpeech(text: string, lang: Language): string {
  if (lang === 'id') {
    return text
      .replace(/°C/g, ' derajat Celsius ')
      .replace(/°/g, ' derajat ')
      .replace(/cm²/g, ' sentimeter persegi ')
      .replace(/cm³/g, ' sentimeter kubik ')
      .replace(/%/g, ' persen ')
      .replace(/(\d+)\/(\d+)/g, '$1 per $2')
      .replace(/(^|[\s(])[-−](\d+)/g, '$1negatif $2')
      .replace(/×/g, ' dikali ')
      .replace(/\*/g, ' dikali ')
      .replace(/÷/g, ' dibagi ')
      .replace(/\+/g, ' ditambah ')
      .replace(/−/g, ' dikurangi ')
      .replace(/\s-\s/g, ' dikurangi ')
      .replace(/=\s*\?/g, ' sama dengan berapa? ')
      .replace(/=/g, ' sama dengan ')
      .replace(/\s+([.,?!])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return text
    .replace(/°C/g, ' degrees Celsius ')
    .replace(/°/g, ' degrees ')
    .replace(/cm²/g, ' square centimetres ')
    .replace(/cm³/g, ' cubic centimetres ')
    .replace(/%/g, ' percent ')
    .replace(/(\d+)\/(\d+)/g, '$1 over $2')
    .replace(/(^|[\s(])[-−](\d+)/g, '$1negative $2')
    .replace(/×/g, ' times ')
    .replace(/\*/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/\+/g, ' plus ')
    .replace(/−/g, ' minus ')
    .replace(/\s-\s/g, ' minus ')
    .replace(/=\s*\?/g, ' equals what? ')
    .replace(/=/g, ' equals ')
    .replace(/\s+([.,?!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakText(text: string, lang: Language, onEnd?: () => void): boolean {
  if (soundEngine.isMuted() || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(formatMathForSpeech(text, lang));
    const targetPrefix = lang === 'id' ? 'id' : 'en';
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix) && v.localService) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
    if (preferred) {
      utterance.voice = preferred;
    }
    utterance.lang = lang === 'id' ? 'id-ID' : 'en-GB';
    utterance.rate = 0.98;
    utterance.pitch = 1.08;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function speakPraise(lang: Language, combo = 1) {
  if (soundEngine.isMuted()) return;
  const text =
    lang === 'id'
      ? combo >= 3
        ? `Kamu hebat! Kombo ${combo} kali beruntun!`
        : 'Kamu hebat!'
      : combo >= 3
      ? `Awesome! ${combo} in a row!`
      : 'Great job! You did it!';
  // Slight delay so the celebration fanfare chime shines first
  setTimeout(() => {
    speakText(text, lang);
  }, 260);
}

export function speakWrongCue(lang: Language) {
  if (soundEngine.isMuted()) return;
  const text =
    lang === 'id'
      ? 'Ups, belum tepat. Coba lihat penjelasannya ya!'
      : 'Oops, not quite. Check the explanation!';
  setTimeout(() => {
    speakText(text, lang);
  }, 320);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
