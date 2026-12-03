// P031 "Im Januar ist die Erde der Sonne am naechsten. Warum ist trotzdem Winter?" (Physik, Skript 4, Kostuem Astronaut), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: verschneite Dachterrasse bei Nacht mit Teleskop, Sternenhimmel. Einstieg: Sonne gross am Himmel, Schalti friert.
// Teil 1: Umlaufbahn fast ein Kreis, Januar 147 / Juli 152 Mio. km. Teil 2: Wissenschaftsmodus, die eine Lupe: schiefe Erde, Licht flach und breit verteilt.
// Teil 3: Erde halb Winter (Norden), halb Sommer (Sueden). Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/P031.
var ACp31 = '#5CE1FF', STp31 = '#0B1020', XCp31 = 600, GCp31 = 1150, XFp31 = 220, GFp31 = 1537;
const mvp31 = (a, b, k) => lerp(a, b, ease(cl(k)));
var BGp31 = null;
function roof31(t) {
  if (!BGp31) { let b = '<defs><linearGradient id="sk31" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050A24"/><stop offset=".6" stop-color="#14204A"/><stop offset="1" stop-color="#2A3A6A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk31)"/>';
    for (let i = 0; i < 70; i++) b += '<circle cx="' + (rnd(i + 3400) * 1080).toFixed(0) + '" cy="' + (480 + rnd(i + 3401) * 560).toFixed(0) + '" r="' + (1.5 + 2.5 * rnd(i + 3402)).toFixed(1) + '" fill="#fff" opacity="' + (.35 + .5 * rnd(i + 3403)).toFixed(2) + '"/>';
    // Ebene 2: Haeuserdaecher mit Schnee in der Ferne
    [[0, 980, 220], [200, 1010, 180], [370, 960, 230], [590, 1000, 190], [770, 970, 320]].forEach(([x, y, w]) => { b += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (1150 - y) + '" fill="#101830"/><path d="M' + x + ' ' + y + ' h' + w + ' v14 q-' + (w / 2) + ' 10 -' + w + ' 0 Z" fill="#DCE6FA"/>'; for (let k = 0; k < 3; k++) b += '<rect x="' + (x + 30 + k * (w - 60) / 3) + '" y="' + (y + 50) + '" width="26" height="34" fill="#FFD27A" opacity="' + (.35 + .4 * rnd(x + k)) + '"/>'; });
    // Ebene 3: Terrasse mit Schnee, Gelaender, Teleskop
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#2E3A5A"/><path d="M0 1150 Q540 1120 1080 1150 V1210 Q540 1180 0 1210 Z" fill="#EAF0FF"/>';
    for (let i = 0; i < 12; i++) b += '<rect x="' + (i * 92) + '" y="1060" width="12" height="96" fill="#5A6A8A"/>'; b += '<rect x="0" y="1052" width="1080" height="14" rx="6" fill="#7A8AAA"/><path d="M0 1050 h1080" stroke="#F4F8FF" stroke-width="6" opacity=".8"/>';
    b += shadZ(900, 1160, 90, 14, .5) + '<path d="M900 1150 l-50 -120 M900 1150 l0 -120 M900 1150 l50 -120" stroke="' + STp31 + '" stroke-width="8"/><g transform="translate(900 1020) rotate(-35)"><rect x="-20" y="-24" width="190" height="48" rx="12" fill="#C9CFDB" stroke="' + STp31 + '" stroke-width="5"/><rect x="160" y="-32" width="30" height="64" rx="8" fill="#5CE1FF" stroke="' + STp31 + '" stroke-width="5"/></g>';
    b += '<rect x="0" y="1210" width="1080" height="710" fill="#24304E"/>'; for (let i = 0; i < 8; i++) b += '<path d="M' + (i * 150 - 60) + ' 1920 L' + (540 + (i * 150 - 600) * .35).toFixed(0) + ' 1210" stroke="#1A2440" stroke-width="4"/>';
    BGp31 = b; }
  let s = BGp31;
  for (let i = 0; i < 22; i++) { const y = 480 + ((t * (40 + 30 * rnd(i + 3410)) + rnd(i + 3411) * 700) % 700), x = (rnd(i + 3412) * 1080 + 20 * Math.sin(t + i)) % 1080; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (2.5 + 2.5 * rnd(i + 3413)).toFixed(1) + '" fill="#fff" opacity=".8"/>'; }
  return s; }
