// P032 "Warum bleibt es abends schon laenger hell, obwohl die Tage noch kuerzer werden?" (Physik, Skript 4, Kostuem Astronaut), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Strasse im Dezember zur Daemmerung, Laternen, Weihnachtsbeleuchtung, Bushaltestelle mit Uhr.
// Teil 1: Kurve Sonnenuntergang und Tageslaenge im Dezember (schematisch). Teil 2: Wissenschaftsmodus, die eine Lupe: Sonnenhoechststand wandert auf der Uhr nach hinten.
// Teil 3: Kurve Sonnenaufgang, spaetester Aufgang Anfang Januar. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/P032.
var ACp32 = '#5CE1FF', STp32 = '#0B1020', XCp32 = 600, GCp32 = 1150, XFp32 = 220, GFp32 = 1537;
var BGp32 = null;
function street32(t, dusk) {
  if (!BGp32) { let b = '<defs><linearGradient id="sk32" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1E4A"/><stop offset=".55" stop-color="#6A4A7A"/><stop offset="1" stop-color="#F09A6A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk32)"/>';
    [[0, 760, 240, '#2A2440'], [230, 700, 260, '#322A4A'], [480, 780, 200, '#2A2440'], [670, 720, 410, '#322A4A']].forEach(([x, y, w, c]) => { b += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (1150 - y) + '" fill="' + c + '"/><path d="M' + x + ' ' + y + ' h' + w + ' v10 h-' + w + ' Z" fill="#E6ECFA"/>'; for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) b += '<rect x="' + (x + 26 + k * (w - 52) / 3) + '" y="' + (y + 40 + r * 90) + '" width="30" height="44" fill="#FFD27A" opacity="' + (.25 + .5 * rnd(x + r * 7 + k)).toFixed(2) + '"/>'; });
    for (let i = 0; i < 9; i++) b += '<circle cx="' + (60 + i * 120) + '" cy="' + (690 + 30 * Math.sin(i)) + '" r="8" fill="' + ['#FF6B6B', '#FFD24A', '#7CF29A'][i % 3] + '"/>'; b += '<path d="M0 690 Q540 760 1080 690" stroke="#1A1630" stroke-width="3" fill="none"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#3A3448"/><path d="M0 1150 H1080 V1180 H0 Z" fill="#E6ECFA"/>'; for (let i = 0; i < 7; i++) b += '<path d="M' + (i * 180 - 80) + ' 1920 L' + (540 + (i * 180 - 620) * .35).toFixed(0) + ' 1180" stroke="#2A2438" stroke-width="4"/>';
    b += shadZ(930, 1160, 70, 12, .5) + '<rect x="922" y="760" width="16" height="390" fill="#1A1630"/><path d="M930 770 q40 -40 80 0" stroke="#1A1630" stroke-width="12" fill="none"/><rect x="990" y="770" width="40" height="30" rx="8" fill="#FFE2A0"/>';
    b += '<rect x="80" y="880" width="20" height="270" fill="#1A1630"/><circle cx="90" cy="860" r="44" fill="#F4F6FB" stroke="' + STp32 + '" stroke-width="6"/><path d="M90 860 V830 M90 860 L112 872" stroke="' + STp32 + '" stroke-width="5" stroke-linecap="round"/>';
    BGp32 = b; }
  let s = BGp32 + '<g style="mix-blend-mode:screen">' + glowZ(1010, 790, 200, '#FFD27A', .45) + glowZ(540, 1120, 600, '#F09A6A', .25 * (1 - (dusk || 0))) + '</g>';
  if (dusk) s += '<rect width="1080" height="1150" fill="#05071A" opacity="' + (.45 * dusk).toFixed(2) + '"/>';
  return s; }
