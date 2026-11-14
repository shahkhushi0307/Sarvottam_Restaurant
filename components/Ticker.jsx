"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";

/** Decorative marquee of the signature dishes. Duplicated tracks are hidden from AT. */
export default function Ticker() {
  const { lang } = useLang();
  const items = [
    ...data.menu.categories.map((category) => category.name[lang]),
    data.business.pureVeg ? (lang === "mr" ? "100% शुद्ध शाकाहारी" : "100% pure veg") : "Bhandara",
    lang === "mr" ? "हिंजवडी फेज १" : "Hinjawadi Phase 1",
    lang === "mr" ? "रोज खुले" : "Open every day"
  ];

  const group = (key) => (
    <div className="ticker__group" key={key}>
      {items.map((item) => (
        <span className="ticker__item" key={`${key}-${item}`}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {group(0)}
        {group(1)}
      </div>
    </div>
  );
}
