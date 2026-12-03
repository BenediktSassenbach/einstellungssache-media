// C014 "Wie bekommt Seife Fett ab?" (Chemie, Skript 4 mit Look-Regeln, Kostuem C3 Molekuel-Antenne), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Kueche am Morgen (Fenster mit Licht, gruene Fliesen, Spuele mit Hahn, Pfanne mit Fettfilm, Kraeutertopf, Spuelmittelflasche).
// Einstieg: Schalti haelt die fettigen Haende unter den Strahl, das Wasser perlt ab, Fettflecken bleiben. Teil 1: die eine Lupe (Wasser perlt am Fett ab).
// Teil 2 und 3: Wissenschaftsmodus (Seifenteilchen als Kopf mit Schwanz, stecken im Fett, umringen ein Troepfchen zur Mizelle, Wasser spuelt sie weg).
// Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/C014.
var ACc14 = '#FF6BD6', STc14 = '#0B1020', XCc14 = 700, GCc14 = 1150, XFc14 = 220, GFc14 = 1537;
var BGc14 = null;
function kitchen14c(t, o) { o = o || {};
  if (!BGc14) { let b = '<rect width="1080" height="1920" fill="#2A5A50"/>';
    for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) b += '<rect x="' + (c * 112 - 6) + '" y="' + (500 + r * 72) + '" width="108" height="68" rx="4" fill="' + ((r + c) % 2 ? '#3E7A6A' : '#367060') + '"/>';
    // Ebene 1: Fenster mit Morgenhimmel und Baum
    b += '<rect x="300" y="520" width="480" height="300" fill="#FFD8A8"/><rect x="300" y="680" width="480" height="140" fill="#A8D8F0"/><circle cx="660" cy="640" r="44" fill="#FFF0C8"/><circle cx="390" cy="760" r="70" fill="#4A8A50"/><rect x="384" y="780" width="14" height="40" fill="#5A3A26"/>';
    b += '<rect x="290" y="510" width="500" height="320" fill="none" stroke="#F4F6FB" stroke-width="20"/><path d="M540 510 V830 M290 670 H790" stroke="#F4F6FB" stroke-width="12"/>';
    // Ebene 2: Arbeitsplatte mit Spuele, Hahn, Pfanne, Flasche, Kraeuter
    b += '<rect x="0" y="960" width="1080" height="40" fill="#E8DCC8" stroke="' + STc14 + '" stroke-width="5"/><rect x="0" y="1000" width="1080" height="150" fill="#5A7AA8"/>'; for (let i = 0; i < 5; i++) b += '<rect x="' + (20 + i * 216) + '" y="1012" width="196" height="126" rx="8" fill="#6A8AB8" stroke="' + STc14 + '" stroke-width="4"/><rect x="' + (98 + i * 216) + '" y="1030" width="40" height="8" rx="4" fill="#C9CFDB"/>';
    b += '<rect x="360" y="950" width="360" height="30" rx="10" fill="#B8C4D4" stroke="' + STc14 + '" stroke-width="5"/><path d="M520 950 V860 q0 -30 30 -30 h50 q20 0 20 20 v20" fill="none" stroke="#C9CFDB" stroke-width="18" stroke-linecap="round"/><path d="M520 950 V860 q0 -30 30 -30 h50 q20 0 20 20 v20" fill="none" stroke="#F4F6FB" stroke-width="5" stroke-linecap="round"/>';
    b += shadZ(200, 965, 120, 10, .4) + '<ellipse cx="200" cy="940" rx="110" ry="26" fill="#2A2A30" stroke="' + STc14 + '" stroke-width="5"/><rect x="290" y="932" width="90" height="14" rx="6" fill="#2A2A30"/><ellipse cx="200" cy="934" rx="86" ry="16" fill="#C8A040" opacity=".55"/>';
    b += '<path d="M830 960 v-110 q0 -20 20 -26 v-30 h40 v30 q20 6 20 26 v110 Z" fill="#FF6BD6" stroke="' + STc14 + '" stroke-width="5"/><rect x="842" y="880" width="56" height="40" rx="6" fill="#F4F6FB"/><path d="M856 900 h28" stroke="#FF6BD6" stroke-width="6"/>';
    b += '<path d="M940 960 l12 -70 h80 l12 70 Z" fill="#C0603E" stroke="' + STc14 + '" stroke-width="5"/>';
    // Ebene 3: Boden
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#C8B8A0"/>'; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) b += '<rect x="' + (c * 140 + (r % 2) * 70 - 70) + '" y="' + (1150 + r * 100) + '" width="136" height="96" fill="' + ((r + c) % 2 ? '#D8C8B0' : '#BCAA92') + '"/>';
    b += '<rect x="0" y="1146" width="1080" height="10" fill="#3A4A6A"/>';
    b += shadZ(900, 1700, 160, 20, .4) + '<path d="M760 1700 q140 -40 280 0 l20 40 h-320 Z" fill="#7A9AC8" stroke="' + STc14 + '" stroke-width="5"/>';
    BGc14 = b; }
  let s = BGc14;
  for (let i = 0; i < 5; i++) s += '<path d="M' + (960 + i * 14) + ' 890 q' + (-30 + i * 14 + 6 * Math.sin(t * 1.3 + i)).toFixed(0) + ' -50 ' + (-40 + i * 20 + 10 * Math.sin(t * 1.3 + i)).toFixed(0) + ' -100" stroke="#3E8A56" stroke-width="10" fill="none" stroke-linecap="round"/>';
  s += '<g style="mix-blend-mode:screen">' + glowZ(540, 670, 420, '#FFE2B0', .45) + '</g><path d="M300 830 L120 1150 H560 L780 830 Z" fill="#FFE2B0" opacity=".08"/>';
  if (o.water) { s += '<path d="M640 880 V950" stroke="#9FD8FF" stroke-width="16" stroke-linecap="round" opacity=".8"/><path d="M640 880 V950" stroke="#fff" stroke-width="4" opacity=".7"/>'; for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; s += '<circle cx="' + (640 + (i % 2 ? 1 : -1) * 60 * q).toFixed(0) + '" cy="' + (950 - 40 * Math.sin(Math.PI * q)).toFixed(0) + '" r="6" fill="#9FD8FF" opacity="' + (1 - q).toFixed(2) + '"/>'; } }
  return s; }
