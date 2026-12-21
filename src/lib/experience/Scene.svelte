<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';
  import { exp } from './state.svelte.js';

  let canvas;

  onMount(() => {
    const mobile = window.innerWidth < 768;
    const N = mobile ? 3500 : 8000;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true });
    } catch (e) { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03060d, 0.035);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 0, 14);

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      exp.vh = h;
    };
    resize();
    addEventListener('resize', resize);

    // ---- formas objetivo (una por capítulo) ----
    const shapes = [];
    const make = (fn) => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) fn(i, a); shapes.push(a); };
    const rnd = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

    // 0 inicio: esfera (fibonacci)
    make((i, a) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
      const R = 4.2 + rnd(i, 1) * 0.35;
      a.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3);
    });
    // 1 servicios: retícula 3D
    const side = Math.ceil(Math.cbrt(N));
    make((i, a) => {
      const x = i % side, y = Math.floor(i / side) % side, z = Math.floor(i / (side * side));
      const s = 0.6;
      a.set([(x - side / 2) * s, (y - side / 2) * s, (z - side / 2) * s], i * 3);
    });
    // 2 sistemas: lámina ondulada (túnel horizontal)
    make((i, a) => {
      const u = rnd(i, 2), v = rnd(i, 3);
      const x = (u - 0.5) * 30, z = (v - 0.5) * 12;
      a.set([x, Math.sin(x * 0.5 + z * 0.4) * 2.2 - 1.5, z - 2], i * 3);
    });
    // 3 nube: anillos orbitales
    make((i, a) => {
      const ring = i % 3, t = rnd(i, 4) * Math.PI * 2;
      const R = 3 + ring * 1.7 + rnd(i, 5) * 0.25;
      const tilt = ring * 0.6;
      const x = Math.cos(t) * R, y = Math.sin(t) * R;
      a.set([x, y * Math.cos(tilt), y * Math.sin(tilt)], i * 3);
    });
    // 4 soporte: disco en espiral (galaxia de nodos conectados)
    make((i, a) => {
      const arm = i % 4, d = Math.pow(rnd(i, 9), 0.7) * 7.5 + 0.4;
      const ang = d * 0.9 + arm * (Math.PI / 2) + (rnd(i, 10) - 0.5) * 0.35;
      a.set([Math.cos(ang) * d, (rnd(i, 11) - 0.5) * 0.7, Math.sin(ang) * d * 0.55 - 1], i * 3);
    });
    // 5 contacto: esfera dispersa y amplia
    make((i, a) => {
      const u = rnd(i, 6) * Math.PI * 2, v = Math.acos(2 * rnd(i, 7) - 1), R = 5 + rnd(i, 8) * 4;
      a.set([R * Math.sin(v) * Math.cos(u), R * Math.sin(v) * Math.sin(u), R * Math.cos(v)], i * 3);
    });

    // ---- partículas ----
    const pos = new Float32Array(shapes[0]);
    // arrancan desordenadas para que el "ensamblado" de la intro se vea
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 40;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    const sprite = new THREE.CanvasTexture(c);

    const mat = new THREE.PointsMaterial({
      size: mobile ? 0.13 : 0.1, map: sprite, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, color: new THREE.Color('#00E5D5'), opacity: 1, sizeAttenuation: true
    });
    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    // polvo lejano
    const dust = new Float32Array(900 * 3);
    for (let i = 0; i < dust.length; i++) dust[i] = (Math.random() - 0.5) * 90;
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dust, 3));
    const dm = new THREE.PointsMaterial({ size: 0.12, map: sprite, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x3B82F6 });
    const dustPts = new THREE.Points(dg, dm);
    scene.add(dustPts);

    const colors = ['#00E5D5', '#4C9AFF', '#00E5D5', '#7C5CFF', '#4C9AFF', '#00F5B0'].map((h) => new THREE.Color(h));
    const camZ = [14, 15, 12, 15, 14, 17];
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

    let raf, t0 = performance.now(), prevCh = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = (performance.now() - t0) / 1000;
      const cf = Math.min(Math.max(exp.cf, 0), shapes.length - 1);
      const a = Math.floor(cf), b = Math.min(a + 1, shapes.length - 1);
      const f = smooth(0.62, 1, cf - a);
      const A = shapes[a], B = shapes[b];
      const k = reduced ? 1 : 0.045;

      if (a !== prevCh) { exp.burst = 1; prevCh = a; }
      exp.burst *= 0.94;

      const arr = geo.attributes.position.array;
      const wob = 0.03;
      for (let i = 0; i < N * 3; i += 3) {
        const tx = A[i] + (B[i] - A[i]) * f;
        const ty = A[i + 1] + (B[i + 1] - A[i + 1]) * f;
        const tz = A[i + 2] + (B[i + 2] - A[i + 2]) * f;
        arr[i] += (tx - arr[i]) * k + Math.sin(t + i) * wob * 0.1;
        arr[i + 1] += (ty - arr[i + 1]) * k + Math.cos(t * 0.8 + i) * wob * 0.1;
        arr[i + 2] += (tz - arr[i + 2]) * k;
      }
      geo.attributes.position.needsUpdate = true;

      mat.color.copy(colors[a]).lerp(colors[b], f);
      group.rotation.y = exp.sy * 0.0007 + t * 0.05 + exp.mx * 0.25;
      group.rotation.x = Math.sin(exp.sy * 0.0004) * 0.4 + exp.my * 0.15;
      const s = 1 + exp.burst * 0.18;
      group.scale.setScalar(s);
      camera.position.z += ((camZ[a] + (camZ[b] - camZ[a]) * f) - camera.position.z) * 0.05;
      camera.position.x += (exp.mx * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-exp.my * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      dustPts.rotation.y = t * 0.01 + exp.sy * 0.0002;

      renderer.render(scene, camera);
    };
    loop();

    const onMove = (e) => { exp.mx = (e.clientX / innerWidth - 0.5) * 2; exp.my = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      renderer.dispose(); geo.dispose(); dg.dispose(); mat.dispose(); dm.dispose();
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
