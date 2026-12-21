import { ui, exp } from './state.svelte.js';
import { chapters, intro } from './script.js';

let ctx, master, ambientGain, started = false;
let voice = null;
let subTimer = null;

// ---------- Música de fondo ----------
// Si existe /audio/musica.mp3 se usa esa pista (en bucle). Si no, se genera una pieza ambiental
// con WebAudio: pad de acordes (Am · F · C · G), bajo suave, arpegio con eco y reverb.
const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
const BAR = 8;                       // segundos por acorde
const CHORDS = [
  { root: 45, pad: [57, 64, 69, 72, 76], arp: [69, 72, 76, 79, 81, 84] },   // Am
  { root: 41, pad: [53, 60, 65, 69, 72], arp: [65, 69, 72, 76, 77, 81] },   // F
  { root: 48, pad: [60, 67, 72, 76, 79], arp: [67, 72, 76, 79, 84, 88] },   // C
  { root: 43, pad: [55, 62, 67, 71, 74], arp: [67, 71, 74, 79, 83, 86] }    // G
];
let musicBus, reverbIn, delayIn, nextBar = 0, barIdx = 0, sched = null, musicEl = null;

function makeReverb() {
  const len = Math.floor(ctx.sampleRate * 3.2);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  const conv = ctx.createConvolver();
  conv.buffer = buf;
  return conv;
}

function env(g, t, a, hold, r, peak) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + a + hold);
  g.gain.linearRampToValueAtTime(0.0001, t + a + hold + r);
}

function playBar(t0, idx) {
  const ch = CHORDS[idx % CHORDS.length];
  // pad: cuerdas suaves con ataque lento
  ch.pad.forEach((n, k) => {
    [-5, 5].forEach((det) => {
      const o = ctx.createOscillator(); o.type = k % 2 ? 'sine' : 'triangle';
      o.frequency.value = NOTE(n); o.detune.value = det;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; f.Q.value = 0.6;
      const g = ctx.createGain(); env(g, t0, 2.6, BAR - 4.2, 3.2, 0.028);
      o.connect(f).connect(g); g.connect(musicBus); g.connect(reverbIn);
      o.start(t0); o.stop(t0 + BAR + 1);
    });
  });
  // bajo: pulso largo y suave
  const b = ctx.createOscillator(); b.type = 'sine'; b.frequency.value = NOTE(ch.root);
  const bg = ctx.createGain(); env(bg, t0, 0.6, BAR - 2.4, 1.8, 0.11);
  b.connect(bg).connect(musicBus); b.start(t0); b.stop(t0 + BAR + 0.5);
  // arpegio: notas sueltas con eco, algo irregular para que suene humano
  const step = 60 / 92 / 2;                         // corcheas a 92 bpm
  for (let s = 0; s < Math.floor(BAR / step); s++) {
    if (Math.random() < 0.34) continue;
    const t = t0 + s * step;
    const n = ch.arp[(s * 2 + (s % 3) + Math.floor(Math.random() * 2)) % ch.arp.length];
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = NOTE(n);
    const g = ctx.createGain(); const vel = 0.03 + Math.random() * 0.025;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    o.connect(g); g.connect(musicBus); g.connect(delayIn); g.connect(reverbIn);
    o.start(t); o.stop(t + 1.6);
  }
}

function schedule() {
  if (!ctx || ctx.state !== 'running') return;     // si el contexto está en pausa, el tiempo no avanza
  while (nextBar < ctx.currentTime + 1.5) { playBar(nextBar, barIdx++); nextBar += BAR; }
}

async function startAmbient() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  ambientGain = ctx.createGain();
  ambientGain.gain.value = 0.5;
  ambientGain.connect(master);
  started = true;
  listenFocus();

  // ¿el cliente subió su propia música?
  try {
    const r = await fetch('/audio/musica.mp3', { method: 'HEAD' });
    if (r.ok && (r.headers.get('content-type') || '').startsWith('audio')) {
      musicEl = new Audio('/audio/musica.mp3');
      musicEl.loop = true; musicEl.crossOrigin = 'anonymous';
      ctx.createMediaElementSource(musicEl).connect(ambientGain);
      if (!away) musicEl.play().catch(() => {});
      return;
    }
  } catch (e) { /* sin pista: usa la generada */ }

  musicBus = ctx.createGain(); musicBus.gain.value = 1.15; musicBus.connect(ambientGain);
  const rev = makeReverb(); const rg = ctx.createGain(); rg.gain.value = 0.55;
  reverbIn = ctx.createGain(); reverbIn.connect(rev); rev.connect(rg); rg.connect(ambientGain);
  const dl = ctx.createDelay(1); dl.delayTime.value = 60 / 92 * 0.75;       // corchea con puntillo
  const fb = ctx.createGain(); fb.gain.value = 0.38;
  const dg = ctx.createGain(); dg.gain.value = 0.5;
  delayIn = ctx.createGain(); delayIn.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(dg); dg.connect(ambientGain); dg.connect(reverbIn);
  nextBar = ctx.currentTime + 0.2;
  sched = setInterval(schedule, 250);
  schedule();
}

// ---------- Silencio al salir de la pestaña o de la ventana ----------
let away = false, listening = false, resumeVoice = false;
function goAway() {
  if (away) return;
  away = true; exp.away = true;
  if (voice && !voice.paused) { voice.pause(); resumeVoice = true; }
  if (musicEl) musicEl.pause();
  if (ctx && ctx.state === 'running') ctx.suspend();
}
function comeBack() {
  if (!away || document.hidden) return;
  away = false; exp.away = false;
  if (ui.sound) {
    if (ctx && ctx.state === 'suspended') ctx.resume();
    if (musicEl) musicEl.play().catch(() => {});
    if (voice && resumeVoice) voice.play().catch(() => {});
  }
  resumeVoice = false;
}
function listenFocus() {
  if (listening) return;
  listening = true;
  document.addEventListener('visibilitychange', () => (document.hidden ? goAway() : comeBack()));
  addEventListener('blur', goAway);
  addEventListener('focus', comeBack);
  addEventListener('pagehide', goAway);
}

function fade(target, secs = 1.5) {
  if (!ctx) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(target, ctx.currentTime + secs);
}

export function enableSound() {
  if (!started) startAmbient();
  if (ctx?.state === 'suspended' && !away) ctx.resume();
  if (musicEl && !away) musicEl.play().catch(() => {});
  fade(0.9);
  ui.sound = true;
}

export function disableSound() {
  fade(0, 0.6);
  if (musicEl) setTimeout(() => !ui.sound && musicEl.pause(), 700);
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
