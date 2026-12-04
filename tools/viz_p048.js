// P048 "Wie berechnet ein Spiel einen Autounfall?" (Physik, Skript 4, Kostuem Gamer, Spiele-Platz ohne Spielbilder), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Werkstatt-Garage bei Nacht mit Bildschirm, eigenes schlichtes Auto (kein echtes Modell, keine Marke). Teil 1: Auto als Klotz mit Kraftpfeil.
// Teil 2 (Lupe): Punkte und Federn, Verformung ab starker Kraft. Teil 3: Leistungsbalken und Lizenz-Hinweis. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/P048.
var AC48p = '#7C5CFF', ST48p = '#0B1020', BG48p = null;
function gar48(t) { if (!BG48p) { let b = '<rect width="1080" height="1920" fill="#1A1A2A"/><rect x="0" y="1100" width="1080" height="820" fill="#2A2A3A"/>';
    for (let i = 0; i < 6; i++) b += '<rect x="' + (i * 180) + '" y="1100" width="90" height="820" fill="#24243A"/>'; b += '<rect x="80" y="600" width="920" height="40" fill="#3A3A50"/>'; BG48p = b; }
  return BG48p + '<rect x="0" y="560" width="1080" height="8" fill="#FFD24A" opacity="' + (.5 + .2 * Math.sin(t * 3)).toFixed(2) + '"/>'; }
const car48 = (x, y, s, dent) => { const d = dent || 0; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-140 20 L-140 -20 L-80 -30 L-40 -70 L60 -70 L100 -30 L' + (140 - 40 * d).toFixed(0) + ' ' + (-20 + 10 * d).toFixed(0) + ' L' + (140 - 30 * d).toFixed(0) + ' 20 Z" fill="#E0603A" stroke="' + ST48p + '" stroke-width="6" stroke-linejoin="round"/><path d="M-30 -62 L50 -62 L80 -32 L-30 -32 Z" fill="#BFE2FF" stroke="' + ST48p + '" stroke-width="4"/><circle cx="-80" cy="22" r="26" fill="#1C2030"/><circle cx="80" cy="22" r="26" fill="#1C2030"/></g>'; };

WORLD.p48Hook = function (sc, ev, t, lt) { const q = cl(lt / 1.4), hit = lt > 1.4; let s = gar48(t) + '<rect x="880" y="840" width="60" height="260" fill="#9FA0B0" stroke="' + ST48p + '" stroke-width="6"/>' + car48(lerp(300, 720, q), 1040, 1, hit ? 1 : 0);
  if (hit) for (let i = 0; i < 6; i++) { const f = cl((lt - 1.4) / 1), a = -1.6 + i * .4; s += '<rect x="' + (850 + 160 * f * Math.cos(a)).toFixed(0) + '" y="' + (990 + 160 * f * Math.sin(a) + 200 * f * f).toFixed(0) + '" width="18" height="12" fill="#E0603A"/>'; }
  s += k3loop(ev, 300, 760, 320, 'Kaum Kratzer?', AC48p); return W(s + shade3()); };
WMASC.p48Hook = k3mHook(K3.XC - 360, K3.GC + 90);

WORLD.p48Engine = function (sc, ev, t, lt) { const en = ev.engine, kl = ev.klotz, pr = ev.prall; let s = gar48(t); const k = en === undefined ? 0 : ease(cl(en / .5));
  let c = svgT(540, 720, 'viele Male pro Sekunde', 28, '#C8B8FF'); if (kl !== undefined) c += '<rect x="300" y="800" width="260" height="140" rx="10" fill="#E0603A" opacity=".8" stroke="#F4F6FB" stroke-width="5" stroke-dasharray="14 8"/>' + svgT(430, 880, 'Klotz', 36, '#F4F6FB');
  if (pr !== undefined) c += '<rect x="700" y="760" width="40" height="240" fill="#9FA0B0"/>' + k3arrow(570, 870, 680, 870, '#FFD24A', 10) + k3arrow(680, 930, 570, 930, '#5CE1FF', 10) + svgT(620, 1040, 'Kraft und Abprall', 26, '#FFE68A');
  s += k3card(k, AC48p, c); return W(s + shade3(), slot(ev, [['engine', 'Physik-Engine rechnet laufend'], ['klotz', 'Oft: Auto als fester Klotz'], ['prall', 'Kräfte und Abprall', 'hot']])); };
WMASC.p48Engine = (ev, t, lt) => BIG3();

WORLD.p48Federn = k3lab(gar48, 'punkte', (t, ev) => { const d = ev.stauch !== undefined ? ease(cl(ev.stauch / 1)) : 0; const P = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { let x = -200 + c * 100, y = -100 + r * 100; if (c === 4) x -= 70 * d * (1 - Math.abs(r - 1) * .4); if (c === 3) x -= 25 * d; P.push([x, y]); }
  let s = ''; const L = (a, b) => s += '<path d="M' + P[a][0] + ' ' + P[a][1] + ' L' + P[b][0] + ' ' + P[b][1] + '" stroke="#9FB0D0" stroke-width="5"/>';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c; if (c < 4) L(i, i + 1); if (r < 2) L(i, i + 5); if (c < 4 && r < 2) L(i, i + 6); }
  P.forEach(([x, y]) => s += '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#FFD24A"/>'); s += svgT(0, -200, 'Punkte und Federn', 38, '#C8B8FF');
  if (ev.stauch !== undefined) s += '<rect x="250" y="-140" width="30" height="280" fill="#9FA0B0"/>' + svgT(0, 200, 'ab starker Kraft verbogen', 32, '#FFE68A');
  if (ev.knick !== undefined) s += k3tag(0, 270, 320, 'Beule genau da', '#7C5CFF', 32);
  return s; }, [['punkte', 'Spiele wie BeamNG: Punkte und Federn'], ['stauch', 'Starker Aufprall verbiegt sie', 'hot'], ['knick', 'Beule genau an der Stelle']]);
