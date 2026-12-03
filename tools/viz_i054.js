// I054 "Wie finden Autos im Spiel ihren Weg durch die Stadt?" (Informatik, Skript 4, Kostuem Gamer, GTA-Platz ohne Spielbilder), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Dachterrasse ueber einer eigenen Spielzeug-Stadt bei Abend, Strassen im Raster, Autos fahren. Keine Bilder aus echten Spielen.
// Teil 1: Stadt wird zum Netz (Kreuzungen als Punkte, Strassen als Linien mit Kosten). Teil 2: Wissenschaftsmodus, die eine Lupe: A-Stern, gefahrener Weg + Luftlinie.
// Teil 3: Navi am Handy rechnet auf dem Netz, Autos folgen Spuren und halten Abstand. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/I054.
var ACi54 = '#7C5CFF', STi54 = '#0B1020', XCi54 = 600, GCi54 = 1150, XFi54 = 220, GFi54 = 1537;
var BGi54 = null;
// Knoten des Netzes (Kreuzungen) im Kartenausschnitt 0..600 x 0..400
const N54 = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) N54.push([60 + c * 120, 50 + r * 100]);
function city54(t) {
  if (!BGi54) { let b = '<defs><linearGradient id="sk54" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1E5A"/><stop offset="1" stop-color="#D86A8A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk54)"/>';
    for (let i = 0; i < 9; i++) { const x = i * 125, h = 160 + 200 * rnd(i + 4500); b += '<rect x="' + x + '" y="' + (980 - h).toFixed(0) + '" width="110" height="' + h.toFixed(0) + '" fill="#2A2048"/>'; for (let k = 0; k < 5; k++) b += '<rect x="' + (x + 14 + (k % 3) * 30) + '" y="' + (1000 - h + 20 + Math.floor(k / 3) * 50).toFixed(0) + '" width="18" height="26" fill="#FFD27A" opacity=".5"/>'; }
    b += '<rect x="0" y="980" width="1080" height="170" fill="#3A3458"/><rect x="0" y="1150" width="1080" height="770" fill="#4A4060"/>'; for (let i = 0; i < 8; i++) b += '<path d="M' + (i * 150 - 60) + ' 1920 L' + (540 + (i * 150 - 600) * .35).toFixed(0) + ' 1150" stroke="#3E3654" stroke-width="4"/>';
    b += '<rect x="0" y="1090" width="1080" height="14" rx="6" fill="#7A6A9A"/>'; for (let i = 0; i < 12; i++) b += '<rect x="' + (i * 92) + '" y="1100" width="10" height="50" fill="#7A6A9A"/>';
    BGi54 = b; }
  let s = BGi54; for (let i = 0; i < 4; i++) { const x = ((t * 120 + i * 270) % 1240) - 80; s += '<rect x="' + x.toFixed(0) + '" y="1030" width="60" height="26" rx="8" fill="' + ['#FF6B6B', '#FFD24A', '#2EE6A0', '#5CE1FF'][i] + '"/>'; }
  return s; }
