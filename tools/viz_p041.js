// P041 "Warum funktioniert dein Touchscreen mit Handschuhen nicht?" (Physik, Skript 4, Kostuem Unter Strom), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: verschneite Bushaltestelle am Tag mit Haltestellenhaeuschen, Fahrplan, Schnee. Einstieg: Handschuh tippt aufs Handy, nichts passiert.
// Teil 1: Handy im Schnitt, Gitter aus Leiterbahnen, Feld darueber. Teil 2: Wissenschaftsmodus, die eine Lupe: Finger veraendert das Feld.
// Teil 3: Handschuh (Wolle, Luft) gegen Touch-Handschuh mit leitenden Faeden. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/P041.
var ACp41 = '#5CE1FF', STp41 = '#0B1020', XCp41 = 600, GCp41 = 1150, XFp41 = 220, GFp41 = 1537;
var BGp41 = null;
function stop41(t) {
  if (!BGp41) { let b = '<defs><linearGradient id="sk41" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A8AB8"/><stop offset="1" stop-color="#C9D8EE"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk41)"/>';
    for (let i = 0; i < 6; i++) b += '<path d="M' + (i * 200 - 40) + ' 980 l90 -160 l90 160 Z" fill="#8AA0BC"/><path d="M' + (i * 200 + 20) + ' 873 l30 -53 l30 53 Z" fill="#F4F8FF"/>';
    b += '<rect x="0" y="980" width="1080" height="170" fill="#E6ECF6"/>';
    // Haltestellenhaeuschen hinten links, Fahrplan, Schild
    b += '<rect x="40" y="700" width="420" height="20" rx="6" fill="#3A4A6A"/><rect x="40" y="700" width="18" height="450" fill="#3A4A6A"/><rect x="442" y="700" width="18" height="450" fill="#3A4A6A"/><rect x="60" y="720" width="380" height="330" fill="#BFE2FF" opacity=".35"/><path d="M40 700 Q250 660 460 700" fill="#F4F8FF"/>';
    b += '<rect x="90" y="760" width="120" height="160" rx="8" fill="#F4F6FB" stroke="' + STp41 + '" stroke-width="4"/>'; for (let i = 0; i < 6; i++) b += '<rect x="104" y="' + (780 + i * 22) + '" width="' + (60 + 30 * rnd(i + 4100)).toFixed(0) + '" height="8" rx="4" fill="#9FB0D0"/>';
    b += '<rect x="1004" y="760" width="12" height="390" fill="#3A4A6A"/><circle cx="1010" cy="740" r="40" fill="#FFD24A" stroke="' + STp41 + '" stroke-width="5"/>' + svgT(1010, 756, 'H', 44, '#1B7A3A');
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#C9D4E6"/><path d="M0 1150 Q540 1130 1080 1150 V1190 Q540 1170 0 1190 Z" fill="#F4F8FF"/>'; for (let i = 0; i < 9; i++) b += '<ellipse cx="' + (60 + i * 130) + '" cy="' + (1300 + 90 * rnd(i + 4110)).toFixed(0) + '" rx="60" ry="10" fill="#F4F8FF" opacity=".7"/>';
    b += shadZ(860, 1160, 90, 14, .4) + '<rect x="800" y="1040" width="120" height="110" rx="10" fill="#5A6A8A" stroke="' + STp41 + '" stroke-width="5"/><path d="M800 1040 q60 -30 120 0" fill="#F4F8FF"/>';
    BGp41 = b; }
  let s = BGp41; for (let i = 0; i < 24; i++) { const y = 480 + ((t * (50 + 30 * rnd(i + 4120)) + rnd(i + 4121) * 1300) % 1300), x = (rnd(i + 4122) * 1080 + 26 * Math.sin(t + i)) % 1080; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (3 + 3 * rnd(i + 4123)).toFixed(1) + '" fill="#fff" opacity=".85"/>'; }
  return s; }
// Handy von vorn, Hand mit Handschuh (glove 0..1) tippt
function phone41(x, y, s, tap, ok) { let o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-90" y="-170" width="180" height="340" rx="28" fill="#1C2030" stroke="' + STp41 + '" stroke-width="6"/><rect x="-78" y="-150" width="156" height="300" rx="16" fill="' + (ok ? '#7CF29A' : '#2A3A6A') + '"/>';
  for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) o += '<rect x="' + (-62 + i * 44) + '" y="' + (-130 + k * 50) + '" width="32" height="32" rx="8" fill="#F4F6FB" opacity=".5"/>';
  return o + '</g>'; }
