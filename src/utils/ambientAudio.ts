/**
 * Melodia ambiente romântica sintetizada via Web Audio API.
 * Usada automaticamente quando nenhum arquivo MP3 foi configurado em `personalizacao.ts`,
 * garantindo uma trilha sonora delicada sem depender de arquivos ou APIs externas.
 */
export class RomanticAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private stepIndex = 0;

  // Progressão romântica suave (Fmaj7 -> C/E -> Dm7 -> Bbmaj7) em Hz
  private readonly progression: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
    [164.81, 261.63, 329.63, 392.0, 523.25], // C/E
    [146.83, 220.0, 261.63, 349.23, 440.0], // Dm7
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
  ];

  // Pequeno arpejo lírico sobre cada acorde
  private readonly melodyOffsets = [2, 3, 4, 3, 1, 2, 4, 2];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 1400;
      this.filterNode.Q.value = 0.7;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private triggerNote(freq: number, duration: number, volume: number, type: OscillatorType) {
    if (!this.ctx || !this.filterNode) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private scheduleStep = () => {
    if (!this.isPlaying || !this.ctx) return;

    const chordIdx = Math.floor(this.stepIndex / 4) % this.progression.length;
    const chord = this.progression[chordIdx];

    // A cada 4 tempos, toca o acorde suave de fundo (pad)
    if (this.stepIndex % 4 === 0) {
      this.triggerNote(chord[0], 4.2, 0.16, 'sine');
      this.triggerNote(chord[1], 4.0, 0.09, 'triangle');
      this.triggerNote(chord[2], 3.8, 0.07, 'sine');
    }

    // Nota delicada estilo piano elétrico suave
    const notePos = this.melodyOffsets[this.stepIndex % this.melodyOffsets.length];
    const freq = chord[notePos % chord.length];
    this.triggerNote(freq, 1.9, 0.11, 'sine');

    // Ocasional harmônico agudo sutil
    if (this.stepIndex % 8 === 6) {
      this.triggerNote(freq * 2, 1.5, 0.035, 'sine');
    }

    this.stepIndex += 1;
  };

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    this.scheduleStep();
    this.timerId = window.setInterval(this.scheduleStep, 820);
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.22,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  dispose() {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.filterNode = null;
    }
  }
}
