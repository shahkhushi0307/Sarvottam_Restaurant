"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import { ArrowRight, Calendar, Phone } from "./Icons";
import InteractiveThali from "./InteractiveThali";

export default function Hero() {
  const { lang, t } = useLang();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="shell hero__shell">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            <span className="hero__brand" lang="gu">
              {data.business.wordmark}
            </span>
            <span className="hero__brand-en">
              {lang === "gu" ? data.business.nameGu : data.business.name} ·{" "}
              {lang === "gu" ? "ગોડાદરા, સુરત" : "Godadara, Surat"}
            </span>
            <span className="hero__headline">{t.hero.h1}</span>
          </h1>

          <p className="hero__sub">{t.hero.sub}</p>

          <div className="hero__cta">
            <a className="btn btn--primary" href={`tel:${data.contact.phone.e164}`}>
              <Phone size={18} />
              {t.hero.call}
            </a>
            <a className="btn btn--ghost" href="#menu">
              {t.hero.order}
              <ArrowRight size={17} />
            </a>
          </div>

          <p className="hero__since">
            <Calendar size={15} />
            {t.hero.since}
          </p>
        </div>

        <div className="hero__art">
          <InteractiveThali />
        </div>
      </div>
    </section>
  );
}

export function Facts() {
  const { lang, t } = useLang();

  const rows = [
    { value: t.facts.pureVeg.value, label: t.facts.pureVeg.label },
    { value: t.facts.opened.value, label: t.facts.opened.label },
    { value: data.business.priceRange, label: t.facts.price.label },
    {
      value: `${data.business.rating.google} ★`,
      label: t.facts.rating.label
    },
    { value: data.hours.display[lang], label: t.facts.hours.label }
  ];

  return (
    <section className="facts" aria-label={t.facts.label}>
      <div className="shell">
        <ul className="facts__grid">
          {rows.map((row) => (
            <li className="fact" key={`${row.value}-${row.label}`}>
              <span className="fact__value">{row.value}</span>
              <span className="fact__label">{row.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