// Schematische Kurve ueber Dezember/Januar. kind 'set' (Untergang, Minimum um 12.12.), 'len' (Tageslaenge, Minimum 21.12.), 'rise' (Aufgang, Maximum Anfang Januar). Tag 0 = 1.12., 40 = 10.1.
const curve32 = (kind, x0, y0, w, h) => { let d = ''; for (let i = 0; i <= 40; i++) { const dd = kind === 'set' ? (i - 11) : kind === 'len' ? (i - 20) : (i - 30), q = Math.min(1, (dd / 30) * (dd / 30)), y = kind === 'rise' ? -h * .42 + h * .85 * q : h * .42 - h * .85 * q; d += (i ? 'L' : 'M') + (x0 + w * i / 40).toFixed(1) + ' ' + (y0 + Math.min(h * .5, Math.max(-h * .5, y))).toFixed(1) + ' '; } return d; };
function chart32(x, y, k, o, t) { const w = 600, h = 300, x0 = x - w / 2, y0 = y; let s = '<g opacity="' + k.toFixed(2) + '">' + cardZ(x, y, 700, 460, ACp32) + '<path d="M' + x0 + ' ' + (y0 + 170) + ' H' + (x0 + w) + '" stroke="#5A6A8A" stroke-width="3"/>';
  [['1.12.', 0], ['12.12.', 11], ['21.12.', 20], ['1.1.', 31]].forEach(([l, i]) => s += '<path d="M' + (x0 + w * i / 40) + ' ' + (y0 + 162) + ' v16" stroke="#9FB0D0" stroke-width="3"/>' + svgT(x0 + w * i / 40, y0 + 205, l, 22, '#9FB0D0'));
  o.forEach(([kind, col, lbl, q]) => { if (q <= 0) return; s += '<path d="' + curve32(kind, x0, y0 - 20, w, h) + '" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="1400" stroke-dashoffset="' + (1400 * (1 - ease(cl(q)))).toFixed(0) + '"/>';
    const i = kind === 'set' ? 11 : kind === 'len' ? 20 : 30, cy = y0 - 20 + (kind === 'rise' ? -h * .45 : h * .45); if (q > .8) s += '<circle cx="' + (x0 + w * i / 40) + '" cy="' + cy + '" r="12" fill="' + col + '" stroke="' + STp32 + '" stroke-width="4"/>' + svgT(x0 + w * i / 40 + (kind === 'set' ? -70 : kind === 'len' ? 60 : -40), cy + (kind === 'rise' ? -24 : kind === 'set' ? 40 : 76), lbl, 24, col); });
  return s + '</g>'; }

// ---------- Einstieg ----------
WORLD.p32Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; let s = street32(t, lo === undefined ? 0 : cl(lo / 1));
  if (fe !== undefined && lo === undefined) { const q = cl((fe - 1.5) / .4); s += cardZ(380, 730, 420, 110, '#FFB070', q) + svgT(380, 748, 'abends: länger hell?', 34, '#FFE2A0'); }
  if (lo !== undefined) s += cardZ(380, 730, 420, 110, ACp32, cl(lo / .4)) + svgT(380, 748, 'morgens: dunkler?', 34, '#9FD0FF');
  return W(s + shade3()); };
WMASC.p32Hook = (ev, t, lt) => stay3([XCp32, GCp32], 1, { r: 3 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'shock' });

// ---------- Teil 1: Der kuerzeste Tag ----------
WORLD.p32Tag = function (sc, ev, t, lt) { const ta = ev.tag, fr = ev.frueh, sp = ev.spaeter; let s = street32(t, .4);
  const k = ta === undefined ? 0 : cl(ta / .5);
  if (k > 0) s += chart32(560, 860, k, [['len', '#7CF29A', 'kürzester Tag', ta === undefined ? 0 : cl((ta - .3) / 1.2)], ['set', '#FFB070', 'frühester Untergang', fr === undefined ? 0 : cl(fr / 1.2)]], t);
  if (sp !== undefined) { const q = cl(sp / .5); s += '<g opacity="' + q.toFixed(2) + '"><path d="M600 790 q60 -40 130 -60" stroke="#FFB070" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M730 730 l-26 -6 l10 24 Z" fill="#FFB070"/></g>'; }
  return W(s + shade3(), slot(ev, [['tag', 'Kürzester Tag: 21.12.'], ['frueh', 'Frühester Untergang: um den 12.12.', 'hot'], ['spaeter', 'Danach abends später']])); };
WMASC.p32Tag = (ev, t, lt) => BIG3();