WMASC.p48Federn = k3mLab('stauch', 'knick');

WORLD.p48Schaden = function (sc, ev, t, lt) { const le = ev.leistung, li = ev.lizenz, la = ev.leicht; let s = gar48(t); const k = le === undefined ? 0 : ease(cl(le / .5));
  let c = '<rect x="230" y="780" width="420" height="50" rx="12" fill="#2A2A40"/><rect x="230" y="780" width="' + (420 * (.4 + .55 * (.5 + .5 * Math.sin(t * 3)))).toFixed(0) + '" height="50" rx="12" fill="#FF6B6B"/>' + svgT(440, 750, 'Rechenleistung', 28, '#FF9F9F');
  if (li !== undefined) c += '<rect x="700" y="740" width="160" height="200" rx="12" fill="#F4F6FB"/><path d="M730 790 H830 M730 830 H830 M730 870 H800" stroke="#9FA0B0" stroke-width="8"/>' + svgT(780, 980, 'Lizenz', 26, '#F4F6FB');
  if (la !== undefined) c += car48(440, 940, .8, .2) + k3tag(440, 1060, 300, 'nur leichte Schäden', '#7C5CFF', 24);
  s += k3card(k, AC48p, c); return W(s + shade3(), slot(ev, [['leistung', 'Braucht viel Leistung'], ['lizenz', 'Hersteller wollen keine Wracks'], ['leicht', 'Darum oft nur leichte Schäden', 'hot']])); };
WMASC.p48Schaden = k3mRe('leistung');

WORLD.p48Out = k3out(gar48, 'p48'); WMASC.p48Out = k3mOut(K3.XC - 360, K3.GC + 90);
k3wrap(['p48Hook', 'p48Engine', 'p48Federn', 'p48Schaden', 'p48Out'], AC48p, '#C8B8FF');
