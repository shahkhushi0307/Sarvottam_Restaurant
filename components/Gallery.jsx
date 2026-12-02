"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ChevronLeft, ChevronRight, Close, Info } from "./Icons";

function Lightbox({ items, index, onClose, onStep }) {
  const { lang, t } = useLang();
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStep]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption[lang]}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox__btn lightbox__close"
        onClick={onClose}
        aria-label={t.gallery.close}
      >
        <Close size={20} />
      </button>

      <figure className="lightbox__figure">
        <img src={`/${item.src}`} alt={item.alt[lang]} width={item.width} height={item.height} />
        <figcaption className="lightbox__bar">
          <span>{item.caption[lang]}</span>
          <span className="lightbox__nav">
            <button
              type="button"
              className="lightbox__btn"
              onClick={() => onStep(-1)}
              aria-label={t.gallery.prev}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="lightbox__btn"
              onClick={() => onStep(1)}
              aria-label={t.gallery.next}
            >
              <ChevronRight size={20} />
            </button>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Gallery() {
  const { lang, t } = useLang();
  const items = data.gallery;
  const [openIndex, setOpenIndex] = useState(null);
  const triggers = useRef([]);

  const close = useCallback(() => {
    setOpenIndex((current) => {
      if (current !== null) triggers.current[current]?.focus();
      return null;
    });
  }, []);

  const step = useCallback(
    (direction) => {
      setOpenIndex((current) => (current === null ? current : (current + direction + items.length) % items.length));
    },
    [items.length]
  );

  return (
    <section className="section section--line" id="gallery" aria-labelledby="gallery-title">
      <div className="shell">
        <Reveal className="section__head">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {lang === "gu" ? "ફોટો ગેલેરી" : "Gallery"}
          </p>
          <h2 className="title" id="gallery-title">
            {t.gallery.title}
          </h2>
          <p className="lede">{t.gallery.intro}</p>
        </Reveal>

        <div className="gallery__grid">
          {items.map((item, index) => (
            <Reveal
              as="button"
              type="button"
              className="gallery__item"
              key={item.src}
              delay={index * 60}
              ref={(node) => {
                triggers.current[index] = node;
              }}
              onClick={() => setOpenIndex(index)}
              aria-label={`${t.gallery.view}: ${item.caption[lang]}`}
            >
              <img
                src={`/${item.src}`}
                alt={item.alt[lang]}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery__cap">
                <span>{item.caption[lang]}</span>
                <ChevronRight size={17} />
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="note gallery__note" as="p">
          <Info size={17} />
          {t.gallery.note}
        </Reveal>
      </div>

      {openIndex !== null &&
        createPortal(
          <Lightbox items={items} index={openIndex} onClose={close} onStep={step} />,
          document.body
        )}
    </section>
  );
}
