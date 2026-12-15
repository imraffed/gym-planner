/**
 * Rate limit for the AI endpoints so a public deployment cannot be used to run up the
 * Anthropic bill. OWNED BY THE ORCHESTRATOR.
 *
 * In-memory and per server instance: effective on a single long-lived server, only a
 * first line of defence on serverless hosts (each instance counts separately). For a
 * real launch also set a spend limit on the API key and, ideally, a shared-store limiter.
 */
import { NextResponse, type NextRequest } from "next/server";

const WINDOW_MS = 10 * 60 * 1000;
const PER_IP_PER_WINDOW = Number(process.env.AI_RATE_LIMIT_PER_10_MIN ?? 20);
const GLOBAL_PER_DAY = Number(process.env.AI_RATE_LIMIT_GLOBAL_PER_DAY ?? 2000);

const hits = new Map<string, number[]>();
let day = "";
let dayCount = 0;

export function proxy(request: NextRequest) {
  if (request.method !== "POST") return NextResponse.next();
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= PER_IP_PER_WINDOW || dayCount >= GLOBAL_PER_DAY) {
    const retry = recent.length ? Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) : 3600;
    return NextResponse.json(
      { error: "rate_limited", message: "Too many AI requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retry) } },
    );
  }
  recent.push(now);
  hits.set(ip, recent);
  dayCount++;
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return NextResponse.next();
}

export const config = { matcher: "/api/:path*" };
