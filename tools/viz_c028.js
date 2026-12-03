// C028 "Warum duftet ein Weihnachtsbaum?" (Chemie, Skript 4, Kostuem Molekuel), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Wohnzimmer im Advent mit Weihnachtsbaum, Lichterkette, Fenster mit Schnee, Sofa. Einstieg: Duftwolken vom Baum.
// Teil 1: Nadel im Schnitt mit Harzkanal, Duftteilchen steigen auf (Waerme mehr). Teil 2: Wissenschaftsmodus, die eine Lupe: Pinen und Bornylacetat als Teilchen.
// Teil 3: Vergleich Nordmanntanne (schwacher Duft) und Fichte. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/C028.
var ACc28 = '#FF6BD6', STc28 = '#0B1020', XCc28 = 600, GCc28 = 1150, XFc28 = 220, GFc28 = 1537;
var BGc28 = null;
function tree28(x, y, s, col) { let o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-22" y="0" width="44" height="70" fill="#6A4A34"/>';
  [[0, 260], [-110, 200], [-210, 150], [-300, 100]].forEach(([dy, w]) => o += '<path d="M0 ' + (dy - 140) + ' L' + w + ' ' + dy + ' H-' + w + ' Z" fill="' + (col || '#2E7D4F') + '" stroke="' + STc28 + '" stroke-width="5"/>');
  return o + '<path d="M0 -460 l14 30 l32 2 l-24 20 l8 32 l-30 -18 l-30 18 l8 -32 l-24 -20 l32 -2 Z" fill="#FFD24A"/></g>'; }
function room28(t) {
  if (!BGc28) { let b = '<rect width="1080" height="1920" fill="#5A3A44"/>'; for (let i = 0; i < 12; i++) b += '<rect x="' + (i * 92) + '" y="480" width="46" height="680" fill="#62404A"/>';
    b += '<rect x="80" y="600" width="300" height="360" rx="10" fill="#14204A" stroke="#E8D8C0" stroke-width="16"/><path d="M230 600 V960 M80 780 H380" stroke="#E8D8C0" stroke-width="10"/><path d="M90 940 Q230 900 370 940 V952 H90 Z" fill="#F4F8FF"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#7A5038"/>'; for (let i = 0; i < 10; i++) b += '<path d="M' + (i * 130 - 200) + ' 1920 L' + (540 + (i * 130 - 740) * .4).toFixed(0) + ' 1150" stroke="#5A3A28" stroke-width="3" opacity=".6"/>';
    b += '<ellipse cx="560" cy="1360" rx="360" ry="70" fill="#A84040" opacity=".8"/>' + shadZ(860, 1160, 120, 18, .5) + tree28(860, 1080, .95);
    b += '<rect x="20" y="1020" width="320" height="130" rx="30" fill="#3D6FB0" stroke="' + STc28 + '" stroke-width="5"/><rect x="20" y="960" width="320" height="80" rx="30" fill="#4A7FC0" stroke="' + STc28 + '" stroke-width="5"/>';
    BGc28 = b; }
  let s = BGc28; for (let i = 0; i < 14; i++) { const on = Math.sin(t * 3 + i * 1.7) > -.3; s += '<circle cx="' + (720 + 280 * rnd(i + 4200)).toFixed(0) + '" cy="' + (720 + 340 * rnd(i + 4201)).toFixed(0) + '" r="8" fill="' + ['#FFD24A', '#FF6B6B', '#7CF29A', '#5CE1FF'][i % 4] + '" opacity="' + (on ? 1 : .35) + '"/>'; }
  return s + '<g style="mix-blend-mode:screen">' + glowZ(860, 860, 320, '#FFD27A', .25) + '</g>'; }
