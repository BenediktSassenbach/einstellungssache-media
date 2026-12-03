// C027 "Warum wird Schokolade weiss?" (Chemie, Skript 4 mit Look-Regeln, Kostuem C1 Laborkittel), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Wohnzimmer im Advent (Fenster mit Schnee, Adventskranz mit Kerzen, Adventskalender an der Wand, Heizkoerper, Sessel vorn).
// Einstieg: Schalti packt eine Tafel aus, sie hat einen grauweissen Schleier, er erschrickt. Teil 1: die eine Lupe als Schnitt durch die Tafel (Kakaobutter wandert nach oben).
// Teil 2: Wissenschaftsmodus (Tafel aus der Kaelte: Troepfchen loesen Zucker, Kristalle bleiben). Teil 3: kein Schimmel, Haken, Lagerung kuehl und trocken.
// Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/C027.
var ACc27 = '#FF6BD6', STc27 = '#0B1020', XCc27 = 330, GCc27 = 1150, XFc27 = 220, GFc27 = 1537;
var BGc27 = null;
function room27c(t, o) { o = o || {};
  if (!BGc27) { let b = '<rect width="1080" height="1920" fill="#3A2A44"/>'; for (let i = 0; i < 14; i++) b += '<rect x="' + (i * 80) + '" y="480" width="40" height="680" fill="#42304C"/>';
    // Ebene 1: Fenster mit Winternacht
    b += '<rect x="560" y="540" width="420" height="330" fill="#14204A"/><path d="M560 800 Q770 760 980 810 V870 H560 Z" fill="#DCE6FA"/>'; for (let i = 0; i < 3; i++) b += '<path d="M' + (620 + i * 130) + ' 800 l-30 -80 h60 Z" fill="#2E5A4A"/>';
    b += '<rect x="550" y="530" width="440" height="350" fill="none" stroke="#E8E2D8" stroke-width="18"/><path d="M770 530 V880" stroke="#E8E2D8" stroke-width="12"/>';
    // Adventskalender an der Wand links
    b += '<rect x="80" y="560" width="300" height="300" rx="10" fill="#B83A3A" stroke="#E8C060" stroke-width="8"/>'; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const n = r * 4 + c + 1; b += '<rect x="' + (100 + c * 70) + '" y="' + (580 + r * 70) + '" width="56" height="56" rx="6" fill="' + (n <= 3 ? '#5A2020' : '#D04A4A') + '" stroke="#E8C060" stroke-width="3"/>' + svgT(128 + c * 70, 618 + r * 70, String(n), 24, '#FFE8A0'); }
    // Ebene 2: Heizkoerper unter dem Fenster, Sideboard
    b += '<rect x="600" y="920" width="340" height="150" rx="10" fill="#E8E2D8" stroke="' + STc27 + '" stroke-width="5"/>'; for (let i = 0; i < 12; i++) b += '<rect x="' + (612 + i * 27) + '" y="932" width="18" height="126" rx="6" fill="#F8F4EC"/>';
    b += shadZ(260, 1150, 240, 20, .5) + '<rect x="40" y="980" width="440" height="40" rx="8" fill="#8A5A3A" stroke="' + STc27 + '" stroke-width="5"/><rect x="60" y="1020" width="400" height="130" fill="#6A4430" stroke="' + STc27 + '" stroke-width="5"/><rect x="240" y="1060" width="40" height="10" rx="4" fill="#E8C060"/>';
    // Adventskranz
    b += '<ellipse cx="260" cy="970" rx="140" ry="30" fill="#2E6A3A" stroke="' + STc27 + '" stroke-width="5"/>'; for (let i = 0; i < 12; i++) b += '<circle cx="' + (140 + i * 22) + '" cy="' + (962 + 8 * Math.sin(i)) + '" r="10" fill="#3E8A4A"/>';
    // Ebene 3: Boden und Sessel
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#6A4A3A"/>'; for (let i = 0; i < 12; i++) b += '<path d="M' + (i * 110 - 100) + ' 1920 L' + (540 + (i * 110 - 640) * .4).toFixed(0) + ' 1150" stroke="#5A3A2C" stroke-width="3"/>';
    b += shadZ(870, 1880, 220, 24, .5) + '<rect x="680" y="1560" width="400" height="360" rx="60" fill="#3A6A8A" stroke="' + STc27 + '" stroke-width="6"/><rect x="700" y="1700" width="360" height="90" rx="30" fill="#4A7A9A"/><rect x="640" y="1640" width="80" height="280" rx="30" fill="#2E5A7A" stroke="' + STc27 + '" stroke-width="6"/>';
    BGc27 = b; }
  let s = BGc27;
  [[170, 940], [230, 935], [290, 935], [350, 940]].forEach(([x, y], i) => { s += '<rect x="' + (x - 10) + '" y="' + (y - 50) + '" width="20" height="50" rx="4" fill="#F4E8D0" stroke="' + STc27 + '" stroke-width="3"/>'; if (i === 0) { const f = .85 + .15 * Math.sin(t * 9 + i); s += '<g style="mix-blend-mode:screen">' + glowZ(x, y - 66, 70, '#FFB86A', .6 * f) + '</g><path d="M' + x + ' ' + (y - 80) + ' q8 10 0 18 q-8 -8 0 -18" fill="#FFD27A"/>'; } });
  for (let i = 0; i < 22; i++) { const y = 550 + ((t * (30 + 20 * rnd(i + 4000)) + rnd(i + 4001) * 300) % 300), x = 570 + rnd(i + 4002) * 400; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="3" fill="#fff" opacity=".8"/>'; }
  for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; s += '<path d="M' + (650 + i * 80) + ' ' + (910 - 90 * q).toFixed(0) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="#FFD8B0" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + (.4 * (1 - q)).toFixed(2) + '"/>'; }
  s += '<g style="mix-blend-mode:screen">' + glowZ(770, 990, 260, '#FF9A5A', .2) + '</g>';
  return s; }
