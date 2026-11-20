"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { pricing } from "./BhandaraAdmin";

// Highly detailed 3D Locomotive Engine SVG with metallic brass, emerald boiler & volumetric headlight beam
function LocomotiveEngine({ lang = "en" }) {
  return (
    <svg className="engine" viewBox="0 0 280 140" aria-hidden="true" focusable="false">
      <defs>
        {/* 3D Cylindrical Emerald Boiler Gradient */}
        <linearGradient id="boilerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34a853" />
          <stop offset="20%" stopColor="#1e5f1f" />
          <stop offset="65%" stopColor="#144215" />
          <stop offset="100%" stopColor="#09200c" />
        </linearGradient>

        {/* Specular Highlight on Boiler */}
        <linearGradient id="boilerHighlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        {/* 3D Polished Brass / Gold Gradient */}
        <linearGradient id="brassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="30%" stopColor="#f59e0b" />
          <stop offset="70%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        {/* Horizontal Metallic Brass Highlight */}
        <linearGradient id="brassHGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        {/* Royal Heritage Maroon / Deep Saffron-Ruby Cab */}
        <linearGradient id="cabGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="30%" stopColor="#7f1d1d" />
          <stop offset="75%" stopColor="#450a0a" />
          <stop offset="100%" stopColor="#200505" />
        </linearGradient>

        {/* Volumetric Headlight Light Beam Cone */}
        <linearGradient id="lightBeam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="rgba(254, 240, 138, 0)" />
          <stop offset="40%" stopColor="rgba(254, 240, 138, 0.18)" />
          <stop offset="85%" stopColor="rgba(254, 240, 138, 0.55)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.95)" />
        </linearGradient>

        {/* Soft Golden Glow Filter */}
        <filter id="headlightGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        </filter>
      </defs>

      {/* Headlight 3D Volumetric Light Cone projecting across track */}
      <polygon points="26,64 0,36 0,94" fill="url(#lightBeam)" opacity="0.9" />

      {/* Multi-layered Animated Steam Puffs */}
      <circle className="puff p1" cx="64" cy="20" r="8" fill="#f8fafc" opacity="0.85" />
      <circle className="puff p2" cx="64" cy="20" r="11" fill="#e2e8f0" opacity="0.65" />
      <circle className="puff p3" cx="64" cy="20" r="15" fill="#cbd5e1" opacity="0.45" />

      {/* Chimney / Funnel with 3D Brass Ring */}
      <path d="M50 50L54 26h22l4 24z" fill="#18181b" />
      <rect x="49" y="22" width="32" height="6" rx="2" fill="url(#brassGrad)" />
      <rect x="52" y="27" width="26" height="2" fill="#fef08a" opacity="0.75" />

      {/* Brass Steam Dome & Sand Box */}
      <path d="M92 50a16 16 0 0 1 32 0z" fill="url(#brassGrad)" />
      <ellipse cx="108" cy="42" rx="9" ry="3.5" fill="#fef08a" opacity="0.65" />
      <path d="M138 50a11 11 0 0 1 22 0z" fill="url(#brassGrad)" />

      {/* Main Cylindrical Emerald Boiler */}
      <rect x="30" y="50" width="148" height="52" rx="12" fill="url(#boilerGrad)" />
      {/* 3D Cylindrical Highlight */}
      <rect x="30" y="52" width="148" height="8" fill="url(#boilerHighlight)" />

      {/* 3D Metallic Brass Boiler Bands with Specular Sheen */}
      <rect x="34" y="50" width="8" height="52" fill="url(#brassHGrad)" />
      <rect x="84" y="50" width="7" height="52" fill="url(#brassHGrad)" />
      <rect x="132" y="50" width="7" height="52" fill="url(#brassHGrad)" />
      <rect x="170" y="50" width="8" height="52" fill="url(#brassHGrad)" />

      {/* 3D Embossed Golden Nameplate on Boiler */}
      <rect x="56" y="66" width="68" height="24" rx="4" fill="#0c260d" stroke="url(#brassGrad)" strokeWidth="2" />
      <text
        x="64"
        y="83"
        fontFamily='"Yatra One", serif'
        fontSize="15"
        fill="#fef08a"
        letterSpacing="1"
        fontWeight="bold"
      >
        भंडारा
      </text>

      {/* Driver Cab in Royal Maroon */}
      <rect x="176" y="28" width="68" height="84" rx="4" fill="url(#cabGrad)" />
      {/* Cab Roof with 3D Overhang */}
      <rect x="170" y="20" width="80" height="10" rx="3" fill="#18181b" />
      <rect x="172" y="22" width="76" height="2" fill="#52525b" />
      {/* Glowing Cab Window with Warm Amber Light */}
      <rect x="188" y="40" width="38" height="28" rx="4" fill="#fef08a" opacity="0.95" />
      <line x1="207" y1="40" x2="207" y2="68" stroke="#7f1d1d" strokeWidth="2" />
      <line x1="188" y1="54" x2="226" y2="54" stroke="#7f1d1d" strokeWidth="1.5" />

      {/* Chassis & Heavy Running Board */}
      <rect x="24" y="100" width="226" height="14" fill="#09090b" />
      <rect x="24" y="100" width="226" height="2.5" fill="url(#brassGrad)" />
      {/* 3D Heavy-Duty Cowcatcher / Wedge Pilot */}
      <path d="M26 102L2 128h26z" fill="#1c1917" stroke="#292524" strokeWidth="1" />
      <line x1="8" y1="126" x2="24" y2="108" stroke="#44403c" strokeWidth="2" />
      <line x1="16" y1="126" x2="25" y2="114" stroke="#44403c" strokeWidth="2" />

      {/* Front Lantern with Golden Headlight and Glow Halo */}
      <circle cx="26" cy="64" r="18" fill="#fef08a" opacity="0.35" filter="url(#headlightGlow)" />
      <circle cx="26" cy="64" r="8" fill="#ffffff" />
      <rect x="22" y="58" width="4" height="12" fill="url(#brassGrad)" />

      {/* 3D Spoked Wheels with Steel Rims, Hub Caps and Counterweights */}
      <g className="ew">
        <circle cx="58" cy="126" r="12" fill="#18181b" stroke="#cbd5e1" strokeWidth="3" />
        <path d="M58 114v24M46 126h24" stroke="#94a3b8" strokeWidth="2.5" />
        <circle cx="58" cy="126" r="4" fill="url(#brassGrad)" />
      </g>
      <g className="ew">
        <circle cx="108" cy="120" r="19" fill="#18181b" stroke="#f8fafc" strokeWidth="4" />
        <path d="M108 101v38M89 120h38M95 107l26 26M95 133l26-26" stroke="#94a3b8" strokeWidth="3" />
        <circle cx="108" cy="120" r="6" fill="url(#brassGrad)" />
      </g>
      <g className="ew">
        <circle cx="158" cy="120" r="19" fill="#18181b" stroke="#f8fafc" strokeWidth="4" />
        <path d="M158 101v38M139 120h38M145 107l26 26M145 133l26-26" stroke="#94a3b8" strokeWidth="3" />
        <circle cx="158" cy="120" r="6" fill="url(#brassGrad)" />
      </g>
      <g className="ew">
        <circle cx="218" cy="125" r="14" fill="#18181b" stroke="#cbd5e1" strokeWidth="3" />
        <path d="M218 111v28M204 125h28" stroke="#94a3b8" strokeWidth="2.5" />
        <circle cx="218" cy="125" r="5" fill="url(#brassGrad)" />
      </g>
    </svg>
  );
}

