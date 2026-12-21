<script>
  import { onMount } from 'svelte';
  import Scene from '$lib/experience/Scene.svelte';
  import Intro from '$lib/experience/Intro.svelte';
  import Hud from '$lib/experience/Hud.svelte';
  import { exp, ui } from '$lib/experience/state.svelte.js';
  import { playVoice, blip } from '$lib/experience/audio.js';

  const wa = 'https://wa.me/593961278095?text=Hola%20Valktek,%20deseo%20cotizar%20un%20proyecto%20de%20software';

  const waSoporte = 'https://wa.me/593961278095?text=Hola%20Valktek,%20necesito%20soporte%20de%20TI%20para%20mi%20empresa';

  const services = [
    { t: 'Sitios web & tiendas online', d: 'Sitios corporativos a medida y tiendas virtuales conectadas al inventario de tu ERP, con catálogo en vivo.' },
    { t: 'Apps móviles & PWA', d: 'iOS y Android, funcionamiento 100% offline, notificaciones y acceso al hardware.' },
    { t: 'Automatización & bots', d: 'Eliminamos tareas manuales. Integración con WhatsApp y correo, e inventarios sincronizados.' },
    { t: 'APIs & datos', d: 'Conectamos CRMs y ERPs, pasarelas de cobro bancarias y bases de datos seguras.' }
  ];

  const demoUrl = 'https://demo-taller.valktek.com/';
  const systems = [
    { n: 'Open Motors', k: 'Talleres mecánicos', d: 'Órdenes de trabajo, gestión de técnicos y mecánicos, control de repuestos y facturación electrónica SRI.', logo: '/open-motors-logo.png', demo: demoUrl },
    { n: 'AgroTotal', k: 'Agropecuario', d: 'POS e inventario agrícola con manejo de quintales, sacos e insumos, crédito/contado y facturación electrónica SRI.', logo: '/agrototal-logo.png', tight: true,
      shots: ['/agro-dashboard.png', '/agro-pos.png', '/agro-quintales.png', '/agro-sri.png'] },
    { n: 'Aurora System', k: 'Restaurantes, comida rápida & hoteles', d: 'Sistema integral: punto de venta, mapa de mesas, cuentas separadas, comandas a cocina, habitaciones y reservas, y facturación electrónica SRI.', logo: '/aurora-logo.png', plate: true,
      shots: ['/aurora-mesas.png', '/aurora-pos.png', '/aurora-pagos.png'], site: 'https://aurora.fronteratech.ec/login', siteLabel: 'Ver sistema' },
    { n: 'VP Motos', k: 'Sitio web, tienda & taller', d: 'Sitio web y tienda en línea conectados en tiempo real al inventario del ERP: más de 4,500 productos, carrito de compras y agenda de taller.', logo: '/vpmotos-logo.png',
      shots: ['/vpmotos-1.jpg', '/vpmotos-2.jpg', '/vpmotos-3.jpg', '/vpmotos-4.jpg'], site: 'https://www.vp-motos.com/', siteLabel: 'Visitar sitio' },
    { n: 'Cooperativa Tulcán', k: 'Sistema a medida', d: 'Sistema desarrollado a medida para la Cooperativa de Ahorro y Crédito Tulcán Ltda.', logo: '/cooperativa-tulcan.png' }
  ];

  let tick = $state(0);
  let pick = $state({});
  const cloud = [
    { t: 'Cero mantenimiento técnico', d: 'Nos encargamos de servidores, parches de seguridad y copias de seguridad automáticas.' },
    { t: 'Tu dominio o un subdominio', d: 'Conecta app.tuempresa.com o usa tuempresa.valktek.com.' },
    { t: 'Permanencia mínima garantizada', d: 'Planes flexibles de 6 a 12 meses con soporte y mantenimiento continuo.' }
  ];

  const itServices = [
    { t: 'Soporte técnico', d: 'Remoto y presencial. Resolvemos fallas de computadores, impresoras, redes y de tus sistemas. Un solo contacto, directo por WhatsApp.' },
    { t: 'Correo corporativo', d: 'Cuentas @tuempresa.com con Google Workspace o Microsoft 365: creación, altas y bajas de personal, antispam y migración desde tu correo actual.' },
    { t: 'Compra de equipos', d: 'Te asesoramos qué comprar, cotizamos con proveedores y te entregamos todo instalado, configurado y listo para trabajar.' },
    { t: 'Seguridad y respaldos', d: 'Antivirus, contraseñas, protección contra ransomware y copias de seguridad automáticas de tu información.' },
    { t: 'Redes y cámaras', d: 'Wi-Fi estable, cableado, cámaras de seguridad, servidor o almacenamiento en red para tu local u oficina.' },
    { t: 'Asesoría constante', d: 'Revisamos tu tecnología cada cierto tiempo, te proponemos mejoras y capacitamos a tu personal. También te ayudamos con facturación SRI y firma electrónica.' }
  ];
  const itSteps = [
    { t: 'Conversamos', d: 'Revisamos cómo trabaja tu negocio y qué tecnología tienes hoy.' },
    { t: 'Eliges tu plan', d: 'Un plan mensual a tu medida, sin contratar a nadie de planta.' },
    { t: 'Nos encargamos', d: 'Atendemos tus problemas y te acompañamos a medida que creces.' }
  ];
  const itWho = ['Clínicas y consultorios', 'Estudios contables y jurídicos', 'Comercios y ferreterías', 'Talleres y agropecuarias', 'Restaurantes y hoteles', 'Cooperativas y empresas pequeñas'];

  let els = [];
  const sizes = ['260vh', '420vh', '640vh', '340vh', 'auto', '190vh'];
  const durs = [14.5, 11.2, 25.4, 9.5, 14.3, 7.5]; // segundos de cada voz: cada capítulo dura lo mismo que su narración

  onMount(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const iv = setInterval(() => tick++, 3200);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.15 });
    document.querySelectorAll('.rv').forEach((n) => io.observe(n));
    let raf, lastCh = -1, ay = 0, last = performance.now(), wasAuto = false;
    const stop = (e) => { if (e?.target?.closest?.('.hud')) return; ui.auto = false; };
    const onKey = (e) => { if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)) stop(); };
    addEventListener('wheel', stop, { passive: true });
    addEventListener('touchstart', stop, { passive: true });
    addEventListener('keydown', onKey);
    addEventListener('mousedown', (e) => { if (e.clientX >= innerWidth - 18) stop(); });
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now(), dt = Math.min(0.5, (now - last) / 1000); // reloj real; el tope solo evita saltos al volver a la pestaña
      last = now;
      exp.vh = innerHeight;
      if (ui.entered && ui.auto && !reduced && !exp.away) {
        if (!wasAuto || Math.abs(scrollY - ay) > 6) ay = scrollY; // salto externo: seguir desde ahí
        const max = document.documentElement.scrollHeight - innerHeight;
        const ci = Math.min(5, Math.floor(exp.cf));
        const len = els[ci] ? els[ci].offsetHeight : innerHeight * 2; // px que recorre el capítulo
        ay = Math.min(max, ay + ((len - innerHeight * 0.5) / (durs[ci] + 0.8)) * dt); // el cambio de capítulo ocurre a media pantalla; +0.8 s de margen
        scrollTo(0, ay);
        if (ay >= max - 1) ui.auto = false;
      }
      wasAuto = ui.entered && ui.auto;
      exp.y = scrollY;
      exp.sy += (exp.y - exp.sy) * (reduced ? 1 : 1 - Math.exp(-dt * 5.5)); // independiente de los fps
      const mid = exp.sy + exp.vh * 0.5;
      let cur = 0;

      els.forEach((el, i) => {
        if (!el) return;
        const top = el.offsetTop, h = el.offsetHeight;
        const p = clamp((exp.sy - top) / (h - exp.vh));
        el.style.setProperty('--p', p.toFixed(4));
        exp.pc[i] = p;
        if (mid >= top) { cur = i; exp.cf = i + clamp((mid - top) / h); }

        const trk = el.querySelector('.track');
        if (trk) {
          const cnt = +trk.style.getPropertyValue('--cnt') || 1;
          const x = p * (cnt - 1), k0 = Math.min(Math.floor(x), cnt - 2), f = clamp((x - k0 - 0.3) / 0.4);
          el.style.setProperty('--tx', (k0 + f * f * (3 - 2 * f)).toFixed(4));
          el.querySelectorAll('.panel').forEach((pn, k) => pn.style.setProperty('--r', (x - k).toFixed(3)));
        }

        el.querySelectorAll('[data-k]:not(.panel)').forEach((s) => {
          const n = +s.dataset.n, k = +s.dataset.k;
          const q = p * n - k;
          let o = Math.min((q + 0.12) / 0.28, (1.12 - q) / 0.28);
          if (k === 0) o = Math.min(1, (1.12 - q) / 0.28);
          if (k === n - 1) o = Math.min(1, (q + 0.12) / 0.28);
          s.style.setProperty('--o', clamp(o).toFixed(3));
          s.style.setProperty('--q', q.toFixed(3));
        });
      });

      if (cur !== lastCh && ui.entered) {
        lastCh = cur;
        ui.chapter = cur;
        blip();
        playVoice(cur);
      }
    };
    loop();
    return () => { cancelAnimationFrame(raf); clearInterval(iv); io.disconnect(); removeEventListener('wheel', stop); removeEventListener('touchstart', stop); removeEventListener('keydown', onKey); };
  });
