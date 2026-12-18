/**
 * Tropical Modifications — commission request relay.
 * Receives the website form as JSON and posts a Discord embed
 * to a staff channel. The webhook URL stays secret on Cloudflare.
 *
 * Secrets / vars (see worker/README.md):
 *   DISCORD_WEBHOOK_URL  (secret)  Discord channel webhook
 *   ALLOWED_ORIGIN       (var)     e.g. https://ohhredicl.github.io
 */

const LIMITS = {
  name: 80, discord: 40, server: 100, service: 20, department: 100,
  quantity: 100, budget: 30, deadline: 20, description: 2000, references: 500,
};
const SERVICES = {
  eup: "EUP uniforms", patches: "Patches & badges", liveries: "Vehicle liveries",
  clothing: "Clothing pack", fixes: "Fixes & optimization",
  bundle: "Server bundle / multiple", other: "Something else",
};
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX = 3;                    // requests per IP per window (per isolate)
const hits = new Map();

function cors(origin, env) {
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
  const ok = allowed.length === 0 || allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin || "*" : allowed[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

// Stop @everyone / role pings and markdown link tricks in user text
function clean(v, max) {
  return String(v ?? "")
    .slice(0, max)
    .replace(/@/g, "@​")
    .trim();
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > RATE_MAX;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, headers);

    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (allowed.length && !allowed.includes(origin)) {
      return json({ error: "Origin not allowed" }, 403, headers);
    }
    if (!env.DISCORD_WEBHOOK_URL) return json({ error: "Relay not configured" }, 500, headers);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) return json({ error: "Too many requests, try again later" }, 429, headers);

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ error: "Invalid request" }, 400, headers);
    }
    if (typeof data !== "object" || data === null) return json({ error: "Invalid request" }, 400, headers);

    // Honeypot: real users never fill this
    if (data.website) return json({ ok: true }, 200, headers);

    const f = {};
    for (const [k, max] of Object.entries(LIMITS)) f[k] = clean(data[k], max);

    if (!f.name || !f.discord || !f.service || f.description.length < 20) {
      return json({ error: "Please fill in all required fields" }, 400, headers);
    }
    if (data.tos !== "agreed") return json({ error: "You must agree to the terms of service" }, 400, headers);
    if (!SERVICES[f.service]) return json({ error: "Unknown service" }, 400, headers);

    const field = (name, value, inline = true) =>
      value ? { name, value: value.slice(0, 1024), inline } : null;

    const waitlist = data.waitlist === "yes";
    const embed = {
      title: waitlist ? "New waitlist request (queue full)" : "New commission request",
      color: waitlist ? 0xde5fb9 : 0xf6b057,
      fields: [
        field("Name", f.name),
        field("Discord", f.discord),
        field("Server", f.server),
        field("Service", SERVICES[f.service]),
        field("Department", f.department),
        field("Quantity / scope", f.quantity),
        field("Budget", f.budget),
        field("Deadline", f.deadline),
        field("Details", f.description, false),
        field("References", f.references, false),
      ].filter(Boolean),
      footer: { text: "Tropical Modifications · website request" },
      timestamp: new Date().toISOString(),
    };

    const res = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "Tropical Modifications",
        embeds: [embed],
        allowed_mentions: { parse: [] },
      }),
    });

    if (!res.ok) return json({ error: "Could not deliver request" }, 502, headers);
    return json({ ok: true }, 200, headers);
  },
};
