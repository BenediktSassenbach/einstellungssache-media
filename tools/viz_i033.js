// I033 "Wie machen Spiele Tag, Nacht und Wetter?" (Informatik, Skript 4 mit Look-Regeln, Spiele allgemein, Kostuem I2 Gamer-Headset), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: eine ausgedachte Spielstadt am Hafen (Haeuserzeile, Laternen, Kraene, Wasser, Strasse). Tageszeit tod (0 Tag, .5 Abend, 1 Nacht) und Regen rain (0..1) steuern Himmel, Licht und Strasse.
// Einstieg: Sonne geht in Sekunden unter, Regen setzt ein, die Strasse glaenzt. Teil 1: Spieluhr laeuft schnell, Sonne wandert, Lichtfarbe wechselt.
// Teil 2: Wissenschaftsmodus (Zustaende klar, bewoelkt, Regen mit Ueberblend-Regler). Teil 3: trockene gegen nasse Strasse, Pfuetze spiegelt. Keine Aussage ueber ein bestimmtes Spiel.
// Nutzt slot, stay3, look3, fuse33, lab33, cardZ, glowZ, mxd.
var ACi33 = '#7C5CFF', STi33 = '#0B1020', XCi33 = 260, GCi33 = 1150, XFi33 = 220, GFi33 = 1537;
function sky33i(tod) { const a = tod < .5 ? tod * 2 : 1, b = tod < .5 ? 0 : (tod - .5) * 2; return [mxd(mxd('#5CB8FF', '#3A2A6A', a), '#060A22', b), mxd(mxd('#BFE8FF', '#FF9A5A', a), '#18205A', b)]; }
function city33i(t, o) { o = o || {}; const tod = cl(o.tod || 0), rain = cl(o.rain || 0), wet = cl(o.wet === undefined ? rain : o.wet), night = cl((tod - .4) / .5); const c = sky33i(tod), cl2 = rain * .7;
  let s = '<defs><linearGradient id="sky33" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mxd(c[0], '#3A4050', cl2) + '"/><stop offset=".55" stop-color="' + mxd(c[1], '#5A6070', cl2) + '"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sky33)"/>';
  // Sonne oder Mond auf Bogen
  const sa = Math.PI * (1 - cl(tod * 1.25)), sx = 540 + 420 * Math.cos(sa), sy = 1000 - 380 * Math.sin(sa); if (tod < .8) s += '<g style="mix-blend-mode:screen">' + glowZ(sx, sy, 160, mxd('#FFF4C8', '#FF8A4A', cl(tod * 2)), .6 * (1 - cl2)) + '</g><circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="46" fill="' + mxd('#FFF4C8', '#FF8A4A', cl(tod * 2)) + '" opacity="' + (1 - cl2).toFixed(2) + '"/>';
  if (night > 0) { s += '<circle cx="850" cy="640" r="36" fill="#F4F0D8" opacity="' + (night * (1 - cl2)).toFixed(2) + '"/>'; for (let i = 0; i < 30; i++) s += '<circle cx="' + (rnd(i + 4600) * 1080).toFixed(0) + '" cy="' + (560 + rnd(i + 4601) * 300).toFixed(0) + '" r="1.6" fill="#fff" opacity="' + (night * (1 - cl2) * (.4 + .4 * Math.sin(t + i))).toFixed(2) + '"/>'; }
  if (cl2 > 0) for (let i = 0; i < 5; i++) s += '<ellipse cx="' + ((i * 260 + t * 20) % 1300 - 100).toFixed(0) + '" cy="' + (600 + 40 * (i % 2)) + '" rx="200" ry="56" fill="#6A7080" opacity="' + (.8 * cl2).toFixed(2) + '"/>';
  // Ebene 1: Kraene und Schiff am Hafen, Wasser
  const ink = mxd('#2A2E50', '#0E1026', night);
  s += '<path d="M780 980 V720 h160 M800 720 l-60 60 M940 720 v40" stroke="' + mxd('#E8A040', '#3A3020', night) + '" stroke-width="12" fill="none"/><rect x="620" y="930" width="300" height="60" fill="' + ink + '"/><rect x="660" y="900" width="120" height="30" fill="' + ink + '"/>';
  s += '<rect x="0" y="990" width="1080" height="60" fill="' + mxd('#3A7AB8', '#10204A', night) + '"/>'; for (let i = 0; i < 8; i++) s += '<path d="M' + ((i * 160 + t * 30) % 1200 - 60).toFixed(0) + ' ' + (1010 + (i % 3) * 14) + ' h60" stroke="#BFE2FF" stroke-width="3" opacity=".5"/>';
  // Ebene 2: Haeuserzeile mit Fenstern (nachts erleuchtet)
  [[0, 160, 240, '#C86A5A'], [160, 180, 300, '#E8B860'], [340, 150, 220, '#6AA8C8'], [490, 140, 260, '#C88AB8']].forEach(([x, w, h, col], i) => { s += '<rect x="' + x + '" y="' + (1050 - h) + '" width="' + w + '" height="' + h + '" fill="' + mxd(mxd(col, '#3A3A5A', night * .7), '#4A4A58', wet * .3) + '" stroke="' + STi33 + '" stroke-width="5"/>'; for (let r = 0; r < Math.floor(h / 70); r++) for (let c2 = 0; c2 < 2; c2++) { const on = night > .3 && rnd(i * 13 + r * 3 + c2) > .3; s += '<rect x="' + (x + 24 + c2 * (w / 2)) + '" y="' + (1050 - h + 26 + r * 70) + '" width="' + (w / 2 - 44) + '" height="40" rx="4" fill="' + (on ? '#FFD27A' : mxd('#9FD0FF', '#2A3050', night)) + '"/>'; } });
  // Ebene 3: Strasse, nass = dunkler und glaenzend
  s += '<rect x="0" y="1050" width="1080" height="870" fill="' + mxd(mxd('#7A7A84', '#2E3040', night * .8), '#1A1C26', wet * .6) + '"/>'; for (let i = 0; i < 6; i++) s += '<rect x="' + (60 + i * 200) + '" y="1460" width="110" height="16" fill="#F4F6FB" opacity=".7"/>';
  s += '<rect x="0" y="1050" width="1080" height="40" fill="' + mxd('#9A9AA4', '#3A3C4C', night * .8) + '"/>';
  // Laternen
  [120, 640, 980].forEach(x => { s += '<rect x="' + (x - 5) + '" y="820" width="10" height="230" fill="#2A2A30"/><rect x="' + (x - 18) + '" y="806" width="36" height="22" rx="6" fill="' + (night > .3 ? '#FFE2A0' : '#C9CFDB') + '"/>'; if (night > .3) s += '<g style="mix-blend-mode:screen">' + glowZ(x, 820, 120, '#FFD27A', .5 * night) + '</g>'; });
  // Spiegelungen auf nasser Strasse
  if (wet > 0) { s += '<g style="mix-blend-mode:screen" opacity="' + (wet * .8).toFixed(2) + '">'; [120, 640, 980].forEach(x => { s += '<rect x="' + (x - 14) + '" y="1100" width="28" height="' + (260 + 40 * Math.sin(t * 3 + x)).toFixed(0) + '" fill="' + (night > .3 ? '#FFD27A' : '#BFE2FF') + '" opacity=".45"/>'; }); s += '</g>';
    s += '<ellipse cx="760" cy="1640" rx="220" ry="60" fill="' + mxd('#5A7AA8', '#20305A', night) + '" opacity="' + wet.toFixed(2) + '"/><ellipse cx="760" cy="1640" rx="220" ry="60" fill="none" stroke="#BFE2FF" stroke-width="4" opacity="' + (.6 * wet).toFixed(2) + '"/>';
    if (night > .3) s += '<circle cx="700" cy="1650" r="14" fill="#FFD27A" opacity="' + wet.toFixed(2) + '"/><circle cx="830" cy="1636" r="10" fill="#F4F0D8" opacity="' + wet.toFixed(2) + '"/>';
    for (let i = 0; i < 4; i++) { const q = (t * 1.2 + i / 4) % 1; s += '<ellipse cx="' + (680 + i * 50) + '" cy="' + (1640 + 10 * (i % 2)) + '" rx="' + (40 * q).toFixed(0) + '" ry="' + (12 * q).toFixed(0) + '" fill="none" stroke="#DCEBFF" stroke-width="2" opacity="' + ((1 - q) * wet).toFixed(2) + '"/>'; } }
  if (rain > 0) for (let i = 0; i < 70; i++) { const x = (rnd(i + 4700) * 1180 + t * 200) % 1180 - 50, y = (rnd(i + 4701) * 1400 + t * 1400) % 1400 + 520; s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' l-8 30" stroke="#DCEBFF" stroke-width="3" opacity="' + (.6 * rain).toFixed(2) + '"/>'; }
  // Vordergrund: Hydrant und Bank
  s += shadZ(140, 1820, 90, 14, .5) + '<rect x="110" y="1700" width="60" height="120" rx="14" fill="#E8384F" stroke="' + STi33 + '" stroke-width="5"/><rect x="96" y="1690" width="88" height="22" rx="8" fill="#C8283F" stroke="' + STi33 + '" stroke-width="5"/>';
  return s; }

