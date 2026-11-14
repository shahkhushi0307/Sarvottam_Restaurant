import { NextResponse } from "next/server";
import {
  localAnswer,
  menuForPrompt
} from "@/lib/ai-engine";
import data from "@/lib/data";

function systemPrompt(lang) {
  const language = lang === "mr" ? "Marathi (Devanagari)" : "English";
  return `You are the "Thali Concierge" for ${data.business.name}, a 100% pure veg restaurant in Hinjawadi Phase 1, Pune.

FACTS (never contradict these):
- Address: ${data.location.full}
- Phone: ${data.contact.phone.display}
- Hours: ${data.hours.display.en} daily (Asia/Kolkata)
- Price: ${data.business.priceRange} per person
- Rating: ${data.business.rating.google} on Google and Zomato from ${data.business.rating.googleReviewCountLabel} reviews
- Delivery: Zomato and Swiggy (official links pending). Table booking: District.

RULES:
- Answer in ${language}.
- Only talk about this restaurant, its food, hours, location and booking.
- NEVER invent prices, menu items, links or opening hours. Prices are "to be confirmed".
- The menu is currently a SAMPLE menu. When recommending a sample dish, say so briefly.
- Be warm, concise (2–4 short sentences) and practical. Suggest 2–3 dishes when relevant.
- Do not claim to be human and do not invent reviews.

MENU (sample = placeholder dish):
${menuForPrompt()}`;
}

async function askOpenAI({ query, lang, history }) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  const messages = [
    { role: "system", content: systemPrompt(lang) },
    ...history.slice(-6).map((message) => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: String(message.content || "").slice(0, 600)
    })),
    { role: "user", content: String(query || "").slice(0, 600) }
  ];

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.6,
      max_tokens: 320,
      messages
    }),
    signal: AbortSignal.timeout(12000)
  });

  if (!response.ok) return null;
  const payload = await response.json();
  const reply = payload?.choices?.[0]?.message?.content?.trim();
  return reply ? { reply } : null;
}

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const lang = body.lang === "mr" ? "mr" : "en";
  const mode = body.mode === "search" ? "search" : "chat";
  const query = String(body.query || "").slice(0, 400);
  const history = Array.isArray(body.history) ? body.history : [];

  if (mode === "search") {
    const local = localAnswer({ query, lang, mode });
    return NextResponse.json({ ...local, source: "local" });
  }

  const openai = await askOpenAI({ query, lang, history });
  if (openai) {
    const local = localAnswer({ query, lang, mode: "chat" });
    return NextResponse.json({
      reply: openai.reply,
      picks: local.picks,
      source: "openai"
    });
  }

  const local = localAnswer({ query, lang, mode: "chat" });
  return NextResponse.json({ ...local, source: "local" });
}
