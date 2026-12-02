"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * <Thali3D />  — a real 3D steel thali that drops in, spins, settles,
 * then pops its katoris one by one. After that it floats gently, tilts
 * toward the cursor, and steam rises from the bowls.
 *
 * Install:  npm i three
 * Use:      <Thali3D className="thali-stage" />
 * The parent needs a width and height (e.g. aspect-ratio: 1 / 1).
 * Background is transparent, so your dark page + gold glow show through.
 */

// ---------- helpers ----------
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

// ---------- the component ----------
export default function Thali3D({ className = "", style }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // renderer / scene / camera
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

    // lights: warm key + gold rim that sweeps across during the intro
    const key = new THREE.DirectionalLight(0xfff0d8, 2.2);
    key.position.set(-4, 8, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xf6be5a, 60, 18, 1.6);
    rim.position.set(-6, 3, 0);
    scene.add(rim);

    // ---------- materials ----------
    const steel = new THREE.MeshPhysicalMaterial({
      color: 0xdfe3e6, metalness: 1, roughness: 0.26, clearcoat: 0.25, side: THREE.DoubleSide,
    });
    const brushed = new THREE.MeshPhysicalMaterial({
      color: 0xc9cfd3, metalness: 1, roughness: 0.38, side: THREE.DoubleSide,
    });
    const glossy = (color) =>
      new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 });
    const matte = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.7 });

    // ---------- root + plate ----------
    const root = new THREE.Group(); // floats / tilts
    scene.add(root);
    const plateGroup = new THREE.Group(); // intro: drops + spins
    root.add(plateGroup);

    const plate = new THREE.Mesh(
      lathe([
        [0, 0.02], [2.5, 0.02], [2.7, 0.06], [2.9, 0.2], [3.0, 0.34],
        [3.05, 0.39], [3.0, 0.42], [2.95, 0.38], [2.85, 0.24], [2.6, 0.1], [2.3, 0.0], [0, 0.0],
      ], 128),
      steel
    );
    plateGroup.add(plate);

    // inner engraved ring for detail
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.025, 12, 128), brushed);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.07;
    plateGroup.add(ring);

    // ---------- katoris (bowls) ----------
    const katoriGeo = lathe([
      [0, 0.0], [0.34, 0.0], [0.5, 0.09], [0.57, 0.3], [0.6, 0.42],
      [0.57, 0.43], [0.53, 0.32], [0.46, 0.14], [0.0, 0.1],
    ], 48);

    const spec = [
      { color: 0xe8b323, kind: "gravy", garnish: 0x3f7a2e },     // dal
      { color: 0xd9591b, kind: "gravy", garnish: 0xf0c060 },     // usal / aamti
      { color: 0xe2762a, kind: "paneer" },                       // paneer
      { color: 0x4f8a3a, kind: "dry" },                          // bhaji
      { color: 0xf3e9cf, kind: "gravy", garnish: 0xd9591b },     // kadhi / curd
      { color: 0x6b2e14, kind: "sweet" },                        // gulab jamun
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

    // centre: rice mound + two puffed puris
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

    // small side items in the gaps: lemon, chutney, pickle
    const sides = [
      { color: 0xf2d13a, shape: "disc" },
      { color: 0x58a03a, shape: "dot" },
      { color: 0xc23a1a, shape: "dot" },
    ].map((s, i) => {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6 + Math.PI / 3 + Math.PI / 6 * 0;
      const m = s.shape === "disc"
        ? new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 28), glossy(s.color))
        : new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), glossy(s.color));
      m.position.set(Math.cos(a + Math.PI / 3 * 0) * 2.15, 0.07, Math.sin(a) * 2.15);
      m.scale.setScalar(0.0001);
      plateGroup.add(m);
      return m;
    });

    // ---------- glow under the plate + steam ----------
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

    // ---------- sizing ----------
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // pull the camera back on narrow containers so nothing is cropped
      camera.fov = w / h < 1 ? 32 + (1 - w / h) * 14 : 32;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ---------- pointer tilt & scroll parallax ----------
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const scrollState = { target: 0, current: 0 };
    const onScroll = () => {
      scrollState.target = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ---------- loop ----------
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
    io.observe(mount);

    const startTime = performance.now();
    let tOffset = reduceMotion ? 10 : 0; // skip the intro for reduced motion

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = (performance.now() - startTime) / 1000 + tOffset;

      // 1) plate: drops from above, spins 1.5 turns, settles with a little bounce
      const p = easeOutBack(prog(t, 0.15, 1.5));
      const pc = easeOutCubic(prog(t, 0.15, 1.5));
      plateGroup.position.y = (1 - p) * 7;
      plateGroup.rotation.y = (1 - pc) * -Math.PI * 3 + Math.PI * 0.08;
      plateGroup.rotation.x = (1 - pc) * 0.5;
      plateGroup.scale.setScalar(0.55 + 0.45 * Math.min(1, p));

      // glow blooms as it lands
      glow.material.opacity = easeOutCubic(prog(t, 0.9, 1.4));
      glow.scale.setScalar(0.8 + 0.2 * easeOutCubic(prog(t, 0.9, 1.6)));

      // 2) centre rice then katoris pop in, staggered clockwise
      const cp = easeOutBack(prog(t, 1.15, 0.7));
      centre.scale.setScalar(Math.max(0.0001, cp));
      katoris.forEach((k, i) => {
        const kp = prog(t, 1.35 + i * 0.13, 0.7);
        const e = easeOutBack(kp);
        k.scale.setScalar(Math.max(0.0001, e));
        k.position.y = k.userData.base.y + (1 - easeOutCubic(kp)) * 1.4;
        k.userData.food.scale.setScalar(0.4 + 0.6 * easeOutCubic(prog(t, 1.6 + i * 0.13, 0.6)));
      });
      sides.forEach((m, i) => {
        m.scale.setScalar(Math.max(0.0001, easeOutBack(prog(t, 2.1 + i * 0.1, 0.5))));
      });

      // 3) light sweep across the rim
      const sweep = prog(t, 0.6, 2.6);
      rim.position.set(-6 + sweep * 12, 3 + Math.sin(sweep * Math.PI) * 1.5, 1.5);
      rim.intensity = 60 * (1 - Math.abs(sweep - 0.5) * 0.6);

      // 4) idle float + pointer tilt + 3D SCROLL PARALLAX
      const idle = prog(t, 2.2, 1.0);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      scrollState.current += (scrollState.target - scrollState.current) * 0.08;
      const heroH = mount.clientHeight || 500;
      const scrollFactor = Math.min(1.8, scrollState.current / heroH);

      // As user scrolls, the thali tilts into depth, pulls back and rotates gracefully
      root.position.y = (Math.sin(t * 1.1) * 0.12 - scrollFactor * 1.6) * idle;
      root.position.z = (-scrollFactor * 2.4) * idle;
      root.position.x = (scrollFactor * 0.85) * idle;
      root.rotation.y = (pointer.x * 0.35 + Math.sin(t * 0.4) * 0.06 + scrollFactor * 0.9) * idle;
      root.rotation.x = (pointer.y * 0.12 - scrollFactor * 0.38) * idle;
      root.rotation.z = (-scrollFactor * 0.15) * idle;
      if (idle > 0) plateGroup.rotation.y += 0; // settled; root handles the sway

      // 5) steam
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

    // ---------- cleanup ----------
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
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
