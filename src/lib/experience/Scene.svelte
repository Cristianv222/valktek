<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
  import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
  import { exp } from './state.svelte.js';

  let canvas;

  onMount(() => {
    const mobile = window.innerWidth < 768;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: 'high-performance' });
    } catch (e) { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
    renderer.setClearColor(0x03060d, 1);

    const BG = 0x03060d, TEAL = 0x00e5d5, BLUE = 0x4c9aff, VIOLET = 0x7c5cff, MINT = 0x00f5b0;
    const FLOOR = -2;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(BG, mobile ? 0.026 : 0.02);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.65;

    const camera = new THREE.PerspectiveCamera(mobile ? 62 : 52, 1, 0.1, 400);

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 768 ? 62 : 52;
      camera.updateProjectionMatrix();
      exp.vh = h;
    };
    resize();
    addEventListener('resize', resize);

    // ---------- mundo + reflejo en el suelo ----------
    const W = new THREE.Group();
    const M = new THREE.Group(); // espejo bajo el suelo
    M.scale.y = -1;
    M.position.y = 2 * FLOOR;
    scene.add(W, M);
    const twins = [];
    const reg = (o) => { W.add(o); const t = o.clone(); M.add(t); twins.push([o, t]); return o; };

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(500, 500),
      new THREE.MeshBasicMaterial({ color: BG, transparent: true, opacity: 0.8, fog: true })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR;
    scene.add(floor);
    const grid = new THREE.GridHelper(500, 250, 0x0c3a44, 0x0a1b28);
    grid.position.y = FLOOR + 0.01;
    grid.material.transparent = true;
    grid.material.opacity = 0.45;
    scene.add(grid);

    // ---------- materiales ----------
    const dark = new THREE.MeshStandardMaterial({ color: 0x1a2a46, metalness: 0.8, roughness: 0.32 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x1b2b46, metalness: 1, roughness: 0.18 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0x4a5f82, metalness: 1, roughness: 0.08 });
    const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: o < 1, opacity: o });
    const line = (c, o = 1) => new THREE.LineBasicMaterial({ color: c, transparent: o < 1, opacity: o });
    const edges = (geo, c) => new THREE.LineSegments(new THREE.EdgesGeometry(geo), line(c));
    const mk = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };

    // ---------- estaciones (una por capítulo) a lo largo de -Z ----------
    const O = [[0, 0, 0], [8, 0, -36], [-6, 0, -72], [6, 0, -108], [-4, 0, -144], [0, 0, -180]];
    const put = (o, i, x = 0, y = 0, z = 0) => { o.position.set(O[i][0] + x, y, O[i][2] + z); o.userData.b = o.position.clone(); return reg(o); };
    const anims = [];

    // modelos hechos en Blender (static/models/*.glb)
    const gltf = new GLTFLoader();
    const glb = (url) => new Promise((res) => gltf.load(url, (g) => res(g.scene), undefined, () => res(null)));
    const hold = (i, x, y, z) => { const o = put(new THREE.Group(), i, x, y, z); return { o, t: twins[twins.length - 1][1] }; };
    const attach = (h, m) => { if (!m) return null; h.o.add(m); h.t.add(m.clone(true)); return m; };

    // 0 · INICIO — esfera cromada sobre agua oscura, escalera y anillos
    {
      const sphere = put(mk(new THREE.SphereGeometry(3, 64, 48), chrome), 0, 0, 1.8, -5);
      const r1 = put(mk(new THREE.TorusGeometry(4.7, 0.025, 8, 160), glow(TEAL)), 0, 0, 1.8, -5);
      const r2 = put(mk(new THREE.TorusGeometry(5.6, 0.02, 8, 160), glow(BLUE, 0.8)), 0, 0, 1.8, -5);
      const o1 = put(mk(new THREE.SphereGeometry(0.28, 24, 16), glow(TEAL)), 0, 0, 0, 0);
      const o2 = put(mk(new THREE.SphereGeometry(0.2, 24, 16), glow(MINT)), 0, 0, 0, 0);
      for (let k = 0; k < 6; k++) {
        const h = 0.5 * (k + 1);
        const g = new THREE.BoxGeometry(1.5, h, 3.4);
        const st = mk(g, steel); st.add(edges(g, 0x0f6a73));
        put(st, 0, -11 + k * 1.5, FLOOR + h / 2, -2);
      }
      anims.push((t) => {
        sphere.position.y = 1.8 + Math.sin(t * 0.6) * 0.25;
        r1.rotation.x = Math.PI / 2.4; r1.rotation.z = t * 0.25;
        r2.rotation.x = Math.PI / 1.9; r2.rotation.y = t * 0.18;
        r1.position.y = r2.position.y = sphere.position.y;
        o1.position.set(O[0][0] + Math.cos(t * 0.7) * 4.7, sphere.position.y + Math.sin(t * 0.7) * 1.9, -5 + Math.sin(t * 0.7) * 3.7);
        o2.position.set(O[0][0] + Math.cos(t * 0.45 + 2) * 5.6, sphere.position.y + Math.sin(t * 0.45 + 2) * -2.2, -5 + Math.sin(t * 0.45 + 2) * 4.4);
      });
    }

    // 1 · SERVICIOS — cuatro objetos flotando en fila: web, app, bot, API
    const svc = [];
    let botHalo = null;
    {
      const sp = 4.4;
      // web
      const web = new THREE.Group();
      const wg = new THREE.BoxGeometry(3.2, 2.1, 0.14);
      web.add(mk(wg, dark), edges(wg, TEAL), mk(new THREE.BoxGeometry(3.0, 0.22, 0.02), glow(TEAL), 0, 0.82, 0.09));
      [[-0.7, 0.25, 1.2], [0.5, -0.15, 1.7], [-0.55, -0.55, 1.5]].forEach(([x, y, w]) => web.add(mk(new THREE.BoxGeometry(w, 0.16, 0.02), glow(BLUE), x, y, 0.09)));
      svc.push(put(web, 1, -1.5 * sp, 1.3, -2));
      // app (móvil)
      const phone = new THREE.Group();
      const pg = new THREE.BoxGeometry(1.25, 2.4, 0.14);
      phone.add(mk(pg, dark), edges(pg, TEAL), mk(new THREE.PlaneGeometry(1.05, 2.1), glow(0x0e2a40), 0, 0, 0.08));
      [[0, 0.7, 0.7], [0, 0.2, 0.9], [0, -0.3, 0.6]].forEach(([x, y, w]) => phone.add(mk(new THREE.BoxGeometry(w, 0.14, 0.02), glow(MINT), x, y, 0.09)));
      svc.push(put(phone, 1, -0.5 * sp, 1.3, -2));
      // bot (modelo de Blender)
      const botH = hold(1, 0.5 * sp, 1.3, -2);
      svc.push(botH.o);
      glb('/models/robot.glb').then((m) => { attach(botH, m); botHalo = m && m.getObjectByName('halo'); });
      // API / nodos
      const api = new THREE.Group();
      const pts = [[0, 0, 0], [1.4, 0.9, 0.3], [-1.3, 0.8, -0.2], [1.1, -1.0, 0.2], [-1.2, -0.9, 0.4], [0, 1.6, -0.3], [0.2, -1.7, 0]];
      pts.forEach((p, k) => api.add(mk(new THREE.SphereGeometry(k === 0 ? 0.36 : 0.18, 20, 14), glow(k === 0 ? TEAL : BLUE), ...p)));
      const lp = []; for (let k = 1; k < pts.length; k++) lp.push(...pts[0], ...pts[k]);
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
      api.add(new THREE.LineSegments(lg, line(TEAL, 0.7)));
      svc.push(put(api, 1, 1.5 * sp, 1.3, -2));
      anims.push((t) => {
        const a = Math.min(3, Math.max(0, exp.pc[1] * 4 - 0.5));
        svc.forEach((o, k) => {
          const act = Math.max(0, 1 - Math.abs(a - k));
          const s = 0.95 + act * 0.6;
          o.scale.setScalar(o.scale.x + (s - o.scale.x) * 0.08);
          o.position.y = 1.3 + Math.sin(t * 0.8 + k * 1.7) * 0.22;
          o.rotation.y = Math.sin(t * 0.5 + k) * 0.35 + (k - 1.5) * -0.12;
          if (k === 2 && botHalo) botHalo.rotation.x = Math.PI * 0.4 + t * 0.6;
        });
      });
    }

    // 2 · SISTEMAS — cinco monolitos con el logo de cada cliente
    const mono = [];
    {
      const defs = [
        { logo: '/open-motors-logo.png', plate: true }, { logo: '/agrototal-logo.png' }, { logo: '/aurora-logo.png', plate: true },
        { logo: '/vpmotos-logo.png' }, { logo: '/cooperativa-tulcan.png', plate: true }
      ];
      const loader = new THREE.TextureLoader();
      defs.forEach((d, k) => {
        const g = new THREE.Group();
        const bg = new THREE.BoxGeometry(3.8, 4.8, 0.4);
        const em = line(0x0f6a73);
        const ed = new THREE.LineSegments(new THREE.EdgesGeometry(bg), em);
        g.add(mk(bg, dark), ed);
        if (d.plate) g.add(mk(new THREE.PlaneGeometry(3.3, 1.9), new THREE.MeshBasicMaterial({ color: 0xf2f6fb, toneMapped: false }), 0, 0.4, 0.21));
        const lm = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false });
        const lo = mk(new THREE.PlaneGeometry(2.9, 1.5), lm, 0, 0.4, 0.23);
        g.add(lo);
        loader.load(d.logo, (tx) => {
          tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
          lm.map = tx; lm.needsUpdate = true;
          const ar = tx.image.width / tx.image.height, w = Math.min(2.9, 1.5 * ar);
          lo.scale.set(w / 2.9, (w / ar) / 1.5, 1);
        });
        g.add(mk(new THREE.BoxGeometry(3.8, 0.1, 0.42), glow(TEAL), 0, -1.9, 0), mk(new THREE.BoxGeometry(1.8, 0.07, 0.02), glow(BLUE, 0.9), 0, -1.0, 0.21));
        g.userData.em = em;
        mono.push(put(g, 2, (k - 2) * 7.2, FLOOR + 2.4, -2));
      });
      anims.push((t) => {
        const a = exp.pc[2] * 4;
        mono.forEach((o, k) => {
          const act = Math.max(0, 1 - Math.abs(a - k));
          const s = 0.9 + act * 0.14;
          o.scale.setScalar(o.scale.x + (s - o.scale.x) * 0.08);
          o.position.y = FLOOR + 2.4 + Math.sin(t * 0.7 + k) * 0.1 + act * 0.25;
          o.rotation.y = (k - a) * -0.1;
          o.userData.em.color.setHex(act > 0.5 ? TEAL : 0x0f6a73);
        });
      });
    }

    // 3 · NUBE — torres de servidores y nube (modelos de Blender) con anillos orbitales
    {
      const pick = (h) => (h < 3.6 ? 'server_s' : h < 5.5 ? 'server_m' : 'server_l');
      [3, 5.4, 2.4, 6.4, 3.6, 4.8, 2.8].forEach((h, k) => {
        const hd = hold(3, (k - 3) * 2.5, FLOOR, -6 - (k % 2) * 1.6);
        glb('/models/' + pick(h) + '.glb').then((m) => attach(hd, m));
      });
      const cl = hold(3, 0, 8.2, -4);
      glb('/models/cloud.glb').then((m) => attach(cl, m));
      const rings = [4.5, 6, 7.5].map((r, k) => put(mk(new THREE.TorusGeometry(r, 0.022, 8, 140), glow(k === 1 ? BLUE : TEAL, 0.85)), 3, 0, 8.2, -4));
      anims.push((t) => {
        cl.o.position.y = 8.2 + Math.sin(t * 0.6) * 0.3;
        rings.forEach((r, k) => { r.position.y = cl.o.position.y; r.rotation.x = Math.PI / 2 + 0.25 * (k + 1) * Math.sin(t * 0.2 + k); r.rotation.y = t * (0.12 + k * 0.05) * (k % 2 ? -1 : 1); });
      });
    }

    // 4 · SOPORTE — núcleo (Blender) con nodos satélite conectados (tu departamento de TI)
    {
      const hub = hold(4, 3.2, 3.4, -5);
      let ring1 = null, ring2 = null;
      glb('/models/core.glb').then((m) => { attach(hub, m); ring1 = m && m.getObjectByName('ring1'); ring2 = m && m.getObjectByName('ring2'); });
      const sats = [];
      for (let k = 0; k < 8; k++) sats.push(put(mk(new THREE.SphereGeometry(0.34, 24, 16), k % 2 ? steel : chrome), 4, 0, 0, 0));
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(8 * 6), 3));
      const links = put(new THREE.LineSegments(lg, line(TEAL, 0.75)), 4, 0, 0, 0);
      links.position.set(0, 0, 0);
      const pulse = put(mk(new THREE.TorusGeometry(1, 0.02, 8, 120), glow(TEAL, 0.6)), 4, 3.2, 3.4, -5);
      anims.push((t) => {
        hub.o.position.y = pulse.position.y = 3.4 + Math.sin(t * 0.7) * 0.2;
        hub.o.rotation.y = t * 0.3;
        if (ring1) { ring1.rotation.x = t * 0.5; ring1.rotation.z = t * 0.3; }
        if (ring2) { ring2.rotation.y = -t * 0.4; ring2.rotation.z = t * 0.2; }
        hub.o.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
        const hp = hub.o.position, pa = lg.attributes.position.array;
        sats.forEach((s, k) => {
          const ang = t * (0.25 + (k % 3) * 0.05) + k * (Math.PI / 4), R = 4.2 + (k % 3) * 0.9;
          s.position.set(hp.x + Math.cos(ang) * R, hp.y + Math.sin(ang * 1.3 + k) * 1.8, hp.z + Math.sin(ang) * R * 0.7);
          pa.set([hp.x, hp.y, hp.z, s.position.x, s.position.y, s.position.z], k * 6);
        });
        lg.attributes.position.needsUpdate = true;
        const ph = (t * 0.45) % 1;
        pulse.scale.setScalar(1 + ph * 5); pulse.material.opacity = (1 - ph) * 0.6;
        pulse.rotation.x = Math.PI / 2.2;
      });
    }

    // 5 · CONTACTO — portal de luz (modelo de Blender) al final del recorrido
    {
      const pt = hold(5, 0, FLOOR, -6);
      let gateMat = null;
      glb('/models/portal.glb').then((m) => {
        attach(pt, m);
        const gate = m && m.getObjectByName('gate');
        if (gate) { gateMat = gate.material; gateMat.transparent = true; gateMat.opacity = 0.3; gateMat.depthWrite = false; }
      });
      anims.push((t) => { if (gateMat) gateMat.opacity = 0.28 + Math.sin(t * 1.3) * 0.07; });
    }

    // ---------- polvo en el aire a lo largo del recorrido ----------
    const sprite = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    })();
    const DN = mobile ? 500 : 1100, dust = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) { dust[i * 3] = (Math.random() - 0.5) * 50; dust[i * 3 + 1] = Math.random() * 16 + FLOOR; dust[i * 3 + 2] = 20 - Math.random() * 230; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dust, 3));
    const dm = new THREE.PointsMaterial({ size: 0.11, map: sprite, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x5fb8ff });
    const dustPts = new THREE.Points(dg, dm);
    scene.add(dustPts);

    // ---------- luces ----------
    const keyL = new THREE.PointLight(TEAL, 420, 60, 2);
    const fillL = new THREE.PointLight(VIOLET, 240, 60, 2);
    const rimL = new THREE.PointLight(BLUE, 280, 60, 2);
    scene.add(keyL, fillL, rimL, new THREE.AmbientLight(0x1a2740, 0.9));

    // ---------- cámara: una toma por estación + deslizamiento con el scroll ----------
    //        posición respecto a la estación         punto al que mira
    const cp = [[0, 1.5, 9], [0, 1.6, 6.2], [0, 1.6, 9], [0, 3, 11], [0, 2.2, 10], [0, 1.8, 14]];
    const lp = [[0, 1.8, -5], [0, 1.3, -2], [0, 1.4, -2], [0, 4.2, -4], [2.2, 3, -5], [0, 3.2, -6]];
    const slide = (i) => (i === 1 ? (Math.min(3, Math.max(0, exp.pc[1] * 4 - 0.5)) - 1.5) * 4.4 : i === 2 ? (exp.pc[2] * 4 - 2) * 7.2 : 0);
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const camPos = new THREE.Vector3(0, 1.5, 9), camLook = new THREE.Vector3(0, 1.8, -5);
    const tp = new THREE.Vector3(), tl = new THREE.Vector3();

    let raf, t0 = performance.now(), prevCh = 0, lastT = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const nowT = performance.now(), dt = Math.min(0.25, (nowT - lastT) / 1000); lastT = nowT;
      const t = reduced ? 0 : (nowT - t0) / 1000;
      const cf = Math.min(Math.max(exp.cf, 0), 5);
      const a = Math.floor(cf), b = Math.min(a + 1, 5);
      const f = smooth(0.66, 1, cf - a);
      if (a !== prevCh) { exp.burst = 1; prevCh = a; }
      exp.burst *= Math.exp(-dt * 3.5);

      const sa = slide(a), sb = slide(b), sl = sa + (sb - sa) * f;
      tp.set(
        O[a][0] + cp[a][0] + (O[b][0] + cp[b][0] - O[a][0] - cp[a][0]) * f + sl,
        cp[a][1] + (cp[b][1] - cp[a][1]) * f,
        O[a][2] + cp[a][2] + (O[b][2] + cp[b][2] - O[a][2] - cp[a][2]) * f
      );
      tl.set(
        O[a][0] + lp[a][0] + (O[b][0] + lp[b][0] - O[a][0] - lp[a][0]) * f + sl,
        lp[a][1] + (lp[b][1] - lp[a][1]) * f,
        O[a][2] + lp[a][2] + (O[b][2] + lp[b][2] - O[a][2] - lp[a][2]) * f
      );
      if (a === 5) tp.z -= exp.pc[5] * 3; // se acerca al portal
      const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
      camPos.lerp(tp, k); camLook.lerp(tl, k);
      camera.position.set(camPos.x + exp.mx * 0.7, camPos.y - exp.my * 0.35, camPos.z);
      camera.lookAt(camLook);

      keyL.position.set(camera.position.x + 3, camera.position.y + 4, camera.position.z - 6);
      fillL.position.set(camera.position.x - 6, camera.position.y + 2, camera.position.z - 16);
      rimL.position.set(camera.position.x + 8, camera.position.y + 1, camera.position.z - 12);
      keyL.intensity = 420 + exp.burst * 500;

      anims.forEach((fn) => fn(t));
      for (const [s, tw] of twins) { tw.position.copy(s.position); tw.quaternion.copy(s.quaternion); tw.scale.copy(s.scale); }
      dustPts.position.y = Math.sin(t * 0.2) * 0.3;
      renderer.render(scene, camera);
    };
    loop();

    const onMove = (e) => { exp.mx = (e.clientX / innerWidth - 0.5) * 2; exp.my = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      renderer.dispose();
    };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas {
    position: fixed; inset: 0; width: 100vw; height: 100vh;
    z-index: 0; pointer-events: none;
  }
</style>
