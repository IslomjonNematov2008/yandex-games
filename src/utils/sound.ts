export type SoundEffectType = 'click' | 'move' | 'score' | 'win' | 'lose' | 'flip';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSynthSound(type: SoundEffectType, enabled: boolean, volume: number): void {
  if (!enabled || volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  const clampedVol = Math.min(1, Math.max(0.02, volume)) * 0.16;
  masterGain.gain.setValueAtTime(clampedVol, now);
  masterGain.connect(ctx.destination);

  const playTone = (freq: number, start: number, duration: number, oscType: OscillatorType = 'sine', endFreq?: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(1, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  switch (type) {
    case 'click':
      playTone(620, now, 0.055, 'triangle', 480);
      break;
    case 'move':
      playTone(340, now, 0.045, 'sine', 420);
      break;
    case 'flip':
      playTone(480, now, 0.07, 'sine', 720);
      break;
    case 'score':
      playTone(523.25, now, 0.09, 'triangle', 659.25);
      playTone(783.99, now + 0.06, 0.12, 'triangle', 987.77);
      break;
    case 'win':
      playTone(523.25, now, 0.12, 'triangle');
      playTone(659.25, now + 0.09, 0.12, 'triangle');
      playTone(783.99, now + 0.18, 0.14, 'triangle');
      playTone(1046.5, now + 0.27, 0.24, 'triangle');
      break;
    case 'lose':
      playTone(310, now, 0.14, 'sawtooth', 220);
      playTone(210, now + 0.12, 0.22, 'sawtooth', 130);
      break;
  }
}
