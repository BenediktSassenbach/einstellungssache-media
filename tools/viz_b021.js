// B021 "Warum zuckst du bei einem Knall zusammen?" (Bio, Skript Anatomie mit Skript 4, Kostuem Skelett), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Strasse in der Silvesternacht, Haeuser mit Lichtern, Feuerwerk am Himmel. Eigene Figur (Person mit Muetze) zuckt beim Knall.
// Teil 1: Weg des Signals Ohr, Hirnstamm, Muskeln, Grosshirn ausgegraut. Teil 2: Wissenschaftsmodus, die eine Lupe: Zeitleiste in Hundertstelsekunden und Schutzhaltung.
// Teil 3: Balken werden mit jedem Knall kuerzer. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/B021.
var ACb21 = '#A8E63C', STb21 = '#0B1020', XCb21 = 600, GCb21 = 1150, XFb21 = 220, GFb21 = 1537;
var BGb21 = null;
function nye21(t) {
  if (!BGb21) { let b = '<rect width="1080" height="1920" fill="#101632"/>';
    for (let i = 0; i < 5; i++) { const x = i * 230 - 20, h = 220 + 120 * rnd(i + 2100); b += '<rect x="' + x + '" y="' + (1100 - h).toFixed(0) + '" width="210" height="' + h.toFixed(0) + '" fill="#2A2A4A" stroke="' + STb21 + '" stroke-width="4"/>'; for (let k = 0; k < 4; k++) b += '<rect x="' + (x + 30 + (k % 2) * 90) + '" y="' + (1130 - h + Math.floor(k / 2) * 80).toFixed(0) + '" width="50" height="50" fill="#FFD27A" opacity="' + (.3 + .5 * rnd(i * 7 + k)).toFixed(2) + '"/>'; }
    b += '<rect x="0" y="1100" width="1080" height="820" fill="#3A3A50"/><path d="M0 1150 H1080" stroke="#5A5A70" stroke-width="6"/>';
    BGb21 = b; }
  let s = BGb21; for (let i = 0; i < 3; i++) { const q = (t * .35 + i / 3) % 1, x = 200 + 340 * i, y = 660 - 40 * i, r = 20 + 120 * q, c = ['#FF6BD6', '#FFD24A', '#5CE1FF'][i]; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; s += '<circle cx="' + (x + r * Math.cos(a)).toFixed(0) + '" cy="' + (y + r * Math.sin(a)).toFixed(0) + '" r="6" fill="' + c + '" opacity="' + (1 - q).toFixed(2) + '"/>'; } }
  return s; }
// Person von vorn, zuck 0..1
function pers21(x, y, z, zu) { const K = 'stroke="' + STb21 + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"', sh = 26 * zu, hd = 20 * zu;
  let s = '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-70" y="-200" width="140" height="200" rx="40" fill="#C0453A" ' + K + '/>';
  s += '<path d="M-70 ' + (-170 - sh) + ' Q-110 -120 -90 -40 M70 ' + (-170 - sh) + ' Q110 -120 90 -40" fill="none" ' + K + ' stroke-width="20"/>';
  s += '<g transform="translate(0 ' + hd + ')"><circle cx="0" cy="-250" r="54" fill="#FFD8B8" ' + K + '/><path d="M-54 -262 Q0 -330 54 -262 Z" fill="#5C8BFF" ' + K + '/><circle cx="0" cy="-320" r="12" fill="#F4F6FB" ' + K + '/>';
  s += zu > .3 ? '<path d="M-26 -246 h16 M10 -246 h16" ' + K + '/>' : '<circle cx="-18" cy="-246" r="6" fill="' + STb21 + '"/><circle cx="18" cy="-246" r="6" fill="' + STb21 + '"/>';
  s += '</g></g>'; return s; }
