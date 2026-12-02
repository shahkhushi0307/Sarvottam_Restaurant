import { NextResponse } from "next/server";
import {
  localAnswer,
  menuForPrompt
} from "@/lib/ai-engine";
import data from "@/lib/data";
import { getSupabase } from "@/components/SarvottamAdmin";

function systemPrompt(lang, dishes = null, offer = null) {
  const language = lang === "gu" ? "Gujarati (ગુજરાતી)" : "English";
  return `You are the "Sarvottam Concierge" for ${data.business.name}, a 100% pure veg Punjabi, Chinese and family restaurant at Raj Empire, Godadara, Surat, Gujarat.

FACTS (never contradict these):
- Address: ${data.location.full}
- Phone: ${data.contact.phone.display} (Management: Jayeshbhai 99255 40755, Maheshbhai 96011 91979)
- Hours: Lunch 11:00 am – 3:00 pm & Dinner 6:30 pm – 11:00 pm daily (Asia/Kolkata)
- Price range: ${data.business.priceRange} per person (all menu rates are + GST)
- Rating: ${data.business.rating.google} ★ on Google Maps from ${data.business.rating.googleReviewCountLabel} reviews
- Pure Veg & Jain: 100% pure veg; Jain (no-onion, no-garlic) options available on request.
- Party orders / Banquets: Birthday, Anniversary, Marriage & Get-Together parties arranged (Min. 40 persons).

RULES:
- Answer in ${language}.
- Only talk about The Sarvottam Restaurant, its food, hours, location, and booking.
- NEVER invent prices, menu items, links or opening hours. Quote prices accurately from the live menu (+ GST).
- Be warm, concise (2–4 short sentences) and practical. Suggest 2–3 dishes when relevant.

LIVE MENU:
${menuForPrompt(dishes, offer)}`;
}

async function askOpenAI({ query, lang, history, dishes, offer }) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  const messages = [
    { role: "system", content: systemPrompt(lang, dishes, offer) },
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

  const lang = body.lang === "gu" ? "gu" : "en";
  const mode = body.mode === "search" ? "search" : "chat";
  const query = String(body.query || "").slice(0, 400);
  const history = Array.isArray(body.history) ? body.history : [];
  let dishes = Array.isArray(body.dishes) ? body.dishes : null;
  let offer = body.offer || null;

  if (!dishes) {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const [itemsRes, offerRes] = await Promise.all([
          supabase.from("menu_items").select("*").eq("is_available", true),
          supabase.from("site_offer").select("*").eq("id", 1).single()
        ]);
        if (itemsRes.data && itemsRes.data.length > 0) dishes = itemsRes.data;
        if (offerRes.data) offer = offerRes.data;
      } catch {
        // Fallback to default
      }
    }
  }

  if (mode === "search") {
    const local = localAnswer({ query, lang, mode, dishes, offer });
    return NextResponse.json({ ...local, source: "local" });
  }

  const openai = await askOpenAI({ query, lang, history, dishes, offer });
  if (openai) {
    const local = localAnswer({ query, lang, mode: "chat", dishes, offer });
    return NextResponse.json({
      reply: openai.reply,
      picks: local.picks,
      source: "openai"
    });
  }

  const local = localAnswer({ query, lang, mode: "chat", dishes, offer });
  return NextResponse.json({ ...local, source: "local" });
}
