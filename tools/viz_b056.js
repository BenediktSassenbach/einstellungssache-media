// B056 "Kommt Erdoel von Dinosauriern?" (Bio, Dino-Skript mit Skript 4, Kostuem Dino-Forscher), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Tankstelle bei Nacht mit Zapfsaeule, Dino-Silhouette als Gedankenblase. Teil 1: Plankton sinkt zum Meeresgrund. Teil 2 (Lupe): Schichten, Hitze und Druck, Oeltropfen.
// Teil 3: Zeitleiste, viele Muttergesteine aelter als Dinos. Nutzt viz_k3.js, rexd. Zum Loeschen: diese Datei und videos/B056.
var AC56b = '#A8E63C', ST56b = '#0B1020', BG56b = null;
function gas56(t) { if (!BG56b) { let b = '<rect width="1080" height="1920" fill="#141A30"/><rect x="0" y="1100" width="1080" height="820" fill="#2A2E40"/><rect x="60" y="560" width="960" height="70" fill="#C0453A" stroke="' + ST56b + '" stroke-width="6"/>';
    b += '<rect x="700" y="760" width="160" height="340" rx="16" fill="#E7E9F0" stroke="' + ST56b + '" stroke-width="7"/><rect x="725" y="800" width="110" height="80" rx="8" fill="#0B1230"/><path d="M860 860 Q920 880 910 980" stroke="#2A2E40" stroke-width="12" fill="none"/>';
    for (let i = 0; i < 4; i++) b += '<rect x="' + (120 + i * 230) + '" y="630" width="20" height="470" fill="#5A6080"/>'; BG56b = b; }
  return BG56b + svgT(780, 850, '1,79', 30, '#2EE6A0'); }
const plank56 = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="14" fill="' + c + '"/><path d="M-14 0 h-10 M14 0 h10 M0 -14 v-10" stroke="' + c + '" stroke-width="4"/></g>';

WORLD.b56Hook = function (sc, ev, t, lt) { let s = gas56(t) + '<g opacity=".9"><ellipse cx="380" cy="760" rx="220" ry="140" fill="#F4F6FB"/><circle cx="560" cy="900" r="22" fill="#F4F6FB"/><circle cx="620" cy="950" r="14" fill="#F4F6FB"/>' + '<g transform="translate(-180 -280)">' + rexd(560, 1080, .3, t, { id: 'h56', shadow: 0 }) + '</g></g>';
  if (lt > 1.6) s += '<path d="M240 650 L520 870 M520 650 L240 870" stroke="#FF5A5A" stroke-width="14" stroke-linecap="round" opacity="' + ease(cl((lt - 1.6) / .4)).toFixed(2) + '"/>';
  s += k3loop(ev, 780, 680, 300, 'Woraus dann?', AC56b); return W(s + shade3()); };
WMASC.b56Hook = k3mHook(K3.XC - 160, K3.GC + 90);

WORLD.b56Plankton = function (sc, ev, t, lt) { const pl = ev.plankton, si = ev.sinken, sa = ev.sauer; let s = gas56(t); const k = pl === undefined ? 0 : ease(cl(pl / .5));
  let c = '<rect x="170" y="640" width="740" height="440" rx="20" fill="#1E5A8A"/><rect x="170" y="1000" width="740" height="80" fill="#4A3A2A"/>';
  for (let i = 0; i < 14; i++) { const q = si !== undefined ? ((t * .15 + rnd(i + 5600)) % 1) : 0, x = 220 + 650 * rnd(i + 5700), y = si !== undefined ? 680 + 320 * q : 700 + 120 * rnd(i + 5800); c += plank56(x.toFixed(0), y.toFixed(0), 1, i % 2 ? '#A8E63C' : '#5CE1FF'); }
  c += svgT(540, 700, 'Plankton und Algen', 30, '#F4F6FB'); if (sa !== undefined) c += k3tag(540, 1050, 340, 'kaum Sauerstoff', '#FFD24A', 26);
  s += k3card(k, AC56b, c); return W(s + shade3(), slot(ev, [['plankton', 'Vor allem Plankton und Algen'], ['sinken', 'Sinken auf den Meeresgrund'], ['sauer', 'Ohne Sauerstoff: kein ganzer Abbau', 'hot']])); };
