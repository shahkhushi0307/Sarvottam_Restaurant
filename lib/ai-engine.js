import data from "./data";
import { openState } from "./hours";
import MENU_CATEGORIES_DEFAULT from "./menu-data";
import { pricing } from "@/components/BhandaraAdmin";

/* ------------------------------------------------------------------ *
 * A small, deterministic recommendation engine.
 *
 * It is the always-available fallback for /api/ai when no OpenAI key is
 * configured, and it also powers the "smart menu search". Everything it
 * says is grounded in live database content: it never invents a price, link
 * or opening hour, and quotes active discounts when present.
 * ------------------------------------------------------------------ */

/** Every dish, flattened, with a bilingual searchable haystack. */
export function allDishes(customDishes = null, offer = null) {
  if (Array.isArray(customDishes) && customDishes.length > 0) {
    return customDishes
      .filter((item) => item.is_available !== false) // Never include hidden dishes
      .map((item) => {
        const priceInfo = pricing(item, offer);
        const nameEn = item.name?.en || item.name || "";
        const nameMr = item.name?.mr || item.name_mr || item.marathiName || nameEn;
        const descEn = item.desc?.en || item.description || "";
        const descMr = item.desc?.mr || item.description_mr || descEn;
        const catId = item.category || "dishes";
        const catName =
          typeof item.categoryName === "object"
            ? item.categoryName
            : { en: catId.replace(/-/g, " "), mr: catId };

        let priceText = "Price at the counter";
        if (priceInfo.price != null) {
          if (priceInfo.hasDiscount) {
            priceText = `₹${priceInfo.price} (${priceInfo.discountPercent}% off from ₹${priceInfo.originalPrice})`;
          } else {
            priceText = `₹${priceInfo.price}`;
          }
        }

        return {
          id: item.id,
          name: { en: nameEn, mr: nameMr },
          desc: { en: descEn, mr: descMr },
          categoryId: catId,
          categoryName: catName,
          price: priceInfo.price,
          originalPrice: priceInfo.originalPrice,
          hasDiscount: priceInfo.hasDiscount,
          discountPercent: priceInfo.discountPercent,
          priceText,
          sample: Boolean(item.sample || item.is_sample),
          haystack: [nameEn, nameMr, descEn, descMr, catName.en, catName.mr].join(" ").toLowerCase()
        };
      });
  }

  // Fallback to local default menu
  return MENU_CATEGORIES_DEFAULT.flatMap((category) =>
    category.items.map((item) => {
      const priceInfo = pricing(item, offer);
      const nameEn = item.name.en;
      const nameMr = item.name.mr || item.marathiName || nameEn;
      const descEn = item.desc?.en || "";
      const descMr = item.desc?.mr || descEn;

      let priceText = "Price at the counter";
      if (priceInfo.price != null) {
        if (priceInfo.hasDiscount) {
          priceText = `₹${priceInfo.price} (${priceInfo.discountPercent}% off from ₹${priceInfo.originalPrice})`;
        } else {
          priceText = `₹${priceInfo.price}`;
        }
      }

      return {
        ...item,
        name: { en: nameEn, mr: nameMr },
        desc: { en: descEn, mr: descMr },
        categoryId: category.id,
        categoryName: category.name,
        price: priceInfo.price,
        originalPrice: priceInfo.originalPrice,
        hasDiscount: priceInfo.hasDiscount,
        discountPercent: priceInfo.discountPercent,
        priceText,
        sample: Boolean(item.sample),
        haystack: [nameEn, nameMr, descEn, descMr, category.name.en, category.name.mr].join(" ").toLowerCase()
      };
    })
  );
}