// Netzkarte bei x,y (Mitte), k Sichtbarkeit, path Liste von Knotenindizes
function map54(x, y, o) { o = o || {}; let s = '<g transform="translate(' + (x - 300) + ' ' + (y - 200) + ')"><rect x="-20" y="-20" width="640" height="440" rx="18" fill="#070A1E" opacity=".92"/>';
  for (let r = 0; r < 4; r++) s += '<path d="M60 ' + (50 + r * 100) + ' H540" stroke="#5A6A8A" stroke-width="' + (o.net ? 5 : 14) + '"/>'; for (let c = 0; c < 5; c++) s += '<path d="M' + (60 + c * 120) + ' 50 V350" stroke="#5A6A8A" stroke-width="' + (o.net ? 5 : 14) + '"/>';
  if (o.net) N54.forEach(([a, b]) => s += '<circle cx="' + a + '" cy="' + b + '" r="12" fill="#7C5CFF" stroke="#F4F6FB" stroke-width="3"/>');
  if (o.cost) [[120, 50], [480, 150], [240, 250]].forEach(([a, b], i) => s += '<rect x="' + (a - 26) + '" y="' + (b - 24) + '" width="52" height="30" rx="8" fill="#FFD24A"/>' + svgT(a, b - 2, ['120', '100', '120'][i], 20, STi54));
  if (o.path) { let d = ''; o.path.forEach((n, i) => d += (i ? 'L' : 'M') + N54[n][0] + ' ' + N54[n][1]); s += '<path d="' + d + '" stroke="#2EE6A0" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  if (o.start !== undefined) s += '<circle cx="' + N54[o.start][0] + '" cy="' + N54[o.start][1] + '" r="18" fill="#FF6B6B"/>' + '<path d="M' + N54[o.goal][0] + ' ' + (N54[o.goal][1] - 40) + ' v36" stroke="#FFD24A" stroke-width="6"/><path d="M' + N54[o.goal][0] + ' ' + (N54[o.goal][1] - 40) + ' l30 10 l-30 10 Z" fill="#FFD24A"/>';
  return s + '</g>'; }

// ---------- Einstieg ----------
WORLD.i54Hook = function (sc, ev, t, lt) { const lo = ev.loop; let s = city54(t);
  const k = ease(cl((lt - .3) / .6)); s += '<g opacity="' + k.toFixed(2) + '">' + map54(540, 790, {}) + '</g>'; for (let i = 0; i < 3; i++) { const q = (t * .25 + i / 3) % 1, x = 300 + 480 * q, y = 640 + i * 100; s += '<rect x="' + (x - 20).toFixed(0) + '" y="' + (y - 12) + '" width="40" height="24" rx="6" fill="' + ['#FF6B6B', '#FFD24A', '#5CE1FF'][i] + '" opacity="' + k.toFixed(2) + '"/>'; }
  if (lo !== undefined) s += cardZ(820, 1040, 300, 80, '#2EE6A0', cl(lo / .4)) + svgT(820, 1052, 'Und dein Navi?', 30, '#C8FFE8');
  return W(s + shade3()); };
WMASC.i54Hook = (ev, t, lt) => stay3([XCi54 - 260, GCi54 + 40], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' });

// ---------- Teil 1: Ein Netz aus Punkten ----------
WORLD.i54Netz = function (sc, ev, t, lt) { const ne = ev.netz, pu = ev.punkte, pr = ev.preis; let s = city54(t);
  const k = ne === undefined ? 0 : ease(cl(ne / .5)); if (k > 0) s += '<g opacity="' + k.toFixed(2) + '">' + map54(540, 860, { net: pu !== undefined, cost: pr !== undefined }) + '</g>';
  return W(s + shade3(), slot(ev, [['netz', 'Die Stadt als Netz'], ['punkte', 'Kreuzung = Punkt, Straße = Linie'], ['preis', 'Jede Linie hat Kosten', 'hot']])); };
WMASC.i54Netz = (ev, t, lt) => BIG3();

// ---------- Teil 2: Der A-Stern (Wissenschaftsmodus, die eine Lupe) ----------
function astar54(t, ev) { const as = ev.astern, lu = ev.luft, sn = ev.schnell; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/>';
  const P = (c, r) => [-240 + c * 120, -180 + r * 120]; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const [x, y] = P(c, r); if (c < 4) s += '<path d="M' + x + ' ' + y + ' H' + (x + 120) + '" stroke="#5A6A8A" stroke-width="5"/>'; if (r < 3) s += '<path d="M' + x + ' ' + y + ' V' + (y + 120) + '" stroke="#5A6A8A" stroke-width="5"/>'; }
  const [sx, sy] = P(0, 3), [gx, gy] = P(4, 0); s += '<circle cx="' + sx + '" cy="' + sy + '" r="18" fill="#FF6B6B"/><circle cx="' + gx + '" cy="' + gy + '" r="18" fill="#FFD24A"/>' + svgT(sx, sy + 50, 'Start', 24, '#FF9F9F') + svgT(gx, gy - 30, 'Ziel', 24, '#FFE68A');
  if (lu !== undefined) { const [cx, cy] = P(2, 2); s += '<path d="M' + sx + ' ' + sy + ' H' + cx + ' V' + cy + '" stroke="#2EE6A0" stroke-width="8" fill="none"/>' + svgT((sx + cx) / 2, sy + 34, 'gefahren', 22, '#2EE6A0') + '<path d="M' + cx + ' ' + cy + ' L' + gx + ' ' + gy + '" stroke="#FFD24A" stroke-width="5" stroke-dasharray="12 9"/>' + svgT(cx + 90, cy - 70, '+ Luftlinie', 22, '#FFD24A') + '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#7C5CFF" stroke="#F4F6FB" stroke-width="3"/>'; }
  if (sn !== undefined) { const q = ease(cl(sn / 1)); let d = 'M' + sx + ' ' + sy; [[1, 3], [1, 2], [2, 2], [2, 1], [3, 1], [3, 0], [4, 0]].forEach(([c, r]) => { const [x, y] = P(c, r); d += ' L' + x + ' ' + y; }); s += '<path d="' + d + '" stroke="#2EE6A0" stroke-width="12" fill="none" stroke-linejoin="round" stroke-dasharray="1200" stroke-dashoffset="' + (1200 * (1 - q)).toFixed(0) + '"/>' + svgT(0, 270, 'kürzester Weg', 30, '#2EE6A0'); }
  if (as !== undefined && lu === undefined) s += svgT(0, 260, 'A-Stern', 40, '#C8B8FF');
  return s; }
WORLD.i54Stern = function (sc, ev, t, lt) { const bg = fuse33(city54(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.astern === undefined ? 0 : ease(cl(ev.astern / .5)); if (k > 0) g = lupeH(560, 860, 250, astar54(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['astern', 'Suchverfahren A-Stern'], ['luft', 'Gefahrener Weg + Luftlinie', 'hot'], ['schnell', 'Kürzester Weg, ohne alles zu rechnen']])); };
WMASC.i54Stern = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi54, XFi54, ease(k)), lerp(GCi54, GFi54, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi54, GFi54], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Navi und Spur halten ----------
WORLD.i54Spur = function (sc, ev, t, lt) { const na = ev.navi, sp = ev.spur, br = ev.brems; let s = city54(t);
  const k = na === undefined ? 0 : ease(cl(na / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '"><rect x="660" y="620" width="300" height="520" rx="40" fill="#1C2030" stroke="' + STi54 + '" stroke-width="7"/><rect x="676" y="640" width="268" height="480" rx="26" fill="#E8F0F8"/>';
    for (let i = 0; i < 4; i++) s += '<path d="M690 ' + (700 + i * 110) + ' H930" stroke="#C9CFDB" stroke-width="10"/>'; for (let i = 0; i < 3; i++) s += '<path d="M' + (720 + i * 90) + ' 650 V1110" stroke="#C9CFDB" stroke-width="10"/>'; s += '<path d="M720 1030 V810 H900 V700" stroke="#2E7BFF" stroke-width="10" fill="none" stroke-linejoin="round"/>' + svgT(810, 1150, 'Navi', 26, '#F4F6FB') + '</g>'; }
  if (sp !== undefined) { const q = cl(sp / .5); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(330, 870, 520, 300, ACi54) + '<path d="M90 900 H570" stroke="#5A6A8A" stroke-width="60"/><path d="M90 900 H570" stroke="#F4F6FB" stroke-width="4" stroke-dasharray="24 16"/>';
    const stop = br !== undefined, x1 = stop ? 360 : 200 + (t * 120) % 240, x2 = x1 - 130; s += '<rect x="' + (x1 - 40).toFixed(0) + '" y="884" width="80" height="34" rx="8" fill="#FF6B6B"/><rect x="' + (x2 - 40).toFixed(0) + '" y="884" width="80" height="34" rx="8" fill="#5CE1FF"/>';
    if (stop) s += '<circle cx="' + (x1 - 46) + '" cy="900" r="8" fill="#FF3B3B"/><circle cx="' + (x2 - 46) + '" cy="900" r="8" fill="#FF3B3B"/>' + svgT(330, 980, 'Abstand halten', 28, '#C8B8FF');
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['navi', 'Navi: Straßen als Netz'], ['spur', 'Spur folgen, Abstand halten'], ['brems', 'Bremst einer, bremst der dahinter', 'hot']])); };
WMASC.i54Spur = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.navi === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi54, 220, ease(k)), GFi54 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.i54Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(city54(t) + '<defs><linearGradient id="od54" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od54)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i54Out = (ev, t, lt) => stay3([XCi54 - 60, GCi54 + 40 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i54Hook', 'i54Netz', 'i54Stern', 'i54Spur', 'i54Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8B8FF' }), sc, t, lt, ACi54); });
