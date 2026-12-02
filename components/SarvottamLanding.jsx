"use client";
/**
 * SarvottamLanding.jsx — Interactive 3D Thali & Motion Pack for The Sarvottam Restaurant.
 */
import { useEffect, useLayoutEffect, useRef, useState, Children } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ===================== STYLES ===================== */
const MOTION_CSS = `
/* Sarvottam motion pack. */
:root {
  --sr-bg: #ffffff;
  --sr-green: #1e5f1f;
  --sr-gold: #d4a843;
  --sr-cream: #fefce8;
  --sr-ease: cubic-bezier(0.7, 0, 0.2, 1);
  --sr-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* ---------- 1. Preloader ---------- */
.sr-pre { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; }
.sr-pre__half {
  position: absolute; left: 0; right: 0; height: 50.2%; background: var(--sr-bg);
  transition: transform 0.95s var(--sr-ease);
}
.sr-pre__half--top { top: 0; }
.sr-pre__half--bottom { bottom: 0; }
.sr-pre.is-leaving .sr-pre__half--top { transform: translateY(-101%); }
.sr-pre.is-leaving .sr-pre__half--bottom { transform: translateY(101%); }
.sr-pre__center {
  position: relative; text-align: center; color: var(--sr-cream); display: grid; gap: 1.1rem; justify-items: center;
  transition: opacity 0.35s ease, transform 0.6s var(--sr-ease);
}
.sr-pre.is-leaving .sr-pre__center { opacity: 0; transform: scale(0.94); }
.sr-pre__logo-wrap {
  width: 82px; height: 82px; border-radius: 16px; overflow: hidden;
  background: var(--sr-green);
  box-shadow: 0 8px 30px rgba(30, 95, 31, 0.7), 0 0 0 2px rgba(255, 255, 255, 0.25);
  display: flex; align-items: center; justify-content: center;
  animation: srPulse 1.6s ease-in-out infinite;
}
.sr-pre__logo-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.sr-pre__line { margin: 0; display: grid; gap: 0.25rem; animation: srLine 0.42s var(--sr-ease-out) both; }
.sr-pre__line span { font-size: clamp(1.3rem, 3vw, 1.9rem); }
.sr-pre__line small { font-size: 0.85rem; opacity: 0.65; letter-spacing: 0.02em; }
.sr-pre__bar { width: min(260px, 60vw); height: 2px; background: rgba(30, 95, 31, 0.14); overflow: hidden; border-radius: 2px; }
.sr-pre__bar i {
  display: block; height: 100%; background: linear-gradient(90deg, #5b2c6f, #f59e0b);
  transform-origin: left; transition: transform 0.42s linear;
}
@keyframes srLine { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes srPulse { 50% { box-shadow: 0 0 0 14px rgba(245, 158, 11, 0.14); } }

/* ---------- 2. SplitReveal ---------- */
.sr-split__mask { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.sr-split__word { display: inline-block; transform: translateY(110%) rotate(3deg); transform-origin: left bottom; }
.sr-split.is-in .sr-split__word { animation: srRise 0.95s var(--sr-ease-out) both; animation-delay: var(--d); }
@keyframes srRise { to { transform: none; } }

/* ---------- 3. Reveal ---------- */
.sr-reveal--up .sr-reveal__inner { opacity: 0; transform: translateY(26px); transition: opacity 0.9s var(--sr-ease-out) var(--d), transform 0.9s var(--sr-ease-out) var(--d); }
.sr-reveal--up.is-in .sr-reveal__inner { opacity: 1; transform: none; }
.sr-reveal--clip { overflow: hidden; }
.sr-reveal--clip .sr-reveal__inner { clip-path: inset(100% 0 0 0); transition: clip-path 1.15s var(--sr-ease) var(--d); }
.sr-reveal--clip.is-in .sr-reveal__inner { clip-path: inset(0 0 0 0); }
.sr-reveal--clip img, .sr-reveal--clip video { display: block; width: 100%; transform: scale(1.25); transition: transform 1.8s var(--sr-ease-out) var(--d); }
.sr-reveal--clip.is-in img, .sr-reveal--clip.is-in video { transform: scale(1); }

/* ---------- 4. CountUp ---------- */
.sr-count { font-variant-numeric: tabular-nums; }

/* ---------- 5. Marquee ---------- */
.sr-marquee { overflow: hidden; white-space: nowrap; }
.sr-marquee__track { display: inline-flex; will-change: transform; }
.sr-marquee__item { display: inline-flex; align-items: center; gap: 1.6rem; padding-right: 1.6rem; }
.sr-marquee__item b { color: var(--sr-gold); font-weight: 400; }

/* ---------- 6. Petals ---------- */
.sr-petals { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }

/* ---------- 7. OpensIn ---------- */
.sr-opens { animation: srLine 0.5s var(--sr-ease-out) both; font-variant-numeric: tabular-nums; }

/* ---------- 8. DaypartSwitcher ---------- */
.sr-day { position: relative; overflow: hidden; min-height: 560px; border-radius: 28px; color: #fefce8; isolation: isolate; }
.sr-day__sky { position: absolute; inset: 0; transition: opacity 1.2s ease; z-index: -2; }
.sr-day__orb {
  position: absolute; width: 90px; height: 90px; border-radius: 50%; translate: -50% -50%; z-index: -1;
  transition: left 1.2s var(--sr-ease), top 1.2s var(--sr-ease), background 1.2s ease, box-shadow 1.2s ease;
}
.sr-day__body { position: relative; display: grid; gap: 2rem; padding: clamp(1.5rem, 4vw, 3.5rem); align-content: end; min-height: 560px; }
.sr-day__copy { max-width: 34rem; animation: srLine 0.7s var(--sr-ease-out) both; }
.sr-day__time { color: #fef08a; font-size: 0.95rem; letter-spacing: 0.04em; }
.sr-day__copy h3 { margin: 0.2rem 0; font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 600; line-height: 1.05; }
.sr-day__gu { margin: 0 0 0.6rem; opacity: 0.8; font-size: 1.15rem; }
.sr-day__copy p { margin: 0.2rem 0 1rem; opacity: 0.9; line-height: 1.6; }
.sr-day__copy ul { display: flex; flex-wrap: wrap; gap: 0.5rem; padding: 0; margin: 0; list-style: none; }
.sr-day__copy li { padding: 0.4rem 0.9rem; border: 1px solid #ffffff33; border-radius: 99px; font-size: 0.9rem; animation: srLine 0.6s var(--sr-ease-out) both; animation-delay: var(--d); }
.sr-day__ctrl input[type="range"] { width: 100%; accent-color: #f59e0b; }
.sr-day__ticks { display: flex; justify-content: space-between; margin-top: 0.4rem; }
.sr-day__ticks button { background: none; border: 0; color: inherit; opacity: 0.6; font: inherit; font-size: 0.85rem; cursor: pointer; padding: 0.3rem 0.2rem; }
.sr-day__ticks button[aria-pressed="true"] { opacity: 1; color: #fef08a; }

/* ---------- 9. ThaliBuilder ---------- */
.sr-build { position: relative; height: 380vh; }
.sr-build__pin {
  position: sticky; top: 0; height: 100vh; display: grid; grid-template-columns: 1fr 1fr; align-items: center;
  gap: clamp(1rem, 4vw, 4rem); padding: 0 clamp(1.25rem, 6vw, 6rem); color: var(--sr-cream);
}
.sr-build__list h3 { font-size: clamp(1.6rem, 3.4vw, 2.6rem); margin: 0 0 1.5rem; font-weight: 600; }
.sr-build__list ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.35rem; }
.sr-build__list li { opacity: 0.35; transition: opacity 0.5s ease, transform 0.5s var(--sr-ease-out); font-size: 1.25rem; }
.sr-build__list li em { font-style: normal; opacity: 0.7; font-size: 0.95rem; margin-left: 0.4rem; }
.sr-build__list li p { margin: 0; max-height: 0; overflow: hidden; font-size: 0.95rem; opacity: 0; transition: max-height 0.5s ease, opacity 0.5s ease; }
.sr-build__list li.is-done { opacity: 0.6; }
.sr-build__list li.is-active { opacity: 1; transform: translateX(8px); color: var(--sr-gold); }
.sr-build__list li.is-active p { max-height: 4rem; opacity: 0.9; color: var(--sr-cream); margin-top: 0.2rem; }
.sr-build__bar { height: 2px; background: rgba(30, 95, 31, 0.14); margin-top: 1.6rem; max-width: 280px; }
.sr-build__bar i { display: block; height: 100%; background: var(--sr-gold); transform-origin: left; }
.sr-build__plate { width: min(100%, 560px); justify-self: center; filter: drop-shadow(0 30px 50px #000a); }
.sr-build__dish {
  transform-box: fill-box; transform-origin: center;
  opacity: var(--k);
  transform: translateY(calc((1 - var(--k)) * -90px)) scale(calc(0.5 + 0.5 * var(--k)));
}
@media (max-width: 800px) {
  .sr-build__pin { grid-template-columns: 1fr; align-content: center; }
  .sr-build__plate { order: -1; width: min(70vw, 340px); }
}

/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .sr-split__word, .sr-reveal__inner, .sr-reveal--clip img { transform: none !important; clip-path: none !important; opacity: 1 !important; animation: none !important; transition: none !important; }
  .sr-build__dish { transition: none; }
}

/* ---------- landing layout ---------- */
.sr-page { background: var(--sr-bg); color: var(--sr-cream); min-height: 100vh; }
.sr-hero { position: relative; display: grid; grid-template-columns: 1.05fr 0.95fr; align-items: center; gap: 2rem; min-height: 100vh; padding: 6rem clamp(1.25rem, 8vw, 9rem) 3rem; overflow: hidden; }
.sr-hero__copy { position: relative; z-index: 1; }
.sr-hero__copy h1 { font-size: clamp(2.2rem, 5vw, 4rem); line-height: 1.08; margin: 0 0 1rem; font-weight: 600; }
.sr-hero__copy p { max-width: 34rem; opacity: 0.82; line-height: 1.7; }
.sr-hero__stage { position: relative; z-index: 1; width: min(100%, 680px); justify-self: center; aspect-ratio: 1; }
.sr-hero__ctas { display: flex; gap: 0.8rem; flex-wrap: wrap; margin-top: 1.6rem; }
.sr-btn { display: inline-flex; align-items: center; padding: 0.95rem 1.5rem; border-radius: 99px; font-weight: 600; text-decoration: none; border: 1px solid rgba(30, 95, 31, 0.25); color: var(--sr-cream); }
.sr-btn--gold { background: linear-gradient(135deg, #ffd98a, #f29a2e); color: #1a1004; border: 0; }
.sr-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; padding: 2.5rem clamp(1.25rem, 8vw, 9rem); border-top: 1px solid rgba(30, 95, 31, 0.12); }
.sr-stats strong { display: block; font-size: 2rem; color: var(--sr-gold); }
.sr-stats span { opacity: 0.75; font-size: 0.9rem; }
.sr-tick { padding: 1.2rem 0; border-block: 1px solid rgba(30, 95, 31, 0.12); font-size: 1.3rem; }
.sr-sec { padding: 5rem clamp(1.25rem, 8vw, 9rem); }
@media (max-width: 860px) { .sr-hero { grid-template-columns: 1fr; padding-top: 5rem; } .sr-hero__stage { order: -1; width: min(86vw, 420px); } }
`;

