"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";

/** Decorative marquee of the signature menu categories. Duplicated tracks are hidden from AT. */
export default function Ticker() {
  const { lang } = useLang();
  const items = [
    ...data.menu.categories.map((category) => category.name[lang]),
    data.business.pureVeg
      ? lang === "gu"
        ? "૧૦૦% શુદ્ધ શાકાહારી"
        : "100% pure veg"
      : data.business.name,
    lang === "gu" ? "રાજ એમ્પાયર, ગોડાદરા, સુરત" : "Raj Empire, Godadara, Surat",
    lang === "gu" ? "જૈન વાનગીઓ ઉપલબ્ધ" : "Jain options available"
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
