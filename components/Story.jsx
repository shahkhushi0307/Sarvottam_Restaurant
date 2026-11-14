"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";

export default function Story() {
  const { lang, t } = useLang();
  const visual = data.gallery.find((item) => item.src.includes("dining")) ?? data.gallery[0];

  const stats = [
    { value: `${data.business.rating.google} ★`, label: t.facts.rating.label },
    { value: lang === "mr" ? "100% शाकाहारी" : "100% veg", label: t.facts.pureVeg.label },
    { value: data.business.priceRange, label: t.facts.price.label }
  ];

  return (
    <section className="section section--line" id="story" aria-labelledby="story-title">
      <div className="shell story__grid">
        <Reveal className="story__visual">
          <div className="story__frame">
            <img
              src={`/${visual.src}`}
              alt={visual.alt[lang]}
              width={visual.width}
              height={visual.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story__stamp">
            <span className="story__stamp-label">{data.business.name}</span>
            <span className="story__stamp-value">{t.story.stamp}</span>
          </div>
        </Reveal>

        <Reveal className="story__copy" delay={80}>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {lang === "mr" ? "आमची गोष्ट" : "Our story"}
          </p>
          <h2 className="title" id="story-title">
            {t.story.title}
          </h2>
          <p>{t.story.p1}</p>
          <p>{t.story.p2}</p>
          <blockquote className="story__quote">{t.story.quote}</blockquote>

          <div className="story__stats">
            {stats.map((stat) => (
              <div className="story__stat" key={`${stat.value}-${stat.label}`}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <a className="btn btn--ghost" href="#menu">
            {t.story.link}
            <ArrowRight size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
