/* Service "funding": open and coming calls for research money, from three official sources: the portal of the European Union, Grants.gov of the United States and UK Research and Innovation. New round after six hours. Nothing about visitors is stored. */
import { entries, may, serve, text, UA } from "./feeds.ts";
import { eu, feed, gov, type Grant, sort } from "./grants.ts";
type Box = Record<string, Grant[]>;
const WORDS = ["mechanical engineering", "predictive maintenance", "condition monitoring", "manufacturing engineering", "wind energy", "reliability", "robotics", "aeronautics", "early career engineering", "postdoctoral fellowship engineering"];
const part = (o: unknown) => new Blob([JSON.stringify(o)], { type: "application/json" });
const json = async (u: string, o: RequestInit) => { const r = await fetch(u, { ...o, headers: { "User-Agent": UA, ...(o.headers || {}) }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error(u.slice(8, 40) + " " + r.status); return r.json(); };
async function europe(today: string) {
  const out: Grant[] = [];
  for (let page = 1; page <= 8; page++) { const f = new FormData(); f.append("query", part({ bool: { must: [{ terms: { type: ["1", "2", "8"] } }, { terms: { status: ["31094501", "31094502"] } }, { range: { deadlineDate: { gte: today } } }] } })); f.append("languages", part(["en"])); f.append("sort", part({ field: "deadlineDate", order: "ASC" }));
    const j = await json(`https://api.tech.ec.europa.eu/search-api/prod/rest/search?apiKey=SEDIA&text=***&pageSize=100&pageNumber=${page}`, { method: "POST", body: f }); out.push(...eu(j, today)); if (page === 1) console.log("EU total", j.totalResults); if (!j.results?.length || page * 100 >= j.totalResults) break; }
  return out;
}
async function states(today: string) { const out: Grant[] = []; for (const keyword of WORDS) out.push(...gov(await json("https://api.grants.gov/v1/api/search2", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ keyword, oppStatuses: "forecasted|posted", rows: 100 }) }), today)); return out; }
async function kingdom(old: Grant[]) { const u = "https://www.ukri.org/opportunity/feed/", r = await text("https://www.ukri.org/robots.txt").catch(() => ""); if (!may(r, u)) return old; const now = Date.now() / 1000; return [...feed(entries(await text(u)), "United Kingdom, UK Research and Innovation"), ...old].filter((g) => (g.d || 0) > now - 60 * 86400); }
async function renew(old: Box) {
  const today = new Date().toISOString().slice(0, 10), out: Box = { ...old }; await Promise.all(([["eu", () => europe(today)], ["us", () => states(today)], ["uk", () => kingdom(old.uk || [])]] as [string, () => Promise<Grant[]>][]).map(async ([k, f]) => { try { const L = sort(await f(), today); if (L.length) out[k] = L.slice(0, 160); console.log(k, L.length); } catch (e) { console.error(k, String(e)); } })); return out;
}
if ("Deno" in globalThis) serve<Box>(3, 6 * 3600e3, {}, renew, (box) => ({ grants: sort(Object.values(box).flat(), new Date().toISOString().slice(0, 10)), from: Object.keys(box) }));
