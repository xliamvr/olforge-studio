// Proxy gerbang PIN Liamvscan: meneruskan ke worker liamvscan-pin yang sama.
// Alasan: domain workers.dev tidak terjangkau dari jaringan HP Liam;
// alamat pages.dev ini dipakai aplikasi sebagai LIAMVSCAN_PIN_GATE_URL.
// Tidak ada secret di sini; PIN tetap dicek server worker (hash di KV).
const WORKER = "https://liamvscan-pin.ilhammaulananuralrasyid.workers.dev";
const ALLOWED = new Set(["status", "setup", "verify", "check", "change", "revoke", "toggle"]);

export async function onRequest(context) {
  const parts = context.params.path || [];
  const endpoint = Array.isArray(parts) ? parts.join("/") : String(parts);
  if (!ALLOWED.has(endpoint)) {
    return new Response(JSON.stringify({ error: "not_found" }), {
      status: 404,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
  const req = context.request;
  const headers = new Headers();
  const origin = req.headers.get("Origin");
  if (origin) headers.set("Origin", origin);
  const ct = req.headers.get("Content-Type");
  if (ct) headers.set("Content-Type", ct);
  const ip = req.headers.get("CF-Connecting-IP");
  if (ip) headers.set("X-Forwarded-For", ip);
  const init = { method: req.method, headers };
  if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS") {
    init.body = await req.text();
  }
  const resp = await fetch(WORKER + "/" + endpoint, init);
  const out = new Headers(resp.headers);
  out.set("Cache-Control", "no-store");
  return new Response(resp.body, { status: resp.status, headers: out });
}
