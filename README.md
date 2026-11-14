# Bhandara Restaurant — website

A fast, mobile-first static website for **Bhandara Restaurant (Pure Veg)** in
Hinjawadi Phase 1, Pune. Plain HTML, CSS and vanilla JavaScript. No build step.

- Single source of truth for content: `data/site.js`
- English / Marathi toggle, remembered in `localStorage`
- Live “Open now / Closed” badge using `Asia/Kolkata` time
- Accessible menu tabs, keyboard focus styles, reduced-motion support
- Light and dark themes via `prefers-color-scheme`
- Restaurant JSON-LD, Open Graph/Twitter tags, sitemap and robots.txt

---

## Run locally

Because the site loads `data/site.js` as a normal script, opening `index.html`
directly works too. For an accurate test (and to allow the map iframe), use a
simple static server:

```bash
# Python 3
python -m http.server 4173

# or Node
npx serve .
```

Then open <http://localhost:4173>.

---

## Folder structure

```
index.html          Page shell, SEO meta, JSON-LD fallback
css/styles.css      All styles, design tokens, dark mode, responsive rules
js/app.js           Renders the page from data and handles interactions
data/site.js        ALL editable content: facts, hours, menu, reviews, copy
images/             Illustrated placeholders, favicon, social share image
sitemap.xml         One-page sitemap (domain is a TODO)
robots.txt          Crawl rules (domain is a TODO)
README.md           This file
```

---

## How to edit the site

Almost everything is in **`data/site.js`**. Open it in any text editor and change
the values; the page re-renders from that file on reload.

### Business facts, phone and WhatsApp

- `business` — name, pure-veg status, opening date, price range, ratings.
- `contact.phone` — the primary phone number. Used by every `tel:` link and the
  header/bottom-bar call buttons.
- `contact.whatsapp.number` — WhatsApp number in international format, digits
  only (no `+`, no spaces).
- `contact.alternatePhones` — other numbers seen on listings. They are **not
  displayed**; kept here for the owner to verify.
- `location` — address lines and the Google Maps embed URL.
- `hours` — opening/closing times and the daily hours table. The “Open now”
  badge is calculated from `opens` and `closes` in `Asia/Kolkata`, so changing
  these two values updates everything.

### Menu and prices

`menu.categories` contains eight categories and their dishes. Each dish has a
`name`, `desc` (both languages), `price: null`, and `sample: true/false`.

- Real dishes named in the brief: **Poha, Vada Pav, Mini Thali, Sev Bhaji,
  Masala Tea, Full Thali**. They have `sample: false`.
- Everything else is a **sample placeholder** (`sample: true`) and is marked
  with `*` on the page.
- Prices are deliberately `null` and display as `₹ —`. Set a number (e.g.
  `180`) when the real price is confirmed. The site currently shows “Price to
  be confirmed”; you may also want to remove the sample note once the menu is
  real (`flags.menuIsSample = false` and update `copy.*.menu.sampleNote`).

### Reviews

`reviews` holds three **sample placeholders** with invented first names, clearly
labelled in the data and on the page. Replace them with genuine paraphrased
Google/Zomato reviews (first name only) that the restaurant has permission to
use. Set `sample: false` and update `flags.reviewsAreSample` plus the visible
sample note. Never publish a review that was not left by a real customer.

### Ordering and social links

`ordering` contains Zomato, Swiggy and District. `socials` contains Instagram
and Facebook. All URLs are placeholders pointing at the platform homepages and
marked `placeholder: true`. Replace them with the official restaurant URLs and
set `placeholder: false`. When all ordering placeholders are gone, remove the
“links are being confirmed” note in `copy.*.order.placeholderNote` or set
`flags.orderingLinksArePlaceholders` as appropriate.

### Both languages

All interface text lives in `copy.en` and `copy.mr`. Menu categories, dish names,
descriptions, gallery alt text and reviews also carry `en`/`mr` values. If you
edit an English string, update the Marathi one beside it. The language choice is
stored in `localStorage` inside a `try/catch`, and falls back to English.

### SEO metadata

The visible page title/description are updated from `data/site.js` at runtime.
The crawler-friendly `<title>`, description, Open Graph/Twitter tags and the
fallback JSON-LD are in `index.html`; keep those in sync if the name, phone,
address or rating changes. Set `seo.siteUrl` to the live domain so the runtime
Restaurant schema uses it.