const CONCEPTS = {
  spicy: {
    query: ["spicy", "hot", "teekha", "tikhat", "chilli", "chili", "mirchi", "तिखट", "चटपट", "जाल"],
    dishes: ["chilli", "misal", "manchurian", "pav bhaji", "masala", "पोहे", "मिसळ", "चिल्ली"]
  },
  mild: {
    query: ["mild", "not spicy", "less spicy", "कमी तिखट", "सौम्य"],
    dishes: ["poha", "idli", "upma", "thali", "lassi", "shrikhand", "पोहे", "इडली", "थाळी"]
  },
  sweet: {
    query: ["sweet", "dessert", "mitha", "गोड", "gulab", "shrikhand", "puran"],
    dishes: ["gulab", "shrikhand", "puran", "lassi", "गुलाब", "श्रीखंड", "पुरण", "लस्सी"]
  },
  breakfast: {
    query: ["breakfast", "morning", "nashta", "नाश्ता", "सकाळ"],
    dishes: ["poha", "upma", "idli", "sabudana", "vada pav", "tea", "पोहे", "उपमा", "इडली", "चहा"]
  },
  light: {
    query: ["light", "healthy", "diet", "less oil", "हलक", "आरोग्य"],
    dishes: ["poha", "idli", "sambar", "dal", "salad", "lassi", "पोहे", "इडली", "वरण"]
  },
  filling: {
    query: ["filling", "heavy", "very hungry", "bharpet", "भरपेट", "खूप भूक"],
    dishes: ["thali", "biryani", "paneer", "naan", "थाळी", "बिर्याणी", "पनीर"]
  },
  crispy: {
    query: ["crispy", "fried", "crunchy", "कुरकुरीत", "तळलेलं"],
    dishes: ["crispy", "vada", "puri", "bhaji", "कुरकुरीत", "वडा", "पुरी"]
  },
  protein: {
    query: ["protein", "paneer", "dal", "sprouts", "प्रोटीन", "पनीर"],
    dishes: ["paneer", "dal", "sprouts", "misal", "पनीर", "वरण", "मिसळ"]
  },
  tea: {
    query: ["tea", "chai", "coffee", "चहा", "कॉफी"],
    dishes: ["tea", "coffee", "चहा", "कॉफी"]
  },
  thali: {
    query: ["thali", "thalli", "थाळी", "plate meal"],
    dishes: ["thali", "थाळी"]
  },
  kids: {
    query: ["kid", "child", "family", "मुलं", "कुटुंब"],
    dishes: ["poha", "idli", "vada pav", "gulab", "lassi", "पोहे", "इडली", "गुलाब"]
  }
};

const INTENTS = [
  {
    id: "hours",
    words: ["open", "close", "time", "hours", "kay", "वेळ", "उघड", "बंद", "किती वाजता"],
    answer: (lang) => {
      const state = openState();
      const c = data.copy[lang].open;
      const status = state.open
        ? `${c.openNow} · ${c.closesAt.replace("{time}", c.closeTime)}`
        : `${c.closed} · ${c.opensAt.replace("{time}", c.openTime)}`;
      return lang === "mr"
        ? `${status}. आम्ही रोज ${data.hours.display.mr} उघडे असतो.`
        : `${status}. We are open daily, ${data.hours.display.en}.`;
    }
  },
  {
    id: "location",
    words: ["where", "address", "location", "directions", "map", "कुठे", "पत्ता", "नकाशा"],
    answer: (lang) =>
      lang === "mr"
        ? `आम्ही ${data.location.phase} येथे आहोत — ${data.location.line1}, ${data.location.line2}, ${data.location.locality} ${data.location.postalCode}. "Get directions" वर टॅप करा.`
        : `We are in ${data.location.phase} — ${data.location.line1}, ${data.location.line2}, ${data.location.locality} ${data.location.postalCode}. Tap “Get directions” for the map.`
  },
  {
    id: "phone",
    words: ["phone", "call", "number", "contact", "फोन", "कॉल", "नंबर"],
    answer: (lang) =>
      lang === "mr"
        ? `फोन ${data.contact.phone.display}. फोनवरून टेबल बुकिंग किंवा ऑर्डर करू शकता.`
        : `Call ${data.contact.phone.display}. You can book a table or order over the phone.`
  },
  {
    id: "delivery",
    words: ["delivery", "order", "zomato", "swiggy", "स्विगी", "झोमॅटो", "ऑर्डर", "डिलिव्हरी"],
    answer: (lang) =>
      lang === "mr"
        ? "झोमॅटो आणि स्विगीवरून डिलिव्हरी, आणि District वर टेबल बुकिंग. अधिकृत लिंक्सची पुष्टी सुरू आहे — आत्ता फोन करा."
        : "Delivery through Zomato and Swiggy, table booking through District. The official links are being confirmed — calling is the fastest option today."
  },
  {
    id: "price",
    words: ["price", "cost", "how much", "rate", "किंमत", "किती"],
    answer: (lang) =>
      lang === "mr"
        ? `साधारण ${data.business.priceRange} प्रति व्यक्ती. पदार्थांचे दर अजून पुष्टी होत आहेत, कृपया काउंटरवर विचारा.`
        : `Roughly ${data.business.priceRange} per person. Individual dish prices are still being confirmed — please ask at the counter.`
  },
  {
    id: "veg",
    words: ["veg", "pure veg", "vegetarian", "jain", "शाकाहारी", "जैन"],
    answer: (lang) =>
      lang === "mr"
        ? "हो — आमचं संपूर्ण स्वयंपाकघर 100% शुद्ध शाकाहारी आहे, अंडीही नाहीत. जैन किंवा कमी तिखट साठी कृपया ऑर्डर करताना सांगा."
        : "Yes — the whole kitchen is 100% pure veg, with no meat or eggs. Tell us when ordering for Jain or low-spice versions."
  },
  {
    id: "rating",
    words: ["rating", "review", "star", "रेटिंग", "रिव्ह्यू", "अभिप्राय"],
    answer: (lang) =>
      lang === "mr"
        ? `Google आणि Zomato वर ${data.business.rating.google} रेटिंग, ${data.business.rating.googleReviewCountLabel} अभिप्रायांसह.`
        : `Rated ${data.business.rating.google} on Google and Zomato, from ${data.business.rating.googleReviewCountLabel} reviews.`
  }
];