const sun31 = (x, y, r, t) => '<g style="mix-blend-mode:screen">' + glowZ(x, y, r * 2.6, '#FFC24A', .55) + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFD24A"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .78).toFixed(0) + '" fill="#FFE68A" opacity="' + (.7 + .2 * Math.sin(t * 3)).toFixed(2) + '"/>';
// Erde mit Achse, Neigung tilt (Grad), Norden oben. dark: Nordhaelfte im Schatten
function earth31(x, y, r, tilt, o) { o = o || {}; let s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + tilt + ')"><clipPath id="ec31_' + r + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="#2F7BD8"/><g clip-path="url(#ec31_' + r + ')"><path d="M' + (-r * .6) + ' ' + (-r * .5) + ' q' + (r * .4) + ' -' + (r * .3) + ' ' + (r * .8) + ' 0 q' + (r * .1) + ' ' + (r * .5) + ' -' + (r * .4) + ' ' + (r * .6) + ' Z" fill="#4CAF50"/><path d="M' + (r * .1) + ' ' + (r * .2) + ' q' + (r * .5) + ' 0 ' + (r * .5) + ' ' + (r * .4) + ' q-' + (r * .3) + ' ' + (r * .3) + ' -' + (r * .6) + ' 0 Z" fill="#7CB342"/>';
  if (o.night) s += '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#000" opacity=".5" transform="translate(' + (r * .35) + ' 0)"/>';
  s += '</g><circle r="' + r + '" fill="none" stroke="' + STp31 + '" stroke-width="5"/><path d="M0 ' + (-r - 40) + ' V' + (r + 40) + '" stroke="#F4F6FB" stroke-width="5" stroke-dasharray="10 8"/></g>'; return s; }

// ---------- Einstieg ----------
WORLD.p31Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; let s = roof31(t);
  const k = ease(cl((lt - .2) / .6)); s += sun31(800, 700, 70 + 30 * k, t);
  if (fe !== undefined && lo === undefined) s += cardZ(380, 680, 380, 110, ACp31, cl((fe - 1) / .4)) + svgT(380, 698, 'Januar: am nächsten', 34, '#FFE68A');
  if (lo !== undefined) { const q = ease(cl(lo / .5)); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(340, 760, 360, 230, '#FFB070') + svgT(340, 700, 'Australien', 34, '#FFE68A') + '<circle cx="270" cy="790" r="36" fill="#FFD24A"/>' + svgT(380, 805, 'Sommer?', 40, '#F4F6FB') + '</g>'; }
  return W(s + shade3()); };
