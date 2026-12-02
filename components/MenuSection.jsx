"use client";

import { useMemo, useRef, useState, useCallback, useEffect } from "react";
import data from "@/lib/data";
import MENU_CATEGORIES_DEFAULT from "@/lib/menu-data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowRight, Check, Info, Sparkle, Star } from "./Icons";
import { usePublicMenu, pricing, OfferBanner } from "./SarvottamAdmin";
import SarvottamExpress from "./SarvottamExpress";

const GRAVY_LABELS = {
  R: { en: "Red", gu: "રેડ", titleEn: "Red Gravy (Tomato-Onion Spiced)", titleGu: "રેડ ગ્રેવી" },
  B: { en: "Brown", gu: "બ્રાઉન", titleEn: "Brown Gravy (Rich Cashew-Masala)", titleGu: "બ્રાઉન ગ્રેવી" },
  G: { en: "Green", gu: "ગ્રીન", titleEn: "Green Gravy (Spinach & Herbs)", titleGu: "ગ્રીન ગ્રેવી" }
};

function getDishTitle(item, lang) {
  if (lang === "gu") {
    return item.gujaratiName || item.name?.gu || item.name_mr || item.name?.en || item.name || "";
  }
  return item.name?.en || item.name || "";
}

function getDishSubtitle(item, lang) {
  if (lang === "gu") {
    return item.name?.en || item.name || "";
  }
  return item.gujaratiName || item.name?.gu || item.name_mr || "";
}

function getDishDesc(item, lang) {
  if (lang === "gu") {
    return item.desc?.gu ?? item.description_gu ?? item.description_mr ?? item.desc?.en ?? "";
  }
  return item.desc?.en ?? item.description ?? "";
}

function getCatName(cat, lang) {
  return lang === "gu" ? cat.name?.gu || cat.name?.en || cat.name : cat.name?.en || cat.name;
}

