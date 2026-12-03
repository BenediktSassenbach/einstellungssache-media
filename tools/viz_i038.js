// I038 "Wie erkennt Shazam ein Lied in Sekunden?" (Informatik, Skript 4, Kostuem Roboter), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Silvester-Party im Wohnzimmer mit Lautsprecher, Discokugel, Girlanden, Tanzflaeche. Einstieg: Handy hoch, Titel erscheint.
// Teil 1: Spektrogramm baut sich auf, nur die staerksten Punkte bleiben. Teil 2: Wissenschaftsmodus, die eine Lupe: Punktpaare (zwei Frequenzen + Zeitabstand), Server-Abgleich.
// Teil 3: Laerm ueberdeckt vieles, die starken Punkte bleiben, Treffer. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/I038.
var ACi38 = '#2EE6A0', STi38 = '#0B1020', XCi38 = 600, GCi38 = 1150, XFi38 = 220, GFi38 = 1537;
var BGi38 = null;
function party38(t) {
  if (!BGi38) { let b = '<rect width="1080" height="1920" fill="#1E1638"/>'; for (let i = 0; i < 8; i++) b += '<path d="M' + (i * 150 - 40) + ' 540 q75 60 150 0" stroke="' + ['#FF6BD6', '#FFD24A', '#2EE6A0', '#5CE1FF'][i % 4] + '" stroke-width="8" fill="none"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#2A2040"/>'; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) b += '<rect x="' + (c * 135) + '" y="' + (1150 + r * 128) + '" width="133" height="126" fill="' + ((r + c) % 2 ? '#34285A' : '#2A2048') + '"/>';
    b += shadZ(140, 1160, 90, 14, .5) + '<rect x="70" y="840" width="140" height="310" rx="14" fill="#1C1C28" stroke="' + STi38 + '" stroke-width="6"/><circle cx="140" cy="920" r="40" fill="#2A2A3A" stroke="#555" stroke-width="6"/><circle cx="140" cy="1060" r="58" fill="#2A2A3A" stroke="#555" stroke-width="6"/>';
    b += '<path d="M540 480 v80" stroke="#888" stroke-width="4"/>';
    BGi38 = b; }
  let s = BGi38 + '<circle cx="540" cy="600" r="44" fill="#C9CFDB"/>'; for (let i = 0; i < 10; i++) { const a = t * .8 + i * .63; s += '<path d="M540 600 L' + (540 + 700 * Math.cos(a)).toFixed(0) + ' ' + (600 + 700 * Math.abs(Math.sin(a))).toFixed(0) + '" stroke="' + ['#FF6BD6', '#5CE1FF', '#FFD24A'][i % 3] + '" stroke-width="6" opacity=".18"/>'; }
  for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; s += '<circle cx="140" cy="1060" r="' + (60 + 140 * q).toFixed(0) + '" fill="none" stroke="#2EE6A0" stroke-width="4" opacity="' + (.5 * (1 - q)).toFixed(2) + '"/>'; }
  return s; }
// Spektrogramm: Spalten zeitlich, Hoehe Frequenz. pk 0..1 nur Spitzen, noise Laerm
function spec38(x, y, w, h, t, o) { o = o || {}; let s = '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="#070A1E"/>'; const cols = 24, rows = 12, cw = w / cols, rh = h / rows, n = Math.floor(cols * cl(o.fill === undefined ? 1 : o.fill));
  for (let c = 0; c < n; c++) for (let r = 0; r < rows; r++) { const v = rnd(c * 31 + r * 7 + 4400), peak = v > .86, nz = (o.noise || 0) * rnd(c * 13 + r * 5 + Math.floor(t * 4)); let a = peak ? 1 : v * .55 * (1 - (o.pk || 0)); a = Math.max(a, nz * .6); if (a < .05) continue;
    s += '<rect x="' + (x - w / 2 + c * cw + 1).toFixed(0) + '" y="' + (y + h / 2 - (r + 1) * rh + 1).toFixed(0) + '" width="' + (cw - 2).toFixed(0) + '" height="' + (rh - 2).toFixed(0) + '" fill="' + (peak ? '#FFD24A' : nz * .6 > v * .55 ? '#7A6A9A' : '#2EE6A0') + '" opacity="' + a.toFixed(2) + '"/>'; }
  return s; }

// ---------- Einstieg ----------
WORLD.i38Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; let s = party38(t);
  const k = fe === undefined ? 0 : ease(cl((fe - .6) / .5)); if (k > 0) { s += '<g transform="translate(820 ' + (900 - 60 * k).toFixed(0) + ')"><rect x="-70" y="-130" width="140" height="260" rx="22" fill="#1C2030" stroke="' + STi38 + '" stroke-width="6"/><rect x="-58" y="-114" width="116" height="228" rx="12" fill="#0E6AF0"/><circle cx="0" cy="-20" r="36" fill="#fff" opacity="' + (.6 + .4 * Math.sin(t * 6)).toFixed(2) + '"/></g>';
    if (fe > 2.2) s += cardZ(800, 640, 380, 100, ACi38, cl((fe - 2.2) / .3)) + svgT(800, 652, '♪ Titel gefunden', 32, '#F4F6FB'); }
  if (lo !== undefined) s += cardZ(420, 740, 300, 90, '#FF6BD6', cl(lo / .4)) + svgT(420, 752, 'auch im Lärm?', 30, '#FFB0E8');
  return W(s + shade3()); };
WMASC.i38Hook = (ev, t, lt) => stay3([XCi38 - 60, GCi38 - 14 * Math.abs(Math.sin(t * 6))], 1, { r: 6 * Math.sin(t * 6), mood: 'happy' });