WMASC.p31Hook = (ev, t, lt) => { const sh = ev.frage !== undefined && ev.loop === undefined; return stay3([XCp31 + (sh ? 6 * Math.sin(t * 30) : 0), GCp31], 1, { r: sh ? 3 * Math.sin(t * 30) : 2 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Der Abstand ----------
WORLD.p31Bahn = function (sc, ev, t, lt) { const ba = ev.bahn, za = ev.zahlen, kl = ev.klein; let s = roof31(t);
  const k = ba === undefined ? 0 : ease(cl(ba / .6)); if (k > 0) { const cx = 560, cy = 870, rx = 260, ry = 252, fx = 549;
    s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(cx, cy, 680, 560, ACp31) + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#9FD0FF" stroke-width="4" stroke-dasharray="14 10"/>' + sun31(fx, cy, 46, t);
    const a = t * .6, ex = cx + rx * Math.cos(a), ey = cy + ry * Math.sin(a); s += earth31(ex.toFixed(0), ey.toFixed(0), 22, 0);
    if (za !== undefined) { const q = ease(cl(za / .5)); s += '<g opacity="' + q.toFixed(2) + '"><path d="M' + fx + ' ' + cy + ' H' + (cx - rx) + '" stroke="#FFE68A" stroke-width="4"/>' + svgT(420, cy - 18, '147 Mio. km', 28, '#FFE68A') + svgT(380, cy + 60, 'Januar', 26, '#9FD0FF') + '<path d="M' + fx + ' ' + cy + ' H' + (cx + rx) + '" stroke="#FF9F7A" stroke-width="4"/>' + svgT(700, cy - 18, '152 Mio. km', 28, '#FF9F7A') + svgT(730, cy + 60, 'Juli', 26, '#9FD0FF') + '</g>'; }
    if (kl !== undefined) { const q = back(cl(kl / .5)); s += '<g transform="translate(' + cx + ' ' + (cy + 230) + ') scale(' + q.toFixed(2) + ')"><rect x="-150" y="-50" width="300" height="90" rx="20" fill="#7CF29A" stroke="' + STp31 + '" stroke-width="5"/>' + svgT(0, 12, 'nur gut 3 %', 40, STp31) + '</g>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['bahn', 'Fast ein Kreis'], ['zahlen', '147 und 152 Mio. km'], ['klein', 'Nur gut 3 % Unterschied', 'hot']])); };
WMASC.p31Bahn = (ev, t, lt) => BIG3();

// ---------- Teil 2: Die schiefe Achse (Wissenschaftsmodus, die eine Lupe) ----------
function tilt31(t, ev) { const ac = ev.achse, we = ev.weg, fl = ev.flach; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/>';
  for (let i = 0; i < 7; i++) s += '<path d="M-320 ' + (-150 + i * 50) + ' H-60" stroke="#FFD24A" stroke-width="6" opacity=".55"/>'; s += svgT(-170, -185, 'Sonnenlicht', 24, '#FFE68A');
  const tl = ac === undefined ? 0 : 23.4 * ease(cl(ac / .8)); s += earth31(80, 0, 150, tl, { night: 1 });
  if (ac !== undefined) s += svgT(40, -255, 'rund 23°', 30, '#F4F6FB');
  if (we !== undefined && fl === undefined) { const q = cl(we / .5); s += '<g opacity="' + q.toFixed(2) + '">' + svgT(60, 215, 'Norden: weggeneigt', 26, '#9FD0FF') + '</g>'; }
  if (fl !== undefined) { const q = ease(cl(fl / .6)); s += '<g opacity="' + q.toFixed(2) + '"><rect x="-230" y="150" width="460" height="120" rx="16" fill="#070A1E"/><path d="M-200 250 H-80" stroke="#F4F6FB" stroke-width="6"/><path d="M-160 180 L-160 250 M-120 180 L-120 250" stroke="#FFD24A" stroke-width="8"/>' + svgT(-140, 176, 'steil', 22, '#FFE68A') + '<path d="M10 250 H210" stroke="#F4F6FB" stroke-width="6"/><path d="M30 190 L90 250 M90 190 L200 250" stroke="#FFD24A" stroke-width="8" opacity=".7"/>' + svgT(110, 176, 'flach: verteilt', 22, '#FFE68A') + '</g>'; }
  return s; }
WORLD.p31Achse = function (sc, ev, t, lt) { const bg = fuse33(roof31(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.achse === undefined ? 0 : ease(cl(ev.achse / .5)); if (k > 0) g = lupeH(560, 860, 250, tilt31(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['achse', 'Achse rund 23° geneigt'], ['weg', 'Norden weggeneigt', 'hot'], ['flach', 'Flaches Licht, kurze Tage']])); };
WMASC.p31Achse = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCp31, XFp31, ease(k)), lerp(GCp31, GFp31, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFp31, GFp31], 1, { r: 2 * Math.sin(t * 2), mood: ev.weg !== undefined && ev.flach === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Sommer in Australien ----------
WORLD.p31Sued = function (sc, ev, t, lt) { const su = ev.sued, so = ev.sommer, bw = ev.beweis; let s = roof31(t);
  const k = su === undefined ? 0 : ease(cl(su / .5)); if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 870, 680, 520, ACp31) + sun31(300, 870, 50, t) + earth31(620, 870, 160, 23.4);
    s += '<rect x="820" y="700" width="200" height="70" rx="14" fill="#9FD0FF"/>' + svgT(920, 748, 'Winter ❄', 30, STp31);
    if (so !== undefined) s += '<g opacity="' + cl(so / .4).toFixed(2) + '"><rect x="820" y="920" width="200" height="70" rx="14" fill="#FFD24A"/>' + svgT(920, 968, 'Sommer ☀', 30, STp31) + '</g>';
    if (bw !== undefined) { const q = cl(bw / .4); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(560, 1060, 520, 90, '#FF6B6B') + svgT(560, 1074, 'Abstand ist nicht schuld', 32, '#F4F6FB') + '</g>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['sued', 'Südhalbkugel: umgekehrt'], ['sommer', 'Januar: Sommer in Australien', 'hot'], ['beweis', 'Der Abstand ist nicht schuld']])); };
WMASC.p31Sued = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.sued === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp31, 220, ease(k)), GFp31 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.p31Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(roof31(t) + sun31(820, 640, 60, t) + '<defs><linearGradient id="od31" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od31)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p31Out = (ev, t, lt) => stay3([XCp31, GCp31 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p31Hook', 'p31Bahn', 'p31Achse', 'p31Sued', 'p31Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#DCEBFF' }), sc, t, lt, ACp31); });