// Schokotafel, bloom 0..1 (grauweisser Schleier)
function bar27c(x, y, s, bloom, a) { let g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ') scale(' + s + ')">' + shadZ(0, 70, 150, 14, .4) + '<rect x="-140" y="-60" width="280" height="120" rx="10" fill="#5A3220" stroke="' + STc27 + '" stroke-width="5"/>';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) g += '<rect x="' + (-128 + c * 66) + '" y="' + (-50 + r * 52) + '" width="58" height="44" rx="6" fill="#6A3C26"/><path d="M' + (-124 + c * 66) + ' ' + (-46 + r * 52) + ' h50" stroke="#8A5A3A" stroke-width="4"/>';
  if (bloom > 0) { g += '<rect x="-140" y="-60" width="280" height="120" rx="10" fill="#E8E2D8" opacity="' + (.55 * cl(bloom)).toFixed(2) + '"/>'; for (let i = 0; i < 16; i++) g += '<circle cx="' + (-130 + 260 * rnd(i + 4100)).toFixed(0) + '" cy="' + (-50 + 100 * rnd(i + 4101)).toFixed(0) + '" r="' + (4 + 6 * rnd(i + 4102)).toFixed(1) + '" fill="#F4F0E8" opacity="' + (.7 * cl(bloom)).toFixed(2) + '"/>'; }
  return g + '</g>'; }

// ---------- Einstieg ----------
WORLD.c27Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = room27c(t);
  const k = cl((lt - .4) / .5); s += bar27c(lerp(XCc27 + 80, 720, ease(k)), lerp(GCc27 - 100, 820, ease(k)), 1 + .3 * ease(k), cl((lt - .9) / .3), -6 + 6 * k);
  if (lt > 1.2 && lt < 2.2) s += '<g transform="translate(880 680) rotate(6)"><rect x="-90" y="-44" width="180" height="80" rx="14" fill="#F4F0E8" stroke="' + STc27 + '" stroke-width="5"/>' + svgT(0, 12, 'IIH?', 44, STc27) + '</g>';
  if (lo !== undefined) { const kk = ease(cl(lo / .5)); s += '<g opacity="' + kk.toFixed(2) + '" transform="translate(900 680)"><circle r="52" fill="#0B1020" stroke="#F4F6FB" stroke-width="5"/>' + svgT(0, 18, '?', 56, '#FFE14D') + '</g>'; }
  return W(s + shade3()); };
