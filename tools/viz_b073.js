// B073 "Warum streckst du nachts einen Fuss aus der Decke?" (Bio, Skript Anatomie mit Skript 4, Kostuem Skelett), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Schlafzimmer bei Nacht, Bett mit Decke, Mondlicht durchs Fenster, Wecker. Schlafende Figur eigene Zeichnung (nur Kopf und Fuss sichtbar).
// Teil 1: Thermometer Kerntemperatur sinkt leicht, Waermepfeile an Haenden und Fuessen. Teil 2: Wissenschaftsmodus, die eine Lupe: Fusssohle mit Abkuerzung zwischen Arterie und Vene.
// Teil 3: Diagramm Waermeabgabe und Einschlafzeit, Fussbad. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/B073.
var ACb73 = '#A8E63C', STb73 = '#0B1020', XCb73 = 600, GCb73 = 1150, XFb73 = 220, GFb73 = 1537;
var BGb73 = null;
function room73(t) {
  if (!BGb73) { let b = '<rect width="1080" height="1920" fill="#1A2140"/><rect x="620" y="560" width="300" height="300" rx="10" fill="#2E4A8A" stroke="' + STb73 + '" stroke-width="8"/><path d="M770 560 V860 M620 710 H920" stroke="' + STb73 + '" stroke-width="8"/><circle cx="700" cy="630" r="34" fill="#FFF4C8"/>';
    b += '<path d="M620 860 L420 1150 H900 L920 860 Z" fill="#FFF4C8" opacity=".06"/><rect x="0" y="1150" width="1080" height="770" fill="#2A2A4A"/>';
    b += '<rect x="80" y="980" width="70" height="60" rx="10" fill="#3A3A5A" stroke="' + STb73 + '" stroke-width="5"/><rect x="90" y="992" width="50" height="24" rx="4" fill="#0B1020"/>';
    BGb73 = b; }
  const dg = Math.floor(2 + t / 60) % 10; return BGb73 + svgT(115, 1012, '3:0' + dg, 18, '#FF6B6B'); }
// Bett mit Schlaefer. foot 0..1 Fuss draussen
function bed73(t, foot) { const K = 'stroke="' + STb73 + '" stroke-width="6" stroke-linejoin="round"', br = 4 * Math.sin(t * 1.4);
  let s = '<rect x="180" y="1000" width="760" height="150" rx="16" fill="#6A4A3A" ' + K + '/><rect x="160" y="900" width="50" height="250" rx="12" fill="#7A5A44" ' + K + '/>';
  s += '<rect x="210" y="950" width="160" height="70" rx="30" fill="#F4F6FB" ' + K + '/><circle cx="300" cy="960" r="44" fill="#FFD8B8" ' + K + '/><path d="M282 958 q8 6 16 0 M310 958 q8 6 16 0" stroke="' + STb73 + '" stroke-width="4" fill="none"/>';
  const fx = lerp(860, 960, foot), fy = lerp(990, 1080, foot);
  s += '<g transform="translate(' + fx.toFixed(0) + ' ' + fy.toFixed(0) + ') rotate(' + (70 * foot).toFixed(0) + ')"><path d="M-20 -30 Q-10 30 10 40 L60 40 Q70 30 50 20 L20 10 Q20 -20 10 -30 Z" fill="#FFD8B8" ' + K + '/></g>';
  s += '<path d="M330 ' + (1000 + br) + ' Q600 ' + (950 + br) + ' 900 ' + (990 + br) + ' L930 1060 Q600 1080 330 1060 Z" fill="#5C8BFF" ' + K + '/>';
  for (let i = 0; i < 3; i++) s += svgT(380 + i * 30, 900 - i * 24 - 10 * Math.sin(t * 2 + i), 'z', 26 - i * 4, '#C8B8FF');
  return s; }