// ---------- Teil 1: Ein Bild aus Ton ----------
WORLD.i38Bild = function (sc, ev, t, lt) { const ze = ev.zerleg, sp = ev.spektro, pu = ev.punkte; let s = party38(t);
  const k = ze === undefined ? 0 : ease(cl(ze / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 870, 700, 520, ACi38) + spec38(560, 870, 580, 360, t, { fill: cl(ze / 3), pk: pu === undefined ? 0 : cl(pu / .8) });
    s += svgT(260, 680, 'hoch', 24, '#9FB0D0', 'start') + svgT(260, 1080, 'tief', 24, '#9FB0D0', 'start') + svgT(860, 1090, 'Zeit →', 24, '#9FB0D0', 'end');
    if (sp !== undefined) s += svgT(560, 1130, 'Spektrogramm', 30, '#2EE6A0');
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['zerleg', 'Ton zerlegt in Frequenzen'], ['spektro', 'Bild: Spektrogramm'], ['punkte', 'Nur die stärksten Punkte', 'hot']])); };
WMASC.i38Bild = (ev, t, lt) => BIG3();

// ---------- Teil 2: Ein Fingerabdruck (Wissenschaftsmodus, die eine Lupe) ----------
function pair38(t, ev) { const pa = ev.paar, ab = ev.abdruck, se = ev.server; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/>';
  const P = [[-220, 60], [-120, -90], [-40, 110], [60, -40], [150, 70], [230, -130]]; P.forEach(([x, y]) => s += '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#FFD24A"/>');
  if (pa !== undefined) { const q = cl(pa / .6); s += '<path d="M-220 60 L-120 -90" stroke="#2EE6A0" stroke-width="6" opacity="' + q.toFixed(2) + '"/>' + svgT(-240, 110, 'Frequenz 1', 22, '#2EE6A0') + svgT(-100, -120, 'Frequenz 2', 22, '#2EE6A0') + '<path d="M-220 200 H-120" stroke="#5CE1FF" stroke-width="5"/>' + svgT(-170, 240, 'Zeitabstand', 22, '#5CE1FF'); }
  if (ab !== undefined) { for (let i = 0; i < P.length - 1; i++) s += '<path d="M' + P[i][0] + ' ' + P[i][1] + ' L' + P[i + 1][0] + ' ' + P[i + 1][1] + '" stroke="#2EE6A0" stroke-width="5" opacity=".8"/>'; s += svgT(90, 230, 'Fingerabdruck', 30, '#F4F6FB'); }
  if (se !== undefined) { const q = cl(se / .5); s += '<g opacity="' + q.toFixed(2) + '"><rect x="120" y="-280" width="170" height="140" rx="12" fill="#1C2030" stroke="#2EE6A0" stroke-width="4"/>'; for (let i = 0; i < 4; i++) s += '<rect x="140" y="' + (-262 + i * 30) + '" width="130" height="18" rx="4" fill="#2A3A6A"/><circle cx="256" cy="' + (-253 + i * 30) + '" r="5" fill="#2EE6A0" opacity="' + (.4 + .6 * Math.abs(Math.sin(t * 6 + i))).toFixed(2) + '"/>'; s += svgT(205, -116, 'Millionen Lieder', 20, '#2EE6A0') + '</g>'; }
  return s; }
WORLD.i38Abdruck = function (sc, ev, t, lt) { const bg = fuse33(party38(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.paar === undefined ? 0 : ease(cl(ev.paar / .5)); if (k > 0) g = lupeH(560, 860, 250, pair38(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['paar', 'Paar: 2 Frequenzen + Zeitabstand'], ['abdruck', 'Viele Paare: Fingerabdruck', 'hot'], ['server', 'Abgleich mit Millionen Liedern']])); };
WMASC.i38Abdruck = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi38, XFi38, ease(k)), lerp(GCi38, GFi38, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi38, GFi38], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Laerm stoert kaum ----------
WORLD.i38Laerm = function (sc, ev, t, lt) { const st = ev.stark, ta = ev.takt, tr = ev.treffer; let s = party38(t);
  const k = st === undefined ? 0 : ease(cl(st / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 870, 700, 520, ACi38) + spec38(560, 860, 580, 340, t, { pk: 1, noise: .9 }) + svgT(560, 680, 'Lärm + Lied', 28, '#F4F6FB');
    if (ta !== undefined) s += '<path d="M330 1070 H790" stroke="#5CE1FF" stroke-width="5" stroke-dasharray="14 10"/>' + svgT(560, 1110, 'gleicher Zeitversatz', 26, '#5CE1FF');
    if (tr !== undefined) { const q = back(cl(tr / .4)); s += '<g transform="translate(800 700) scale(' + q.toFixed(2) + ')"><circle r="54" fill="#2EE6A0" stroke="' + STi38 + '" stroke-width="5"/><path d="M-24 0 l16 18 l30 -36" stroke="' + STi38 + '" stroke-width="9" fill="none" stroke-linecap="round"/></g>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['stark', 'Starke Punkte bleiben stark'], ['takt', 'Paare mit gleichem Zeitversatz'], ['treffer', 'Treffer ziemlich sicher', 'hot']])); };
WMASC.i38Laerm = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.stark === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi38, 220, ease(k)), GFi38 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.i38Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(party38(t) + '<defs><linearGradient id="od38" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od38)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i38Out = (ev, t, lt) => stay3([XCi38 - 60, GCi38 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i38Hook', 'i38Bild', 'i38Abdruck', 'i38Laerm', 'i38Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8FFE8' }), sc, t, lt, ACi38); });
