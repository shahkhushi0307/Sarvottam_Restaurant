"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import PlateArt from "./PlateArt";
import { ArrowRight, Calendar, Leaf, Phone, Star } from "./Icons";
import { MarigoldPetals } from "./BhandaraLanding";

const Thali3D = dynamic(() => import("./Thali3D"), {
  ssr: false
});

export default function Hero() {
  const { lang, t } = useLang();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <MarigoldPetals />
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="shell hero__shell">
        <div className="hero__copy">
          <div className="hero__crest">
            <div className="hero__crest-logo">
              <img
                src="/images/logo.png"
                alt="Bhandara Pure Veg Restaurant"
                className="hero__crest-img"
                width={68}
                height={68}
              />
            </div>
            <div className="hero__crest-meta">
              <div className="eyebrow" style={{ margin: 0 }}>
                <span className="eyebrow__dot" aria-hidden="true" />
                {t.hero.badge} · Hinjawadi Phase 1
              </div>
              <div className="hero__crest-sub">
                <span className="veg-indicator-tiny" aria-hidden="true">
                  <span className="veg-indicator-dot" />
                </span>
                <span>{lang === "mr" ? "प्युअर व्हेज रेस्टॉरंट" : "Pure Veg Restaurant"}</span>
                <span className="hero__crest-bullet">✦</span>
                <span className="hero__crest-rating">4.1 ★ Google (180+ Reviews)</span>
              </div>
            </div>
          </div>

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
          {mounted ? <Thali3D className="thali-stage" /> : <PlateArt label={t.hero.thaliTitle} />}

          <a
            className="hero__chip hero__chip--rating"
            href={data.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Read 180+ Google reviews"
          >
            <span className="hero__chip__icon">
              <Star size={17} />
            </span>
            <span>
              {data.business.rating.google} / 5
              <small>
                {data.business.rating.googleReviewCountLabel} Google Reviews · Hinjawadi
              </small>
            </span>
          </a>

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