WMASC.c27Hook = (ev, t, lt) => { if (lt < 1.2) return stay3([XCc27, GCc27], 1, { r: 0, mood: 'happy' }); const j = lt < 1.8 ? Math.sin(Math.PI * cl((lt - 1.2) / .5)) : 0; return stay3([XCc27 - 20 * j, GCc27 - 40 * j], 1, { r: -14 * j, mood: 'shock' }); };

// ---------- Teil 1: Fett wandert (die eine Lupe als Schnitt) ----------
function cut27c(t, ev) { const wa = ev.wandert, re = ev.reif; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1A1220"/>' + svgT(0, -250, 'Schnitt durch die Tafel', 30, '#F4F6FB') + '<rect x="-280" y="-150" width="560" height="320" fill="#5A3220"/>';
  for (let i = 0; i < 24; i++) { const bx = -260 + (i % 8) * 72, by0 = -110 + Math.floor(i / 8) * 100, c = wa === undefined ? 0 : cl((wa - .2 - (i % 5) * .15) / 1.4), by = lerp(by0, -170, ease(c)); s += '<ellipse cx="' + bx + '" cy="' + by.toFixed(0) + '" rx="16" ry="11" fill="#E8C878" opacity=".9"/>'; }
  if (re !== undefined) s += '<rect x="-280" y="-190" width="560" height="40" rx="10" fill="#E8E2D8" opacity="' + (.8 * cl(re / .6)).toFixed(2) + '"/>' + svgT(0, 240, 'Fettreif', 38, '#FFE14D');
  if (wa !== undefined) s += '<g style="mix-blend-mode:screen">' + glowZ(250, 220, 120, '#FF9A5A', .4) + '</g>' + svgT(230, 270, 'warm', 30, '#FFB070');
  return s; }
