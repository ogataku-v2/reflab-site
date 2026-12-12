// REFLAB. 同期用の関数。メモ・ボード・お気に入りを Netlify Blobs に1つの JSON として保存する
import { createHash, timingSafeEqual } from "node:crypto";

const KEYS = ["rl_memo", "rl_boards", "rl_favs"];
const MAX_BYTES = 1024 * 1024;
const ORIGINS = [
  "https://neon-capybara-333049.netlify.app",
  "http://localhost:8765",
  "http://127.0.0.1:8765",
];

function corsHeaders(origin) {
  const ok = ORIGINS.includes(origin) || /^http:\/\/(\d{1,3}\.){3}\d{1,3}:8765$/.test(origin || "");
  return ok
    ? {
        "access-control-allow-origin": origin,
        "access-control-allow-headers": "content-type, x-sync-key",
        "access-control-allow-methods": "POST, OPTIONS",
        vary: "origin",
      }
    : {};
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });
}

function sameKey(a, b) {
  const ha = createHash("sha256").update(String(a)).digest();
  const hb = createHash("sha256").update(String(b)).digest();
  return timingSafeEqual(ha, hb);
}

export function mergeKeys(stored, incoming) {
  const out = {};
  for (const k of KEYS) {
    const a = stored && stored[k];
    const b = incoming && incoming[k];
    if (a && b) out[k] = b.t > a.t ? b : a;
    else if (a || b) out[k] = a || b;
  }
  return out;
}

export async function handle(req, store, secret) {
  const cors = corsHeaders(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405, cors);
  if (!secret) return json({ error: "SYNC_KEY is not set" }, 503, cors);
  if (!sameKey(req.headers.get("x-sync-key") || "", secret)) return json({ error: "auth" }, 401, cors);

  const text = await req.text();
  if (text.length > MAX_BYTES) return json({ error: "too large" }, 413, cors);
  let incoming = {};
  try {
    const body = JSON.parse(text || "{}");
    for (const k of KEYS) {
      const e = body.keys && body.keys[k];
      if (e && typeof e.t === "number" && Number.isFinite(e.t) && e.v !== undefined) incoming[k] = { v: e.v, t: e.t };
    }
  } catch {
    return json({ error: "bad json" }, 400, cors);
  }
  const stored = (await store.get("state", { type: "json" })) || {};
  const merged = mergeKeys(stored, incoming);
  if (JSON.stringify(merged) !== JSON.stringify(stored)) await store.setJSON("state", merged);
  return json({ keys: merged }, 200, cors);
}

export default async (req) => {
  const { getStore } = await import("@netlify/blobs");
  return handle(req, getStore("reflab-sync"), process.env.SYNC_KEY);
};

export const config = { path: "/api/sync" };