const glove41 = (x, y, s, col) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-30 0 q0 -70 30 -70 q30 0 30 70 v80 h70 q20 0 20 30 v90 h-170 v-120 Z" fill="' + (col || '#C0453A') + '" stroke="' + STp41 + '" stroke-width="6"/><path d="M-60 200 h190" stroke="#F4F6FB" stroke-width="16"/></g>';

// ---------- Einstieg ----------
WORLD.p41Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; let s = stop41(t);
  const tp = 8 * Math.abs(Math.sin(t * 5)); s += phone41(800, 830, 1, 0, 0) + glove41(800, 680 + tp, .9);
  if (fe !== undefined && lo === undefined) { const q = back(cl((fe - 1.2) / .4)); s += '<g transform="translate(960 640) scale(' + q.toFixed(2) + ')"><circle r="46" fill="#FF6B6B" stroke="' + STp41 + '" stroke-width="5"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>'; }
  if (lo !== undefined) { const q = cl(lo / .4); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(340, 760, 340, 120, '#C9CFDB') + svgT(340, 742, 'Touch-Handschuh?', 30, '#F4F6FB') + svgT(340, 790, 'was steckt drin', 26, '#9FB0D0') + '</g>'; }
  return W(s + shade3()); };
WMASC.p41Hook = (ev, t, lt) => stay3([XCp41 - 140, GCp41], 1, { r: 3 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'shock' });

