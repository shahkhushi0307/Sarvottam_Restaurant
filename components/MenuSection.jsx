"use client";

import { useMemo, useRef, useState, useCallback, useEffect } from "react";
import data from "@/lib/data";
import MENU_CATEGORIES_DEFAULT from "@/lib/menu-data";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import { ArrowRight, Check, Sparkle, Star } from "./Icons";
import { usePublicMenu, pricing, OfferBanner } from "./BhandaraAdmin";
import BhandaraExpress from "./BhandaraExpress";

function filterItems(categories, query, lang, offer) {
  const term = String(query ?? "").trim().toLowerCase();
  if (!term) return null;

  const haystack = (text) => String(text ?? "").toLowerCase();

  return categories
    .map((category) => {
      const matched = category.items.filter((item) => {
        const nameEn = item.name?.en || item.name || "";
        const nameMr = item.marathiName || item.name?.mr || item.name_mr || nameEn;
        const name = lang === "mr" ? nameMr : nameEn;
        const desc = lang === "mr" ? (item.desc?.mr ?? item.description_mr ?? "") : (item.desc?.en ?? item.description ?? "");
        const cat = lang === "mr" ? (category.name?.mr || category.name) : (category.name?.en || category.name);
        return haystack(name).includes(term) || haystack(desc).includes(term) || haystack(cat).includes(term);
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
  const { categories: liveCategories, offer, loading, isLive } = usePublicMenu();

  const categories = useMemo(() => {
    return liveCategories && liveCategories.length > 0 ? liveCategories : MENU_CATEGORIES_DEFAULT;
  }, [liveCategories]);

  const [active, setActive] = useState(categories[0]?.id || "thali-limited");
  const [viewMode, setViewMode] = useState("express"); // "express" | "grid"
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [searchStatus, setSearchStatus] = useState("idle");
  const [sortBy, setSortBy] = useState("default");
  const tabRefs = useRef([]);

  // Ensure active category is valid when categories update
  useEffect(() => {
    if (!categories.some((c) => c.id === active)) {
      setActive(categories[0]?.id || "thali-limited");
    }
  }, [categories, active]);

  const category = categories.find((item) => item.id === active) ?? categories[0] ?? { id: "all", name: { en: "Menu", mr: "मेनू" }, items: [] };

  const selectCategory = (next) => {
    setActive(next.id);
    setQuery("");
    setResults(null);
    setSearchStatus("idle");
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

  const handleSearch = useCallback((term) => {
    const value = String(term ?? query).trim();
    if (!value) {
      setResults(null);
      setSearchStatus("idle");
      return;
    }
    setViewMode("grid");
    setQuery(value);
    setSearchStatus("searching");
    const matched = filterItems(categories, value, lang, offer);
    setResults(matched);
    setSearchStatus(matched && matched.length > 0 ? "done" : "empty");
  }, [query, lang, categories, offer]);

  
  // Sort items helper
  const sortItems = useCallback((items) => {
    if (!items || sortBy === "default") return items;
    return [...items].sort((a, b) => {
      const pA = Number(pricing(a, offer).price) || 0;
      const pB = Number(pricing(b, offer).price) || 0;
      if (sortBy === "low-to-high") return pA - pB;
      if (sortBy === "high-to-low") return pB - pA;
      return 0;
    });
  }, [sortBy, offer]);

  const clearSearch = () => {
    setQuery("");
    setResults(null);
    setSearchStatus("idle");
  };

  return (
    <section className="section menu" id="menu" aria-labelledby="menu-title">
      <div className="shell">
        <Reveal variant="fade-up" className="section__head section__head--split">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {lang === "mr" ? "मेनू" : "The Menu"}
            </p>
            <h2 className="title heading-underline" id="menu-title">
              {t.menu.title}
            </h2>
          </div>
          <p className="lede">{t.menu.intro}</p>
        </Reveal>

        {/* Site-wide promotion banner */}
        <OfferBanner offer={offer} lang={lang} />

        {/* View Switcher: Bhandara Express Train vs Classic Photo Grid */}
        <div className="menu__view-switch" role="tablist" aria-label="Menu presentation style">
          <button
            type="button"
            className={`menu__view-btn ${viewMode === "express" ? "is-active" : ""}`}
            onClick={() => setViewMode("express")}
            role="tab"
            aria-selected={viewMode === "express"}
          >
            🚂 {lang === "mr" ? "भंडारा एक्सप्रेस" : "Bhandara Express"}
          </button>
          <button
            type="button"
            className={`menu__view-btn ${viewMode === "grid" ? "is-active" : ""}`}
            onClick={() => setViewMode("grid")}
            role="tab"
            aria-selected={viewMode === "grid"}
          >
            🍱 {lang === "mr" ? "फोटो मेनू आणि शोध" : "Photo Grid & Search"}
          </button>
        </div>

        {viewMode === "express" ? (
          <BhandaraExpress
            categories={categories}
            offer={offer}
            lang={lang}
            onSwitchToGrid={(cat) => {
              setActive(cat.id);
              setViewMode("grid");
            }}
          />
        ) : (
          <>
            <Reveal variant="fade-up" delay={150} className="ask" as="div" style={{ marginTop: "1.25rem" }}>
          <form className="ask__form" onSubmit={(e) => { e.preventDefault(); handleSearch(query); }} role="search">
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
                setQuery(e.target.value);
                handleSearch(e.target.value);
              }}
              placeholder={t.menu.searchPlaceholder}
              autoComplete="off"
            />
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => handleSearch(query)}
            >
              {t.menu.ask}
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="ask__clear"
              onClick={clearSearch}
              aria-label={t.menu.clear}
            >
              ✕
            </button>
          </form>

          <div className="ask__chips">
            {categories.map((cat) => (
              <button
                type="button"
                className={`chip magnetic ${cat.id === active ? "chip--active" : ""}`}
                key={cat.id}
                onClick={() => selectCategory(cat)}
              >
                {lang === "mr" ? (cat.name?.mr || cat.name) : (cat.name?.en || cat.name)}
              </button>
            ))}
          </div>

          <div className="ask__results" aria-live="polite" aria-busy={searchStatus === "searching"}>
            {searchStatus === "idle" && <p className="ask__status">{t.menu.searchHint}</p>}
            {searchStatus === "searching" && <p className="ask__status">{t.menu.searching}</p>}
            {searchStatus === "empty" && <p className="ask__status">{t.menu.noResults}</p>}
            {searchStatus === "done" && results?.length > 0 && (
              <>
                {results.map((cat) => (
                  <div className="ask__result-group" key={cat.id}>
                    <p className="ask__result-cat">{lang === "mr" ? (cat.name?.mr || cat.name) : (cat.name?.en || cat.name)}</p>
                    {cat.items.map((item, i) => {
                      const priceInfo = pricing(item, offer);
                      const dishTitle = lang === "mr" ? (item.marathiName || item.name?.mr || item.name_mr) : (item.name?.en || item.name);
                      return (
                        <div className="ask__result" key={`${dishTitle}-${i}`}>
                          {item.image && (
                            <div className="ask__result-thumb">
                              <img
                                src={item.image}
                                alt={dishTitle}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = "/images/menu/thali.jpg";
                                }}
                              />
                            </div>
                          )}
                          <div className="ask__result-details">
                            <div className="ask__result-header">
                              <div className="ask__result-name">
                                {dishTitle}
                                <span aria-hidden="true"> · </span>
                                <span className="ask__result-meta">
                                  {lang === "mr" ? (cat.name?.mr || cat.name) : (cat.name?.en || cat.name)}
                                </span>
                              </div>
                              <span className="ask__result-price">
                                {priceInfo.isNull ? (
                                  <small style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                                    {lang === "mr" ? "काउंटीवर किंमत" : "Price at counter"}
                                  </small>
                                ) : priceInfo.hasDiscount ? (
                                  <>
                                    <del style={{ opacity: 0.6, fontSize: "0.85em", marginRight: "0.35rem" }}>
                                      ₹{priceInfo.originalPrice}
                                    </del>
                                    <strong style={{ color: "var(--marigold)" }}>₹{priceInfo.price}</strong>
                                    <span style={{ fontSize: "0.68rem", background: "#e2762a", color: "#fff", padding: "0.1rem 0.35rem", borderRadius: "4px", marginLeft: "0.3rem" }}>
                                      {priceInfo.discountPercent}% OFF
                                    </span>
                                  </>
                                ) : (
                                  `₹${priceInfo.price}`
                                )}
                              </span>
                            </div>
                            <p className="ask__result-desc">
                              {lang === "mr" ? (item.desc?.mr ?? item.description_mr ?? "") : (item.desc?.en ?? item.description ?? "")}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div>
                  <button type="button" className="chip" onClick={clearSearch}>
                    {t.menu.clear}
                  </button>
                </div>
              </>
            )}
          </div>
        </Reveal>

        
        {/* Category Tabs & Price Sort Controls */}
        <div className="menu__controls-bar">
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
                {lang === "mr" ? (item.name?.mr || item.name) : (item.name?.en || item.name)}
                <span className="tab__count" aria-hidden="true">
                  {item.items.length}
                </span>
              </button>
            ))}
          </div>

          <div className="menu__sort-group">
            <span className="menu__sort-label">{lang === "mr" ? "किंमत:" : "Price:"}</span>
            <button
              type="button"
              className={`menu__sort-btn ${sortBy === "low-to-high" ? "is-active" : ""}`}
              onClick={() => setSortBy(sortBy === "low-to-high" ? "default" : "low-to-high")}
              title="Sort Price: Low to High"
            >
              ↓ {lang === "mr" ? "कमी ते जास्त" : "Low to High"}
            </button>
            <button
              type="button"
              className={`menu__sort-btn ${sortBy === "high-to-low" ? "is-active" : ""}`}
              onClick={() => setSortBy(sortBy === "high-to-low" ? "default" : "high-to-low")}
              title="Sort Price: High to Low"
            >
              ↑ {lang === "mr" ? "जास्त ते कमी" : "High to Low"}
            </button>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="dishes-grid" style={{ marginTop: "2rem" }}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="dish"
                style={{
                  minHeight: "310px",
                  background: "var(--panel)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(255,178,63,0.12)",
                  opacity: 0.65,
                  animation: "bhPulse 1.6s ease-in-out infinite"
                }}
              >
                <div style={{ aspectRatio: "4/3", background: "rgba(255,255,255,0.03)" }} />
                <div style={{ padding: "1.25rem", display: "grid", gap: "0.6rem" }}>
                  <div style={{ height: "18px", width: "65%", background: "rgba(255,255,255,0.08)", borderRadius: "4px" }} />
                  <div style={{ height: "13px", width: "90%", background: "rgba(255,255,255,0.04)", borderRadius: "4px" }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Menu Cards */}
        {!loading && (
          <div className="menu__categories">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`menu__panel ${cat.id === active ? "menu__panel--active" : ""}`}
                id={`menu-panel-${cat.id}`}
                role="tabpanel"
                aria-labelledby={`menu-tab-${cat.id}`}
                tabIndex={0}
                style={{
                  transition: "opacity 0.25s ease-out, transform 0.25s ease-out",
                  display: cat.id === active ? "block" : "none"
                }}
              >
                <Reveal variant="fade-up" delay={100} className="menu__category-header">
                  <div className="menu__category-wrapper">
                    <div className="menu__category-badge">
                      <span className="menu__badge-dot" aria-hidden="true" />
                      {lang === "mr" ? (cat.name?.mr || cat.name) : (cat.name?.en || cat.name)}
                    </div>
                    <h3 className="menu__category-title">
                      {lang === "mr" ? (cat.name?.mr || cat.name) : (cat.name?.en || cat.name)}
                      <span className="menu__category-count">({cat.items.length})</span>
                    </h3>
                    <div className="menu__category-divider" />
                  </div>
                </Reveal>

                {cat.items.length === 0 ? (
                  <div className="menu__empty-state" style={{ padding: "4rem 1rem", textAlign: "center", color: "var(--muted)" }}>
                    <p style={{ fontSize: "1.1rem" }}>
                      {lang === "mr" ? "या श्रेणीत सध्या कोणतेही पदार्थ उपलब्ध नाहीत." : "No dishes currently listed in this category."}
                    </p>
                  </div>
                ) : (
                  <Reveal stagger={80} className="dishes-grid">
                    {cat.items.map((item, index) => {
                      const priceInfo = pricing(item, offer);
                      const dishTitle = lang === "mr" ? (item.marathiName || item.name?.mr || item.name_mr) : (item.name?.en || item.name);
                      const subtitle = lang === "mr" ? (item.name?.en || item.name) : (item.marathiName || item.name?.mr || item.name_mr);

                      return (
                        <article className="dish hover-lift" key={`${dishTitle}-${index}`}>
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

                            {/* Price tag with discount */}
                            <div className="dish__price-tag price-tag">
                              {priceInfo.isNull ? (
                                <span>{lang === "mr" ? "काउंटीवर किंमत" : "Price at counter"}</span>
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
                              <h3 className="dish__name">{dishTitle}</h3>
                              <span className="dish__price">
                                {priceInfo.isNull ? (
                                  <small style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                                    {lang === "mr" ? "काउंटीवर किंमत" : "Price at counter"}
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

                            {subtitle && (
                              <div className="dish__marathi">{subtitle}</div>
                            )}

                            <p className="dish__desc">
                              {lang === "mr" ? (item.desc?.mr ?? item.description_mr ?? "") : (item.desc?.en ?? item.description ?? "")}
                            </p>

                            <div className="dish__foot">
                              {item.sample && !isLive ? (
                                <span className="pill-sample">* {t.menu.sampleBadge}</span>
                              ) : (
                                <span className="dish__house">
                                  <Check size={12} />
                                  {lang === "mr" ? "खास रेसिपी" : "Confirmed Recipe"}
                                </span>
                              )}
                              <Star size={14} filled className="dish__star" aria-hidden="true" />
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </Reveal>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="menu__foot">
          <p className="menu__count">{dishCount(category.items.length)}</p>
          <p className="menu__count">{t.menu.fullMenu}</p>
        </div>
      </>
    )}
      </div>
    </section>
  );
}
