"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "./LanguageProvider";

/* ---- Content & Time Periods ---- */
const PERIODS = [
  {
    at: 8.4,
    name: "Breakfast",
    mr: "न्याहारी",
    time: "7:30 am",
    tag: { en: "Hinjawadi Morning Dawn", mr: "हिंजवडी सकाळची पहाट" },
    copy: {
      en: "Piping hot kanda poha, soft upma and aromatic masala chai as Pune wakes up to fresh mountain air.",
      mr: "सकाळच्या कोवळ्या उन्हात गरमागरम कांदा पोहे, मऊ उपमा आणि वाफाळलेला सुगंधी मसाला चहा."
    },
    dishes: ["Kanda Poha", "Upma", "Sabudana Khichdi", "Masala Chai"],
    image: "/images/daypart/daypart-breakfast.jpg",
    landmark: { en: "Sinhagad Fort Sunrise · Poha & Chai", mr: "सिंहगड किल्ला · कांदा पोहे व चहा" }
  },
  {
    at: 13,
    name: "Thali Lunch",
    mr: "दुपारचे जेवण",
    time: "12:00 pm",
    tag: { en: "Clear Sunny Afternoon", mr: "भरदुपारची अस्सल थाळी" },
    copy: {
      en: "Unlimited authentic Maharashtrian thali with puran poli, varan bhat and seasonal bhaji.",
      mr: "अमर्यादित अस्सल महाराष्ट्रीयन थाळी, गरमागरम पुरणपोळी, वरण-भात आणि ताज्या भाज्या."
    },
    dishes: ["Maharashtrian Thali", "Puran Poli", "North Indian", "South Indian"],
    image: "/images/daypart/daypart-lunch.jpg",
    landmark: { en: "Shaniwar Wada · Royal Maharashtrian Thali", mr: "शनिवार वाडा · अस्सल पुणेरी थाळी" }
  },
  {
    at: 17.7,
    name: "Chai & Snacks",
    mr: "चहा आणि चाट",
    time: "5:00 pm",
    tag: { en: "Pune Golden Sunset Hour", mr: "पुणेरी सोनेरी संध्याकाळ" },
    copy: {
      en: "Crispy hot vada pav, kothimbir vadi and cutting chai as IT employees pack up for the day.",
      mr: "कुरकुरीत वडापाव, कोथिंबीर वडी आणि गरमागरम कटिंग चहा – आयटी कर्मचाऱ्यांची आवडती संध्याकाळ."
    },
    dishes: ["Mumbai Vada Pav", "Street Food", "Kothimbir Vadi", "Special Tea"],
    image: "/images/daypart/daypart-snacks.jpg",
    landmark: { en: "Parvati Hill Sunset · Vada Pav & Chai", mr: "पार्वती टेकडी · गरमागरम वडापाव व चहा" }
  },
  {
    at: 21.6,
    name: "Feast Dinner",
    mr: "रात्रीचे जेवण",
    time: "9:00 pm",
    tag: { en: "Hinjawadi IT Park City Lights", mr: "हिंजवडी नाईट सिटी लाईट्स" },
    copy: {
      en: "Royal Maharashtrian feast, paneer gravies, veg Chinese and sweet gulab jamun under festive lights.",
      mr: "शाही महाराष्ट्रीयन मेजवानी, पनीर ग्रेव्हीज, व्हेज चायनीज आणि गरमागरम गुलाबजाम."
    },
    dishes: ["Veg Chinese", "Special Thali", "Paneer Delights", "Gulab Jamun"],
    image: "/images/daypart/daypart-dinner.jpg",
    landmark: { en: "Dagdusheth Ganpati Night · Royal Feast", mr: "दगडूशेठ गणपती · महा मेजवानी व गुलाबजाम" }
  }
];

const HMIN = 7.5;
const HMAX = 23.5;

