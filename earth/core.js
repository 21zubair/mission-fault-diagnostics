// Calculations of the page "Live Earth": orbits, sun, moving on, codes, weather windows, and which work is possible now.
// No page and no network here, so that Node can test it (tests/earth.test.js).
export const D = Math.PI / 180, RE = 6371.0088, MU = 398600.4418, EQ = 6378.137;
const num = v => { const x = parseFloat(v); return Number.isFinite(x) ? x : null; };

/* ---------- satellites ---------- */
/* orbit elements in the CSV form of CelesTrak */
export function parseOrbits(csv) {
  const [head, ...L] = csv.trim().split(/\r?\n/), H = head.split(','); if (!H.includes('NORAD_CAT_ID')) return [];
  return L.map(l => { const c = l.split(','), o = {}; if (c.length < H.length) return null; const extra = c.length - H.length; H.forEach((h, i) => o[h] = i ? c[i + extra] : c.slice(0, extra + 1).join(',')); for (const k of ['MEAN_MOTION', 'ECCENTRICITY', 'INCLINATION', 'RA_OF_ASC_NODE', 'ARG_OF_PERICENTER', 'MEAN_ANOMALY', 'BSTAR', 'MEAN_MOTION_DOT', 'MEAN_MOTION_DDOT', 'NORAD_CAT_ID', 'REV_AT_EPOCH']) if (o[k] !== undefined) o[k] = +o[k]; return o.MEAN_MOTION > 0 ? o : null; }).filter(Boolean);
}
/* height, period and slow sinking of an orbit. The field MEAN_MOTION_DOT holds half of the change per day, as in the old two-line sets. */
export function orbit(o) {
  const n = o.MEAN_MOTION * 2 * Math.PI / 86400, a = Math.cbrt(MU / (n * n)), y = /^(\d{4})-/.exec(o.OBJECT_ID || '');
  const h1 = a * (1 - o.ECCENTRICITY) - EQ, h2 = a * (1 + o.ECCENTRICITY) - EQ, T = 1440 / o.MEAN_MOTION;
  return { a, low: h1, high: h2, period: T, sink: -(2 / 3) * a * (2 * o.MEAN_MOTION_DOT) / o.MEAN_MOTION * 1000, launch: y ? +y[1] : null, kind: Math.abs(T - 1436) < 25 ? 'geo' : h2 < 2000 ? 'low' : 'mid' };
}

