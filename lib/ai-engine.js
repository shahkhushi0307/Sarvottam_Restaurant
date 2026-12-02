import data from "./data";
import { openState } from "./hours";
import MENU_CATEGORIES_DEFAULT from "./menu-data";
import { pricing } from "@/components/SarvottamAdmin";

/* ------------------------------------------------------------------ *
 * Deterministic recommendation engine for The Sarvottam Restaurant.
 * Grounded in the real Google Maps menu & listing facts.
 * ------------------------------------------------------------------ */

export function allDishes(customDishes = null, offer = null) {
  if (Array.isArray(customDishes) && customDishes.length > 0) {
    return customDishes
      .filter((item) => item.is_available !== false)
      .map((item) => {
        const priceInfo = pricing(item, offer);
        const nameEn = item.name?.en || item.name || "";
        const nameGu = item.name?.gu || item.gujaratiName || item.name_mr || nameEn;
        const descEn = item.desc?.en || item.description || "";
        const descGu = item.desc?.gu || item.description_mr || descEn;
        const catId = item.category || "paneer-main-course";
        const catName =
          typeof item.categoryName === "object"
            ? item.categoryName
            : { en: catId.replace(/-/g, " "), gu: catId };

        let priceText = "Ask at counter";
        if (priceInfo.price != null) {
          priceText = priceInfo.hasDiscount
            ? `₹${priceInfo.price} (${priceInfo.discountPercent}% off from ₹${priceInfo.originalPrice})`
            : `₹${priceInfo.price}`;
        }

        return {
          id: item.id,
          name: { en: nameEn, gu: nameGu },
          desc: { en: descEn, gu: descGu },
          categoryId: catId,
          categoryName: catName,
          gravy: item.gravy || null,
          price: priceInfo.price,
          originalPrice: priceInfo.originalPrice,
          hasDiscount: priceInfo.hasDiscount,
          discountPercent: priceInfo.discountPercent,
          priceText,
          sample: Boolean(item.sample || item.is_sample),
          haystack: [nameEn, nameGu, descEn, descGu, catName.en, catName.gu].join(" ").toLowerCase()
        };
      });
  }

  return MENU_CATEGORIES_DEFAULT.flatMap((category) =>
    category.items.map((item) => {
      const priceInfo = pricing(item, offer);
      const nameEn = item.name.en;
      const nameGu = item.name.gu || item.gujaratiName || nameEn;
      const descEn = item.desc?.en || "";
      const descGu = item.desc?.gu || descEn;

      let priceText = "Ask at counter";
      if (priceInfo.price != null) {
        priceText = priceInfo.hasDiscount
          ? `₹${priceInfo.price} (${priceInfo.discountPercent}% off from ₹${priceInfo.originalPrice})`
          : `₹${priceInfo.price}`;
      }

      return {
        ...item,
        name: { en: nameEn, gu: nameGu },
        desc: { en: descEn, gu: descGu },
        categoryId: category.id,
        categoryName: category.name,
        price: priceInfo.price,
        originalPrice: priceInfo.originalPrice,
        hasDiscount: priceInfo.hasDiscount,
        discountPercent: priceInfo.discountPercent,
        priceText,
        sample: Boolean(item.sample),
        haystack: [nameEn, nameGu, descEn, descGu, category.name.en, category.name.gu].join(" ").toLowerCase()
      };
    })
  );
}

