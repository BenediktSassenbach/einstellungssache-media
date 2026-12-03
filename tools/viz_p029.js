// P029 "Warum beschlaegt deine Brille im Winter?" (Physik, Skript 4 mit Look-Regeln, Kostuem P1 Professor), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Wohnungsflur im Winter. Links die offene Haustuer mit Schneetreiben, rechts warmes Wohnzimmerlicht, Heizkoerper, Garderobe.
// Einstieg: Schalti kommt rein, seine Brille wird schlagartig weiss. Teil 1: Luft mit Dampfteilchen (warm viel, kalt wenig).
// Teil 2: Wissenschaftsmodus (die eine Lupe aufs Glas: Teilchen werden langsam und sammeln sich zu Troepfchen). Teil 3: neue Szene Badezimmer mit Spiegel.
// Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/P029.
var ACp29 = '#5CE1FF', STp29 = '#0B1020', XCp29 = 600, GCp29 = 1150, XFp29 = 220, GFp29 = 1537;
const mvp29 = (a, b, k) => lerp(a, b, ease(cl(k)));
// Brille auf Schaltis Gesicht (Gesicht rechts vom Koerper). fog 0..1
function specs29(x, y, fog) { let s = '<g transform="translate(' + x + ' ' + y + ')">'; [-34, 34].forEach(dx => { s += '<circle cx="' + dx + '" cy="0" r="30" fill="#DCEBFF" opacity="' + (.15 + .8 * cl(fog)).toFixed(2) + '"/><circle cx="' + dx + '" cy="0" r="30" fill="none" stroke="#1C2030" stroke-width="7"/>'; if (fog > .3) for (let i = 0; i < 6; i++) s += '<circle cx="' + (dx - 16 + 32 * rnd(i + 2900 + dx)).toFixed(0) + '" cy="' + (-16 + 32 * rnd(i + 2950 + dx)).toFixed(0) + '" r="3" fill="#fff" opacity="' + (fog * .8).toFixed(2) + '"/>'; }); return s + '<path d="M-4 -4 q4 -6 8 0" stroke="#1C2030" stroke-width="6" fill="none"/></g>'; }
var BGp29 = null;
function hall29(t, o) { o = o || {};
  if (!BGp29) { let b = '<defs><linearGradient id="hw29" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2A3A5C"/><stop offset=".55" stop-color="#5A4A44"/><stop offset="1" stop-color="#7A5A44"/></linearGradient><linearGradient id="hf29" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6444"/><stop offset="1" stop-color="#4A3428"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#hw29)"/>';
    // Ebene 1: offene Haustuer links mit Winternacht
    b += '<rect x="40" y="560" width="300" height="590" fill="#0E1A3A"/><rect x="40" y="980" width="300" height="170" fill="#DCE6FA"/><path d="M40 990 Q190 950 340 1000" fill="#F4F8FF"/>';
    for (let i = 0; i < 4; i++) b += '<path d="M' + (70 + i * 70) + ' 980 l-26 -70 h52 Z" fill="#2E5A4A" opacity=".8"/>';
    b += '<rect x="28" y="548" width="324" height="20" fill="#3A2A22"/><rect x="28" y="548" width="20" height="610" fill="#3A2A22"/><rect x="332" y="548" width="20" height="610" fill="#3A2A22"/>';
    b += '<path d="M352 560 L470 600 V1120 L352 1150 Z" fill="#6A4A34" stroke="' + STp29 + '" stroke-width="5"/><circle cx="450" cy="860" r="10" fill="#E8C060"/>';
    // Ebene 2: Wand rechts mit Bild, Garderobe, Heizkoerper unter dem Fenster
    b += '<rect x="560" y="600" width="200" height="150" rx="8" fill="#2A2030" stroke="#C9A060" stroke-width="10"/><path d="M580 730 l50 -70 l40 50 l30 -30 l40 50 Z" fill="#7CB342" opacity=".8"/><circle cx="720" cy="640" r="18" fill="#FFD27A"/>';
    b += '<rect x="820" y="580" width="16" height="560" fill="#3A2A22"/><circle cx="828" cy="640" r="14" fill="#3A2A22"/><path d="M780 650 h96" stroke="#3A2A22" stroke-width="10" stroke-linecap="round"/><path d="M790 660 q-30 140 10 300 h80 q30 -160 -10 -300 Z" fill="#3D6FB0" stroke="' + STp29 + '" stroke-width="5"/><path d="M850 660 q40 120 20 200" fill="none" stroke="#C0453A" stroke-width="22" stroke-linecap="round"/>';
    b += '<rect x="900" y="960" width="170" height="150" rx="10" fill="#E8E2D8" stroke="' + STp29 + '" stroke-width="5"/>'; for (let i = 0; i < 6; i++) b += '<rect x="' + (912 + i * 26) + '" y="972" width="16" height="126" rx="6" fill="#F8F4EC"/>';
    // Ebene 3: Holzboden mit Laeufer
    b += '<rect x="0" y="1150" width="1080" height="770" fill="url(#hf29)"/>'; for (let i = 0; i < 10; i++) b += '<path d="M' + (i * 130 - 200) + ' 1920 L' + (540 + (i * 130 - 740) * .4).toFixed(0) + ' 1150" stroke="#3A2820" stroke-width="3" opacity=".6"/>';
    b += '<path d="M260 1920 L460 1160 H760 L900 1920 Z" fill="#8A3A3A" opacity=".85"/><path d="M290 1900 L470 1180 H750 L870 1900" fill="none" stroke="#E8C060" stroke-width="6" opacity=".6" stroke-dasharray="20 14"/>';
    b += shadZ(170, 1560, 120, 20, .5) + '<path d="M90 1460 h160 l-20 100 h-120 Z" fill="#3A3A44" stroke="' + STp29 + '" stroke-width="5"/><path d="M110 1460 q60 -40 120 0" fill="#555" />';
    BGp29 = b; }
  let s = BGp29;
  // Schneetreiben in der Tuer, warmer Schein der Heizung, Dampf
  for (let i = 0; i < 26; i++) { const y = 570 + ((t * (60 + 40 * rnd(i + 3000)) + rnd(i + 3001) * 420) % 420), x = 50 + rnd(i + 3002) * 280 + 20 * Math.sin(t + i) + (y - 570) * .25 * (o.wind || 0); s += '<circle cx="' + Math.min(340, x).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (3 + 3 * rnd(i + 3003)).toFixed(1) + '" fill="#fff" opacity=".85"/>'; }
  s += '<g style="mix-blend-mode:screen">' + glowZ(985, 960, 260, '#FFB070', .35) + glowZ(980, 520, 380, '#FFD27A', .3) + '</g>';
  for (let i = 0; i < 3; i++) { const q = (t * .4 + i / 3) % 1; s += '<path d="M' + (930 + i * 50) + ' ' + (950 - 100 * q).toFixed(0) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="#FFE2B8" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + (.4 * (1 - q)).toFixed(2) + '"/>'; }
  return s; }
