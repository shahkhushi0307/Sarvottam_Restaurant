"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import OpenBadge from "./OpenBadge";
import {
  ArrowUp,
  Facebook,
  Google,
  Instagram,
  MapPin,
  Phone,
  WhatsApp
} from "./Icons";

const LINKS = [
  ["menu", "#menu"],
  ["story", "#story"],
  ["reviews", "#reviews"],
  ["gallery", "#gallery"],
  ["visit", "#visit"],
  ["order", "#order"]
];

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  googleMaps: Google
};

export default function Footer() {
  const { lang, t } = useLang();

  return (
    <footer className="footer">
      <span className="footer__watermark" aria-hidden="true">
        {data.business.wordmark}
      </span>

      <div className="shell">
        <div className="footer__inner">
          <div className="footer__brand">
            <div className="footer__brand-head">
              <img
                src="/images/sarvottam-logo.svg"
                alt="The Sarvottam Restaurant Pure Veg Logo"
                className="footer__logo-img"
                width={56}
                height={56}
              />
              <div>
                <p className="footer__wordmark" lang={lang === "gu" ? "gu" : "en"}>
                  {lang === "gu" ? data.business.nameGu : data.business.name}
                </p>
                <div className="footer__badge-row">
                  <span className="veg-indicator-tiny" aria-hidden="true">
                    <span className="veg-indicator-dot" />
                  </span>
                  <span className="footer__pureveg-text">
                    {lang === "gu" ? "૧૦૦% શુદ્ધ શાકાહારી · ગોડાદરા, સુરત" : "100% Pure Veg · Godadara, Surat"}
                  </span>
                </div>
              </div>
            </div>
            <p>{t.footer.blurb}</p>
            <OpenBadge />
          </div>

          <nav className="footer__col" aria-label={t.footer.quickLinks}>
            <h2 className="footer__heading">{t.footer.quickLinks}</h2>
            {LINKS.map(([key, href]) => (
              <a className="footer__link" href={href} key={key}>
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">{t.footer.contact}</h2>
            <a className="footer__link" href={`tel:${data.contact.phone.e164}`}>
              <Phone size={14} /> {data.contact.phone.display}
            </a>
            <a
              className="footer__link"
              href={`https://wa.me/${data.contact.whatsapp.number}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={14} /> {data.contact.whatsapp.display}
            </a>
            <span className="footer__small">
              <MapPin size={14} /> {data.location.line1}, {data.location.locality}{" "}
              {data.location.postalCode}
            </span>
          </div>

          <div className="footer__col footer__col--follow">
            <h2 className="footer__heading">{t.footer.follow}</h2>
            {data.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] ?? Google;
              return (
                <a
                  className="footer__link"
                  href={social.url}
                  key={social.id}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={15} /> {social.name}
                  {social.placeholder && (
                    <span className="sr-only"> — {t.a11y.placeholderLink}</span>
                  )}
                </a>
              );
            })}
            <span className="footer__small">{t.footer.socialPending}</span>
          </div>
        </div>

        <div className="footer__bar">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.madeNote}</span>
          <a className="footer__top" href="#top">
            <ArrowUp size={15} />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
