// I020 "Wie kommt das Internet ueber den Ozean?" (Informatik, Skript 4 mit Look-Regeln, Kostuem I2 Gamer-Headset), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Querschnitt durchs Meer. Oben Wasseroberflaeche mit Kabelschiff, darunter Lichtstrahlen, Fischschwarm, Felsen, Seegras, auf dem Sandgrund das Seekabel.
// Einstieg: Satellit oben wird durchgestrichen, ein Leuchtpaket rauscht durchs Kabel. Teil 1: Karte als Skizze (Europa und Amerika, Kabellinien), keine echten Kabelverlaeufe.
// Teil 2: Wissenschaftsmodus (Kabel im Schnitt, Glasfasern mit Lichtblitzen, Vergleich Gartenschlauch). Teil 3: Anker und Netz reissen am Kabel, Schiff holt es mit Haken hoch.
// Haie werden nur als harmlos vorbeischwimmend gezeigt. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ.
var ACi20 = '#7C5CFF', STi20 = '#0B1020', XCi20 = 230, GCi20 = 1150, XFi20 = 220, GFi20 = 1537, CYi20 = 1110;
var BGi20 = null;
function sea20i(t, o) { o = o || {};
  if (!BGi20) { let b = '<defs><linearGradient id="se20" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2A5A"/><stop offset=".34" stop-color="#9FC8F0"/><stop offset=".37" stop-color="#2E8AC8"/><stop offset=".45" stop-color="#103A78"/><stop offset="1" stop-color="#071838"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#se20)"/>';
    // Ebene 1: Felsen fern, Seegras
    b += '<path d="M0 1000 Q120 900 240 960 T520 940 T820 920 T1080 960 V1150 H0 Z" fill="#14305A" opacity=".8"/>';
    for (let i = 0; i < 6; i++) b += '<path d="M' + (80 + i * 190) + ' 1000 q-20 -60 0 -120 q20 -60 0 -120" stroke="#1E5A4A" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>';
    // Ebene 3: Sandgrund mit Rippeln und Steinen
    b += '<rect x="0" y="1100" width="1080" height="820" fill="#C8A86A"/>'; for (let i = 0; i < 12; i++) b += '<path d="M0 ' + (1130 + i * i * 6) + ' q135 -10 270 0 t270 0 t270 0 t270 0" fill="none" stroke="#B0905A" stroke-width="4"/>';
    b += '<ellipse cx="800" cy="1560" rx="120" ry="50" fill="#7A6A5A" stroke="' + STi20 + '" stroke-width="5"/><ellipse cx="920" cy="1600" rx="70" ry="34" fill="#8A7A6A" stroke="' + STi20 + '" stroke-width="5"/><path d="M700 1700 q40 -90 0 -180 M740 1700 q-30 -70 10 -150" stroke="#2E7A5A" stroke-width="12" fill="none" stroke-linecap="round"/>';
    b += '<path d="M120 1720 q40 -40 80 0 q40 -40 80 0 Z" fill="#E86A8A" stroke="' + STi20 + '" stroke-width="4"/>';
    BGi20 = b; }
  let s = BGi20;
  // Oberflaeche mit Wellen und Schiff
  let d = 'M0 700'; for (let x = 0; x <= 1080; x += 30) d += ' L' + x + ' ' + (700 + 8 * Math.sin(x / 60 + t * 2)).toFixed(1); s += '<path d="' + d + ' V740 H0 Z" fill="#DCF0FF" opacity=".5"/>';
  const sx = o.shipX === undefined ? 820 : o.shipX; s += '<g transform="translate(' + sx + ' ' + (692 + 4 * Math.sin(t * 2)).toFixed(1) + ')"><path d="M-140 0 h280 l-30 40 h-220 Z" fill="#E8384F" stroke="' + STi20 + '" stroke-width="5"/><rect x="-60" y="-50" width="100" height="50" fill="#F4F6FB" stroke="' + STi20 + '" stroke-width="5"/><path d="M80 0 v-90 l50 50" fill="none" stroke="#FFD23F" stroke-width="8"/></g>';
  // Lichtstrahlen und Fische
  s += '<g style="mix-blend-mode:screen" opacity=".35">'; for (let i = 0; i < 5; i++) s += '<path d="M' + (100 + i * 220 + 30 * Math.sin(t * .4 + i)) + ' 720 L' + (40 + i * 220) + ' 1100 L' + (140 + i * 220) + ' 1100 Z" fill="#BFE8FF" opacity=".25"/>'; s += '</g>';
  for (let i = 0; i < 9; i++) { const x = ((t * 50 + i * 40 + rnd(i + 4500) * 200) % 1300) - 110, y = 880 + 30 * Math.sin(i) + 10 * Math.sin(t * 3 + i); s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q16 -12 32 0 q-16 12 -32 0 Z M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l-12 -8 v16 Z" fill="#FFD27A"/>'; }
  const shx = ((1300 - t * 40) % 1500) - 200; s += '<g transform="translate(' + shx.toFixed(0) + ' 800)" opacity=".7"><path d="M0 0 q60 -30 140 0 q-60 26 -140 0 Z" fill="#5A7A9A"/><path d="M60 -14 l20 -30 l10 30" fill="#5A7A9A"/><path d="M140 0 l30 -20 v40 Z" fill="#5A7A9A"/></g>';
  // Kabel auf dem Grund, mit Leuchtpaketen
  s += '<path d="M-20 ' + CYi20 + ' Q300 ' + (CYi20 - 20) + ' 540 ' + CYi20 + ' T1100 ' + CYi20 + '" fill="none" stroke="#1A1A22" stroke-width="22" stroke-linecap="round"/><path d="M-20 ' + (CYi20 - 6) + ' Q300 ' + (CYi20 - 26) + ' 540 ' + (CYi20 - 6) + ' T1100 ' + (CYi20 - 6) + '" fill="none" stroke="#4A4A5A" stroke-width="5"/>';
  if (o.flow !== 0) for (let i = 0; i < 4; i++) { const x = ((t * 420 + i * 300) % 1200) - 60; s += glowZ(x, CYi20 - 6, 40, '#5CE1FF', .8) + '<circle cx="' + x.toFixed(0) + '" cy="' + (CYi20 - 6) + '" r="7" fill="#F4F6FB"/>'; }
  return s; }

// ---------- Einstieg ----------
WORLD.i20Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = sea20i(t);
  const k = ease(cl(lt / .4)), x1 = cl((lt - 1.2) / .4); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(240 620) scale(.8)"><rect x="-30" y="-24" width="60" height="48" rx="6" fill="#C9CFDB" stroke="' + STi20 + '" stroke-width="4"/><rect x="-120" y="-14" width="80" height="28" fill="#5C8BFF" stroke="' + STi20 + '" stroke-width="4"/><rect x="40" y="-14" width="80" height="28" fill="#5C8BFF" stroke="' + STi20 + '" stroke-width="4"/>' + (x1 > 0 ? '<path d="M-100 -60 L' + lerp(-100, 100, x1).toFixed(0) + ' ' + lerp(-60, 60, x1).toFixed(0) + '" stroke="#FF4A4A" stroke-width="12" stroke-linecap="round"/>' : '') + '</g>';
  if (lo !== undefined) { const c = ease(cl(lo / .5)); s += '<g opacity="' + c.toFixed(2) + '" transform="translate(760 880)"><rect x="-26" y="-60" width="10" height="120" fill="#5A5A6A"/><path d="M-60 40 q40 40 80 0 M-60 40 v-20 M20 40 v-20" fill="none" stroke="#5A5A6A" stroke-width="10"/>' + svgT(30, -80, '?', 54, '#FFE14D') + '</g>'; }
  return W(s + shade3()); };