const heat73 = (x, y, t, k) => { let s = ''; for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; s += '<path d="M' + (x + (i - 1) * 18) + ' ' + (y - 60 * q).toFixed(0) + ' q8 -12 0 -24 q-8 -12 0 -24" stroke="#FF8A5A" stroke-width="5" fill="none" opacity="' + (k * (1 - q)).toFixed(2) + '"/>'; } return s; };

// ---------- Einstieg ----------
WORLD.b73Hook = function (sc, ev, t, lt) { const lo = ev.loop; const f = ease(cl((lt - .6) / .8)); let s = room73(t) + bed73(t, f);
  if (lo !== undefined) s += cardZ(760, 1220, 300, 76, '#FF8A5A', cl(lo / .4)) + svgT(760, 1232, 'Warme Füße?', 30, '#FFD0B8');
  return W(s + shade3()); };
WMASC.b73Hook = (ev, t, lt) => stay3([XCb73 - 300, GCb73 + 80], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' });

// ---------- Teil 1: Kuehler schlafen ----------
WORLD.b73Kuehl = function (sc, ev, t, lt) { const ke = ev.kern, ra = ev.raus, fu = ev.fuss; let s = room73(t) + bed73(t, 1);
  const k = ke === undefined ? 0 : ease(cl(ke / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 820, 700, 400, ACb73) + '<rect x="300" y="660" width="40" height="260" rx="20" fill="#F4F6FB" stroke="' + STb73 + '" stroke-width="5"/><circle cx="320" cy="940" r="36" fill="#FF6B6B" stroke="' + STb73 + '" stroke-width="5"/>';
    const lv = lerp(700, 740, ease(cl(ke / 2))); s += '<rect x="308" y="' + lv.toFixed(0) + '" width="24" height="' + (930 - lv).toFixed(0) + '" fill="#FF6B6B"/>' + svgT(480, 760, 'Kerntemperatur', 28, '#F4F6FB') + svgT(480, 810, 'sinkt ein wenig', 28, '#C8F07A');
    if (ra !== undefined) s += '<path d="M620 860 H780" stroke="#FF8A5A" stroke-width="8"/><path d="M780 846 l24 14 l-24 14 Z" fill="#FF8A5A"/>' + svgT(700, 910, 'Wärme muss raus', 24, '#FFD0B8');
    s += '</g>'; }
  if (fu !== undefined) s += heat73(990, 1060, t, 1) + heat73(250, 1010, t, .6);
  return W(s + shade3(), slot(ev, [['kern', 'Kerntemperatur sinkt ein wenig'], ['raus', 'Wärme muss raus'], ['fuss', 'Über Hände und Füße', 'hot']])); };
WMASC.b73Kuehl = (ev, t, lt) => BIG3();

// ---------- Teil 2: Die Kuehlrippe (Wissenschaftsmodus, die eine Lupe) ----------
function sole73(t, ev) { const ku = ev.kurz, bl = ev.blut, de = ev.decke; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#2A1420"/><rect x="-320" y="-320" width="640" height="90" fill="#FFD8B8"/>' + svgT(0, -250, 'Haut der Fußsohle', 24, STb73);
  s += '<path d="M-300 -40 H300" stroke="#E0403A" stroke-width="26" stroke-linecap="round"/>' + svgT(-200, -70, 'Arterie', 22, '#FF9F9F');
  s += '<path d="M-300 120 H300" stroke="#4A7BFF" stroke-width="26" stroke-linecap="round"/>' + svgT(-200, 170, 'Vene', 22, '#9FB8FF');
  s += '<path d="M-100 -40 Q-140 -130 -60 -150 H60 Q140 -130 100 -40" stroke="#E0403A" stroke-width="10" fill="none" opacity=".7"/>';
  if (ku !== undefined) { const op = bl !== undefined ? 1 : .5, w = bl !== undefined ? 26 : 12; s += '<path d="M120 -40 V120" stroke="#C04A8A" stroke-width="' + w + '" opacity="' + op + '"/>' + svgT(210, 50, 'Abkürzung', 24, '#FFB0E8'); }
  if (bl !== undefined) { for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; s += '<circle cx="' + (-300 + 420 * q).toFixed(0) + '" cy="-40" r="7" fill="#FFD0D0"/>'; } for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; s += '<path d="M' + (-60 + i * 60) + ' ' + (-240 - 50 * q).toFixed(0) + ' q8 -12 0 -24" stroke="#FF8A5A" stroke-width="5" fill="none" opacity="' + (1 - q).toFixed(2) + '"/>'; } }
  if (de !== undefined) s += '<rect x="-230" y="220" width="460" height="60" rx="16" fill="#A8E63C"/>' + svgT(0, 262, 'Fuß draußen = Wärme weg', 26, STb73);
  return s; }
