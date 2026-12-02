"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowUpRight, Info, Phone } from "./Icons";

export default function OrderSection() {
  const { lang, t } = useLang();

  return (
    <section className="section section--line" id="order" aria-labelledby="order-title">
      <div className="shell">
        <Reveal className="section__head section__head--split">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "gu" ? "ઓર્ડર અને બુકિંગ" : "Order & book"}
            </p>
            <h2 className="title" id="order-title">
              {t.order.title}
            </h2>
          </div>
          <p className="lede">{t.order.intro}</p>
        </Reveal>

        <div className="order__grid">
          {data.ordering.map((platform, index) => {
            const logoMap = {
              zomato: "/images/zomato-logo.svg",
              swiggy: "/images/swiggy-logo.svg",
              justdial: "/images/district-logo.svg"
            };
            const iconMap = {
              zomato: "/images/zomato-icon.svg",
              swiggy: "/images/swiggy-icon.svg",
              justdial: "/images/sarvottam-logo.svg"
            };

            return (
              <Reveal as="article" className="order__card" key={platform.id} delay={index * 70}>
                <div className="order__brand-badge">
                  <img
                    src={iconMap[platform.id] || "/images/sarvottam-logo.svg"}
                    alt={`${platform.name} icon`}
                    className="order__platform-icon"
                    width={44}
                    height={44}
                  />
                  {platform.id !== "justdial" && logoMap[platform.id] && (
                    <img
                      src={logoMap[platform.id]}
                      alt={`${platform.name} official logo`}
                      className="order__platform-logo"
                      height={28}
                    />
                  )}
                </div>
                <span className="order__meta">{t.order[`${platform.id}Meta`]}</span>
                <h3 className="order__name">{platform.name}</h3>
                <a
                  className="order__link"
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.order[platform.id]}
                  <ArrowUpRight size={14} />
                  {platform.placeholder && (
                    <span className="sr-only"> — {t.a11y.placeholderLink}</span>
                  )}
                </a>
              </Reveal>
            );
          })}
        </div>

        <div className="order__foot">
          <Reveal className="note order__note">
            <Info size={17} />
            {t.order.placeholderNote}
          </Reveal>
          <a className="btn btn--primary" href={`tel:${data.contact.phone.e164}`}>
            <Phone size={17} />
            {t.order.callInstead}
          </a>
        </div>
      </div>
    </section>
  );
}
