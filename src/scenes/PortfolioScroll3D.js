/**
 * PortfolioScroll3D.js
 * Calm, distraction-free 3D scroll-reactive WebGL atmosphere & exhibition frames
 * crafted exclusively using Kamalendu Chanda's OWN portfolio artworks.
 * Zero third-party props, zero blocking HUD overlays.
 */

import * as THREE from 'three';

const KAMALENDU_3D_FRAMES = [
  { url: 'public/assets/images/illustrations/unimate-lemon-sachet.webp', pos: [6.0, 0.3, -4.5], rotY: -0.4 },
  { url: 'public/assets/images/illustrations/chatgpt-motion-thumb.webp', pos: [-6.4, 0.45, -11.5], rotY: 0.42 },
  { url: 'public/assets/images/illustrations/ai-course-ad-poster.webp', pos: [6.2, 0.2, -16.5], rotY: -0.36 },
  { url: 'public/assets/images/illustrations/kc-fashion-mockup.webp', pos: [-6.2, 0.3, -22.5], rotY: 0.38 },
  { url: 'public/assets/images/illustrations/spiderman-mockup.webp', pos: [6.1, 0.25, -29.0], rotY: -0.36 }
];

export function initPortfolioScroll3D() {
  const canvas = document.getElementById('worldCanvas');
  if (!canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  let renderer, scene, camera;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    return;
  }

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050a07, 0.085);

  camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
  camera.position.set(0, 0.4, 5.5);

  // Subtle ambient obsidian light & lime rim glow
  scene.add(new THREE.AmbientLight(0xd9f5e3, 0.55));
  const rimLight = new THREE.PointLight(0xc7ff48, 4.5, 25, 1.5);
  rimLight.position.set(2.5, 2.5, 3.0);
  scene.add(rimLight);

  // Delicate architectural grid plane subtly grounded below (low opacity so never distracts)
  const grid = new THREE.GridHelper(90, 48, 0xc7ff48, 0x0f1f16);
  grid.position.set(0, -2.6, -18);
  grid.material.opacity = 0.12;
  grid.material.transparent = true;
  scene.add(grid);

  // Calm floating emerald/lime dust motes drifting across scroll depth
  const count = isMobile ? 90 : 180;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const cLime = new THREE.Color(0xc7ff48);
  const cMint = new THREE.Color(0x9de7b2);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = 4 - Math.random() * 44;
    const c = Math.random() > 0.4 ? cLime : cMint;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.48 })
  );
  scene.add(particles);

  // Subtle 3D Spatial Panels textured exclusively with Kamalendu's own works
  const texLoader = new THREE.TextureLoader();
  const artworkMeshes = [];

  KAMALENDU_3D_FRAMES.forEach((spec, idx) => {
    const group = new THREE.Group();
    group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    group.rotation.y = spec.rotY;

    const tex = texLoader.load(spec.url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;

    // Subtle dark smoked-glass artwork plane so it adds depth without stealing focus
    const panelGeo = new THREE.PlaneGeometry(3.2, 2.0);
    const panelMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.24
    });
    const plane = new THREE.Mesh(panelGeo, panelMat);
    group.add(plane);

    // Thin hairline electric-lime frame border
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.24, 2.04, 0.04));
    const frame = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0xc7ff48, transparent: true, opacity: 0.22 })
    );
    group.add(frame);

    scene.add(group);
    artworkMeshes.push({ group, baseY: spec.pos[1], baseRotY: spec.rotY, idx });
  });

  // 2.5D Atmospheric Layer Parallax + Portrait Frame Tilt
  const hero = document.querySelector('.hero');
  const depthLayers = document.querySelectorAll('.depth-layer');
  const portraitFrame = document.getElementById('heroPortraitFrame');

  let targetScrollRatio = 0;
  let smoothScroll = 0;
  let ptrX = 0;
  let ptrY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;

  function onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  window.addEventListener('pointermove', (e) => {
    ptrX = (e.clientX / window.innerWidth) - 0.5;
    ptrY = (e.clientY / window.innerHeight) - 0.5;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    onScroll();
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden) return;

    const t = clock.getElapsedTime();
    smoothScroll += (targetScrollRatio - smoothScroll) * 0.08;
    smoothPtrX += (ptrX - smoothPtrX) * 0.06;
    smoothPtrY += (ptrY - smoothPtrY) * 0.06;

    // Gentle scroll camera glide down the Z-depth exhibition corridor
    camera.position.z = 5.5 - smoothScroll * 34.0;
    camera.position.x = (reducedMotion ? 0 : smoothPtrX * 0.6) + Math.sin(smoothScroll * Math.PI * 2) * 0.8;
    camera.position.y = 0.4 + (reducedMotion ? 0 : -smoothPtrY * 0.35);
    camera.lookAt(camera.position.x * 0.3, 0.15, camera.position.z - 8.0);

    rimLight.position.set(camera.position.x + 2, 2.5, camera.position.z - 2);

    // Subtle 2.5D hero background parallax & portrait tilt
    if (!reducedMotion) {
      depthLayers.forEach(layer => {
        const d = Number(layer.dataset.depth) || 0.2;
        layer.style.setProperty('--move-x', `${(-smoothPtrX * 36 * d).toFixed(1)}px`);
        layer.style.setProperty('--move-y', `${(-smoothPtrY * 24 * d).toFixed(1)}px`);
      });
      if (portraitFrame) {
        portraitFrame.style.transform = `perspective(1000px) rotateY(${(-smoothPtrX * 8).toFixed(2)}deg) rotateX(${(smoothPtrY * 6).toFixed(2)}deg)`;
      }
      artworkMeshes.forEach(({ group, baseY, baseRotY, idx }) => {
        group.position.y = baseY + Math.sin(t * 0.7 + idx) * 0.12;
        group.rotation.y = baseRotY + smoothPtrX * 0.12;
      });
      particles.rotation.y = t * 0.012 + smoothScroll * 0.18;
    }

    renderer.render(scene, camera);
  }
  animate();
}
