# The Sarvottam Restaurant — Website

A bilingual (English / Gujarati) website for **The Sarvottam Restaurant (100% Pure Veg)** at Raj Empire, Godadara Naher Rd, Surat, Gujarat — built with **Next.js 16 (App Router)** and custom CSS.

Highlights:

- **Printed Menu Card UI** modeled after The Sarvottam Restaurant's official Google Maps menu card: royal plum category headers (`RATE + GST`), `(R)` / `(B)` / `(G)` gravy color indicators, dotted price leaders, Fix Lunch hours, and dual English + Gujarati titles across 15 categories.
- Live **Open / Closed** badge calculated in `Asia/Kolkata` across daily Lunch (`11:00 am – 3:00 pm`) and Dinner (`6:30 pm – 11:00 pm`) sessions.
- **Sarvottam Concierge** and **smart menu search**, grounded in `lib/menu-data.js` and `lib/data.js`.
- Restaurant JSON-LD, Open Graph/Twitter tags, `sitemap.xml` and `robots.txt`.
- Accessibility: keyboard-operable tabs/dialogs, visible focus, reduced-motion support.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:4173
```

Production build:

```bash
npm run build
npm start          # http://localhost:4173
```

---

## Project structure

```
app/
  layout.js              Fonts (Fraunces, Mukta, Noto Sans Gujarati, Yatra One), metadata, OG/Twitter
  page.js                Restaurant JSON-LD + <Site />
  globals.css            Full design system, Printed Menu Card layout, and responsive rules
  sitemap.js             /sitemap.xml (uses lib/data.js → seo.siteUrl)
  robots.js              /robots.txt
  api/ai/route.js        OpenAI proxy + local-engine fallback ("chat" / "search")
components/
  Site.jsx               Page composition
  LanguageProvider.jsx   EN/GU state, localStorage ("sarvottam.lang") in try/catch
  Header.jsx             Sticky header, mobile nav, language toggle, live badge
  Hero.jsx               Hero + facts strip
  MenuSection.jsx        Printed Menu Card, Photo View, Sarvottam Express, search & gravy filters
  SarvottamExpress.jsx   Interactive 3D train menu explorer
  SarvottamLanding.jsx   3D Thali, preloader & motion helpers
  SarvottamAdmin.jsx     Supabase live menu hooks, OfferBanner & owner portal
  Story.jsx              Storefront showcase & restaurant story
  Reviews.jsx            Google Maps 4.2 ★ (1,216+ reviews) & Zomato ratings
  Gallery.jsx            Storefront & food gallery + accessible lightbox
  Visit.jsx              Raj Empire, Godadara address, dual-session hours, map embed
  OrderSection.jsx       Zomato / Swiggy / Justdial links + party booking callout
  Footer.jsx             Sitemap, contact, socials
  MobileBar.jsx          Call / WhatsApp / directions action bar
  AiConcierge.jsx        AI drawer, quick prompts, local fallback
  OpenBadge.jsx          Live status across Lunch & Dinner sessions
lib/
  data.js                Single source of truth for business facts, copy, reviews & gallery
  menu-data.js           15-category menu extracted from Google Maps & printed menu cards
  hours.js               Asia/Kolkata dual-session opening-hours calculation
  ai-engine.js           Menu search + deterministic grounded answers
public/images/           Storefront photo (sarvottam-storefront.jpg), Sarvottam logos & food assets
```
