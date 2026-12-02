"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import OpenBadge from "./OpenBadge";
import { Close, MenuIcon, Phone } from "./Icons";

const LINKS = [
  ["menu", "#menu"],
  ["story", "#story"],
  ["reviews", "#reviews"],
  ["gallery", "#gallery"],
  ["visit", "#visit"],
  ["order", "#order"]
];

export default function Header() {
  const { lang, t, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState("");
  const toggleRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const changeLang = (next) => {
    if (next === lang) return;
    setLang(next);
    setAnnounce(data.copy[next].a11y.langChanged);
  };

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="shell header__inner">
        <a
          className="brand"
          href="#top"
          onClick={close}
          aria-label={lang === "gu" ? data.business.nameGu : data.business.name}
        >
          <div className="brand__logo-frame">
            <img
              src="/images/sarvottam-logo.svg"
              alt="The Sarvottam Restaurant Pure Veg Logo"
              className="brand__logo-img"
              width={46}
              height={46}
            />
          </div>
          <span className="brand__text">
            <span className="brand__name">
              {lang === "gu" ? data.business.nameGu : data.business.name}
            </span>
            <span className="brand__sub">
              <span className="veg-indicator-tiny" aria-hidden="true">
                <span className="veg-indicator-dot" />
              </span>
              {lang === "gu" ? "૧૦૦% શુદ્ધ શાકાહારી · ગોડાદરા, સુરત" : "100% Pure Veg · Godadara, Surat"}
            </span>
          </span>
        </a>

        <nav className="header__nav" aria-label={t.navLabel}>
          {LINKS.map(([key, href]) => (
            <a className="header__link" href={href} key={key}>
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <OpenBadge />
          <div className="lang" role="group" aria-label={t.header.language}>
            <button
              type="button"
              className="lang__btn"
              aria-pressed={lang === "en"}
              onClick={() => changeLang("en")}
            >
              {t.header.english}
            </button>
            <button
              type="button"
              className="lang__btn"
              aria-pressed={lang === "gu"}
              onClick={() => changeLang("gu")}
            >
              {t.header.gujarati}
            </button>
          </div>
          <a
            className="btn btn--primary btn--sm btn--call"
            href={`tel:${data.contact.phone.e164}`}
            aria-label={t.header.callLabel}
          >
            <Phone size={16} />
            <span>{t.header.call}</span>
          </a>
          <button
            type="button"
            ref={toggleRef}
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className="header__panel" hidden={!open}>
        {LINKS.map(([key, href]) => (
          <a className="header__link" href={href} key={key} onClick={close}>
            {t.nav[key]}
          </a>
        ))}
        <div className="header__panel-status">
          <OpenBadge />
          <div className="lang" role="group" aria-label={t.header.language}>
            <button
              type="button"
              className="lang__btn"
              aria-pressed={lang === "en"}
              onClick={() => changeLang("en")}
            >
              {t.header.english}
            </button>
            <button
              type="button"
              className="lang__btn"
              aria-pressed={lang === "gu"}
              onClick={() => changeLang("gu")}
            >
              {t.header.gujarati}
            </button>
          </div>
        </div>
        <a
          className="btn btn--primary"
          href={`tel:${data.contact.phone.e164}`}
          onClick={close}
        >
          <Phone size={17} />
          {t.header.callLabel}
        </a>
      </div>

      <div className="sr-only" role="status" aria-live="polite">
        {announce}
      </div>
    </header>
  );
}
