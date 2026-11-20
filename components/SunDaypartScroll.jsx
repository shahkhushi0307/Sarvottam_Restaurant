"use client";

import { useEffect, useRef, useState } from "react";
import PuneSkylineSvg from "./PuneSkylineSvg";

const DAYPARTS = [
  {
    key: "morning",
    time: "7:30 am",
    title: "Breakfast",
    mr: "न्याहारी",
    phase: "Hinjawadi Morning Dawn",
    note: "Piping hot kanda poha, soft upma and aromatic masala chai as Pune wakes up.",
    items: ["Kanda Poha", "Upma", "Sabudana khichdi", "Masala Chai"],
    // Clean dawn sky gradient (soft golden morning over Pune hills)
    skyGrad: "linear-gradient(180deg, #1e3a8a 0%, #2563eb 25%, #f59e0b 65%, #fef3c7 100%)",
    skylineTint: "rgba(15, 23, 42, 0.85)",
    sunGlow: "rgba(254, 240, 138, 0.65)",
    sunScale: 1
  },
  {
    key: "noon",
    time: "12:00 pm",
    title: "Thali Lunch",
    mr: "दुपारचे जेवण",
    phase: "Clear Sunny Afternoon",
    note: "Unlimited authentic Maharashtrian thali with puran poli, varan bhat and seasonal bhaji.",
    items: ["Maharashtrian Thali", "Puran Poli", "North Indian", "South Indian"],
    // Clear blue noon sky
    skyGrad: "linear-gradient(180deg, #0284c7 0%, #38bdf8 40%, #bae6fd 75%, #f0f9ff 100%)",
    skylineTint: "rgba(12, 74, 96, 0.8)",
    sunGlow: "rgba(255, 255, 255, 0.85)",
    sunScale: 1.15
  },
  {
    key: "evening",
    time: "5:00 pm",
    title: "Chai & Snacks",
    mr: "चहा आणि चाट",
    phase: "Pune Golden Sunset Hour",
    note: "Crispy hot vada pav, kothimbir vadi and cutting chai as IT employees pack up for the day.",
    items: ["Mumbai Vada Pav", "Street Food", "Kothimbir Vadi", "Special Tea"],
    // Deep orange/amber sunset sky over Pune buildings
    skyGrad: "linear-gradient(180deg, #581c87 0%, #b45309 35%, #ea580c 60%, #fed7aa 100%)",
    skylineTint: "rgba(49, 10, 82, 0.9)",
    sunGlow: "rgba(249, 115, 22, 0.75)",
    sunScale: 1.05
  },
  {
    key: "night",
    time: "9:00 pm",
    title: "Feast Dinner",
    mr: "रात्रीचे जेवण",
    phase: "Hinjawadi IT Park City Lights",
    note: "Royal Maharashtrian feast, paneer gravies, veg Chinese and sweet gulab jamun under city lights.",
    items: ["Veg Chinese", "Special Thali", "Paneer Delights", "Gulab Jamun"],
    // Deep midnight sky with illuminated Pune tech towers
    skyGrad: "linear-gradient(180deg, #020617 0%, #0f172a 45%, #1e1b4b 75%, #0f172a 100%)",
    skylineTint: "rgba(2, 6, 23, 0.95)",
    sunGlow: "rgba(147, 197, 253, 0.45)",
    sunScale: 0.92
  }
];