WORLD.c27Fett = function (sc, ev, t, lt) { let s = room27c(t) + bar27c(720, 830, 1.2, ev.reif !== undefined ? 1 : .6); const k = ev.fett === undefined ? 0 : ease(cl((ev.fett - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(540, 820, 220, cut27c(t, ev), k, 720, 830);
  return W(s + shade3(), slot(ev, [['fett', 'Oft ist es Fett'], ['wandert', 'Kakaobutter wandert nach oben', 'hot'], ['reif', 'Fettreif']])); };
WMASC.c27Fett = (ev, t, lt) => stay3([XCc27 - 60, GCc27], 1, { r: 3 * Math.sin(t * 2), mood: ev.wandert !== undefined && ev.reif === undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Zucker blueht (Wissenschaftsmodus) ----------
function sci27c(t, ev) { const be = ev.beschlag, lo = ev.loest, kr = ev.kristall; if (be === undefined) return ''; const k = ease(cl(be / .5)); let s = cardZ(540, 860, 860, 500, ACc27, k) + '<g opacity="' + k.toFixed(2) + '">';
  s += '<rect x="170" y="880" width="740" height="160" fill="#5A3220"/>' + svgT(540, 1000, 'Schokolade', 30, '#C89A70');
  for (let i = 0; i < 10; i++) s += '<rect x="' + (200 + i * 70) + '" y="' + (870 + 4 * (i % 2)) + '" width="22" height="22" fill="#F4F6FB" transform="rotate(45 ' + (211 + i * 70) + ' ' + (881 + 4 * (i % 2)) + ')" opacity="' + (lo === undefined ? .9 : 1 - .7 * cl(lo / 1.2)).toFixed(2) + '"/>';
  const dr = kr === undefined ? 1 : 1 - cl(kr / 1.4); for (let i = 0; i < 8; i++) { const fall = cl(be / 1.2 - i * .06); s += '<path d="M' + (230 + i * 90) + ' ' + lerp(680, 846, ease(fall)).toFixed(0) + ' q-18 26 0 36 q18 -10 0 -36 Z" fill="#9FD8FF" opacity="' + (.9 * dr).toFixed(2) + '" stroke="#fff" stroke-width="2"/>'; }
  if (kr !== undefined) { for (let i = 0; i < 14; i++) s += '<path d="M' + (190 + i * 52) + ' 870 l8 -16 l8 16 l-8 8 Z" fill="#fff" opacity="' + cl((kr - .3) / 1).toFixed(2) + '"/>'; s += svgT(540, 760, 'Zuckerreif', 40, '#FFE14D'); }
  else s += svgT(540, 700, 'aus der Kälte ins Warme', 30, '#BFE2FF');
  return s + '</g>'; }
WORLD.c27Zucker = function (sc, ev, t, lt) { const bg = fuse33(room27c(t) + bar27c(720, 830, 1.2, 1), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci27c(t, ev) + '</g>' + shade3(), slot(ev, [['beschlag', 'Kalte Tafel beschlägt'], ['loest', 'Wasser löst Zucker'], ['kristall', 'Zuckerkristalle bleiben', 'hot']])); };
WMASC.c27Zucker = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCc27, XFc27, ease(k)), lerp(GCc27, GFc27, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFc27, GFc27], 1, { r: 2 * Math.sin(t * 2), mood: ev.kristall !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Noch essbar? ----------
WORLD.c27Essbar = function (sc, ev, t, lt) { const ok = ev.ok, za = ev.zart, la = ev.lager; let s = room27c(t) + bar27c(720, 830, 1.2, 1);
  if (ok !== undefined && la === undefined) { const k = back(cl(ok / .5)); s += '<g transform="translate(800 700) scale(' + k.toFixed(2) + ')"><circle r="70" fill="#7CF29A" stroke="' + STc27 + '" stroke-width="6"/><path d="M-30 0 l20 22 l40 -44" stroke="' + STc27 + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' + '<rect x="670" y="772" width="260" height="52" rx="26" fill="#1A1430" opacity=".92"/>' + svgT(800, 810, 'kein Schimmel', 32, '#7CF29A'); }
  if (za !== undefined && la === undefined) s += '<g opacity="' + cl(za / .5).toFixed(2) + '">' + '<rect x="400" y="912" width="320" height="52" rx="26" fill="#1A1430" opacity=".92"/>' + svgT(560, 950, 'nur nicht so hübsch', 32, '#F4F6FB') + '</g>';
  if (la !== undefined) { const k = ease(cl(la / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 700, 640, 170, ACc27) + '<g transform="translate(330 700)"><rect x="-14" y="-60" width="28" height="100" rx="14" fill="#F4F6FB"/><rect x="-6" y="-10" width="12" height="44" fill="#5CA8FF"/><circle cy="44" r="22" fill="#5CA8FF"/></g>' + svgT(380, 690, 'kühl', 34, '#BFE2FF', 'start') + '<path d="M560 650 q-30 40 0 70 q30 -30 0 -70 Z" fill="none" stroke="#F4F6FB" stroke-width="6"/><path d="M530 650 L600 740" stroke="#FF6B6B" stroke-width="8"/>' + svgT(620, 690, 'trocken', 34, '#F4F6FB', 'start') + svgT(560, 760, 'ohne große Wechsel', 28, '#F4F6FB') + '</g>'; }
  return W(s + shade3(), slot(ev, [['ok', 'Kein Schimmel, unbedenklich', 'hot'], ['zart', 'Nur das Aussehen leidet'], ['lager', 'Kühl und trocken lagern']])); };
WMASC.c27Essbar = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.ok === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFc27, XCc27, ease(k)), lerp(GFc27, GCc27, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCc27, GCc27], 1, { r: 3 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Schluss ----------
WORLD.c27Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(room27c(t) + bar27c(720, 830, 1.2, .4) + '<defs><linearGradient id="odc27" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odc27)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c27Out = (ev, t, lt) => stay3([XCc27, GCc27 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c27Hook', 'c27Fett', 'c27Zucker', 'c27Essbar', 'c27Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFD8B0' }), sc, t, lt, ACc27); });
