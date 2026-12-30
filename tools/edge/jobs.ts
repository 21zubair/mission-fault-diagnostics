/* Service "jobs": open positions for the page live-jobs, from the feeds in data/jobfeeds.json, and calls for research money for the page live-funding. When they are older than two hours, the next visitor starts a new round. Nothing about visitors is stored. */
import { clean, type Entry, entries, serve, SITE, text, visit } from "./feeds.ts";
import { list, money, type Purse } from "./funding.ts";
import { calm, far, type Job, kind, sort, subject, tidy } from "./positions.ts";
type Feed = { id: string; n: string; u: string; by?: string; f?: string }; type Box = Record<string, Job[]>; type All = { jobs: Box; money: Purse; paid: number; quiet?: string[] };
const day = (s: string) => { const d = new Date(s.replace(/ (\d\d:\d\d:\d\d) Z$/, " $1 GMT")); return isNaN(+d) ? undefined : d.toISOString().slice(0, 10); };
const job = (t: string, u: string, d: number, by: string, body: string, e?: string): Job | null => { const s = subject(t, body); return s < 0 ? null : { t: calm(tidy(t)).slice(0, 200), u, d, by: calm(by).slice(0, 90), k: kind(t), s, ...(e ? { e } : {}), ...(far(t, body) ? { r: 1 as const } : {}) }; };
export function read(f: Feed, x: string): Job[] {
  // deno-lint-ignore no-explicit-any
  if (f.f === "jobtech") return (JSON.parse(x).hits || []).map((h: any) => job(String(h.headline || ""), String(h.webpage_url || ""), Math.floor(Date.parse(h.publication_date) / 1000), String(h.employer?.name || ""), String(h.description?.text || ""), day(String(h.application_deadline || "")))).filter((j: Job | null) => j && /^https:\/\/arbetsformedlingen\.se\//.test(j.u) && j.s > 0);
  return entries(x).map((e: Entry) => {
    let t = e.t, by = f.by || ""; const body = e.one("description"), u = e.u.replace(/\?TrackID=.*$/, "").replace(/\?tag=[^&]*$/, "");
    if (f.f === "split") { const m = /^(.{2,90}?): (.+)$/.exec(t); if (m) { by = m[1]; t = m[2]; } }
    if (f.f === "place") by = clean(body).slice(0, 90);
    if (f.f === "keys") by = clean(/Institution:\s*([^\r\n<[]+)/.exec(body)?.[1] || "");
    return job(t, u, e.d, by, body + " " + e.one("job:description"), day(clean(e.one("job:closingDate"))));
  }).filter((j): j is Job => !!j);
}
async function places(old: Box): Promise<[Box, string[]]> {
  const F = (JSON.parse(await text(SITE + "jobfeeds.json")).feeds as Feed[]).filter((f) => /^https:\/\//.test(f.u)).slice(0, 80), out: Box = {}; for (const f of F) if (old[f.id]) out[f.id] = old[f.id];
  const bad = await visit(F, (f, x) => { out[f.id] = sort(read(f, x)).slice(0, 40); }); console.log(`${Object.values(out).flat().length} positions from ${F.length} feeds, no answer: ${bad.join("; ") || "none"}`); return [out, bad];
}
/* the calls for money change slowly: they are read again after six hours */
async function renew(old: All): Promise<All> { const late = Date.now() - old.paid > 6 * 3600e3, [[jobs, quiet], purse] = await Promise.all([places(old.jobs), late ? money(old.money) : old.money]); return { jobs, money: purse, paid: late ? Date.now() : old.paid, quiet }; }
if ("Deno" in globalThis) serve<All>(2, 120 * 60e3, { jobs: {}, money: {}, paid: 0 }, renew, (a) => ({ jobs: sort(Object.values(a.jobs).flat()).slice(0, 220), feeds: Object.keys(a.jobs).length, grants: list(a.money).slice(0, 220), from: Object.keys(a.money), quiet: a.quiet }));
