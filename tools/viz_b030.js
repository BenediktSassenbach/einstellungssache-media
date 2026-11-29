// B030 "Warum frieren Enten auf dem Eis nicht fest?" (Bio allgemein, Skript 4 mit Abschnitt 9, Neue Werkzeuge und Look-Regeln, Kostuem B3 Tier-Beobachter), stumme Demo v1 (29.11.2026).
// Ort: naturB im Winter (viz_b000natur.js): zugefrorener Teich, Schnee, Beobachtungs-Steg. Hauptfigur: Stockente (Erpel) auf dem Eis.
// Einstieg: Ente rutscht aufs Eis und watschelt frei herum. Teil 1: Temperatur-Schilder an Koerper und Fuessen, Vergleichskarte warmer Fuss taut an, kalter nicht.
// Teil 2: die eine Lupe (Wundernetz im Bein: warmes Blut laeuft nach unten und gibt Waerme an das kalte Blut ab, das zuruecklaeuft). Teil 3: Karte Fuss (Sehnen, Knochen), Ente setzt sich auf die Fuesse, steckt den Schnabel ins Gefieder.
// Nutzt naturB, XB, GB, glowZ, shadZ, cardZ, withFinZ, lupeH, slot, stay3, look3. Zum Loeschen: diese Datei und videos/B030.
const DX30 = 300, DY30 = 1122, K30 = 'stroke="#0B1020" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
// Stockente, Fuesse bei (x,y). o.sit 0..1 sitzt, o.tuck 0..1 Schnabel im Gefieder, o.walk watschelt, o.fuss Farbe der Fuesse, o.heiss 0..1 Koerper leuchtet warm
function duck30(x, y, s, t, o) { o = o || {}; const sit = cl(o.sit || 0), tk = cl(o.tuck || 0), wk = o.walk ? 1 : 0, wob = wk ? 6 * Math.sin(t * 9) : 1.5 * Math.sin(t * 1.6), by = -78 + 40 * sit, fc = o.fuss || '#F08A2A';
  let q = '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s + ')">' + shadZ(0, 4, 96, 12, .3);
  if (sit < .9) [[-18, wk ? 8 * Math.sin(t * 9) : 0], [16, wk ? -8 * Math.sin(t * 9) : 0]].forEach(([lx, sw]) => q += '<g opacity="' + (1 - sit).toFixed(2) + '"><path d="M' + lx + ' ' + (by + 40) + ' L' + (lx + sw) + ' -6" stroke="' + fc + '" stroke-width="9" stroke-linecap="round"/><path d="M' + (lx + sw - 4) + ' -8 l30 8 h-40 Z" fill="' + fc + '" ' + K30 + '/></g>');
  q += '<g transform="rotate(' + wob.toFixed(2) + ' 0 ' + by + ')">';
  if (o.heiss > 0) q += glowZ(0, by, 130, '#FF5A3A', .55 * cl(o.heiss));
  q += '<path d="M-78 ' + (by - 6) + ' l-34 -22 l10 34 Z" fill="#F4F6FB" ' + K30 + '/><ellipse cx="0" cy="' + by + '" rx="80" ry="50" fill="#B8B0A4" ' + K30 + '/><path d="M40 ' + (by - 40) + ' q50 20 30 70 q-40 20 -70 4 q30 -30 40 -74 Z" fill="#7A4630"/><path d="M-60 ' + (by - 14) + ' q50 -34 104 -6 q-30 40 -104 6 Z" fill="#8E867A" ' + K30 + '/><path d="M-20 ' + (by + 2) + ' l36 -6 l-4 14 l-34 4 Z" fill="#3A6AD8" stroke="#fff" stroke-width="3"/>';
  // Hals und Kopf (beim Einstecken dreht der Kopf nach hinten aufs Gefieder)
  const hx = lerp(64, 6, tk), hy = lerp(by - 64, by - 44, tk);
  q += '<path d="M46 ' + (by - 30) + ' Q' + lerp(60, 30, tk).toFixed(0) + ' ' + (by - 50) + ' ' + hx.toFixed(0) + ' ' + (hy + 14).toFixed(0) + '" stroke="#1E6E4A" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M40 ' + (by - 36) + ' q14 -8 26 2" stroke="#F4F6FB" stroke-width="7" fill="none" stroke-linecap="round" opacity="' + (1 - tk).toFixed(2) + '"/>';
  if (tk < .7) q += '<path d="M' + (hx + 22) + ' ' + (hy - 6) + ' q30 0 40 10 q-14 10 -40 6 Z" fill="#F2C230" ' + K30 + ' opacity="' + (1 - tk / .7).toFixed(2) + '"/>';
  q += '<circle cx="' + hx.toFixed(0) + '" cy="' + hy.toFixed(0) + '" r="30" fill="#1E7A52" ' + K30 + '/><path d="M' + (hx - 16).toFixed(0) + ' ' + (hy - 16).toFixed(0) + ' q14 -10 28 -2" stroke="#4EC48A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>';
  q += tk > .6 ? '<path d="M' + (hx + 4).toFixed(0) + ' ' + (hy - 4).toFixed(0) + ' q8 6 16 0" stroke="#0B1020" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<circle cx="' + (hx + 10).toFixed(0) + '" cy="' + (hy - 6).toFixed(0) + '" r="5" fill="#0B1020"/><circle cx="' + (hx + 11.5).toFixed(0) + '" cy="' + (hy - 7.5).toFixed(0) + '" r="1.8" fill="#fff"/>';
  if (tk > 0) q += '<path d="M-30 ' + (by - 30) + ' q40 -30 80 -8 q-20 26 -80 8 Z" fill="#8E867A" ' + K30 + ' opacity="' + tk.toFixed(2) + '"/>';
  return q + '</g></g>'; }
