import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

/**
 * Orthographic 3D isometric wireframe grid + subtle starfield behind the Hero,
 * matching the reference site's ambient 3D background.
 */
export default function HeroCanvas() {
  const containerRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDark = theme !== 'light';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(isDark ? 0x05050a : 0xf2f4f8, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const frustum = 9.5;
    const aspect = width / Math.max(height, 1);
    const camera = new THREE.OrthographicCamera(
      -frustum * aspect,
      frustum * aspect,
      frustum,
      -frustum,
      0.1,
      200
    );
    camera.position.set(-14, 18, 22);
    camera.lookAt(0, 0, 0);

    const cols = 16;
    const rows = 10;
    const spacing = 1.65;
    const cubes = [];
    const boxGeo = new THREE.BoxGeometry(1.18, 0.72, 1.18);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);

    const group = new THREE.Group();
    scene.add(group);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const t = (r + c) / (rows + cols - 2);
        const color = new THREE.Color().setHSL(
          isDark ? 0.62 + t * 0.14 : 0.56 + t * 0.08,
          isDark ? 0.78 : 0.55,
          isDark ? 0.58 : 0.52
        );
        const mat = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: isDark ? 0.34 : 0.22,
        });
        const wire = new THREE.LineSegments(edgesGeo, mat);
        const x = (c - cols / 2 + 0.5) * spacing;
        const z = (r - rows / 2 + 0.5) * spacing;
        wire.position.set(x, 0, z);
        group.add(wire);
        cubes.push({ mesh: wire, x, z, phase: c * 0.42 + r * 0.55 });
      }
    }

    // Subtle drifting starfield particles
    const starCount = 140;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 32;
      starPositions[i * 3 + 1] = Math.random() * 12 - 2;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: isDark ? 0x93c5fd : 0x3b82f6,
      size: 0.09,
      transparent: true,
      opacity: isDark ? 0.55 : 0.35,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const a = w / Math.max(h, 1);
      camera.left = -frustum * a;
      camera.right = frustum * a;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = reducedMotion ? 0 : clock.getElapsedTime();
      for (let i = 0; i < cubes.length; i++) {
        const item = cubes[i];
        const wave = Math.sin(elapsed * 1.15 + item.phase) * 0.28;
        const dist = Math.hypot(item.x - pointer.x * 8, item.z - pointer.y * 6);
        const ripple = Math.max(0, 1 - dist / 4.5) * 0.55;
        item.mesh.position.y = wave + ripple;
      }
      if (!reducedMotion) {
        stars.rotation.y = elapsed * 0.025;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      boxGeo.dispose();
      edgesGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      cubes.forEach((c) => c.mesh.material.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div className="hero-canvas-wrap" ref={containerRef} aria-hidden="true" />;
}