// Seifenteilchen: Kopf (rund) und Schwanz (Zickzack), Winkel a in Grad, Kopf zeigt in Richtung a
function soap14c(x, y, a, s) { s = s || 1; return '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + a.toFixed(0) + ') scale(' + s + ')"><path d="M0 0 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8" fill="none" stroke="#FFE14D" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="12" cy="0" r="14" fill="#5CA8FF" stroke="#F4F6FB" stroke-width="4"/></g>'; }
function fat14c(x, y, r, t) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * .8).toFixed(0) + '" fill="#E8B840" opacity=".9"/><ellipse cx="' + (x - r * .3).toFixed(0) + '" cy="' + (y - r * .3).toFixed(0) + '" rx="' + (r * .3).toFixed(0) + '" ry="' + (r * .2).toFixed(0) + '" fill="#FFE8A0" opacity=".8"/>'; }

// ---------- Einstieg ----------
WORLD.c14Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = kitchen14c(t, { water: 1 });
  if (lt > .8 && lt < 2.2) s += '<g transform="translate(' + (XCc14 + 230) + ' 760) rotate(5)"><rect x="-110" y="-44" width="220" height="80" rx="14" fill="#E8B840" stroke="' + STc14 + '" stroke-width="5"/>' + svgT(0, 12, 'IGITT', 44, STc14) + '</g>';
  for (let i = 0; i < 4; i++) s += '<ellipse cx="' + (XCc14 - 40 + i * 30) + '" cy="' + (GCc14 - 90 + 20 * (i % 2)) + '" rx="12" ry="9" fill="#E8B840" opacity="' + (lo === undefined ? .9 : .9 * (1 - cl(lo / 1))).toFixed(2) + '"/>';
  if (lo !== undefined) for (let i = 0; i < 8; i++) { const q = (t * .5 + i / 8) % 1; s += '<circle cx="' + (XCc14 - 80 + 160 * rnd(i + 3800)).toFixed(0) + '" cy="' + (GCc14 - 60 - 300 * q).toFixed(0) + '" r="' + (10 + 10 * rnd(i + 3801)).toFixed(0) + '" fill="#DCEBFF" opacity="' + (.6 * (1 - q)).toFixed(2) + '" stroke="#fff" stroke-width="2"/>'; }
  return W(s + shade3()); };
