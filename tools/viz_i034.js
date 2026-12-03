// I034 "Warum hat dein 128-GB-Handy weniger Platz?" (Informatik, Skript 4, Kostuem Roboter), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Schreibtisch nach der Bescherung, Geschenkpapier, offener Handykarton, PC-Monitor, Lichterkette.
// Teil 1: Speicherbalken 128 GB mit System-Teil. Teil 2: Wissenschaftsmodus, die eine Lupe: 1000 gegen 1024, PC zeigt rund 119.
// Teil 3: Handy mit Speicheranzeige und Pfad. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/I034.
var ACi34 = '#2EE6A0', STi34 = '#0B1020', XCi34 = 600, GCi34 = 1150, XFi34 = 220, GFi34 = 1537;
var BGi34 = null;
function desk34(t) {
  if (!BGi34) { let b = '<rect width="1080" height="1920" fill="#22304A"/>'; for (let i = 0; i < 6; i++) b += '<rect x="' + (i * 190) + '" y="480" width="95" height="680" fill="#26365A"/>';
    b += '<path d="M0 640 Q540 700 1080 640" stroke="#1A2038" stroke-width="3" fill="none"/>'; for (let i = 0; i < 10; i++) b += '<circle cx="' + (50 + i * 110) + '" cy="' + (650 + 26 * Math.sin(i * 1.3)).toFixed(0) + '" r="8" fill="' + ['#FFD24A', '#FF6B6B', '#2EE6A0'][i % 3] + '"/>';
    b += '<rect x="560" y="720" width="420" height="260" rx="16" fill="#1C2030" stroke="' + STi34 + '" stroke-width="6"/><rect x="580" y="740" width="380" height="220" rx="8" fill="#0E3A5A"/><rect x="750" y="980" width="40" height="70" fill="#3A4A6A"/><rect x="700" y="1040" width="140" height="16" rx="8" fill="#3A4A6A"/>';
    b += '<rect x="0" y="1050" width="1080" height="100" fill="#8A6444"/><rect x="0" y="1150" width="1080" height="770" fill="#3A3448"/>'; for (let i = 0; i < 7; i++) b += '<path d="M' + (i * 180 - 80) + ' 1920 L' + (540 + (i * 180 - 620) * .35).toFixed(0) + ' 1150" stroke="#2E2A3C" stroke-width="4"/>';
    b += '<path d="M60 1050 l60 -90 l120 30 l-40 60 Z" fill="#C0453A"/><path d="M80 1020 l140 34" stroke="#FFD24A" stroke-width="8"/><rect x="300" y="960" width="160" height="90" rx="8" fill="#F4F6FB" stroke="' + STi34 + '" stroke-width="5"/><rect x="330" y="975" width="100" height="60" rx="6" fill="#1C2030"/>';
    BGi34 = b; }
  return BGi34 + '<g style="mix-blend-mode:screen">' + glowZ(770, 850, 260, '#2EE6A0', .18 + .04 * Math.sin(t * 2)) + '</g>'; }
// Speicherbalken: w Gesamtbreite, used Anteil System
function bar34(x, y, w, sys, lbl) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 30) + '" width="' + w + '" height="60" rx="14" fill="#2A3A6A" stroke="' + STi34 + '" stroke-width="4"/><rect x="' + (x - w / 2) + '" y="' + (y - 30) + '" width="' + (w * sys).toFixed(0) + '" height="60" rx="14" fill="#9AA4B8"/>' + (lbl ? svgT(x, y - 50, lbl, 30, '#F4F6FB') : ''); }

// ---------- Einstieg ----------
WORLD.i34Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; let s = desk34(t);
  const k = fe === undefined ? 0 : ease(cl((fe - .3) / .6)); if (k > 0) s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 760, 620, 170, ACi34) + bar34(540, 790, 520, .1 * ease(cl((fe - 1) / 1.2)), '128 GB') + '</g>';
  if (lo !== undefined) { const q = cl(lo / .4); s += '<g opacity="' + q.toFixed(2) + '"><rect x="610" y="790" width="300" height="80" rx="12" fill="#FFD24A"/>' + svgT(760, 846, 'PC: noch weniger?', 30, STi34) + '</g>'; }
  return W(s + shade3()); };
WMASC.i34Hook = (ev, t, lt) => stay3([XCi34 - 140, GCi34], 1, { r: 3 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'shock' });

// ---------- Teil 1: Das System ----------
WORLD.i34System = function (sc, ev, t, lt) { const os = ev.os, io = ev.ios, ze = ev.zehn; let s = desk34(t);
  const k = os === undefined ? 0 : ease(cl(os / .5));
  if (k > 0) { const sys = ze === undefined ? .06 * cl(os / 1.5) + (io === undefined ? 0 : .03 * cl(io / 1)) : .09; s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 860, 680, 420, ACi34) + bar34(540, 820, 580, sys, 'Speicher: 128 GB');
    s += svgT(250 + 580 * sys / 2, 900, 'System', 26, '#C9CFDB', 'start');
    if (io !== undefined) s += svgT(300, 960, 'iOS + Systemdaten', 28, '#C9CFDB', 'start');
    if (ze !== undefined) s += '<rect x="610" y="930" width="240" height="70" rx="14" fill="#FFD24A"/>' + svgT(730, 976, '10 GB und mehr', 28, STi34);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['os', 'System braucht Platz'], ['ios', 'iOS und Systemdaten'], ['zehn', 'Schnell 10 GB und mehr', 'hot']])); };