// Web Audio API Synthesized Steam Train Whistle (0 external dependencies)
function playSteamWhistle() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = "sawtooth";
    osc2.type = "triangle";

    // Traditional Indian steam train two-tone chime chord (D5 & F#5)
    osc1.frequency.setValueAtTime(587.33, now);
    osc2.frequency.setValueAtTime(739.99, now);

    // Subtle pitch bend at the end
    osc1.frequency.exponentialRampToValueAtTime(560, now + 0.85);
    osc2.frequency.exponentialRampToValueAtTime(710, now + 0.85);

    // Whistle envelope
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.2, now + 0.08);
    gainNode.gain.setValueAtTime(0.2, now + 0.55);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    // Filter to warm the whistle
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(650, now);
    filter.Q.setValueAtTime(2.5, now);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.95);
    osc2.stop(now + 0.95);

    setTimeout(() => {
      try { ctx.close(); } catch (_) {}
    }, 1200);
  } catch (_) {
    /* AudioContext not allowed or disabled */
  }
}

export default function BhandaraExpress({
  categories = [],
  offer = null,
  lang = "en",
  onSwitchToGrid = null,
  className = ""
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef(null);
  const trainRef = useRef(null);
  const set2Ref = useRef(null);
  const panelRef = useRef(null);

  // 3D Tilt State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Animation & Physics Refs
  const offRef = useRef(0);
  const targetRef = useRef(null);
  const LRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const activeIndexRef = useRef(null);
  activeIndexRef.current = activeIndex;

  const SPEED = 44; // px per second cruising speed

  // Measure the width of one full loop set
  const measure = useCallback(() => {
    if (set2Ref.current) {
      LRef.current = set2Ref.current.offsetLeft;
    }
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    return () => {
      window.removeEventListener("resize", measure);
    };
  }, [measure, categories]);

  // Expand panel and smooth scroll if on mobile
  const openPlatformPanel = useCallback(() => {
    setPanelOpen(true);
    setTimeout(() => {
      if (panelRef.current) {
        const rect = panelRef.current.getBoundingClientRect();
        if (rect.bottom > window.innerHeight) {
          window.scrollBy({
            top: rect.bottom - window.innerHeight + 32,
            behavior: "smooth"
          });
        }
      }
    }, 380);
  }, []);

  const closePlatformPanel = useCallback(() => {
    setPanelOpen(false);
    setActiveIndex(null);
    targetRef.current = null;
  }, []);

  // Center a clicked coach on the platform
  const selectCoach = useCallback(
    (index, coachEl) => {
      if (activeIndexRef.current === index && panelOpen) {
        closePlatformPanel();
        return;
      }
      setPanelOpen(false);
      setActiveIndex(index);

      if (!stageRef.current || !coachEl) return;
      const stageW = stageRef.current.clientWidth;
      const d = coachEl.offsetLeft + coachEl.offsetWidth / 2 - stageW / 2;
      const L = LRef.current;
      if (L > 0) {
        const off = offRef.current;
        targetRef.current = d + Math.round((off - d) / L) * L;
      }
    },
    [panelOpen, closePlatformPanel]
  );

  // Jump directly to a coach via pills
  const jumpToCategory = useCallback(
    (index) => {
      if (!trainRef.current) return;
      const coach = trainRef.current.querySelector(`.bx-coach[data-index="${index}"]`);
      if (coach) {
        selectCoach(index, coach);
      }
    },
    [selectCoach]
  );

  // Interactive 3D Mouse Parallax Tilt
  const handleMouseMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: +(x * 5).toFixed(2), // deg rotateY
      y: +(-y * 4).toFixed(2)  // deg rotateX
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    setTilt({ x: 0, y: 0 });
  }, []);

  // Main Animation Frame loop
  useEffect(() => {
    let animId;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const frame = (t) => {
      if (!lastTimeRef.current) lastTimeRef.current = t;
      const dt = Math.min(50, t - lastTimeRef.current) / 1000;
      lastTimeRef.current = t;

      let running = false;
      let off = offRef.current;
      const target = targetRef.current;
      const L = LRef.current;

      if (target !== null) {
        off += (target - off) * Math.min(1, dt * 6.5);
        running = true;
        if (Math.abs(target - off) < 0.8) {
          off = target;
          targetRef.current = null;
          openPlatformPanel();
        }
      } else if (
        !(
          isHoveredRef.current ||
          isFocusedRef.current ||
          dragRef.current ||
          activeIndexRef.current !== null ||
          isPaused ||
          reduceMotion
        )
      ) {
        off += SPEED * dt;
        running = true;
      } else if (dragRef.current && dragRef.current.moved) {
        running = true;
      }

      if (L > 0) {
        const w = Math.floor(off / L) * L;
        off -= w;
        if (targetRef.current !== null) targetRef.current -= w;
        if (dragRef.current) dragRef.current.o -= w;
      }

      offRef.current = off;

      if (trainRef.current) {
        trainRef.current.style.transform = `translate3d(${-off}px, 0, 0)`;
      }
      if (stageRef.current) {
        stageRef.current.style.setProperty("--off", `${off}px`);
        stageRef.current.classList.toggle("moving", running);
      }

      animId = requestAnimationFrame(frame);
    };

    animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [openPlatformPanel, isPaused]);

  // Pointer drag events for stage
  const onPointerDown = useCallback((e) => {
    dragRef.current = {
      x: e.clientX,
      o: offRef.current,
      moved: false,
      id: e.pointerId
    };
  }, []);

  const onPointerMove = useCallback((e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      targetRef.current = null;
      setPanelOpen(false);
      try {
        if (stageRef.current) stageRef.current.setPointerCapture(drag.id);
      } catch (_) {}
    }
    if (drag.moved) {
      offRef.current = drag.o - dx;
    }
  }, []);

  const onPointerUp = useCallback(() => {
    const drag = dragRef.current;
    if (drag && drag.moved) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 70);
    }
    dragRef.current = null;
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && activeIndexRef.current !== null) {
        closePlatformPanel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePlatformPanel]);

  const activeCategory = useMemo(() => {
    if (activeIndex === null || !categories[activeIndex]) return null;
    return categories[activeIndex];
  }, [activeIndex, categories]);

  // Render a full train set (Locomotive + All Coaches + Stop Signal Gap)
  const renderSet = (setIdx, isSet2 = false) => (
    <div
      className="bx-set"
      key={`train-set-${setIdx}`}
      ref={isSet2 ? set2Ref : null}
    >
      <LocomotiveEngine lang={lang} />
      {categories.map((cat, i) => {
        const catName =
          lang === "mr"
            ? cat.name?.mr || cat.name
            : cat.name?.en || cat.name;
        const isCurrentActive = activeIndex === i;
        const isEven = i % 2 === 0;

        return (
          <button
            key={`coach-${setIdx}-${cat.id || i}`}
            className={`bx-coach ${isEven ? "bx-coach--emerald" : "bx-coach--saffron"}`}
            type="button"
            data-index={i}
            data-id={cat.id}
            aria-expanded={isCurrentActive}
            aria-label={`${catName}, ${cat.items?.length || 0} ${lang === "mr" ? "पदार्थ" : "dishes"}`}
            onClick={(e) => {
              if (suppressClickRef.current) return;
              selectCoach(i, e.currentTarget);
            }}
          >
            {/* 3D Curved Carriage Roof with Ventilators */}
            <span className="bx-roof">
              <span className="bx-roof-vent v1" />
              <span className="bx-roof-vent v2" />
            </span>

            {/* 3D Carriage Body with Double Brass Trim */}
            <span className="bx-body">
              {/* Top metallic pinstripe */}
              <span className="bx-brass-stripe top" />

              {/* 4 Arched Passenger Windows with Warm Dining Glow */}
              <span className="bx-wins">
                <i className="w1"><span className="bx-diner-shadow" /></i>
                <i className="w2"><span className="bx-diner-shadow" /></i>
                <i className="w3"><span className="bx-diner-shadow" /></i>
                <i className="w4"><span className="bx-diner-shadow" /></i>
              </span>

              {/* Embossed Golden Nameplate */}
              <span className="bx-name" title={catName}>
                {catName}
              </span>
              <span className="bx-count">
                {cat.items?.length || 0} {lang === "mr" ? "पदार्थ" : "dishes"}
              </span>

              {/* Bottom metallic pinstripe */}
              <span className="bx-brass-stripe bottom" />
            </span>

            {/* Dual Bogie Assembly with 3D Wheels & Under-Chassis Shadows */}
            <span className="bx-bogies">
              <b className="wheel w-left" />
              <b className="wheel w-right" />
            </span>

            {/* Platform Underglow beam when selected */}
            <span className="bx-coach-glow" aria-hidden="true" />
          </button>
        );
      })}
      {/* Gap with railway signal light between loop sets */}
      <div className="bx-gap" aria-hidden="true">
        <div className="bx-signal-head" />
      </div>
    </div>
  );

  return (
    <div className={`bhandara-express ${className}`} id="bhandara-express">
      {/* Atmospheric Scenic Background Header */}
      <div className="bx-intro">
        <div className="bx-eyebrow-pill">
          <span className="bx-pulse-dot" />
          <span>{lang === "mr" ? "प्लॅटफॉर्म १ · भंडारा एक्सप्रेस" : "Platform 1 · Bhandara Express"}</span>
        </div>
        <h3 className="bx-title">
          {lang === "mr" ? "भंडारा एक्सप्रेस मेनू" : "Bhandara Express Menu"}
        </h3>
        <p className="bx-desc">
          {lang === "mr"
            ? "आमच्या मेनूच्या प्रत्येक विभागासाठी स्वतंत्र डबा. डब्यावर टॅप करा आणि गाडी थेट प्लॅटफॉर्मवर थांबेल!"
            : "Twenty-two coaches, one for every part of our menu. Tap any coach to stop the train at the platform."}
        </p>

        {/* Quick controls: Whistle, Pause/Cruise */}
        <div className="bx-controls-bar">
          <button
            type="button"
            className="bx-action-btn bx-action-btn--whistle"
            onClick={playSteamWhistle}
            title={lang === "mr" ? "शिट्टी वाजवा!" : "Blow Whistle!"}
            aria-label="Blow steam whistle"
          >
            🚂 {lang === "mr" ? "शिट्टी वाजवा" : "Blow Whistle"}
          </button>
          <button
            type="button"
            className="bx-action-btn"
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? "Resume train cruise" : "Pause train cruise"}
          >
            {isPaused ? "▶️ " + (lang === "mr" ? "चालू करा" : "Resume") : "⏸️ " + (lang === "mr" ? "थांबवा" : "Pause")}
          </button>
        </div>
      </div>

      {/* 3D Train Railway Stage with Scenic Silhouette & Interactive Tilt */}
      <div
        className="bx-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseMove={handleMouseMove}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") isHoveredRef.current = true;
        }}
        onPointerLeave={handleMouseLeave}
        onFocus={() => {
          isFocusedRef.current = true;
        }}
        onBlur={() => {
          isFocusedRef.current = false;
        }}
        role="region"
        aria-label={lang === "mr" ? "भंडारा एक्सप्रेस रेल्वे ट्रॅक" : "Bhandara Express Train Track"}
        tabIndex={0}
      >
        {/* Parallax Sahyadri Mountain Backdrop & Platform Lanterns */}
        <div className="bx-scenery-backdrop" aria-hidden="true">
          <div className="bx-mountains" />
          <div className="bx-mist" />
          <div className="bx-lanterns">
            <span className="bx-lantern l1" />
            <span className="bx-lantern l2" />
            <span className="bx-lantern l3" />
            <span className="bx-lantern l4" />
          </div>
        </div>

        {/* 3D Perspective Stage Container */}
        <div
          className="bx-3d-scene"
          style={{
            transform: `perspective(1200px) rotateX(${6 + tilt.y}deg) rotateY(${tilt.x}deg)`
          }}
        >
          <div
            className="bx-train"
            ref={trainRef}
            aria-label={lang === "mr" ? "मेनू श्रेणी" : "Menu categories"}
          >
            {renderSet(0)}
            {renderSet(1, true)}
          </div>
          {/* 3D Metallic Steel Rail & Wood Sleepers */}
          <div className="bx-rail" />
          <div className="bx-rail-bed" />
        </div>
      </div>

      {/* Interactive Station Arrival Platform Drawer */}
      <div
        className={`bx-panel ${panelOpen ? "bx-panel--open" : ""}`}
        ref={panelRef}
        role="region"
        aria-live="polite"
        aria-label={lang === "mr" ? "डब्यातील पदार्थ" : "Category dishes"}
      >
        <div className="bx-panel-content">
          {activeCategory && (
            <div className="bx-card">
              <div className="bx-card-head">
                <div>
                  <span className="bx-badge">
                    ● {lang === "mr" ? "प्लॅटफॉर्मवर दाखल" : "Platform 1 Arrival"}
                  </span>
                  <h4 className="bx-card-title">
                    {lang === "mr"
                      ? activeCategory.name?.mr || activeCategory.name
                      : activeCategory.name?.en || activeCategory.name}
                    <span className="bx-card-count">
                      {" · "}
                      {activeCategory.items?.length || 0}{" "}
                      {lang === "mr" ? "स्वादिष्ट पदार्थ" : "dishes"}
                    </span>
                  </h4>
                </div>
                <div className="bx-card-actions">
                  {onSwitchToGrid && (
                    <button
                      type="button"
                      className="bx-grid-btn"
                      onClick={() => onSwitchToGrid(activeCategory)}
                      title={lang === "mr" ? "फोटो ग्रिडमध्ये पहा" : "View photos in grid"}
                    >
                      🍱 {lang === "mr" ? "फोटो पहा" : "View Photos"}
                    </button>
                  )}
                  <button
                    type="button"
                    className="bx-close-btn"
                    onClick={closePlatformPanel}
                    aria-label={lang === "mr" ? "बंद करा" : "Close category panel"}
                  >
                    ✕ {lang === "mr" ? "बंद करा" : "Close"}
                  </button>
                </div>
              </div>

              {/* Dish List with Pure Veg indicator and 3D hover lift */}
              <ul className="bx-dish-list">
                {activeCategory.items?.map((item, idx) => {
                  const priceInfo = pricing(item, offer);
                  const namePrimary =
                    lang === "mr"
                      ? item.marathiName || item.name?.mr || item.name_mr || item.name?.en || item.name
                      : item.name?.en || item.name;
                  const nameSecondary =
                    lang === "mr"
                      ? item.name?.en || item.name
                      : item.marathiName || item.name?.mr;
                  const desc =
                    lang === "mr"
                      ? item.desc?.mr ?? item.description_mr ?? ""
                      : item.desc?.en ?? item.description ?? "";

                  return (
                    <li className="bx-dish-item" key={`dish-${namePrimary}-${idx}`}>
                      <div className="bx-dish-icon-wrap" title="100% Pure Vegetarian">
                        <span className="bx-veg-dot" />
                      </div>
                      <div className="bx-dish-info">
                        <div className="bx-dish-header">
                          <span className="bx-dish-name">{namePrimary}</span>
                          {nameSecondary && nameSecondary !== namePrimary && (
                            <span className="bx-dish-sub">({nameSecondary})</span>
                          )}
                        </div>
                        {desc && <p className="bx-dish-desc">{desc}</p>}
                      </div>
                      <div className="bx-dish-price">
                        {priceInfo.isNull ? (
                          <span className="bx-price-counter">
                            {lang === "mr" ? "काउंटीवर किंमत" : "At counter"}
                          </span>
                        ) : priceInfo.hasDiscount ? (
                          <div className="bx-price-discount-wrap">
                            <del className="bx-price-old">₹{priceInfo.originalPrice}</del>
                            <span className="bx-price-current">₹{priceInfo.price}</span>
                          </div>
                        ) : (
                          <span className="bx-price-regular">₹{priceInfo.price}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="bx-card-foot">
                <p>
                  ⭐ {lang === "mr" ? "१००% शुद्ध शाकाहारी · ताजे मसाले · अस्सल महाराष्ट्रीयन व भारतीय चव" : "100% Pure Vegetarian · Fresh In-house Spices · Authentic Culinary Journey"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Category Fast-Jump Chips */}
      <div className="bx-station-pills">
        <span className="bx-pills-label">
          {lang === "mr" ? "डबा निवडा:" : "Quick Coach Select:"}
        </span>
        <div className="bx-pills-scroll">
          {categories.map((c, i) => (
            <button
              key={`pill-${c.id || i}`}
              type="button"
              className={`bx-pill ${activeIndex === i ? "bx-pill--active" : ""}`}
              onClick={() => jumpToCategory(i)}
            >
              {lang === "mr" ? c.name?.mr || c.name : c.name?.en || c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="bx-note">
        ↔️ {lang === "mr" ? "गाडी स्वतः पुढे-मागे फिरवण्यासाठी ओढा. कोणत्याही डब्यावर क्लिक करून मेनू पहा." : "Drag the train horizontally to move it yourself. Tap any coach to open dishes."}
      </p>
    </div>
  );
}
