/* Shared by the two services "news" and "jobs" (Supabase Edge Functions of this website). Pure functions, so they can be tested with node.
   Both read only the feeds listed in data/feeds.json and data/jobfeeds.json, obey robots.txt, and keep titles, links and dates. */
export const AGENT = "mission-fault-diagnostics", UA = `${AGENT} (https://github.com/21zubair/mission-fault-diagnostics)`, SITE = "https://21zubair.github.io/mission-fault-diagnostics/data/";
export async function text(u: string, ms = 15000, max = 3e6) {
  const r = await fetch(u, { headers: { "User-Agent": UA, Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, application/json, text/plain, */*;q=0.5" }, signal: AbortSignal.timeout(ms) });
  if (!r.ok) { await r.body?.cancel(); throw Object.assign(new Error(String(r.status)), { code: r.status }); }
  const t = await r.text(); if (t.length > max) throw new Error("too large"); return t;
}
/* the rules for robots: the group with our name, or the group for all; the longest rule that fits decides */
export function may(robots: string, url: string) {
  type G = { a: string[]; r: [boolean, string][] };
  const p = new URL(url), path = p.pathname + p.search, all: G[] = []; let g: G | null = null, open = false;
  for (const l of robots.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*(#.*)?$/.exec(l); if (!m) continue; const k = m[1].toLowerCase(), v = m[2];
    if (k === "user-agent") { if (!open || !g) { g = { a: [], r: [] }; all.push(g); } g.a.push(v.toLowerCase()); open = true; }
    else { open = false; if (g && (k === "allow" || k === "disallow") && v) g.r.push([k === "allow", v]); }
  }
  const mine = all.filter((x) => x.a.some((a) => a !== "*" && a && AGENT.includes(a))), use = mine.length ? mine : all.filter((x) => x.a.includes("*")); let best: [number, boolean] = [-1, true];
  for (const [ok, v] of use.flatMap((x) => x.r)) { const re = new RegExp("^" + v.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\$(?!$)/g, "\\$")); if (re.test(path) && (v.length > best[0] || (v.length === best[0] && ok))) best = [v.length, ok]; }
  return best[1];
}
const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "\u2013", mdash: "\u2014", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201c", rdquo: "\u201d", hellip: "\u2026" };
export const decode = (s: string) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => { if (e[0] === "#") { const c = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return c > 31 && c < 0x110000 ? String.fromCodePoint(c) : " "; } return ENT[e.toLowerCase()] ?? m; });
export const clean = (s: string) => decode(decode(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1"))).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
/* the entries of RSS, RDF and Atom: one(name) gives the raw text of a field */
export type Entry = { t: string; u: string; d: number; one: (n: string) => string };
export function entries(x: string): Entry[] {
  const out: Entry[] = [];
  for (const m of x.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/g)) {
    const b = m[0], one = (n: string) => new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`).exec(b)?.[1] || "", alt = [...b.matchAll(/<link\b([^>]*?)\/?>/g)].map((l) => l[1]).find((a) => /href=/.test(a) && (!/rel=/.test(a) || /rel=["']alternate/.test(a)));
    const t = clean(one("title")), u = (clean(one("link")) || decode(/href=["']([^"']+)/.exec(alt || "")?.[1] || "")).replace(/^http:/, "https:"), d = Math.floor(Date.parse(clean(one("pubDate") || one("published") || one("dc:date") || one("updated")).replace(/ (\d\d:\d\d:\d\d) Z$/, " $1 GMT")) / 1000);
    if (t && /^https:\/\/[^\s"'<>]+$/.test(u) && d) out.push({ t: t.slice(0, 220), u, d, one });
  }
  return out;
}
/* one site after the other, several sites at the same time; the rules for robots are read once for each site */
export async function visit<F extends { u: string; n: string }>(L: F[], work: (f: F, body: string) => void, pause = 400) {
  const bad: string[] = [], G = new Map<string, F[]>(); for (const f of L) { const o = new URL(f.u).origin; G.set(o, [...(G.get(o) || []), f]); }
  const rules = (o: string) => text(o + "/robots.txt", 8000, 5e5).catch((e) => e.code === 404 ? "" : null), groups = [...G]; let i = 0;
  const run = async () => { while (i < groups.length) { const [o, fs] = groups[i++], r = await rules(o); for (const f of fs) { try { if (r === null || !may(r, f.u)) throw new Error("robots are not welcome"); work(f, await text(f.u)); } catch (e) { bad.push(`${f.n} (${String((e as Error).message).slice(0, 40)})`); } if (fs.length > 1) await new Promise((k) => setTimeout(k, pause)); } } };
  await Promise.all(Array.from({ length: 10 }, run)); return bad;
}
/* one row in the table news_cache; only one round at a time, and the visitor gets the last result at once */
const FORM = "v3"; /* raise it when the stored form or a filter changes: then the next visitor starts a new round */
export const HEAD = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET, OPTIONS", "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff" };
export function serve<D>(row: number, old: number, empty: D, renew: (before: D) => Promise<D>, answer: (d: D) => Record<string, unknown>) {
  // deno-lint-ignore no-explicit-any
  const D = (globalThis as any).Deno, base = D.env.get("SUPABASE_URL"), key = D.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const db = async (q: string, method = "GET", body?: unknown) => { const r = await fetch(`${base}/rest/v1/news_cache?id=eq.${row}${q}`, { method, headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=representation" }, body: body ? JSON.stringify(body) : undefined }); if (!r.ok) throw new Error("db " + r.status); return r.json(); };
  const say = (o: unknown, status = 200, keep = 60) => new Response(JSON.stringify(o), { status, headers: { ...HEAD, "Cache-Control": keep ? `public, max-age=${keep}` : "no-store" } });
  D.serve(async (req: Request) => {
    if (req.method === "OPTIONS") return new Response(null, { headers: HEAD }); if (req.method !== "GET") return say({}, 405, 0);
    try {
      const [r] = await db("&select=at,data"), before: D = r.data?.[FORM] || empty, has = !!r.data?.[FORM]; let soon = false;
      if (!has || Date.now() - Date.parse(r.at) > old) {
        const now = Date.now(), got = await db(`&busy=lt.${new Date(now - 12e4).toISOString()}&select=id`, "PATCH", { busy: new Date(now).toISOString() }); soon = true;
        if (got.length) { const p = renew(before).then(async (v) => { const at = new Date().toISOString(); await db("", "PATCH", { at, data: { [FORM]: v } }); return { at, v }; }).catch((e) => { console.error(e); return null; }); if (!has) { const x = await p; return x ? say({ at: x.at, soon: false, ...answer(x.v) }) : say({ error: "not now" }, 503, 0); } (globalThis as any).EdgeRuntime.waitUntil(p); }
      }
      return say({ at: r.at, soon, ...answer(before) }, 200, soon ? 0 : 60);
    } catch (e) { console.error(e); return say({ error: "not now" }, 503, 0); }
  });
}
