"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import PlateArt from "./PlateArt";
import { ArrowRight, Calendar, Leaf, Phone, Star } from "./Icons";

export default function Hero() {
  const { lang, t } = useLang();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="shell hero__shell">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {t.hero.badge} · Hinjawadi
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__brand" lang="mr">
              {data.business.wordmark}
            </span>
            <span className="hero__brand-en">
              {lang === "mr" ? data.business.nameMr : data.business.name} · Hinjawadi, Pune
            </span>
            <span className="hero__headline">{t.hero.h1}</span>
          </h1>

          <p className="hero__sub">{t.hero.sub}</p>

          <div className="hero__cta">
            <a className="btn btn--primary" href={`tel:${data.contact.phone.e164}`}>
              <Phone size={18} />
              {t.hero.call}
            </a>
            <a className="btn btn--ghost" href="#order">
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
          <div className="hero__ring" aria-hidden="true" />
          <PlateArt label={t.hero.thaliTitle} />

          <div className="hero__chip hero__chip--rating">
            <span className="hero__chip__icon">
              <Star size={17} />
            </span>
            <span>
              {data.business.rating.google} / 5
              <small>
                {data.business.rating.googleReviewCountLabel} Google · {t.facts.rating.label}
              </small>
            </span>
          </div>

          <div className="hero__chip hero__chip--veg">
            <span className="hero__chip__icon">
              <Leaf size={18} />
            </span>
            <span>
              {t.facts.pureVeg.value}
              <small>{t.facts.pureVeg.label}</small>
            </span>
          </div>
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
