// P011 "Wie macht Noise Cancelling Laerm leise?" (Physik, Skript 4 mit Look-Regeln, Kostuem P1 Professor), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Stadtbus bei Nacht von innen (Sitzreihen, Haltestangen, Fenster mit vorbeiziehenden Lichtern, Motor-Brummen hinten rechts).
// Einstieg: Brumm-Wellen schuetteln Schalti, Kopfhoerer schweben auf seinen Kopf, die Wellen vor ihm werden flach.
// Teil 1: die eine Lupe auf die Kopfhoerer-Muschel (Mikrofon, Chip, Gegenwelle). Teil 2: Wissenschaftsmodus (Berg trifft Tal, Summe flach).
// Teil 3: tiefes Brummen wird geloescht, die hohe Stimme kommt durch, das Polster daempft sie. Nutzt lupeH, slot, stay3, look3, cardZ, glowZ.
var ACp11 = '#5CE1FF', STp11 = '#0B1020', XCp11 = 720, GCp11 = 1150, XFp11 = 220, GFp11 = 1537;
const mvp11 = (a, b, k) => lerp(a, b, ease(cl(k)));

var BGp11 = null;
function bus11(t, o) { o = o || {};
  if (!BGp11) { let b = '<defs><linearGradient id="bw11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2140"/><stop offset="1" stop-color="#262E54"/></linearGradient><linearGradient id="bf11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4168"/><stop offset="1" stop-color="#1A1F3A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#bw11)"/>';
    // Decke mit Leuchtband
    b += '<rect x="0" y="0" width="1080" height="560" fill="#141A34"/><rect x="0" y="540" width="1080" height="18" fill="#2E3660"/>';
    // Fensterband (Ebene 1: Stadt draussen wird im Lauf gezeichnet)
    b += '<rect x="0" y="600" width="1080" height="330" fill="#070A1C"/>';
    BGp11 = b; }
  let s = BGp11;
  // Stadt zieht vorbei: Lichter und Haeuserkanten
  const sh = (t * 160) % 1200;
  for (let i = 0; i < 14; i++) { const x = ((i * 130 - sh) % 1300 + 1300) % 1300 - 110, h = 80 + 140 * rnd(i + 1100); s += '<rect x="' + x.toFixed(0) + '" y="' + (930 - h).toFixed(0) + '" width="110" height="' + h.toFixed(0) + '" fill="#14183A"/>';
    for (let r = 0; r < 4; r++) if (rnd(i * 7 + r) > .4) s += '<rect x="' + (x + 20 + 40 * (r % 2)).toFixed(0) + '" y="' + (930 - h + 20 + 34 * r).toFixed(0) + '" width="22" height="18" rx="3" fill="' + (rnd(i + r) > .3 ? '#FFD27A' : '#9FD0FF') + '" opacity=".8"/>'; }
  for (let i = 0; i < 6; i++) { const x = ((i * 220 - (t * 420) % 1320) % 1320 + 1320) % 1320 - 120; s += '<g style="mix-blend-mode:screen">' + glowZ(x, 760, 60, i % 2 ? '#FFB86A' : '#FF6B6B', .5) + '</g>'; }
  // Fensterrahmen, Spiegelung, Holme
  s += '<rect x="0" y="600" width="1080" height="330" fill="#9FD0FF" opacity=".05"/>';
  for (let i = 0; i < 4; i++) s += '<rect x="' + (i * 360 - 12) + '" y="590" width="24" height="350" fill="#3A4270"/>';
  s += '<rect x="0" y="588" width="1080" height="14" fill="#4A5288"/><rect x="0" y="928" width="1080" height="16" fill="#4A5288"/>';
  // Ebene 2: Sitzreihen in Blau, Haltestangen gelb
  for (let i = 0; i < 3; i++) { const x = 60 + i * 340; s += shadZ(x + 110, 1150, 140, 18, .45) + '<rect x="' + x + '" y="900" width="220" height="200" rx="26" fill="#2B5DAA" stroke="' + STp11 + '" stroke-width="5"/><rect x="' + (x + 12) + '" y="912" width="196" height="40" rx="14" fill="#3D74C8"/><rect x="' + (x - 6) + '" y="1060" width="232" height="70" rx="18" fill="#22498A" stroke="' + STp11 + '" stroke-width="5"/>'; }
  [40, 1040].forEach(x => { s += '<rect x="' + (x - 8) + '" y="560" width="16" height="660" rx="8" fill="#F2C230"/><rect x="' + (x - 8) + '" y="560" width="5" height="660" fill="#FFE68A"/>'; });
  s += '<rect x="0" y="582" width="1080" height="12" rx="6" fill="#F2C230"/>';
  // Ebene 3: Boden mit Riffelung
  s += '<rect x="0" y="1150" width="1080" height="770" fill="url(#bf11)"/>'; for (let i = 0; i < 9; i++) s += '<path d="M0 ' + (1170 + i * i * 9) + ' H1080" stroke="#2A3058" stroke-width="3" opacity=".7"/>';
  s += '<rect x="0" y="1146" width="1080" height="8" fill="#5A6298" opacity=".7"/>';
  // Vordergrund: Leuchtstreifen im Gang, Rucksack, Lehnen der vorderen Sitzreihe am unteren Rand
  s += '<rect x="380" y="1150" width="320" height="770" fill="#2E3562" opacity=".5"/><path d="M380 1150 L300 1920 M700 1150 L780 1920" stroke="#5CE1FF" stroke-width="4" opacity=".35"/>';
  for (let i = 0; i < 6; i++) { const y = 1200 + i * i * 22; s += '<rect x="' + (530 - 6 - i * 2) + '" y="' + y + '" width="' + (12 + i * 4) + '" height="' + (6 + i) + '" rx="3" fill="#5CE1FF" opacity="' + (.5 + .3 * Math.sin(t * 2 + i)).toFixed(2) + '"/>'; }
  s += shadZ(920, 1500, 110, 18, .5) + '<rect x="840" y="1330" width="160" height="170" rx="40" fill="#C0453A" stroke="' + STp11 + '" stroke-width="6"/><rect x="866" y="1400" width="108" height="70" rx="16" fill="#9A3028" stroke="' + STp11 + '" stroke-width="5"/><path d="M880 1330 q40 -60 80 0" fill="none" stroke="' + STp11 + '" stroke-width="10"/><rect x="900" y="1414" width="40" height="8" rx="4" fill="#F2C230"/>';
  [[-60, 1700], [700, 1710]].forEach(([x, y]) => { s += '<rect x="' + x + '" y="' + y + '" width="440" height="300" rx="50" fill="#21457F" stroke="' + STp11 + '" stroke-width="6"/><rect x="' + (x + 20) + '" y="' + (y + 18) + '" width="400" height="50" rx="20" fill="#2F5FA8"/><path d="M' + (x + 140) + ' ' + y + ' q80 -70 160 0" fill="none" stroke="#C9CFDB" stroke-width="14" stroke-linecap="round"/>'; });
  // Deckenlicht
  s += '<g style="mix-blend-mode:screen">' + glowZ(540, 548, 420, '#BFE2FF', .25) + '</g><rect x="140" y="544" width="800" height="10" rx="5" fill="#DFF0FF"/>';
  // Motor hinten rechts: Brumm-Ringe (o.hum 0..1, o.flat 0..1 = vor Schalti geloescht)
  if (o.hum > 0) for (let i = 0; i < 5; i++) { const c = ((t * .9 + i / 5) % 1), r = 80 + 900 * c, op = o.hum * .55 * (1 - c); s += '<circle cx="1120" cy="1080" r="' + r.toFixed(0) + '" fill="none" stroke="#FF9A3C" stroke-width="' + (10 - 6 * c).toFixed(1) + '" stroke-dasharray="' + (o.flat > 0 && r > 380 ? '4 40' : '0') + '" opacity="' + (op * (r > 380 ? 1 - .9 * cl(o.flat) : 1)).toFixed(2) + '"/>'; }
  return s; }
