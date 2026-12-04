// P042 "Warum siehst du im Winter deinen Atem?" (Physik, Skript 4, Kostuem Beobachter), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: verschneite Bushaltestelle am Morgen, Person mit Schal atmet sichtbare Wolken. Teil 1: Atem voller unsichtbarer Dampf-Teilchen. Teil 2 (Lupe): kalte Luft, Teilchen ballen sich zu Troepfchen.
// Teil 3: Sommer-Szene ohne Wolke, Himmelswolke. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/P042.
var AC42p = '#5CE1FF', ST42p = '#0B1020', BG42p = null;
function snow42(t) { if (!BG42p) { let b = '<defs><linearGradient id="sk42" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2E58"/><stop offset="1" stop-color="#6A86B8"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk42)"/>';
    b += '<path d="M0 1000 Q300 940 600 990 T1080 970 V1150 H0 Z" fill="#F4F8FF"/>' + k3floor(1150, '#DCE6F2', '#C6D2E2'); BG42p = b; }
  let s = BG42p; for (let i = 0; i < 25; i++) { const x = (rnd(i + 4200) * 1080 + t * 20) % 1080, y = (rnd(i + 4300) * 1920 + t * 60) % 1920; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="4" fill="#FFFFFF" opacity=".8"/>'; } return s; }
const head42 = (x, y, puff, t) => { let s = '<g transform="translate(' + x + ' ' + y + ')"><rect x="-70" y="0" width="140" height="200" rx="40" fill="#5C8BFF" stroke="' + ST42p + '" stroke-width="6"/><circle cx="0" cy="-50" r="56" fill="#FFD8B8" stroke="' + ST42p + '" stroke-width="6"/><rect x="-60" y="-10" width="120" height="34" rx="14" fill="#E0403A"/><circle cx="20" cy="-56" r="6" fill="' + ST42p + '"/></g>';
  if (puff) for (let i = 0; i < 4; i++) { const q = (t * .6 + i / 4) % 1; s += '<circle cx="' + (x + 60 + 140 * q).toFixed(0) + '" cy="' + (y - 40 - 30 * q).toFixed(0) + '" r="' + (14 + 40 * q).toFixed(0) + '" fill="#FFFFFF" opacity="' + (puff * .8 * (1 - q)).toFixed(2) + '"/>'; } return s; };

// ---------- Einstieg ----------
WORLD.p42Hook = function (sc, ev, t, lt) { let s = snow42(t) + head42(720, 900, 1, t) + k3loop(ev, 760, 680, 320, 'Und im Sommer?', AC42p); return W(s + shade3()); };
WMASC.p42Hook = k3mHook(K3.XC - 300, K3.GC + 60);

// ---------- Teil 1: Unsichtbarer Dampf ----------
WORLD.p42Dampf = function (sc, ev, t, lt) { const da = ev.dampf, ga = ev.gas, na = ev.nass; let s = snow42(t); const k = da === undefined ? 0 : ease(cl(da / .5));
  let c = head42(300, 860, 0, t); for (let i = 0; i < 14; i++) { const q = (t * .4 + i / 14) % 1; c += '<circle cx="' + (380 + 360 * q).toFixed(0) + '" cy="' + (820 + 60 * Math.sin(i * 2.1 + t)).toFixed(0) + '" r="7" fill="#5CE1FF" opacity="' + (ga !== undefined ? .35 : .9) + '"/>'; }
  c += svgT(600, 720, 'warm und feucht', 28, '#BFE2FF'); if (ga !== undefined) c += k3tag(620, 1040, 300, 'unsichtbar', '#5CE1FF'); if (na !== undefined) c += svgT(300, 1060, 'feuchte Atemwege', 22, '#F4F6FB');
  s += k3card(k, AC42p, c); return W(s + shade3(), slot(ev, [['dampf', 'Atem: warm und voller Dampf'], ['gas', 'Wasserdampf ist unsichtbar', 'hot'], ['nass', 'Aus den feuchten Atemwegen']])); };
WMASC.p42Dampf = (ev, t, lt) => BIG3();

// ---------- Teil 2: Kaelte macht Troepfchen (Lupe) ----------
WORLD.p42Tropfen = k3lab(snow42, 'kalt', (t, ev) => { let s = svgT(0, -250, 'kalte Luft', 26, '#BFE2FF'); const g = ev.wolke !== undefined ? 1 : ev.kuehl !== undefined ? .5 : 0;
  for (let i = 0; i < 18; i++) { const a = rnd(i + 4400) * 6.28, r0 = 60 + 200 * rnd(i + 4500), r = lerp(r0, 40 + 20 * (i % 4), g); s += '<circle cx="' + (r * Math.cos(a)).toFixed(0) + '" cy="' + (r * Math.sin(a)).toFixed(0) + '" r="10" fill="#5CE1FF"/>'; }
  if (g >= 1) s += '<circle cx="0" cy="0" r="70" fill="#FFFFFF" opacity=".9"/>' + k3tag(0, 220, 280, 'Tröpfchen', '#F4F6FB');
  return s; }, [['kalt', 'Kalte Luft: weniger Dampf möglich'], ['kuehl', 'Atem kühlt schnell ab'], ['wolke', 'Dampf wird zu Tröpfchen', 'hot']]);
WMASC.p42Tropfen = k3mLab('wolke');

// ---------- Teil 3: Warum im Sommer nicht ----------
WORLD.p42Sommer = function (sc, ev, t, lt) { const wa = ev.warm, ni = ev.nicht, hi = ev.himmel; let s = snow42(t); const k = wa === undefined ? 0 : ease(cl(wa / .5));
  let c = '<rect x="170" y="640" width="740" height="440" rx="24" fill="#FFD98A"/><circle cx="800" cy="720" r="50" fill="#FFF4C8"/>' + head42(360, 900, 0, t);
  if (ni !== undefined) c += k3tag(640, 960, 260, 'keine Wolke', '#FFFFFF');
  if (hi !== undefined) c += '<g transform="translate(620 760)"><circle cx="0" cy="0" r="40" fill="#FFFFFF"/><circle cx="40" cy="10" r="34" fill="#FFFFFF"/><circle cx="-40" cy="14" r="30" fill="#FFFFFF"/></g>';
  s += k3card(k, '#FFD24A', c); return W(s + shade3(), slot(ev, [['warm', 'Warm bleibt der Dampf unsichtbar'], ['nicht', 'Keine Tröpfchen, keine Wolke'], ['himmel', 'Wolken: gleiches Prinzip', 'hot']])); };
WMASC.p42Sommer = k3mRe('warm');

WORLD.p42Out = k3out(snow42, 'p42'); WMASC.p42Out = k3mOut(K3.XC - 300, K3.GC + 60);
k3wrap(['p42Hook', 'p42Dampf', 'p42Tropfen', 'p42Sommer', 'p42Out'], AC42p, '#FFFFFF');