function tag30(x, y, txt, col, k, tx, ty) { if (!(k > 0)) return ''; const e = back(cl(k)), w = 30 + txt.length * 21; return '<path d="M' + x + ' ' + y + ' L' + tx + ' ' + ty + '" stroke="' + col + '" stroke-width="5" stroke-dasharray="10 8" opacity="' + cl(k).toFixed(2) + '"/><circle cx="' + tx + '" cy="' + ty + '" r="8" fill="' + col + '" opacity="' + cl(k).toFixed(2) + '"/><g transform="translate(' + x + ' ' + y + ') scale(' + e.toFixed(3) + ')">' + cardZ(0, 0, w, 74, col) + svgT(0, 14, txt, 38, '#F4F6FB') + '</g>'; }
const win30 = (t, o) => naturB(t, Object.assign({ winter: 1, vogel: 0, frei: 1 }, o || {})) + shadZ(XB, GB + 4, 100, 10, .3);

// ---------- Einstieg ----------
WORLD.b30Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const k = cl(lt / 1.3), dx = lerp(-140, DX30, 1 - Math.pow(1 - k, 3));
  let s = win30(t);
  // Rutschspur und Eissplitter beim Bremsen
  if (lt < 2.2) { s += '<path d="M-20 ' + (DY30 + 6) + ' H' + (dx - 60).toFixed(0) + '" stroke="#fff" stroke-width="6" opacity="' + (.7 * (1 - cl((lt - 1.2) / 1))).toFixed(2) + '" stroke-linecap="round" stroke-dasharray="30 16"/>'; if (lt > 1 && lt < 1.8) for (let i = 0; i < 6; i++) { const q = (lt - 1) / .8; s += '<circle cx="' + (dx + 70 + 80 * q * (.4 + rnd(i + 30))).toFixed(0) + '" cy="' + (DY30 - 40 * Math.sin(Math.PI * q) * rnd(i + 31)).toFixed(0) + '" r="5" fill="#fff" opacity="' + (1 - q).toFixed(2) + '"/>'; } }
  s += duck30(dx, DY30, 1.25, t, { walk: fr !== undefined && lo === undefined, heiss: 0 });
  if (lo !== undefined) { const c = back(cl((lo - .5) / .5)); s += glowZ(DX30, DY30, 90, '#5CC8FF', .6 * cl(lo / .5)) + '<g transform="translate(' + (DX30 + 150) + ' ' + (DY30 - 20) + ') scale(' + c.toFixed(3) + ')">' + cardZ(0, 0, 90, 90, '#5CC8FF') + svgT(0, 24, '?', 64, '#5CC8FF') + '</g>'; }
  return W(s + shade3()); };
