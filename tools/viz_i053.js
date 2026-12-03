// I053 "Warum gibt es in Spielen Glitches?" (Informatik, Skript 4, Kostuem Gamer, GTA-Platz ohne Spielbilder), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Zocker-Zimmer bei Nacht mit grossem Fernseher, Konsole, LED-Streifen, Sitzsack. Im Fernseher eine eigene, schlichte Spielstadt (keine Bilder aus echten Spielen).
// Einstieg: Auto rast in eine Wand und faellt unter die Karte. Teil 1: Physik in Schritten, Pruefung nach jedem Schritt. Teil 2: Wissenschaftsmodus, die eine Lupe: Tunneling.
// Teil 3: Update-Balken, Patch schliesst die Luecke. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, glowZ, cardZ. Zum Loeschen: diese Datei und videos/I053.
var ACi53 = '#7C5CFF', STi53 = '#0B1020', XCi53 = 600, GCi53 = 1150, XFi53 = 220, GFi53 = 1537;
var BGi53 = null;
function game53(t) {
  if (!BGi53) { let b = '<rect width="1080" height="1920" fill="#14102A"/>'; b += '<rect x="0" y="480" width="1080" height="10" fill="#7C5CFF" opacity=".6"/>';
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#1E1838"/>'; for (let i = 0; i < 7; i++) b += '<path d="M' + (i * 180 - 80) + ' 1920 L' + (540 + (i * 180 - 620) * .35).toFixed(0) + ' 1150" stroke="#2A2248" stroke-width="4"/>';
    b += '<rect x="120" y="1100" width="840" height="50" rx="8" fill="#2A2040"/>' + shadZ(540, 1110, 420, 16, .5) + '<rect x="440" y="1080" width="200" height="30" rx="8" fill="#0E0E16"/><circle cx="460" cy="1095" r="5" fill="#2EE6A0"/>';
    b += '<ellipse cx="1010" cy="1500" rx="120" ry="70" fill="#C0453A" stroke="' + STi53 + '" stroke-width="5"/>';
    BGi53 = b; }
  return BGi53 + '<rect x="0" y="1146" width="1080" height="8" fill="#FF6BD6" opacity="' + (.5 + .3 * Math.sin(t * 2)).toFixed(2) + '"/>'; }
