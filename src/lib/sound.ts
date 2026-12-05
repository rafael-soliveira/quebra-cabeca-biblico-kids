/**
 * Efeitos sonoros sintetizados com WebAudio: sem arquivos para baixar,
 * funciona offline e não pesa no carregamento.
 */
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', peak = 0.18) {
  const c = audio();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export type Sfx = 'click' | 'swap' | 'snap' | 'win' | 'error';

export function playSfx(name: Sfx) {
  switch (name) {
    case 'click':
      tone(660, 0, 0.09, 'triangle', 0.14);
      break;
    case 'swap':
      tone(440, 0, 0.08, 'triangle', 0.14);
      tone(550, 0.07, 0.1, 'triangle', 0.14);
      break;
    case 'snap':
      tone(523, 0, 0.12, 'sine', 0.2);
      tone(784, 0.09, 0.2, 'sine', 0.2);
      break;
    case 'error':
      tone(220, 0, 0.16, 'sawtooth', 0.08);
      tone(180, 0.12, 0.2, 'sawtooth', 0.08);
      break;
    case 'win':
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.28, 'triangle', 0.2));
      break;
  }
}

export function buzz(ms = 15) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    // não suportado
  }
}
