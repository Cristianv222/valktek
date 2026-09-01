<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';

  let canvasEl;
  let animId;

  onMount(() => {
    if (!canvasEl) return;

    // 1. Scene & Camera Setup (Fixed position, NO wheel zoom)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(0, 0, 20);
    camera.lookAt(0, 0, 0);

    // 2. WebGL Renderer Setup
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
    } catch (e) {
      console.error("WebGL Renderer error:", e);
      return;
    }

    const updateDimensions = () => {
      if (!canvasEl || !renderer) return;
      const parent = canvasEl.parentElement;
      const w = Math.max(canvasEl.clientWidth || parent?.clientWidth || 500, 300);
      const h = Math.max(canvasEl.clientHeight || parent?.clientHeight || 480, 360);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    // 3. Parent 3D Container Group
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 4. Dynamic Theme Detection (Dark vs Light Mode)
    const textureLoader = new THREE.TextureLoader();
    let darkLogoTex = textureLoader.load('/logo-transparent.png');
    let lightLogoTex = loaderLoadLogo('/logo.png');

    function loaderLoadLogo(url) {
      const tex = textureLoader.load(url);
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const isCurrentDark = () => document.documentElement.classList.contains('dark');

    // Initial Material Palette
    const initialDark = isCurrentDark();

    // 5. OUTER WIREFRAME SPHERE (NO dense dot particles!)
    const sphereRadius = 5.6;

    const outerGeo1 = new THREE.IcosahedronGeometry(sphereRadius, 2);
    const outerMat1 = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x00F5E0 : 0x007A78,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.35 : 0.65
    });
    const outerSphere1 = new THREE.Mesh(outerGeo1, outerMat1);
    mainGroup.add(outerSphere1);

    const outerGeo2 = new THREE.IcosahedronGeometry(sphereRadius * 1.02, 1);
    const outerMat2 = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x3B82F6 : 0x1D4ED8,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.25 : 0.5
    });
    const outerSphere2 = new THREE.Mesh(outerGeo2, outerMat2);
    outerSphere2.rotation.y = Math.PI * 0.2;
    mainGroup.add(outerSphere2);

    // Extract unique vertices for node connection beams
    const positionAttr = outerGeo1.attributes.position;
    const nodeVectors = [];
    const tempSet = new Set();

    for (let i = 0; i < positionAttr.count; i++) {
      const vx = parseFloat(positionAttr.getX(i).toFixed(2));
      const vy = parseFloat(positionAttr.getY(i).toFixed(2));
      const vz = parseFloat(positionAttr.getZ(i).toFixed(2));
      const key = `${vx}_${vy}_${vz}`;

      if (!tempSet.has(key)) {
        tempSet.add(key);
        nodeVectors.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    // 6. CENTERPIECE: 3D VALKTEK LOGO (Theme-Adaptive & Camera-Locked)
    const logoMat = new THREE.MeshBasicMaterial({
      map: initialDark ? darkLogoTex : lightLogoTex,
      transparent: true,
      side: THREE.DoubleSide
    });
    const logoMesh = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 4.0), logoMat);
    scene.add(logoMesh);

    // Glassy Backplate Wireframe Prism inside mainGroup
    const prismMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x00F5E0 : 0x007A78,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.25 : 0.45
    });
    const prismMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(3.6, 2), prismMat);
    prismMesh.position.z = -0.2;
    mainGroup.add(prismMesh);

    // 7. SHOOTING ARC CONNECTION BEAMS (Jumping from node to node)
    const beamsGroup = new THREE.Group();
    mainGroup.add(beamsGroup);
    const beamList = [];

    for (let b = 0; b < 14; b++) {
      const i1 = Math.floor(Math.random() * nodeVectors.length);
      let i2 = Math.floor(Math.random() * nodeVectors.length);
      if (i1 === i2) i2 = (i1 + 1) % nodeVectors.length;

      const p1 = nodeVectors[i1];
      const p2 = nodeVectors[i2];
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5).normalize().multiplyScalar(sphereRadius * 1.25);
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const pts = curve.getPoints(24);

      const bGeo = new THREE.BufferGeometry().setFromPoints(pts);
      bGeo.setDrawRange(0, 0);

      const isCyan = Math.random() > 0.4;
      const bMat = new THREE.LineBasicMaterial({
        color: initialDark ? (isCyan ? 0x00F5E0 : 0x3B82F6) : (isCyan ? 0x007A78 : 0x1D4ED8),
        transparent: true,
        opacity: initialDark ? 0.85 : 0.95
      });

      const line = new THREE.Line(bGeo, bMat);
      beamsGroup.add(line);

      beamList.push({
        pts,
        geo: bGeo,
        mat: bMat,
        isCyan,
        progress: Math.random(),
        speed: 0.012 + Math.random() * 0.016
      });
    }

    // 8. Dynamic Theme Switcher via MutationObserver
    const applyThemeColors = () => {
      const dark = isCurrentDark();
      logoMat.map = dark ? darkLogoTex : lightLogoTex;
      logoMat.needsUpdate = true;

      outerMat1.color.setHex(dark ? 0x00F5E0 : 0x007A78);
      outerMat1.opacity = dark ? 0.35 : 0.65;

      outerMat2.color.setHex(dark ? 0x3B82F6 : 0x1D4ED8);
      outerMat2.opacity = dark ? 0.25 : 0.5;

      prismMat.color.setHex(dark ? 0x00F5E0 : 0x007A78);
      prismMat.opacity = dark ? 0.25 : 0.45;

      beamList.forEach(bm => {
        bm.mat.color.setHex(dark ? (bm.isCyan ? 0x00F5E0 : 0x3B82F6) : (bm.isCyan ? 0x007A78 : 0x1D4ED8));
        bm.mat.opacity = dark ? 0.85 : 0.95;
      });
    };

    const themeObserver = new MutationObserver(applyThemeColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // 9. Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));

    // Interactive mouse rotation ONLY
    let rotX = 0, rotY = 0, targetX = 0, targetY = 0;

    const onPointerMove = (e) => {
      if (!canvasEl) return;
      const rect = canvasEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetY = x * 0.5;
      targetX = y * 0.35;
    };

    window.addEventListener('mousemove', onPointerMove);

    // 10. Clean Animation Loop
    const clock = new THREE.Clock();

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);

      const t = clock.getElapsedTime();

      // Floating animation for Logo & Prism
      const floatY = Math.sin(t * 1.5) * 0.22;
      logoMesh.position.y = floatY;
      logoMesh.position.x = mainGroup.position.x;
      logoMesh.position.z = 0;

      // Camera-Lock Logo: Always faces forward, never mirrors or flips!
      logoMesh.quaternion.copy(camera.quaternion);

      prismMesh.position.y = floatY;
      prismMesh.rotation.z += 0.004;

      // Group Rotation
      mainGroup.rotation.y += 0.003;
      outerSphere2.rotation.y += 0.002;

      // Interpolate pointer rotation
      rotX += (targetX - rotX) * 0.05;
      rotY += (targetY - rotY) * 0.05;
      mainGroup.rotation.x = rotX;
      mainGroup.rotation.z = rotY * 0.15;

      // Beams Progress Animation
      beamList.forEach((bm) => {
        bm.progress += bm.speed;
        if (bm.progress > 1) {
          bm.progress = 0;
        }
        const count = Math.floor(bm.progress * bm.pts.length);
        bm.geo.setDrawRange(0, Math.max(2, count));
      });

      renderer.render(scene, camera);
    };

    renderLoop();

    // 11. Clean Cleanup
    return () => {
      cancelAnimationFrame(animId);
      themeObserver.disconnect();
      window.removeEventListener('resize', updateDimensions);
      window.removeEventListener('mousemove', onPointerMove);

      if (renderer) renderer.dispose();
      outerGeo1.dispose();
      outerMat1.dispose();
      outerGeo2.dispose();
      outerMat2.dispose();
      logoMat.dispose();
      prismMat.dispose();
      beamList.forEach(bm => {
        bm.geo.dispose();
        bm.mat.dispose();
      });
    };
  });
</script>

<div class="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] flex items-center justify-center pointer-events-auto group overflow-hidden">
  <!-- Theme-Adaptive Radial Glow Backdrop -->
  <div 
    class="absolute inset-0 rounded-full blur-3xl pointer-events-none opacity-50 dark:opacity-60 transition-opacity duration-300"
    style="background: radial-gradient(circle, rgba(0, 139, 139, 0.3) 0%, rgba(29, 78, 216, 0.18) 55%, transparent 75%);"
  ></div>

  <!-- Controlled Responsive Canvas fitting right Hero Column -->
  <canvas 
    bind:this={canvasEl} 
    class="w-full h-full max-w-[560px] mx-auto cursor-grab active:cursor-grabbing relative z-10 block"
  ></canvas>
</div>
