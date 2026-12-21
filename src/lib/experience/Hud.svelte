<script>
  import { ui } from './state.svelte.js';
  import { toggleSound } from './audio.js';
  import { chapters } from './script.js';

  const wa = 'https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20cotizar%20un%20proyecto%20de%20software';

  function go(i) {
    const el = document.querySelector(`[data-chapter="${i}"]`);
    if (el) window.scrollTo({ top: el.offsetTop + 2, behavior: 'smooth' });
  }
</script>

<header class="hud" class:on={ui.entered} class:solid={ui.chapter === 4}>
  <a class="brand" href="/" aria-label="Valktek"><img src="/logo-transparent.png" alt="Valktek" /></a>
  <div class="right">
    <button class="snd" onclick={() => (ui.auto = !ui.auto)} aria-pressed={ui.auto}>
      <span class="lbl">{ui.auto ? '❚❚ Pausar' : '▶ Seguir historia'}</span><span class="ico">{ui.auto ? '❚❚' : '▶'}</span>
    </button>
    <button class="snd" onclick={toggleSound} aria-pressed={ui.sound} aria-label={ui.sound ? 'Silenciar' : 'Activar sonido'}>
      <span class="bars" class:off={!ui.sound}><i></i><i></i><i></i><i></i></span>
      <span class="lbl">{ui.sound ? 'Sonido' : 'Silencio'}</span>
    </button>
    <a class="demo" href="https://demo-taller.valktek.com/" target="_blank" rel="noopener noreferrer"><i></i>Demo en vivo</a>
    <a class="cta" href={wa} target="_blank" rel="noopener noreferrer">Cotizar</a>
  </div>
</header>

<nav class="rail" class:on={ui.entered} aria-label="Capítulos">
  {#each chapters as c, i}
    <button class:active={ui.chapter === i} onclick={() => go(i)} aria-label={c.label}>
      <span class="name">{c.label}</span><span class="dot"></span>
    </button>
  {/each}
</nav>


<style>
  .hud { position: fixed; top: 0; left: 0; right: 0; z-index: 50; display: flex; justify-content: space-between; align-items: center; padding: 20px clamp(16px, 4vw, 48px); opacity: 0; transform: translateY(-14px); transition: all 1s .3s; pointer-events: none; }
  .hud.on { opacity: 1; transform: none; }
  .hud.solid { background: rgba(3,6,13,.88); backdrop-filter: blur(10px); padding-top: 12px; padding-bottom: 12px; }
  .hud > * { pointer-events: auto; }
  .brand img { height: 46px; display: block; }
  .right { display: flex; align-items: center; gap: 14px; }
  .snd { display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.12); color: #cbd5e1; padding: 9px 14px; border-radius: 999px; font: 500 11px 'Manrope', sans-serif; letter-spacing: .15em; text-transform: uppercase; cursor: pointer; backdrop-filter: blur(8px); }
  .ico { display: none; }
  .snd:hover { border-color: #00E5D5; }
  .bars { display: inline-flex; gap: 2px; align-items: flex-end; height: 12px; }
  .bars i { width: 2px; background: #00E5D5; height: 100%; animation: eq 1s ease-in-out infinite; }
  .bars i:nth-child(2) { animation-delay: .2s } .bars i:nth-child(3) { animation-delay: .4s } .bars i:nth-child(4) { animation-delay: .1s }
  .bars.off i { animation: none; height: 2px; background: #64748b; }
  .demo { display: inline-flex; align-items: center; gap: 8px; border: 1px solid #00E5D5; color: #00E5D5; padding: 9px 16px; border-radius: 999px; font: 700 12px 'Manrope', sans-serif; letter-spacing: .06em; }
  .demo i { width: 7px; height: 7px; border-radius: 50%; background: #00E5D5; animation: eq2 1.2s ease-in-out infinite; }
  .demo:hover { background: #00E5D5; color: #03060d; } .demo:hover i { background: #03060d; }
  @keyframes eq2 { 50% { opacity: .2 } }
  .cta { background: #00E5D5; color: #03060d; padding: 10px 20px; border-radius: 999px; font: 700 12px 'Inter', sans-serif; letter-spacing: .06em; transition: transform .25s, box-shadow .25s; }
  .cta:hover { transform: translateY(-2px); box-shadow: 0 0 28px rgba(0,229,213,.5); }
  .rail { position: fixed; right: clamp(10px, 2vw, 28px); top: 50%; transform: translateY(-50%); z-index: 50; display: flex; flex-direction: column; gap: 16px; opacity: 0; transition: opacity 1s 1s; }
  .rail.on { opacity: 1; }
  .rail button { display: flex; align-items: center; justify-content: flex-end; gap: 12px; background: none; border: 0; cursor: pointer; color: #64748b; padding: 0; }
  .name { font: 500 10px 'Manrope', sans-serif; letter-spacing: .2em; text-transform: uppercase; opacity: 0; transform: translateX(6px); transition: all .3s; }
  .rail button:hover .name, .rail button.active .name { opacity: 1; transform: none; color: #e2e8f0; }
  .dot { width: 7px; height: 7px; border-radius: 50%; border: 1px solid #64748b; transition: all .3s; }
  .rail button.active .dot { background: #00E5D5; border-color: #00E5D5; box-shadow: 0 0 12px #00E5D5; transform: scale(1.3); }
  @keyframes eq { 0%,100% { height: 25% } 50% { height: 100% } }
  @media (max-width: 640px) { .rail { display: none } .lbl { display: none } .ico { display: inline }  .demo { display: none } }
</style>
