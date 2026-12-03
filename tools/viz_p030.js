// P030 "Warum ist Schnee weiss?" (Physik, Skript 4 mit Look-Regeln, Kostuem P1 Professor), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: verschneiter Park in der Daemmerung (Laternen, Bank, Tannen, Schneehuegel, Hecke im Vordergrund).
// Einstieg: Eiswuerfel (durchsichtig) neben einem Schneeball (weiss), Schalti schaut hin und her, Schneeball trifft ihn.
// Teil 1: die eine Lupe auf den Schnee (Kristalle mit Luft dazwischen). Teil 2: Wissenschaftsmodus (Lichtstrahl im Zickzack, Farben kommen gemischt zurueck).
// Teil 3: Schalti graebt ein Loch, das Loch schimmert innen blau, Farbbalken: Rot nimmt mit der Tiefe ab. Nutzt lupeH, slot, stay3, look3, fuse33, lab33.
var ACp30 = '#5CE1FF', STp30 = '#0B1020', XCp30 = 640, GCp30 = 1150, XFp30 = 220, GFp30 = 1537;
const mvp30 = (a, b, k) => lerp(a, b, ease(cl(k)));
var BGp30 = null;
function park30(t, o) { o = o || {};
  if (!BGp30) { let b = '<defs><linearGradient id="sk30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2A5A"/><stop offset=".5" stop-color="#5A6AA8"/><stop offset=".62" stop-color="#C8A8C8"/></linearGradient><linearGradient id="sn30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F8FF"/><stop offset="1" stop-color="#C8D4F0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk30)"/>';
    // Ebene 1: ferne Stadt und Huegel im Dunst
    for (let i = 0; i < 16; i++) { const h = 40 + 80 * rnd(i + 3400); b += '<rect x="' + (i * 70) + '" y="' + (940 - h).toFixed(0) + '" width="62" height="' + (h + 20).toFixed(0) + '" fill="#4A4A88" opacity=".6"/>'; }
    b += '<path d="M0 960 Q270 880 540 950 T1080 930 V1100 H0 Z" fill="#DCE4F8"/>' + hazeZ(940, 200, '#E8D8F0', .6);
    // Ebene 2: Tannen mit Schnee, Bank, Laterne
    [[110, 1080, 1.1], [300, 1040, .8], [930, 1070, 1.2], [1040, 1050, .8]].forEach(([x, y, z]) => { b += '<rect x="' + (x - 8 * z) + '" y="' + (y - 40 * z) + '" width="' + (16 * z) + '" height="' + (40 * z) + '" fill="#4A3426"/>'; for (let j = 0; j < 3; j++) { const yy = y - 230 * z + j * 60 * z, w = (52 + j * 16) * z; b += '<path d="M' + x + ' ' + yy + ' l' + (-w) + ' ' + 90 * z + ' h' + 2 * w + ' Z" fill="#2E5A4A" stroke="' + STp30 + '" stroke-width="4"/><path d="M' + x + ' ' + yy + ' l' + (-w * .6) + ' ' + 54 * z + ' q' + (w * .6) + ' -14 ' + (w * 1.2) + ' 0 Z" fill="#F4F8FF"/>'; } });
    b += shadZ(780, 1110, 130, 14, .4) + '<rect x="660" y="1040" width="240" height="18" rx="6" fill="#7A5236" stroke="' + STp30 + '" stroke-width="4"/><rect x="660" y="1000" width="240" height="16" rx="6" fill="#7A5236" stroke="' + STp30 + '" stroke-width="4"/><rect x="680" y="1056" width="12" height="54" fill="#3A2A22"/><rect x="868" y="1056" width="12" height="54" fill="#3A2A22"/><rect x="660" y="992" width="240" height="12" rx="6" fill="#F4F8FF"/>';
    b += '<rect x="476" y="640" width="12" height="470" fill="#2A2E44"/><path d="M450 640 h64 l-10 -50 h-44 Z" fill="#2A2E44"/><rect x="458" y="598" width="48" height="36" rx="6" fill="#FFE2A0"/>';
    // Ebene 3: Schneedecke mit Spuren und Glitzer, Hecke vorn
    b += '<path d="M0 1100 Q540 1060 1080 1100 V1920 H0 Z" fill="url(#sn30)"/>';
    for (let i = 0; i < 12; i++) b += '<ellipse cx="' + (300 + i * 42 + 18 * (i % 2)).toFixed(0) + '" cy="' + (1700 - i * 46) + '" rx="' + (14 - i * .6).toFixed(1) + '" ry="' + (8 - i * .3).toFixed(1) + '" fill="#B8C4E0"/>';
    b += '<path d="M-20 1920 V1780 Q100 1720 200 1760 Q300 1700 420 1770 Q470 1800 500 1920 Z" fill="#2E5A4A"/><path d="M-20 1790 Q100 1730 200 1770 Q300 1710 420 1780" fill="none" stroke="#F4F8FF" stroke-width="18" stroke-linecap="round"/><path d="M1100 1920 V1760 Q980 1720 880 1770 Q780 1730 700 1800 Q660 1860 650 1920 Z" fill="#2E5A4A"/><path d="M1100 1770 Q980 1730 880 1780 Q780 1740 700 1810" fill="none" stroke="#F4F8FF" stroke-width="18" stroke-linecap="round"/>';
    BGp30 = b; }
  let s = BGp30;
  s += '<g style="mix-blend-mode:screen">' + glowZ(482, 616, 220, '#FFD890', .5) + glowZ(482, 1110, 180, '#FFD890', .25) + '</g>';
  for (let i = 0; i < 30; i++) { const y = ((t * (30 + 30 * rnd(i + 3500)) + rnd(i + 3501) * 1300) % 1300) + 420, x = rnd(i + 3502) * 1080 + 26 * Math.sin(t * .8 + i); s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (2 + 4 * rnd(i + 3503)).toFixed(1) + '" fill="#fff" opacity=".85"/>'; }
  for (let i = 0; i < 24; i++) { const op = Math.abs(Math.sin(t * 1.5 + i * 1.9)); s += '<path d="M' + (rnd(i + 3600) * 1080).toFixed(0) + ' ' + (1160 + rnd(i + 3601) * 560).toFixed(0) + ' m-6 0 h12 m-6 -6 v12" stroke="#fff" stroke-width="3" opacity="' + op.toFixed(2) + '"/>'; }
  return s; }