/* sinking in words. More than 100 km a day, or strong rising, comes from orbit data that no longer fit: the satellite steers or is about to burn up */
export const sinking = f => f.sink < -1e5 || f.sink > 2e4 ? 'orbit changes fast' : f.sink > 50 ? 'rises' : f.sink > -5 ? 'keeps its height' : `sinks about ${f.sink < -950 ? (-f.sink / 1000).toFixed(1) + ' km' : Math.max(10, Math.round(-f.sink / 10) * 10) + ' m'} a day`;
/* what a satellite is for, read from its name and orbit. Order matters: the first match counts. */
export const USE = [['net', 'Internet and phone'], ['nav', 'Navigation'], ['wx', 'Weather'], ['sea', 'Watches the ocean'], ['land', 'Watches the land'], ['sta', 'Space stations'], ['oth', 'Science and others']];
const RULE = [
  ['sea', /^(SENTINEL-[36]|JASON|SWOT|HAIYANG|HY-[1-4]|CFOSAT|OCEANSAT|EOS-06|CRYOSAT|SARAL|PACE\b|GCOM|SHIZUKU|AQUA\b|SITRO-AIS|APRIZESAT|NORSAT|HAISI|SMOS)/],
  ['wx', /^(NOAA|METEOR|METOP|FENGYUN|FY-|GOES|HIMAWARI|METEOSAT|MSG|MTG|INSAT-3D|ELEKTRO|ARKTIKA|DMSP|SUOMI|JPSS|TOMORROW|TIANMU|YUNYAO|YUNHAI|GNOMES|GEO-KOMPSAT-2A|COSMIC|FORMOSAT-7|EWS-G|AWS\b)/],
  ['nav', /^(NAVSTAR|GPS|BEIDOU|GALILEO|GSAT0|QZS|IRNSS|NVS-|CENTISPACE|GLONASS)/],
  ['land', /^(LANDSAT|SENTINEL-[12]|GAOFEN|FLOCK|SKYSAT|PELICAN|TANAGER|SPOT |PLEIADES|PNEO|WORLDVIEW|GEOEYE|LEGION|JILIN|ZIYUAN|ZY-|CBERS|RESURS|KANOPUS|ALOS|SAOCOM|RADARSAT|RCM-|TERRASAR|TANDEM-X|COSMO-SKYMED|CSG-|PAZ\b|NISAR|ICESAT|TERRA$|GHGSAT|WILDFIRE|FOREST|SUPERVIEW|GAOJING|TIANHUI|TRIPLESAT|DEIMOS|NUSAT|ICEYE|CAPELLA|UMBRA|QPS-SAR|STRIX|GRUS|HODOYOSHI|KOMPSAT|CARTOSAT|RESOURCESAT|RISAT|EOS-0[478]|PRISMA|ENMAP|SMAP|GRACE|LUTAN|PIESAT|GLOBAL-|PRSS|PRSC|EROS|OHS|IRIDE|HUANJING|HJ-|KHALIFASAT|GOKTURK|BKA|THEOS|VENUS|SIWEI|BIOMASS|HAMMER|VIVID-I|EOS SAT)/],
  ['net', /^(STARLINK|ONEWEB|KUIPER|LEO-|QIANFAN|HULIANWANG|IRIDIUM|GLOBALSTAR|GEESAT|ORBCOMM|GONETS|RASSVET|TIANQI|KINEIS|INTELSAT|SES|EUTELSAT|INMARSAT|ASTRA|GALAXY|ZHONGXING|CHINASAT|APSTAR|ASIASAT|PAKSAT|TURKSAT|NILESAT|ARABSAT|VIASAT|ECHOSTAR|DIRECTV|TELSTAR|ANIK|AMAZONAS|HISPASAT|YAMAL|EXPRESS|THAICOM|MEASAT|JCSAT|BSAT|SUPERBIRD|TDRS|CONNECTA|LYNK|SPACEMOBILE|SATELIOT|ASTROCAST|BLUEBIRD|BLUEWALKER|O3B|GSAT-|SXM|SIRIUS|XM-|HOTBIRD|YAHSAT|AL YAH|STAR ONE|KOREASAT|OPTUS|NBN|SKY MUSTER|VINASAT|BADR|ABS-|AMOS|SKYNET|THURAYA|TIANTONG)/]];