const puff28 = (t, x0, y0, n, col) => { let s = ''; for (let i = 0; i < n; i++) { const q = (t * .35 + i / n) % 1, x = x0 + 120 * (rnd(i + 4210) - .5) + 30 * Math.sin(t * 2 + i), y = y0 - 300 * q; s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q14 -18 0 -36 q-14 -18 0 -36" stroke="' + (col || '#7CF29A') + '" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + (.6 * (1 - q)).toFixed(2) + '"/>'; } return s; };

// ---------- Einstieg ----------
WORLD.c28Hook = function (sc, ev, t, lt) { const lo = ev.loop; let s = room28(t) + puff28(t, 860, 760, 9);
  if (lo !== undefined) { const q = cl(lo / .4); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(400, 730, 420, 120, ACc28) + svgT(400, 718, 'beliebtester Baum', 30, '#F4F6FB') + svgT(400, 764, 'riecht kaum?', 30, '#FFB0E8') + '</g>'; }
  return W(s + shade3()); };
WMASC.c28Hook = (ev, t, lt) => { const sn = Math.sin(t * 6) * (lt > .4 && lt < 2 ? 1 : 0); return stay3([XCc28 - 40, GCc28 - 6 * Math.abs(sn)], 1, { r: 4 * sn, mood: ev.loop !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Duft aus Harz ----------
WORLD.c28Harz = function (sc, ev, t, lt) { const ha = ev.harz, te = ev.terpen, wa = ev.warm; let s = room28(t);
  const k = ha === undefined ? 0 : ease(cl(ha / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(520, 870, 640, 520, ACc28) + svgT(520, 680, 'Nadel im Schnitt', 28, '#F4F6FB') + '<ellipse cx="520" cy="900" rx="240" ry="110" fill="#2E7D4F" stroke="' + STc28 + '" stroke-width="6"/>';
    [[430, 920], [610, 920]].forEach(([x, y]) => s += '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#E8B04A" stroke="#8A5A10" stroke-width="5"/>'); s += svgT(520, 1060, 'Harzkanäle', 28, '#FFD27A');
    if (te !== undefined) { const n = wa === undefined ? 5 : 11; for (let i = 0; i < n; i++) { const q = (t * .45 + i / n) % 1, x = (i % 2 ? 610 : 430) + 40 * Math.sin(t * 2 + i), y = 900 - 220 * q; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="10" fill="#7CF29A" opacity="' + (1 - q).toFixed(2) + '"/>'; } s += svgT(760, 720, 'Terpene', 30, '#7CF29A'); }
    if (wa !== undefined) s += svgT(300, 720, 'warm: mehr', 28, '#FFB070');
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['harz', 'Harz in den Nadeln'], ['terpen', 'Duftstoffe: Terpene', 'hot'], ['warm', 'Wärme: mehr Duft']])); };
WMASC.c28Harz = (ev, t, lt) => BIG3();

// ---------- Teil 2: Die Duftstoffe (Wissenschaftsmodus, die eine Lupe) ----------
// Duftteilchen bewusst nur als Kugelhaufen (keine Strukturformel, damit nichts Falsches im Bild steht)
const blob28c = (x, y, r, col, sd) => { let o = ''; for (let i = 0; i < 9; i++) { const a = rnd(i + (sd || 0)) * 6.28, d = r * .7 * rnd(i + 40 + (sd || 0)); o += '<circle cx="' + (x + d * Math.cos(a)).toFixed(0) + '" cy="' + (y + d * Math.sin(a)).toFixed(0) + '" r="' + (26 + 10 * rnd(i + 80)).toFixed(0) + '" fill="' + col + '" stroke="#0B1020" stroke-width="3"/>'; } return o; };
function mol28(t, ev) { const pi = ev.pinen, bo = ev.bornyl, mi = ev.mix; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1A1030"/>';
  if (pi !== undefined) { const q = cl(pi / .5), x = mi === undefined ? -140 : lerp(-150, -120, cl(mi / .6)); s += '<g opacity="' + q.toFixed(2) + '" transform="translate(' + x.toFixed(0) + ' ' + (-30 + 10 * Math.sin(t * 2)).toFixed(0) + ')">' + blob28c(0, 0, 70, '#7CF29A', 4220) + svgT(0, 140, 'Pinen', 40, '#7CF29A') + '</g>'; }
  if (bo !== undefined) { const q = cl(bo / .5), x = mi === undefined ? 140 : lerp(150, 120, cl(mi / .6)); s += '<g opacity="' + q.toFixed(2) + '" transform="translate(' + x.toFixed(0) + ' ' + (-30 + 10 * Math.sin(t * 2 + 1)).toFixed(0) + ')">' + blob28c(0, 0, 80, '#FFB0E8', 4240) + svgT(0, 140, 'Bornylacetat', 34, '#FFB0E8') + '</g>'; }
  if (mi !== undefined) s += '<g opacity="' + cl(mi / .5).toFixed(2) + '">' + svgT(0, 240, 'typischer Baumduft', 32, '#F4F6FB') + '</g>';
  return s; }
WORLD.c28Duft = function (sc, ev, t, lt) { const bg = fuse33(room28(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.pinen === undefined ? 0 : ease(cl(ev.pinen / .5)); if (k > 0) g = lupeH(560, 860, 250, mol28(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['pinen', 'Pinen: frisch, harzig'], ['bornyl', 'Bornylacetat: Tannennadel'], ['mix', 'Zusammen: der Duft', 'hot']])); };
WMASC.c28Duft = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCc28, XFc28, ease(k)), lerp(GCc28, GFc28, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFc28, GFc28], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Die stille Tanne ----------
WORLD.c28Tanne = function (sc, ev, t, lt) { const no = ev.nordmann, sw = ev.schwach, fi = ev.fichte; let s = room28(t);
  const k = no === undefined ? 0 : ease(cl(no / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 880, 700, 540, ACc28) + tree28(380, 1040, .55, '#1F6A44') + svgT(380, 700, 'Nordmanntanne', 28, '#F4F6FB');
    if (sw !== undefined) s += puff28(t, 380, 820, 2, '#7CF29A') + svgT(380, 1110, 'duftet schwach', 26, '#9FB0D0');
    if (fi !== undefined) s += '<g opacity="' + cl(fi / .4).toFixed(2) + '">' + tree28(700, 1040, .55, '#3A8A50') + svgT(700, 700, 'Blaufichte', 28, '#F4F6FB') + puff28(t, 700, 820, 7, '#7CF29A') + svgT(700, 1110, 'riecht kräftiger', 26, '#7CF29A') + '</g>';
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['nordmann', 'Beliebtester Baum: Nordmanntanne'], ['schwach', 'Hält lange, duftet schwach', 'hot'], ['fichte', 'Blaufichte riecht kräftiger']])); };
WMASC.c28Tanne = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.nordmann === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFc28, 220, ease(k)), GFc28 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.c28Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(room28(t) + puff28(t, 860, 760, 6) + '<defs><linearGradient id="od28" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od28)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c28Out = (ev, t, lt) => stay3([XCc28 - 40, GCc28 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c28Hook', 'c28Harz', 'c28Duft', 'c28Tanne', 'c28Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B8' }), sc, t, lt, ACc28); });