function cube30(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ')" opacity="' + k.toFixed(2) + '"><path d="M-60 -40 L0 -70 L60 -40 L60 40 L0 70 L-60 40 Z" fill="#BFE2FF" opacity=".35" stroke="#DCEBFF" stroke-width="5"/><path d="M-60 -40 L0 -10 L60 -40 M0 -10 V70" stroke="#DCEBFF" stroke-width="4" fill="none"/><path d="M-40 -30 l20 -10" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>'; }
function ball30(x, y, r) { return '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + r + '" fill="#F4F8FF" stroke="#B8C4E0" stroke-width="4"/><circle cx="' + (x - r * .3).toFixed(0) + '" cy="' + (y - r * .3).toFixed(0) + '" r="' + (r * .3).toFixed(0) + '" fill="#fff"/>'; }

// ---------- Einstieg ----------
WORLD.p30Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = park30(t);
  s += cube30(300, 860, ease(cl(lt / .4))) + (lt < 2.2 ? ball30(820, 870, 60) : '') + svgT(300, 980, 'Eis', 34, '#F4F6FB') + (lt < 2.2 ? svgT(820, 980, 'Schnee', 34, '#F4F6FB') : '');
  if (lt >= 2.2 && lt < 2.7) { const k = cl((lt - 2.2) / .5); s += ball30(lerp(820, XCp30 + 40, k), lerp(870, GCp30 - 130, k) - 120 * Math.sin(Math.PI * k), 40); }
  if (lt >= 2.7 && lt < 3.2) { const k = cl((lt - 2.7) / .5); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += '<circle cx="' + (XCp30 + 40 + Math.cos(a) * 90 * k).toFixed(0) + '" cy="' + (GCp30 - 130 + Math.sin(a) * 90 * k).toFixed(0) + '" r="10" fill="#fff" opacity="' + (1 - k).toFixed(2) + '"/>'; } }
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '"><ellipse cx="820" cy="900" rx="90" ry="40" fill="#5C8BFF" opacity=".5"/><ellipse cx="820" cy="900" rx="60" ry="24" fill="#3A6AE8" opacity=".7"/>' + svgT(820, 980, 'blau?', 34, '#BFE2FF') + '</g>'; }
  return W(s + shade3()); };