export function use(o) { const n = o.OBJECT_NAME || '', id = o.NORAD_CAT_ID; if (id === 25544 || id === 48274 || /^(ISS|CSS) \(/.test(n) || /^(SHENZHOU|SOYUZ-MS|PROGRESS-MS|CREW DRAGON|CARGO DRAGON|TIANZHOU|CYGNUS|STARLINER|DREAM CHASER)/.test(n)) return 'sta'; for (const [k, q] of RULE) if (q.test(n)) return k; if (/^COSMOS/.test(n) && Math.abs(o.MEAN_MOTION - 2.131) < .02) return 'nav'; return Math.abs(o.MEAN_MOTION - 1.0027) < .01 && o.INCLINATION < 12 ? 'net' : 'oth'; }
/* number of satellites higher than e degrees above the horizon of a place; A: list of [x, y, z] in Earth radii, axes as in orbit-worker.js */
export function above(A, lat, lon, e = 10) { const c = Math.cos(lat * D), u = [Math.sin(lon * D) * c, Math.sin(lat * D), Math.cos(lon * D) * c], q = Math.sin(e * D); let n = 0; for (const p of A) { const x = p[0] - u[0], y = p[1] - u[1], z = p[2] - u[2]; if (x * u[0] + y * u[1] + z * u[2] > q * Math.hypot(x, y, z)) n++; } return n; }

/* ---------- sun ---------- */
export function sun(ms) {
  const d = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * D, q = 280.459 + .98564736 * d, l = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D, e = (23.439 - 3.6e-7 * d) * D;
  const lat = Math.asin(Math.sin(e) * Math.sin(l)) / D, ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / D, st = (18.697374558 + 24.06570982441908 * d) * 15; return { lat, lon: wrap(ra - st) };
}
export const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
export const sunHeight = (s, lat, lon) => Math.asin(Math.sin(lat * D) * Math.sin(s.lat * D) + Math.cos(lat * D) * Math.cos(s.lat * D) * Math.cos((lon - s.lon) * D)) / D;
/* the line between day and night, and the dark side as one area */
export function night(s) {
  const la = Math.abs(s.lat) < .3 ? .3 * (s.lat < 0 ? -1 : 1) : s.lat, L = []; for (let x = -180; x <= 180; x += 2) L.push([x, Math.atan(-Math.cos((x - s.lon) * D) / Math.tan(la * D)) / D]);
  const p = la < 0 ? 85.051 : -85.051, c = L.map(([x, y]) => [x, Math.max(-85.051, Math.min(85.051, y))]); return { line: c, area: [...c, [180, p], [-180, p], c[0]] };
}

/* ---------- moving on ---------- */
/* point after a way of d km on course c */
export function go(lat, lon, c, d) { const r = d / RE, a = lat * D, b = c * D, s = Math.asin(Math.sin(a) * Math.cos(r) + Math.cos(a) * Math.sin(r) * Math.cos(b)); return [s / D, wrap(lon + Math.atan2(Math.sin(b) * Math.sin(r) * Math.cos(a), Math.cos(r) - Math.sin(a) * Math.sin(s)) / D)]; }
export const dist = (a, b, c, d) => 2 * RE * Math.asin(Math.sqrt(Math.sin((c - a) * D / 2) ** 2 + Math.cos(a * D) * Math.cos(c * D) * Math.sin((d - b) * D / 2) ** 2));
/* cut a line where it leaves the map on one side and comes back on the other */
export const cut = P => { const out = [[]]; P.forEach((p, i) => { if (i && Math.abs(p[0] - P[i - 1][0]) > 180) out.push([]); out.at(-1).push(p); }); return out.filter(l => l.length > 1); };

/* ---------- ships ---------- */
export const NAV = ['Under way with engine', 'At anchor', 'Not under command', 'Limited in its movements', 'Limited by its draught', 'Moored', 'Aground', 'Fishing', 'Under way with sails', '', '', 'Towing astern', 'Pushing ahead or towing alongside', '', 'Distress beacon switched on', 'Not stated'];
export const shipType = c => c >= 100 || !c ? 'Ship, kind not stated' : { 30: 'Fishing vessel', 31: 'Towing vessel', 32: 'Towing vessel', 33: 'Dredger', 34: 'Diving ship', 50: 'Pilot boat', 51: 'Rescue vessel', 52: 'Tug', 53: 'Port tender', 54: 'Oil-fighting vessel', 58: 'Medical transport' }[c] || { 2: 'Wing-in-ground craft', 4: 'Fast craft', 6: 'Passenger ship', 7: 'Cargo ship', 8: 'Tanker', 9: 'Special vessel' }[Math.floor(c / 10)] || 'Ship, kind not stated';
/* warships, police boats and private yachts are not shown */
export const showShip = c => ![35, 36, 37, 55].includes(c);

/* ---------- aircraft ---------- */
export const phase = a => a.gnd ? (a.gs < 3 ? 'parked' : a.gs < 45 ? 'taxi' : 'runway') : a.vr > 400 ? 'climb' : a.vr < -400 ? 'descent' : a.alt > 24000 ? 'cruise' : 'level';
export const PHASE = { parked: 'Standing on the ground', taxi: 'Rolling on the ground', runway: 'On the runway', climb: 'Climbing', descent: 'Descending', cruise: 'Steady cruise', level: 'Level flight, low' };

/* ---------- wind turbines ---------- */
export const windState = v => v < 3 ? 'wait' : v < 12 ? 'part' : v <= 25 ? 'full' : 'storm';
export const WIND = { wait: 'Too little wind here now: a turbine idles', part: 'At this wind a turbine normally runs at part load', full: 'At this wind a turbine normally runs at full load', storm: 'Storm: at this wind a normal turbine stops itself' };
/* share of the rated power at wind speed v, a general curve */
export const share = v => v < 3 || v > 25 ? 0 : v >= 12 ? 1 : ((v ** 3 - 27) / (1728 - 27));
/* rotor speed: tip runs 7.5 times as fast as the wind, at most 80 m/s */
export const rotor = (v, dia) => v < 3 || v > 25 ? 0 : Math.min(7.5 * v, 80) / (Math.PI * dia) * 60;
/* jobs with a wind limit. Sources stand on the page. */
export const JOBS = [
  { id: 'crane', t: 'Crane lift: gearbox, blade', limit: 7, hours: 8, why: 'Planning value of a study: 7 m/s and at least 8 hours. Site interviews there gave 5 to 8 m/s.', src: ['Glasgow study', 'https://eprints.gla.ac.uk/320158/1/320158.pdf'] },
  { id: 'rope', t: 'Rope work on the blades', limit: 10, hours: 6, why: 'Operators set limits between 10 and 15 m/s. We take the careful end. Six hours is our assumption.', src: ['CompositesWorld', 'https://compositesworld.com/articles/wind-blade-repair-safety-and-quality'] },
  { id: 'nacelle', t: 'Service in the nacelle', limit: 15, hours: 4, why: 'Our planning value, no source gives one number for all. The manual of the turbine decides.', src: null }
];
/* hours of a forecast in which a job may run: mean wind at 100 m and gusts at 10 m below the limit, no thunderstorm */
export const allowed = (f, limit) => f.v.map((v, i) => v != null && Math.max(v, f.g[i] ?? 0) <= limit && !(f.code[i] >= 95));
/* longest runs of allowed hours, and the start at which the turbine loses least energy */
export function windows(f, limit, hours, rated = 2500) {
  const ok = allowed(f, limit), runs = []; let s = -1; for (let i = 0; i <= ok.length; i++) if (ok[i] && s < 0) s = i; else if (!ok[i] && s >= 0) { if (i - s >= hours) runs.push([s, i]); s = -1; }
  let best = null; for (const [a, b] of runs) for (let i = a; i + hours <= b; i++) { let e = 0; for (let k = i; k < i + hours; k++) e += share(f.v[k]) * rated; if (!best || e < best.loss - 1e-9) best = { from: i, to: i + hours, loss: e }; }
  return { ok, runs, best, total: ok.filter(Boolean).length };
}
/* numbers out of the free text of OpenStreetMap */
export const metres = s => num(String(s ?? '').replace(',', '.')), kilowatt = s => { const m = /([\d.,]+)\s*(k|M|G)?W/i.exec(s ?? ''); if (!m) return null; const f = { k: 1, m: 1e3, g: 1e6 }[(m[2] || '').toLowerCase()] ?? 1e-3; return num(m[1].replace(',', '.')) * f; };

/* ---------- robots at sea, power plants ---------- */
/* median number of dives of robots that have died, all countries but Australia. Source stands on the page. */
export const DIVES = 161, LATE = 15 * 864e5;
export const PLANT = { Hydro: 'hydro', Gas: 'gas', Cogeneration: 'gas', Nuclear: 'nuclear', 'Wave and Tidal': 'tidal' };
export const SENSOR = [['wind', 'Wind', 'm/s'], ['wave', 'Waves', 'm'], ['pres', 'Air pressure', 'hPa'], ['air', 'Air', '°C'], ['water', 'Water', '°C']];

/* ---------- which work can take place ----------
   s: yes = possible now, wait = possible under a condition, no = not now */
export function work(kind, o, x = {}) {
  if (kind === 'plane') { const p = phase(o);
    if (p === 'parked') return [['yes', 'Short check at the gate', 'Walk around, tyres, brakes, oil level, look into the fan. Only the airline knows whether the engines are cold.'], ['wait', 'Change of a part', 'Possible if the part and a certified mechanic are there before the next departure.'], ['no', 'Heavy check', 'Needs a hangar and days or weeks out of service.']];
    if (o.gnd) return [['no', 'Any hands-on work', 'The aircraft is moving and the engines run.'], ['yes', 'Reading the recorder', 'Vibration and temperature during start and taxi are stored and can be compared with the last flights.']];
    return [[p === 'cruise' ? 'yes' : 'wait', 'Engine record for the trend', p === 'cruise' ? 'Steady cruise is the moment for it: speeds, exhaust temperature, fuel flow and vibration at a known point.' : 'The comparison is only fair in steady cruise. Wait until climb or descent is over.'], ['yes', 'Fault messages to the ground', 'They can be sent by data link, so that the part and the mechanic stand at the gate on arrival.'], ['no', 'Any hands-on work', 'Only after landing.']]; }
  if (kind === 'ship') { const still = (o.sog ?? 0) < .6, n = o.nav;
    if (n === 2 || n === 6 || n === 14) return [['yes', 'Help first', NAV[n] + '. The crew and the coast guard deal with this; the cause cannot be seen from here.'], ['wait', 'Inspection of hull, shaft and rudder', 'By divers or in a dock, before the voyage goes on.']];
    if (n === 5 || (still && n !== 1)) return [['yes', 'Work on the main engine', 'At the quay the engine can be stopped: open a cylinder, change an exhaust valve, look at the bearings.'], ['yes', 'Alignment and oil samples', 'Shaft, couplings and pumps are at rest and can be measured.'], ['wait', 'Hull and propeller cleaning', 'By divers, where the port allows it.'], ['no', 'Stern tube bearing, propeller shaft', 'Needs a dry dock.']];
    if (n === 1 || still) return [['wait', 'Short work on the main engine', 'Only if the captain does not need the engine soon. Weather can force the ship to leave.'], ['yes', 'Generators and pumps in turn', 'One set is stopped while the others run.'], ['no', 'Stern tube bearing, propeller shaft', 'Needs a dry dock.']];
    return [['yes', 'Measuring while it runs', 'Cylinder pressure, exhaust temperature, shaft power and vibration are only true under load.'], ['yes', 'Generators and pumps in turn', 'One set is stopped while the others run.'], ['no', 'Work on the main engine', 'It has to keep the ship moving.'], ['no', 'Hull, propeller, shaft', 'In port, or in a dry dock.']]; }
  if (kind === 'sat') { const f = orbit(o); if (x.station) return [['yes', 'Repair by the crew', 'Pumps, fans and filters inside are exchanged like on a ship. Outside work needs a spacewalk.'], ['yes', 'Lifting the orbit', 'A docked spacecraft pushes the station up again when it has sunk.']];
    return [['yes', 'Commands from the ground', 'New software, a change to the spare unit, another speed for a reaction wheel.'], ['yes', 'Reading friction', 'Motor current at constant wheel speed shows how the bearing ages.'], [f.kind === 'geo' ? 'wait' : 'no', f.kind === 'geo' ? 'Tug that docks and takes over' : 'Visit by a tug or an astronaut', f.kind === 'geo' ? 'Done for the first time in 2020 at this height, for satellites with little fuel left.' : 'Nobody can reach this satellite in normal service.'], ['no', 'Exchange of a bearing', 'It has to last from launch to the end of the mission.']]; }
  if (kind === 'float') { const late = x.now - o.t > LATE; return [[late ? 'wait' : 'yes', 'New orders by satellite link', late ? 'Only if it still comes up. It is overdue: empty battery, stranding, ice above it or a lost antenna are possible.' : 'Diving depth and the pause between two dives can be changed, for example to save battery.'], ['yes', 'Reading its health', 'Battery voltage, running time of the pump and pressure at the surface come home with every dive.'], ['no', 'Repair', 'It drifts alone. Few are picked up again; most are replaced by a new one.']]; }
  if (kind === 'buoy') { const h = o.wave; return [['yes', 'Check from the office', 'Compare its values with the neighbours and with the weather model. A sensor that drifts away shows itself.'], [h == null ? 'wait' : h < 1.5 ? 'yes' : 'no', 'Visit by ship', h == null ? 'The station sends no wave height, so the sea there is not known here.' : `Waves are ${h.toFixed(1)} m high now. We take 1.5 m as limit for work on a buoy; the crew of the ship decides.`], ['wait', 'New mooring, new battery', 'Planned together with the visit.']]; }
  if (kind === 'plant') { const h = PLANT[x.fuel] === 'hydro'; return [['yes', 'Measuring while it runs', 'Shaft vibration, bearing temperature, oil and output at a known load.'], ['wait', h ? 'Walk to the runner' : 'Look inside with an endoscope', h ? 'After the gates are closed and the water is let out: search for cracks and for holes eaten by cavitation.' : 'After the turbine has stopped and cooled down.'], ['no', 'Open the machine', 'Weeks of standstill, planned long before, in months when little power is needed.']]; }
  return [];
}
/* rhythm of planned work, in days, with source */
const Y = 365.25; export const RHYTHM = {
  plane: { L: [['Line check', 1, 4, 'every 24 to 60 flight hours'], ['A check', 35, 75, 'every 400 to 600 flight hours'], ['C check', 20 * 30.4, 24 * 30.4, 'every 20 to 24 months'], ['D check', 6 * Y, 10 * Y, 'every 6 to 10 years']], src: [['National Aviation Academy', 'https://www.naa.edu/types-of-aviation-maintenance-checks/'], ['SKYbrary', 'https://skybrary.aero/articles/check-1']], note: 'Flight hours are turned into days with 8 to 12 hours of flight per day. Types and airlines differ.' },
  ship: { L: [['Yearly survey', .75 * Y, 1.25 * Y, 'every year, three months early or late'], ['Bottom inspection', 2 * Y, 3 * Y, 'twice in five years, never more than 36 months apart'], ['Renewal survey', 4.75 * Y, 5 * Y, 'every five years']], src: [["Lloyd's Register", 'https://www.lr.org/en/class-news-resources/10-13']], note: 'Rule for cargo ships in the SOLAS convention. Passenger ships are inspected every year.' },
  gas: { L: [['Combustor', 300, 370, 'every 8,000 hours of running'], ['Hot parts', 930, 1070, 'every 24,000 hours'], ['Major inspection', 2000, 2083, 'every 48,000 to 50,000 hours']], src: [['TWI', 'https://www.twi-global.com/technical-knowledge/faqs/faq-what-are-the-factors-influencing-maintenance-intervals-for-gas-turbines']], note: 'Hours are turned into days of running without a stop. Every start counts as additional hours.' },
  nuclear: { L: [['Refuelling', 18 * 30.4, 24 * 30.4, 'every 18 to 24 months, with maintenance']], src: [['US Energy Information Administration', 'https://www.eia.gov/todayinenergy/detail.php?id=41573']], note: 'Values for the United States.' },
  wind: { L: [['Service visit', 150, 370, 'usually once or twice a year'], ['Design life', 20 * Y, 25 * Y, 'at least 20 years in the standard IEC 61400-1']], src: [], note: 'General values. The service contract of the wind farm decides.' }
};

/* what deserves a look among everything that is on the map */
export function signs({ ships = [], planes = [], sats = [], floats = [], now = Date.now() }) {
  const L = []; for (const s of ships) if ([2, 6, 14].includes(s.nav)) L.push({ kind: 'ship', id: s.id, name: s.name || 'MMSI ' + s.id, t: NAV[s.nav] });
  for (const a of planes) if (a.sq === '7700') L.push({ kind: 'plane', id: a.id, name: a.call || a.id, t: 'Emergency code 7700, cause not known' });
  const low = sats.map(s => [s, orbit(s.o)]).filter(([s, f]) => !s.station && f.kind === 'low' && (f.low < 300 || f.sink < -500)).sort((a, b) => a[1].low - b[1].low); for (const [s, f] of low.slice(0, 4)) L.push({ kind: 'sat', id: s.id, name: s.name, t: `Lowest point ${Math.round(f.low)} km, ${sinking(f)}` });
  for (const f of floats.filter(f => now - f.t > LATE).sort((a, b) => b.t - a.t).slice(0, 3)) L.push({ kind: 'float', id: f.id, name: 'Robot ' + f.id, t: `Silent for ${Math.round((now - f.t) / 864e5)} days, normal is about 10` });
  return L;
}
