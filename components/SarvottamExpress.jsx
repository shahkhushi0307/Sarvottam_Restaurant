"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { pricing } from "./SarvottamAdmin";

// Highly detailed 3D Locomotive Engine SVG with metallic brass, emerald boiler & volumetric headlight beam
function LocomotiveEngine() {
  return (
    <svg className="engine" viewBox="0 0 280 140" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="boilerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e08020" />
          <stop offset="20%" stopColor="#e06000" />
          <stop offset="65%" stopColor="#e04000" />
          <stop offset="100%" stopColor="#b00000" />
        </linearGradient>

        <linearGradient id="boilerHighlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        <linearGradient id="brassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="30%" stopColor="#f59e0b" />
          <stop offset="70%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id="brassHGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id="cabGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b2b85" />
          <stop offset="30%" stopColor="#5b2c6f" />
          <stop offset="75%" stopColor="#3b1649" />
          <stop offset="100%" stopColor="#1e0a26" />
        </linearGradient>

        <linearGradient id="lightBeam" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="rgba(254, 240, 138, 0)" />
          <stop offset="40%" stopColor="rgba(254, 240, 138, 0.18)" />
          <stop offset="85%" stopColor="rgba(254, 240, 138, 0.55)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0.95)" />
        </linearGradient>

        <filter id="headlightGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        </filter>
      </defs>

      <polygon points="26,64 0,36 0,94" fill="url(#lightBeam)" opacity="0.9" />

      <circle className="puff p1" cx="64" cy="20" r="8" fill="#f8fafc" opacity="0.85" />
      <circle className="puff p2" cx="64" cy="20" r="11" fill="#e2e8f0" opacity="0.65" />
      <circle className="puff p3" cx="64" cy="20" r="15" fill="#cbd5e1" opacity="0.45" />

      <path d="M50 50L54 26h22l4 24z" fill="#18181b" />
      <rect x="49" y="22" width="32" height="6" rx="2" fill="url(#brassGrad)" />
      <rect x="52" y="27" width="26" height="2" fill="#fef08a" opacity="0.75" />

      <path d="M92 50a16 16 0 0 1 32 0z" fill="url(#brassGrad)" />
      <ellipse cx="108" cy="42" rx="9" ry="3.5" fill="#fef08a" opacity="0.65" />
      <path d="M138 50a11 11 0 0 1 22 0z" fill="url(#brassGrad)" />

      <rect x="30" y="50" width="148" height="52" rx="12" fill="url(#boilerGrad)" />
      <rect x="30" y="52" width="148" height="8" fill="url(#boilerHighlight)" />

      <rect x="34" y="50" width="8" height="52" fill="url(#brassHGrad)" />
      <rect x="84" y="50" width="7" height="52" fill="url(#brassHGrad)" />
      <rect x="132" y="50" width="7" height="52" fill="url(#brassHGrad)" />
      <rect x="170" y="50" width="8" height="52" fill="url(#brassHGrad)" />

      {/* Embossed Golden Nameplate for Sarvottam */}
      <rect x="50" y="66" width="80" height="24" rx="4" fill="#0c260d" stroke="url(#brassGrad)" strokeWidth="2" />
      <text
        x="90"
        y="83"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="13"
        fill="#fef08a"
        letterSpacing="1"
        fontWeight="bold"
      >
        સર્વોત્તમ
      </text>

      <rect x="176" y="28" width="68" height="84" rx="4" fill="url(#cabGrad)" />
      <rect x="170" y="20" width="80" height="10" rx="3" fill="#18181b" />
      <rect x="172" y="22" width="76" height="2" fill="#52525b" />
      <rect x="188" y="40" width="38" height="28" rx="4" fill="#fef08a" opacity="0.95" />
      <line x1="207" y1="40" x2="207" y2="68" stroke="#4a1d5e" strokeWidth="2" />
      <line x1="188" y1="54" x2="226" y2="54" stroke="#4a1d5e" strokeWidth="1.5" />

      <rect x="24" y="100" width="226" height="14" fill="#09090b" />
      <rect x="24" y="100" width="226" height="2.5" fill="url(#brassGrad)" />
      <path d="M26 102L2 128h26z" fill="#1c1917" stroke="#292524" strokeWidth="1" />
      <line x1="8" y1="126" x2="24" y2="108" stroke="#44403c" strokeWidth="2" />
      <line x1="16" y1="126" x2="25" y2="114" stroke="#44403c" strokeWidth="2" />

      <circle cx="26" cy="64" r="18" fill="#fef08a" opacity="0.35" filter="url(#headlightGlow)" />
      <circle cx="26" cy="64" r="8" fill="#ffffff" />
      <rect x="22" y="58" width="4" height="12" fill="url(#brassGrad)" />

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
    osc1.frequency.setValueAtTime(587.33, now);
    osc2.frequency.setValueAtTime(739.99, now);
    osc1.frequency.exponentialRampToValueAtTime(560, now + 0.85);
    osc2.frequency.exponentialRampToValueAtTime(710, now + 0.85);

    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.2, now + 0.08);
    gainNode.gain.setValueAtTime(0.2, now + 0.55);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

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
  } catch (_) {}
}