const bang21 = (x, y, k) => { let s = '<g opacity="' + k.toFixed(2) + '">'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r1 = 30, r2 = 70 + 20 * (i % 2); s += '<path d="M' + (x + r1 * Math.cos(a)).toFixed(0) + ' ' + (y + r1 * Math.sin(a)).toFixed(0) + ' L' + (x + r2 * Math.cos(a)).toFixed(0) + ' ' + (y + r2 * Math.sin(a)).toFixed(0) + '" stroke="#FFD24A" stroke-width="8" stroke-linecap="round"/>'; } return s + svgT(x, y + 12, 'KNALL', 26, '#FFF4C8') + '</g>'; };

// ---------- Einstieg ----------
WORLD.b21Hook = function (sc, ev, t, lt) { const lo = ev.loop; const bt = lt - 1.0, zu = bt > 0 ? Math.exp(-bt * 2.5) * Math.min(1, bt * 20) : 0;
  let s = nye21(t) + pers21(760, 1120, 1, zu) + (bt > 0 && bt < .8 ? bang21(480, 1000, 1 - bt / .8) : '');
  if (lo !== undefined) s += cardZ(300, 1230, 300, 76, ACb21, cl(lo / .4)) + svgT(300, 1242, '2. Böller?', 30, '#C8F07A');
  return W(s + shade3()); };
WMASC.b21Hook = (ev, t, lt) => stay3([XCb21 - 300, GCb21 + 60], 1, { r: 3 * Math.sin(t * 2), mood: lt > 1 && lt < 2.2 ? 'shock' : 'happy' });

// ---------- Teil 1: Die Abkuerzung ----------
function brain21(k, step) { let s = '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 850, 760, 470, ACb21);
  s += '<path d="M380 720 Q380 640 480 630 Q560 600 640 640 Q720 650 720 730 Q720 800 640 810 H460 Q380 800 380 720 Z" fill="' + (step >= 3 ? '#4A4A60' : '#FFB0C8') + '" stroke="' + STb21 + '" stroke-width="5"/>' + svgT(550, 720, 'Großhirn', 24, step >= 3 ? '#9FA0B0' : STb21);
  s += '<rect x="520" y="800" width="50" height="110" rx="20" fill="#FF8AB0" stroke="' + STb21 + '" stroke-width="5"/>' + svgT(660, 880, 'Hirnstamm', 22, '#FFD0E0');
  s += '<ellipse cx="320" cy="790" rx="24" ry="40" fill="#FFD8B8" stroke="' + STb21 + '" stroke-width="5"/>' + svgT(320, 860, 'Ohr', 22, '#F4F6FB');
  s += '<rect x="700" y="940" width="120" height="70" rx="20" fill="#E0403A" stroke="' + STb21 + '" stroke-width="5"/>' + svgT(760, 1050, 'Muskeln', 22, '#FF9F9F');
  if (step >= 2) s += '<path d="M340 790 Q440 840 520 850" stroke="#FFD24A" stroke-width="8" fill="none"/><path d="M570 880 Q680 900 720 950" stroke="#FFD24A" stroke-width="8" fill="none"/>';
  return s + '</g>'; }
WORLD.b21Kurz = function (sc, ev, t, lt) { const ku = ev.kurz, we = ev.weg, re = ev.reflex; let s = nye21(t) + pers21(900, 1120, .7, 0);
  const k = ku === undefined ? 0 : ease(cl(ku / .5)); if (k > 0) s += brain21(k, re !== undefined ? 3 : we !== undefined ? 2 : 1);
  if (re !== undefined) s += '<rect x="300" y="1010" width="340" height="52" rx="14" fill="#A8E63C"/>' + svgT(470, 1046, 'Schreckreflex', 28, STb21);
  return W(s + shade3(), slot(ev, [['kurz', 'Der Schreck nimmt eine Abkürzung'], ['weg', 'Ohr, Hirnstamm, Muskeln'], ['reflex', 'Großhirn nicht nötig', 'hot']])); };
WMASC.b21Kurz = (ev, t, lt) => BIG3();