export default function SunDaypartScroll() {
  const pinTrackRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const track = pinTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;

      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 4 Even Segments: Breakfast (0.00-0.25) -> Lunch (0.25-0.50) -> Snacks (0.50-0.75) -> Dinner (0.75-1.00)
  const segmentFraction = 1 / DAYPARTS.length;
  const activeIndex = Math.min(
    DAYPARTS.length - 1,
    Math.floor(scrollProgress / segmentFraction)
  );
  const currentPart = DAYPARTS[activeIndex];

  // Sun & Moon celestial progression:
  // Daytime (Breakfast, Lunch, Evening Snacks: progress 0.00 to 0.75): Sun rises from 10% to 75%, arches high at noon, sets in evening.
  // Nighttime (Feast Dinner: progress 0.75 to 1.00): Sun sets below the horizon and the glowing silver Moon rises high into the night sky!
  const isNight = activeIndex === 3 || scrollProgress >= 0.72;

  // Daytime Sun trajectory:
  const dayProgress = Math.min(1, scrollProgress / 0.75);
  const sunX = 10 + dayProgress * 76;
  const sunY = dayProgress < 0.95 ? 68 - Math.sin(dayProgress * Math.PI) * 52 : 72 + (dayProgress - 0.95) * 60; // dips below horizon at dusk
  const sunOpacity = Math.max(0, Math.min(1, (0.76 - scrollProgress) / 0.08));

  // Nighttime Moon trajectory:
  // Moon rises from horizon and shines bright in the Hinjawadi midnight sky
  const nightFraction = Math.max(0, Math.min(1, (scrollProgress - 0.70) / 0.30));
  const moonX = 52 + nightFraction * 26;
  const moonY = 75 - Math.sin(nightFraction * Math.PI * 0.75) * 50;
  const moonOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.70) / 0.08));

  const scrollToSegment = (index) => {
    const track = pinTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;
    const targetScroll = trackTop + (index / (DAYPARTS.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <div className="sun-scroll-track" ref={pinTrackRef}>
      {/* Sticky viewport frame that locks in place while user scrolls through the 4 times of day */}
      <div
        className="sun-sticky-stage"
        style={{ background: currentPart.skyGrad }}
      >
        {/* Dynamic Celestial 3D Sun (Active during Day: Breakfast -> Lunch -> Sunset Snacks) */}
        <div
          className="sun-golden-orb"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            transform: `scale(${currentPart.sunScale})`,
            filter: `drop-shadow(0 0 45px ${currentPart.sunGlow})`,
            opacity: sunOpacity,
            visibility: sunOpacity > 0 ? "visible" : "hidden",
            transition: "opacity 0.6s ease",
          }}
        >
          <img
            src="/images/realistic-sun-clean.png"
            alt="Golden 3D Sun"
            className="sun-golden-img"
            draggable="false"
          />
        </div>

        {/* Dynamic Glowing 3D Moon (Rises after Sunset during Feast Dinner 9:00 PM) */}
        <div
          className="moon-silver-orb"
          style={{
            left: `${moonX}%`,
            top: `${moonY}%`,
            opacity: moonOpacity,
            visibility: moonOpacity > 0 ? "visible" : "hidden",
            filter: "drop-shadow(0 0 50px rgba(186, 230, 253, 0.65))",
            transition: "opacity 0.7s ease, filter 0.8s ease",
          }}
        >
          <img
            src="/images/realistic-moon-clean.png"
            alt="Glowing 3D Moon"
            className="moon-silver-img"
            draggable="false"
          />
        </div>

        {/* Pune & Hinjawadi Buildings & Hills Skyline (Color shifts & window lights ignite upon scrolling) */}
        <div
          className="pune-skyline-wrapper"
          style={{ color: currentPart.skylineTint }}
        >
          <PuneSkylineSvg phaseIndex={activeIndex} />
        </div>

        {/* Content Box with High Contrast Editorial Typography */}
        <div className="sun-stage-content">
          {/* Phase Badge */}
          <div className="sun-pill-badge">
            <span className="sun-badge-dot" />
            <span className="sun-badge-time">⏰ {currentPart.time}</span>
            <span className="sun-badge-bullet">✦</span>
            <span className="sun-badge-phase">{currentPart.phase}</span>
          </div>

          {/* Heading + Marathi Title */}
          <div className="sun-heading-row">
            <h2 className="sun-main-title">{currentPart.title}</h2>
            <span lang="mr" className="sun-mr-pill">{currentPart.mr}</span>
          </div>

          <p className="sun-body-copy">{currentPart.note}</p>

          {/* Featured Dishes tags */}
          <div className="sun-dishes-wrap">
            <span className="sun-dishes-sub">Featured at this hour:</span>
            <ul className="sun-dishes-grid">
              {currentPart.items.map((item, idx) => (
                <li
                  key={item}
                  className="sun-dish-chip"
                  style={{ animationDelay: `${idx * 70}ms` }}
                >
                  <span className="sun-dish-pip" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Time Navigation Bar with Segment Indicators */}
          <div className="sun-nav-bar">
            {DAYPARTS.map((part, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={part.key}
                  type="button"
                  className={`sun-nav-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => scrollToSegment(index)}
                  aria-pressed={isActive}
                >
                  <span className="sun-nav-pill-time">{part.time}</span>
                  <span className="sun-nav-pill-title">{part.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