// ---------- Teil 1: Ein Netz aus Strom ----------
WORLD.p41Gitter = function (sc, ev, t, lt) { const gi = ev.gitter, fe = ev.feld, me = ev.mess; let s = stop41(t);
  const k = gi === undefined ? 0 : ease(cl(gi / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 870, 680, 520, ACp41) + '<rect x="280" y="820" width="560" height="40" rx="8" fill="#BFE2FF" opacity=".5"/>' + svgT(560, 800, 'Glas', 26, '#BFE2FF');
    for (let i = 0; i < 9; i++) s += '<rect x="' + (300 + i * 62) + '" y="880" width="30" height="16" rx="4" fill="#5CE1FF"/>'; s += svgT(560, 940, 'Gitter aus Leiterbahnen', 28, '#5CE1FF') + '<rect x="280" y="960" width="560" height="60" rx="8" fill="#2A3A6A"/>' + svgT(560, 998, 'Display', 24, '#9FB0D0');
    if (fe !== undefined) { const q = cl(fe / .6); for (let i = 0; i < 9; i++) s += '<path d="M' + (315 + i * 62) + ' 880 q0 ' + (-60 - 6 * Math.sin(t * 3 + i)).toFixed(0) + ' 30 0" stroke="#7CF29A" stroke-width="4" fill="none" opacity="' + (q * .8).toFixed(2) + '"/>'; s += svgT(560, 700, 'schwaches Feld', 28, '#7CF29A'); }
    if (me !== undefined) { const sc2 = (t * 1.5) % 1; s += '<rect x="' + (290 + 540 * sc2).toFixed(0) + '" y="870" width="10" height="40" fill="#FFE68A" opacity=".9"/>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['gitter', 'Gitter unter dem Glas'], ['feld', 'Schwaches Feld darüber'], ['mess', 'Handy misst Änderungen', 'hot']])); };
WMASC.p41Gitter = (ev, t, lt) => BIG3();

// ---------- Teil 2: Dein Finger leitet (Wissenschaftsmodus, die eine Lupe) ----------
function finger41(t, ev) { const ha = ev.haut, be = ev.beruehr, na = ev.name; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/><rect x="-320" y="100" width="640" height="40" fill="#BFE2FF" opacity=".45"/>';
  for (let i = 0; i < 9; i++) s += '<rect x="' + (-300 + i * 70) + '" y="150" width="34" height="16" rx="4" fill="#5CE1FF"/>';
  const dy = be === undefined ? -120 : lerp(-120, 0, ease(cl(be / .6)));
  for (let i = 0; i < 9; i++) { const cx = -283 + i * 70, near = Math.abs(cx) < 120 && be !== undefined; s += '<path d="M' + cx + ' 150 q' + (near ? (-cx * .3).toFixed(0) : 0) + ' ' + (near ? -90 : -60) + ' 34 0" stroke="' + (near ? '#FFE68A' : '#7CF29A') + '" stroke-width="5" fill="none"/>'; }
  s += '<path d="M-70 ' + (dy - 260) + ' V' + (dy + 40) + ' q0 60 70 60 q70 0 70 -60 V' + (dy - 260) + ' Z" fill="#F2C49A" stroke="' + STp41 + '" stroke-width="6"/>';
  if (ha !== undefined) { for (let i = 0; i < 6; i++) { const y = dy - 220 + ((t * 80 + i * 50) % 260); s += '<circle cx="' + (-30 + 60 * rnd(i + 4130)).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="7" fill="#5CE1FF" opacity=".8"/>'; } s += svgT(0, -270, 'salzhaltiges Wasser leitet', 26, '#5CE1FF'); }
  if (na !== undefined) s += '<rect x="-160" y="210" width="320" height="64" rx="16" fill="#7CF29A"/>' + svgT(0, 254, 'kapazitiv', 36, STp41);
  return s; }
WORLD.p41Finger = function (sc, ev, t, lt) { const bg = fuse33(stop41(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.haut === undefined ? 0 : ease(cl(ev.haut / .5)); if (k > 0) g = lupeH(560, 860, 250, finger41(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['haut', 'Körper leitet Strom'], ['beruehr', 'Finger verändert das Feld', 'hot'], ['name', 'Kapazitiv']])); };
WMASC.p41Finger = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCp41, XFp41, ease(k)), lerp(GCp41, GFp41, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFp41, GFp41], 1, { r: 2 * Math.sin(t * 2), mood: ev.beruehr !== undefined && ev.name === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Stoff sperrt ----------
WORLD.p41Stoff = function (sc, ev, t, lt) { const st = ev.stoff, nx = ev.nix, fa = ev.faden; let s = stop41(t);
  const k = st === undefined ? 0 : ease(cl(st / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(560, 870, 680, 520, ACp41) + '<rect x="260" y="1000" width="600" height="30" fill="#BFE2FF" opacity=".5"/>';
    // links: Wollhandschuh mit Luftspalt
    s += '<rect x="300" y="760" width="200" height="200" rx="40" fill="#C0453A" stroke="' + STp41 + '" stroke-width="5"/>'; for (let i = 0; i < 6; i++) s += '<path d="M' + (310 + i * 32) + ' 770 q12 90 0 180" stroke="#E07060" stroke-width="5" fill="none"/>'; s += '<path d="M330 975 h140" stroke="#9FD0FF" stroke-width="4" stroke-dasharray="8 6"/>' + svgT(400, 740, 'Wolle + Luft', 26, '#F4F6FB');
    if (nx !== undefined) s += '<g transform="translate(400 1060)"><circle r="30" fill="#FF6B6B"/><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>';
    // rechts: Touch-Handschuh mit leitenden Faeden an der Spitze
    if (fa !== undefined) { const q = cl(fa / .5); s += '<g opacity="' + q.toFixed(2) + '"><rect x="620" y="760" width="200" height="200" rx="40" fill="#3A4A6A" stroke="' + STp41 + '" stroke-width="5"/>'; for (let i = 0; i < 6; i++) s += '<path d="M' + (640 + i * 30) + ' 900 q10 30 0 92" stroke="#E8E8F0" stroke-width="6" fill="none"/>'; s += svgT(720, 740, 'Silberfäden', 26, '#E8E8F0') + '<g transform="translate(720 1060)"><circle r="30" fill="#7CF29A"/><path d="M-14 0 l10 12 l18 -22" stroke="' + STp41 + '" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>'; }
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['stoff', 'Wolle und Leder leiten kaum'], ['nix', 'Handy merkt nichts', 'hot'], ['faden', 'Leitende Fäden an der Spitze']])); };
WMASC.p41Stoff = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.stoff === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFp41, 220, ease(k)), GFp41 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.p41Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(stop41(t) + phone41(820, 860, .9, 0, 1) + '<defs><linearGradient id="od41" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od41)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p41Out = (ev, t, lt) => stay3([XCp41 - 100, GCp41 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p41Hook', 'p41Gitter', 'p41Finger', 'p41Stoff', 'p41Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#F4F8FF' }), sc, t, lt, ACp41); });
