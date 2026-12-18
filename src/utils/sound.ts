// Pentatonic Lydian frequencies (C4..A5) so every letter sequence sounds warm & musical
const PENTATONIC_FREQS = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
];

class BotanicalAudioEngine {
  private ctx: AudioContext | null = null;
  private ambientTimer: number | null = null;
  private ambientStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playFlowerNote(letter: string, muted: boolean): void {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const code = Math.max(0, letter.toUpperCase().charCodeAt(0) - 65);
    const freq = PENTATONIC_FREQS[code % PENTATONIC_FREQS.length];
    const now = ctx.currentTime;

    // Warm harp fundamental + soft octave shimmer
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    osc1.connect(gain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.75);
    osc2.stop(now + 0.75);
  }

  public playSoftClick(muted: boolean): void {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playRevealChord(muted: boolean): void {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33]; // Cmaj9
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.45);
    });
  }

  public setAmbient(enabled: boolean): void {
    if (!enabled) {
      if (this.ambientTimer !== null) {
        window.clearInterval(this.ambientTimer);
        this.ambientTimer = null;
      }
      return;
    }

    if (this.ambientTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const pattern = [261.63, 392.0, 329.63, 440.0, 293.66, 392.0, 329.63, 523.25];
    const playTick = () => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const freq = pattern[this.ambientStep % pattern.length];
      this.ambientStep += 1;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.028, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.65);
    };

    playTick();
    this.ambientTimer = window.setInterval(playTick, 1250);
  }
}

export const botanicalAudio = new BotanicalAudioEngine();