// Kopfhoerer (Buegel und zwei Muscheln), Mitte des Kopfes x,y, k 0..1
function phones11(x, y, k, s) { if (!(k > 0)) return ''; s = s || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + cl(k * 2).toFixed(2) + '"><path d="M-78 10 Q-80 -96 0 -100 Q80 -96 78 10" fill="none" stroke="#1C2030" stroke-width="16" stroke-linecap="round"/><path d="M-78 10 Q-80 -96 0 -100 Q80 -96 78 10" fill="none" stroke="#5CE1FF" stroke-width="4" opacity=".7"/><rect x="-104" y="-20" width="40" height="70" rx="16" fill="#1C2030" stroke="#5CE1FF" stroke-width="5"/><rect x="64" y="-20" width="40" height="70" rx="16" fill="#1C2030" stroke="#5CE1FF" stroke-width="5"/></g>'; }
// Welle als Pfad: Mitte y, Amplitude a, Wellenlaenge wl, Phase ph, Bereich x0..x1
function wave11(x0, x1, y, a, wl, ph, col, w, op) { let d = ''; for (let x = x0; x <= x1; x += 6) d += (x === x0 ? 'M' : 'L') + x + ' ' + (y + a * Math.sin((x - x0) / wl * Math.PI * 2 + ph)).toFixed(1) + ' '; return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 8) + '" stroke-linecap="round" opacity="' + (op === undefined ? 1 : op).toFixed(2) + '"/>'; }

