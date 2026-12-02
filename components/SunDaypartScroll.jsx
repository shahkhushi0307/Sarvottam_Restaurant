"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "./LanguageProvider";

/* ---- Content & Time Periods for The Sarvottam Restaurant, Surat ---- */
const PERIODS = [
  {
    at: 11.5,
    name: "Fix Lunch",
    gu: "બપોરનું ફિક્સ લંચ",
    time: "11:00 am – 3:00 pm",
    tag: { en: "Godadara Afternoon Thali", gu: "ગોડાદરા બપોરનું ભોજન" },
    copy: {
      en: "Golden (₹210) and Silver (₹180) Fix Lunch thalis served fresh with paneer sabji, veg sabji, dal fry, rice, roasted papad, roti, sweet and buttermilk.",
      gu: "બપોરે ૧૧ થી ૩ સુધી ગોલ્ડન (₹210) અને સિલ્વર (₹180) ફિક્સ લંચ થાળી — પનીર, વેજ સબ્જી, દાલ ફ્રાય, રાઈસ, રોટી, પાપડ, મીઠાઈ અને છાશ સાથે."
    },
    dishes: ["Golden Lunch ₹210", "Silver Lunch ₹180", "Butter Milk ₹30", "Dal Tadka ₹100"],
    image: "/images/daypart/daypart-lunch.jpg",
    landmark: { en: "Raj Empire · Afternoon Thali Service", gu: "રાજ એમ્પાયર · બપોરની થાળી સેવા" }
  },
  {
    at: 18.5,
    name: "Starters & Soups",
    gu: "સાંજના સ્ટાર્ટર અને સુપ",
    time: "6:30 pm",
    tag: { en: "Evening Tandoori & Chinese", gu: "સાંજની શરૂઆત સુપ અને સ્ટાર્ટરથી" },
    copy: {
      en: "Kick off the evening with steaming Manchow Soup, smoky Paneer Tikka Dry, Paneer Chilly Dry or crispy Veg. Manchurian straight from the wok.",
      gu: "સાંજે ૬:૩૦ વાગ્યે ગરમાગરમ મન્ચાઉ સુપ, તંદુરી પનીર ટિક્કા, પનીર ચીલ્લી ડ્રાય અથવા ક્રિસ્પી વેજ. મન્ચુરીયનનો સ્વાદ માણો."
    },
    dishes: ["Manchow Soup ₹99", "Paneer Tikka Dry ₹250", "Paneer Chilly Dry ₹210", "Veg Manchurian ₹145"],
    image: "/images/daypart/daypart-snacks.jpg",
    landmark: { en: "Godadara Naher Rd · Fresh Tandoor & Wok", gu: "ગોડાદરા નહેર રોડ · તાજું તંદુર અને ચાઈનીઝ" }
  },
  {
    at: 20.5,
    name: "Punjabi & Kaju Feast",
    gu: "પંજાબી અને કાજુ ખજાના ડિનર",
    time: "8:30 pm",
    tag: { en: "Signature Family Dinner", gu: "ફેમિલી ડિનર સ્પેશિયલ" },
    copy: {
      en: "Gather the family for Sp. Paneer Sarvottam, Sp. Kaju Cheese Masala, Kaju Curry, Garlic Naan and Dum Handi Biryani with Red, Brown or Green gravies.",
      gu: "પરિવાર સાથે સ્પે. પનીર સર્વોત્તમ, સ્પે. કાજુ ચીઝ મસાલા, કાજુ કરી, ગાર્લિક નાન અને દમ હાંડી બિરયાનીની શાહી મહેફિલ."
    },
    dishes: ["Sp. Paneer Sarvottam ₹250", "Sp. Kaju Cheese Masala ₹280", "Butter Naan ₹40", "Veg Dum Handi Biryani ₹170"],
    image: "/images/daypart/daypart-dinner.jpg",
    landmark: { en: "Maharana Pratap Chowk · Family Dining", gu: "મહારાણા પ્રતાપ ચોક · ફેમિલી ડાઈનિંગ" }
  },
  {
    at: 22.2,
    name: "Sweets & Celebrations",
    gu: "મીઠાઈ અને પાર્ટી ઉજવણી",
    time: "10:00 pm – 11:00 pm",
    tag: { en: "Desserts & Banquet Hall", gu: "મીઠાઈ, આઈસ્ક્રીમ અને પાર્ટી હોલ" },
    copy: {
      en: "End dinner sweet with warm Gulab Jamun, Kesar Pista or American Nuts ice cream — or celebrate birthdays and anniversaries in our 40+ guest party space.",
      gu: "ભોજનના અંતે ગરમ ગુલાબ જાંબુ, કેસર પિસ્તા આઈસ્ક્રીમ માણો — અને ૪૦+ વ્યક્તિઓ માટે બર્થડે-એનિવર્સરી પાર્ટીનું આયોજન કરો."
    },
    dishes: ["Gulab Jamun ₹30", "Kesar Pista ₹65", "American Nuts ₹65", "Party Booking (40+ Guests)"],
    image: "/images/daypart/daypart-breakfast.jpg",
    landmark: { en: "The Sarvottam Party Hall · Surat", gu: "ધ સર્વોત્તમ પાર્ટી હોલ · સુરત" }
  }
];

const HMIN = 11.0;
const HMAX = 23.0;

function periodAt(h) {
  if (h < 15.0) return 0;
  if (h < 19.5) return 1;
  if (h < 21.5) return 2;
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
        const h = HMIN + prog * (HMAX - HMIN);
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
      aria-label="Through the dining hours at The Sarvottam Restaurant in Surat"
    >
      <div className="sun-3d-sticky-stage" ref={stageRef}>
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

        <div className="sun-3d-ui-panel" aria-live="polite">
          <div className="sun-3d-tag">
            <span className="sun-3d-dot" />
            <span>
              {currentPeriod.time} · {lang === "gu" ? currentPeriod.tag.gu : currentPeriod.tag.en}
            </span>
          </div>

          <h2 className="sun-3d-heading">
            <span>{currentPeriod.name}</span>
            <small lang="gu">{currentPeriod.gu}</small>
          </h2>

          <div className="sun-3d-landmark-pill">
            📍 {lang === "gu" ? currentPeriod.landmark.gu : currentPeriod.landmark.en}
          </div>

          <p className="sun-3d-desc">
            {lang === "gu" ? currentPeriod.copy.gu : currentPeriod.copy.en}
          </p>

          <div className="sun-3d-dishes-wrap">
            <div className="sun-3d-dishes-header">
              {lang === "gu" ? "આ સમયની ખાસ વાનગીઓ:" : "Featured at this hour:"}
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

        <div className="sun-3d-scroll-hint">
          <span>↓ {lang === "gu" ? "સમય બદલવા સ્ક્રોલ કરો" : "Scroll to move time"}</span>
        </div>
      </div>
    </section>
  );
}
