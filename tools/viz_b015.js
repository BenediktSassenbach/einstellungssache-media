// B015 "Warum hat dein Weihnachtsbraten denselben Knochen wie ein T. rex?" (Bio, Dino-Skript mit Look-Regeln, Kostuem B1 Dino-Forscher), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Weihnachtstisch (Braten auf der Platte, Kerzen, Tannenzweige, Fenster mit Schnee). Teil 2 und 3: Urzeit-Ebene mit Farnen, T. rex und kleinem Raubsaurier (rexd, kind 'rap').
// Einstieg: Schalti und der Braten ziehen am Wunschknochen, knack, ein T.-rex-Schatten faellt aufs Fenster. Teil 1: die eine Lupe (Schluesselbeine wachsen zum V zusammen, federt beim Fluegelschlag).
// Teil 2: Raubsaurier laufen durch die Szene, Gabelbein leuchtet in der Brust auf. Teil 3: Merkmal-Liste am Vogel (Gabelbein, Federn, hohle Knochen) und am Raubsaurier, Haken.
// Keine Aussage zu Federn beim T. rex. Nutzt rexd, turkeyD, lowD, ferntD, frondD (viz_dino.js), lupeH, slot, stay3, look3.
var STb15 = '#0B1020', XCb15 = 760, GCb15 = 1150, XFb15 = 220, GFb15 = 1537, RYb15 = 1110;
const mvb15 = (a, b, k) => lerp(a, b, ease(cl(k)));
// Gabelbein: V aus zwei Schluesselbeinen. j 0 = getrennt, 1 = verwachsen
function furc15(x, y, s, j, col) { col = col || '#F4E8D0'; const g = 30 * (1 - cl(j)); return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M' + (-70 - g) + ' -90 Q' + (-40 - g) + ' -20 ' + (-g * .6).toFixed(1) + ' 40" stroke="' + STb15 + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M' + (70 + g) + ' -90 Q' + (40 + g) + ' -20 ' + (g * .6).toFixed(1) + ' 40" stroke="' + STb15 + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M' + (-70 - g) + ' -90 Q' + (-40 - g) + ' -20 ' + (-g * .6).toFixed(1) + ' 40" stroke="' + col + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M' + (70 + g) + ' -90 Q' + (40 + g) + ' -20 ' + (g * .6).toFixed(1) + ' 40" stroke="' + col + '" stroke-width="12" fill="none" stroke-linecap="round"/>' + (j > .9 ? '<circle cx="0" cy="40" r="12" fill="' + col + '" stroke="' + STb15 + '" stroke-width="4"/>' : '') + '</g>'; }
var BGb15 = null;
function xmas15b(t) {
  if (!BGb15) { let b = '<rect width="1080" height="1920" fill="#3A2030"/>'; for (let i = 0; i < 14; i++) b += '<rect x="' + (i * 80) + '" y="480" width="40" height="680" fill="#42263A"/>';
    b += '<rect x="560" y="560" width="400" height="320" fill="#14204A"/><path d="M560 820 Q760 790 960 830 V880 H560 Z" fill="#DCE6FA"/><rect x="550" y="550" width="420" height="340" fill="none" stroke="#E8E2D8" stroke-width="18"/><path d="M760 550 V890" stroke="#E8E2D8" stroke-width="12"/>';
    b += '<path d="M60 600 q120 60 240 0 q120 60 240 0" fill="none" stroke="#2E6A3A" stroke-width="22"/>'; for (let i = 0; i < 7; i++) b += '<circle cx="' + (80 + i * 70) + '" cy="' + (616 + 10 * Math.sin(i * 2)) + '" r="14" fill="' + ['#E8384F', '#FFD23F', '#5CA8FF'][i % 3] + '"/>';
    // Tisch mit Decke
    b += shadZ(540, 1150, 520, 30, .5) + '<rect x="20" y="950" width="1040" height="60" rx="10" fill="#F4F0E8" stroke="' + STb15 + '" stroke-width="6"/><path d="M20 1010 H1060 V1150 H20 Z" fill="#E8384F"/><path d="M20 1010 H1060" stroke="#F4F0E8" stroke-width="10"/>';
    b += shadZ(360, 960, 200, 18, .5) + '<ellipse cx="360" cy="950" rx="200" ry="40" fill="#E8E2D8" stroke="' + STb15 + '" stroke-width="6"/><path d="M220 940 Q240 820 360 820 Q480 820 500 940 Z" fill="#C8783A" stroke="' + STb15 + '" stroke-width="6"/><path d="M260 900 Q300 850 360 850" stroke="#E8A060" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M490 920 l60 -40 l14 10 l-50 44" fill="#C8783A" stroke="' + STb15 + '" stroke-width="5"/><circle cx="566" cy="876" r="12" fill="#F4F0E8" stroke="' + STb15 + '" stroke-width="4"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#5A3A30"/>'; for (let i = 0; i < 12; i++) b += '<path d="M' + (i * 110 - 100) + ' 1920 L' + (540 + (i * 110 - 640) * .4).toFixed(0) + ' 1150" stroke="#4A2E26" stroke-width="3"/>';
    b += shadZ(200, 1880, 200, 20, .5) + '<rect x="40" y="1640" width="320" height="40" rx="10" fill="#8A5A3A" stroke="' + STb15 + '" stroke-width="6"/><rect x="60" y="1680" width="24" height="240" fill="#6A4430"/><rect x="316" y="1680" width="24" height="240" fill="#6A4430"/><rect x="40" y="1400" width="40" height="260" rx="10" fill="#8A5A3A" stroke="' + STb15 + '" stroke-width="6"/>';
    BGb15 = b; }
  let s = BGb15; [[700, 940], [860, 940]].forEach(([x, y], i) => { s += '<rect x="' + (x - 12) + '" y="' + (y - 80) + '" width="24" height="80" rx="4" fill="#F4E8D0" stroke="' + STb15 + '" stroke-width="3"/>'; const f = .85 + .15 * Math.sin(t * 9 + i * 2); s += '<g style="mix-blend-mode:screen">' + glowZ(x, y - 100, 90, '#FFB86A', .6 * f) + '</g><path d="M' + x + ' ' + (y - 112) + ' q10 14 0 26 q-10 -12 0 -26" fill="#FFD27A"/>'; });
  for (let i = 0; i < 18; i++) { const y = 570 + ((t * (30 + 20 * rnd(i + 4800)) + rnd(i + 4801) * 260) % 260); s += '<circle cx="' + (570 + rnd(i + 4802) * 380).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="3" fill="#fff" opacity=".8"/>'; }
  return s; }
var BUb15 = null;
function urzeit15b(t) {
  if (!BUb15) { let b = '<defs><linearGradient id="su15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CB8FF"/><stop offset="1" stop-color="#FFE2B0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#su15)"/><circle cx="860" cy="620" r="60" fill="#FFF4C8"/>';
    b += '<path d="M0 960 L140 860 L300 940 L460 840 L620 930 L800 850 L1080 940 V1120 H0 Z" fill="#7A9AC0" stroke="' + STb15 + '" stroke-width="4"/>' + hazeZ(930, 180, '#FFF2D0', .5);
    b += '<path d="M0 1010 Q540 980 1080 1010 V1920 H0 Z" fill="#7CB342" stroke="' + STb15 + '" stroke-width="5"/>';
    BUb15 = b; }
  return BUb15 + ferntD(90, 1060, 220, t, 0) + ferntD(1000, 1070, 260, t, 1) + lowD(t, 1, 1300); }

// ---------- Einstieg ----------
WORLD.b15Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = xmas15b(t);
  const pull = cl(lt / 1.2), br = lt > 1.2; if (!br) s += furc15(lerp(600, 640, pull), 860, 1.1, 1); else { const k = cl((lt - 1.2) / .5); s += '<g transform="rotate(' + (-30 * k) + ' 560 860)">' + furc15(560 - 40 * k, 860, 1.1, 0, '#F4E8D0') + '</g>'; }
  if (lt > 1.2 && lt < 1.8) s += '<g transform="translate(860 760) rotate(6)"><rect x="-90" y="-44" width="180" height="80" rx="14" fill="#FFE14D" stroke="' + STb15 + '" stroke-width="5"/>' + svgT(0, 12, 'KNACK', 44, STb15) + '</g>';
  if (fr !== undefined) { const k = ease(cl(fr / .8)); s += '<g opacity="' + (.55 * k).toFixed(2) + '">' + rexd(lerp(1200, 820, k), 900, .5, t, { id: 'sh', pal: { a: '#0A0610', b: '#0A0610', be: '#0A0610', st: '#0A0610', sp: '#0A0610' }, shadow: 0 }) + '</g>'; }
  if (lo !== undefined) s += birdd(lerp(-80, 420, ease(cl(lo / 1.6))), 700 + 20 * Math.sin(t * 2), .4, t, { col: '#5C8BFF', id: 'h15' });
  return W(s + shade3()); };
