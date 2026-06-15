// Lightweight WebAudio-based ambient SFX. No audio files needed.
// Subtle, premium tones. Respects mute state in localStorage.

let ctx: AudioContext | null = null;
let muted = false;

if (typeof window !== "undefined") {
  muted = localStorage.getItem("ats:muted") === "1";
}

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
    const AC = W.AudioContext ?? W.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

export function isMuted() {
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  if (typeof window !== "undefined") {
    localStorage.setItem("ats:muted", value ? "1" : "0");
  }
}

type ToneOpts = { freq: number; duration: number; type?: OscillatorType; gain?: number; sweepTo?: number };

function tone({ freq, duration, type = "sine", gain = 0.06, sweepTo }: ToneOpts) {
  if (muted) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === "suspended") c.resume().catch(() => {});
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, c.currentTime + duration);
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(gain, c.currentTime + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  osc.connect(g).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration + 0.05);
}

export const sfx = {
  whoosh: () => tone({ freq: 600, sweepTo: 120, duration: 0.6, type: "sine", gain: 0.05 }),
  unfold: () => tone({ freq: 320, sweepTo: 720, duration: 0.35, type: "triangle", gain: 0.04 }),
  unlock: () => {
    tone({ freq: 740, duration: 0.18, type: "sine", gain: 0.05 });
    setTimeout(() => tone({ freq: 988, duration: 0.25, type: "sine", gain: 0.05 }), 120);
  },
  tick: () => tone({ freq: 1200, duration: 0.05, type: "sine", gain: 0.03 }),
  hover: () => tone({ freq: 880, duration: 0.04, type: "sine", gain: 0.015 }),
};
