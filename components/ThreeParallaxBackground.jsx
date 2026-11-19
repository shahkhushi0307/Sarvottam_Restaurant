"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeParallaxBackground
 * Full-page 3D WebGL Parallax Scene using Three.js
 *
 * Renders floating 3D authentic culinary elements:
 * - 3D Marigold petals (saffron & gold)
 * - 3D Star Anise (carved 8-point wooden spice)
 * - 3D Green Cardamom pods (ribbed herbal green)
 * - 3D Coriander & mustard seeds
 * - Floating golden aroma & spice dust
 *
 * All objects and the camera react dynamically to scroll depth and mouse movement,
 * creating a multi-layered cinematic 3D parallax scroll throughout the entire site.
 */

// Helper to create a realistic curved 3D petal geometry
function createPetalGeometry() {
  const geom = new THREE.BufferGeometry();
  const segments = 12;
  const vertices = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const v = i / segments;
    const y = (v - 0.5) * 1.6;
    // Tear-drop width profile
    const width = Math.sin(v * Math.PI) * 0.55;
    // Organic curl along length and width
    const curlZ = Math.sin(v * Math.PI * 0.9) * 0.22;

    // Left vertex
    vertices.push(-width, y, curlZ);
    normals.push(0, 0, 1);
    uvs.push(0, v);

    // Right vertex
    vertices.push(width, y, curlZ);
    normals.push(0, 0, 1);
    uvs.push(1, v);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2;
    const d = (i + 1) * 2 + 1;
    indices.push(a, b, c);
    indices.push(b, d, c);
  }

  geom.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// Helper to create a 3D Cardamom pod (ribbed spindle)
function createCardamomGeometry() {
  const curve = new THREE.SplineCurve([
    new THREE.Vector2(0, -0.6),
    new THREE.Vector2(0.24, -0.2),
    new THREE.Vector2(0.28, 0.1),
    new THREE.Vector2(0.18, 0.45),
    new THREE.Vector2(0.04, 0.65),
    new THREE.Vector2(0, 0.7),
  ]);
  const points = curve.getPoints(24);
  return new THREE.LatheGeometry(points, 16);
}

