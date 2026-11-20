"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeParallaxBackground
 * Full-page 3D WebGL Parallax Scene using Three.js with Real High-Definition Spice & Herb Textures:
 * - Real 3D Green Herbal Leaves with Dew Drops
 * - Real 3D Saffron / Palash Flower Petal
 * - Real 3D Fresh Coriander Leaf (Kothimbir)
 * - Real 3D Whole Star Anise (Chakra Phool)
 * - Real 3D Green Cardamom Pod (Hari Elaichi)
 * - Real 3D Whole Black Mustard / Pepper Seed (Rai / Miri)
 * - Floating golden spice aroma motes & stardust
 */

export default function ThreeParallaxBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const canvas = renderer.domElement;
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "0";
    canvas.style.opacity = "0.88";

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf5faf6, 0.015);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 24);

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(12, 18, 15);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x4ade80, 1.4);
    fillLight.position.set(-10, -10, 10);
    scene.add(fillLight);

    // 4. Texture Loader for Real Uploaded Spices & Leaves
    const loader = new THREE.TextureLoader();
    const texLeaf = loader.load("/images/spice-green-leaf.png");
    const texPetal = loader.load("/images/spice-orange-petal.png");
    const texCorianderLeaf = loader.load("/images/spice-coriander-leaf.png");
    const texStar = loader.load("/images/spice-star-anise.png");
    const texCardamom = loader.load("/images/spice-cardamom.png");
    const texSeed = loader.load("/images/spice-mustard-seed.png");

    [texLeaf, texPetal, texCorianderLeaf, texStar, texCardamom, texSeed].forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
    });

    // 5. Plane Geometries with subtle organic double-sided materials
    const geomPlane = new THREE.PlaneGeometry(1, 1, 1, 1);

    const matLeaf = new THREE.MeshStandardMaterial({
      map: texLeaf,
      transparent: true,
      roughness: 0.35,
      metalness: 0.05,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    const matPetal = new THREE.MeshStandardMaterial({
      map: texPetal,
      transparent: true,
      roughness: 0.3,
      metalness: 0.05,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    const matCorianderLeaf = new THREE.MeshStandardMaterial({
      map: texCorianderLeaf,
      transparent: true,
      roughness: 0.35,
      metalness: 0.05,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    const matStar = new THREE.MeshStandardMaterial({
      map: texStar,
      transparent: true,
      roughness: 0.5,
      metalness: 0.08,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    const matCardamom = new THREE.MeshStandardMaterial({
      map: texCardamom,
      transparent: true,
      roughness: 0.45,
      metalness: 0.05,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    const matSeed = new THREE.MeshStandardMaterial({
      map: texSeed,
      transparent: true,
      roughness: 0.4,
      metalness: 0.1,
      side: THREE.DoubleSide,
      alphaTest: 0.02,
    });

    // 6. Build Spatially Distributed Items collection for 3D parallax depth
    const items = [];

    // Helper to spawn 3D floating spice/leaf objects
    const spawnItems = (mat, count, scaleRange, aspect, speedMult = 1) => {
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geomPlane, mat);
        const x = (Math.random() - 0.5) * 36;
        const y = (Math.random() - 0.5) * 85;
        const z = (Math.random() - 0.5) * 22;

        const baseScale = scaleRange[0] + Math.random() * (scaleRange[1] - scaleRange[0]);
        mesh.scale.set(baseScale * aspect, baseScale, 1);
        mesh.position.set(x, y, z);
        mesh.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );

        scene.add(mesh);
        items.push({
          mesh,
          baseX: x,
          baseY: y,
          baseZ: z,
          rotSpeedX: (Math.random() - 0.5) * 0.012 * speedMult,
          rotSpeedY: (Math.random() - 0.5) * 0.015 * speedMult,
          rotSpeedZ: (Math.random() - 0.5) * 0.01 * speedMult,
          swaySpeed: 0.5 + Math.random() * 0.8,
          swayAmp: 0.35 + Math.random() * 0.4,
          parallaxFactor: 0.6 + ((z + 11) / 22) * 1.4,
        });
      }
    };

    // A. Real Green Leaves with Dew Drops (14 items)
    spawnItems(matLeaf, 14, [2.0, 3.4], 1003 / 653, 1.0);

    // B. Real Orange / Palash Petals (16 items)
    spawnItems(matPetal, 16, [1.8, 3.0], 1006 / 655, 1.1);

    // C. Real Fresh Coriander Leaves (14 items)
    spawnItems(matCorianderLeaf, 14, [1.8, 2.8], 665 / 662, 1.2);

    // D. Real Star Anise (10 items)
    spawnItems(matStar, 10, [2.4, 3.6], 949 / 667, 0.7);

    // E. Real Green Cardamom Pods (14 items)
    spawnItems(matCardamom, 14, [1.6, 2.6], 996 / 665, 0.9);

    // F. Real Mustard / Pepper Seeds (24 items)
    spawnItems(matSeed, 24, [0.8, 1.4], 335 / 622, 1.4);

    // G. Golden Aroma & Stardust Motes (Particle Cloud)
    const particleCount = 180;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 44;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 90;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    particleGeom.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x4ade80,
      size: 0.22,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeom, particleMat);
    scene.add(particleSystem);

    // 7. Scroll & Mouse tracking state
    const state = {
      scrollTarget: 0,
      scrollCurrent: 0,
      maxScroll: 1,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
    };

    const updateMaxScroll = () => {
      if (typeof document !== "undefined") {
        state.maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      }
    };
    updateMaxScroll();

    const onScroll = () => {
      state.scrollTarget = window.scrollY;
    };

    const onMouseMove = (e) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      state.targetMouseX = (e.clientX - halfW) / halfW;
      state.targetMouseY = (e.clientY - halfH) / halfH;
    };

    const onResize = () => {
      updateMaxScroll();
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    // 8. Animation Loop
    let animId = null;
    let lastTime = performance.now();
    const startTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      const time = (now - startTime) / 1000;

      // Smooth lerp for scroll and mouse
      state.scrollCurrent += (state.scrollTarget - state.scrollCurrent) * 0.075;
      state.mouseX += (state.targetMouseX - state.mouseX) * 0.05;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.05;

      const progress = Math.min(1, Math.max(0, state.scrollCurrent / state.maxScroll));

      // Camera parallax navigation through 3D space:
      if (!reduceMotion) {
        camera.position.y = -progress * 50;
        camera.position.x = Math.sin(progress * Math.PI * 1.5) * 3 + state.mouseX * 1.2;
        camera.position.z = 24 + Math.sin(progress * Math.PI) * 4 - state.mouseY * 0.8;
        camera.rotation.y = state.mouseX * 0.04 - Math.sin(progress * Math.PI) * 0.08;
        camera.rotation.x = -state.mouseY * 0.03 + Math.sin(progress * Math.PI * 0.8) * 0.04;
      }

      // Parallax update for each 3D object
      items.forEach((item) => {
        const mesh = item.mesh;

        // Continuous slow organic rotation
        mesh.rotation.x += item.rotSpeedX;
        mesh.rotation.y += item.rotSpeedY;
        mesh.rotation.z += item.rotSpeedZ;

        // Gentle floating wave sway
        const sway = Math.sin(time * item.swaySpeed) * item.swayAmp;
        const drift = Math.cos(time * item.swaySpeed * 0.7) * (item.swayAmp * 0.5);

        // Scroll parallax displacement
        const scrollOffset = state.scrollCurrent * 0.018 * item.parallaxFactor;

        mesh.position.y = item.baseY + scrollOffset + sway;
        mesh.position.x = item.baseX + drift + state.mouseX * (item.parallaxFactor * 0.6);

        // Infinite loop wrap so objects continuously populate the field as you scroll
        const viewY = mesh.position.y - camera.position.y;
        if (viewY > 48) {
          item.baseY -= 96;
        } else if (viewY < -48) {
          item.baseY += 96;
        }
      });

      // Animate ambient particles
      particleSystem.rotation.y = time * 0.02 + progress * 0.5;
      particleSystem.rotation.x = Math.sin(time * 0.03) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);

      geomPlane.dispose();
      particleGeom.dispose();
      matLeaf.dispose();
      matPetal.dispose();
      matCorianderLeaf.dispose();
      matStar.dispose();
      matCardamom.dispose();
      matSeed.dispose();
      particleMat.dispose();
      [texLeaf, texPetal, texCorianderLeaf, texStar, texCardamom, texSeed].forEach((t) => t.dispose());
      renderer.dispose();

      if (container && canvas && container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="three-parallax-viewport"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    />
  );
}
