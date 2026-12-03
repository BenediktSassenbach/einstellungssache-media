// C029 "Warum ist Bleigiessen verboten?" (Chemie, Skript 4, Kostuem Labor), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Kuechentisch an Silvester, Fenster mit Feuerwerk, Kerze, Schuessel mit kaltem Wasser, Luftschlangen.
// Teil 1: Verbotsschild EU 2018 auf einem Bleigiess-Set. Teil 2: Wissenschaftsmodus, die eine Lupe: Bleiteilchen an den Fingern, Weg in den Koerper (kein Krankheitsbild).
// Teil 3: Wachs im Wasser wird fest, Figur. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/C029.
var ACc29 = '#FF6BD6', STc29 = '#0B1020', XCc29 = 600, GCc29 = 1150, XFc29 = 220, GFc29 = 1537;
var BGc29 = null;
function nye29(t) {
  if (!BGc29) { let b = '<rect width="1080" height="1920" fill="#3A3050"/>'; for (let i = 0; i < 9; i++) b += '<rect x="' + (i * 124) + '" y="480" width="4" height="680" fill="#463A5E"/>';
    b += '<rect x="560" y="560" width="440" height="380" rx="10" fill="#0A0E2A" stroke="#D8D0E8" stroke-width="16"/><path d="M780 560 V940 M560 750 H1000" stroke="#D8D0E8" stroke-width="10"/>';
    b += '<rect x="0" y="1060" width="1080" height="90" fill="#8A5A3A"/><rect x="0" y="1150" width="1080" height="770" fill="#5A4048"/>'; for (let i = 0; i < 7; i++) b += '<path d="M' + (i * 180 - 80) + ' 1920 L' + (540 + (i * 180 - 620) * .35).toFixed(0) + ' 1150" stroke="#4A3440" stroke-width="4"/>';
    b += '<path d="M40 1060 q40 -60 80 0 q40 -60 80 0" stroke="#FF6BD6" stroke-width="8" fill="none"/><path d="M900 1060 q30 -50 60 0 q30 -50 60 0" stroke="#5CE1FF" stroke-width="8" fill="none"/>';
    b += shadZ(250, 1066, 110, 12, .4) + '<path d="M160 990 h180 l-20 70 h-140 Z" fill="#BFE2FF" stroke="' + STc29 + '" stroke-width="5"/><ellipse cx="250" cy="992" rx="90" ry="14" fill="#5CA8E0"/>';
    b += '<rect x="420" y="980" width="44" height="80" rx="6" fill="#F4F0E8" stroke="' + STc29 + '" stroke-width="4"/><path d="M442 980 v-14" stroke="' + STc29 + '" stroke-width="4"/>';
    BGc29 = b; }
  let s = BGc29;
  for (let k = 0; k < 2; k++) { const q = ((t * .5 + k * .5) % 1), x = 660 + k * 200, y = 700; if (q < .7) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, r = 90 * ease(q / .7); s += '<circle cx="' + (x + r * Math.cos(a)).toFixed(0) + '" cy="' + (y + r * Math.sin(a)).toFixed(0) + '" r="5" fill="' + ['#FFD24A', '#FF6B6B', '#7CF29A'][k + i % 2] + '" opacity="' + (1 - q / .7).toFixed(2) + '"/>'; } }
  const fl = 6 * Math.sin(t * 12); s += '<path d="M442 966 q-12 -20 0 -44 q12 24 0 44 Z" fill="#FFC24A" transform="rotate(' + fl.toFixed(1) + ' 442 966)"/><g style="mix-blend-mode:screen">' + glowZ(442, 940, 120, '#FFB070', .5) + '</g>';
  return s; }
const ban29 = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="80" fill="none" stroke="#FF3B3B" stroke-width="16"/><path d="M-56 56 L56 -56" stroke="#FF3B3B" stroke-width="16"/></g>';