const GREETINGS = ["hi", "hello", "hey", "namaste", "नमस्कार", "हॅलो", "हाय"];
const THANKS = ["thanks", "thank you", "धन्यवाद", "आभारी"];

function norm(value) {
  return String(value || "").toLowerCase().trim();
}

/** Rank dishes for a natural-language query. Exported for the menu search UI. */
export function searchDishes(query, lang = "en", limit = 6, customDishes = null, offer = null) {
  const q = norm(query);
  const dishes = allDishes(customDishes, offer);
  if (!q) return [];

  const scores = new Map();
  const bump = (dish, points) => scores.set(dish, (scores.get(dish) || 0) + points);

  for (const concept of Object.values(CONCEPTS)) {
    if (concept.query.some((word) => q.includes(word))) {
      for (const dish of dishes) {
        if (concept.dishes.some((word) => dish.haystack.includes(word))) bump(dish, 4);
      }
    }
  }

  const tokens = q.split(/[^a-z0-9\u0900-\u097F]+/).filter((token) => token.length > 2);
  for (const dish of dishes) {
    for (const token of tokens) {
      if (dish.haystack.includes(token)) {
        bump(dish, dish.name.en.toLowerCase().includes(token) ? 6 : 2);
      }
    }
  }

  if (scores.size === 0) {
    const fallback = dishes.filter((dish) => !dish.sample).slice(0, limit);
    return fallback.map((dish) => ({ dish, score: 0 }));
  }

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([dish, score]) => ({ dish, score }));
}

function pickText(dish, lang) {
  return `${dish.name[lang]} · ${dish.categoryName[lang]}`;
}

function replyIntro(lang) {
  return lang === "mr"
    ? "मी भंडाराचा थाळी-सल्लागार आहे. तुमचा मूड, वेळ किंवा भूक सांगा — मी मेनूमधून निवडतो."
    : "I’m the Bhandara thali concierge. Tell me your mood, the time of day or how hungry you are — I’ll pick from the menu.";
}

function sampleCaveat(lang, picks) {
  if (!picks.some((dish) => dish.sample)) return "";
  return lang === "mr"
    ? " (* ने चिन्हांकित पदार्थ सॅम्पल मेनूमधील आहेत; दर पुष्टी होणे बाकी आहे.)"
    : " (* marks sample-menu items; prices are still to be confirmed.)";
}

function recommendationReply(query, lang, customDishes = null, offer = null) {
  const q = norm(query);
  const matches = searchDishes(query, lang, 3, customDishes, offer).map((entry) => entry.dish);

  if (matches.length === 0) {
    return {
      reply: `${replyIntro(lang)} ${lang === "mr" ? "सध्या मेनू सॅम्पल आहे, म्हणून मी खात्रीशीर सुचवू शकत नाही." : "The menu is still a sample, so I can’t recommend confidently yet."}`,
      picks: []
    };
  }

  const reason = lang === "mr" ? "तुमच्या “{q}” साठी हे जुळतं." : "These fit your “{q}”.";
  const picks = matches.map((dish) => {
    let priceSnippet = "";
    if (dish.price != null) {
      if (dish.hasDiscount) {
        priceSnippet = ` (₹${dish.price} · ${dish.discountPercent}% OFF)`;
      } else {
        priceSnippet = ` (₹${dish.price})`;
      }
    }
    return {
      name: `${dish.name[lang]}${priceSnippet}`,
      category: dish.categoryName[lang] || dish.category,
      desc: dish.desc[lang],
      sample: Boolean(dish.sample)
    };
  });

  const line =
    lang === "mr"
      ? `थाळीतून ${matches.length} निवडी: ${matches.map((d) => d.name[lang]).join(", ")}.`
      : `From the thali, ${matches.length} picks: ${matches.map((d) => d.name[lang]).join(", ")}.`;

  return {
    reply: `${line} ${reason.replace("{q}", query)}${sampleCaveat(lang, matchingDishes(matches))}`,
    picks
  };
}

