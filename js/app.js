/*
  Bhandara Restaurant — front-end
  Vanilla JS, no build step. Renders the page from data/site.js.
  Sections are rendered as HTML strings; all values from the data file are
  escaped before insertion.
*/
(function () {
  "use strict";

  var data = window.SITE_DATA;

  if (!data || !data.business) {
    var main = document.getElementById("main");
    if (main) {
      main.innerHTML =
        '<div class="wrap" style="padding:80px 0"><h1>Bhandara Restaurant</h1>' +
        "<p>The site data could not be loaded. Please check data/site.js.</p></div>";
    }
    return;
  }

  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var state = {
    lang: readLanguage(),
    menuCategory: data.menu.categories[0].id,
    navOpen: false
  };

  var spyObserver = null;
  var lastScrollY = 0;
  var reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  /* ---------- helpers ---------- */
  var ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return ESCAPES[ch];
    });
  }

  function pick(value) {
    if (value && typeof value === "object") {
      return value[state.lang] || value.en || "";
    }
    return value;
  }

  function copy() {
    return data.copy[state.lang];
  }

  function otherLang() {
    return state.lang === "en" ? "mr" : "en";
  }

  function telHref() {
    return "tel:" + data.contact.phone.e164;
  }

  function whatsappHref() {
    return "https://wa.me/" + data.contact.whatsapp.number;
  }

  function directionsHref() {
    return (
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(data.location.full)
    );
  }

  function safeHref(url) {
    try {
      var parsed = new URL(url, window.location.href);
      if (["http:", "https:", "tel:", "mailto:"].indexOf(parsed.protocol) !== -1) {
        return url;
      }
    } catch (error) {
      /* fall through */
    }
    return "#";
  }

  function readLanguage() {
    try {
      var stored = window.localStorage.getItem("bhandara-language");
      if (stored === "en" || stored === "mr") {
        return stored;
      }
    } catch (error) {
      /* localStorage may be unavailable in private mode */
    }
    return "en";
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem("bhandara-language", lang);
    } catch (error) {
      /* ignore */
    }
  }

  function announce(message) {
    var region = document.getElementById("live-region");
    if (region) {
      region.textContent = "";
      window.setTimeout(function () {
        region.textContent = message;
      }, 60);
    }
  }

  function toMinutes(hhmm) {
    var parts = String(hhmm).split(":");
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }

  function kolkataNow() {
    var formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: data.hours.timezone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    var parts = {};
    formatter.formatToParts(new Date()).forEach(function (part) {
      parts[part.type] = part.value;
    });
    return {
      weekday: parts.weekday,
      minutes: parseInt(parts.hour, 10) * 60 + parseInt(parts.minute, 10)
    };
  }

  function openingState() {
    var now = kolkataNow();
    var opens = toMinutes(data.hours.opens);
    var closes = toMinutes(data.hours.closes);
    var isOpen;
    if (closes > opens) {
      isOpen = now.minutes >= opens && now.minutes < closes;
    } else {
      isOpen = now.minutes >= opens || now.minutes < closes;
    }
    return { isOpen: isOpen, weekday: now.weekday };
  }

  function statusText() {
    var c = copy();
    var open = openingState().isOpen;
    if (open) {
      return c.open.openNow + " · " + c.open.closesAt.replace("{time}", c.open.closeTime);
    }
    return c.open.closed + " · " + c.open.opensAt.replace("{time}", c.open.openTime);
  }

  function updateOpenBadges() {
    var c = copy();
    var open = openingState().isOpen;
    var text = statusText();
    $$("[data-open-badge]").forEach(function (badge) {
      badge.classList.toggle("is-open", open);
      badge.classList.toggle("is-closed", !open);
      badge.innerHTML =
        '<span class="status__dot" aria-hidden="true"></span><span>' + esc(text) + "</span>";
      badge.setAttribute("aria-label", c.open.statusLabel + ": " + text);
    });
  }

  function todayIndex() {
    var map = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
    return map[openingState().weekday];
  }

  /* ---------- icons ---------- */
  var icons = {
    mark:
      '<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">' +
      '<circle cx="20" cy="20" r="17.5" stroke="currentColor" stroke-width="1.6"/>' +
      '<circle cx="20" cy="20" r="11" fill="currentColor" opacity=".1"/>' +
      '<circle cx="20" cy="14" r="3" fill="currentColor"/>' +
      '<circle cx="26" cy="20.5" r="3" fill="currentColor" opacity=".75"/>' +
      '<circle cx="14" cy="20.5" r="3" fill="currentColor" opacity=".75"/>' +
      '<circle cx="20" cy="27" r="3" fill="currentColor" opacity=".5"/>' +
      "</svg>",
    leaf:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M20 3C10 3 5 8 5 15a4 4 0 0 0 4 4c7 0 11-6 11-16Z"/>' +
      '<path d="M4 21c2.5-6 7-9.5 13-12"/>' +
      "</svg>",
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>' +
      "</svg>",
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' +
      '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4Z"/>' +
      "</svg>",
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>' +
      "</svg>",
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>' +
      "</svg>",
    arrowUpRight:
      '<svg class="order__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>' +
      "</svg>",
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>' +
      "</svg>",
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' +
      '<path d="M14 9h3V5.5h-3c-2.5 0-4 1.6-4 4.1V12H7v3.5h3V22h3.5v-6.5H17l.5-3.5h-4V9.8c0-.5.2-.8.5-.8Z"/>' +
      "</svg>",
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' +
      "</svg>",
    up:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>' +
      "</svg>"
  };

  /* ---------- thali illustration ---------- */
  function thaliSvg() {
    return (
      '<svg viewBox="0 0 640 640" role="img" aria-labelledby="thali-title">' +
      '<title id="thali-title">' +
      esc(copy().hero.thaliTitle) +
      "</title>" +
      "<defs>" +
      '<linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#f0f2ef"/><stop offset=".55" stop-color="#d2d7d2"/><stop offset="1" stop-color="#aeb7b1"/>' +
      "</linearGradient>" +
      '<linearGradient id="innerSteel" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#eceee9"/><stop offset="1" stop-color="#d7dcd5"/>' +
      "</linearGradient>" +
      '<filter id="thaliShadow" x="-25%" y="-25%" width="150%" height="160%">' +
      '<feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#1d2a1f" flood-opacity=".28"/>' +
      "</filter>" +
      "</defs>" +
      '<g transform="rotate(-14 320 320)">' +
      '<ellipse cx="320" cy="330" rx="302" ry="262" fill="#3c6b45"/>' +
      '<ellipse cx="320" cy="330" rx="294" ry="254" fill="#4a7c52"/>' +
      '<path d="M320 78C294 220 294 432 320 580" stroke="#79a17a" stroke-width="3" fill="none" opacity=".65"/>' +
      '<g stroke="#79a17a" stroke-width="1.4" fill="none" opacity=".4">' +
      '<path d="M320 140c50-14 110-30 190-44"/><path d="M320 200c66-10 136-28 216-38"/>' +
      '<path d="M320 262c76-4 158-18 236-22"/><path d="M320 330c84 4 172-2 250 8"/>' +
      '<path d="M320 398c80 10 166 20 246 38"/><path d="M320 466c70 16 140 36 196 64"/>' +
      '<path d="M320 140c-50-14-110-30-190-44"/><path d="M320 200c-66-10-136-28-216-38"/>' +
      '<path d="M320 262c-76-4-158-18-236-22"/><path d="M320 330c-84 4-172-2-250 8"/>' +
      '<path d="M320 398c-80 10-166 20-246 38"/><path d="M320 466c-70 16-140 36-196 64"/>' +
      "</g>" +
      "</g>" +
      '<g filter="url(#thaliShadow)">' +
      '<circle cx="320" cy="320" r="253" fill="#a3ada7"/>' +
      '<circle cx="320" cy="320" r="245" fill="url(#steel)"/>' +
      '<circle cx="320" cy="320" r="224" fill="#dfe3dc"/>' +
      '<circle cx="320" cy="320" r="216" fill="url(#innerSteel)"/>' +
      "</g>" +
      /* roti stack */
      '<g transform="translate(251 232)">' +
      '<circle cy="13" r="67" fill="#c69758"/>' +
      '<circle r="67" fill="#e5be7f" stroke="#bf8f52" stroke-width="2"/>' +
      '<circle r="56" fill="#edcc91"/>' +
      '<g fill="#c99f63"><circle cx="-22" cy="-14" r="2.2"/><circle cx="8" cy="-27" r="1.8"/><circle cx="30" cy="4" r="2.2"/><circle cx="-8" cy="25" r="2"/><circle cx="-34" cy="9" r="1.7"/><circle cx="21" cy="-9" r="1.5"/></g>' +
      '<path d="M-49 20Q0-14 49 20" stroke="#d5aa6c" stroke-width="2" fill="none" opacity=".8"/>' +
      "</g>" +
      /* rice */
      '<path d="M262 329q8-50 81-53 82-4 94 44 12 51-58 66-82 18-112-20-9-12-5-37Z" fill="#fbf8ea" stroke="#e2dcc8" stroke-width="2"/>' +
      '<g fill="#e9e4d2"><ellipse cx="292" cy="337" rx="5" ry="2.2" transform="rotate(-18 292 337)"/><ellipse cx="330" cy="322" rx="5" ry="2.2" transform="rotate(12 330 322)"/><ellipse cx="365" cy="342" rx="5" ry="2.2" transform="rotate(-9 365 342)"/><ellipse cx="310" cy="366" rx="5" ry="2.2" transform="rotate(20 310 366)"/><ellipse cx="381" cy="370" rx="5" ry="2.2" transform="rotate(-16 381 370)"/></g>' +
      '<path d="M286 315q43-26 111-8" stroke="#fffdf4" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>' +
      '<g fill="#4f7b3a"><ellipse cx="345" cy="306" rx="7" ry="3.5" transform="rotate(22 345 306)"/><ellipse cx="357" cy="303" rx="6" ry="3" transform="rotate(-15 357 303)"/></g>' +
      /* dal katori */
      '<g transform="translate(437 246)">' +
      '<circle r="56" fill="#aab3ad" stroke="#8e9992" stroke-width="3"/>' +
      '<circle r="49" fill="#c9cfc9"/>' +
      '<circle r="45" fill="#d69a1d"/>' +
      '<path d="M-30-2q30-20 60 0" stroke="#b67c12" stroke-width="2" fill="none" opacity=".65"/>' +
      '<g fill="#f4ce72"><circle cx="-15" cy="8" r="3"/><circle cx="5" cy="-9" r="2.4"/><circle cx="23" cy="9" r="2.8"/></g>' +
      "</g>" +
      /* green sabzi katori */
      '<g transform="translate(219 392)">' +
      '<circle r="54" fill="#aab3ad" stroke="#8e9992" stroke-width="3"/>' +
      '<circle r="47" fill="#c9cfc9"/>' +
      '<circle r="43" fill="#4c7c3a"/>' +
      '<g fill="#6d9a4f"><circle cx="-17" cy="-8" r="7"/><circle cx="7" cy="-15" r="6"/><circle cx="19" cy="6" r="7"/><circle cx="-4" cy="15" r="6"/><circle cx="-23" cy="12" r="5"/></g>' +
      '<g fill="#e2b23e"><circle cx="-5" cy="-4" r="2"/><circle cx="13" cy="-2" r="2"/><circle cx="-14" cy="8" r="1.8"/></g>' +
      "</g>" +
      /* salad katori */
      '<g transform="translate(344 482)">' +
      '<circle r="49" fill="#aab3ad" stroke="#8e9992" stroke-width="3"/>' +
      '<circle r="42" fill="#c9cfc9"/>' +
      '<circle r="38" fill="#e9dfbb"/>' +
      '<g><circle cx="-12" cy="-8" r="8" fill="#c95644"/><circle cx="10" cy="-4" r="7" fill="#c95644"/><circle cx="2" cy="12" r="7" fill="#c95644"/><path d="M-25 9q12-9 24 0" stroke="#5f8b45" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-6-20q10 8 16 1" stroke="#5f8b45" stroke-width="4" fill="none" stroke-linecap="round"/></g>' +
      "</g>" +
      /* pickle katori */
      '<g transform="translate(183 295)">' +
      '<circle r="37" fill="#aab3ad" stroke="#8e9992" stroke-width="2.5"/>' +
      '<circle r="31" fill="#c9cfc9"/>' +
      '<circle r="28" fill="#a52c24"/>' +
      '<g fill="#d46a4f"><circle cx="-8" cy="-6" r="3.4"/><circle cx="7" cy="-9" r="3"/><circle cx="10" cy="6" r="3.2"/><circle cx="-9" cy="9" r="3"/></g>' +
      "</g>" +
      /* papad */
      '<g transform="rotate(12 474 372)">' +
      '<circle cx="474" cy="372" r="43" fill="#e7c27d" stroke="#c99d55" stroke-width="2"/>' +
      '<circle cx="474" cy="372" r="34" fill="none" stroke="#d9ae67" stroke-width="1.5"/>' +
      '<g fill="#cfa35c"><circle cx="458" cy="357" r="2"/><circle cx="486" cy="361" r="2"/><circle cx="470" cy="385" r="2"/><circle cx="491" cy="382" r="1.7"/><circle cx="451" cy="381" r="1.7"/></g>' +
      "</g>" +
      /* lime wedge */
      '<g transform="rotate(-18 269 489)">' +
      '<path d="M238 488a34 34 0 0 1 56 6l-51 21a34 34 0 0 1-5-27Z" fill="#7faf46" stroke="#5c8b32" stroke-width="2"/>' +
      '<path d="M247 490a25 25 0 0 1 37 7" stroke="#d9eab7" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M249 509l30-17" stroke="#eef7d6" stroke-width="2" opacity=".8"/>' +
      "</g>" +
      /* garnish */
      '<g fill="#4f7b3a"><ellipse cx="369" cy="428" rx="9" ry="4" transform="rotate(30 369 428)"/><ellipse cx="380" cy="421" rx="8" ry="3.5" transform="rotate(-20 380 421)"/></g>' +
      "</svg>"
    );
  }

  /* ---------- header ---------- */
  function langToggle(className) {
    var c = copy();
    return (
      '<div class="lang-toggle ' +
      (className || "") +
      '" role="group" aria-label="' +
      esc(c.header.language) +
      '">' +
      '<button type="button" data-lang-switch="en" lang="en" aria-pressed="' +
      (state.lang === "en") +
      '">' +
      esc(c.header.english) +
      "</button>" +
      '<button type="button" data-lang-switch="mr" lang="mr" aria-pressed="' +
      (state.lang === "mr") +
      '">' +
      esc(c.header.marathi) +
      "</button>" +
      "</div>"
    );
  }

  function renderHeader() {
    var c = copy();
    var items = [
      ["#menu", "menu"],
      ["#story", "story"],
      ["#reviews", "reviews"],
      ["#gallery", "gallery"],
      ["#visit", "visit"],
      ["#order", "order"]
    ];
    var links = items
      .map(function (item) {
        return '<li><a href="' + item[0] + '">' + esc(c.nav[item[1]]) + "</a></li>";
      })
      .join("");

    $("#header-inner").innerHTML =
      '<a class="brand" href="#home">' +
      icons.mark +
      '<span class="brand__text">' +
      '<span class="brand__word" lang="mr">' +
      esc(data.business.wordmark) +
      "</span>" +
      '<span class="brand__sub">' +
      esc(data.business.name) +
      "</span>" +
      "</span></a>" +
      '<nav class="site-nav" id="primary-nav" aria-label="' +
      esc(c.navLabel) +
      '">' +
      "<ul>" +
      links +
      "</ul>" +
      '<div class="nav__extra">' +
      langToggle("") +
      '<a class="btn btn--primary btn--small" href="' +
      telHref() +
      '">' +
      icons.phone +
      "<span>" +
      esc(c.header.call) +
      "</span></a>" +
      "</div></nav>" +
      '<div class="header__actions">' +
      langToggle("header__lang") +
      '<a class="btn btn--primary btn--small header__call" href="' +
      telHref() +
      '" aria-label="' +
      esc(c.header.callLabel) +
      '">' +
      icons.phone +
      "<span>" +
      esc(c.header.call) +
      "</span></a>" +
      '<button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="' +
      esc(c.header.openMenu) +
      '">' +
      '<span class="icon-menu">' +
      icons.menu +
      "</span>" +
      '<span class="icon-close">' +
      icons.close +
      "</span>" +
      "</button>" +
      "</div>";

    setNavOpen(false);
    setupScrollSpy();
  }

  /* ---------- hero ---------- */
  function renderHero() {
    var c = copy();
    $("#hero-content").innerHTML =
      '<div class="hero__copy">' +
      '<div class="hero__meta">' +
      '<span class="badge">' +
      icons.leaf +
      esc(c.hero.badge) +
      "</span>" +
      '<span class="status" data-open-badge></span>' +
      "</div>" +
      '<h1 id="hero-title" class="hero__title">' +
      '<span class="hero__word" lang="mr">' +
      esc(data.business.wordmark) +
      "</span>" +
      '<span class="hero__headline">' +
      esc(c.hero.h1) +
      "</span>" +
      "</h1>" +
      '<p class="hero__sub">' +
      esc(c.hero.sub) +
      "</p>" +
      '<div class="hero__actions">' +
      '<a class="btn btn--primary" href="' +
      telHref() +
      '">' +
      icons.phone +
      "<span>" +
      esc(c.hero.call) +
      "</span></a>" +
      '<a class="btn btn--ghost" href="#order">' +
      "<span>" +
      esc(c.hero.order) +
      "</span>" +
      icons.arrow +
      "</a>" +
      "</div>" +
      '<p class="hero__since">' +
      esc(c.hero.since) +
      "</p>" +
      "</div>" +
      '<div class="hero__art">' +
      thaliSvg() +
      "</div>";
  }

  /* ---------- quick facts ---------- */
  function renderFacts() {
    var c = copy();
    var factsSection = document.getElementById("facts");
    if (factsSection) {
      factsSection.setAttribute("aria-label", c.facts.label);
    }
    var facts = [
      { value: esc(c.facts.pureVeg.value), label: esc(c.facts.pureVeg.label) },
      { value: esc(c.facts.opened.value), label: esc(c.facts.opened.label) },
      {
        value: esc(data.business.priceRange),
        label: esc(c.facts.price.label)
      },
      {
        value:
          esc(String(data.business.rating.google)) +
          ' <span class="star" aria-hidden="true">★</span>',
        label: esc(c.facts.rating.label)
      },
      {
        value: esc(data.hours.display[state.lang]),
        label: esc(c.facts.hours.label),
        time: true
      }
    ];
    $("#facts-content").innerHTML =
      '<ul class="facts__list">' +
      facts
        .map(function (fact) {
          return (
            '<li class="facts__item">' +
            '<span class="facts__value' +
            (fact.time ? " facts__value--time" : "") +
            '">' +
            fact.value +
            "</span>" +
            '<span class="facts__label">' +
            fact.label +
            "</span>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>";
  }

  /* ---------- menu ---------- */
  function activeCategory() {
    var found = data.menu.categories.filter(function (category) {
      return category.id === state.menuCategory;
    })[0];
    return found || data.menu.categories[0];
  }

  function renderMenu() {
    var c = copy();
    var active = activeCategory();
    var tabs = data.menu.categories
      .map(function (category) {
        var selected = category.id === active.id;
        return (
          '<button class="menu__tab" type="button" role="tab" id="menu-tab-' +
          esc(category.id) +
          '" data-category="' +
          esc(category.id) +
          '" aria-controls="menu-panel-' +
          esc(category.id) +
          '" aria-selected="' +
          selected +
          '" tabindex="' +
          (selected ? "0" : "-1") +
          '">' +
          '<span class="menu__tab-name">' +
          esc(category.name[state.lang]) +
          "</span>" +
          '<span class="menu__tab-alt" lang="' +
          otherLang() +
          '">' +
          esc(category.name[otherLang()]) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    var panels = data.menu.categories
      .map(function (category) {
        var selected = category.id === active.id;
        var dishes = category.items
          .map(function (item) {
            return (
              '<li class="dish">' +
              '<div class="dish__top">' +
              '<h3 class="dish__name">' +
              esc(item.name[state.lang]) +
              (item.sample
                ? '<span class="dish__sample" aria-hidden="true">*</span><span class="sr-only"> ' +
                  esc(c.menu.sampleBadge) +
                  "</span>"
                : "") +
              "</h3>" +
              '<span class="dish__dots" aria-hidden="true"></span>' +
              '<span class="dish__price" aria-hidden="true">' +
              esc(c.menu.priceShort) +
              "</span>" +
              '<span class="sr-only">' +
              esc(c.menu.priceLabel) +
              "</span>" +
              "</div>" +
              '<p class="dish__desc">' +
              esc(item.desc[state.lang]) +
              "</p>" +
              "</li>"
            );
          })
          .join("");

        return (
          '<div class="menu__panel" role="tabpanel" id="menu-panel-' +
          esc(category.id) +
          '" data-category="' +
          esc(category.id) +
          '" aria-labelledby="menu-tab-' +
          esc(category.id) +
          '" tabindex="0"' +
          (selected ? "" : " hidden") +
          ">" +
          '<div class="menu__panel-head">' +
          '<h3 class="menu__panel-title">' +
          esc(category.name[state.lang]) +
          "</h3>" +
          '<span class="menu__panel-count">' +
          esc(c.menu.dishCount.replace("{count}", String(category.items.length))) +
          "</span>" +
          "</div>" +
          '<ul class="dish-list">' +
          dishes +
          "</ul>" +
          "</div>"
        );
      })
      .join("");

    $("#menu-content").innerHTML =
      '<div class="section-head">' +
      "<div>" +
      '<h2 id="menu-title">' +
      esc(c.menu.title) +
      "</h2>" +
      "</div>" +
      '<p class="section-intro">' +
      esc(c.menu.intro) +
      "</p>" +
      "</div>" +
      '<p class="note note--menu menu__note">' +
      esc(c.menu.sampleNote) +
      "</p>" +
      '<div class="menu__layout">' +
      '<div class="menu__tabs" role="tablist" aria-label="' +
      esc(c.menu.tabsLabel) +
      '">' +
      tabs +
      "</div>" +
      '<div class="menu__panels">' +
      panels +
      "</div>" +
      "</div>" +
      '<div class="menu__footer-note">' +
      '<p class="note">' +
      esc(c.menu.fullMenu) +
      "</p>" +
      "</div>";

    syncMenuTabs();
  }

  function syncMenuTabs() {
    $$(".menu__tab").forEach(function (tab) {
      var selected = tab.getAttribute("data-category") === state.menuCategory;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    $$(".menu__panel").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-category") !== state.menuCategory;
    });
  }

  function selectCategory(id, focusTab) {
    if (!data.menu.categories.some(function (category) { return category.id === id; })) {
      return;
    }
    state.menuCategory = id;
    syncMenuTabs();
    var tab = $('#menu-tab-' + id);
    if (!tab) {
      return;
    }
    if (focusTab) {
      tab.focus({ preventScroll: true });
      if (window.matchMedia && window.matchMedia("(max-width: 880px)").matches) {
        var tablist = tab.parentElement;
        var target = tab.offsetLeft - (tablist.clientWidth - tab.offsetWidth) / 2;
        tablist.scrollTo({
          left: Math.max(0, target),
          behavior: reduceMotion.matches ? "auto" : "smooth"
        });
      }
    }
    announce(copy().a11y.menuChanged.replace("{category}", activeCategory().name[state.lang]));
  }

  /* ---------- story ---------- */
  function renderStory() {
    var c = copy();
    $("#story-content").innerHTML =
      '<div class="story__grid">' +
      "<div>" +
      '<p class="story__stamp">' +
      esc(c.story.stamp) +
      "</p>" +
      '<h2 id="story-title">' +
      esc(c.story.title) +
      "</h2>" +
      '<p class="story__quote">' +
      esc(c.story.quote) +
      "</p>" +
      "</div>" +
      '<div class="story__body">' +
      "<p>" +
      esc(c.story.p1) +
      "</p>" +
      "<p>" +
      esc(c.story.p2) +
      "</p>" +
      '<a class="link-arrow" href="#menu">' +
      esc(c.story.link) +
      icons.arrow +
      "</a>" +
      "</div>" +
      "</div>";
  }

  /* ---------- reviews ---------- */
  function renderReviews() {
    var c = copy();
    var rating = data.business.rating;
    var stars = "★★★★☆";
    var reviews = data.reviews
      .map(function (review) {
        return (
          '<figure class="review">' +
          '<figcaption class="review__who">' +
          '<span class="review__name">' +
          esc(review.name[state.lang]) +
          "</span>" +
          (review.sample
            ? '<span class="review__tag">' + esc(c.reviews.sampleBadge) + "</span>"
            : "") +
          "</figcaption>" +
          "<blockquote><p>" +
          esc(review.quote[state.lang]) +
          "</p></blockquote>" +
          "</figure>"
        );
      })
      .join("");

    $("#reviews-content").innerHTML =
      '<div class="reviews__grid">' +
      '<div class="reviews__summary">' +
      '<h2 id="reviews-title">' +
      esc(c.reviews.title) +
      "</h2>" +
      '<p class="reviews__intro">' +
      esc(c.reviews.intro) +
      "</p>" +
      '<div class="rating">' +
      '<span class="rating__value" aria-hidden="true">' +
      esc(String(rating.google)) +
      "</span>" +
      '<span class="rating__stars" aria-hidden="true">' +
      stars +
      "</span>" +
      '<span class="sr-only">' +
      esc(c.reviews.ratingLabel) +
      "</span>" +
      "</div>" +
      '<dl class="rating__sources">' +
      "<div><dt>" +
      esc(c.reviews.google) +
      "</dt><dd>" +
      esc(String(rating.google)) +
      " <span>" +
      esc(c.reviews.googleMeta) +
      "</span></dd></div>" +
      "<div><dt>" +
      esc(c.reviews.zomato) +
      "</dt><dd>" +
      esc(String(rating.zomato)) +
      " <span>" +
      esc(c.reviews.zomatoMeta) +
      "</span></dd></div>" +
      "</dl>" +
      '<p class="note">' +
      esc(c.reviews.sampleNote) +
      "</p>" +
      "</div>" +
      '<div class="reviews__list">' +
      reviews +
      "</div>" +
      "</div>";
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    var c = copy();
    var figures = data.gallery
      .map(function (image) {
        return (
          '<figure class="gallery-item">' +
          '<div class="gallery-item__frame">' +
          '<img src="' +
          esc(image.src) +
          '" alt="' +
          esc(image.alt[state.lang]) +
          '" width="' +
          esc(String(image.width)) +
          '" height="' +
          esc(String(image.height)) +
          '" loading="lazy" decoding="async">' +
          "</div>" +
          "<figcaption><span>" +
          esc(image.caption[state.lang]) +
          "</span></figcaption>" +
          "</figure>"
        );
      })
      .join("");

    $("#gallery-content").innerHTML =
      '<div class="section-head">' +
      "<div>" +
      '<h2 id="gallery-title">' +
      esc(c.gallery.title) +
      "</h2>" +
      "</div>" +
      '<p class="section-intro">' +
      esc(c.gallery.intro) +
      "</p>" +
      "</div>" +
      '<div class="gallery-grid">' +
      figures +
      "</div>" +
      '<p class="note gallery__note">' +
      esc(c.gallery.note) +
      "</p>";
  }

  /* ---------- visit ---------- */
  function renderVisit() {
    var c = copy();
    var today = todayIndex();
    var rows = data.hours.days
      .map(function (day, index) {
        return (
          '<tr' +
          (index === today ? ' class="is-today"' : "") +
          "><th scope=\"row\">" +
          esc(day[state.lang]) +
          "</th><td>" +
          esc(data.hours.display[state.lang]) +
          "</td></tr>"
        );
      })
      .join("");

    $("#visit-content").innerHTML =
      '<div class="section-head">' +
      "<div>" +
      '<h2 id="visit-title">' +
      esc(c.visit.title) +
      "</h2>" +
      "</div>" +
      '<p class="section-intro">' +
      esc(c.visit.intro) +
      "</p>" +
      "</div>" +
      '<div class="visit__grid">' +
      '<div class="visit__info">' +
      '<div class="visit__block" style="margin-top:0;padding-top:0;border-top:0">' +
      "<h3>" +
      esc(c.visit.addressLabel) +
      "</h3>" +
      "<address>" +
      "<span>" +
      esc(data.location.line1) +
      "</span>" +
      "<span>" +
      esc(data.location.line2) +
      "</span>" +
      "<span>" +
      esc(data.location.locality) +
      ", " +
      esc(data.location.region) +
      " " +
      esc(data.location.postalCode) +
      "</span>" +
      "</address>" +
      '<div class="visit__contact">' +
      '<a class="btn btn--primary btn--small" href="' +
      directionsHref() +
      '" target="_blank" rel="noopener noreferrer">' +
      icons.pin +
      "<span>" +
      esc(c.visit.directions) +
      "</span></a>" +
      "</div>" +
      "</div>" +
      '<div class="visit__block">' +
      "<h3>" +
      esc(c.visit.phoneTitle) +
      "</h3>" +
      '<div class="visit__contact">' +
      '<a class="btn btn--ghost btn--small" href="' +
      telHref() +
      '">' +
      icons.phone +
      "<span>" +
      esc(data.contact.phone.display) +
      "</span></a>" +
      '<a class="btn btn--ghost btn--small" href="' +
      whatsappHref() +
      '" target="_blank" rel="noopener noreferrer">' +
      icons.whatsapp +
      "<span>" +
      esc(c.visit.whatsapp) +
      "</span></a>" +
      "</div>" +
      "</div>" +
      '<div class="visit__block">' +
      '<div class="hours__head">' +
      "<h3>" +
      esc(c.visit.hoursTitle) +
      "</h3>" +
      '<span class="status" data-open-badge></span>' +
      "</div>" +
      '<table class="hours-table">' +
      "<caption class=\"sr-only\">" +
      esc(c.visit.hoursTitle) +
      "</caption>" +
      "<tbody>" +
      rows +
      "</tbody>" +
      "</table>" +
      '<p class="note hours-note">' +
      esc(c.visit.hoursNote) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="visit__map">' +
      '<iframe src="' +
      esc(data.location.mapEmbedUrl) +
      '" title="' +
      esc(c.visit.mapTitle) +
      '" width="600" height="500" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
      '<p class="note map__caption">' +
      esc(c.visit.mapNote) +
      "</p>" +
      "</div>" +
      "</div>";
  }

  /* ---------- order & book ---------- */
  function renderOrder() {
    var c = copy();
    var links = data.ordering
      .map(function (link, index) {
        var title = c.order[link.id] || link.name;
        var meta = c.order[link.id + "Meta"] || "";
        return (
          '<a class="order__link" href="' +
          esc(safeHref(link.url)) +
          '" target="_blank" rel="noopener noreferrer"' +
          (link.placeholder
            ? ' data-placeholder-link title="' + esc(c.a11y.placeholderLink) + '"'
            : "") +
          ">" +
          '<span class="order__num" aria-hidden="true">' +
          (index < 9 ? "0" : "") +
          (index + 1) +
          "</span>" +
          '<span><span class="order__meta">' +
          esc(meta) +
          '</span><span class="order__name">' +
          esc(link.name) +
          "</span></span>" +
          icons.arrowUpRight +
          '<span class="sr-only">' +
          esc(title) +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    $("#order-content").innerHTML =
      '<div class="order__head">' +
      "<div>" +
      '<h2 id="order-title">' +
      esc(c.order.title) +
      "</h2>" +
      "</div>" +
      "<p>" +
      esc(c.order.intro) +
      "</p>" +
      "</div>" +
      '<div class="order__links">' +
      links +
      "</div>" +
      '<div class="order__foot">' +
      '<p class="order__note">' +
      esc(c.order.placeholderNote) +
      "</p>" +
      '<a class="link-arrow" href="' +
      telHref() +
      '">' +
      esc(c.order.callInstead) +
      icons.arrow +
      "</a>" +
      "</div>";
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var c = copy();
    var items = [
      ["#menu", "menu"],
      ["#story", "story"],
      ["#reviews", "reviews"],
      ["#gallery", "gallery"],
      ["#visit", "visit"],
      ["#order", "order"]
    ];
    var links = items
      .map(function (item) {
        return '<a href="' + item[0] + '">' + esc(c.nav[item[1]]) + "</a>";
      })
      .join("");

    var socials = data.socials
      .map(function (social) {
        return (
          '<a class="footer__social" href="' +
          esc(safeHref(social.url)) +
          '" target="_blank" rel="noopener noreferrer" aria-label="' +
          esc(social.name + " — " + c.a11y.placeholderLink) +
          '"' +
          (social.placeholder ? ' data-placeholder-link title="' + esc(c.a11y.placeholderLink) + '"' : "") +
          ">" +
          (social.id === "instagram" ? icons.instagram : icons.facebook) +
          "<span>" +
          esc(social.name) +
          "</span></a>"
        );
      })
      .join("");

    $("#site-footer").innerHTML =
      '<div class="wrap">' +
      '<div class="footer__grid">' +
      "<div>" +
      '<a class="footer__word" href="#home" lang="mr">' +
      esc(data.business.wordmark) +
      "</a>" +
      '<p class="footer__blurb">' +
      esc(c.footer.blurb) +
      "</p>" +
      "</div>" +
      '<nav aria-label="' +
      esc(c.footer.quickLinks) +
      '">' +
      '<h2 class="footer__section-title">' +
      esc(c.footer.quickLinks) +
      "</h2>" +
      '<div class="footer__links">' +
      links +
      "</div>" +
      "</nav>" +
      "<div>" +
      '<h2 class="footer__section-title">' +
      esc(c.footer.contact) +
      "</h2>" +
      '<div class="footer__contact">' +
      '<a href="' +
      telHref() +
      '">' +
      esc(data.contact.phone.display) +
      "</a>" +
      '<a href="' +
      whatsappHref() +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(c.bottomBar.whatsapp) +
      "</a>" +
      "<span>" +
      esc(data.location.phase) +
      "</span>" +
      '<a href="' +
      directionsHref() +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(c.visit.directions) +
      "</a>" +
      "</div>" +
      '<div class="footer__socials">' +
      socials +
      "</div>" +
      '<p class="footer__pending">' +
      esc(c.footer.socialPending) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="footer__bottom">' +
      "<span>" +
      esc(c.footer.copyright) +
      "</span>" +
      "<span>" +
      esc(c.footer.madeNote) +
      "</span>" +
      '<a href="#home">' +
      esc(c.footer.backToTop) +
      icons.up +
      "</a>" +
      "</div>" +
      "</div>";
  }

  /* ---------- mobile bar ---------- */
  function renderMobileBar() {
    var c = copy();
    var bar = document.getElementById("mobile-bar");
    bar.setAttribute("aria-label", c.bottomBar.label);
    bar.innerHTML =
      '<a href="' +
      telHref() +
      '" aria-label="' +
      esc(c.header.callLabel) +
      '">' +
      icons.phone +
      "<span>" +
      esc(c.bottomBar.call) +
      "</span></a>" +
      '<a href="' +
      whatsappHref() +
      '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(c.visit.whatsapp) +
      '">' +
      icons.whatsapp +
      "<span>" +
      esc(c.bottomBar.whatsapp) +
      "</span></a>" +
      '<a href="' +
      directionsHref() +
      '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(c.visit.directions) +
      '">' +
      icons.pin +
      "<span>" +
      esc(c.bottomBar.directions) +
      "</span></a>";
  }

  /* ---------- meta / schema ---------- */
  function setMeta(attribute, name, content) {
    var tag = document.querySelector("meta[" + attribute + '="' + name + '"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attribute, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  }

  function updateMeta() {
    var c = copy();
    document.documentElement.lang = state.lang;
    document.title = c.metaTitle;
    setMeta("name", "description", c.metaDescription);
    setMeta("property", "og:title", c.metaTitle);
    setMeta("property", "og:description", c.metaDescription);
    setMeta("property", "og:locale", state.lang === "mr" ? "mr_IN" : "en_IN");
    setMeta("name", "twitter:title", c.metaTitle);
    setMeta("name", "twitter:description", c.metaDescription);
    var skip = document.getElementById("skip-link");
    if (skip) {
      skip.textContent = c.skipLink;
    }
  }

  function siteBase() {
    var configured = (data.seo.siteUrl || "").trim();
    if (configured) {
      return configured.replace(/\/?$/, "/");
    }
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.href.split("#")[0];
    }
    return "https://example.com/";
  }

  function renderSchema() {
    var base = siteBase();
    var canonical = base.split("#")[0];
    var schema = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "@id": canonical + "#restaurant",
      name: data.business.name,
      alternateName: data.business.nameMr,
      description: data.copy.en.metaDescription,
      url: canonical,
      image: new URL("images/og-image.png", base).href,
      telephone: data.contact.phone.e164,
      servesCuisine: ["Maharashtrian", "Indian", "South Indian", "Chinese"],
      priceRange: data.business.priceRangeSchema,
      address: {
        "@type": "PostalAddress",
        streetAddress: data.location.line1 + ", " + data.location.line2,
        addressLocality: data.location.locality,
        addressRegion: data.location.region,
        postalCode: data.location.postalCode,
        addressCountry: data.location.countryCode
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: data.hours.days.map(function (day) {
            return day.schema;
          }),
          opens: data.hours.opens,
          closes: data.hours.closes
        }
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(data.business.rating.google),
        bestRating: "5",
        reviewCount: String(data.business.rating.googleReviewCount)
      },
      acceptsReservations: true,
      hasMenu: canonical + "#menu"
    };

    var script = document.getElementById("restaurant-schema");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "restaurant-schema";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }

  /* ---------- navigation ---------- */
  function setNavOpen(open) {
    state.navOpen = open;
    var nav = document.getElementById("primary-nav");
    var toggle = $("[data-nav-toggle]");
    if (!nav || !toggle) {
      return;
    }
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? copy().header.closeMenu : copy().header.openMenu);
    document.body.classList.toggle("nav-open", open);
  }

  function setupScrollSpy() {
    if (spyObserver) {
      spyObserver.disconnect();
      spyObserver = null;
    }
    if (!("IntersectionObserver" in window)) {
      return;
    }
    var links = $$(".site-nav a[href^='#']");
    var bySection = new Map();
    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) {
        bySection.set(section, link);
      }
    });
    spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          links.forEach(function (link) {
            link.removeAttribute("aria-current");
          });
          var link = bySection.get(entry.target);
          if (link) {
            link.setAttribute("aria-current", "location");
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    bySection.forEach(function (link, section) {
      spyObserver.observe(section);
    });
  }

  function setLanguage(lang) {
    if ((lang !== "en" && lang !== "mr") || lang === state.lang) {
      return;
    }
    state.lang = lang;
    saveLanguage(lang);
    renderAll();
    var message = copy().a11y.langChanged;
    announce(message);
    var buttons = $$('[data-lang-switch="' + lang + '"]');
    var visible = buttons.filter(function (button) {
      return button.offsetParent !== null;
    })[0];
    if (visible) {
      visible.focus({ preventScroll: true });
    } else {
      var toggle = $("[data-nav-toggle]");
      if (toggle) {
        toggle.focus({ preventScroll: true });
      }
    }
  }

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(y - lastScrollY) < 4) {
      return;
    }
    lastScrollY = y;
    var header = document.getElementById("site-header");
    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
    }
  }

  /* ---------- render all ---------- */
  function renderAll() {
    renderHeader();
    renderHero();
    renderFacts();
    renderMenu();
    renderStory();
    renderReviews();
    renderGallery();
    renderVisit();
    renderOrder();
    renderFooter();
    renderMobileBar();
    updateMeta();
    renderSchema();
    updateOpenBadges();
    setNavOpen(false);
  }

  /* ---------- events ---------- */
  function bindEvents() {
    document.addEventListener("click", function (event) {
      var langButton = event.target.closest("[data-lang-switch]");
      if (langButton) {
        setLanguage(langButton.getAttribute("data-lang-switch"));
        return;
      }

      var navToggle = event.target.closest("[data-nav-toggle]");
      if (navToggle) {
        setNavOpen(!state.navOpen);
        return;
      }

      var tab = event.target.closest('[role="tab"][data-category]');
      if (tab) {
        selectCategory(tab.getAttribute("data-category"), false);
        return;
      }

      if (event.target.closest(".site-nav a")) {
        setNavOpen(false);
        return;
      }

      if (state.navOpen && !event.target.closest("#site-header")) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.navOpen) {
        setNavOpen(false);
        var toggle = $("[data-nav-toggle]");
        if (toggle) {
          toggle.focus();
        }
        return;
      }

      var tab = event.target.closest('[role="tab"][data-category]');
      if (!tab) {
        return;
      }
      var tabs = $$('[role="tab"][data-category]', tab.parentElement);
      var index = tabs.indexOf(tab);
      var next = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = tabs[(index + 1) % tabs.length];
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = tabs[(index - 1 + tabs.length) % tabs.length];
      } else if (event.key === "Home") {
        next = tabs[0];
      } else if (event.key === "End") {
        next = tabs[tabs.length - 1];
      }
      if (next) {
        event.preventDefault();
        selectCategory(next.getAttribute("data-category"), true);
      }
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 881px)");
      var onChange = function (event) {
        if (event.matches) {
          setNavOpen(false);
        }
      };
      if (desktop.addEventListener) {
        desktop.addEventListener("change", onChange);
      } else if (desktop.addListener) {
        desktop.addListener(onChange);
      }
    }
  }

  /* ---------- start ---------- */
  renderAll();
  bindEvents();
  window.setInterval(updateOpenBadges, 60000);
})();