// ---------- Einstieg ----------
WORLD.p11Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const on = cl((lt - 1.6) / .6);
  let s = bus11(t, { hum: 1, flat: on });
  s += phones11(mvp11(XCp11 + 260, XCp11, (lt - 1.2) / .6), mvp11(700, GCp11 - 112, (lt - 1.2) / .6), cl((lt - 1.1) / .3));
  if (lt < 1.6) s += '<g transform="translate(' + (XCp11 - 220) + ' 860) rotate(-6)"><rect x="-120" y="-44" width="240" height="78" rx="14" fill="#FF9A3C" stroke="' + STp11 + '" stroke-width="5"/>' + svgT(0, 12, 'BRUMMM', 40, STp11) + '</g>';
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(330 820)"><rect x="-110" y="-60" width="220" height="100" rx="30" fill="#F4F6FB" stroke="' + STp11 + '" stroke-width="5"/><path d="M-30 40 l-20 34 l50 -34 Z" fill="#F4F6FB" stroke="' + STp11 + '" stroke-width="5"/>' + svgT(0, 8, 'Hallo?', 44, STp11) + '</g>'; }
  return W(s + shade3()); };
WMASC.p11Hook = (ev, t, lt) => { const fr = ev.frage, lo = ev.loop;
  if (lt < 1.6) { const j = Math.sin(t * 40) * (1 - cl((lt - 1.2) / .4)); return stay3([XCp11 + 8 * j, GCp11 - 4 * Math.abs(j)], 1, { r: 4 * j, mood: 'shock' }); }
  if (lo !== undefined) return stay3([XCp11, GCp11], 1, { r: -6, mood: 'happy' });
  return stay3([XCp11, GCp11], 1, { r: 3 * Math.sin(t * 2), mood: fr !== undefined ? 'shock' : 'cool' }); };

// ---------- Teil 1: Mikrofone lauschen (die eine Lupe) ----------
function cup11(t, ev) { const ch = ev.chip; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0E1430"/>' + glowZ(0, 0, 260, '#5CE1FF', .25);
  s += '<rect x="-120" y="-190" width="240" height="380" rx="90" fill="#1C2030" stroke="#5CE1FF" stroke-width="6"/><rect x="-80" y="-150" width="160" height="300" rx="70" fill="#2A3050"/>';
  for (let i = 0; i < 5; i++) s += '<circle cx="' + (-60 + i * 30) + '" cy="-210" r="7" fill="#5CE1FF"/>';
  s += svgT(0, -240, 'Mikrofon', 30, '#BFE2FF');
  s += wave11(-300, -130, -40, 34, 70, -t * 8, '#FF9A3C', 7);
  if (ch !== undefined) { const k = ease(cl(ch / .5)); s += '<g opacity="' + k.toFixed(2) + '"><rect x="-56" y="-40" width="112" height="80" rx="10" fill="#0B1020" stroke="#7CF29A" stroke-width="5"/>'; for (let i = 0; i < 4; i++) s += '<rect x="' + (-46 + i * 26) + '" y="-56" width="8" height="16" fill="#7CF29A"/><rect x="' + (-46 + i * 26) + '" y="40" width="8" height="16" fill="#7CF29A"/>'; s += svgT(0, 12, 'Chip', 30, '#7CF29A') + wave11(130, 300, -40, -34 * k, 70, -t * 8, '#5CE1FF', 7) + svgT(215, 40, 'Gegenwelle', 26, '#5CE1FF') + '</g>'; }
  return s; }
WORLD.p11Mik = function (sc, ev, t, lt) { const mi = ev.mik; let s = bus11(t, { hum: .7, flat: 1 }) + phones11(XCp11, GCp11 - 112, 1);
  const k = mi === undefined ? 0 : ease(cl((mi - .2) / .5)); if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(430, 820, 200, cup11(t, ev), k);
  return W(s + shade3(), slot(ev, [['mik', 'Mikrofone außen'], ['lauschen', 'Sie hören den Lärm'], ['chip', 'Chip rechnet Gegenwelle', 'hot']])); };