WMASC.c14Hook = (ev, t, lt) => { const lo = ev.loop; if (lt < .8) return stay3([lerp(XCc14 + 100, XCc14, ease(cl(lt / .8))), GCc14], 1, { r: 0, mood: 'happy' });
  if (lt < 2.2) { const j = Math.sin(t * 30) * (1 - cl((lt - 1.8) / .4)); return stay3([XCc14 + 6 * j, GCc14], 1, { r: 5 * j, mood: 'shock' }); }
  return stay3([XCc14, GCc14], 1, { r: 3 * Math.sin(t * 2), mood: lo !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Wasser perlt ab (die eine Lupe) ----------
function skin14c(t, ev) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#F2C8A8"/>'; for (let i = 0; i < 8; i++) s += '<path d="M-320 ' + (-260 + i * 70) + ' q160 -20 320 0 t320 0" stroke="#E0A888" stroke-width="3" fill="none"/>';
  s += fat14c(-60, 60, 150, t) + fat14c(170, -80, 70, t);
  for (let i = 0; i < 7; i++) { const q = (t * .6 + i / 7) % 1, x = -300 + 600 * q, y = -40 + 30 * Math.sin(i * 2) + (Math.abs(x + 60) < 150 ? -120 + 40 * Math.cos((x + 60) / 150 * Math.PI / 2) * 0 : 0); s += '<ellipse cx="' + x.toFixed(0) + '" cy="' + (Math.abs(x + 60) < 160 ? -80 - 20 * Math.cos((x + 60) / 160 * Math.PI / 2) : -20 + 40 * (i % 2)).toFixed(0) + '" rx="22" ry="18" fill="#9FD8FF" stroke="#fff" stroke-width="3"/>'; }
  if (ev.kleben !== undefined) s += '<g opacity="' + cl(ev.kleben / .5).toFixed(2) + '"><rect x="-140" y="200" width="280" height="70" rx="14" fill="#0B1020" opacity=".7"/>' + svgT(0, 248, 'Fett bleibt', 34, '#E8B840') + '</g>';
  return s; }
WORLD.c14Perlt = function (sc, ev, t, lt) { let s = kitchen14c(t, { water: 1 }); const k = ev.mischen === undefined ? 0 : ease(cl((ev.mischen - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(460, 820, 210, skin14c(t, ev), k, XCc14 - 20, GCc14 - 90);
  return W(s + shade3(), slot(ev, [['mischen', 'Fett und Wasser mischen sich nicht'], ['perlt', 'Wasser läuft vorbei'], ['kleben', 'Fett bleibt kleben', 'hot']])); };
WMASC.c14Perlt = (ev, t, lt) => stay3([XCc14, GCc14], 1, { r: 3 * Math.sin(t * 2), mood: ev.kleben !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Zwei Enden (Wissenschaftsmodus) ----------
function sciE14c(t, ev) { const te = ev.teil, st = ev.stecken; let s = ''; if (te === undefined) return s; const k = ease(cl(te / .5)); s += cardZ(540, 870, 840, 500, ACc14, k) + '<g opacity="' + k.toFixed(2) + '">';
  if (st === undefined) { s += soap14c(560, 800, 0, 3.2) + svgT(640, 720, 'Kopf: mag Wasser', 32, '#5CA8FF') + svgT(380, 900, 'Schwanz: mag Fett', 32, '#FFE14D'); }
  else { const c = ease(cl(st / 1)); s += '<rect x="140" y="660" width="760" height="190" fill="#4A90D8" opacity=".35"/>' + svgT(860, 700, 'Wasser', 28, '#9FD8FF', 'end') + '<path d="M140 850 H900" stroke="#9FD8FF" stroke-width="3"/><rect x="140" y="850" width="760" height="200" fill="#E8B840" opacity=".55"/>' + svgT(860, 1030, 'Fett', 28, '#FFE8A0', 'end');
    for (let i = 0; i < 7; i++) { const x = 220 + i * 100; s += soap14c(x, lerp(760, 880, c) + 6 * Math.sin(t * 2 + i), -90, 1.6); } }
  return s + '</g>'; }
WORLD.c14Enden = function (sc, ev, t, lt) { const bg = fuse33(kitchen14c(t), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sciE14c(t, ev) + '</g>' + shade3(), slot(ev, [['teil', 'Kopf mag Wasser, Schwanz mag Fett'], ['stecken', 'Schwänze ins Fett', 'hot']])); };
WMASC.c14Enden = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCc14, XFc14, ease(k)), lerp(GCc14, GFc14, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFc14, GFc14], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Fett im Paeckchen (Wissenschaftsmodus) ----------
function sciM14c(t, ev) { const ri = ev.ring, mi = ev.mizelle, we = ev.weg; let s = ''; if (ri === undefined) return s; const k = ease(cl(ri / .5)), c = ease(cl((ri - .3) / 1.4)), w = we === undefined ? 0 : ease(cl(we / 2));
  s += cardZ(540, 870, 840, 500, ACc14, k) + '<g opacity="' + k.toFixed(2) + '"><rect x="130" y="630" width="780" height="480" rx="20" fill="#4A90D8" opacity=".25"/>';
  const cx = 540 + 180 * w, cy = 880; s += fat14c(cx, cy, 70, t);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 360 + 20 * w * 3, ar = a * Math.PI / 180, r0 = 260 + 60 * rnd(i + 3900), r1 = 112; const r = lerp(Math.min(r0, 230), r1, c), x = cx + Math.cos(ar) * r, y = cy + Math.sin(ar) * r * .9; s += soap14c(x, y, a, 1.4); }
  if (mi !== undefined) s += svgT(cx, 640 + 30, 'Mizelle', 38, '#F4F6FB');
  if (we !== undefined) for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; s += '<path d="M' + (160 + 740 * q).toFixed(0) + ' ' + (700 + i * 70) + ' q30 -12 60 0" stroke="#9FD8FF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>'; }
  return s + '</g>'; }
WORLD.c14Paeck = function (sc, ev, t, lt) { const bg = fuse33(kitchen14c(t, { water: ev.weg !== undefined }), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sciM14c(t, ev) + '</g>' + shade3(), slot(ev, [['ring', 'Seife umringt das Fett'], ['mizelle', 'Die Mizelle', 'hot'], ['weg', 'Wasser spült sie weg']])); };
WMASC.c14Paeck = (ev, t, lt) => { const j = ev.mizelle !== undefined && ev.weg === undefined ? Math.sin(Math.PI * cl(ev.mizelle / .6)) : 0; return stay3([XFc14, GFc14 - 30 * j], 1, { r: -8 * j, mood: j > .2 ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.c14Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); let s = kitchen14c(t, { water: 1 }); for (let i = 0; i < 10; i++) { const q = (t * .3 + i / 10) % 1; s += '<circle cx="' + (200 + 700 * rnd(i + 3950)).toFixed(0) + '" cy="' + (1100 - 500 * q).toFixed(0) + '" r="' + (12 + 16 * rnd(i + 3951)).toFixed(0) + '" fill="#DCEBFF" opacity="' + (.4 * (1 - q)).toFixed(2) + '" stroke="#fff" stroke-width="2"/>'; }
  return W(s + '<defs><linearGradient id="odc14" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odc14)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c14Out = (ev, t, lt) => stay3([XCc14, GCc14 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c14Hook', 'c14Perlt', 'c14Enden', 'c14Paeck', 'c14Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B0' }), sc, t, lt, ACc14); });