export function MotionStyles() {
  return <style dangerouslySetInnerHTML={{ __html: MOTION_CSS }} />;
}

/* ===================== 3D THALI ===================== */
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const prog = (t, start, dur) => clamp01((t - start) / dur);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function lathe(points, segments = 96, smooth = 4) {
  const curve = new THREE.SplineCurve(points.map(([r, y]) => new THREE.Vector2(r, y)));
  const pts = curve.getPoints(points.length * smooth);
  return new THREE.LatheGeometry(pts, segments);
}

function steamTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,244,225,0.9)");
  grad.addColorStop(1, "rgba(255,244,225,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(246,190,90,0.55)");
  grad.addColorStop(0.5, "rgba(246,190,90,0.14)");
  grad.addColorStop(1, "rgba(246,190,90,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export function Thali3D({ className = "", style }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 9.2, 8.4);
    camera.lookAt(0, 0.2, 0);

    const key = new THREE.DirectionalLight(0xfff0d8, 2.2);
    key.position.set(-4, 8, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xf6be5a, 60, 18, 1.6);
    rim.position.set(-6, 3, 0);
    scene.add(rim);

    const steel = new THREE.MeshPhysicalMaterial({
      color: 0xdfe3e6, metalness: 1, roughness: 0.26, clearcoat: 0.25, side: THREE.DoubleSide,
    });
    const brushed = new THREE.MeshPhysicalMaterial({
      color: 0xc9cfd3, metalness: 1, roughness: 0.38, side: THREE.DoubleSide,
    });
    const glossy = (color) =>
      new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 });
    const matte = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.7 });

    const root = new THREE.Group();
    scene.add(root);
    const plateGroup = new THREE.Group();
    root.add(plateGroup);

    const plate = new THREE.Mesh(
      lathe([
        [0, 0.02], [2.5, 0.02], [2.7, 0.06], [2.9, 0.2], [3.0, 0.34],
        [3.05, 0.39], [3.0, 0.42], [2.95, 0.38], [2.85, 0.24], [2.6, 0.1], [2.3, 0.0], [0, 0.0],
      ], 128),
      steel
    );
    plateGroup.add(plate);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.025, 12, 128), brushed);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.07;
    plateGroup.add(ring);

    const katoriGeo = lathe([
      [0, 0.0], [0.34, 0.0], [0.5, 0.09], [0.57, 0.3], [0.6, 0.42],
      [0.57, 0.43], [0.53, 0.32], [0.46, 0.14], [0.0, 0.1],
    ], 48);

    const spec = [
      { color: 0xe8b323, kind: "gravy", garnish: 0x3f7a2e },
      { color: 0xd9591b, kind: "gravy", garnish: 0xf0c060 },
      { color: 0xe2762a, kind: "paneer" },
      { color: 0x4f8a3a, kind: "dry" },
      { color: 0xf3e9cf, kind: "gravy", garnish: 0xd9591b },
      { color: 0x6b2e14, kind: "sweet" },
    ];

    const katoris = [];
    const RING_R = 1.85;

    spec.forEach((s, i) => {
      const a = (i / spec.length) * Math.PI * 2 + Math.PI / 6;
      const g = new THREE.Group();
      g.position.set(Math.cos(a) * RING_R, 0.05, Math.sin(a) * RING_R);
      g.add(new THREE.Mesh(katoriGeo, steel));

      const food = new THREE.Group();
      const baseY = 0.24;

      if (s.kind === "gravy" || s.kind === "paneer") {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.49, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2),
          glossy(s.color)
        );
        dome.scale.y = 0.3;
        dome.position.y = baseY + 0.02;
        food.add(dome);
        if (s.kind === "paneer") {
          for (let k = 0; k < 5; k++) {
            const cube = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.12, 0.17), matte(0xf6e6bf));
            const ka = (k / 5) * Math.PI * 2;
            cube.position.set(Math.cos(ka) * 0.22, baseY + 0.13, Math.sin(ka) * 0.22);
            cube.rotation.set(Math.random(), Math.random(), Math.random());
            food.add(cube);
          }
        } else if (s.garnish) {
          for (let k = 0; k < 7; k++) {
            const bit = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), matte(s.garnish));
            const ka = Math.random() * Math.PI * 2, kr = Math.random() * 0.3;
            bit.position.set(Math.cos(ka) * kr, baseY + 0.15, Math.sin(ka) * kr);
            food.add(bit);
          }
        }
      } else if (s.kind === "dry") {
        for (let k = 0; k < 26; k++) {
          const bit = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.08 + Math.random() * 0.05, 1),
            matte(k % 5 === 0 ? 0x2f6a2a : s.color)
          );
          const ka = Math.random() * Math.PI * 2, kr = Math.sqrt(Math.random()) * 0.36;
          bit.position.set(Math.cos(ka) * kr, baseY + 0.08 + (0.3 - kr) * 0.5 * Math.random() + 0.04, Math.sin(ka) * kr);
          food.add(bit);
        }
      } else if (s.kind === "sweet") {
        [[-0.16, 0.0], [0.16, 0.05], [0.0, -0.17]].forEach(([x, z]) => {
          const jam = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), glossy(s.color));
          jam.position.set(x, baseY + 0.1, z);
          food.add(jam);
        });
        const syrup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.46, 0.4, 0.06, 36),
          glossy(0xd89a2b)
        );
        syrup.position.y = baseY - 0.02;
        food.add(syrup);
      }
      g.add(food);
      g.userData = { angle: a, food, base: g.position.clone() };
      g.scale.setScalar(0.0001);
      plateGroup.add(g);
      katoris.push(g);
    });

    const centre = new THREE.Group();
    const rice = new THREE.Mesh(
      new THREE.SphereGeometry(0.78, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
      matte(0xfaf5e6)
    );
    rice.scale.y = 0.62;
    rice.position.y = 0.04;
    centre.add(rice);
    for (let k = 0; k < 24; k++) {
      const grain = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.07, 3, 6), matte(0xfffdf5));
      const ph = Math.random() * Math.PI * 2, th = Math.random() * 1.2;
      grain.position.set(Math.cos(ph) * Math.sin(th) * 0.74, 0.04 + Math.cos(th) * 0.46, Math.sin(ph) * Math.sin(th) * 0.74);
      grain.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      centre.add(grain);
    }
    centre.scale.setScalar(0.0001);
    plateGroup.add(centre);

    const sides = [
      { color: 0xf2d13a, shape: "disc" },
      { color: 0x58a03a, shape: "dot" },
      { color: 0xc23a1a, shape: "dot" },
    ].map((s, i) => {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6 + Math.PI / 3;
      const m = s.shape === "disc"
        ? new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 28), glossy(s.color))
        : new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), glossy(s.color));
      m.position.set(Math.cos(a) * 2.15, 0.07, Math.sin(a) * 2.15);
      m.scale.setScalar(0.0001);
      plateGroup.add(m);
      return m;
    });

    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, opacity: 0 })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = -0.6;
    root.add(glow);

    const sTex = steamTexture();
    const steam = [];
    for (let i = 0; i < 18; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: sTex, transparent: true, depthWrite: false, opacity: 0 })
      );
      sp.userData = { src: i % katoris.length, phase: Math.random(), drift: Math.random() * 6.28 };
      plateGroup.add(sp);
      steam.push(sp);
    }

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 1 ? 32 + (1 - w / h) * 14 : 32;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let pulseT = -10;
    const onTap = () => { pulseT = (performance.now() - (start ?? performance.now())) / 1000 + tOffset; };
    renderer.domElement.style.cursor = "pointer";
    renderer.domElement.addEventListener("pointerdown", onTap);

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
    io.observe(mount);

    let start = null;
    const tOffset = reduceMotion ? 10 : 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (typeof document !== "undefined" && document.documentElement.dataset.preloading === "1") return;
      if (start === null) start = performance.now();
      const t = (performance.now() - start) / 1000 + tOffset;

      const p = easeOutBack(prog(t, 0.15, 1.5));
      const pc = easeOutCubic(prog(t, 0.15, 1.5));
      plateGroup.position.y = (1 - p) * 7;
      plateGroup.rotation.y = (1 - pc) * -Math.PI * 3 + Math.PI * 0.08;
      plateGroup.rotation.x = (1 - pc) * 0.5;
      plateGroup.scale.setScalar(0.55 + 0.45 * Math.min(1, p));

      glow.material.opacity = easeOutCubic(prog(t, 0.9, 1.4));
      glow.scale.setScalar(0.8 + 0.2 * easeOutCubic(prog(t, 0.9, 1.6)));

      const cp = easeOutBack(prog(t, 1.15, 0.7));
      centre.scale.setScalar(Math.max(0.0001, cp));
      katoris.forEach((k, i) => {
        const kp = prog(t, 1.35 + i * 0.13, 0.7);
        const e = easeOutBack(kp);
        k.scale.setScalar(Math.max(0.0001, e));
        const w = t - pulseT - i * 0.08;
        const hop = w > 0 && w < 0.6 ? Math.sin((w / 0.6) * Math.PI) * 0.45 : 0;
        k.position.y = k.userData.base.y + (1 - easeOutCubic(kp)) * 1.4 + hop;
        k.userData.food.scale.setScalar(0.4 + 0.6 * easeOutCubic(prog(t, 1.6 + i * 0.13, 0.6)));
      });
      sides.forEach((m, i) => {
        m.scale.setScalar(Math.max(0.0001, easeOutBack(prog(t, 2.1 + i * 0.1, 0.5))));
      });

      const sweep = prog(t, 0.6, 2.6);
      rim.position.set(-6 + sweep * 12, 3 + Math.sin(sweep * Math.PI) * 1.5, 1.5);
      rim.intensity = 60 * (1 - Math.abs(sweep - 0.5) * 0.6);

      const idle = prog(t, 2.2, 1.0);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const sc = typeof window !== "undefined" ? clamp01(window.scrollY / (window.innerHeight * 0.9)) : 0;
      root.position.y = Math.sin(t * 1.1) * 0.12 * idle - sc * 0.9;
      root.rotation.y = pointer.x * 0.35 * idle + Math.sin(t * 0.4) * 0.06 * idle + sc * 1.4;
      root.rotation.x = pointer.y * 0.12 * idle + sc * 0.35;
      root.scale.setScalar(1 - sc * 0.18);

      const steamOn = prog(t, 2.6, 1.2);
      steam.forEach((sp) => {
        const d = sp.userData;
        const life = (t * 0.28 + d.phase) % 1;
        const k = katoris[d.src];
        sp.position.set(
          k.userData.base.x + Math.sin(t * 0.8 + d.drift) * 0.12 * life,
          0.55 + life * 1.7,
          k.userData.base.z + Math.cos(t * 0.6 + d.drift) * 0.12 * life
        );
        const s = 0.5 + life * 1.1;
        sp.scale.set(s, s, 1);
        sp.material.opacity = Math.sin(life * Math.PI) * 0.22 * steamOn;
      });

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      if (renderer.domElement) {
        renderer.domElement.removeEventListener("pointerdown", onTap);
      }
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
            m.map && m.map.dispose();
            m.dispose();
          });
        }
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ width: "100%", height: "100%", aspectRatio: "1 / 1", ...style }}
      role="img"
      aria-label="The Sarvottam Restaurant pure veg thali: rice, dal, vegetables and sweet served on a steel plate"
    />
  );
}