const CONCEPTS = {
  spicy: {
    query: ["spicy", "hot", "teekha", "tikhu", "chilli", "angara", "toofani", "schezwan", "તીખું", "સ્પાઈસી"],
    dishes: ["angara", "toofani", "chilly", "schezwan", "kolhapuri", "chatpata", "hot n sour"]
  },
  mild: {
    query: ["mild", "sweet", "less spicy", "cream", "malai", "kaju", "મોળું", "મીઠું"],
    dishes: ["malai kofta", "khoya kaju", "butter masala", "korma", "shahi", "lassi", "gulab jamun"]
  },
  paneer: {
    query: ["paneer", "cottage cheese", "પનીર"],
    dishes: ["sarvottam", "paneer", "tikka", "lavabdar", "butter masala", "bhurji", "angara"]
  },
  kaju: {
    query: ["kaju", "cashew", "કાજુ"],
    dishes: ["kaju", "khoya kaju", "kaju curry", "kaju cheese"]
  },
  chinese: {
    query: ["chinese", "manchurian", "noodles", "soup", "fried rice", "hakka", "ચાઈનીઝ"],
    dishes: ["manchurian", "hakka", "manchow", "chilly", "tripple", "fried rice"]
  },
  lunch: {
    query: ["lunch", "thali", "fix lunch", "golden", "silver", "afternoon", "થાળી", "ફિક્સ લંચ"],
    dishes: ["golden lunch", "silver lunch", "dal", "roti"]
  },
  sweet: {
    query: ["sweet", "dessert", "ice cream", "gulab jamun", "મીઠાઈ", "આઈસ્ક્રીમ"],
    dishes: ["gulab jamun", "kesar pista", "american nuts", "kaju draksh", "lassi"]
  },
  roti: {
    query: ["roti", "naan", "paratha", "kulcha", "chapati", "bread", "રોટી", "નાન"],
    dishes: ["butter naan", "garlic naan", "cheese naan", "roti basket", "tandoori"]
  }
};

const INTENTS = [
  {
    id: "hours",
    words: ["open", "close", "time", "hours", "timing", "સમય", "ખુલ્લું", "બંધ"],
    answer: (lang) => {
      const state = openState();
      const c = data.copy[lang].open;
      const targetTime = state.open
        ? state.closesLabel?.[lang] || c.closeTime
        : state.opensLabel?.[lang] || c.openTime;
      const status = state.open
        ? `${c.openNow} · ${c.closesAt.replace("{time}", targetTime)}`
        : `${c.closed} · ${c.opensAt.replace("{time}", targetTime)}`;
      return lang === "gu"
        ? `${status}. અમે દરરોજ ${data.hours.display.gu} ખુલ્લા છીએ.`
        : `${status}. We are open daily for Lunch (11:00 am – 3:00 pm) and Dinner (6:30 pm – 11:00 pm).`;
    }
  },
  {
    id: "location",
    words: ["where", "address", "location", "directions", "map", "સરનામું", "ક્યાં", "નકશો"],
    answer: (lang) =>
      lang === "gu"
        ? `અમે ${data.location.full} ખાતે છીએ (રાજ એમ્પાયર, મહારાણા પ્રતાપ ચોક, ગોડાદરા). ફ્રી પાર્કિંગ ઉપલબ્ધ છે.`
        : `We are at ${data.location.full} (Plus Code: ${data.location.plusCode}). Plenty of free parking is available.`
  },
  {
    id: "phone",
    words: ["phone", "call", "number", "contact", "party", "birthday", "ફોન", "કૉલ", "નંબર", "પાર્ટી"],
    answer: (lang) =>
      lang === "gu"
        ? `કસ્ટમર કેર: ${data.contact.phone.display} (જયેશભાઈ: 99255 40755 · મહેશભાઈ: 96011 91979). બર્થડે/એનિવર્સરી પાર્ટી (૪૦+ વ્યક્તિ) અને ટેબલ બુકિંગ માટે કૉલ કરો.`
        : `Call ${data.contact.phone.display} (or Jayeshbhai 99255 40755 / Maheshbhai 96011 91979) for table reservations or party bookings (min. 40 guests).`
  },
  {
    id: "delivery",
    words: ["delivery", "order", "zomato", "swiggy", "justdial", "ઓર્ડર", "ઝોમેટો"],
    answer: (lang) =>
      lang === "gu"
        ? "તમે Zomato પરથી ઓનલાઈન ઓર્ડર કરી શકો છો અથવા ટેકઅવે/ટેબલ બુકિંગ માટે 099244 76555 પર કૉલ કરી શકો છો."
        : "You can order online via our official Zomato page or call 099244 76555 directly for takeaway and dine-in."
  },
  {
    id: "jain",
    words: ["veg", "pure veg", "vegetarian", "jain", "onion", "garlic", "જૈન", "શાકાહારી"],
    answer: (lang) =>
      lang === "gu"
        ? "હા! ધ સર્વોત્તમ રેસ્ટોરન્ટ ૧૦૦% શુદ્ધ શાકાહારી છે, અને ઓર્ડર મુજબ જૈન (ડુંગળી-લસણ વગરની) વાનગીઓ પણ ઉપલબ્ધ છે."
        : "Yes — The Sarvottam Restaurant is 100% Pure Veg, and Jain (no-onion, no-garlic) options are available on request."
  },
  {
    id: "rating",
    words: ["rating", "review", "star", "રેટિંગ", "રિવ્યુ"],
    answer: (lang) =>
      lang === "gu"
        ? `Google Maps પર 1,216+ રિવ્યુ સાથે ${data.business.rating.google} ★ રેટિંગ.`
        : `Rated ${data.business.rating.google} ★ on Google Maps across ${data.business.rating.googleReviewCountLabel} guest reviews.`
  }
];