WMASC.p11Mik = (ev, t, lt) => stay3([XCp11 + 30, GCp11], 1, { r: 3 * Math.sin(t * 2), mood: ev.chip !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Welle loescht Welle (Wissenschaftsmodus) ----------
function sci11(t, ev) { const ge = ev.gegen, we = ev.weg, na = ev.name; let s = ''; if (ge === undefined) return s;
  const k = ease(cl(ge / .5)), m = we === undefined ? 0 : ease(cl(we / 1)); s += cardZ(540, 870, 860, 520, ACp11, k);
  s += '<g opacity="' + k.toFixed(2) + '">' + svgT(150, 690, 'Lärm', 34, '#FF9A3C', 'start') + wave11(140, 940, 740, 50 * (1 - .4 * m), 260, -t * 5, '#FF9A3C', 8) + svgT(150, 830, 'Gegenwelle', 34, '#5CE1FF', 'start') + wave11(140, 940, 880, -50 * (1 - .4 * m), 260, -t * 5, '#5CE1FF', 8);
  const ys = 1010; s += svgT(150, 960, 'zusammen', 34, '#F4F6FB', 'start') + wave11(140, 940, ys, 50 * (1 - m) * .9 + 4, 260, -t * 5, '#F4F6FB', 8);
  // Berg- und Tal-Marker
  if (m < .5) { const x = 140 + 65 + 260 * ((-(-t * 5) / (Math.PI * 2)) % 1); }
  if (na !== undefined) s += svgT(540, 1100, 'destruktive Interferenz', 36, '#7CF29A');
  return s + '</g>'; }
WORLD.p11Welle = function (sc, ev, t, lt) { const bg = fuse33(bus11(t, { hum: .7, flat: 1 }) + phones11(XCp11, GCp11 - 112, 1), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci11(t, ev) + '</g>' + shade3(), slot(ev, [['gegen', 'Berg trifft Tal'], ['weg', 'Heben sich großteils auf', 'hot'], ['name', 'Destruktive Interferenz']])); };
WMASC.p11Welle = (ev, t, lt) => { if (ev.gegen !== undefined) { const j = ev.weg !== undefined ? Math.sin(Math.PI * cl(ev.weg / .6)) : 0; return stay3([XFp11, GFp11 - 24 * j], 1, { r: -6 * j, mood: j > .2 ? 'shock' : 'happy' }); }
  const k = cl(lt / .35); return stay3([lerp(XCp11, XFp11, ease(k)), lerp(GCp11, GFp11, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); };

// ---------- Teil 3: Tief geht, hoch bleibt ----------
WORLD.p11Tief = function (sc, ev, t, lt) { const ti = ev.tief, ho = ev.hoch, po = ev.polster; let s = bus11(t, { hum: .6, flat: 1 }) + phones11(XCp11, GCp11 - 112, 1);
  if (ti !== undefined) { const k = ease(cl(ti / .5)), f = cl((ti - .6) / 1.2); s += '<g transform="translate(20 120) scale(.96)">' + cardZ(540, 760, 900, 300, '#FF9A3C', k) + '<g opacity="' + k.toFixed(2) + '">' + svgT(140, 660, 'Tiefes Brummen', 34, '#FF9A3C', 'start') + wave11(140, 940, 770, 60 * (1 - .9 * f), 360, -t * 4, '#FF9A3C', 9) + (f > .8 ? svgT(800, 660, 'fast weg', 34, '#7CF29A') : '') + '</g></g>'; }
  if (ho !== undefined) { const k = ease(cl(ho / .5)); s += '<g transform="translate(20 120) scale(.96)">' + '<g opacity="' + k.toFixed(2) + '">' + svgT(140, 860, 'Stimme: hoch und wechselnd', 34, '#F4F6FB', 'start') + wave11(140, 940, 940, 34 * Math.sin(t * 3) + 10, 58, -t * 14, '#F4F6FB', 6) + '</g></g>'; }
  if (po !== undefined) { const k = ease(cl(po / .5)); s += lupeH(330, 860, 140, '<rect x="-200" y="-200" width="400" height="400" fill="#0E1430"/><ellipse cx="0" cy="0" rx="90" ry="120" fill="#3A3F5C" stroke="#5CE1FF" stroke-width="6"/><ellipse cx="0" cy="0" rx="60" ry="88" fill="#1C2030"/>' + wave11(-190, -90, 0, 24, 30, -t * 14, '#F4F6FB', 5) + wave11(90, 190, 0, 8, 30, -t * 14, '#F4F6FB', 5, .7) + svgT(0, 170, 'Polster', 32, '#BFE2FF'), k, XCp11 - 90, GCp11 - 112); }
  return W(s + shade3(), slot(ev, [['tief', 'Tief und gleichmäßig: am besten'], ['hoch', 'Stimmen: schwerer', 'hot'], ['polster', 'Polster dämpfen']])); };
WMASC.p11Tief = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.tief === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp11, XCp11, ease(k)), lerp(GFp11, GCp11, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCp11, GCp11], 1, { r: 3 * Math.sin(t * 2), mood: ev.hoch !== undefined && ev.polster === undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.p11Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(bus11(t, { hum: .5, flat: 1 }) + phones11(XCp11, GCp11 - 112, 1) + '<defs><linearGradient id="od11" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od11)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p11Out = (ev, t, lt) => stay3([XCp11, GCp11 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p11Hook', 'p11Mik', 'p11Welle', 'p11Tief', 'p11Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#BFE2FF' }), sc, t, lt, ACp11); });