/* ===================== MOTION PACK ===================== */
const useIsoLayout = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const check = () => typeof document !== "undefined" && document.documentElement.dataset.preloading !== "1";
    if (check()) return setReady(true);
    const on = () => setReady(true);
    window.addEventListener("sarvottam:ready", on, { once: true });
    return () => window.removeEventListener("sarvottam:ready", on);
  }, []);
  return ready;
}

/* =========================================================
   1. Preloader
   ========================================================= */
const LOADING_LINES = [
  { gu: "તંદુર ગરમ થઈ રહ્યું છે…", en: "The tandoor is warming up…" },
  { gu: "પનીર મસાલા તૈયાર છે…", en: "Simmering rich Punjabi gravies…" },
  { gu: "કાજુ ખજાનાનો વઘાર…", en: "Roasting whole cashews in ghee…" },
  { gu: "ચાલો, જમીએ!", en: "Welcome to The Sarvottam Restaurant!" },
];

export function Preloader({ stepMs = 420 }) {
  const [show, setShow] = useState(true);
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useIsoLayout(() => {
    const seen = typeof window !== "undefined" ? sessionStorage.getItem("sr-seen") : null;
    if (seen || prefersReduced()) {
      setShow(false);
      return;
    }
    if (typeof document !== "undefined") {
      document.documentElement.dataset.preloading = "1";
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  useEffect(() => {
    if (!show) return;
    const id = setInterval(() => {
      setI((n) => {
        if (n >= LOADING_LINES.length - 1) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, stepMs);
    return () => clearInterval(id);
  }, [show, stepMs]);

  useEffect(() => {
    if (!show || i < LOADING_LINES.length - 1) return;
    const t1 = setTimeout(() => {
      setLeaving(true);
      if (typeof document !== "undefined") {
        delete document.documentElement.dataset.preloading;
        document.documentElement.style.overflow = "";
      }
      if (typeof window !== "undefined") {
        sessionStorage.setItem("sr-seen", "1");
        window.dispatchEvent(new Event("sarvottam:ready"));
      }
    }, stepMs + 250);
    const t2 = setTimeout(() => setShow(false), stepMs + 250 + 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [i, show, stepMs]);

  if (!show) return null;
  const line = LOADING_LINES[i];
  return (
    <div className={`sr-pre ${leaving ? "is-leaving" : ""}`} role="status" aria-live="polite">
      <div className="sr-pre__half sr-pre__half--top" />
      <div className="sr-pre__half sr-pre__half--bottom" />
      <div className="sr-pre__center">
        <div className="sr-pre__logo-wrap">
          <img
            src="/images/sarvottam-logo.svg"
            alt="The Sarvottam Restaurant Pure Veg"
            className="sr-pre__logo-img"
            width={80}
            height={80}
          />
        </div>
        <p key={i} className="sr-pre__line">
          <span lang="gu">{line.gu}</span>
          <small>{line.en}</small>
        </p>
        <div className="sr-pre__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(i + 1) / LOADING_LINES.length})` }} />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. SplitReveal
   ========================================================= */
export function SplitReveal({ children, as: Tag = "h2", hero = false, delay = 0, className = "" }) {
  const text = Children.toArray(children).join("");
  const [ref, seen] = useInView(0.3);
  const ready = useReady();
  const go = hero ? ready : seen;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`sr-split ${go ? "is-in" : ""} ${className}`} aria-label={text}>
      {words.map((w, n) => (
        <span className="sr-split__mask" key={n} aria-hidden="true">
          <span className="sr-split__word" style={{ "--d": `${delay + n * 70}ms` }}>
            {w}
          </span>
          {n < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

/* =========================================================
   3. Reveal
   ========================================================= */
export function Reveal({ children, variant = "up", delay = 0, className = "" }) {
  const [ref, seen] = useInView(0.2);
  return (
    <div
      ref={ref}
      className={`sr-reveal sr-reveal--${variant} ${seen ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` }}
    >
      <div className="sr-reveal__inner">{children}</div>
    </div>
  );
}

/* =========================================================
   4. CountUp
   ========================================================= */
export function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1600 }) {
  const [ref, seen] = useInView(0.6);
  const [val, setVal] = useState(prefersReduced() ? to : 0);
  useEffect(() => {
    if (!seen || prefersReduced()) {
      if (seen) setVal(to);
      return;
    }
    let raf;
    const t0 = performance.now();
    const step = (now) => {
      const p = clamp01((now - t0) / duration);
      setVal(to * easeOutCubic(p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return (
    <span ref={ref} className="sr-count">
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* =========================================================
   5. VelocityMarquee
   ========================================================= */
export function VelocityMarquee({ items, base = 36, separator = "✦" }) {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = prefersReduced();
    let x = 0, last = performance.now(), lastY = window.scrollY, vel = 0, dir = 1, raf;
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += (Math.abs(dy) / Math.max(dt, 0.001) - vel) * 0.08;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      const speed = reduce ? 0 : base + Math.min(vel, 2500) * 0.35;
      x -= speed * dt * dir;
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0) skewX(${(-dir * Math.min(vel, 2500)) / 220}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [base]);
  const row = items.map((t, n) => (
    <span key={n} className="sr-marquee__item">
      {t}
      <b aria-hidden="true">{separator}</b>
    </span>
  ));
  return (
    <div className="sr-marquee" aria-hidden="true">
      <div className="sr-marquee__track" ref={track}>
        {row}
        {row}
      </div>
    </div>
  );
}

export function MarigoldPetals() {
  return null;
}

/* =========================================================
   7. OpensIn
   ========================================================= */
export function OpensIn() {
  const [label, setLabel] = useState("");
  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false,
      }).formatToParts(new Date());
      const hh = +parts.find((p) => p.type === "hour").value % 24;
      const mm = +parts.find((p) => p.type === "minute").value;
      const now = hh * 60 + mm;
      const lunchStart = 11 * 60;
      const lunchEnd = 15 * 60;
      const dinnerStart = 18 * 60 + 30;
      const dinnerEnd = 23 * 60;

      if (now >= lunchStart && now < lunchEnd) {
        const diff = lunchEnd - now;
        setLabel(`Open for Lunch · closes in ${Math.floor(diff / 60)}h ${String(diff % 60).padStart(2, "0")}m`);
      } else if (now >= dinnerStart && now < dinnerEnd) {
        const diff = dinnerEnd - now;
        setLabel(`Open for Dinner · closes in ${Math.floor(diff / 60)}h ${String(diff % 60).padStart(2, "0")}m`);
      } else {
        const nextStart = now < lunchStart ? lunchStart : now < dinnerStart ? dinnerStart : lunchStart + 1440;
        const diff = nextStart - now;
        setLabel(`Closed · opens in ${Math.floor(diff / 60)}h ${String(diff % 60).padStart(2, "0")}m`);
      }
    };
    calc();
    const id = setInterval(calc, 30000);
    return () => clearInterval(id);
  }, []);
  return label ? <span className="sr-opens" key={label}>{label}</span> : null;
}

/* =========================================================
   8. DaypartSwitcher
   ========================================================= */
const DAYPARTS = [
  { key: "lunch", time: "11:00 am", title: "Fix Lunch", gu: "બપોરનું ફિક્સ લંચ", note: "Golden (₹210) & Silver (₹180) Fix Lunch thalis served fresh until 3:00 pm.", items: ["Golden Lunch ₹210", "Silver Lunch ₹180", "Butter Milk ₹30", "Dal Tadka ₹100"], sky: ["#14421b", "#2e7d38"], orb: "#fef08a" },
  { key: "evening", time: "6:30 pm", title: "Starters & Soups", gu: "સ્ટાર્ટર અને સુપ", note: "Manchow soup, smoky Paneer Tikka Dry and Paneer Chilly straight from the wok.", items: ["Manchow Soup ₹99", "Paneer Tikka ₹250", "Paneer Chilly ₹210"], sky: ["#223a18", "#4d7c22"], orb: "#facc15" },
  { key: "dinner", time: "8:30 pm", title: "Punjabi & Kaju Feast", gu: "પંજાબી અને કાજુ ખજાના", note: "Sp. Paneer Sarvottam, Sp. Kaju Cheese Masala, Garlic Naan & Dum Biryani.", items: ["Sp. Paneer Sarvottam ₹250", "Sp. Kaju Cheese Masala ₹280", "Butter Naan ₹40"], sky: ["#2d163b", "#4a1d5e"], orb: "#ffffff" },
  { key: "night", time: "10:00 pm", title: "Desserts & Parties", gu: "મીઠાઈ અને આઈસ્ક્રીમ", note: "Warm Gulab Jamun, Kesar Pista ice cream and family celebrations till 11:00 pm.", items: ["Gulab Jamun ₹30", "Kesar Pista ₹65", "American Nuts ₹65"], sky: ["#08170c", "#112f17"], orb: "#a7f3d0" },
];

export function DaypartSwitcher() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const h = +new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false }).format(new Date()) % 24;
    setI(h < 15 ? 0 : h < 20 ? 1 : h < 22 ? 2 : 3);
  }, []);
  const p = DAYPARTS[i];
  const t = i / (DAYPARTS.length - 1);
  const orbX = 10 + t * 80;
  const orbY = 74 - Math.sin(Math.min(t * 1.15, 1) * Math.PI) * 56;

  return (
    <section className="sr-day" aria-label="Through the day at The Sarvottam Restaurant">
      {DAYPARTS.map((d, n) => (
        <div
          key={d.key}
          className="sr-day__sky"
          style={{ opacity: n === i ? 1 : 0, background: `radial-gradient(120% 90% at 50% 100%, ${d.sky[1]}, ${d.sky[0]} 70%)` }}
        />
      ))}
      <div
        className="sr-day__orb"
        style={{
          left: `${orbX}%`,
          top: `${orbY}%`,
          background: p.orb,
          boxShadow: `0 0 100px 35px ${p.orb}88`,
        }}
      />
      <div className="sr-day__body">
        <div key={p.key} className="sr-day__copy">
          <span className="sr-day__time">⏰ {p.time}</span>
          <h3>{p.title}</h3>
          <p lang="gu" className="sr-day__gu">{p.gu}</p>
          <p>{p.note}</p>
          <ul>{p.items.map((x, n) => <li key={x} style={{ "--d": `${n * 90}ms` }}>{x}</li>)}</ul>
        </div>
        <div className="sr-day__ctrl">
          <input
            type="range" min={0} max={DAYPARTS.length - 1} step={1} value={i}
            onChange={(e) => setI(+e.target.value)} aria-label="Time of day"
          />
          <div className="sr-day__ticks">
            {DAYPARTS.map((d, n) => (
              <button key={d.key} type="button" onClick={() => setI(n)} aria-pressed={n === i}>{d.time}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   9. ThaliBuilder
   ========================================================= */
const STEPS = [
  { name: "Jeera Rice", gu: "જીરા રાઈસ", note: "Fragrant basmati rice tempered with cumin and ghee.", color: "#faf5e6", r: 46, x: 0, y: 0 },
  { name: "Dal Fry", gu: "દાલ ફ્રાય", note: "Creamy golden lentils finished with cumin-garlic tadka.", color: "#e8b323", r: 26, ang: -90 },
  { name: "Veg. Sabji", gu: "વેજ. સબ્જી", note: "Seasonal vegetables cooked in homestyle spices.", color: "#4f8a3a", r: 26, ang: -18 },
  { name: "Paneer Sabji", gu: "પનીર સબ્જી", note: "Signature rich Punjabi cottage cheese gravy.", color: "#d9591b", r: 26, ang: 54 },
  { name: "Salad & Papad", gu: "સલાડ અને પાપડ", note: "Crisp roasted papad & fresh cooling raita.", color: "#9ccc4a", r: 24, ang: 126 },
  { name: "Sweet & Chaas", gu: "મીઠાઈ અને છાશ", note: "Warm Gulab Jamun or ice cream & spiced buttermilk.", color: "#7a3418", r: 24, ang: 198 },
];

export function ThaliBuilder() {
  const wrap = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        setP(clamp01(-r.top / (r.height - window.innerHeight)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const N = STEPS.length;
  const active = Math.min(N - 1, Math.floor(p * N));
  return (
    <section ref={wrap} className="sr-build" aria-label="Inside The Sarvottam Golden Fix Lunch Thali">
      <div className="sr-build__pin">
        <div className="sr-build__list">
          <h3>Inside the Golden Fix Lunch</h3>
          <ol>
            {STEPS.map((s, n) => (
              <li key={s.name} className={n === active ? "is-active" : n < active ? "is-done" : ""}>
                <span lang="gu">{s.gu}</span> <em>{s.name}</em>
                <p>{s.note}</p>
              </li>
            ))}
          </ol>
          <div className="sr-build__bar"><i style={{ transform: `scaleX(${p})` }} /></div>
        </div>
        <div className="sr-build__stage">
          <img
            src="/images/empty-brass-thali.png"
            alt="Golden Brass Thali Base"
            className="sr-build__base-plate"
            draggable="false"
          />

          <svg className="sr-build__plate" viewBox="-130 -130 260 260" role="img" aria-label="A golden thali filling up with fresh Sarvottam dishes">
            <defs>
              <filter id="katoriShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#3d2806" floodOpacity="0.45" />
              </filter>
            </defs>

            {STEPS.map((s, n) => {
              const k = clamp01(p * N - n);
              const rad = ((s.ang ?? 0) * Math.PI) / 180;
              const cx = s.x ?? Math.cos(rad) * 74;
              const cy = s.y ?? Math.sin(rad) * 74;
              const imgMap = {
                "Jeera Rice": "/images/steamed-rice-bowl.png",
                "Dal Fry": "/images/varan-dal-bowl.png",
                "Veg. Sabji": "/images/special-bhaji-bowl.png",
                "Paneer Sabji": "/images/spicy-aamti-bowl.png",
                "Salad & Papad": "/images/fresh-koshimbir-bowl.png",
                "Sweet & Chaas": "/images/gulab-jamun-god-bowl.png",
              };
              const pad = s.x === 0 && s.y === 0 ? 8 : 5;
              return (
                <g key={s.name} className="sr-build__dish" style={{ "--k": k }} filter="url(#katoriShadow)">
                  <image
                    href={imgMap[s.name]}
                    x={cx - s.r - pad}
                    y={cy - s.r - pad}
                    width={(s.r + pad) * 2}
                    height={(s.r + pad) * 2}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   10. useMagnetic
   ========================================================= */
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || prefersReduced()) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.style.transition = "transform .35s cubic-bezier(.2,.8,.2,1)";
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return ref;
}

/* ===================== LANDING PAGE ===================== */
export default function SarvottamLanding() {
  const callRef = useMagnetic(0.25);
  return (
    <div className="sr-page">
      <MotionStyles />
      <Preloader />

      <header className="sr-hero" id="top">
        <div className="sr-hero__copy">
          <p style={{ letterSpacing: "0.04em", color: "var(--sr-gold)" }}>
            100% Pure Veg · Raj Empire, Godadara, Surat
          </p>
          <SplitReveal as="h1" hero>The Sarvottam Restaurant — Punjabi, Chinese & Family Dining</SplitReveal>
          <Reveal delay={500}>
            <p>Golden & Silver Fix Lunch thalis, Sp. Paneer Sarvottam, Kaju Khajana, Tandoori starters & sizzling Chinese.</p>
            <p style={{ opacity: 0.9 }}><OpensIn /></p>
            <div className="sr-hero__ctas">
              <a ref={callRef} className="sr-btn sr-btn--gold" href="tel:+919924476555">Call to book a table</a>
              <a className="sr-btn" href="/#menu">Explore the menu</a>
            </div>
          </Reveal>
        </div>
        <div className="sr-hero__stage"><Thali3D /></div>
      </header>

      <div className="sr-tick">
        <VelocityMarquee items={["Fix Lunch", "Paneer Main Course", "Kaju Khajana", "Kofta", "Veg Khajana", "Tandoori Starter", "Chinese Starter", "Tandoori Roti", "Rice & Biryani", "Desserts"]} />
      </div>

      <div className="sr-stats">
        <div><strong>100%</strong><span>Pure Veg & Jain options</span></div>
        <div><strong>₹<CountUp to={200} />–<CountUp to={1200} /></strong><span>per person</span></div>
        <div><strong><CountUp to={4.2} decimals={1} suffix=" ★" /></strong><span>Google Maps</span></div>
        <div><strong><CountUp to={1216} suffix="+" /></strong><span>reviews</span></div>
      </div>

      <ThaliBuilder />

      <section className="sr-sec" id="story">
        <DaypartSwitcher />
      </section>
    </div>
  );
}