// ---------- Einstieg ----------
WORLD.c29Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = nye29(t);
  s += '<g transform="translate(442 900) rotate(' + (8 * Math.sin(t * 2)).toFixed(1) + ')"><path d="M0 0 h-120" stroke="#C9CFDB" stroke-width="12" stroke-linecap="round"/><ellipse cx="10" cy="0" rx="34" ry="18" fill="#C9CFDB" stroke="' + STc29 + '" stroke-width="4"/><ellipse cx="10" cy="-4" rx="22" ry="8" fill="#9AA4B8"/></g>';
  if (fr !== undefined) { const q = back(cl(fr / .4)); s += '<g transform="translate(460 760) scale(' + q.toFixed(2) + ')">' + ban29(0, 0, .9) + svgT(0, 12, 'Blei', 36, '#F4F6FB') + '</g>'; }
  if (lo !== undefined) s += cardZ(300, 720, 320, 110, ACc29, cl(lo / .4)) + svgT(300, 738, 'Was stattdessen?', 32, '#FFB0E8');
  return W(s + shade3()); };
WMASC.c29Hook = (ev, t, lt) => stay3([XCc29 + 60, GCc29], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' });

// ---------- Teil 1: Das Verbot ----------
WORLD.c29Verbot = function (sc, ev, t, lt) { const ve = ev.verbot, re = ev.regel, gr = ev.grenze; let s = nye29(t);
  const k = ve === undefined ? 0 : ease(cl(ve / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 870, 660, 520, ACc29) + '<rect x="280" y="690" width="280" height="270" rx="14" fill="#E8C060" stroke="' + STc29 + '" stroke-width="5"/>' + ban29(420, 790, 1) + svgT(420, 920, 'Bleigieß-Set', 30, STc29);
    s += svgT(740, 740, 'EU', 44, '#5CE1FF') + svgT(740, 800, 'seit 2018', 36, '#F4F6FB');
    if (re !== undefined) s += '<g opacity="' + cl(re / .4).toFixed(2) + '">' + svgT(540, 1000, 'Blei: schädigt Fruchtbarkeit', 28, '#FFB0E8') + svgT(540, 1040, 'kein Verkauf an Privatleute', 26, '#FFB0E8') + '</g>';
    if (gr !== undefined) { const q = ease(cl(gr / .6)); s += '<path d="M640 900 H840" stroke="#7CF29A" stroke-width="5" stroke-dasharray="10 8"/>' + svgT(740, 890, 'erlaubt: 0,3 %', 22, '#7CF29A') + '<rect x="720" y="' + (940 - 120 * q).toFixed(0) + '" width="40" height="' + (120 * q).toFixed(0) + '" fill="#FF6B6B"/>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['verbot', 'Seit 2018 nicht mehr im Handel'], ['regel', 'Blei: fortpflanzungsgefährdend'], ['grenze', 'Sets: über 70 % Blei', 'hot']])); };
WMASC.c29Verbot = (ev, t, lt) => BIG3();

// ---------- Teil 2: Giftiges Blei (Wissenschaftsmodus, die eine Lupe) ----------
function lead29(t, ev) { const gi = ev.gift, ko = ev.koerper, fi = ev.finger; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1A1030"/>';
  s += '<rect x="-240" y="-60" width="200" height="120" rx="14" fill="#9AA4B8" stroke="' + STc29 + '" stroke-width="5"/>' + svgT(-140, 10, 'Pb', 48, STc29) + svgT(-140, -90, 'Schwermetall', 26, '#F4F6FB');
  if (gi !== undefined) s += '<g opacity="' + cl(gi / .4).toFixed(2) + '"><path d="M-160 120 l20 34 h-40 Z" fill="#FFD24A" stroke="' + STc29 + '" stroke-width="4"/>' + svgT(-140, 150, '!', 26, STc29) + svgT(-140, 200, 'giftig', 28, '#FFD24A') + '</g>';
  if (fi !== undefined || ko !== undefined) { s += '<path d="M60 -200 v160 q0 50 50 50 q50 0 50 -50 v-160 Z" fill="#F2C49A" stroke="' + STc29 + '" stroke-width="5"/>'; for (let i = 0; i < 8; i++) s += '<circle cx="' + (80 + 60 * rnd(i + 4300)).toFixed(0) + '" cy="' + (-60 + 50 * rnd(i + 4301)).toFixed(0) + '" r="6" fill="#6A7488"/>'; }
  if (ko !== undefined) { const q = (t * .5) % 1; s += '<path d="M110 20 Q200 120 120 230" stroke="#FF6B6B" stroke-width="6" fill="none" stroke-dasharray="12 10"/><circle cx="' + lerp(110, 120, q).toFixed(0) + '" cy="' + lerp(20, 230, q).toFixed(0) + '" r="8" fill="#6A7488"/>' + svgT(90, 260, 'reichert sich an', 26, '#FF9F9F'); }
  return s; }
WORLD.c29Blei = function (sc, ev, t, lt) { const bg = fuse33(nye29(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.gift === undefined ? 0 : ease(cl(ev.gift / .5)); if (k > 0) g = lupeH(560, 860, 250, lead29(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['gift', 'Giftiges Schwermetall'], ['koerper', 'Reichert sich im Körper an', 'hot'], ['finger', 'Blei an den Fingern, giftige Dämpfe']])); };
WMASC.c29Blei = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCc29, XFc29, ease(k)), lerp(GCc29, GFc29, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFc29, GFc29], 1, { r: 2 * Math.sin(t * 2), mood: ev.koerper !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Wachs statt Blei ----------
WORLD.c29Wachs = function (sc, ev, t, lt) { const wa = ev.wachs, fe = ev.fest, fi = ev.figur; let s = nye29(t);
  const k = wa === undefined ? 0 : ease(cl(wa / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 870, 660, 520, ACc29) + '<rect x="280" y="760" width="200" height="140" rx="14" fill="#FF8AC8" stroke="' + STc29 + '" stroke-width="5"/>' + svgT(380, 840, 'Wachs', 34, STc29) + svgT(380, 940, 'Set mit Wachs', 26, '#F4F6FB');
    s += '<path d="M560 860 h260 l-30 180 h-200 Z" fill="#BFE2FF" opacity=".6" stroke="' + STc29 + '" stroke-width="5"/>' + svgT(690, 1080, 'kaltes Wasser', 26, '#9FD0FF');
    if (fe !== undefined) { const q = cl(fe / 1); s += '<path d="M690 ' + (700 + 200 * q).toFixed(0) + ' q-10 20 0 40 q10 20 0 40" stroke="#FF8AC8" stroke-width="12" fill="none" stroke-linecap="round"/>'; if (q > .9) s += '<path d="M640 960 q30 -50 60 -10 q30 -40 50 10 q-10 40 -50 30 q-40 10 -60 -30 Z" fill="#FF8AC8" stroke="' + STc29 + '" stroke-width="4"/>'; }
    if (fi !== undefined) s += cardZ(690, 720, 260, 80, '#FFD24A', cl(fi / .4)) + svgT(690, 734, 'Figur deuten', 28, '#FFE68A');
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['wachs', 'Heute: Wachs'], ['fest', 'Im Wasser schnell fest', 'hot'], ['figur', 'Figur deuten wie früher']])); };
WMASC.c29Wachs = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.wachs === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFc29, 220, ease(k)), GFc29 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.c29Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(nye29(t) + '<defs><linearGradient id="od29c" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od29c)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c29Out = (ev, t, lt) => stay3([XCc29 + 60, GCc29 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c29Hook', 'c29Verbot', 'c29Blei', 'c29Wachs', 'c29Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B8' }), sc, t, lt, ACc29); });