WMASC.b30Hook = (ev, t, lt) => { const fr = ev.frage, lo = ev.loop;
  if (lo !== undefined) return stay3([XB, GB], 1, { r: -6 * Math.sin(Math.PI * cl(lo / .8)), mood: 'happy' });
  if (fr !== undefined) { const j = Math.sin(Math.PI * cl(fr / .7)); return stay3([XB, GB - 26 * j], 1, { r: -8 * j, mood: 'shock' }); }
  const sh = lt > 1 && lt < 2.4 ? 5 * Math.sin(t * 30) : 0; return stay3([XB + sh, GB], 1, { r: 3 * Math.sin(t * 2), mood: lt > 1 ? 'shock' : 'cool' }); };

// ---------- Teil 1: Kalte Fuesse ----------
function cmp30(t, k, ph) { if (!(k > 0)) return ''; const e = back(cl(k)); let s = '<g transform="translate(400 830) scale(' + (.9 * e).toFixed(3) + ')">' + cardZ(0, 0, 620, 300, '#5CC8FF');
  [[-150, '#FF5A3A', 1], [150, '#5CC8FF', 0]].forEach(([x, c, warm]) => { const m = warm ? cl(ph) : 0; s += '<rect x="' + (x - 120) + '" y="60" width="240" height="40" rx="8" fill="#DCEFFB"/><path d="M' + (x - 120) + ' 64 h240" stroke="#fff" stroke-width="5"/>';
    if (warm) s += '<ellipse cx="' + x + '" cy="62" rx="' + (20 + 70 * m).toFixed(0) + '" ry="' + (4 + 8 * m).toFixed(0) + '" fill="#5AA8E8"/>';
    s += glowZ(x, 40, 80, c, .5) + '<path d="M' + x + ' -60 V' + (44 + (warm ? 10 * m : 0)).toFixed(0) + '" stroke="' + c + '" stroke-width="16" stroke-linecap="round"/><path d="M' + (x - 10) + ' ' + (40 + (warm ? 10 * m : 0)).toFixed(0) + ' l60 18 h-80 Z" fill="' + c + '" stroke="#0B1020" stroke-width="4" stroke-linejoin="round"/>';
    s += svgT(x, -90, warm ? 'warmer Fuß' : 'kalter Fuß', 32, c);
    if (ph > .6) s += warm ? '<path d="M' + (x + 60) + ' -30 l40 40 m0 -40 l-40 40" stroke="#FF5A3A" stroke-width="10" stroke-linecap="round" opacity="' + cl((ph - .6) / .3).toFixed(2) + '"/>' : '<path d="M' + (x + 60) + ' -8 l14 14 l28 -32" stroke="#4EDC6A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + cl((ph - .6) / .3).toFixed(2) + '"/>'; });
  return s + '</g>'; }
WORLD.b30Kalt = function (sc, ev, t, lt) { const ko = ev.koerper, fu = ev.fuss, ei = ev.eis; let s = win30(t);
  s += duck30(DX30, DY30, 1.25, t, { heiss: ko !== undefined && ei === undefined ? cl(ko / .5) : 0, fuss: fu !== undefined ? mxd('#F08A2A', '#5CC8FF', cl(fu / .6)) : undefined });
  if (fu !== undefined && ei === undefined) s += glowZ(DX30, DY30 - 4, 80, '#5CC8FF', .6 * cl(fu / .5));
  if (ko !== undefined && ei === undefined) s += tag30(330, 800, 'rund 40 °C', '#FF5A3A', ko / .4, DX30, DY30 - 120);
  if (fu !== undefined && ei === undefined) s += tag30(470, 950, 'wenige Grad über 0', '#5CC8FF', fu / .4, DX30 + 30, DY30 - 6);
  if (ei !== undefined) s += cmp30(t, ei / .5, (ei - .6) / 1.6);
  return W(s + shade3(), slot(ev, [['koerper', 'Körper: rund 40 Grad'], ['fuss', 'Füße: wenige Grad über null', 'hot'], ['eis', 'Das Eis taut nicht an']])); };
WMASC.b30Kalt = (ev, t, lt) => { const fu = ev.fuss; if (fu !== undefined && ev.eis === undefined) { const j = Math.sin(Math.PI * cl((fu - .2) / .6)); return stay3([XB, GB - 24 * Math.max(0, j)], 1, { r: -8 * j, mood: 'shock' }); }
  return stay3([XB, GB], 1, { r: -5 + 3 * Math.sin(t * 2), mood: ev.eis !== undefined ? 'happy' : 'cool' }); };

// ---------- Teil 2: Wundernetz (die eine Lupe) ----------
function netz30(t, ph) { let s = '<defs><linearGradient id="ar30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4A3A"/><stop offset="1" stop-color="' + mxd('#FF4A3A', '#4A9CFF', cl(ph)) + '"/></linearGradient><linearGradient id="ve30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mxd('#4A9CFF', '#FF6A4A', cl(ph)) + '"/><stop offset="1" stop-color="#4A9CFF"/></linearGradient></defs><rect x="-320" y="-320" width="640" height="640" fill="#1A2440"/>';
  s += '<rect x="-150" y="-320" width="300" height="640" fill="#F0A860" opacity=".25"/><rect x="-96" y="-320" width="84" height="640" rx="10" fill="url(#ar30)"/><rect x="12" y="-320" width="84" height="640" rx="10" fill="url(#ve30)"/>';
  for (let i = 0; i < 7; i++) { const q = ((t * .35 + i / 7) % 1); s += '<circle cx="-54" cy="' + (-300 + 600 * q).toFixed(0) + '" r="12" fill="#fff" opacity=".8"/><circle cx="54" cy="' + (300 - 600 * q).toFixed(0) + '" r="12" fill="#fff" opacity=".8"/>'; }
  s += '<path d="M-54 -250 v30 m-10 -12 l10 12 l10 -12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M54 250 v-30 m-10 12 l10 -12 l10 12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>';
  if (ph > 0) for (let i = 0; i < 5; i++) { const y = -200 + i * 90, q = (t * 1.2 + i * .2) % 1; s += '<path d="M-10 ' + y + ' q8 -10 16 0 t16 0" stroke="#FFD23F" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + (cl(ph) * (1 - q)).toFixed(2) + '" transform="translate(' + (-14 + 20 * q).toFixed(0) + ' 0)"/>'; }
  s += svgT(-200, -230, 'warm', 34, '#FF8A7A') + svgT(-200, 250, 'kalt', 34, '#7AB8FF'); return s; }
WORLD.b30Netz = function (sc, ev, t, lt) { const ne = ev.netz, ta = ev.tausch, bl = ev.bleibt; let s = win30(t) + duck30(DX30, DY30, 1.25, t, { fuss: '#5CC8FF', heiss: bl !== undefined ? cl(bl / .6) : 0 });
  if (ne !== undefined) { const k = ease(cl(ne / .5)); s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.35 * k).toFixed(2) + '"/>' + lupeH(400, 840, 190, netz30(t, ta !== undefined ? cl(ta / 1.2) : 0), k, DX30 - 10, DY30 - 30); }
  return W(s + shade3(), slot(ev, [['netz', 'Wundernetz im Bein'], ['tausch', 'Wärme wechselt die Seite', 'hot'], ['bleibt', 'Wärme bleibt fast ganz drin']])); };
WMASC.b30Netz = (ev, t, lt) => { const rh = ev.rehook, ta = ev.tausch;
  if (ta !== undefined && ev.bleibt === undefined) { const j = Math.sin(Math.PI * cl((ta - .4) / .6)); return stay3([XB, GB - 22 * Math.max(0, j)], 1, { r: -8 * j, mood: 'shock' }); }
  if (rh !== undefined && ev.netz === undefined) { const j = Math.sin(Math.PI * cl(lt / .8)); return stay3([XB, GB - 18 * j], 1, { r: -8 * j, mood: 'happy' }); }
  return stay3([XB, GB], 1, { r: -4 + 3 * Math.sin(t * 2), mood: 'cool' }); };

// ---------- Teil 3: Noch mehr Tricks ----------
function fuss30(t, k) { if (!(k > 0)) return ''; const e = back(cl(k)); let s = '<g transform="translate(400 840) scale(' + e.toFixed(3) + ')">' + cardZ(0, 0, 460, 300, '#A8E63C');
  s += '<path d="M-20 -120 V40 L-120 110 M-20 40 L-10 118 M-20 40 L100 104" stroke="#F08A2A" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".45"/><path d="M-120 110 L-10 118 L100 104" stroke="#F08A2A" stroke-width="10" fill="none" opacity=".45"/>';
  s += '<path d="M-20 -120 V30" stroke="#F4F6FB" stroke-width="12" stroke-linecap="round"/>' + [[-112, 104], [-10, 110], [92, 98]].map(([x, y]) => '<path d="M-20 44 L' + x + ' ' + y + '" stroke="#F4F6FB" stroke-width="9" stroke-linecap="round" stroke-dasharray="26 8"/>').join('');
  const q = (t * .8) % 1; s += '<path d="M-6 -120 V30 L' + lerp(-6, 86, 1) + ' 88" stroke="#FFD23F" stroke-width="5" fill="none" stroke-dasharray="12 8" stroke-dashoffset="' + (-40 * q).toFixed(0) + '"/>';
  s += svgT(130, -70, 'Knochen', 36, '#F4F6FB') + svgT(130, -20, 'Sehnen', 36, '#FFD23F'); return s + '</g>'; }
WORLD.b30Trick = function (sc, ev, t, lt) { const se = ev.sehnen, si = ev.sitz, sn = ev.schnabel; const sit = si !== undefined ? ease(cl((si - .3) / .7)) : 0, tk = sn !== undefined ? ease(cl((sn - .3) / .8)) : 0;
  let s = win30(t) + duck30(DX30, DY30, 1.25, t, { fuss: '#5CC8FF', sit: sit, tuck: tk });
  if (se !== undefined && si === undefined) s += fuss30(t, se / .5);
  if (si !== undefined && si > .3 && si < 1.3) for (let i = 0; i < 6; i++) { const q = (si - .3) / 1, a = i / 6 * Math.PI; s += '<circle cx="' + (DX30 + Math.cos(a) * (90 + 60 * q) * (i % 2 ? 1 : -1)).toFixed(0) + '" cy="' + (DY30 - 30 * Math.sin(Math.PI * q)).toFixed(0) + '" r="' + (10 * (1 - q)).toFixed(1) + '" fill="#fff" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  if (tk > .8) for (let i = 0; i < 3; i++) { const q = (t * .4 + i * .33) % 1; s += svgT(DX30 + 60 + 50 * q, DY30 - 150 - 70 * q, 'z', 30 + 20 * q, '#F4F6FB').replace('<text', '<text opacity="' + (1 - q).toFixed(2) + '"'); }
  return W(s + shade3(), slot(ev, [['sehnen', 'Sehnen und Knochen'], ['sitz', 'Setzt sich auf die Füße', 'hot'], ['schnabel', 'Schnabel ins Gefieder']])); };
WMASC.b30Trick = (ev, t, lt) => { const rh = ev.rehook, si = ev.sitz;
  if (ev.schnabel !== undefined) return stay3([XB, GB], 1, { r: -6, mood: 'happy' });
  if (si !== undefined) { const j = Math.sin(Math.PI * cl((si - .4) / .6)); return stay3([XB, GB - 20 * Math.max(0, j)], 1, { r: -8 * j, mood: 'shock' }); }
  if (rh !== undefined && ev.sehnen === undefined) { const j = Math.sin(Math.PI * cl(lt / .8)); return stay3([XB, GB - 18 * j], 1, { r: 8 * j, mood: 'happy' }); }
  return stay3([XB, GB], 1, { r: -4 + 3 * Math.sin(t * 2), mood: 'cool' }); };

// ---------- Schluss ----------
WORLD.b30Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(win30(t, { dk: .35 }) + duck30(DX30, DY30, 1.25, t, { fuss: '#5CC8FF', sit: 1, tuck: 1 }) + '<defs><linearGradient id="od30" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#05071A" stop-opacity=".85"/><stop offset=".56" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od30)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b30Out = (ev, t, lt) => stay3([XB - 30 * Math.sin(Math.PI * cl((lt - 1) / 5)), GB - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b30Hook', 'b30Kalt', 'b30Netz', 'b30Trick', 'b30Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: 0, vig: .45 }), sc, t, lt, '#A8E63C'); });