WMASC.b56Plankton = (ev, t, lt) => BIG3();

WORLD.b56Tiefe = k3lab(gas56, 'schlamm', (t, ev) => { let s = ''; const cols = ['#6A5A4A', '#7A6A54', '#8A7A5E', '#5A4A3A', '#4A3A2A']; cols.forEach((c, i) => s += '<rect x="-320" y="' + (-260 + i * 90) + '" width="640" height="90" fill="' + c + '"/>');
  s += svgT(0, -270, 'Schicht für Schicht', 36, '#F4F6FB');
  if (ev.heiss !== undefined) s += '<rect x="-320" y="140" width="640" height="180" fill="#E0603A" opacity="' + (.45 + .15 * Math.sin(t * 3)).toFixed(2) + '"/>' + k3arrow(-200, -120, -200, 60, '#F4F6FB', 8) + k3arrow(200, -120, 200, 60, '#F4F6FB', 8) + svgT(0, 120, 'Hitze und Druck', 36, '#FFE68A');
  if (ev.oel !== undefined) { for (let i = 0; i < 6; i++) s += '<path d="M' + (-150 + i * 60) + ' 200 q14 22 0 36 q-14 -14 0 -36 Z" fill="#0B0B10" stroke="#5A5A6A" stroke-width="3"/>'; s += k3tag(0, 290, 300, 'Erdöl', '#FFD24A', 34); }
  return s; }, [['schlamm', 'Schlamm deckt alles zu'], ['heiss', 'In der Tiefe: Hitze und Druck'], ['oel', 'Über Millionen Jahre: Öl und Gas', 'hot']]);
WMASC.b56Tiefe = k3mLab('oel');

WORLD.b56Dinos = function (sc, ev, t, lt) { const la = ev.land, ae = ev.aelter, ta = ev.tank; let s = gas56(t); const k = la === undefined ? 0 : ease(cl(la / .5));
  let c = '<path d="M200 900 H880" stroke="#9FB0D0" stroke-width="6"/>'; [[230, 'Silur'], [400, 'Devon'], [640, 'Dinos'], [860, 'heute']].forEach(([x, l]) => c += '<path d="M' + x + ' 885 v30" stroke="#9FB0D0" stroke-width="6"/>' + svgT(x, 960, l, 24, '#F4F6FB'));
  c += '<rect x="560" y="860" width="200" height="80" rx="10" fill="#A8E63C" opacity=".35"/>' + svgT(540, 760, 'Dinos lebten an Land', 28, '#C8F07A');
  if (ae !== undefined) c += '<circle cx="230" cy="860" r="20" fill="#0B0B10" stroke="#FFD24A" stroke-width="4"/><circle cx="400" cy="860" r="20" fill="#0B0B10" stroke="#FFD24A" stroke-width="4"/>' + svgT(320, 820, 'Öl-Gestein älter', 24, '#FFE68A');
  if (ta !== undefined) c += k3tag(540, 1050, 380, 'Plankton im Tank', '#A8E63C', 28);
  s += k3card(k, AC56b, c); return W(s + shade3(), slot(ev, [['land', 'Dinos: so gut wie keine Rolle'], ['aelter', 'Viel Öl älter als die Dinos', 'hot'], ['tank', 'Im Tank: Plankton']])); };
WMASC.b56Dinos = k3mRe('land');

WORLD.b56Out = k3out(gas56, 'b56'); WMASC.b56Out = k3mOut(K3.XC - 160, K3.GC + 90);
k3wrap(['b56Hook', 'b56Plankton', 'b56Tiefe', 'b56Dinos', 'b56Out'], AC56b, '#C8F07A');