function matchingDishes(list) {
  return list;
}

function thaliReply(lang, customDishes = null, offer = null) {
  const dishes = allDishes(customDishes, offer);
  const targetNames = lang === "mr"
    ? ["फुल थाळी", "सेव भाजी", "वडा पाव", "मसाला चहा"]
    : ["Full Thali", "Sev Bhaji", "Vada Pav", "Masala Tea"];
  
  const matches = targetNames
    .map((target) => dishes.find((d) => d.name[lang]?.toLowerCase().includes(target.toLowerCase())))
    .filter(Boolean);

  const picks = (matches.length > 0 ? matches : dishes.slice(0, 4)).map((dish) => {
    let priceSnippet = "";
    if (dish.price != null) {
      if (dish.hasDiscount) {
        priceSnippet = ` (₹${dish.price} · ${dish.discountPercent}% OFF)`;
      } else {
        priceSnippet = ` (₹${dish.price})`;
      }
    }
    return {
      name: `${dish.name[lang]}${priceSnippet}`,
      category: dish.categoryName[lang] || dish.category,
      desc: dish.desc[lang],
      sample: Boolean(dish.sample)
    };
  });

  return {
    reply:
      lang === "mr"
        ? "हा एक सोपा भंडारा मेनू आहे: फुल थाळी, सेव भाजी, वडा पाव आणि मसाला चहा."
        : "A simple bhandara spread: Full Thali, Sev Bhaji, Vada Pav and Masala Tea.",
    picks
  };
}

/** Main entry point used by /api/ai and the local fallback. */
export function localAnswer({ query = "", lang = "en", mode = "chat", history = [], dishes = null, offer = null }) {
  const q = norm(query);

  if (mode === "search") {
    const results = searchDishes(query, lang, 6, dishes, offer).map(({ dish, score }) => ({
      name: dish.name[lang],
      category: dish.categoryName[lang],
      desc: dish.desc[lang],
      price: dish.price,
      hasDiscount: dish.hasDiscount,
      discountPercent: dish.discountPercent,
      sample: Boolean(dish.sample),
      score
    }));
    return {
      reply:
        results.length > 0
          ? lang === "mr"
            ? `${results.length} पदार्थ सापडले.`
            : `Found ${results.length} dishes that match.`
          : lang === "mr"
            ? "काही जुळले नाही — “तिखट”, “नाश्ता” किंवा “गोड” असं विचारून पहा."
            : "Nothing matched — try “spicy”, “breakfast” or “sweet”.",
      results
    };
  }

  for (const intent of INTENTS) {
    if (intent.words.some((word) => q.includes(word))) {
      return { reply: intent.answer(lang), picks: [] };
    }
  }

  if (GREETINGS.some((word) => q === word || q.startsWith(word + " "))) {
    return {
      reply: `${replyIntro(lang)} ${lang === "mr" ? "उदा. “कमी तिखट नाश्ता” किंवा “भरपेट थाळी”." : "Try “mild breakfast” or “a filling thali”."}`,
      picks: []
    };
  }

  if (THANKS.some((word) => q.includes(word))) {
    return {
      reply:
        lang === "mr"
          ? "धन्यवाद! भेट द्या — पोहे, थाळी आणि चहा तयार आहे."
          : "Thank you! Come by — poha, thali and chai are ready.",
      picks: []
    };
  }

  if (/thali|थाळी|combo|platter|family|कुटुंब/.test(q)) {
    return thaliReply(lang, dishes, offer);
  }

  const result = recommendationReply(query, lang, dishes, offer);
  if (result.picks.length > 0) return result;

  // Generic "what should I eat" → one safe pick per moment.
  const fallbackQuery =
    new Date().getHours() < 11 ? "breakfast" : "thali";
  return recommendationReply(fallbackQuery, lang, dishes, offer);
}

/** Compact menu + facts block for the OpenAI system prompt. */
export function menuForPrompt(customDishes = null, offer = null) {
  const dishes = allDishes(customDishes, offer);
  return dishes
    .map((item) => {
      const priceStr = item.price ? `₹${item.price}${item.hasDiscount ? ` (${item.discountPercent}% off)` : ""}` : "Price at counter";
      return `${item.name.en} / ${item.name.mr} (${item.category}): ${priceStr} — ${item.desc.en}`;
    })
    .join("\n");
}
