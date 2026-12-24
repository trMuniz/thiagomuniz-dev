import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// In-memory rate limit: 5 messages/hour/IP (per server instance).
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

// Telegram alert with full message (Thiago's choice), via official API.
async function pingTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
    }),
  });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const b = (body || {}) as Record<string, unknown>;
  const name = String(b.name || "").trim().slice(0, 120);
  const email = String(b.email || "").trim().slice(0, 254);
  const message = String(b.message || "").trim().slice(0, 5000);
  const company = String(b.company || "").trim();

  // Honeypot: silently drop bot submissions.
  if (company) return NextResponse.json({ ok: true });

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  // Resend (free tier). API key lives only in server env var
  // RESEND_API_KEY; destination inbox never appears in page or
  // client code. Sending domain thiagomuniz.dev must be verified
  // in Resend (DKIM/SPF DNS records) before this can deliver.
  const apiKey = process.env.RESEND_API_KEY;
  const destination = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !destination) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: "thiagomuniz.dev contact form <contact@thiagomuniz.dev>",
      to: [destination],
      reply_to: email,
      subject: `[thiagomuniz.dev] Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });
  if (!res.ok) {
    return NextResponse.json(
      { ok: false, error: "send_failed", status: res.status },
      { status: 502 }
    );
  }

  await Promise.allSettled([
    pingTelegram(`New contact on thiagomuniz.dev\n\nName: ${name}\nEmail: ${email}\n\n${message.slice(0, 3500)}`),
  ]);

  return NextResponse.json({ ok: true });
}