const GREETINGS = ["hi", "hello", "hey", "namaste", "નમસ્તે", "હાય"];
const THANKS = ["thanks", "thank you", "આભાર", "ધન્યવાદ"];

function norm(value) {
  return String(value || "").toLowerCase().trim();
}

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

  const tokens = q.split(/[^a-z0-9\u0A80-\u0AFF]+/).filter((token) => token.length > 2);
  for (const dish of dishes) {
    for (const token of tokens) {
      if (dish.haystack.includes(token)) {
        bump(dish, dish.name.en.toLowerCase().includes(token) ? 6 : 2);
      }
    }
  }

  if (scores.size === 0) {
    const fallback = dishes.filter((dish) => dish.featured).slice(0, limit);
    return (fallback.length ? fallback : dishes.slice(0, limit)).map((dish) => ({ dish, score: 0 }));
  }

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([dish, score]) => ({ dish, score }));
}

function replyIntro(lang) {
  return lang === "gu"
    ? "હું ધ સર્વોત્તમ રેસ્ટોરન્ટનો મેનુ સહાયક છું. પંજાબી, કાજુ ખજાના, ચાઈનીઝ કે ફિક્સ લંચ વિશે પૂછો."
    : "I’m The Sarvottam Restaurant menu concierge. Ask me about Fix Lunch, Paneer, Kaju Khajana, Chinese, or Jain options.";
}

function recommendationReply(query, lang, customDishes = null, offer = null) {
  const matches = searchDishes(query, lang, 3, customDishes, offer).map((entry) => entry.dish);

  if (matches.length === 0) {
    return { reply: replyIntro(lang), picks: [] };
  }

  const reason = lang === "gu" ? "તમારી પસંદગી “{q}” માટે આ શ્રેષ્ઠ વિકલ્પો છે (ભાવ + GST):" : "These match “{q}” (rates + GST):";
  const picks = matches.map((dish) => {
    const priceSnippet = dish.price != null ? ` (₹${dish.price})` : "";
    return {
      name: `${dish.name[lang]}${priceSnippet}`,
      category: dish.categoryName[lang] || dish.categoryId,
      desc: dish.desc[lang],
      sample: false
    };
  });

  const line =
    lang === "gu"
      ? `મેનુમાંથી ${matches.length} ખાસ પસંદગી: ${matches.map((d) => d.name[lang]).join(", ")}.`
      : `From our menu, ${matches.length} top picks: ${matches.map((d) => d.name[lang]).join(", ")}.`;

  return {
    reply: `${line} ${reason.replace("{q}", query)}`,
    picks
  };
}