WMASC.i34System = (ev, t, lt) => BIG3();

// ---------- Teil 2: 1000 oder 1024 (Wissenschaftsmodus, die eine Lupe) ----------
function units34(t, ev) { const ta = ev.tausend, bi = ev.binaer, n = ev['119']; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1A2A"/>';
  if (ta !== undefined) s += '<g opacity="' + cl(ta / .4).toFixed(2) + '"><rect x="-270" y="-220" width="540" height="110" rx="16" fill="#123A2E" stroke="#2EE6A0" stroke-width="4"/>' + svgT(0, -175, 'Hersteller: 1 GB =', 28, '#2EE6A0') + svgT(0, -132, '1.000.000.000 Byte', 34, '#F4F6FB') + '</g>';
  if (bi !== undefined) s += '<g opacity="' + cl(bi / .4).toFixed(2) + '"><rect x="-270" y="-80" width="540" height="110" rx="16" fill="#3A2A12" stroke="#FFD24A" stroke-width="4"/>' + svgT(0, -35, 'Windows: 1 „GB“ =', 28, '#FFD24A') + svgT(0, 8, '1.073.741.824 Byte', 34, '#F4F6FB') + '</g>';
  if (n !== undefined) { const v = Math.round(lerp(128, 119.2, ease(cl(n / 1)))); s += '<g opacity="' + cl(n / .3).toFixed(2) + '"><rect x="-200" y="70" width="400" height="150" rx="20" fill="#1C2030" stroke="' + STi34 + '" stroke-width="5"/>' + svgT(0, 130, 'PC zeigt:', 28, '#9FB0D0') + svgT(0, 196, 'rund ' + v + ' GB', 50, '#FFD24A') + '</g>'; }
  return s; }
WORLD.i34Rechnung = function (sc, ev, t, lt) { const bg = fuse33(desk34(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.tausend === undefined ? 0 : ease(cl(ev.tausend / .5)); if (k > 0) g = lupeH(560, 860, 250, units34(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['tausend', 'Hersteller: mit 1000'], ['binaer', 'Windows: mit 1024'], ['119', '128 GB zeigt der PC als rund 119', 'hot']])); };
WMASC.i34Rechnung = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi34, XFi34, ease(k)), lerp(GCi34, GFi34, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi34, GFi34], 1, { r: 2 * Math.sin(t * 2), mood: ev['119'] !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Das iPhone rechnet fair ----------
WORLD.i34Fair = function (sc, ev, t, lt) { const fa = ev.fair, gr = ev.grund, pf = ev.pfad; let s = desk34(t);
  const k = fa === undefined ? 0 : ease(cl(fa / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '"><g transform="translate(0 70)"><rect x="380" y="600" width="320" height="560" rx="44" fill="#1C2030" stroke="' + STi34 + '" stroke-width="8"/><rect x="398" y="622" width="284" height="516" rx="30" fill="#F2F2F7"/>' + svgT(540, 690, 'iPhone-Speicher', 28, '#1C2030');
    s += '<rect x="420" y="720" width="240" height="26" rx="8" fill="#D8D8E0"/><rect x="420" y="720" width="' + (grf(gr) * 240).toFixed(0) + '" height="26" rx="8" fill="#9AA4B8"/>' + svgT(540, 790, 'rechnet mit 1000', 24, '#1B7A5A');
    if (gr !== undefined) s += svgT(430, 840, '■ iOS', 24, '#6A7488', 'start') + svgT(430, 876, '■ Systemdaten', 24, '#9AA4B8', 'start');
    s += '</g>'; if (pf !== undefined) { const q = cl(pf / .5); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(800, 980, 300, 200, ACi34) + svgT(800, 930, 'Einstellungen', 26, '#F4F6FB') + svgT(800, 975, 'Allgemein', 26, '#F4F6FB') + svgT(800, 1020, 'iPhone-Speicher', 26, '#2EE6A0') + '</g>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['fair', 'iPhone rechnet mit 1000'], ['grund', 'Platz geht an System und Systemdaten', 'hot'], ['pfad', 'Einstellungen › Allgemein › iPhone-Speicher']])); };
const grf = gr => gr === undefined ? .05 : .1;
WMASC.i34Fair = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.fair === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi34, 220, ease(k)), GFi34 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.i34Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(desk34(t) + '<defs><linearGradient id="od34" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od34)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i34Out = (ev, t, lt) => stay3([XCi34 - 100, GCi34 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i34Hook', 'i34System', 'i34Rechnung', 'i34Fair', 'i34Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8FFE8' }), sc, t, lt, ACi34); });
