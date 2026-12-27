// REFLAB. 同期用の関数（Cloudflare Pages Functions）。
// メモ・ボード・お気に入りを Cloudflare KV（バインディング名 SYNC）に1つの JSON として保存する。
// 合言葉は環境変数 SYNC_KEY（秘密）。サイトの中には書かない。

const KEYS = ["rl_memo", "rl_boards", "rl_favs"];
const MAX_BYTES = 1024 * 1024;
const LOCAL_ORIGINS = ["http://localhost:8765", "http://127.0.0.1:8765"];

function corsHeaders(origin, selfOrigin) {
  const ok =
    !!origin &&
    (origin === selfOrigin ||
      LOCAL_ORIGINS.includes(origin) ||
      /^http:\/\/(\d{1,3}\.){3}\d{1,3}:8765$/.test(origin));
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

async function sha256(s) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(s))));
}

// ハッシュにしてから全バイトを比べる（長さや途中の一致で差が出ないようにする）
export async function sameKey(a, b) {
  const [ha, hb] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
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

// store: { get(key, {type:"json"}) , setJSON(key, value) }
export async function handle(req, store, secret, selfOrigin) {
  const cors = corsHeaders(req.headers.get("origin"), selfOrigin);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405, cors);
  if (!secret) return json({ error: "SYNC_KEY is not set" }, 503, cors);
  if (!(await sameKey(req.headers.get("x-sync-key") || "", secret))) return json({ error: "auth" }, 401, cors);

  const text = await req.text();
  if (text.length > MAX_BYTES) return json({ error: "too large" }, 413, cors);
  const incoming = {};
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

export async function onRequest({ request, env }) {
  if (!env.SYNC) return json({ error: "KV binding SYNC is not set" }, 503, {});
  const store = {
    get: (k) => env.SYNC.get(k, { type: "json" }),
    setJSON: (k, v) => env.SYNC.put(k, JSON.stringify(v)),
  };
  return handle(request, store, env.SYNC_KEY, new URL(request.url).origin);
}