function filterCategories(categories, query, gravyFilter) {
  const term = String(query ?? "").trim().toLowerCase();
  const hasTerm = term.length > 0;
  const hasGravy = gravyFilter !== "all";
  if (!hasTerm && !hasGravy) return categories;

  return categories
    .map((category) => {
      const catText = `${category.name?.en || ""} ${category.name?.gu || ""}`.toLowerCase();
      const catMatches = hasTerm && catText.includes(term);

      const matched = category.items.filter((item) => {
        if (hasGravy && item.gravy !== gravyFilter) return false;
        if (!hasTerm) return true;
        if (catMatches) return true;
        const haystack = [
          item.name?.en || item.name,
          item.gujaratiName,
          item.name?.gu,
          item.desc?.en,
          item.desc?.gu,
          item.gravy ? GRAVY_LABELS[item.gravy]?.titleEn : ""
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(term);
      });

      if (matched.length > 0) {
        return { ...category, items: matched };
      }
      return null;
    })
    .filter(Boolean);
}

export default function MenuSection() {
  const { lang, t, dishCount } = useLang();
  const { categories: liveCategories, offer, loading } = usePublicMenu();

  const categories = useMemo(() => {
    return liveCategories && liveCategories.length > 0 ? liveCategories : MENU_CATEGORIES_DEFAULT;
  }, [liveCategories]);

  // "all" shows the full printed menu book; or any specific category id
  const [active, setActive] = useState("all");
  const [viewMode, setViewMode] = useState("card"); // "card" | "grid" | "express"
  const [query, setQuery] = useState("");
  const [gravyFilter, setGravyFilter] = useState("all"); // "all" | "R" | "B" | "G"
  const [sortBy, setSortBy] = useState("default");
  const tabRefs = useRef([]);
  const tabListRef = useRef(null);

  const tabItems = useMemo(
    () => [
      {
        id: "all",
        name: { en: "All Menu", gu: "સંપૂર્ણ મેનુ" },
        count: categories.reduce((acc, c) => acc + c.items.length, 0)
      },
      ...categories.map((c) => ({
        id: c.id,
        name: c.name,
        count: c.items.length
      }))
    ],
    [categories]
  );

  useEffect(() => {
    if (active !== "all" && !categories.some((c) => c.id === active)) {
      setActive("all");
    }
  }, [categories, active]);

  const scrollTabIntoView = useCallback((index) => {
    const btn = tabRefs.current[index];
    if (btn && typeof btn.scrollIntoView === "function") {
      btn.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }
  }, []);

  const selectCategory = useCallback(
    (id, index) => {
      setActive(id);
      if (typeof index === "number") scrollTabIntoView(index);
    },
    [scrollTabIntoView]
  );

  const onTabKeyDown = (event, index) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabItems.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabItems.length) % tabItems.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabItems.length - 1;
    tabRefs.current[nextIndex]?.focus();
    selectCategory(tabItems[nextIndex].id, nextIndex);
  };

  const sortItems = useCallback(
    (items) => {
      if (!items || sortBy === "default") return items;
      return [...items].sort((a, b) => {
        const pA = Number(pricing(a, offer).price) || 99999;
        const pB = Number(pricing(b, offer).price) || 99999;
        if (sortBy === "low-to-high") return pA - pB;
        if (sortBy === "high-to-low") return pB - pA;
        return 0;
      });
    },
    [sortBy, offer]
  );

  const visibleCategories = useMemo(() => {
    const base = active === "all" ? categories : categories.filter((c) => c.id === active);
    const filtered = filterCategories(base, query, gravyFilter);
    return filtered.map((cat) => ({
      ...cat,
      items: sortItems(cat.items)
    }));
  }, [categories, active, query, gravyFilter, sortItems]);

  const totalVisibleDishes = useMemo(
    () => visibleCategories.reduce((acc, c) => acc + c.items.length, 0),
    [visibleCategories]
  );

  const clearFilters = () => {
    setQuery("");
    setGravyFilter("all");
    setSortBy("default");
    setActive("all");
  };

  return (
    <section className="section menu" id="menu" aria-labelledby="menu-title">
      <div className="shell">
        <Reveal variant="fade-up" className="section__head section__head--split">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "gu" ? "સત્તાવાર મેનુ" : "Official Menu"}
            </p>
            <h2 className="title heading-underline" id="menu-title">
              {t.menu.title}
            </h2>
          </div>
          <p className="lede">{t.menu.intro}</p>
        </Reveal>

        <OfferBanner offer={offer} lang={lang} />

        {/* View Switcher: Printed Menu Card (Default) | Photo Grid | Sarvottam Express */}
        <div className="menu__view-switch" role="tablist" aria-label="Menu presentation style">
          <button
            type="button"
            className={`menu__view-btn ${viewMode === "card" ? "is-active" : ""}`}
            onClick={() => setViewMode("card")}
            role="tab"
            aria-selected={viewMode === "card"}
          >
            📋 {lang === "gu" ? "મેનુ કાર્ડ" : "Menu Card"}
          </button>
          <button
            type="button"
            className={`menu__view-btn ${viewMode === "grid" ? "is-active" : ""}`}
            onClick={() => setViewMode("grid")}
            role="tab"
            aria-selected={viewMode === "grid"}
          >
            🍱 {lang === "gu" ? "ફોટો વ્યૂ" : "Photo View"}
          </button>
          <button
            type="button"
            className={`menu__view-btn ${viewMode === "express" ? "is-active" : ""}`}
            onClick={() => setViewMode("express")}
            role="tab"
            aria-selected={viewMode === "express"}
          >
            🚂 {lang === "gu" ? "સર્વોત્તમ એક્સપ્રેસ" : "Sarvottam Express"}
          </button>
        </div>

        {viewMode === "express" ? (
          <SarvottamExpress
            categories={categories}
            offer={offer}
            lang={lang}
            onSwitchToGrid={(cat) => {
              setActive(cat.id);
              setViewMode("card");
            }}
          />
        ) : (
          <>
            {/* Search & Quick Filter Bar */}
            <Reveal variant="fade-up" delay={120} className="ask" as="div" style={{ marginTop: "1rem" }}>
              <form
                className="ask__form"
                onSubmit={(e) => e.preventDefault()}
                role="search"
              >
                <Sparkle className="ask__icon" size={19} />
                <label className="sr-only" htmlFor="menu-search">
                  {t.menu.searchLabel}
                </label>
                <input
                  id="menu-search"
                  className="ask__input"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    if (val.trim() && active !== "all") {
                      setActive("all");
                    }
                  }}
                  placeholder={t.menu.searchPlaceholder}
                  autoComplete="off"
                />
                {(query || gravyFilter !== "all" || sortBy !== "default" || active !== "all") && (
                  <button
                    type="button"
                    className="ask__clear"
                    onClick={clearFilters}
                    aria-label={t.menu.clear}
                  >
                    ✕
                  </button>
                )}
              </form>

              <div className="ask__chips">
                {t.menu.chips.map((chip) => {
                  const chipSearchMap = {
                    "પનીર": "Paneer",
                    "કાજુ": "Kaju",
                    "ચાઈનીઝ": "Chinese",
                    "ફિક્સ લંચ": "Lunch",
                    "રોટી": "Roti",
                    "બિરયાની": "Biryani"
                  };
                  const target = chipSearchMap[chip] || chip;
                  return (
                    <button
                      type="button"
                      className={`chip magnetic ${query.toLowerCase() === target.toLowerCase() ? "chip--active" : ""}`}
                      key={chip}
                      onClick={() => {
                        setActive("all");
                        setQuery(query.toLowerCase() === target.toLowerCase() ? "" : target);
                      }}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Category Tabs (Single-Row Scrollable Tablist per Modern Web Guidance) + Sort / Gravy Filter */}
            <div className="menu__controls-bar">
              <div
                ref={tabListRef}
                className="tabs"
                role="tablist"
                aria-label={t.menu.tabsLabel}
              >
                {tabItems.map((item, index) => {
                  const isSelected = item.id === active;
                  return (
                    <button
                      type="button"
                      role="tab"
                      id={`menu-tab-${item.id}`}
                      key={item.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      className="tab"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => selectCategory(item.id, index)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                    >
                      {lang === "gu" ? item.name?.gu || item.name?.en : item.name?.en}
                      <span className="tab__count" aria-hidden="true">
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="menu__controls-sub">
                {/* Gravy Filter Legend from Printed Menu Card */}
                <div className="sr-gravy-bar" role="group" aria-label="Filter by gravy type">
                  <span className="sr-gravy-bar__label">
                    {lang === "gu" ? "ગ્રેવી:" : "Gravy:"}
                  </span>
                  <button
                    type="button"
                    className={`sr-gravy-filter ${gravyFilter === "all" ? "is-active" : ""}`}
                    onClick={() => setGravyFilter("all")}
                  >
                    {lang === "gu" ? "બધી" : "All"}
                  </button>
                  {["R", "B", "G"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      className={`sr-gravy-filter sr-gravy-filter--${code.toLowerCase()} ${gravyFilter === code ? "is-active" : ""}`}
                      onClick={() => {
                        setActive("all");
                        setGravyFilter(gravyFilter === code ? "all" : code);
                      }}
                      title={lang === "gu" ? GRAVY_LABELS[code].titleGu : GRAVY_LABELS[code].titleEn}
                    >
                      <span className="sr-gravy-dot" aria-hidden="true" />
                      ({code}) {lang === "gu" ? GRAVY_LABELS[code].gu : GRAVY_LABELS[code].en}
                    </button>
                  ))}
                </div>

                <div className="menu__sort-group">
                  <span className="menu__sort-label">{lang === "gu" ? "ભાવ:" : "Price:"}</span>
                  <button
                    type="button"
                    className={`menu__sort-btn ${sortBy === "low-to-high" ? "is-active" : ""}`}
                    onClick={() => setSortBy(sortBy === "low-to-high" ? "default" : "low-to-high")}
                  >
                    ↓ {lang === "gu" ? "ઓછો થી વધુ" : "Low to High"}
                  </button>
                  <button
                    type="button"
                    className={`menu__sort-btn ${sortBy === "high-to-low" ? "is-active" : ""}`}
                    onClick={() => setSortBy(sortBy === "high-to-low" ? "default" : "high-to-low")}
                  >
                    ↑ {lang === "gu" ? "વધુ થી ઓછો" : "High to Low"}
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="sr-menu-sheet" style={{ padding: "2rem", textAlign: "center" }}>
                <p style={{ color: "var(--muted)" }}>{t.menu.searching}</p>
              </div>
            ) : visibleCategories.length === 0 ? (
              <div className="sr-menu-sheet sr-menu-empty">
                <p>{t.menu.noResults}</p>
                <button type="button" className="btn btn--ghost btn--sm" onClick={clearFilters}>
                  {t.menu.clear}
                </button>
              </div>
            ) : viewMode === "card" ? (
              /* AUTHENTIC SARVOTTAM PRINTED MENU CARD DESIGN (FROM GOOGLE MAPS) */
              <div
                className="sr-menu-sheet"
                role="tabpanel"
                aria-labelledby={`menu-tab-${active}`}
                tabIndex={0}
              >
                <div className="sr-menu-sheet__crest">
                  <div className="sr-menu-sheet__brand">
                    <img
                      src="/images/sarvottam-logo.svg"
                      alt=""
                      width={42}
                      height={42}
                      aria-hidden="true"
                    />
                    <div>
                      <strong>
                        {lang === "gu" ? data.business.nameGu : data.business.name}
                      </strong>
                      <span>
                        {lang === "gu"
                          ? "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ, સુરત"
                          : "Raj Empire, Godadara Naher Rd, Surat"}
                      </span>
                    </div>
                  </div>
                  <div className="sr-menu-sheet__badges">
                    <span className="sr-menu-badge sr-menu-badge--veg">
                      <span className="veg-indicator-dot" aria-hidden="true" />
                      {lang === "gu" ? "૧૦૦% શુદ્ધ શાકાહારી" : "100% PURE VEG"}
                    </span>
                    <span className="sr-menu-badge sr-menu-badge--gst">
                      {lang === "gu" ? "ભાવ + GST" : "RATE + GST"}
                    </span>
                  </div>
                </div>

                <div className="sr-menu-sections">
                  {visibleCategories.map((cat) => (
                    <article className="sr-menu-cat-card" key={cat.id} id={`menu-cat-${cat.id}`}>
                      <header className="sr-menu-cat-head">
                        <div className="sr-menu-cat-head__en">
                          <h3>{cat.name?.en || cat.name}</h3>
                          <span className="sr-menu-cat-head__count">
                            {cat.items.length} {lang === "gu" ? "વાનગી" : "items"}
                          </span>
                        </div>
                        <span className="sr-menu-cat-head__rate">RATE + GST</span>
                        <span className="sr-menu-cat-head__gu" lang="gu">
                          {cat.name?.gu || ""}
                        </span>
                      </header>

                      {cat.subtitle && (
                        <div className="sr-menu-cat-notice">
                          ⏰ {lang === "gu" ? cat.subtitle.gu : cat.subtitle.en}
                        </div>
                      )}

                      <ul className="sr-menu-rows">
                        {cat.items.map((item, idx) => {
                          const priceInfo = pricing(item, offer);
                          const primary = getDishTitle(item, lang);
                          const secondary = getDishSubtitle(item, lang);
                          const desc = getDishDesc(item, lang);

                          return (
                            <li
                              className={`sr-menu-row ${item.featured ? "is-featured" : ""}`}
                              key={`${cat.id}-${primary}-${idx}`}
                            >
                              <div className="sr-menu-row__main">
                                <span className="sr-menu-row__title-wrap">
                                  <span className="sr-menu-veg-box" aria-hidden="true">
                                    <span className="sr-menu-veg-dot" />
                                  </span>
                                  <span className="sr-menu-row__name">{primary}</span>
                                  {item.gravy && (
                                    <span
                                      className={`sr-gravy-pill sr-gravy-pill--${item.gravy.toLowerCase()}`}
                                      title={lang === "gu" ? GRAVY_LABELS[item.gravy]?.titleGu : GRAVY_LABELS[item.gravy]?.titleEn}
                                    >
                                      ({item.gravy})
                                    </span>
                                  )}
                                  {item.featured && (
                                    <span className="sr-menu-star" title="Guest favourite">
                                      ★
                                    </span>
                                  )}
                                </span>

                                <span className="sr-menu-row__dots" aria-hidden="true" />

                                <span className="sr-menu-row__price">
                                  {priceInfo.isNull ? (
                                    <small>{lang === "gu" ? "કાઉન્ટર પર" : "At counter"}</small>
                                  ) : priceInfo.hasDiscount ? (
                                    <>
                                      <del>₹{priceInfo.originalPrice}</del>{" "}
                                      <strong>₹{priceInfo.price}</strong>
                                    </>
                                  ) : (
                                    <strong>₹{priceInfo.price}</strong>
                                  )}
                                </span>
                              </div>

                              <div className="sr-menu-row__meta">
                                {secondary && secondary !== primary && (
                                  <span className="sr-menu-row__sub" lang={lang === "gu" ? "en" : "gu"}>
                                    {secondary}
                                  </span>
                                )}
                                {desc && <p className="sr-menu-row__desc">{desc}</p>}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  ))}
                </div>

                {/* Printed Menu Card Footnotes */}
                <div className="sr-menu-notes">
                  <div className="sr-menu-notes__title">
                    <Info size={16} />
                    <strong>{lang === "gu" ? "મેનુ કાર્ડની ખાસ નોંધ" : "Menu Card Notes"}</strong>
                  </div>
                  <ul>
                    {data.menu.notes[lang].map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              /* PHOTO CARD GRID VIEW */
              <div
                className="menu__categories"
                role="tabpanel"
                aria-labelledby={`menu-tab-${active}`}
                tabIndex={0}
              >
                {visibleCategories.map((cat) => (
                  <div className="menu__panel menu__panel--active" key={cat.id} style={{ marginBottom: "2.5rem" }}>
                    <div className="menu__category-header">
                      <div className="menu__category-wrapper">
                        <div className="menu__category-badge">
                          <span className="menu__badge-dot" aria-hidden="true" />
                          {getCatName(cat, lang)}
                        </div>
                        <h3 className="menu__category-title">
                          {getCatName(cat, lang)}
                          <span className="menu__category-count">({cat.items.length})</span>
                        </h3>
                      </div>
                    </div>

                    <div className="dishes-grid">
                      {cat.items.map((item, index) => {
                        const priceInfo = pricing(item, offer);
                        const dishTitle = getDishTitle(item, lang);
                        const subtitle = getDishSubtitle(item, lang);
                        const desc = getDishDesc(item, lang);

                        return (
                          <article className="dish hover-lift" key={`${cat.id}-${dishTitle}-${index}`}>
                            <div className="dish__image image-reveal">
                              <img
                                src={item.image || "/images/menu/thali.jpg"}
                                alt={dishTitle}
                                loading="lazy"
                                width="400"
                                height="300"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = "/images/menu/thali.jpg";
                                }}
                              />
                              <div className="dish__image-overlay" />
                              <div className="dish__veg-badge" aria-label="100% Pure Veg" title="100% Pure Veg">
                                <span className="dish__veg-dot" />
                              </div>

                              <div className="dish__price-tag price-tag">
                                {priceInfo.isNull ? (
                                  <span>{lang === "gu" ? "કાઉન્ટર પર ભાવ" : "Ask at counter"}</span>
                                ) : priceInfo.hasDiscount ? (
                                  <div className="dish__price-discounted">
                                    <span className="dish__price-current">₹{priceInfo.price}</span>
                                    <del className="dish__price-old">₹{priceInfo.originalPrice}</del>
                                    <span className="dish__price-badge">
                                      {priceInfo.discountPercent}% OFF
                                    </span>
                                  </div>
                                ) : (
                                  <span>₹{priceInfo.price}</span>
                                )}
                              </div>
                            </div>

                            <div className="dish__body">
                              <div className="dish__top">
                                <h3 className="dish__name">
                                  {dishTitle}{" "}
                                  {item.gravy && (
                                    <span className={`sr-gravy-pill sr-gravy-pill--${item.gravy.toLowerCase()}`}>
                                      ({item.gravy})
                                    </span>
                                  )}
                                </h3>
                                <span className="dish__price">
                                  {priceInfo.isNull ? (
                                    <small style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                                      {lang === "gu" ? "કાઉન્ટર પર" : "At counter"}
                                    </small>
                                  ) : priceInfo.hasDiscount ? (
                                    <>
                                      <del className="dish__price-strike">₹{priceInfo.originalPrice}</del>{" "}
                                      <strong className="dish__price-gold">₹{priceInfo.price}</strong>
                                    </>
                                  ) : (
                                    `₹${priceInfo.price}`
                                  )}
                                </span>
                              </div>

                              {subtitle && subtitle !== dishTitle && (
                                <div className="dish__marathi" lang={lang === "gu" ? "en" : "gu"}>
                                  {subtitle}
                                </div>
                              )}

                              {desc && <p className="dish__desc">{desc}</p>}

                              <div className="dish__foot">
                                <span className="dish__house">
                                  <Check size={12} />
                                  {lang === "gu" ? "શુદ્ધ શાકાહારી · + GST" : "Pure Veg · Rate + GST"}
                                </span>
                                {item.featured && (
                                  <Star size={14} filled className="dish__star" aria-hidden="true" />
                                )}
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="menu__foot">
              <p className="menu__count">{dishCount(totalVisibleDishes)}</p>
              <p className="menu__count">{t.menu.fullMenu}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
