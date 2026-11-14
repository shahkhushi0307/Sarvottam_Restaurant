"use client";

import { useRef, useState } from "react";
import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowRight, Check, Info, Sparkle } from "./Icons";

function normalizeResults(entries) {
  return entries.map((entry) =>
    entry.dish
      ? {
          name: entry.dish.name,
          category: entry.dish.categoryName,
          desc: entry.dish.desc,
          sample: Boolean(entry.dish.sample)
        }
      : entry
  );
}

export default function MenuSection() {
  const { lang, t, dishCount } = useLang();
  const categories = data.menu.categories;
  const [active, setActive] = useState(categories[0].id);
  const [announce, setAnnounce] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [status, setStatus] = useState("idle");
  const tabRefs = useRef([]);

  const category = categories.find((item) => item.id === active) ?? categories[0];

  const selectCategory = (next) => {
    setActive(next.id);
    setAnnounce(t.a11y.menuChanged.replace("{category}", next.name[lang]));
  };

  const onTabKeyDown = (event, index) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % categories.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + categories.length) % categories.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = categories.length - 1;
    tabRefs.current[nextIndex]?.focus();
    selectCategory(categories[nextIndex]);
  };

  const runSearch = async (term) => {
    const value = String(term ?? query).trim();
    if (!value) return;
    setQuery(value);
    setStatus("loading");
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "search", query: value, lang })
      });
      if (!response.ok) throw new Error("AI route unavailable");
      const payload = await response.json();
      setResults(Array.isArray(payload.results) ? payload.results : []);
      setStatus("done");
    } catch {
      // The on-device engine is the guaranteed fallback. Load it on demand so it
      // never weighs down first paint.
      const { searchDishes } = await import("@/lib/ai-engine");
      setResults(normalizeResults(searchDishes(value, lang, 6)));
      setStatus("done");
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    runSearch();
  };

  const clearSearch = () => {
    setQuery("");
    setResults(null);
    setStatus("idle");
  };

  return (
    <section className="section menu" id="menu" aria-labelledby="menu-title">
      <div className="shell">
        <Reveal className="section__head section__head--split">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "mr" ? "मेनू" : "The menu"}
            </p>
            <h2 className="title" id="menu-title">
              {t.menu.title}
            </h2>
          </div>
          <p className="lede">{t.menu.intro}</p>
        </Reveal>

        <Reveal className="note" role="note">
          <Info size={17} />
          <span>{t.menu.sampleNote}</span>
        </Reveal>

        <Reveal className="ask" as="div" style={{ marginTop: "1.25rem" }}>
          <form className="ask__form" onSubmit={onSubmit} role="search">
            <Sparkle className="ask__icon" size={19} />
            <label className="sr-only" htmlFor="menu-search">
              {t.menu.searchLabel}
            </label>
            <input
              id="menu-search"
              className="ask__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.menu.searchPlaceholder}
              autoComplete="off"
            />
            <button className="btn btn--primary btn--sm" type="submit">
              {t.menu.ask}
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="ask__chips">
            {t.menu.chips.map((chip) => (
              <button
                type="button"
                className="chip"
                key={chip}
                onClick={() => runSearch(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="ask__results" aria-live="polite" aria-busy={status === "loading"}>
            {status === "idle" && <p className="ask__status">{t.menu.searchHint}</p>}
            {status === "loading" && <p className="ask__status">{t.menu.searching}</p>}
            {status === "done" && results?.length === 0 && (
              <p className="ask__status">{t.menu.noResults}</p>
            )}
            {status === "done" &&
              results?.map((result, index) => (
                <div className="ask__result" key={`${result.name}-${index}`}>
                  <div className="ask__result-name">
                    {typeof result.name === "string" ? result.name : result.name[lang]}
                    <span aria-hidden="true"> ·</span>{" "}
                    <span className="ask__result-meta">
                      {typeof result.category === "string" ? result.category : result.category[lang]}
                    </span>
                  </div>
                  {result.sample && <span className="pill-sample">* {t.menu.sampleBadge}</span>}
                  <p className="ask__result-desc">
                    {typeof result.desc === "string" ? result.desc : result.desc[lang]}
                  </p>
                </div>
              ))}
            {status === "done" && results?.length > 0 && (
              <div>
                <button type="button" className="chip" onClick={clearSearch}>
                  {t.menu.clear}
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div className="tabs" role="tablist" aria-label={t.menu.tabsLabel}>
          {categories.map((item, index) => (
            <button
              type="button"
              role="tab"
              id={`menu-tab-${item.id}`}
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              className="tab"
              aria-selected={item.id === category.id}
              aria-controls={`menu-panel-${item.id}`}
              tabIndex={item.id === category.id ? 0 : -1}
              onClick={() => selectCategory(item)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {item.name[lang]}
              <span className="tab__count" aria-hidden="true">
                {item.items.length}
              </span>
            </button>
          ))}
        </div>

        <div
          className="menu__panel"
          role="tabpanel"
          id={`menu-panel-${category.id}`}
          aria-labelledby={`menu-tab-${category.id}`}
          tabIndex={0}
        >
          <div className="dishes">
            {category.items.map((item, index) => (
              <article className="dish" key={item.name.en}>
                <span className="dish__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="dish__body">
                  <div className="dish__top">
                    <h3 className="dish__name">
                      {item.name[lang]}
                      {item.sample && (
                        <span className="dish__star" aria-hidden="true">
                          {" "}
                          *
                        </span>
                      )}
                    </h3>
                  </div>
                  <p className="dish__desc">{item.desc[lang]}</p>
                  <div className="dish__foot">
                    <span className="dish__price">
                      <span aria-hidden="true">{t.menu.priceShort}</span>
                      <span className="sr-only">{t.menu.priceLabel}</span>
                    </span>
                    {item.sample ? (
                      <span className="pill-sample">* {t.menu.sampleBadge}</span>
                    ) : (
                      <span className="dish__house">
                        <Check size={12} />
                        {t.menu.confirmedBadge}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="menu__foot">
          <p className="menu__count">{dishCount(category.items.length)}</p>
          <p className="menu__count">{t.menu.fullMenu}</p>
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {announce}
        </span>
      </div>
    </section>
  );
}