function periodAt(h) {
  if (h < 11) return 0;
  if (h < 16.2) return 1;
  if (h < 19.6) return 2;
  return 3;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

export default function SunDaypartScroll() {
  const { lang } = useLang();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const [activePeriod, setActivePeriod] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentHour, setCurrentHour] = useState(HMIN);

  // Scroll to a specific time period
  const scrollToPeriod = useCallback((index) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const targetH = PERIODS[index].at;
    const rect = sec.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const progressFrac = (targetH - HMIN) / (HMAX - HMIN);
    const targetScroll = top + progressFrac * (rect.height - window.innerHeight);

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth"
    });
  }, []);

  // Smooth Scroll-Driven Time Progression
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    let rafId;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const r = sec.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        if (total <= 0) return;
        const prog = clamp(-r.top / total);
        setScrollProgress(prog);
        const h = HMIN + prog * (HMAX - HMIN);
        setCurrentHour(h);
        setActivePeriod(periodAt(h));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const currentPeriod = PERIODS[activePeriod];

  return (
    <section
      className="sun-3d-section"
      id="day"
      ref={sectionRef}
      aria-label="A Day at Bhandara, from sunrise to night across Pune"
    >
      <div className="sun-3d-sticky-stage" ref={stageRef}>
        {/* Full-Bleed Photographic Backgrounds (Seamless Crossfade with Dayparts) */}
        <div className="sun-3d-bg-layers" aria-hidden="true">
          {PERIODS.map((period, index) => {
            const isCurrent = activePeriod === index;
            return (
              <div
                key={period.name}
                className={`sun-3d-bg-slide ${isCurrent ? "is-active" : ""}`}
              >
                <img
                  src={period.image}
                  alt={period.name}
                  className="sun-3d-bg-img"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            );
          })}
          <div className="sun-3d-bg-scrim" />
        </div>

        {/* Unified Editorial & Timeline Panel */}
        <div className="sun-3d-ui-panel" aria-live="polite">
          <div className="sun-3d-tag">
            <span className="sun-3d-dot" />
            <span>
              {currentPeriod.time} · {lang === "mr" ? currentPeriod.tag.mr : currentPeriod.tag.en}
            </span>
          </div>

          <h2 className="sun-3d-heading">
            <span>{currentPeriod.name}</span>
            <small lang="mr">{currentPeriod.mr}</small>
          </h2>

          <div className="sun-3d-landmark-pill">
            📍 {lang === "mr" ? currentPeriod.landmark.mr : currentPeriod.landmark.en}
          </div>

          <p className="sun-3d-desc">
            {lang === "mr" ? currentPeriod.copy.mr : currentPeriod.copy.en}
          </p>

          <div className="sun-3d-dishes-wrap">
            <div className="sun-3d-dishes-header">
              {lang === "mr" ? "या वेळेचे खास पदार्थ:" : "Featured at this hour:"}
            </div>

            <ul className="sun-3d-dishes-list">
              {currentPeriod.dishes.map((dish) => (
                <li key={dish}>
                  <span className="sun-3d-veg-dot" />
                  <span>{dish}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sun-3d-nav-divider" />

          {/* Timeline Stops - Aligned with Content */}
          <nav className="sun-3d-nav-track" aria-label="Time of day">
            <div className="sun-3d-stops">
              {PERIODS.map((period, index) => {
                const isSelected = activePeriod === index;
                return (
                  <button
                    key={period.name}
                    type="button"
                    className={`sun-3d-stop-btn ${isSelected ? "is-active" : ""}`}
                    onClick={() => scrollToPeriod(index)}
                    aria-pressed={isSelected}
                  >
                    <span className="sun-3d-stop-time">{period.time}</span>
                    <b className="sun-3d-stop-title">{period.name}</b>
                    <span className="sun-3d-stop-bar" />
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Scroll Prompt Badge */}
        <div className="sun-3d-scroll-hint">
          <span>↓ {lang === "mr" ? "वेळ बदलण्यासाठी स्क्रोल करा" : "Scroll to move time"}</span>
        </div>
      </div>
    </section>
  );
}