</script>

<Scene />
<Intro />
<Hud />

<main class:go={ui.entered}>
  <!-- 0 · INICIO -->
  <section class="chap" data-chapter="0" bind:this={els[0]} style="height:{sizes[0]}">
    <div class="stage center hero">
      <p class="eyebrow r" style="--i:0">Software a medida & soporte de TI para empresas</p>
      <h1 class="serif big">
        <span class="w r" style="--i:1">Software</span>
        <span class="w r" style="--i:2">a medida,</span><br />
        <span class="w r em" style="--i:3">funcionando</span>
        <span class="w r" style="--i:4">en nuestra nube.</span>
      </h1>
      <p class="lead r" style="--i:5">Construimos tu sistema y nos quedamos para cuidarlo: soporte, correo corporativo, equipos y respaldos. El equipo de TI que tu negocio no tiene.</p>
      <a class="herodemo r" style="--i:6" href={demoUrl} target="_blank" rel="noopener noreferrer"><i></i>Probar demo en vivo de Open Motors <span>→</span></a>
      <div class="cue r" style="--i:7"><span>Desliza para explorar</span><i></i></div>
    </div>
  </section>

  <!-- 1 · SERVICIOS -->
  <section class="chap" data-chapter="1" bind:this={els[1]} style="height:{sizes[1]}">
    <div class="stage">
      <p class="label">02 — Lo que hacemos</p>
      {#each services as s, k}
        <article class="slide" data-k={k} data-n={services.length}>
          <span class="num">0{k + 1}<small>/04</small></span>
          <h2 class="serif huge">{s.t}</h2>
          <p class="body">{s.d}</p>
        </article>
      {/each}
      <div class="meter"><i></i></div>
    </div>
  </section>

  <!-- 2 · SISTEMAS -->
  <section class="chap" data-chapter="2" bind:this={els[2]} style="height:{sizes[2]}">
    <div class="stage persp">
      <p class="label">03 — Sistemas reales, funcionando hoy</p>
      <div class="track" style="--cnt:{systems.length}">
        {#each systems as s, k}
          <article class="panel" data-k={k} data-n={systems.length}>
            <div class="txt">
              <span class="chip">{s.k}</span>
              {#if s.demo}<span class="live"><i></i>Demo en vivo disponible</span>{/if}
              <h2 class="sr">{s.n}</h2>
              {#if s.shots && s.logo}
                <img class="namelogo" class:plate={s.plate} class:tight={s.tight} src={s.logo} alt={s.n} />
              {/if}
              <p class="body">{s.d}</p>
              {#if s.demo}
                <a class="demo" href={s.demo} target="_blank" rel="noopener noreferrer">▶ Probar el demo ahora</a>
              {:else if s.site}
                <a class="link" href={s.site} target="_blank" rel="noopener noreferrer">{s.siteLabel} →</a>
              {/if}
            </div>
            <div class="right">
              {#if s.shots}
                <div class="shot gal">
                  {#each s.shots as im, j}
                    <img class:on={(pick[k] ?? tick % s.shots.length) === j} src={im} alt="{s.n} {j + 1}" loading="lazy" />
                  {/each}
                </div>
                <div class="thumbs">
                  {#each s.shots as im, j}
                    <button class:on={(pick[k] ?? tick % s.shots.length) === j} onclick={() => (pick[k] = j)} aria-label="Imagen {j + 1}"><img src={im} alt="" loading="lazy" /></button>
                  {/each}
                </div>
              {:else}
                <div class="shot logo">
                  {#if s.logo}<img src={s.logo} alt={s.n} />{:else}<span class="wordmark">{s.n}</span>{/if}
                </div>
              {/if}
            </div>
          </article>
        {/each}
      </div>
      <div class="meter"><i></i></div>
    </div>
  </section>

  <!-- 3 · NUBE -->
  <section class="chap" data-chapter="3" bind:this={els[3]} style="height:{sizes[3]}">
    <div class="stage">
      <p class="label">04 — Tu software en nuestra nube</p>
      <div class="stats">
        <div><b class="serif">99.9%</b><span>Disponibilidad</span></div>
        <div><b class="serif">AES-256</b><span>Cifrado</span></div>
        <div><b class="serif">0</b><span>Mantenimiento para ti</span></div>
      </div>
      {#each cloud as c, k}
        <article class="slide low" data-k={k} data-n={cloud.length}>
          <h2 class="serif huge sm">{c.t}</h2>
          <p class="body">{c.d}</p>
        </article>
      {/each}
      <div class="meter"><i></i></div>
    </div>
  </section>

  <!-- 4 · SOPORTE TI (sección completa, se lee a tu ritmo) -->
  <section class="chap flow" data-chapter="4" bind:this={els[4]} style="height:{sizes[4]}">
    <div class="it">
      <p class="label rv" style="--i:0">05 — Soporte de TI para empresas</p>
      <h2 class="serif big rv" style="--i:1">Tu departamento de TI,<br /><span class="em">sin contratarlo.</span></h2>
      <p class="lead2 rv" style="--i:2">Un sistema no termina el día que se instala. Y la mayoría de los negocios no tiene un equipo de tecnología: cuando falla el correo, se cae la red o hay que comprar equipos, nadie sabe a quién llamar. <b>Nosotros nos quedamos contigo.</b> Un plan mensual, un solo contacto, y alguien que ya conoce tu negocio y tus sistemas.</p>

      <div class="cards">
        {#each itServices as c, k}
          <article class="card rv" style="--i:{k % 3}">
            <span class="cn">0{k + 1}</span>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </article>
        {/each}
      </div>

      <h3 class="sub rv">Así de simple</h3>
      <div class="steps">
        {#each itSteps as c, k}
          <div class="step rv" style="--i:{k}">
            <b class="serif">{k + 1}</b>
            <h4>{c.t}</h4>
            <p>{c.d}</p>
          </div>
        {/each}
      </div>

      <h3 class="sub rv">Para quién es</h3>
      <div class="who rv">{#each itWho as w}<span>{w}</span>{/each}</div>

      <div class="itcta rv">
        <p>¿Quieres saber cuánto costaría para tu negocio?</p>
        <a class="mega" href={waSoporte} target="_blank" rel="noopener noreferrer">Necesito soporte de TI <span>→</span></a>
      </div>
    </div>
  </section>

  <!-- 5 · CONTACTO -->
  <section class="chap" data-chapter="5" bind:this={els[5]} style="height:{sizes[5]}">
    <div class="stage center end">
      <p class="label">05 — Hablemos</p>
      <h2 class="serif big">¿Listo para tu<br /><span class="em">próximo sistema?</span></h2>
      <a class="mega" href={wa} target="_blank" rel="noopener noreferrer">Quiero un sistema <span>→</span></a>
      <a class="mega alt" href={waSoporte} target="_blank" rel="noopener noreferrer">Necesito soporte de TI <span>→</span></a>
      <footer>
        <p>© {new Date().getFullYear()} Valktek · Software a medida & soporte de TI · Ecuador</p>
      </footer>
    </div>
  </section>
</main>

<style>
  main { position: relative; z-index: 10; }
  .chap { position: relative; }
  .stage { position: sticky; top: 0; height: 100vh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; padding: 0 clamp(20px, 7vw, 110px); }
  .stage.center { align-items: center; text-align: center; }
  .label { position: absolute; top: 96px; left: clamp(20px, 7vw, 110px); font: 500 11px 'Manrope', sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #00E5D5; opacity: calc(var(--p) * 30); }
  .chap:nth-of-type(n+2) .label { opacity: 1; }

  .eyebrow { font: 500 11px 'Manrope', sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #00E5D5; margin-bottom: 28px; }
  .big { font-size: clamp(42px, 8.2vw, 128px); line-height: .98; margin: 0; color: #fff; }
  .huge { font-size: clamp(38px, 6.4vw, 104px); line-height: 1; margin: 0 0 22px; color: #fff; max-width: 14ch; }
  .huge.sm { font-size: clamp(32px, 4.6vw, 72px); max-width: 18ch; }
  .em { color: #00E5D5; }
  .lead, .body { max-width: 56ch; font: 300 clamp(15px, 1.5vw, 19px)/1.65 'Inter', sans-serif; color: #b6c2d4; }
  .lead { margin: 32px auto 0; }

  /* hero: entrada escalonada al entrar + salida con scroll */
  .hero { transform: translateY(calc(var(--p) * -80px)) scale(calc(1 - var(--p) * .08)); opacity: calc(1 - var(--p) * 1.5); }
  .r { opacity: 0; transform: translateY(40px); filter: blur(10px); }
  .go .r { animation: rise 1.4s calc(.5s + var(--i) * .14s) cubic-bezier(.16, 1, .3, 1) forwards; }
  .w { display: inline-block; margin-right: .22em; }
  .cue { margin-top: 40px; font: 500 10px 'Manrope', sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #64748b; display: flex; flex-direction: column; align-items: center; gap: 12px; }
  .cue i { width: 1px; height: 46px; background: #00E5D5; animation: drip 2s ease-in-out infinite; transform-origin: top; }
  @keyframes rise { to { opacity: 1; transform: none; filter: blur(0); } }
  @keyframes drip { 0% { transform: scaleY(0) } 50% { transform: scaleY(1) } 100% { transform: scaleY(1); opacity: 0 } }

  /* diapositivas: cruce por scroll */
  .slide { position: absolute; left: clamp(20px, 7vw, 110px); right: clamp(20px, 7vw, 110px); top: 50%; opacity: var(--o, 0); transform: translateY(calc(-50% + (0.5 - var(--q, 0)) * 34vh)) scale(calc(.94 + var(--o, 0) * .06)); filter: blur(calc((1 - var(--o, 0)) * 5px)); pointer-events: none; }
  .slide.low { top: 62%; }
  .num { display: block; font: 500 13px 'Manrope', sans-serif; color: #00E5D5; letter-spacing: .2em; margin-bottom: 18px; }
  .num small { color: #475569; }
  .meter { position: absolute; left: clamp(20px, 7vw, 110px); right: clamp(20px, 7vw, 110px); bottom: 44px; height: 1px; background: rgba(255,255,255,.1); }
  .meter i { display: block; height: 100%; width: calc(var(--p) * 100%); background: #00E5D5; box-shadow: 0 0 12px #00E5D5; }

  /* sistemas: carrusel horizontal 3D */
  .persp { perspective: 1400px; }
  .track { position: absolute; top: 0; left: 0; height: 100%; width: calc(var(--cnt) * 100vw); display: flex; transform: translateX(calc(var(--tx, 0) * -100vw)); }
  .panel { width: 100vw; height: 100%; display: grid; grid-template-columns: 1fr 1.15fr; gap: 4vw; align-items: center; padding: 0 clamp(20px, 7vw, 110px); }
  .chip { display: inline-block; margin-bottom: 14px !important; font: 500 10px 'Manrope', sans-serif; letter-spacing: .25em; text-transform: uppercase; color: #00E5D5; border: 1px solid rgba(0,229,213,.35); padding: 7px 14px; border-radius: 999px; margin-bottom: 24px; }
  .link { display: inline-block; margin-top: 26px; color: #00E5D5; font-weight: 600; font-size: 14px; border-bottom: 1px solid #00E5D5; padding-bottom: 3px; pointer-events: auto; }
  .shot { border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,.12); background: #0a1020; box-shadow: 0 40px 120px rgba(0,229,213,.12), 0 0 0 1px rgba(0,229,213,.06); transform: translateX(calc(var(--r, 0) * -90px)) rotateY(calc(-14deg + var(--r, 0) * -12deg)) rotateX(4deg); }
  .shot img { width: 100%; display: block; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .namelogo { display: block; height: clamp(64px, 9vw, 120px); width: auto; max-width: 100%; object-fit: contain; margin: 0 0 26px; }
  .namelogo.tight { height: clamp(70px, 9vw, 120px) !important; margin: 0 0 26px !important; }
  .namelogo:not(.plate) { height: clamp(130px, 17vw, 230px); margin: -34px 0 -10px -28px; }
  .namelogo.plate { background: #fff; padding: 12px 20px; border-radius: 16px; height: clamp(72px, 9vw, 116px); box-sizing: border-box; }
  .right { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
  .shot.gal { position: relative; aspect-ratio: 16 / 10; background: #0a1020; }
  .shot.gal img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: 0; transition: opacity .9s; }
  .shot.gal img.on { opacity: 1; }
  .thumbs { display: flex; gap: 10px; }
  .thumbs button { flex: 1; max-width: 110px; aspect-ratio: 16 / 10; padding: 0; border: 1px solid rgba(255,255,255,.15); border-radius: 8px; overflow: hidden; background: #0a1020; cursor: pointer; opacity: .55; transition: opacity .3s, border-color .3s; pointer-events: auto; }
  .thumbs button.on, .thumbs button:hover { opacity: 1; border-color: #00E5D5; }
  .thumbs img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .shot.logo { display: grid; place-items: center; padding: 5vw 4vw; background: #ffffff; min-height: 34vh; }
  .shot.logo img { width: 70%; max-height: 30vh; object-fit: contain; }
  .wordmark { font: 800 clamp(26px, 3.6vw, 52px)/1.05 'Manrope', sans-serif; letter-spacing: -.03em; color: #0b1220; text-align: center; }
  .live { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 14px 12px; font: 700 11px 'Manrope', sans-serif; letter-spacing: .15em; text-transform: uppercase; color: #03060d; background: #00E5D5; padding: 7px 14px; border-radius: 999px; }
  .live i, .herodemo i { width: 8px; height: 8px; border-radius: 50%; background: #03060d; animation: pulse 1.2s ease-in-out infinite; }
  .demo { display: inline-flex; margin-top: 30px; background: #00E5D5; color: #03060d; font: 800 clamp(15px, 1.6vw, 19px) 'Manrope', sans-serif; padding: 18px 34px; border-radius: 999px; pointer-events: auto; transition: transform .25s, box-shadow .25s; box-shadow: 0 0 0 0 rgba(0,229,213,.6); animation: ring 2s ease-out infinite; }
  .demo:hover { transform: scale(1.05); }
  .herodemo { display: inline-flex; align-items: center; gap: 12px; margin-top: 34px; padding: 13px 24px; border: 1px solid #00E5D5; border-radius: 999px; color: #00E5D5; font: 700 13px 'Manrope', sans-serif; letter-spacing: .04em; transition: background .25s, color .25s; }
  .herodemo i { background: #00E5D5; } .herodemo:hover { background: #00E5D5; color: #03060d; } .herodemo:hover i { background: #03060d; }
  @keyframes pulse { 50% { opacity: .25 } }
  @keyframes ring { 70% { box-shadow: 0 0 0 22px rgba(0,229,213,0) } 100% { box-shadow: 0 0 0 0 rgba(0,229,213,0) } }
  

  /* nube */
  .stats { position: absolute; top: 24%; left: clamp(20px, 7vw, 110px); display: flex; gap: clamp(24px, 6vw, 90px); flex-wrap: wrap; }
  .stats b { display: block; font-size: clamp(34px, 5vw, 68px); font-weight: 400; color: #fff; }
  .stats span { font: 500 10px 'Manrope', sans-serif; letter-spacing: .25em; text-transform: uppercase; color: #64748b; }

  /* contacto */
  .end { justify-content: center; }
  .mega { display: inline-flex; gap: 16px; align-items: center; margin-top: 44px; background: #00E5D5; color: #03060d; font: 700 clamp(14px, 1.6vw, 18px) 'Inter', sans-serif; padding: 20px 38px; border-radius: 999px; transition: transform .3s, box-shadow .3s; box-shadow: 0 0 50px rgba(0,229,213,.35); }
  .mega.alt { background: transparent; color: #00E5D5; border: 1px solid #00E5D5; box-shadow: none; margin-top: 16px; }
  .mega:hover { transform: scale(1.05); box-shadow: 0 0 90px rgba(0,229,213,.6); }
  .mega span { transition: transform .3s; } .mega:hover span { transform: translateX(6px); }
  footer { position: absolute; bottom: 28px; left: 0; right: 0; font-size: 11px; color: #475569; letter-spacing: .1em; }

  /* soporte TI: sección que se lee a tu ritmo */
  .flow { padding: 150px clamp(20px, 7vw, 110px) 120px; }
  .it { max-width: 1180px; margin: 0 auto; position: relative; }
  .it .label { position: static; opacity: 1; margin-bottom: 22px; }
  .lead2 { max-width: 62ch; margin: 30px 0 0; font: 300 clamp(16px, 1.6vw, 20px)/1.7 'Inter', sans-serif; color: #b6c2d4; }
  .lead2 b { color: #fff; font-weight: 600; }
  .rv { opacity: 0; transform: translateY(34px); transition: opacity .9s calc(var(--i, 0) * .12s), transform .9s calc(var(--i, 0) * .12s) cubic-bezier(.16, 1, .3, 1); }
  .rv:global(.in) { opacity: 1; transform: none; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 56px; }
  .card { background: rgba(7,12,24,.92); border: 1px solid rgba(255,255,255,.1); border-radius: 18px; padding: 28px 26px 30px; transition: border-color .3s, transform .3s, background .3s; }
  .card:hover { border-color: #00E5D5; background: #0a1a22; transform: translateY(-4px); }
  .cn { font: 600 12px 'Manrope', sans-serif; letter-spacing: .2em; color: #00E5D5; }
  .card h3 { font: 800 clamp(20px, 2vw, 26px)/1.15 'Manrope', sans-serif; letter-spacing: -.02em; color: #fff; margin: 14px 0 10px; }
  .card p { font: 300 15px/1.65 'Inter', sans-serif; color: #b6c2d4; margin: 0; }
  .sub { font: 600 11px 'Manrope', sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #00E5D5; margin: 84px 0 22px; }
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .step { border-top: 1px solid rgba(0,229,213,.5); padding-top: 18px; }
  .step b { font-size: clamp(38px, 4.4vw, 60px); font-weight: 800; color: #00E5D5; line-height: 1; }
  .step h4 { font: 800 20px 'Manrope', sans-serif; color: #fff; margin: 10px 0 6px; letter-spacing: -.01em; }
  .step p { font: 300 15px/1.6 'Inter', sans-serif; color: #b6c2d4; margin: 0; max-width: 34ch; }
  .who { display: flex; flex-wrap: wrap; gap: 10px; }
  .who span { border: 1px solid rgba(255,255,255,.16); color: #cbd5e1; padding: 10px 18px; border-radius: 999px; font: 500 14px 'Inter', sans-serif; }
  .itcta { margin-top: 90px; text-align: center; }
  .itcta p { font: 800 clamp(22px, 3vw, 38px)/1.2 'Manrope', sans-serif; letter-spacing: -.02em; color: #fff; margin: 0; }
  .itcta .mega { margin-top: 30px; }

  @media (max-width: 820px) {
    .cards, .steps { grid-template-columns: 1fr; }
    .flow { padding-top: 110px; }
    .panel { grid-template-columns: 1fr; align-content: center; gap: 24px; padding-top: 90px; }
    .shot { transform: none; order: -1; max-height: 34vh; } .shot img { object-fit: cover; max-height: 34vh; }
    .huge { max-width: none; } .label { top: 84px; }
    .stats { top: 20%; }
  }
  @media (prefers-reduced-motion: reduce) { .rv { opacity: 1; transform: none; transition: none; } .r { opacity: 1; transform: none; filter: none; animation: none !important; } }
</style>
