"use client";

import { useEffect, useRef, useState } from "react";

export default function InteractiveThali() {
  const containerRef = useRef(null);
  const [transformState, setTransformState] = useState({
    tiltX: 0,
    tiltY: 0,
    scrollY: 0,
    mouseOffsetZ: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    let targetScrollY = 0;
    let currentScrollY = 0;

    let targetLift = 0;
    let currentLift = 0;

    let rafId = null;

    // Mouse move: tilt angle and subtle upward lift
    const handlePointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      targetTiltY = (x / (rect.width / 2)) * 16;
      targetTiltX = -(y / (rect.height / 2)) * 16;
      targetLift = -18; // Lift up when mouse interacts
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
      targetLift = 0;
    };

    // Scroll effect: move up and down based on page scroll
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      // Gently translate vertically with scroll parallax
      targetScrollY = scrollPos * 0.22;
    };

    const updatePhysics = () => {
      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;
      currentScrollY += (targetScrollY - currentScrollY) * 0.09;
      currentLift += (targetLift - currentLift) * 0.08;

      setTransformState({
        tiltX: currentTiltX,
        tiltY: currentTiltY,
        scrollY: currentScrollY,
        lift: currentLift,
      });

      rafId = requestAnimationFrame(updatePhysics);
    };

    rafId = requestAnimationFrame(updatePhysics);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      if (el) el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  const totalY = (transformState.lift || 0) + (transformState.scrollY || 0);

  return (
    <div className="thali-interactive-stage" ref={containerRef}>
      {/* Responsive Dynamic Floor Shadow */}
      <div
        className="thali-floor-shadow"
        style={{
          transform: `translateX(-50%) scale(${Math.max(0.65, 1 - totalY * 0.003)})`,
          opacity: Math.max(0.2, 0.6 - totalY * 0.002),
        }}
        aria-hidden="true"
      />

      {/* Interactive Floating & Parallax Tilting Container */}
      <div
        className="thali-float-container"
        style={{
          transform: `perspective(1000px) translateY(${totalY}px) rotateX(${transformState.tiltX}deg) rotateY(${transformState.tiltY}deg)`,
        }}
      >
        {/* Soft Golden/Warm Ambient Glow behind the brass thali */}
        <div className="thali-glow-ambient" aria-hidden="true" />

        {/* Circular Spinning Plate with Uploaded Photo */}
        <div className="thali-spin-wheel">
          <img
            src="/images/thali-brass-plate.png"
            alt="Authentic Maharashtrian Pure Veg Thali"
            className="thali-brass-img"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
}