// Fernseher mit Spielwelt-Szene inner (Koordinaten 0..760 x 0..420)
function tv53(inner) { return '<g transform="translate(160 620)"><rect x="-20" y="-20" width="800" height="460" rx="18" fill="#0E0E16" stroke="' + STi53 + '" stroke-width="6"/><clipPath id="tv53c"><rect width="760" height="420"/></clipPath><g clip-path="url(#tv53c)"><rect width="760" height="420" fill="#5A8AC8"/><rect y="300" width="760" height="120" fill="#4A4A58"/><path d="M0 360 H760" stroke="#F4F6FB" stroke-width="5" stroke-dasharray="30 20"/>' + inner + '</g></g><g style="mix-blend-mode:screen">' + glowZ(540, 830, 420, '#7C5CFF', .2) + '</g>'; }
const car53 = (x, y, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="-50" y="-22" width="100" height="36" rx="10" fill="#FF6B6B" stroke="' + STi53 + '" stroke-width="4"/><rect x="-26" y="-40" width="52" height="22" rx="6" fill="#BFE2FF" stroke="' + STi53 + '" stroke-width="4"/><circle cx="-28" cy="16" r="12" fill="#1C2030"/><circle cx="28" cy="16" r="12" fill="#1C2030"/></g>';
const wall53 = '<rect x="520" y="200" width="30" height="130" fill="#C9A070" stroke="' + STi53 + '" stroke-width="4"/>';

// ---------- Einstieg ----------
WORLD.i53Hook = function (sc, ev, t, lt) { const fe = ev.fest, lo = ev.loop; const q = cl(lt / 1.6); let cx = lerp(80, 640, q), cy = 318, r = 0;
  if (q >= .78) { const f = cl((lt - 1.25) / 1); cy = 318 + 260 * f * f; r = 40 * f; }
  let s = game53(t) + tv53(wall53 + car53(cx, cy, r) + (lt > 1.4 ? '<rect y="300" width="760" height="4" fill="#FF6BD6" opacity=".7"/>' : ''));
  if (lo !== undefined) s += cardZ(300, 1030, 300, 80, ACi53, cl(lo / .4)) + svgT(300, 1042, 'Update?', 32, '#C8B8FF');
  return W(s + shade3()); };
WMASC.i53Hook = (ev, t, lt) => stay3([XCi53 + 60, GCi53 + 60], 1, { r: 3 * Math.sin(t * 2), mood: lt > 1.4 ? 'shock' : 'happy' });

// ---------- Teil 1: Schritt fuer Schritt ----------
WORLD.i53Schritt = function (sc, ev, t, lt) { const sr = ev.schritt, pr = ev.pruef, lu = ev.luecke; let s = game53(t);
  const k = sr === undefined ? 0 : ease(cl(sr / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 860, 720, 480, ACi53) + '<path d="M220 880 H860" stroke="#9FB0D0" stroke-width="4"/>';
    const n = Math.floor(lerp(1, 7, cl(sr / 3))); for (let i = 0; i < 7; i++) if (i < n) { const x = 240 + i * 100; s += car53(x, 840, 0).replace('scale', 'scale') + svgT(x, 930, (i + 1) + '', 24, '#9FB0D0'); if (pr !== undefined && i < n) s += '<circle cx="' + (x + 40) + '" cy="790" r="14" fill="#2EE6A0"/>'; }
    if (lu !== undefined) for (let i = 0; i < 6; i++) s += svgT(290 + i * 100, 990, '?', 30, '#FF6BD6');
    s += svgT(540, 700, 'oft 50 oder 60 Schritte pro Sekunde', 30, '#C8B8FF') + '</g>'; }
  return W(s + shade3(), slot(ev, [['schritt', 'Welt in kleinen Schritten'], ['pruef', 'Nach jedem Schritt: Berührung?'], ['luecke', 'Dazwischen: keine Prüfung', 'hot']])); };
WMASC.i53Schritt = (ev, t, lt) => BIG3();

// ---------- Teil 2: Durch die Luecke (Wissenschaftsmodus, die eine Lupe) ----------
function tun53(t, ev) { const vo = ev.vorher, du = ev.durch, na = ev.name; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/><rect x="-20" y="-160" width="40" height="260" fill="#C9A070" stroke="' + STi53 + '" stroke-width="5"/>' + svgT(0, -190, 'Wand', 26, '#C9A070') + '<path d="M-300 120 H300" stroke="#9FB0D0" stroke-width="4"/>';
  if (vo !== undefined) s += '<g opacity=".95">' + car53(-150, 60, 0) + svgT(-150, 170, 'Schritt 1', 24, '#F4F6FB') + '</g>';
  if (du !== undefined) { const q = cl(du / .4); s += '<g opacity="' + q.toFixed(2) + '">' + car53(150, 60, 0) + svgT(150, 170, 'Schritt 2', 24, '#F4F6FB') + '<path d="M-90 20 H90" stroke="#FF6BD6" stroke-width="6" stroke-dasharray="12 10"/></g>'; }
  if (na !== undefined) s += '<rect x="-150" y="210" width="300" height="64" rx="16" fill="#FF6BD6"/>' + svgT(0, 254, 'Tunneling', 36, STi53);
  return s; }
WORLD.i53Tunnel = function (sc, ev, t, lt) { const bg = fuse33(game53(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.vorher === undefined ? 0 : ease(cl(ev.vorher / .5)); if (k > 0) g = lupeH(560, 860, 250, tun53(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['vorher', 'Ein Schritt vor, einer hinter der Wand'], ['durch', 'Berührung fällt in die Lücke', 'hot'], ['name', 'Tunneling']])); };
WMASC.i53Tunnel = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi53, XFi53, ease(k)), lerp(GCi53, GFi53, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi53, GFi53], 1, { r: 2 * Math.sin(t * 2), mood: ev.durch !== undefined && ev.name === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Der Patch ----------
WORLD.i53Patch = function (sc, ev, t, lt) { const ti = ev.timing, fx = ev.fix, pa = ev.patch; let s = game53(t);
  const k = ti === undefined ? 0 : ease(cl(ti / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 860, 680, 460, ACi53) + svgT(540, 720, 'Unerwartete Situation', 30, '#C8B8FF') + car53(400, 820, -25) + '<path d="M470 760 l40 -40 l40 40 Z" fill="#FFD24A"/>' + svgT(510, 754, '!', 26, STi53);
    if (fx !== undefined) { const q = cl(fx / 2.5); s += '<rect x="300" y="930" width="480" height="40" rx="12" fill="#2A2048" stroke="' + STi53 + '" stroke-width="4"/><rect x="300" y="930" width="' + (480 * q).toFixed(0) + '" height="40" rx="12" fill="#7C5CFF"/>' + svgT(540, 1010, 'Update wird installiert', 26, '#C8B8FF'); }
    if (pa !== undefined) s += '<rect x="660" y="780" width="200" height="70" rx="16" fill="#2EE6A0"/>' + svgT(760, 826, 'Patch', 36, STi53);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['timing', 'Situation, mit der keiner rechnete'], ['fix', 'Update schließt die Lücke', 'hot'], ['patch', 'Das heißt Patch']])); };
WMASC.i53Patch = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.timing === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi53, 220, ease(k)), GFi53 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.i53Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(game53(t) + tv53(wall53 + car53(200 + (t * 80) % 300, 318, 0)) + '<defs><linearGradient id="od53" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od53)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i53Out = (ev, t, lt) => stay3([XCi53 + 60, GCi53 + 60 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i53Hook', 'i53Schritt', 'i53Tunnel', 'i53Patch', 'i53Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8B8FF' }), sc, t, lt, ACi53); });