---

## How to replace the placeholder images

The current gallery and social image are **illustrations**, not photos of the
restaurant. Replace them with real photography before launch.

1. Export web-sized photos (JPG or WebP, roughly 1200–1600 px on the long edge).
2. Put them in `images/`.
3. Update the `gallery` array in `data/site.js`: `src`, `width`, `height`, and
   descriptive `alt` text in both languages.
4. Replace `images/og-image.png` (1200×630) with a real photo or branded image.
5. Replace `images/apple-touch-icon.png` (180×180) if you have a logo.
6. Keep `loading="lazy"` (already applied) and real `width`/`height` values to
   prevent layout shift.

The site does not use professional photos yet, so do not claim they are real
until they are.

---

## Deploy

### Netlify

- Drag the whole project folder onto <https://app.netlify.com/drop>, or
- Connect the Git repo: build command **none**, publish directory **`/`**.
- Add the custom domain in Site settings → Domain management.

### Vercel

- Import the Git repo.
- Framework preset: **Other**. Build command: **none**. Output directory: **`.`**.
- Deploy; add the domain under Project → Settings → Domains.

### GitHub Pages

- Push the project to a GitHub repo.
- Settings → Pages → Source: **Deploy from a branch** → `main` / root.
- Because all asset paths are relative, the site works from a project subpath
  (e.g. `https://user.github.io/Bhandara_Restaurant/`) as well as a custom domain.

No `npm install`, bundler or environment variables are required.

---

## Before you go live (TODO checklist)

Every item below is still marked `TODO` / `TODO-VERIFY` in the code.

- [ ] **Confirm the primary phone** `070285 72525` on the Google listing.
- [ ] **Confirm the WhatsApp number.** Currently assumed to be the same as the
      primary phone (`data/site.js` → `contact.whatsapp`, `verified: false`).
- [ ] **Confirm the alternate numbers** `+91 86001 23278` and
      `+91 8767 25 38 32`; keep only the correct ones.
- [ ] **Confirm opening hours.** Google says **7:30 am – 11:30 pm daily**; other
      listings say **7:00 am – 11:00 pm**. Update `hours.opens`, `hours.closes`
      and `hours.display`.
- [ ] **Replace the sample menu** with the real dishes and remove the
      “Sample menu” note (`flags.menuIsSample`).
- [ ] **Add real prices** (currently `null`, shown as `₹ —`).
- [ ] **Replace the three sample reviews** with real, permission-checked quotes;
      keep first names only. Do not publish negative reviews or invent reviews.
- [ ] **Add the official Zomato URL** (`ordering` → Zomato).
- [ ] **Add the official Swiggy URL** (`ordering` → Swiggy).
- [ ] **Add the official District by Zomato table-booking URL** (`ordering` →
      District).
- [ ] **Replace the Google Maps embed URL** with the official place embed. The
      current query embed is a placeholder and the pin may be approximate.
- [ ] **Add the official Instagram and Facebook profiles** (`socials`).
- [ ] **Replace all illustrated placeholders with real photos** and update alt
      text (`gallery`).
- [ ] **Replace `images/og-image.png`** with a real/branded 1200×630 image.
- [ ] **Set `seo.siteUrl`** and replace `https://example.com/` in `sitemap.xml`
      and `robots.txt` with the live domain.
- [ ] **Update `index.html` fallback meta/JSON-LD** if any core fact changes.
- [ ] **Re-check the Google review count** (currently 180+) and both 4.1 ratings.
- [ ] Run Lighthouse and a screen-reader spot check after replacing content.

---

## Notes

- **Page weight:** HTML + CSS + JS + data is well under 1 MB. Images are extra
  and lazily loaded. Fonts are limited to Yatra One and Mukta with
  `display=swap`. If you need a fully offline build, self-host the two fonts.
- **Dark mode** follows the operating system. No separate toggle is needed.
- **Motion** is a single hero page-load reveal, disabled automatically under
  `prefers-reduced-motion: reduce`.
- **The map iframe** is third-party content. If you use a cookie banner or a
  privacy policy, add it before launch.
- The brief says no existing website/logo/photos; the wordmark and thali
  illustration were created for this site as placeholders for a future brand.