// ---------- Einstieg ----------
WORLD.i33Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const tod = cl(lt / 3) * .8, rain = cl((lt - 2) / 1.2); let s = city33i(t, { tod: tod, rain: rain });
  if (lt > 2.3 && lt < 3.4) s += '<g transform="translate(700 760) rotate(-5)"><rect x="-120" y="-44" width="240" height="80" rx="14" fill="#7C5CFF" stroke="' + STi33 + '" stroke-width="5"/>' + svgT(0, 12, 'PLITSCH', 42, '#F4F6FB') + '</g>';
  if (lo !== undefined) s += '<g opacity="' + cl(lo / .5).toFixed(2) + '" transform="translate(760 1520)"><path d="M0 0 l0 50" stroke="#FFE14D" stroke-width="8"/><path d="M-14 36 l14 18 l14 -18" fill="#FFE14D"/></g>';
  return W(s + shade3()); };
WMASC.i33Hook = (ev, t, lt) => { const j = lt > 2 && lt < 2.6 ? Math.sin(Math.PI * cl((lt - 2) / .6)) : 0; return stay3([XCi33, GCi33 - 30 * j], 1, { r: -10 * j, mood: ev.loop !== undefined ? 'happy' : lt > 2 ? 'shock' : 'cool' }); };

// ---------- Teil 1: Eine Spieluhr ----------
function clock33i(x, y, h) { const a = h / 12 * Math.PI * 2, b = h * Math.PI * 2; return '<g transform="translate(' + x + ' ' + y + ')"><circle r="90" fill="#F4F6FB" stroke="' + STi33 + '" stroke-width="8"/>' + [0, 1, 2, 3].map(i => '<rect x="-4" y="-84" width="8" height="18" fill="' + STi33 + '" transform="rotate(' + i * 90 + ')"/>').join('') + '<path d="M0 0 L' + (50 * Math.sin(a)).toFixed(0) + ' ' + (-50 * Math.cos(a)).toFixed(0) + '" stroke="' + STi33 + '" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L' + (74 * Math.sin(b)).toFixed(0) + ' ' + (-74 * Math.cos(b)).toFixed(0) + '" stroke="#E8384F" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="' + STi33 + '"/></g>'; }
WORLD.i33Uhr = function (sc, ev, t, lt) { const uh = ev.uhr, so = ev.sonne, fa = ev.farbe; const h = uh === undefined ? 8 : 8 + (lt - (lt - uh)) * 0 + uh * 3.2, tod = so === undefined ? 0 : cl(so / 6) * .95; let s = city33i(t, { tod: tod });
  if (uh !== undefined) { const k = ease(cl(uh / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(760, 760, 300, 280, ACi33) + clock33i(760, 750, h) + svgT(760, 880, 'Spieluhr', 30, '#F4F6FB') + '</g>'; }
  if (fa !== undefined) { const k = ease(cl(fa / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(300 760)">' + cardZ(0, 0, 340, 150, ACi33) + [0, .5, .9].map((v, i) => '<rect x="' + (-140 + i * 100) + '" y="-40" width="80" height="54" rx="10" fill="' + sky33i(v)[1] + '" stroke="#F4F6FB" stroke-width="3"/>').join('') + svgT(0, 50, 'Licht, Schatten, Himmel', 22, '#F4F6FB') + '</g>'; }
  return W(s + shade3(), slot(ev, [['uhr', 'Eigene, schnelle Spieluhr'], ['sonne', 'Die Sonne wandert'], ['farbe', 'Licht und Himmel ändern sich', 'hot']])); };
WMASC.i33Uhr = (ev, t, lt) => stay3([XCi33, GCi33], 1, { r: 3 * Math.sin(t * 2), mood: ev.farbe !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Wetter auf Abruf (Wissenschaftsmodus) ----------
function sci33i(t, ev) { const zu = ev.zustand, bl = ev.blend; if (zu === undefined) return ''; const k = ease(cl(zu / .5)); let s = cardZ(540, 860, 860, 500, ACi33, k) + '<g opacity="' + k.toFixed(2) + '">';
  const st = bl === undefined ? Math.floor(cl(zu / 3) * 2.99) : 2, f = bl === undefined ? 0 : cl(bl / 3); const N = ['klar', 'bewölkt', 'Regen'], I = ['☀', '☁', '☂'];
  for (let i = 0; i < 3; i++) { const on = bl === undefined ? (i === st ? 1 : 0) : i === 0 ? 1 - f : i === 2 ? f : .3; s += '<rect x="' + (200 + i * 240) + '" y="700" width="200" height="180" rx="20" fill="' + mxd('#1C2240', '#7C5CFF', on) + '" stroke="#F4F6FB" stroke-width="' + (on > .5 ? 5 : 2) + '"/>' + svgT(300 + i * 240, 790, I[i], 70, '#F4F6FB') + svgT(300 + i * 240, 856, N[i], 30, '#F4F6FB'); if (i < 2) s += '<path d="M' + (400 + i * 240) + ' 790 h40" stroke="#F4F6FB" stroke-width="5"/><path d="M' + (430 + i * 240) + ' 780 l14 10 l-14 10" fill="#F4F6FB"/>'; }
  if (bl !== undefined) { s += '<rect x="200" y="950" width="680" height="16" rx="8" fill="#3A4060"/><rect x="200" y="950" width="' + (680 * f).toFixed(0) + '" height="16" rx="8" fill="#7C5CFF"/><circle cx="' + (200 + 680 * f).toFixed(0) + '" cy="958" r="20" fill="#F4F6FB"/>' + svgT(540, 1030, 'langsam überblenden', 30, '#F4F6FB'); }
  return s + '</g>'; }
WORLD.i33Wetter = function (sc, ev, t, lt) { const r = ev.blend === undefined ? 0 : cl(ev.blend / 3); const bg = fuse33(city33i(t, { tod: .3, rain: r }), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci33i(t, ev) + '</g>' + shade3(), slot(ev, [['zustand', 'Feste Zustände: klar, bewölkt, Regen'], ['blend', 'Langsam übergeblendet', 'hot']])); };
WMASC.i33Wetter = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi33, XFi33, ease(k)), lerp(GCi33, GFi33, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi33, GFi33], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Nasser Glanz ----------
WORLD.i33Glanz = function (sc, ev, t, lt) { const na = ev.nass, gl = ev.glanz, pf = ev.pfuetze; const wet = na === undefined ? 0 : ease(cl(na / 1.5)); let s = city33i(t, { tod: .85, rain: na === undefined ? 0 : .6, wet: wet });
  if (na !== undefined && pf === undefined) { const k = ease(cl(na / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(760 760)">' + cardZ(0, 0, 380, 200, ACi33) + '<rect x="-160" y="-60" width="140" height="90" rx="10" fill="#7A7A84"/>' + svgT(-90, 60, 'trocken', 24, '#F4F6FB') + '<rect x="20" y="-60" width="140" height="90" rx="10" fill="#1A1C26"/><path d="M40 -40 l40 50 M80 -50 l50 60" stroke="#BFE2FF" stroke-width="6" opacity="' + (gl === undefined ? .3 : .9) + '"/>' + svgT(90, 60, 'nass', 24, '#F4F6FB') + '</g>'; }
  if (pf !== undefined) s += '<g opacity="' + cl(pf / .5).toFixed(2) + '"><path d="M760 1560 v-50" stroke="#FFE14D" stroke-width="6"/>' + svgT(760, 1500, 'Spiegelung', 30, '#FFE14D') + '</g>';
  return W(s + shade3(), slot(ev, [['nass', 'Dunkler und glatter'], ['glanz', 'Glatt spiegelt mehr', 'hot'], ['pfuetze', 'Pfützen spiegeln Lichter']])); };
WMASC.i33Glanz = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.nass === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi33, XCi33, ease(k)), lerp(GFi33, GCi33, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCi33, GCi33], 1, { r: 3 * Math.sin(t * 2), mood: ev.glanz !== undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.i33Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(city33i(t, { tod: .9, rain: .4, wet: 1 }) + '<defs><linearGradient id="odi33" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odi33)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i33Out = (ev, t, lt) => stay3([XCi33, GCi33 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i33Hook', 'i33Uhr', 'i33Wetter', 'i33Glanz', 'i33Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#DCD4FF' }), sc, t, lt, ACi33); });
