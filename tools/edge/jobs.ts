/* Service "jobs": open positions for the page live-jobs, from the feeds in data/jobfeeds.json. When they are older than two hours, the next visitor starts a new round. Nothing about visitors is stored. */
import { clean, type Entry, entries, serve, SITE, text, visit } from "./feeds.ts";
import { calm, type Job, kind, sort, subject, tidy } from "./positions.ts";
type Feed = { id: string; n: string; u: string; by?: string; f?: string }; type Box = Record<string, Job[]>;
const day = (s: string) => { const d = new Date(s.replace(/ (\d\d:\d\d:\d\d) Z$/, " $1 GMT")); return isNaN(+d) ? undefined : d.toISOString().slice(0, 10); };
const job = (t: string, u: string, d: number, by: string, body: string, e?: string): Job | null => { const s = subject(t, body); return s < 0 ? null : { t: tidy(t).slice(0, 200), u, d, by: calm(by).slice(0, 90), k: kind(t), s, ...(e ? { e } : {}) }; };
export function read(f: Feed, x: string): Job[] {
  // deno-lint-ignore no-explicit-any
  if (f.f === "jobtech") return (JSON.parse(x).hits || []).map((h: any) => job(String(h.headline || ""), String(h.webpage_url || ""), Math.floor(Date.parse(h.publication_date) / 1000), String(h.employer?.name || ""), String(h.description?.text || ""), day(String(h.application_deadline || "")))).filter((j: Job | null) => j && /^https:\/\/arbetsformedlingen\.se\//.test(j.u) && j.s > 0);
  return entries(x).map((e: Entry) => {
    let t = e.t, by = f.by || ""; const body = e.one("description"), u = e.u.replace(/\?TrackID=.*$/, "").replace(/\?tag=[^&]*$/, "");
    if (f.f === "split") { const m = /^(.{2,90}?): (.+)$/.exec(t); if (m) { by = m[1]; t = m[2]; } }
    if (f.f === "place") by = clean(body).slice(0, 90);
    if (f.f === "keys") by = clean(/Institution:\s*([^\r\n<[]+)/.exec(body)?.[1] || "");
    if (f.f === "creator") by = clean(e.one("dc:creator"));
    return job(t, u, e.d, by, body + " " + e.one("job:description"), day(clean(e.one("job:closingDate"))));
  }).filter((j): j is Job => !!j);
}
async function renew(old: Box) {
  const F = (JSON.parse(await text(SITE + "jobfeeds.json")).feeds as Feed[]).filter((f) => /^https:\/\//.test(f.u)).slice(0, 80), out: Box = {}; for (const f of F) if (old[f.id]) out[f.id] = old[f.id];
  const bad = await visit(F, (f, x) => { out[f.id] = sort(read(f, x)).slice(0, 40); }); console.log(`${Object.values(out).flat().length} positions from ${F.length} feeds, no answer: ${bad.join("; ") || "none"}`); return out;
}
if ("Deno" in globalThis) serve<Box>(2, 120 * 60e3, {}, renew, (box) => ({ jobs: sort(Object.values(box).flat()).slice(0, 220), feeds: Object.keys(box).length }));