export default function SarvottamExpress({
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

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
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

  const SPEED = 44;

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

  const handleMouseMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: +(x * 5).toFixed(2),
      y: +(-y * 4).toFixed(2)
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    setTilt({ x: 0, y: 0 });
  }, []);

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

  const renderSet = (setIdx, isSet2 = false) => (
    <div
      className="bx-set"
      key={`train-set-${setIdx}`}
      ref={isSet2 ? set2Ref : null}
    >
      <LocomotiveEngine />
      {categories.map((cat, i) => {
        const catName =
          lang === "gu"
            ? cat.name?.gu || cat.name?.en || cat.name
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
            aria-label={`${catName}, ${cat.items?.length || 0} ${lang === "gu" ? "વાનગીઓ" : "dishes"}`}
            onClick={(e) => {
              if (suppressClickRef.current) return;
              selectCoach(i, e.currentTarget);
            }}
          >
            <span className="bx-roof">
              <span className="bx-roof-vent v1" />
              <span className="bx-roof-vent v2" />
            </span>

            <span className="bx-body">
              <span className="bx-brass-stripe top" />
              <span className="bx-wins">
                <i className="w1"><span className="bx-diner-shadow" /></i>
                <i className="w2"><span className="bx-diner-shadow" /></i>
                <i className="w3"><span className="bx-diner-shadow" /></i>
                <i className="w4"><span className="bx-diner-shadow" /></i>
              </span>
              <span className="bx-name" title={catName}>
                {catName}
              </span>
              <span className="bx-count">
                {cat.items?.length || 0} {lang === "gu" ? "વાનગી" : "dishes"}
              </span>
              <span className="bx-brass-stripe bottom" />
            </span>

            <span className="bx-bogies">
              <b className="wheel w-left" />
              <b className="wheel w-right" />
            </span>

            <span className="bx-coach-glow" aria-hidden="true" />
          </button>
        );
      })}
      <div className="bx-gap" aria-hidden="true">
        <div className="bx-signal-head" />
      </div>
    </div>
  );

  return (
    <div className={`sarvottam-express ${className}`} id="sarvottam-express">
      <div className="bx-intro">
        <div className="bx-eyebrow-pill">
          <span className="bx-pulse-dot" />
          <span>{lang === "gu" ? "પ્લેટફોર્મ ૧ · સર્વોત્તમ એક્સપ્રેસ" : "Platform 1 · Sarvottam Express"}</span>
        </div>
        <h3 className="bx-title">
          {lang === "gu" ? "સર્વોત્તમ એક્સપ્રેસ મેનુ" : "Sarvottam Express Menu"}
        </h3>
        <p className="bx-desc">
          {lang === "gu"
            ? `${categories.length} કોચ — અમારા મેનુના દરેક વિભાગ માટે એક અલગ ડબ્બો. કોઈપણ ડબ્બા પર ક્લિક કરો અને વાનગીઓ જુઓ!`
            : `${categories.length} coaches, one for every section of The Sarvottam Restaurant menu. Tap any coach to stop the train at the platform.`}
        </p>

        <div className="bx-controls-bar">
          <button
            type="button"
            className="bx-action-btn bx-action-btn--whistle"
            onClick={playSteamWhistle}
            title={lang === "gu" ? "સીટી વગાડો!" : "Blow Whistle!"}
            aria-label="Blow steam whistle"
          >
            🚂 {lang === "gu" ? "સીટી વગાડો" : "Blow Whistle"}
          </button>
          <button
            type="button"
            className="bx-action-btn"
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? "Resume train cruise" : "Pause train cruise"}
          >
            {isPaused ? "▶️ " + (lang === "gu" ? "ચાલુ કરો" : "Resume") : "⏸️ " + (lang === "gu" ? "રોકો" : "Pause")}
          </button>
        </div>
      </div>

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
        aria-label={lang === "gu" ? "સર્વોત્તમ એક્સપ્રેસ ટ્રેન ટ્રેક" : "Sarvottam Express Train Track"}
        tabIndex={0}
      >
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

        <div
          className="bx-3d-scene"
          style={{
            transform: `perspective(1200px) rotateX(${6 + tilt.y}deg) rotateY(${tilt.x}deg)`
          }}
        >
          <div
            className="bx-train"
            ref={trainRef}
            aria-label={lang === "gu" ? "મેનુ વિભાગો" : "Menu categories"}
          >
            {renderSet(0)}
            {renderSet(1, true)}
          </div>
          <div className="bx-rail" />
          <div className="bx-rail-bed" />
        </div>
      </div>

      <div
        className={`bx-panel ${panelOpen ? "bx-panel--open" : ""}`}
        ref={panelRef}
        role="region"
        aria-live="polite"
        aria-label={lang === "gu" ? "ડબ્બાની વાનગીઓ" : "Category dishes"}
      >
        <div className="bx-panel-content">
          {activeCategory && (
            <div className="bx-card">
              <div className="bx-card-head">
                <div>
                  <span className="bx-badge">
                    ● {lang === "gu" ? "પ્લેટફોર્મ ૧ પર આગમન" : "Platform 1 Arrival · Rate + GST"}
                  </span>
                  <h4 className="bx-card-title">
                    {lang === "gu"
                      ? activeCategory.name?.gu || activeCategory.name?.en || activeCategory.name
                      : activeCategory.name?.en || activeCategory.name}
                    <span className="bx-card-count">
                      {" · "}
                      {activeCategory.items?.length || 0}{" "}
                      {lang === "gu" ? "વાનગીઓ" : "dishes"}
                    </span>
                  </h4>
                </div>
                <div className="bx-card-actions">
                  {onSwitchToGrid && (
                    <button
                      type="button"
                      className="bx-grid-btn"
                      onClick={() => onSwitchToGrid(activeCategory)}
                      title={lang === "gu" ? "મેનુ કાર્ડમાં જુઓ" : "View in Menu Card"}
                    >
                      📋 {lang === "gu" ? "મેનુ કાર્ડમાં જુઓ" : "Open Menu Card"}
                    </button>
                  )}
                  <button
                    type="button"
                    className="bx-close-btn"
                    onClick={closePlatformPanel}
                    aria-label={lang === "gu" ? "બંધ કરો" : "Close category panel"}
                  >
                    ✕ {lang === "gu" ? "બંધ કરો" : "Close"}
                  </button>
                </div>
              </div>

              <ul className="bx-dish-list">
                {activeCategory.items?.map((item, idx) => {
                  const priceInfo = pricing(item, offer);
                  const namePrimary =
                    lang === "gu"
                      ? item.gujaratiName || item.name?.gu || item.name?.en || item.name
                      : item.name?.en || item.name;
                  const nameSecondary =
                    lang === "gu"
                      ? item.name?.en || item.name
                      : item.gujaratiName || item.name?.gu;
                  const desc =
                    lang === "gu"
                      ? item.desc?.gu ?? item.description_gu ?? item.description_mr ?? ""
                      : item.desc?.en ?? item.description ?? "";

                  return (
                    <li className="bx-dish-item" key={`dish-${namePrimary}-${idx}`}>
                      <div className="bx-dish-icon-wrap" title="100% Pure Vegetarian">
                        <span className="bx-veg-dot" />
                      </div>
                      <div className="bx-dish-info">
                        <div className="bx-dish-header">
                          <span className="bx-dish-name">{namePrimary}</span>
                          {item.gravy && (
                            <span className={`sr-gravy-pill sr-gravy-pill--${item.gravy.toLowerCase()}`}>
                              ({item.gravy})
                            </span>
                          )}
                          {nameSecondary && nameSecondary !== namePrimary && (
                            <span className="bx-dish-sub">({nameSecondary})</span>
                          )}
                        </div>
                        {desc && <p className="bx-dish-desc">{desc}</p>}
                      </div>
                      <div className="bx-dish-price">
                        {priceInfo.isNull ? (
                          <span className="bx-price-counter">
                            {lang === "gu" ? "કાઉન્ટર પર પૂછો" : "At counter"}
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
                  ⭐ {lang === "gu"
                    ? "૧૦૦% શુદ્ધ શાકાહારી · જૈન વાનગીઓ ઉપલબ્ધ · બધા ભાવ + GST"
                    : "100% Pure Vegetarian · Jain Options Available · Rates + GST"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bx-station-pills">
        <span className="bx-pills-label">
          {lang === "gu" ? "વિભાગ પસંદ કરો:" : "Quick Coach Select:"}
        </span>
        <div className="bx-pills-scroll">
          {categories.map((c, i) => (
            <button
              key={`pill-${c.id || i}`}
              type="button"
              className={`bx-pill ${activeIndex === i ? "bx-pill--active" : ""}`}
              onClick={() => jumpToCategory(i)}
            >
              {lang === "gu" ? c.name?.gu || c.name?.en || c.name : c.name?.en || c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="bx-note">
        ↔️ {lang === "gu" ? "ટ્રેનને આગળ-પાછળ ફેરવવા ખેંચો અથવા કોઈપણ ડબ્બા પર ક્લિક કરો." : "Drag the train horizontally to move it yourself. Tap any coach to open dishes."}
      </p>
    </div>
  );
}
