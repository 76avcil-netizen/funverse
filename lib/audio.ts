// Shared Web Audio helpers for sound modules. No files, fully synthesized.
let _ctx: AudioContext | null = null;
export function audioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!_ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    _ctx = new AC();
  }
  return _ctx;
}

export function tone(freq: number, dur = 0.4, type: OscillatorType = "sine", gain = 0.08) {
  const c = audioCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = gain;
  o.connect(g);
  g.connect(c.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  o.stop(c.currentTime + dur);
}

// Simple noise buffer for rain / relaxation
let noiseBuf: AudioBuffer | null = null;
function getNoise(c: AudioContext): AudioBuffer {
  if (noiseBuf) return noiseBuf;
  const len = c.sampleRate * 2;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  noiseBuf = buf;
  return buf;
}

export function startNoise(filterFreq: number, gainVal = 0.04): { stop: () => void } {
  const c = audioCtx();
  if (!c) return { stop: () => {} };
  const src = c.createBufferSource();
  src.buffer = getNoise(c);
  src.loop = true;
  const flt = c.createBiquadFilter();
  flt.type = "lowpass";
  flt.frequency.value = filterFreq;
  const g = c.createGain();
  g.gain.value = gainVal;
  src.connect(flt);
  flt.connect(g);
  g.connect(c.destination);
  src.start();
  return {
    stop: () => {
      try {
        src.stop();
      } catch {
        /* already stopped */
      }
    },
  };
}

// Piano note frequencies (C4..B4)
export const PIANO_KEYS: { note: string; freq: number }[] = [
  { note: "C", freq: 261.63 },
  { note: "D", freq: 293.66 },
  { note: "E", freq: 329.63 },
  { note: "F", freq: 349.23 },
  { note: "G", freq: 392.0 },
  { note: "A", freq: 440.0 },
  { note: "B", freq: 493.88 },
];