// Luftkasten mit Dampfteilchen: n Teilchen, Temperatur warm (1) oder kalt (0)
function air29(x, y, w, h, n, warm, t, lbl, col) { let s = cardZ(x, y, w, h, col); for (let i = 0; i < n; i++) { const sp = warm ? 1 : .35, px = x - w / 2 + 30 + ((rnd(i + 3100) * (w - 60) + t * 60 * sp * (rnd(i + 3101) - .5) * 4) % (w - 60) + (w - 60)) % (w - 60), py = y - h / 2 + 50 + ((rnd(i + 3102) * (h - 80) + t * 40 * sp * (rnd(i + 3103) - .5) * 4) % (h - 80) + (h - 80)) % (h - 80); s += '<circle cx="' + px.toFixed(0) + '" cy="' + py.toFixed(0) + '" r="9" fill="#9FD0FF"/><circle cx="' + (px - 3).toFixed(0) + '" cy="' + (py - 3).toFixed(0) + '" r="3" fill="#fff"/>'; } return s + svgT(x, y - h / 2 + 36, lbl, 32, col); }

// ---------- Einstieg ----------
WORLD.p29Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = hall29(t, { wind: 1 });
  const gk = ease(cl((lt - .9) / .3)); if (gk > 0) s += '<g transform="translate(' + (XCp29 + 40) + ' ' + (880 - 40 * (1 - gk)) + ') scale(' + (2.2 * gk).toFixed(2) + ')">' + specs29(0, 0, cl((lt - 1.1) / .25) * (lo === undefined ? 1 : 1 - .5 * cl(lo / 2))) + '</g>';
  const pop = lt > 1.1 && lt < 1.6 ? 1 : 0; if (pop) s += '<g transform="translate(' + (XCp29 + 300) + ' 760) rotate(6)"><rect x="-110" y="-44" width="220" height="80" rx="14" fill="#F4F8FF" stroke="' + STp29 + '" stroke-width="5"/>' + svgT(0, 12, 'PFFF!', 44, STp29) + '</g>';
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(900 760)"><rect x="-90" y="-110" width="180" height="200" rx="14" fill="#BFE2FF" stroke="' + STp29 + '" stroke-width="6"/><rect x="-70" y="-90" width="140" height="160" rx="10" fill="#DCEBFF"/>' + svgT(0, 120, 'Spiegel?', 30, '#F4F6FB') + '</g>'; }
  return W(s + shade3()); };
