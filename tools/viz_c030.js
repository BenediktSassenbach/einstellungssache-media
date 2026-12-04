// C030 "Warum wird Toast braun?" (Chemie, Skript 4, Kostuem Molekuel), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Kueche am Morgen, Toaster auf der Arbeitsplatte, Fenster. Teil 1: Thermometer bleibt bei 100 Grad, solange Wasser verdampft. Teil 2 (Lupe): Zucker und Eiweissbaustein reagieren, braune Stoffe und Duftwolken.
// Teil 3: Toast-Farbskala von hell bis schwarz, "vergolden statt verkohlen". Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/C030.
var AC30c = '#FF6BD6', ST30c = '#0B1020', BG30c = null;
function kit30(t) { if (!BG30c) { let b = '<rect width="1080" height="1920" fill="#4A3048"/><rect x="640" y="560" width="300" height="320" rx="12" fill="#BFE2FF" stroke="' + ST30c + '" stroke-width="8"/><path d="M790 560 V880 M640 720 H940" stroke="' + ST30c + '" stroke-width="8"/>';
    b += '<rect x="0" y="1040" width="1080" height="40" fill="#C98A5A" stroke="' + ST30c + '" stroke-width="5"/><rect x="0" y="1080" width="1080" height="840" fill="#E7C9A0"/>';
    b += '<rect x="300" y="900" width="300" height="150" rx="30" fill="#C9CFDB" stroke="' + ST30c + '" stroke-width="7"/><rect x="560" y="960" width="50" height="16" rx="6" fill="#5A6080"/>'; BG30c = b; }
  return BG30c; }
const toast30 = (x, y, s, br) => { const c = br < .5 ? '#F6E3B4' : br < 1 ? '#E0A860' : br < 1.5 ? '#B5672E' : '#3A2418'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-60 60 V-30 Q-70 -70 -30 -70 Q0 -90 30 -70 Q70 -70 60 -30 V60 Z" fill="' + c + '" stroke="#8A5A2E" stroke-width="8"/></g>'; };

WORLD.c30Hook = function (sc, ev, t, lt) { const up = ease(cl((lt - .8) / .6)); let s = kit30(t) + toast30(400, 900 - 140 * up, 1, up * 1.0) + toast30(500, 900 - 140 * up, 1, up * 1.0) + kit30x(t);
  s += k3loop(ev, 760, 980, 300, 'Zu dunkel?', AC30c); return W(s + shade3()); };
function kit30x(t) { return '<rect x="300" y="900" width="300" height="150" rx="30" fill="#C9CFDB" stroke="' + ST30c + '" stroke-width="7"/>'; }
WMASC.c30Hook = k3mHook(K3.XC - 340, K3.GC + 70);

WORLD.c30Trocken = function (sc, ev, t, lt) { const wa = ev.wasser, hu = ev.hundert, he = ev.heiss; let s = kit30(t); const k = wa === undefined ? 0 : ease(cl(wa / .5));
  let c = toast30(380, 880, 1.6, he !== undefined ? .6 : 0); if (he === undefined) for (let i = 0; i < 5; i++) { const q = (t * .6 + i / 5) % 1; c += '<path d="M' + (330 + i * 25) + ' ' + (760 - 60 * q).toFixed(0) + ' q8 -12 0 -24 q-8 -12 0 -24" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  const temp = he !== undefined ? lerp(100, 160, ease(cl(he / 2))) : 100; c += '<rect x="680" y="700" width="40" height="300" rx="20" fill="#F4F6FB" stroke="' + ST30c + '" stroke-width="5"/><rect x="688" y="' + (990 - 2 * (temp - 20)).toFixed(0) + '" width="24" height="' + (2 * (temp - 20)).toFixed(0) + '" fill="#FF6B6B"/>' + svgT(800, 860, Math.round(temp) + ' °C', 40, '#FFE68A');
  if (hu !== undefined && he === undefined) c += k3tag(800, 940, 220, 'Wasser verdampft', '#BFE2FF', 22);
  s += k3card(k, AC30c, c); return W(s + shade3(), slot(ev, [['wasser', 'Erst verdampft das Wasser'], ['hundert', 'Solange nass: kaum über 100 °C', 'hot'], ['heiss', 'Trocken: Temperatur steigt']])); };
WMASC.c30Trocken = (ev, t, lt) => BIG3();

WORLD.c30Maillard = k3lab(kit30, 'reaktion', (t, ev) => { const mol = (x, y, c, l) => '<circle cx="' + x + '" cy="' + y + '" r="92" fill="' + c + '" stroke="#F4F6FB" stroke-width="5"/>' + svgT(x, y + 13, l, 36, '#0B1020');
  const j = ev.name !== undefined ? 1 : ease(cl((ev.reaktion || 0) / 1.5)); let s = mol(lerp(-200, -100, j), -60, '#FFD24A', 'Zucker') + mol(lerp(200, 100, j), -60, '#5CE1FF', 'Eiweiß');
  if (ev.name !== undefined) s += k3tag(0, 120, 400, 'Maillard-Reaktion', '#FF6BD6', 34);
  if (ev.aroma !== undefined) { s += '<circle cx="0" cy="-60" r="40" fill="#8A4A1E"/>'; for (let i = 0; i < 5; i++) { const q = (t * .5 + i / 5) % 1; s += '<circle cx="' + (-120 + i * 60) + '" cy="' + (-150 - 120 * q).toFixed(0) + '" r="14" fill="#FFB0E8" opacity="' + (1 - q).toFixed(2) + '"/>'; } s += svgT(0, 250, 'braun + Röstaroma', 36, '#FFE68A'); }
  return s; }, [['reaktion', 'Ab etwa 140 °C schnell: Zucker + Eiweiß'], ['name', 'Maillard-Reaktion'], ['aroma', 'Braune Stoffe, viele Aromen', 'hot']]);
WMASC.c30Maillard = k3mLab('aroma');

WORLD.c30Dunkel = function (sc, ev, t, lt) { const ac = ev.acryl, me = ev.mehr, go = ev.gold; let s = kit30(t); const k = ac === undefined ? 0 : ease(cl(ac / .5));
  let c = ''; [0, .7, 1.2, 1.8].forEach((b, i) => { c += toast30(260 + i * 180, 860, .9, b); }); c += svgT(540, 720, 'Acrylamid', 34, '#FFB0E8');
  if (me !== undefined) c += '<path d="M220 980 H860" stroke="#FF6B6B" stroke-width="8"/><path d="M860 966 l24 14 l-24 14 Z" fill="#FF6B6B"/>' + svgT(540, 1030, 'je dunkler, desto mehr', 26, '#FF9F9F');
  if (go !== undefined) c += '<circle cx="440" cy="860" r="90" fill="none" stroke="#A8E63C" stroke-width="7"/>' + '<path d="M760 790 L840 930 M840 790 L760 930" stroke="#FF5A5A" stroke-width="12" stroke-linecap="round"/>';
  s += k3card(k, AC30c, c); return W(s + shade3(), slot(ev, [['acryl', 'Acrylamid gilt als krebserregend'], ['mehr', 'Je dunkler, desto mehr'], ['gold', 'Vergolden statt verkohlen', 'hot']])); };
WMASC.c30Dunkel = k3mRe('acryl');

WORLD.c30Out = k3out(kit30, 'c30'); WMASC.c30Out = k3mOut(K3.XC - 340, K3.GC + 70);
k3wrap(['c30Hook', 'c30Trocken', 'c30Maillard', 'c30Dunkel', 'c30Out'], AC30c, '#FFB0E8');