function thaliReply(lang, customDishes = null, offer = null) {
  const dishes = allDishes(customDishes, offer);
  const targetNames = ["Golden Lunch", "Silver Lunch", "Sp. Paneer Sarvottam", "Kaju Curry"];

  const matches = targetNames
    .map((target) => dishes.find((d) => d.name.en.toLowerCase().includes(target.toLowerCase())))
    .filter(Boolean);

  const picks = (matches.length > 0 ? matches : dishes.slice(0, 4)).map((dish) => ({
    name: `${dish.name[lang]}${dish.price != null ? ` (₹${dish.price})` : ""}`,
    category: dish.categoryName[lang] || dish.categoryId,
    desc: dish.desc[lang],
    sample: false
  }));

  return {
    reply:
      lang === "gu"
        ? "બપોરે ૧૧ થી ૩ વાગ્યા સુધી ગોલ્ડન લંચ (₹210) અને સિલ્વર લંચ (₹180) ઉપલબ્ધ છે, અને ડિનર માટે સ્પે. પનીર સર્વોત્તમ (₹250) ખાસ છે!"
        : "Golden Lunch (₹210) & Silver Lunch (₹180) are served 11:00 am – 3:00 pm (non-festivals), or try Sp. Paneer Sarvottam (₹250) & Kaju Curry (₹195)!",
    picks
  };
}

export function localAnswer({ query = "", lang = "en", mode = "chat", dishes = null, offer = null }) {
  const q = norm(query);

  if (mode === "search") {
    const results = searchDishes(query, lang, 6, dishes, offer).map(({ dish, score }) => ({
      name: dish.name[lang],
      category: dish.categoryName[lang],
      desc: dish.desc[lang],
      price: dish.price,
      hasDiscount: dish.hasDiscount,
      discountPercent: dish.discountPercent,
      sample: false,
      score
    }));
    return {
      reply:
        results.length > 0
          ? lang === "gu"
            ? `${results.length} વાનગીઓ મળી.`
            : `Found ${results.length} dishes that match.`
          : lang === "gu"
            ? "કંઈ મળ્યું નથી — “Paneer”, “Kaju” અથવા “Chinese” શોધી જુઓ."
            : "Nothing matched — try “Paneer”, “Kaju” or “Chinese”.",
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
      reply: `${replyIntro(lang)} ${lang === "gu" ? "દા.ત. “ફિક્સ લંચમાં શું છે?”" : "Try “What’s in Fix Lunch?” or “Best Paneer dish?”."}`,
      picks: []
    };
  }

  if (THANKS.some((word) => q.includes(word))) {
    return {
      reply:
        lang === "gu"
          ? "આપનો આભાર! ધ સર્વોત્તમ રેસ્ટોરન્ટ, રાજ એમ્પાયર, ગોડાદરામાં આપનું સ્વાગત છે."
          : "Thank you! We look forward to welcoming you at The Sarvottam Restaurant, Raj Empire, Godadara.",
      picks: []
    };
  }

  if (/thali|lunch|combo|થાळी|થાળી|ફિક્સ લંચ/.test(q)) {
    return thaliReply(lang, dishes, offer);
  }

  const result = recommendationReply(query, lang, dishes, offer);
  if (result.picks.length > 0) return result;

  return thaliReply(lang, dishes, offer);
}

export function menuForPrompt(customDishes = null, offer = null) {
  const dishes = allDishes(customDishes, offer);
  return dishes
    .map((item) => {
      const priceStr = item.price ? `₹${item.price}${item.hasDiscount ? ` (${item.discountPercent}% off)` : ""}` : "Ask at counter";
      const gravy = item.gravy ? ` [${item.gravy} gravy]` : "";
      return `${item.name.en} / ${item.name.gu} (${item.categoryName.en})${gravy}: ${priceStr}`;
    })
    .join("\n");
}
