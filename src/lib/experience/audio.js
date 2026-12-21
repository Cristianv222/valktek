import { ui } from './state.svelte.js';
import { chapters, intro } from './script.js';

let ctx, master, ambientGain, started = false;
let voice = null;
let subTimer = null;

// Ambiente generado con WebAudio (no requiere archivos)
function startAmbient() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  ambientGain = ctx.createGain();
  ambientGain.gain.value = 0.5;
  ambientGain.connect(master);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 520;
  filter.Q.value = 4;
  filter.connect(ambientGain);

  // acorde suave: La menor añadido
  [110, 164.81, 220, 329.63].forEach((f, i) => {
    const o = ctx.createOscillator();
    o.type = i % 2 ? 'sine' : 'triangle';
    o.frequency.value = f;
    o.detune.value = (i - 1.5) * 6;
    const g = ctx.createGain();
    g.gain.value = 0.07 / (i + 1);
    o.connect(g).connect(filter);
    o.start();
  });

  // LFO lento sobre el filtro
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lg = ctx.createGain();
  lg.gain.value = 220;
  lfo.connect(lg).connect(filter.frequency);
  lfo.start();
  started = true;
}

function fade(target, secs = 1.5) {
  if (!ctx) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(target, ctx.currentTime + secs);
}

export function enableSound() {
  if (!started) startAmbient();
  if (ctx?.state === 'suspended') ctx.resume();
  fade(0.9);
  ui.sound = true;
}

export function disableSound() {
  fade(0, 0.6);
  stopVoice();
  ui.sound = false;
}

export function toggleSound() {
  ui.sound ? disableSound() : enableSound();
  if (ui.sound) playVoice(ui.chapter);
}

// Pequeño "ping" al cambiar de capítulo
export function blip() {
  if (!ctx || !ui.sound) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(660, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.4);
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
  o.connect(g).connect(master);
  o.start();
  o.stop(ctx.currentTime + 1);
}

function stopVoice() {
  clearTimeout(subTimer);
  if (voice) { voice.pause(); voice = null; }
  ui.subtitle = '';
  if (ambientGain && ctx) ambientGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.5);
}

// Reproduce la voz del capítulo si existe el mp3; si no, solo muestra subtítulos
export function playVoice(i) {
  if (!ui.sound) return;
  stopVoice();
  const c = chapters[i];
  if (!c) return;
  ui.subtitle = c.voice;
  const estimate = Math.max(4000, c.voice.length * 70);
  const done = () => { if (ctx) ambientGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.8); subTimer = setTimeout(() => (ui.subtitle = ''), 600); };

  const a = new Audio('/audio/' + c.file);
  a.volume = 1;
  a.addEventListener('canplaythrough', () => {
    if (voice !== a) return;
    clearTimeout(subTimer);
    if (ctx) ambientGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.5);
    a.play().catch(() => {});
  }, { once: true });
  a.addEventListener('ended', done, { once: true });
  a.addEventListener('error', () => { /* sin archivo: subtítulos por tiempo estimado */ }, { once: true });
  voice = a;
  subTimer = setTimeout(done, estimate);
}

// Voz del logo. Resuelve cuando termina (o tras un tiempo máximo si no hay archivo)
export function playIntro() {
  return new Promise((resolve) => {
    stopVoice();
    ui.subtitle = intro.voice;
    let done = false;
    const fin = () => { if (done) return; done = true; ui.subtitle = ''; resolve(); };
    const t = setTimeout(fin, 4500);
    const a = new Audio('/audio/' + intro.file);
    a.addEventListener('canplaythrough', () => {
      if (done) return;
      clearTimeout(t);
      if (ctx) ambientGain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.4);
      a.play().catch(fin);
    }, { once: true });
    a.addEventListener('ended', () => { if (ctx) ambientGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.8); fin(); }, { once: true });
    voice = a;
  });
}

// Sonido corto de "construcción" del logo
export function whoosh() {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(80, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 1.2);
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.6);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
  o.connect(g).connect(master);
  o.start(); o.stop(ctx.currentTime + 1.5);
}