WMASC.p30Hook = (ev, t, lt) => { const lo = ev.loop; if (lt > 2.7 && lt < 3.4) { const j = Math.sin(Math.PI * cl((lt - 2.7) / .6)); return stay3([XCp30 - 30 * j, GCp30 - 20 * j], 1, { r: -14 * j, mood: 'shock' }); }
  if (lt < 2.2) return stay3([XCp30, GCp30], 1, { r: 8 * Math.sin(t * 3), mood: 'shock' });
  return stay3([XCp30, GCp30], 1, { r: 3 * Math.sin(t * 2), mood: lo !== undefined ? 'happy' : 'cool' }); };

// ---------- Teil 1: Lauter Kristalle (die eine Lupe) ----------
function flake30(x, y, r, a) { let s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">'; for (let i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ')"><path d="M0 0 V' + (-r) + ' M0 ' + (-r * .5) + ' l' + (r * .25) + ' ' + (-r * .2) + ' M0 ' + (-r * .5) + ' l' + (-r * .25) + ' ' + (-r * .2) + '" stroke="#DCEBFF" stroke-width="' + (r * .12).toFixed(1) + '" stroke-linecap="round" fill="none"/></g>'; return s + '</g>'; }
function snowLupe30(t, ev) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1A2448"/>';
  for (let i = 0; i < 14; i++) s += flake30(-240 + (i % 4) * 160 + 30 * rnd(i + 3700), -220 + Math.floor(i / 4) * 150 + 30 * rnd(i + 3701), 50 + 20 * rnd(i + 3702), 20 * rnd(i + 3703) + 6 * Math.sin(t + i));
  if (ev.luft !== undefined) s += '<g opacity="' + cl(ev.luft / .5).toFixed(2) + '">' + [[-160, -150], [80, -60], [-60, 90], [170, 170]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="36" fill="none" stroke="#7CF29A" stroke-width="5" stroke-dasharray="8 8"/>' + svgT(x, y + 10, 'Luft', 24, '#7CF29A')).join('') + '</g>';
  if (ev.klar !== undefined) s += '<g opacity="' + cl(ev.klar / .5).toFixed(2) + '"><rect x="-130" y="200" width="260" height="70" rx="14" fill="#0B1020" opacity=".7"/>' + svgT(0, 248, 'durchsichtig', 34, '#BFE2FF') + '</g>';
  return s; }
WORLD.p30Krist = function (sc, ev, t, lt) { let s = park30(t); const k = ev.krist === undefined ? 0 : ease(cl((ev.krist - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(480, 840, 220, snowLupe30(t, ev), k, XCp30 - 40, 1120);
  return W(s + shade3(), slot(ev, [['krist', 'Winzige Eiskristalle'], ['luft', 'Viel Luft dazwischen'], ['klar', 'Jeder Kristall: durchsichtig', 'hot']])); };
WMASC.p30Krist = (ev, t, lt) => stay3([XCp30 + 60, GCp30], 1, { r: 3 * Math.sin(t * 2), mood: ev.klar !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Licht im Zickzack (Wissenschaftsmodus) ----------
var COLp30 = ['#FF5A5A', '#FFB03C', '#FFE14D', '#7CF29A', '#5CA8FF', '#9A6BFF'];
function sci30(t, ev) { const kn = ev.knick, zi = ev.zick, we = ev.weiss; if (kn === undefined) return ''; const k = ease(cl(kn / .5)); let s = cardZ(540, 860, 820, 520, ACp30, k) + '<g opacity="' + k.toFixed(2) + '">';
  const P = [[260, 620], [400, 760], [330, 900], [520, 860], [640, 1000], [560, 760], [720, 700], [860, 620]];
  for (let i = 0; i < 7; i++) s += '<path d="M' + (300 + i * 80) + ' ' + (740 + (i % 3) * 90) + ' l40 -30 l40 30 l-40 30 Z" fill="#BFE2FF" opacity=".25" stroke="#DCEBFF" stroke-width="3"/>';
  const n = zi === undefined ? 2 : 2 + Math.floor(6 * cl(zi / 2)); let d = 'M' + P[0][0] + ' ' + P[0][1]; for (let i = 1; i < n; i++) d += ' L' + P[i][0] + ' ' + P[i][1]; s += '<path d="' + d + '" fill="none" stroke="#FFF6C8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
  if (zi !== undefined) for (let i = 0; i < 6; i++) { const a = (-150 + i * 22) * Math.PI / 180, L = 120 * cl((zi - 1.5) / 1); s += '<path d="M540 640 l' + (Math.cos(a) * L).toFixed(0) + ' ' + (Math.sin(a) * L).toFixed(0) + '" stroke="#FFF6C8" stroke-width="5" opacity=".6"/>'; }
  if (we !== undefined) { const c = ease(cl(we / 1)); COLp30.forEach((col, i) => { s += '<rect x="' + (300 + i * 80) + '" y="1040" width="60" height="' + (60 * (1 - c * .1)).toFixed(0) + '" rx="10" fill="' + col + '"/>'; }); s += svgT(540, 1150, '= Weiß', 40, '#F4F6FB') + '<rect x="770" y="1040" width="80" height="60" rx="10" fill="#fff" opacity="' + c.toFixed(2) + '"/>'; }
  return s + '</g>'; }
WORLD.p30Zick = function (sc, ev, t, lt) { const bg = fuse33(park30(t), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci30(t, ev) + '</g>' + shade3(), slot(ev, [['knick', 'Licht wird umgelenkt'], ['zick', 'Fast alles kommt zurück', 'hot'], ['weiss', 'Alle Farben zusammen: Weiß']])); };
WMASC.p30Zick = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCp30, XFp30, ease(k)), lerp(GCp30, GFp30, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFp30, GFp30], 1, { r: 2 * Math.sin(t * 2), mood: ev.weiss !== undefined ? 'happy' : 'cool' }); };

// ---------- Teil 3: Blau in der Tiefe ----------
function hole30(x, y, k, t) { if (!(k > 0)) return ''; const rx = 150 * k, ry = 56 * k; return '<g>' + shadZ(x, y + 6, rx + 40, ry + 18, .25) + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx + 26).toFixed(0) + '" ry="' + (ry + 14).toFixed(0) + '" fill="#F4F8FF" stroke="#C8D4F0" stroke-width="4"/><defs><radialGradient id="hb30" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#1E50D8"/><stop offset=".55" stop-color="#5C9BFF"/><stop offset="1" stop-color="#DCEBFF"/></radialGradient></defs><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx.toFixed(0) + '" ry="' + ry.toFixed(0) + '" fill="url(#hb30)"/><path d="M' + (x - rx).toFixed(0) + ' ' + y + ' A' + rx.toFixed(0) + ' ' + ry.toFixed(0) + ' 0 0 1 ' + (x + rx).toFixed(0) + ' ' + y + '" fill="none" stroke="#fff" stroke-width="8"/><g style="mix-blend-mode:screen">' + glowZ(x, y, 140 * k, '#5CA8FF', .35) + '</g></g>'; }
WORLD.p30Blau = function (sc, ev, t, lt) { const ro = ev.rot, ti = ev.tief, lo = ev.loch; let s = park30(t);
  const hk = ro === undefined ? 0 : ease(cl(ro / 1.2)); s += hole30(830, 1080, hk, t);
  if (ro !== undefined) { const k = ease(cl(ro / .5)); s += '<g transform="translate(0 -40)" opacity="' + k.toFixed(2) + '">' + cardZ(330, 820, 420, 300, ACp30) + svgT(330, 720, 'Tiefe', 30, '#BFE2FF');
    const d = ti === undefined ? 0 : cl(ti / 1.5); COLp30.forEach((col, i) => { const f = i === 0 ? 1 - .75 * d : i === 1 ? 1 - .4 * d : i === 2 ? 1 - .15 * d : 1; s += '<rect x="' + (180 + i * 50) + '" y="' + (920 - 160 * f).toFixed(0) + '" width="36" height="' + (160 * f).toFixed(0) + '" rx="6" fill="' + col + '"/>'; }); s += '</g>'; }
  return W(s + shade3(), slot(ev, [['rot', 'Eis schluckt Rot etwas stärker'], ['tief', 'Je tiefer, desto weniger Rot', 'hot'], ['loch', 'Tiefes Loch: bläulich']])); };
WMASC.p30Blau = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.rot === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp30, XCp30, ease(k)), lerp(GFp30, GCp30, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCp30, GCp30 - 6 * Math.abs(Math.sin(t * 10)) * (ev.rot !== undefined && ev.tief === undefined ? 1 : 0)], 1, { r: 3 * Math.sin(t * 2), mood: ev.loch !== undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.p30Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(park30(t) + hole30(830, 1080, 1, t) + '<defs><linearGradient id="od30" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od30)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p30Out = (ev, t, lt) => stay3([XCp30, GCp30 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p30Hook', 'p30Krist', 'p30Zick', 'p30Blau', 'p30Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFFFFF' }), sc, t, lt, ACp30); });