// ---------- Teil 2: Schneller als Denken (Wissenschaftsmodus, die eine Lupe) ----------
function fast21(t, ev) { const ze = ev.zeit, po = ev.pose, sc = ev.schutz; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#141832"/>';
  s += '<path d="M-260 -180 H260" stroke="#9FB0D0" stroke-width="5"/>'; ['0', '0,05 s', '0,1 s'].forEach((l, i) => s += '<path d="M' + (-260 + i * 260) + ' -195 v30" stroke="#9FB0D0" stroke-width="5"/>' + svgT(-260 + i * 260, -215, l, 22, '#9FB0D0'));
  s += svgT(-260, -140, 'Knall', 22, '#FFD24A');
  if (ze !== undefined) { const q = ease(cl(ze / .8)); s += '<rect x="-260" y="-160" width="' + (200 * q).toFixed(0) + '" height="20" rx="8" fill="#A8E63C"/>' + svgT(-60, -110, 'erstes Zucken', 22, '#C8F07A'); }
  if (po !== undefined) { const z = .5 + .5 * Math.sin(t * 4); s += pers21(0, 230, .8, .6 + .4 * z); s += svgT(-200, 60, 'Augen zu', 22, '#F4F6FB') + svgT(200, 20, 'Schultern hoch', 22, '#F4F6FB') + svgT(200, 140, 'Kopf runter', 22, '#F4F6FB'); }
  if (sc !== undefined) s += '<rect x="-200" y="240" width="400" height="56" rx="16" fill="#A8E63C"/>' + svgT(0, 278, 'schützt Augen und Nacken', 24, STb21);
  return s; }
WORLD.b21Schnell = function (sc, ev, t, lt) { const bg = fuse33(nye21(t) + pers21(900, 1120, .7, 0), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.zeit === undefined ? 0 : ease(cl(ev.zeit / .5)); if (k > 0) g = lupeH(560, 860, 250, fast21(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['zeit', 'Nach wenigen Hundertstelsekunden'], ['pose', 'Augen zu, Schultern hoch, Kopf runter', 'hot'], ['schutz', 'Schutz für Augen und Nacken']])); };
WMASC.b21Schnell = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCb21, XFb21, ease(k)), lerp(GCb21, GFb21, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFb21, GFb21], 1, { r: 2 * Math.sin(t * 2), mood: ev.pose !== undefined && ev.schutz === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Der Gewoehnungseffekt ----------
WORLD.b21Gewoehn = function (sc, ev, t, lt) { const we = ev.weniger, le = ev.lernt, er = ev.erst; let s = nye21(t) + pers21(900, 1120, .7, 0);
  const k = we === undefined ? 0 : ease(cl(we / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 850, 760, 440, ACb21) + '<path d="M220 1000 H860" stroke="#9FB0D0" stroke-width="5"/>';
    const H = [260, 190, 140, 105, 80], n = Math.min(5, 1 + Math.floor(we / .5)); for (let i = 0; i < n; i++) { const x = 270 + i * 120; s += '<rect x="' + (x - 34) + '" y="' + (1000 - H[i]) + '" width="68" height="' + H[i] + '" rx="10" fill="' + (er !== undefined && i === 0 ? '#FFD24A' : '#A8E63C') + '"/>' + svgT(x, 1040, (i + 1) + '. Knall', 20, '#9FB0D0'); }
    s += svgT(540, 690, 'Stärke des Zuckens', 26, '#C8F07A');
    if (le !== undefined) s += '<rect x="620" y="730" width="220" height="52" rx="14" fill="#5CE1FF"/>' + svgT(730, 766, 'harmlos', 28, STb21);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['weniger', 'Gleicher Knall: Reflex schwächer'], ['lernt', 'Gehirn lernt: harmlos'], ['erst', 'Erster Böller am stärksten', 'hot']])); };
WMASC.b21Gewoehn = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.weniger === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFb21, 220, ease(k)), GFb21 - 60 * j], 1, { r: -8 * j, mood: 'shock' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.b21Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(nye21(t) + pers21(760, 1120, 1, 0) + '<defs><linearGradient id="od21" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od21)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b21Out = (ev, t, lt) => stay3([XCb21 - 300, GCb21 + 60 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b21Hook', 'b21Kurz', 'b21Schnell', 'b21Gewoehn', 'b21Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFD24A' }), sc, t, lt, ACb21); });
