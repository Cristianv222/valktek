<script>
  import { ui } from './state.svelte.js';
  import { enableSound, playIntro, whoosh } from './audio.js';
  import { slogan } from './script.js';

  let phase = $state('build'); // build -> playing
  const letters = 'VALKTEK'.split('');

  function finish() {
    ui.entered = true;
    document.documentElement.classList.remove('locked');
  }

  async function enter(withSound) {
    if (!withSound) return finish();
    phase = 'playing';
    enableSound();
    whoosh();
    await playIntro();
    finish();
  }
</script>

{#if !ui.entered}
  <div class="gate" class:playing={phase === 'playing'} role="dialog" aria-label="Entrada a Valktek">
    <div class="center">
      <svg class="mark" viewBox="300 40 440 350" aria-hidden="true">
        <g fill="none">
          <path class="d w1" pathLength="1" d="M345 352 L512 78 L545 134" stroke="#f1f5f9" stroke-width="22" />
          <path class="d w2" pathLength="1" d="M345 352 L498 352" stroke="#f1f5f9" stroke-width="22" />
          <path class="d t1" pathLength="1" d="M565 150 L690 358" stroke="#00BDB0" stroke-width="30" />
          <path class="d t2" pathLength="1" d="M514 358 L700 358" stroke="#00BDB0" stroke-width="22" />
          <path class="d g1" pathLength="1" d="M478 256 L446 273 L478 290" stroke="#e2e8f0" stroke-width="9" />
          <path class="d g2" pathLength="1" d="M509 248 L488 304" stroke="#e2e8f0" stroke-width="9" />
          <path class="d g3" pathLength="1" d="M545 256 L578 273 L545 292" stroke="#00BDB0" stroke-width="9" />
        </g>
      </svg>

      <div class="word" aria-label="Valktek">
        {#each letters as l, i}
          <span class="l" class:teal={i >= 4} style="--i:{i}">{l}</span>
        {/each}
        <span class="caret"></span>
      </div>

      <p class="slogan" style="--n:{slogan.length}"><span>{slogan}</span></p>

      <div class="btns">
        <button class="primary" onclick={() => enter(true)}>Entrar con sonido</button>
        <button class="ghost" onclick={() => enter(false)}>Entrar en silencio</button>
      </div>
      <p class="hint">Experiencia recomendada con audífonos</p>
    </div>
  </div>
{/if}

<style>
  .gate {
    position: fixed; inset: 0; z-index: 100; display: grid; place-items: center;
    background: rgba(3,6,13,.9);
    backdrop-filter: blur(5px);
  }
  .center { text-align: center; padding: 24px; transition: transform 3s cubic-bezier(.16,1,.3,1); }
  .playing .center { transform: scale(1.08); }
  .mark { width: min(300px, 62vw); display: block; margin: 0 auto; filter: drop-shadow(0 0 24px rgba(0,189,176,.25)); }
  .playing .mark { animation: glow 1.6s ease-in-out infinite alternate; }

  /* trazos que se dibujan */
  .d { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1s cubic-bezier(.65,0,.35,1) forwards; }
  .w1 { animation-delay: .3s; animation-duration: 1.3s }
  .w2 { animation-delay: 1.4s; animation-duration: .6s }
  .t1 { animation-delay: .9s; animation-duration: 1.1s }
  .t2 { animation-delay: 1.9s; animation-duration: .6s }
  .g1 { animation-delay: 2.4s; animation-duration: .5s }
  .g2 { animation-delay: 2.6s; animation-duration: .5s }
  .g3 { animation-delay: 2.8s; animation-duration: .5s }

  /* VALKTEK se escribe letra por letra */
  .word { margin-top: 6px; font: 700 clamp(30px, 6.4vw, 54px) 'Manrope', sans-serif; letter-spacing: .32em; color: #f1f5f9; display: flex; justify-content: center; padding-left: .32em; }
  .l { opacity: 0; transform: translateY(10px); filter: blur(8px); animation: type .5s calc(3.2s + var(--i) * .13s) cubic-bezier(.16,1,.3,1) forwards; }
  .l.teal { color: #00BDB0; }
  .caret { width: 3px; height: .95em; margin: .05em 0 0 -.2em; background: #00E5D5; opacity: 0; animation: caret 1s 3.2s steps(1) 4, hide 0s 7.2s forwards; }

  /* eslogan escrito */
  .slogan { margin: 18px auto 0; font: 400 12px 'Manrope', sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #00E5D5; }
  .slogan span { display: inline-block; overflow: hidden; white-space: nowrap; vertical-align: bottom; width: 0; animation: write 1.5s 4.2s steps(var(--n)) forwards; }

  .btns { margin-top: 38px; display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; opacity: 0; transform: translateY(14px); animation: up 1s 5.4s cubic-bezier(.16,1,.3,1) forwards; }
  .playing .btns, .playing .hint { opacity: 0 !important; transition: opacity .4s; animation: none; }
  button { cursor: pointer; font: 600 13px 'Inter', sans-serif; letter-spacing: .08em; padding: 14px 26px; border-radius: 999px; transition: all .3s; }
  .primary { background: #00E5D5; color: #03060d; border: 1px solid #00E5D5; box-shadow: 0 0 30px rgba(0,229,213,.35); }
  .primary:hover { transform: translateY(-2px); box-shadow: 0 0 50px rgba(0,229,213,.6); }
  .ghost { background: transparent; color: #cbd5e1; border: 1px solid rgba(255,255,255,.2); }
  .ghost:hover { border-color: #00E5D5; color: #fff; }
  .hint { margin-top: 20px; font-size: 11px; color: #64748b; letter-spacing: .1em; opacity: 0; animation: up 1s 5.7s forwards; }

  @keyframes draw { to { stroke-dashoffset: 0 } }
  @keyframes type { to { opacity: 1; transform: none; filter: blur(0) } }
  @keyframes caret { 0%,100% { opacity: 1 } 50% { opacity: 0 } }
  @keyframes hide { to { opacity: 0 } }
  @keyframes write { to { width: calc(var(--n) * 1ch + var(--n) * .3em) } }
  @keyframes up { to { opacity: 1; transform: none } }
  @keyframes glow { from { filter: drop-shadow(0 0 14px rgba(0,189,176,.2)) } to { filter: drop-shadow(0 0 46px rgba(0,229,213,.8)) } }

  @media (prefers-reduced-motion: reduce) {
    .d { animation: none; stroke-dashoffset: 0 } .l, .btns, .hint { animation: none; opacity: 1; transform: none; filter: none }
    .slogan span { animation: none; width: auto } .caret { display: none }
  }
</style>
