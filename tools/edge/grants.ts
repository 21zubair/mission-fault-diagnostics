/* Which calls for research money belong to our subject? Used by the service "funding"; tested in tests/jobs.test.js. */
import { clean, type Entry } from "./feeds.ts";
/* w: who = postdoc, group, both. s = 1: our subject in the title, 0: open to many subjects. e = last day, o = first day */
export type Grant = { t: string; u: string; by: string; w: string; s: number; d?: number; o?: string; e?: string };
const ENG = /engineering|machine|maintenance|reliab|manufactur|robot|wind (?:energy|power|turbine|farm|energy)|wind energy|turbine|aviation|aircraft|aerospace|aeronaut|propulsion|railway|\brail\b|digital twin|sensor|sensing|industrial|industry|mechanic|vibration|acoustic|tribolog|lubric|drivetrain|condition monitoring|predictive|prognos|diagnostic|structural health|non-?destructive|materials (?:testing|behaviou?r|design|to rev)|cyber-?physical|power (?:plant|system)|hydropower|energy storage|automation|smart factor|vehicle|\bship(?:ping|building|s)?\b|dynamics|control systems|instrumentation|trustworthy ai|artificial intelligence|\bai\b|data science|computational/i;
const OPEN = /postdoc|fellowship|doctoral network|staff exchange|early[- ]career|career development|starting grant|consolidator|advanced grant|synergy grant|proof of concept|erc plus|cofund|research networks?|international collaborat|new investigator|young (?:scien|invest|resea)|responsive mode|standard (?:research )?grant|choose europe/i;
const NO = /clinic|cancer|tumou?r|nurs|medic|patient|health(?! monitoring)|disease|drug|pharma|therap|biolog|genom|neuro|dementia|agri|food|crop|animal|marine bio|fisher|biodivers|ecosystem|forest|soil|cultural|heritage|humanit|theolog|gambl|child|abuse|migration|democra|social science|econom(?:y|ic|ics) of|tourism|education (?:program|for)|school|kindergart|language|scholarships? (?:for|program)|embassy|weapon|missile|munition|warfare|defen[cs]e|security threat|terror|quantum|astro|planetary|ocean drilling|weather|climate serv|water treatment|vaccin/i;
export function fits(t: string) { if (NO.test(t)) return -1; if (ENG.test(t)) return 1; return OPEN.test(t) ? 0 : -1; }
export const who = (t: string) => /postdoc|fellow|early[- ]career|starting grant|young|new investigator/i.test(t) ? (/fellow|postdoc/i.test(t) ? "postdoc" : "both") : "group";
const iso = (s: unknown) => { const d = new Date(String(s || "")); return isNaN(+d) ? undefined : d.toISOString().slice(0, 10); };
// deno-lint-ignore no-explicit-any
export function eu(j: any, today: string): Grant[] {
  // deno-lint-ignore no-explicit-any
  return (j.results || []).map((r: any) => { const m = r.metadata || {}, t = clean(String(m.title?.[0] || "")), id = String(m.identifier?.[0] || ""), L = (m.deadlineDate || []).map(iso).filter((x?: string) => x && x >= today).sort(), s = fits(t); return s < 0 || !L.length || !/^[A-Z0-9][\w.-]{5,80}$/i.test(id) ? null : { t: t.slice(0, 220), u: `https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/${id}`, by: "European Union, " + id, w: who(t), s, o: iso(m.startDate?.[0]), e: L[0] }; }).filter(Boolean);
}
const us = (s: string) => { const m = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(s || ""); return m ? `${m[3]}-${m[1]}-${m[2]}` : undefined; };
// deno-lint-ignore no-explicit-any
export function gov(j: any, today: string): Grant[] {
  // deno-lint-ignore no-explicit-any
  return (j.data?.oppHits || []).map((h: any) => { const t = clean(String(h.title || "")), s = fits(t), e = us(h.closeDate), far = !!e && e > "2040"; if (s < 0 || (e && e < today) || !/^\d+$/.test(String(h.id)) || !/^(NSF|DOE|NASA|DOT|DOC|EPA|DOI)/.test(String(h.agencyCode))) return null; return { t: t.slice(0, 220), u: `https://www.grants.gov/search-results-detail/${h.id}`, by: "United States, " + clean(String(h.agency || "")).slice(0, 70), w: who(t), s, o: us(h.openDate), ...(e && !far ? { e } : {}) }; }).filter(Boolean);
}
export function feed(E: Entry[], by: string): Grant[] { return E.map((e) => { const s = fits(e.t); return s < 0 ? null : { t: e.t, u: e.u, by, w: who(e.t), s, d: e.d }; }).filter((g): g is Grant => !!g); }
/* the next deadline first, then calls without a date, the newest first; each address and title once */
export function sort(L: Grant[], today: string) { const seen = new Set<string>(); return L.filter((g) => !g.e || g.e >= today).sort((a, b) => (a.e ? 0 : 1) - (b.e ? 0 : 1) || (a.e || "").localeCompare(b.e || "") || (b.d || 0) - (a.d || 0)).filter((g) => { const k = g.t.toLowerCase(); if (seen.has(k) || seen.has(g.u)) return false; seen.add(k); seen.add(g.u); return true; }); }