// ---------- Teil 2: Der Mittag wandert (Wissenschaftsmodus, die eine Lupe) ----------
function noon32(t, ev) { const mi = ev.mittag, gr = ev.grund, ru = ev.rutsch; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/>';
  s += '<path d="M-250 120 H250" stroke="#9FB0D0" stroke-width="5"/>'; for (let i = 0; i <= 4; i++) s += '<path d="M' + (-250 + i * 125) + ' 110 v20" stroke="#9FB0D0" stroke-width="4"/>'; s += svgT(0, 170, 'Uhrzeit am Mittag', 26, '#9FB0D0') + '<path d="M0 110 v-260" stroke="#F4F6FB" stroke-width="3" stroke-dasharray="8 8" opacity=".6"/>' + svgT(0, -170, '12 Uhr', 26, '#F4F6FB');
  const sh = mi === undefined ? 0 : ease(cl(mi / 3)) * 70, sx = sh;
  s += '<path d="M' + (sx - 180) + ' 110 Q' + sx + ' -150 ' + (sx + 180) + ' 110" stroke="#FFD24A" stroke-width="5" fill="none" stroke-dasharray="10 8"/><g style="mix-blend-mode:screen">' + glowZ(sx, -20, 90, '#FFC24A', .5) + '</g><circle cx="' + sx + '" cy="-20" r="34" fill="#FFD24A"/>';
  if (mi !== undefined) s += '<path d="M0 -20 H' + Math.max(0, sx - 40).toFixed(0) + '" stroke="#FFB070" stroke-width="6" stroke-linecap="round"/>' + svgT(sx, -80, 'jeden Tag etwas später', 26, '#FFE68A');
  if (gr !== undefined) s += '<g opacity="' + cl(gr / .4).toFixed(2) + '">' + svgT(0, 240, 'ovale Bahn + schiefe Achse', 28, '#9FD0FF') + '</g>';
  if (ru !== undefined) { const q = ease(cl(ru / .6)); s += '<rect x="' + (-260 + 60 * q).toFixed(0) + '" y="60" width="420" height="30" rx="10" fill="#FFB070" opacity=".75"/>' + svgT((-50 + 60 * q).toFixed(0), 82, 'heller Tag', 22, STp32); }
  return s; }
WORLD.p32Mittag = function (sc, ev, t, lt) { const bg = fuse33(street32(t, .4), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.mittag === undefined ? 0 : ease(cl(ev.mittag / .5)); if (k > 0) g = lupeH(560, 860, 250, noon32(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['mittag', 'Mittag kommt später'], ['grund', 'Ovale Bahn, schiefe Achse'], ['rutsch', 'Ganzer Tag rutscht nach hinten', 'hot']])); };
WMASC.p32Mittag = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCp32, XFp32, ease(k)), lerp(GCp32, GFp32, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFp32, GFp32], 1, { r: 2 * Math.sin(t * 2), mood: ev.rutsch !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Dunkle Morgen ----------
WORLD.p32Morgen = function (sc, ev, t, lt) { const mo = ev.morgen, spt = ev.spaet; let s = street32(t, 1);
  const k = mo === undefined ? 0 : cl(mo / .5);
  if (k > 0) s += chart32(560, 860, k, [['len', '#7CF29A', '21.12.', 1], ['rise', '#9FD0FF', 'spätester Aufgang', cl((mo - .3) / 1.4)]], t);
  if (spt !== undefined) s += cardZ(560, 1100, 520, 90, '#9FD0FF', cl(spt / .4)) + svgT(560, 1114, 'erst nach dem kürzesten Tag', 30, '#F4F6FB');
  return W(s + shade3(), slot(ev, [['morgen', 'Aufgang immer später'], ['spaet', 'Spätester Aufgang: um den Jahreswechsel', 'hot']])); };
WMASC.p32Morgen = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.morgen === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp32, 220, ease(k)), GFp32 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.p32Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(street32(t, .3) + '<defs><linearGradient id="od32" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od32)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p32Out = (ev, t, lt) => stay3([XCp32, GCp32 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p32Hook', 'p32Tag', 'p32Mittag', 'p32Morgen', 'p32Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B8' }), sc, t, lt, ACp32); });