WORLD.b73Rippe = function (sc, ev, t, lt) { const bg = fuse33(room73(t) + bed73(t, 1), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.kurz === undefined ? 0 : ease(cl(ev.kurz / .5)); if (k > 0) g = lupeH(560, 860, 250, sole73(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['kurz', 'Abkürzung Arterie zu Vene'], ['blut', 'Viel warmes Blut unter der Haut', 'hot'], ['decke', 'Draußen kann die Wärme weg']])); };
WMASC.b73Rippe = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCb73, XFb73, ease(k)), lerp(GCb73, GFb73, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFb73, GFb73], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Warme Fuesse ----------
WORLD.b73Warm = function (sc, ev, t, lt) { const st = ev.studie, of = ev.offen, ba = ev.bad; let s = room73(t) + bed73(t, 1);
  const k = st === undefined ? 0 : ease(cl(st / .5));
  if (k > 0 && ba === undefined) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 840, 760, 440, ACb73) + svgT(540, 690, 'Studie', 26, '#C8F07A') + '<path d="M240 980 V720 M240 980 H860" stroke="#9FB0D0" stroke-width="5"/>' + svgT(560, 1030, 'Wärmeabgabe an Händen und Füßen', 22, '#9FB0D0');
    s += '<path d="M260 760 Q520 900 840 960" stroke="#A8E63C" stroke-width="8" fill="none"/>' + svgT(520, 760, 'mehr Wärme raus,', 24, '#F4F6FB') + svgT(520, 794, 'schneller eingeschlafen', 24, '#F4F6FB');
    if (of !== undefined) s += '<rect x="560" y="860" width="260" height="50" rx="14" fill="#FF8A5A"/>' + svgT(690, 894, 'Gefäße offen', 24, STb73);
    s += '</g>'; }
  if (ba !== undefined) { const q = ease(cl(ba / .5)); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(540, 840, 700, 420, ACb73) + '<path d="M380 820 H700 L670 1000 H410 Z" fill="#6FC3F0" stroke="' + STb73 + '" stroke-width="6"/><path d="M470 740 V860 M600 740 V860" stroke="#FFD8B8" stroke-width="40" stroke-linecap="round"/>' + heat73(440, 800, t, 1) + heat73(650, 800, t, 1);
    s += '<rect x="330" y="1030" width="420" height="50" rx="14" fill="#A8E63C"/>' + svgT(540, 1064, 'kleine Studien', 24, STb73) + '</g>'; }
  return W(s + shade3(), slot(ev, [['studie', 'Wärmeabgabe sagt Einschlafen voraus'], ['offen', 'Warme Füße: Gefäße offen'], ['bad', 'Warmes Fußbad kann helfen', 'hot']])); };
WMASC.b73Warm = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.studie === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFb73, 220, ease(k)), GFb73 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.b73Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(room73(t) + bed73(t, 1) + '<defs><linearGradient id="od73" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od73)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b73Out = (ev, t, lt) => stay3([XCb73 - 300, GCb73 + 80 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b73Hook', 'b73Kuehl', 'b73Rippe', 'b73Warm', 'b73Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8B8FF' }), sc, t, lt, ACb73); });