WMASC.i20Hook = (ev, t, lt) => { const j = lt > 1.2 && lt < 1.8 ? Math.sin(Math.PI * cl((lt - 1.2) / .6)) : 0; return stay3([XCi20 + 4 * Math.sin(t * 1.4), GCi20 - 30 * j - 6 * Math.sin(t * 1.4)], 1, { r: 4 * Math.sin(t * 1.4) - 10 * j, mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 1: Kabel am Grund (Karte als Skizze) ----------
function map20i(t, ev) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#123A6A"/>' + svgT(160, -270, 'Skizze', 24, '#BFE2FF');
  s += '<path d="M-320 -240 Q-220 -260 -180 -160 Q-200 -40 -150 60 Q-200 200 -260 320 H-320 Z" fill="#7CB342" stroke="' + STi20 + '" stroke-width="4"/>' + svgT(-250, -20, 'Amerika', 26, '#0B1020');
  s += '<path d="M320 -260 Q190 -230 170 -130 Q200 -40 150 40 Q210 160 220 320 H320 Z" fill="#7CB342" stroke="' + STi20 + '" stroke-width="4"/>' + svgT(250, -40, 'Europa', 26, '#0B1020') + svgT(250, 140, 'Afrika', 24, '#0B1020');
  const n = ev.zahl !== undefined ? 7 : 3; for (let i = 0; i < n; i++) { const y0 = -180 + i * 60, y1 = -200 + i * 70; s += '<path d="M-170 ' + y0 + ' Q0 ' + (y0 + 40 * Math.sin(i)) + ' 170 ' + y1 + '" fill="none" stroke="#FFE14D" stroke-width="5"/>'; const q = (t * .4 + i * .3) % 1; s += '<circle cx="' + lerp(-170, 170, q).toFixed(0) + '" cy="' + lerp(y0, y1, q).toFixed(0) + '" r="7" fill="#F4F6FB"/>'; }
  return s; }
WORLD.i20Grund = function (sc, ev, t, lt) { let s = sea20i(t); const k = ev.kabel === undefined ? 0 : ease(cl((ev.kabel - .2) / .5));
  if (ev.sat !== undefined) s += '<g transform="translate(240 620) scale(.8)"><rect x="-30" y="-24" width="60" height="48" rx="6" fill="#C9CFDB"/><path d="M-100 -60 L100 60" stroke="#FF4A4A" stroke-width="12" stroke-linecap="round"/></g>';
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.4 * k).toFixed(2) + '"/>' + lupeH(580, 860, 220, map20i(t, ev), k);
  return W(s + shade3(), slot(ev, [['kabel', 'Fast alles: Kabel am Meeresgrund'], ['sat', 'Nicht über Satelliten', 'hot'], ['zahl', 'Über 600, gebaut und geplant']])); };
WMASC.i20Grund = (ev, t, lt) => stay3([XCi20, GCi20 - 6 * Math.sin(t * 1.4)], 1, { r: 3 * Math.sin(t * 1.4), mood: ev.sat !== undefined && ev.zahl === undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Licht im Glas (Wissenschaftsmodus) ----------
function sci20i(t, ev) { const fa = ev.faser, di = ev.dick; if (fa === undefined) return ''; const k = ease(cl(fa / .5)); let s = cardZ(540, 860, 860, 520, ACi20, k) + '<g opacity="' + k.toFixed(2) + '">';
  if (di === undefined) { s += '<circle cx="330" cy="860" r="170" fill="#1A1A22"/><circle cx="330" cy="860" r="130" fill="#C9CFDB"/><circle cx="330" cy="860" r="100" fill="#5A5A6A"/><circle cx="330" cy="860" r="50" fill="#F4F6FB"/>'; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += '<circle cx="' + (330 + Math.cos(a) * 24).toFixed(0) + '" cy="' + (860 + Math.sin(a) * 24).toFixed(0) + '" r="6" fill="#5CE1FF" opacity="' + (.4 + .6 * Math.abs(Math.sin(t * 6 + i))).toFixed(2) + '"/>'; }
    s += svgT(330, 1070, 'Glasfasern innen', 28, '#BFE2FF'); s += '<path d="M530 860 H900" stroke="#BFE2FF" stroke-width="16" stroke-linecap="round" opacity=".4"/>'; for (let i = 0; i < 4; i++) { const x = 530 + ((t * 300 + i * 100) % 370); s += glowZ(x, 860, 30, '#5CE1FF', .9) + '<rect x="' + (x - 14).toFixed(0) + '" y="852" width="28" height="16" rx="8" fill="#fff"/>'; } s += svgT(715, 940, 'Lichtblitze', 30, '#5CE1FF'); }
  else { const c = ease(cl(di / .5)); s += '<g opacity="' + c.toFixed(2) + '"><path d="M200 820 H880" stroke="#1A1A22" stroke-width="36" stroke-linecap="round"/>' + svgT(540, 760, 'Seekabel in der Tiefsee', 30, '#F4F6FB') + '<path d="M200 960 H700 q60 0 60 40 q0 40 60 40 H880" stroke="#3E9A4A" stroke-width="36" stroke-linecap="round" fill="none"/>' + svgT(540, 920, 'Gartenschlauch', 30, '#7CF29A') + '</g>'; }
  return s + '</g>'; }
WORLD.i20Glas = function (sc, ev, t, lt) { const bg = fuse33(sea20i(t), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci20i(t, ev) + '</g>' + shade3(), slot(ev, [['faser', 'Daten als Lichtblitze'], ['dick', 'Oft so dick wie ein Gartenschlauch', 'hot']])); };
WMASC.i20Glas = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi20, XFi20, ease(k)), lerp(GCi20, GFi20, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi20, GFi20 - 6 * Math.sin(t * 1.4)], 1, { r: 2 * Math.sin(t * 2), mood: ev.dick !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Wer beschaedigt? ----------
WORLD.i20Schaden = function (sc, ev, t, lt) { const an = ev.anker, sh = ev.schiff; const lift = sh === undefined ? 0 : ease(cl((sh - .8) / 2)); let s = sea20i(t, { shipX: sh !== undefined ? 620 : 820, flow: an !== undefined && sh === undefined ? 0 : 1 });
  if (an !== undefined && sh === undefined) { const c = ease(cl(an / 1)); s += '<path d="M780 720 V' + lerp(740, 1060, c).toFixed(0) + '" stroke="#5A5A6A" stroke-width="6"/><g transform="translate(780 ' + lerp(740, 1060, c).toFixed(0) + ')"><rect x="-6" y="-40" width="12" height="80" fill="#3A3A44"/><path d="M-40 20 q40 40 80 0 M-40 20 v-16 M40 20 v-16 M-20 -40 h40" fill="none" stroke="#3A3A44" stroke-width="10"/></g>';
    const n = cl((an - .8) / 1.2); s += '<g opacity="' + n.toFixed(2) + '"><path d="M' + lerp(1100, 380, n).toFixed(0) + ' 980 l120 -60 l120 60 l-120 60 Z" fill="none" stroke="#C8B070" stroke-width="4"/><path d="M' + lerp(1100, 380, n).toFixed(0) + ' 980 l240 0 M' + (lerp(1100, 380, n) + 120).toFixed(0) + ' 920 v120" stroke="#C8B070" stroke-width="3"/><path d="M' + (lerp(1100, 380, n) + 240).toFixed(0) + ' 980 L1080 720" stroke="#C8B070" stroke-width="3"/></g>';
    if (an > 1.6) { const f = Math.abs(Math.sin(t * 12)); s += '<path d="M600 1090 l20 -30 l10 30 l20 -24" stroke="#FFE14D" stroke-width="6" fill="none" opacity="' + f.toFixed(2) + '"/>' + glowZ(620, 1090, 60, '#FFE14D', .6 * f); } }
  if (sh !== undefined) { const y = lerp(1100, 800, lift); s += '<path d="M700 720 V' + (y - 10).toFixed(0) + '" stroke="#5A5A6A" stroke-width="6"/><path d="M700 ' + (y - 10).toFixed(0) + ' q-20 20 0 30 q20 0 10 -20" fill="none" stroke="#FFD23F" stroke-width="8"/>' + '<path d="M400 1104 Q600 ' + (y + 160).toFixed(0) + ' 700 ' + y.toFixed(0) + ' Q800 ' + (y + 160).toFixed(0) + ' 1000 1104" fill="none" stroke="#1A1A22" stroke-width="22"/>'; }
  return W(s + shade3(), slot(ev, [['anker', 'Meist: Netze und Anker', 'hot'], ['schiff', 'Spezialschiff flickt das Kabel']])); };
WMASC.i20Schaden = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.anker === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi20, XCi20, ease(k)), lerp(GFi20, GCi20, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCi20, GCi20 - 6 * Math.sin(t * 1.4)], 1, { r: 3 * Math.sin(t * 1.4), mood: ev.anker !== undefined && ev.schiff === undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.i20Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(sea20i(t) + '<defs><linearGradient id="odi20" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odi20)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i20Out = (ev, t, lt) => stay3([XCi20, GCi20 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i20Hook', 'i20Grund', 'i20Glas', 'i20Schaden', 'i20Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#BFE8FF' }), sc, t, lt, ACi20); });