WMASC.p29Hook = (ev, t, lt) => { const fr = ev.frage, lo = ev.loop; const x = mvp29(260, XCp29, lt / 1.1);
  if (lt < 1.1) return stay3([x, GCp29 - 14 * Math.abs(Math.sin(t * 9))], 1, { r: 4 * Math.sin(t * 9), mood: 'happy' });
  const j = lt < 1.6 ? Math.sin(Math.PI * cl((lt - 1.1) / .5)) : 0; return stay3([XCp29, GCp29 - 30 * j], 1, { r: -8 * j, mood: lo !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Wasser in der Luft ----------
WORLD.p29Luft = function (sc, ev, t, lt) { const da = ev.dampf, wa = ev.warm, ka = ev.kalt; let s = hall29(t);
  if (da !== undefined && wa === undefined) { const k = ease(cl(da / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + air29(720, 880, 380, 340, 10, 1, t, 'Luft im Flur', '#9FD0FF') + '</g>'; }
  if (wa !== undefined) { const k = ease(cl(wa / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + air29(780, 880, 320, 340, 18, 1, t, 'warm: viel Dampf', '#FFB070') + '</g>'; }
  if (ka !== undefined) { const k = ease(cl(ka / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + air29(300, 880, 300, 340, 4, 0, t, 'kalt: wenig', '#9FD0FF') + '</g>'; }
  return W(s + shade3(), slot(ev, [['dampf', 'Unsichtbarer Wasserdampf'], ['warm', 'Warme Luft: viel Dampf', 'hot'], ['kalt', 'Kalte Luft: wenig']])); };
WMASC.p29Luft = (ev, t, lt) => stay3([XCp29, GCp29], 1, { r: 3 * Math.sin(t * 2), mood: ev.kalt !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Das kalte Glas (Wissenschaftsmodus, die eine Lupe) ----------
function glass29(t, ev) { const ku = ev.kuehl, tr = ev.tropfen; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0E1430"/>';
  s += '<rect x="120" y="-320" width="200" height="640" fill="#BFE2FF" opacity=".35"/><rect x="120" y="-320" width="12" height="640" fill="#DCEBFF"/>' + svgT(220, -260, 'kaltes Glas', 28, '#DCEBFF');
  const c = ku === undefined ? 0 : cl(ku / 2);
  for (let i = 0; i < 16; i++) { const sp = 1 - .8 * c * (rnd(i + 3200) > .3 ? 1 : 0), px = -280 + ((rnd(i + 3201) * 380 + t * 120 * sp * (rnd(i + 3202) - .5) * 3) % 380 + 380) % 380, py = -260 + ((rnd(i + 3203) * 520 + t * 90 * sp * (rnd(i + 3204) - .5) * 3) % 520 + 520) % 520;
    const tx = 110, ty = -200 + (i % 8) * 56, g = tr === undefined ? cl(c * 1.4 - .3) * (i < 8 ? 1 : 0) : (i < 12 ? 1 : 0); const x = lerp(px, tx, ease(g)), y = lerp(py, ty, ease(g)); s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (g > .9 ? 16 : 9) + '" fill="#9FD0FF"/><circle cx="' + (x - 4).toFixed(0) + '" cy="' + (y - 4).toFixed(0) + '" r="3" fill="#fff"/>'; }
  if (tr !== undefined) s += svgT(-80, 270, 'Tröpfchen', 34, '#7CF29A');
  return s; }
WORLD.p29Glas = function (sc, ev, t, lt) { const bg = fuse33(hall29(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.kaltglas === undefined ? 0 : ease(cl(ev.kaltglas / .5)); if (k > 0) g = lupeH(540, 860, 230, glass29(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['kaltglas', 'Brille: draußen kalt geworden'], ['kuehl', 'Dampf passt nicht mehr hinein', 'hot'], ['tropfen', 'Kondensation']])); };
WMASC.p29Glas = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCp29, XFp29, ease(k)), lerp(GCp29, GFp29, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFp29, GFp29], 1, { r: 2 * Math.sin(t * 2), mood: ev.tropfen !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Der Badspiegel (neue Szene) ----------
var BBp29 = null;
function bath29(t, fog) { if (!BBp29) { let b = '<rect width="1080" height="1920" fill="#2C4A5A"/>'; for (let r = 0; r < 12; r++) for (let c = 0; c < 9; c++) b += '<rect x="' + (c * 124 - 10) + '" y="' + (540 + r * 70) + '" width="120" height="66" fill="' + ((r + c) % 2 ? '#3E6878' : '#386070') + '"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#22343E"/>'; for (let i = 0; i < 9; i++) b += '<path d="M0 ' + (1170 + i * i * 9) + ' H1080" stroke="#2E4652" stroke-width="3"/>';
    b += shadZ(560, 1160, 260, 24, .5) + '<rect x="360" y="980" width="400" height="140" rx="20" fill="#F4F6FB" stroke="' + STp29 + '" stroke-width="6"/><ellipse cx="560" cy="1000" rx="150" ry="24" fill="#C9D8E8"/><rect x="545" y="930" width="30" height="60" rx="10" fill="#C9CFDB" stroke="' + STp29 + '" stroke-width="5"/>';
    b += '<rect x="880" y="560" width="200" height="600" fill="#6AA8C8" opacity=".5"/><path d="M880 560 V1160" stroke="#C9CFDB" stroke-width="10"/>';
    b += '<rect x="80" y="1300" width="220" height="40" rx="10" fill="#E86A6A"/><rect x="60" y="1340" width="260" height="140" rx="14" fill="#F4F6FB" stroke="' + STp29 + '" stroke-width="5"/>';
    BBp29 = b; }
  let s = BBp29 + '<rect x="380" y="560" width="360" height="360" rx="20" fill="#9FC8E0" stroke="#C9CFDB" stroke-width="14"/><path d="M420 600 l60 0 l-60 60 Z" fill="#fff" opacity=".35"/>';
  s += '<rect x="387" y="567" width="346" height="346" rx="14" fill="#F4F8FF" opacity="' + (.85 * cl(fog)).toFixed(2) + '"/>';
  if (fog > .2) for (let i = 0; i < 30; i++) s += '<circle cx="' + (400 + rnd(i + 3300) * 320).toFixed(0) + '" cy="' + (580 + rnd(i + 3301) * 320).toFixed(0) + '" r="' + (3 + 4 * rnd(i + 3302)).toFixed(1) + '" fill="#fff" opacity="' + (.7 * fog).toFixed(2) + '"/>';
  for (let i = 0; i < 4; i++) { const q = (t * .3 + i / 4) % 1; s += '<path d="M' + (920 + i * 40) + ' ' + (1100 - 400 * q).toFixed(0) + ' q16 -24 0 -48 q-16 -24 0 -48" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="' + (.35 * (1 - q) * cl(fog * 2)).toFixed(2) + '"/>'; }
  return s; }
WORLD.p29Bad = function (sc, ev, t, lt) { const du = ev.dusche, sp = ev.spiegel, we = ev.weg; const fog = du === undefined ? 0 : we === undefined ? cl((du - .3) / 2.5) : 1 - cl((we - .3) / 2);
  let s = bath29(t, fog); if (we !== undefined) s += '<g style="mix-blend-mode:screen">' + glowZ(560, 740, 240, '#FFB070', .3 * cl(we / .5)) + '</g>';
  return W(s + shade3(), slot(ev, [['dusche', 'Warme, feuchte Luft'], ['spiegel', 'Kühler Spiegel beschlägt', 'hot'], ['weg', 'Warmes Glas: Tropfen verdunsten']])); };
WMASC.p29Bad = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.dusche === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp29, 800, ease(k)), lerp(GFp29, GCp29, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([800, GCp29], 1, { r: 3 * Math.sin(t * 2), mood: ev.spiegel !== undefined && ev.weg === undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.p29Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(hall29(t) + '<defs><linearGradient id="od29" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od29)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p29Out = (ev, t, lt) => stay3([XCp29, GCp29 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p29Hook', 'p29Luft', 'p29Glas', 'p29Bad', 'p29Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2B8' }), sc, t, lt, ACp29); });
