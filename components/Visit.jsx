"use client";

import { useEffect, useState } from "react";
import data from "@/lib/data";
import { istNow } from "@/lib/hours";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import OpenBadge from "./OpenBadge";
import { ArrowUpRight, Clock, MapPin, Phone, WhatsApp } from "./Icons";

const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${data.business.name}, ${data.location.full}`
)}`;

const whatsappHref = `https://wa.me/${data.contact.whatsapp.number}?text=${encodeURIComponent(
  "Namaste The Sarvottam Restaurant! I would like to ask about a table / order."
)}`;

export default function Visit() {
  const { lang, t } = useLang();
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(istNow().dayIndex);
  }, []);

  return (
    <section className="section section--line" id="visit" aria-labelledby="visit-title">
      <div className="shell">
        <Reveal className="section__head">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {lang === "gu" ? "મુલાકાત લો" : "Visit"}
          </p>
          <h2 className="title" id="visit-title">
            {t.visit.title}
          </h2>
          <p className="lede">{t.visit.intro}</p>
          <div>
            <OpenBadge />
          </div>
        </Reveal>

        <div className="visit__grid">
          <Reveal className="card" delay={70}>
            <h3 className="card__title">
              <MapPin size={16} />
              {t.visit.addressLabel}
            </h3>
            <div className="visit__address">
              <p>{data.location.full}</p>
              {data.contact.alternatePhones?.length > 0 && (
                <p style={{ fontSize: "0.86rem", color: "var(--muted)", marginTop: "0.45rem" }}>
                  {lang === "gu" ? "મેનેજમેન્ટ સંપર્ક: " : "Management: "}
                  {data.contact.alternatePhones.map((p, idx) => (
                    <span key={p.e164}>
                      {idx > 0 ? " · " : ""}
                      <a href={`tel:${p.e164}`} style={{ color: "inherit", textDecoration: "underline" }}>
                        {p.name} ({p.display})
                      </a>
                    </span>
                  ))}
                </p>
              )}
              <div className="visit__actions">
                <a
                  className="btn btn--primary btn--sm"
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.visit.directions}
                  <ArrowUpRight size={15} />
                </a>
                <a className="btn btn--ghost btn--sm" href={`tel:${data.contact.phone.e164}`}>
                  <Phone size={15} />
                  {t.visit.call}
                </a>
                <a
                  className="btn btn--ghost btn--sm"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp size={16} />
                  {t.visit.whatsapp}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="card" delay={120}>
            <h3 className="card__title">
              <Clock size={16} />
              {t.visit.hoursTitle}
            </h3>
            <ul className="hours">
              {data.hours.days.map((day, index) => (
                <li
                  className={`hours__row${today === index ? " is-today" : ""}`}
                  key={day.key}
                >
                  <span className="hours__day">
                    {day[lang]}
                    {today === index && <span className="hours__today">{t.visit.today}</span>}
                  </span>
                  <span className="hours__time" suppressHydrationWarning>
                    {data.hours.display[lang]}
                  </span>
                </li>
              ))}
            </ul>
            <p className="hours__note">{t.visit.hoursNote}</p>
          </Reveal>

          <Reveal className="map" delay={150}>
            <iframe
              src={data.location.mapEmbedUrl}
              title={t.visit.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="map__note">{t.visit.mapNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