// Helper to create a 3D Star Anise mesh group
function createStarAniseGroup(material) {
  const group = new THREE.Group();
  const armGeom = new THREE.ConeGeometry(0.2, 0.75, 5);
  armGeom.rotateX(Math.PI / 2);
  armGeom.translate(0, 0, 0.35);

  const centreGeom = new THREE.SphereGeometry(0.25, 8, 8);
  const centre = new THREE.Mesh(centreGeom, material);
  group.add(centre);

  const count = 7;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const arm = new THREE.Mesh(armGeom, material);
    arm.rotation.z = angle + (Math.random() - 0.5) * 0.15;
    arm.rotation.x = (Math.random() - 0.5) * 0.2;
    arm.scale.set(0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.2);
    group.add(arm);
  }
  return group;
}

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
    canvas.style.opacity = "0.75";

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf5faf6, 0.015);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 24);

    // 3. Lighting (Green & Crisp White palette)
    const ambientLight = new THREE.AmbientLight(0x1e5f1f, 1.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(12, 18, 15);
    scene.add(keyLight);

    const whiteLight = new THREE.PointLight(0xffffff, 45, 55, 1.8);
    whiteLight.position.set(-10, 5, 8);
    scene.add(whiteLight);

    const emeraldLight = new THREE.PointLight(0x22c55e, 40, 50, 1.6);
    emeraldLight.position.set(10, -8, 6);
    scene.add(emeraldLight);

    // 4. Materials (Crisp White & Emerald Green)
    const petalMaterialWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    const petalMaterialEmerald = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.35,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const cardamomMaterial = new THREE.MeshStandardMaterial({
      color: 0x4e8538,
      roughness: 0.55,
      metalness: 0.05,
    });

    const starAniseMaterial = new THREE.MeshStandardMaterial({
      color: 0x6e3c1b,
      roughness: 0.65,
      metalness: 0.05,
    });

    const seedMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4ac0d,
      roughness: 0.3,
      metalness: 0.15,
    });

    // 5. Build 3D Items collection for parallax depth
    const items = [];
    const petalGeom = createPetalGeometry();
    const cardamomGeom = createCardamomGeometry();
    const seedGeom = new THREE.SphereGeometry(0.12, 8, 8);

    // A. Floating Pure Veg Petals (28 items spread across the entire height of page)
    for (let i = 0; i < 28; i++) {
      const mat = i % 2 === 0 ? petalMaterialWhite : petalMaterialEmerald;
      const mesh = new THREE.Mesh(petalGeom, mat);

      // Position in 3D column
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 22;

      mesh.position.set(x, y, z);
      const scale = 0.55 + Math.random() * 0.65;
      mesh.scale.set(scale, scale, scale);

      mesh.rotation.set(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2);

      scene.add(mesh);
      items.push({
        mesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeedX: (Math.random() - 0.5) * 0.015,
        rotSpeedY: (Math.random() - 0.5) * 0.018,
        rotSpeedZ: (Math.random() - 0.5) * 0.012,
        swaySpeed: 0.6 + Math.random() * 0.8,
        swayAmp: 0.3 + Math.random() * 0.5,
        parallaxFactor: 0.6 + ((z + 11) / 22) * 1.4, // closer items move faster
      });
    }

    // B. Floating Cardamom Pods (12 items)
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(cardamomGeom, cardamomMaterial);
      const x = (Math.random() - 0.5) * 32;
      const y = (Math.random() - 0.5) * 75;
      const z = (Math.random() - 0.5) * 18;

      mesh.position.set(x, y, z);
      const scale = 0.85 + Math.random() * 0.6;
      mesh.scale.set(scale, scale, scale);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      scene.add(mesh);
      items.push({
        mesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeedX: (Math.random() - 0.5) * 0.009,
        rotSpeedY: (Math.random() - 0.5) * 0.012,
        rotSpeedZ: (Math.random() - 0.5) * 0.008,
        swaySpeed: 0.4 + Math.random() * 0.6,
        swayAmp: 0.25,
        parallaxFactor: 0.7 + ((z + 9) / 18) * 1.2,
      });
    }

    // C. Floating Star Anise Spices (7 items)
    for (let i = 0; i < 7; i++) {
      const group = createStarAniseGroup(starAniseMaterial);
      const x = (Math.random() - 0.5) * 30;
      const y = (Math.random() - 0.5) * 70;
      const z = (Math.random() - 0.5) * 16 - 2;

      group.position.set(x, y, z);
      const scale = 0.9 + Math.random() * 0.5;
      group.scale.set(scale, scale, scale);
      group.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      scene.add(group);
      items.push({
        mesh: group,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeedX: (Math.random() - 0.5) * 0.007,
        rotSpeedY: (Math.random() - 0.5) * 0.008,
        rotSpeedZ: (Math.random() - 0.5) * 0.006,
        swaySpeed: 0.35 + Math.random() * 0.4,
        swayAmp: 0.2,
        parallaxFactor: 0.8 + ((z + 8) / 16) * 1.1,
      });
    }

    // D. Golden Coriander & Mustard Seeds (40 items)
    for (let i = 0; i < 40; i++) {
      const mesh = new THREE.Mesh(seedGeom, seedMaterial);
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 85;
      const z = (Math.random() - 0.5) * 24;

      mesh.position.set(x, y, z);
      const scale = 0.5 + Math.random() * 0.9;
      mesh.scale.set(scale, scale * (0.8 + Math.random() * 0.4), scale);

      scene.add(mesh);
      items.push({
        mesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        rotSpeedZ: (Math.random() - 0.5) * 0.02,
        swaySpeed: 0.8 + Math.random() * 1.2,
        swayAmp: 0.15,
        parallaxFactor: 0.5 + ((z + 12) / 24) * 1.5,
      });
    }

    // E. Golden Stardust / Aroma Motes (Particle Cloud)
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
      color: 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeom, particleMat);
    scene.add(particleSystem);

    // 6. Scroll & Mouse tracking state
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
      const docH = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        window.innerHeight * 2
      );
      state.maxScroll = Math.max(1, docH - window.innerHeight);
    };
    updateMaxScroll();

    const onScroll = () => {
      state.scrollTarget = window.scrollY;
    };

    const onMouseMove = (e) => {
      state.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      state.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.fov = w < 768 ? 55 : 45;
      camera.updateProjectionMatrix();
      updateMaxScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // 7. Animation Loop with Parallax Physics
    let animId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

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
      // Glides downward and subtly sways with scroll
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

        // Scroll parallax displacement:
        // Objects at different depth move at different speeds, creating true 3D parallax!
        const scrollOffset = (state.scrollCurrent * 0.018) * item.parallaxFactor;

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

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);

      // Clean up geometries and materials
      petalGeom.dispose();
      cardamomGeom.dispose();
      seedGeom.dispose();
      particleGeom.dispose();
      petalMaterialWhite.dispose();
      petalMaterialEmerald.dispose();
      cardamomMaterial.dispose();
      starAniseMaterial.dispose();
      seedMaterial.dispose();
      particleMat.dispose();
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
