/* Service "news": fresh headlines for the page live-news. When they are older than 30 minutes, the next visitor starts a new round. Nothing about visitors is stored. */
import { type Entry, entries, serve, SITE, text, visit } from "./feeds.ts";
type Item = [string, string, number]; type News = Record<string, Item[]>; type Feed = { id: string; n: string; u: string };
const NOT = /vacanc|job opening|we are hiring|webinar|sponsored|discount|giveaway|black friday|flash sale|\$[\d,]+ off|cuts \$|best .{0,30} deals|accident claim|injury (?:claim|lawyer)|attorney|casino|betting|lounge review/i, KEEP = 45 * 86400, EACH = 24;
export function merge(old: Item[], fresh: Item[], now = Date.now() / 1000) { const seen = new Set<string>(); return [...fresh, ...old].sort((a, b) => b[2] - a[2]).filter(([t, u, d]) => { const k = t.toLowerCase().slice(0, 70); if (NOT.test(t) || seen.has(k) || seen.has(u) || d < now - KEEP || d > now + 86400) return false; seen.add(k); seen.add(u); return true; }).slice(0, EACH); }
async function renew(old: News) {
  const F = (JSON.parse(await text(SITE + "feeds.json")) as Feed[]).filter((f) => /^https:\/\//.test(f.u) && /^[a-z]{2}$/.test(f.id)).slice(0, 60), out: News = {}; for (const f of F) { const m = merge(old[f.id] || [], []); if (m.length) out[f.id] = m; }
  const bad = await visit(F, (f, x) => { out[f.id] = merge(old[f.id] || [], entries(x).map((e: Entry): Item => [e.t, e.u, e.d])); }); console.log(`${Object.keys(out).length} of ${F.length} feeds, no answer: ${bad.join("; ") || "none"}`); return out;
}
if ("Deno" in globalThis) serve<News>(1, 30 * 60e3, {}, renew, (news) => ({ news }));