WMASC.b15Hook = (ev, t, lt) => { if (lt < 1.2) return stay3([XCb15 - 10 * cl(lt / 1.2), GCb15], 1, { r: -8 * cl(lt / 1.2), mood: 'cool' }); const j = lt < 1.8 ? Math.sin(Math.PI * cl((lt - 1.2) / .6)) : 0; return stay3([XCb15 + 30 * j, GCb15 - 30 * j], 1, { r: 14 * j, mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 1: Das Gabelbein (die eine Lupe) ----------
function lupe15b(t, ev) { const v = ev.v, fe = ev.feder; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1E1428"/>' + glowZ(0, 0, 240, '#FFE2A0', .2);
  const j = v === undefined ? 1 : cl((v - .4) / 1.4); s += furc15(0, 20, 1.8, v === undefined ? 1 : j);
  if (v !== undefined && j < .5) s += svgT(-200, -200, 'Schlüsselbein', 26, '#FFE2A0') + svgT(200, -200, 'Schlüsselbein', 26, '#FFE2A0');
  if (fe !== undefined) { const f = 10 * Math.sin(t * 10); s = '<rect x="-320" y="-320" width="640" height="640" fill="#1E1428"/>' + '<g transform="translate(0 20) scale(' + (1 + .04 * Math.sin(t * 10)).toFixed(3) + ' 1)">' + furc15(0, 0, 1.8, 1) + '</g><path d="M-260 -120 q-60 ' + (-40 + f).toFixed(0) + ' -40 ' + (-120 + f).toFixed(0) + ' M260 -120 q60 ' + (-40 + f).toFixed(0) + ' 40 ' + (-120 + f).toFixed(0) + '" stroke="#5CA8FF" stroke-width="14" fill="none" stroke-linecap="round"/>' + svgT(0, 260, 'federt beim Flügelschlag', 28, '#5CA8FF'); }
  return s; }
WORLD.b15Gabel = function (sc, ev, t, lt) { let s = xmas15b(t) + furc15(560, 900, .8, 1); const k = ev.gabel === undefined ? 0 : ease(cl((ev.gabel - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(480, 820, 220, lupe15b(t, ev), k, 560, 900);
  return W(s + shade3(), slot(ev, [['gabel', 'Wunschknochen = Gabelbein'], ['v', 'Zwei Schlüsselbeine, verwachsen', 'hot'], ['feder', 'Federt beim Flügelschlag']])); };
WMASC.b15Gabel = (ev, t, lt) => stay3([XCb15, GCb15], 1, { r: 3 * Math.sin(t * 2), mood: ev.v !== undefined && ev.feder === undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Auch beim T. rex ----------
WORLD.b15Rex = function (sc, ev, t, lt) { const fu = ev.fund, vo = ev.vorher; let s = urzeit15b(t);
  const rx = fu === undefined ? 1400 : lerp(1400, 680, ease(cl(fu / 2))), px = fu === undefined ? 1500 : lerp(1500, 940, ease(cl((fu - .6) / 2)));
  s += rexd(rx, RYb15, .62, t, { id: 'r15', run: fu !== undefined && fu < 2 ? 1 : 0, head: 6 }) + rexd(px, RYb15 + 10, .26, t, { id: 'p15', kind: 'rap', run: fu !== undefined && fu < 2.6 ? 1 : 0 });
  if (fu !== undefined && fu > 2) { const g = ease(cl((fu - 2) / .5)); s += '<g opacity="' + g.toFixed(2) + '"><g style="mix-blend-mode:screen">' + glowZ(rx - 40, RYb15 - 190, 70, '#FFE14D', .7) + glowZ(px - 14, RYb15 - 66, 36, '#FFE14D', .7) + '</g>' + furc15(rx - 40, RYb15 - 190, .32, 1, '#FFE14D') + furc15(px - 14, RYb15 - 66, .13, 1, '#FFE14D') + '</g>'; }
  if (vo !== undefined) { const k = ease(cl(vo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(300 760)">' + cardZ(0, 0, 420, 150, '#A8E63C') + '<path d="M-170 0 H170" stroke="#F4F6FB" stroke-width="6"/><circle cx="-130" r="12" fill="#FFE14D"/><circle cx="60" r="12" fill="#5CA8FF"/>' + svgT(-130, -24, 'Gabelbein', 22, '#FFE14D') + svgT(60, -24, 'erste Vögel', 22, '#5CA8FF') + svgT(0, 56, 'Zeit →', 22, '#F4F6FB') + '</g>'; }
  return W(s + shade3(), slot(ev, [['fund', 'Auch bei T. rex und Velociraptor'], ['vorher', 'Lange vor den ersten Vögeln', 'hot']])); };
WMASC.b15Rex = (ev, t, lt) => { const fu = ev.fund; if (fu === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XCb15, XFb15, ease(k)), lerp(GCb15, GFb15, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  const j = fu > .4 && fu < 1.4 ? Math.sin(Math.PI * cl((fu - .4) / 1)) : 0; return stay3([XFb15 - 60 * j, GFb15 - 20 * j], 1, { r: -10 * j, mood: j > .1 ? 'shock' : 'happy' }); };

// ---------- Teil 3: Die Verwandtschaft ----------
WORLD.b15Verw = function (sc, ev, t, lt) { const li = ev.liste, di = ev.dino; let s = urzeit15b(t);
  s += rexd(780, RYb15 + 10, .3, t, { id: 'p15b', kind: 'rap' }) + turkeyD(360, RYb15, .55, t, { id: 'tk15', fan: .6 });
  if (li !== undefined) { const k = ease(cl(li / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 780, 640, 250, '#A8E63C'); ['Gabelbein', 'Federn', 'hohle Knochen'].forEach((n, i) => { const on = cl((li - .4 - i * .6) / .3); s += svgT(300, 726 + i * 60, n, 32, '#F4F6FB', 'start') + [680, 800].map(x => '<circle cx="' + x + '" cy="' + (716 + i * 60) + '" r="20" fill="' + (on > .5 ? '#7CF29A' : '#3A4060') + '"/>' + (on > .5 ? '<path d="M' + (x - 9) + ' ' + (716 + i * 60) + ' l6 7 l12 -13" stroke="#0B1020" stroke-width="5" fill="none"/>' : '')).join(''); }); s += svgT(680, 680, 'Vogel', 22, '#BFE2FF') + svgT(800, 680, 'Raubsaurier', 22, '#BFE2FF') + '</g>'; }
  if (di !== undefined) { const k = back(cl(di / .5)); s += '<g transform="translate(360 ' + (RYb15 - 220) + ') scale(' + k.toFixed(2) + ')"><rect x="-140" y="-40" width="280" height="70" rx="16" fill="#A8E63C" stroke="' + STb15 + '" stroke-width="5"/>' + svgT(0, 8, 'lebender Dino', 30, STb15) + '</g>'; }
  return W(s + shade3(), slot(ev, [['liste', 'Viele gemeinsame Merkmale'], ['dino', 'Vögel sind lebende Dinosaurier', 'hot']])); };
WMASC.b15Verw = (ev, t, lt) => stay3([XFb15, GFb15], 1, { r: 3 * Math.sin(t * 2), mood: ev.dino !== undefined ? 'happy' : 'cool' });

// ---------- Schluss ----------
WORLD.b15Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(xmas15b(t) + furc15(560, 900, .8, 1) + '<defs><linearGradient id="odb15" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odb15)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b15Out = (ev, t, lt) => stay3([XCb15, GCb15 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b15Hook', 'b15Gabel', 'b15Rex', 'b15Verw', 'b15Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B0' }), sc, t, lt, '#A8E63C'); });
