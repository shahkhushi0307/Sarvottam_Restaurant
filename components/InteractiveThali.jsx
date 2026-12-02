"use client";

import { useEffect, useRef, useState } from "react";

export default function InteractiveThali() {
  const containerRef = useRef(null);
  const [transformState, setTransformState] = useState({
    tiltX: 0,
    tiltY: 0,
    scrollY: 0,
    lift: 0,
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

    // Mouse move: natural 3D tilt, slight translation and subtle upward lift
    const handlePointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      // Smooth interactive perspective tilt (without 360 spin)
      targetTiltY = (x / (rect.width / 2)) * 18;
      targetTiltX = -(y / (rect.height / 2)) * 18;
      targetLift = -15; // Gentle interactive float towards user
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
      targetLift = 0;
    };

    // Scroll effect: move up and down based on page scroll
    const handleScroll = () => {
      const scrollPos = window.scrollY;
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
      {/* Interactive Floating & Parallax Tilting Container */}
      <div
        className="thali-float-container"
        style={{
          transform: `perspective(1000px) translateY(${totalY}px) rotateX(${transformState.tiltX}deg) rotateY(${transformState.tiltY}deg)`,
        }}
      >
        {/* Clean Rotating Plate with Uploaded Photo - No background circles or shadows */}
        <div className="thali-spin-wheel">
          <img
            src="/images/thali-royal-gold.png?v=2"
            alt="The Sarvottam Restaurant Pure Veg Feast Thali"
            className="thali-brass-img"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );
}
