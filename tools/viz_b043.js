// B043 Schicht fuer Schicht: Wie ist dein Ellenbogen aufgebaut? (rechter Ellenbogen von vorn, Arm gestreckt, Handflaeche nach vorn), stumme Demo v1 (3.12.2026).
// Grundskript Schicht fuer Schicht: Labor (laborS), Schichten-Anzeige, ein Modell, das waechst, feste Farben, Atlas-Look ueber die Lichtfilter aus viz_schicht.js (HDEF). Aufbau wie B029H.
// Schichten: 1 Knochen (Oberarmknochen, Elle, Speiche), 2 Knorpel, 3 Kapsel mit Gelenkfluessigkeit, 4 Baender (Seitenbaender, Ringband), 5 Muskeln (Bizeps vorn, Trizeps hinten), 6 Ellennerv.
// Schema, kein Atlas-Nachbau. Von vorn liegt die Speiche aussen (im Bild links), die Elle innen (im Bild rechts), der Ellennerv hinten innen (im Bild rechts, gestrichelt wo er hinten laeuft).
// Zum Loeschen: diese Datei und videos/B043.
const SX43 = 600, SY43 = 900, SZ43 = .95, TX43 = 790;
const P43 = { hum: 'M-30 -300 L30 -300 L34 -120 Q46 -76 96 -46 Q106 -24 88 -10 Q70 -2 58 -12 L56 -4 Q36 8 12 2 Q0 -4 -10 2 Q-32 8 -50 -2 Q-64 -2 -72 -12 Q-86 -26 -78 -44 Q-44 -76 -34 -120 Z',
  uln: 'M8 8 Q34 16 58 6 L62 34 Q54 64 50 110 L58 300 L28 300 L22 110 Q16 56 6 32 Z',
  radH: 'M-64 8 Q-38 2 -12 8 L-12 36 Q-38 42 -64 36 Z',
  rad: 'M-54 36 L-24 36 L-28 120 L-40 300 L-84 300 L-62 120 Z',
  caps: 'M-104 -70 Q0 -96 116 -66 Q130 0 110 70 Q0 92 -100 70 Q-120 0 -104 -70 Z',
  bic: 'M-44 -300 Q-78 -190 -50 -80 Q-40 -30 -40 44 L-28 44 Q-20 -30 12 -110 Q34 -210 22 -300 Z',
  tri: 'M-60 -300 Q-96 -200 -84 -80 L-70 -60 Q-60 -160 -40 -300 Z M60 -300 Q100 -200 92 -90 L80 -70 Q70 -160 40 -300 Z' };
const ROWS43 = [['Knochen', COLS.bone], ['Knorpel', COLS.cart], ['Kapsel', COLS.cap], ['Bänder', COLS.lig], ['Muskeln', COLS.mus], ['Nerv', '#FFE14D']];
const LAB43 = { rows: ROWS43, cx: SX43, note: 'Rechter Ellenbogen von vorn', w: 340, fs: 29 };
const SL43 = (lx, ly, ty, de, la, k, tx) => labelL(Math.round(SX43 + lx * SZ43), Math.round(SY43 + ly * SZ43), tx || TX43, ty, de, la, k, 1);
const lay43 = {
  bone: () => { const P = [P43.hum, P43.uln, P43.radH, P43.rad]; return '<g filter="url(#hBone)">' + P.map(d => '<path d="' + d + '" fill="#fff"/>').join('') + '</g><g fill="url(#hWarm)">' + P.map(d => '<path d="' + d + '"/>').join('') + '</g><g fill="none" stroke="#2A1E10" stroke-width="2.6" opacity=".7">' + P.map(d => '<path d="' + d + '"/>').join('') + '</g>'; },
  cart: () => { const c = d => '<path d="' + d + '" stroke="#0E3A70" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/><path d="' + d + '" stroke="url(#hCart)" stroke-width="6.5" fill="none" stroke-linecap="round"/>'; return c('M-60 -4 Q-36 6 -12 0') + c('M10 0 Q34 10 56 -2') + c('M-60 10 Q-38 4 -16 10') + c('M12 10 Q34 18 54 10'); },
  caps: () => '<path d="' + P43.caps + '" fill="url(#hCap)"/><path d="' + P43.caps + '" fill="none" stroke="#FF3D86" stroke-width="4" stroke-linejoin="round"/>',
  fluid: (t) => { let d = ''; for (let i = 0; i < 6; i++) { const x = -54 + i * 20 + 4 * Math.sin(t * 1.4 + i); d += '<circle cx="' + x.toFixed(1) + '" cy="' + (5 + 3 * Math.sin(t + i)).toFixed(1) + '" r="3.4" fill="#fff" opacity=".95"/>'; } return '<path d="M-60 5 H58" stroke="' + COLS.flu + '" stroke-width="6" fill="none" opacity=".85"/>' + d; },
  lig: () => '<g filter="url(#hLig)"><path d="M-80 -36 Q-92 0 -72 30 L-60 26 Q-76 0 -68 -32 Z" fill="#fff"/><path d="M92 -32 Q100 20 60 70 L50 62 Q84 20 80 -28 Z" fill="#fff"/></g><ellipse cx="-38" cy="24" rx="36" ry="13" fill="none" stroke="#7A5A10" stroke-width="12" opacity=".6"/><ellipse cx="-38" cy="24" rx="36" ry="13" fill="none" stroke="' + COLS.lig + '" stroke-width="8"/>',
  mus: (t) => '<g filter="url(#hMus)"><path d="' + P43.bic + '" fill="#fff"/></g><path d="' + P43.bic + '" fill="none" stroke="#4A0A1C" stroke-width="2.6" opacity=".7"/><g filter="url(#hTen)"><path d="M-40 40 L-28 40 L-30 64 L-42 64 Z" fill="#fff"/></g>',
  tri: () => '<g opacity=".55"><g filter="url(#hMus)"><path d="' + P43.tri + '" fill="#fff"/></g></g>',
  nerve: (t) => '<path d="M62 -300 Q80 -120 104 -40" stroke="#FFE14D" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M104 -40 Q112 0 84 60" stroke="#FFE14D" stroke-width="9" fill="none" stroke-dasharray="14 10" stroke-linecap="round"/><path d="M84 60 Q70 180 74 300" stroke="#FFE14D" stroke-width="9" fill="none" stroke-linecap="round"/>'
};
// Ganzer Ellenbogen. o.l = sechs Werte 0..1, o.wob = Unterarm wackelt (px), o.rot = Speiche dreht (0..1, Breite pulst), o.zap = Kribbeln laeuft den Nerv runter (0..1)
function elbow43(x, y, s, t, o) { o = o || {}; const l = o.l || [1, 1, 1, 1, 1, 1], L = lay43, g = (k, inner, tf) => k > 0 ? '<g opacity="' + cl(k).toFixed(2) + '"' + (tf ? ' transform="' + tf + '"' : '') + '>' + inner + '</g>' : '';
  const b = ease(cl(l[0])), wob = o.wob || 0, fT = 'translate(' + wob.toFixed(1) + ' ' + (160 * (1 - b)).toFixed(1) + ')', hT = 'translate(0 ' + (-160 * (1 - b)).toFixed(1) + ')';
  let s2 = BDEF + HDEF + '<ellipse cx="-10" cy="310" rx="' + (110 * b).toFixed(0) + '" ry="9" fill="#000" opacity=".35"/>';
  s2 += g(l[4] * .9, L.tri());
  if (b > 0) s2 += '<g opacity="' + b.toFixed(2) + '"><g transform="' + hT + '"><path d="' + P43.hum + '" filter="url(#hGlow)"/></g><g transform="' + fT + '"><path d="' + P43.uln + '" filter="url(#hGlow)"/><path d="' + P43.rad + '" filter="url(#hGlow)"/></g></g>';
  const rw = o.rot ? 1 - .25 * Math.abs(Math.sin(t * 3)) * o.rot : 1, rT = fT + ' translate(-54 0) scale(' + rw.toFixed(3) + ' 1) translate(54 0)';
  s2 += g(l[2] * .999, L.fluid(t)) + g(l[0], '<g filter="url(#hBone)"><path d="' + P43.hum + '" fill="#fff"/></g><path d="' + P43.hum + '" fill="url(#hWarm)"/><path d="' + P43.hum + '" fill="none" stroke="#2A1E10" stroke-width="2.6" opacity=".7"/>', hT);
  s2 += g(l[0], '<g filter="url(#hBone)"><path d="' + P43.uln + '" fill="#fff"/></g><path d="' + P43.uln + '" fill="url(#hWarm)"/><path d="' + P43.uln + '" fill="none" stroke="#2A1E10" stroke-width="2.6" opacity=".7"/>', fT);
  s2 += g(l[0], '<g filter="url(#hBone)"><path d="' + P43.radH + '" fill="#fff"/><path d="' + P43.rad + '" fill="#fff"/></g><path d="' + P43.radH + '" fill="url(#hWarm)"/><path d="' + P43.rad + '" fill="url(#hWarm)"/><g fill="none" stroke="#2A1E10" stroke-width="2.6" opacity=".7"><path d="' + P43.radH + '"/><path d="' + P43.rad + '"/></g>', rT);
  s2 += g(l[1], L.cart(), fT);
  const c = ease(cl(l[2])); s2 += g(l[2], L.caps(), 'scale(' + lerp(.6, 1, c).toFixed(3) + ')');
  s2 += g(l[3], L.lig(), fT);
  const m = ease(cl(l[4])); if (m > 0) s2 += '<clipPath id="bic43In"><rect x="-120" y="-310" width="240" height="' + (380 * m).toFixed(0) + '"/></clipPath><g clip-path="url(#bic43In)">' + L.mus(t) + '</g>';
  const n = ease(cl(l[5])); if (n > 0) s2 += '<clipPath id="nv43In"><rect x="0" y="-310" width="160" height="' + (620 * n).toFixed(0) + '"/></clipPath><g clip-path="url(#nv43In)">' + L.nerve(t) + '</g>';
  if (o.zap) for (let i = 0; i < 4; i++) { const q = (t * 1.2 + i / 4) % 1, yy = lerp(-40, 300, q), xx = yy < 60 ? lerp(104, 84, (yy + 40) / 100) : lerp(84, 74, (yy - 60) / 240); s2 += '<circle cx="' + xx.toFixed(0) + '" cy="' + yy.toFixed(0) + '" r="' + (8 + 4 * Math.sin(t * 20 + i)).toFixed(1) + '" fill="#FFF6A0" opacity="' + (o.zap * (1 - q)).toFixed(2) + '"/>'; }
  return '<g id="ellbogenS" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + s2 + '</g>'; }
const ring43 = (t, lx, ly, r) => '<circle cx="' + (SX43 + lx * SZ43).toFixed(0) + '" cy="' + (SY43 + ly * SZ43).toFixed(0) + '" r="' + r + '" fill="none" stroke="' + TH().hl + '" stroke-width="6" stroke-dasharray="16 10" opacity="' + (.7 + .3 * Math.sin(t * 5)).toFixed(2) + '"/>';

// ---------- Einstieg: fertiger Ellenbogen, beim Open Loop fallen die Schichten ab ----------
const FLY43 = [[5, 0, 760], [4, .12, 520], [3, .24, 460], [2, .36, 640], [1, .48, 500]];
WORLD.h43hook = function (sc, ev, t, lt) { const Ls = sc.lines, gT = ev.loop === undefined ? Infinity : Ls[1].start + .2, e = t >= gT ? t - gT : undefined, l = [1, 1, 1, 1, 1, 1]; let fly = '';
  if (e !== undefined) FLY43.forEach(([i, t0, lx]) => { const k = cl((e - t0) / .55); if (k > 0) l[i] = 0; if (k <= 0) return;
    const x = lerp(SX43, lx, k), y = lerp(SY43, 1492, k * k) - 220 * Math.sin(Math.PI * k) * (1 - k * .3), L = lay43;
    const inner = i === 5 ? L.nerve(t) : i === 4 ? L.mus(t) + L.tri() : i === 3 ? L.lig() : i === 2 ? L.caps() : L.cart();
    fly += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(.3)">' + BDEF + HDEF + inner + '</g>'; });
  const on = e === undefined ? 6 : 1 + FLY43.filter(([i, t0]) => e < t0).length;
  let s = laborS(t, Object.assign({}, LAB43, { on: on }));
  s += elbow43(SX43, SY43, SZ43, t, { l: l, wob: e === undefined ? 0 : 6 * Math.sin(t * 6) });
  const fa = ev.fast; if (e === undefined && fa !== undefined && ev.loop === undefined) s += ring43(t, 0, 10, 120) + SL43(0, 10, 1100, 'Drei Gelenke', 'eine Kapsel', (fa - 1) / .4, 760);
  return W(s + fly + shadeS()); };
WMASC.h43hook = (ev, t, lt, sc) => { const Ls = sc.lines, gT = ev.loop === undefined ? Infinity : Ls[1].start + .2, e = t - gT; if (!(e >= 0)) return BIG3();
  const x = e < .45 ? lerp(220, 150, ease(cl(e / .35))) : e < 1.6 ? 150 : lerp(150, 220, ease(cl((e - 1.6) / .5)));
  return stay3([x, 1537 - (e > .9 && e < 1.25 ? 30 * Math.sin(Math.PI * (e - .9) / .35) : 0)], 1, { r: e < .45 ? -12 : e < 1.6 ? -14 : 0, nospin: 1, mood: 'shock' }); };

// ---------- Teil 1: Knochen und Knorpel ----------
WORLD.h43a = function (sc, ev, t, lt) { const p = ev.panel, p1 = ev.p1, p2 = ev.p2, a = ev.act, bo = cl((lt - .1) / .9), ca = p2 === undefined ? 0 : cl((p2 - 1.4) / .8);
  const wob = a !== undefined ? 8 * Math.sin(t * 4) : 0;
  let s = laborS(t, Object.assign({}, LAB43, { on: bo + ca, cur: p2 !== undefined ? 2 : 1 }));
  s += elbow43(SX43, SY43, SZ43, t, { l: [bo, ca, 0, 0, 0, 0], wob: wob, rot: p1 !== undefined && p2 === undefined ? 1 : 0 });
  if (p !== undefined && p1 === undefined) s += SL43(0, -200, 700, 'Oberarmknochen', 'Humerus', (p - .8) / .35) + SL43(40, 200, 1080, 'Elle', 'Ulna', (p - 1.6) / .35) + SL43(-60, 220, 1180, 'Speiche', 'Radius', (p - 2.2) / .35);
  if (p1 !== undefined && p2 === undefined) s += ring43(t, 34, 4, 34) + ring43(t, -36, 4, 34) + ring43(t, -14, 24, 26);
  if (p2 !== undefined) s += SL43(34, 6, 800, 'Gelenkknorpel', 'Cartilago articularis', (p2 - 1.8) / .35);
  return W(s + shadeS(), slot(ev, [['panel', 'Schicht 1: Knochen'], ['p1', 'Drei Gelenke: Beugen und Drehen', 'hot'], ['p2', 'Schicht 2: Knorpel'], ['act', 'Glatt aneinander']])); };
WMASC.h43a = (ev, t) => { const p1 = ev.p1; if (p1 !== undefined && ev.p2 === undefined) { const j = Math.sin(Math.PI * cl((p1 - .4) / .5)); return stay3([220, 1537 - 26 * j], 1, { r: 0, nospin: 1, mood: 'happy' }); } return BIG3(); };

// ---------- Teil 2: Kapsel und Baender ----------
WORLD.h43b = function (sc, ev, t, lt) { const p = ev.panel, p1 = ev.p1, p2 = ev.p2, a = ev.act; const cap = p === undefined ? 0 : cl((p - 1.6) / .9), lig = p2 === undefined ? 0 : cl((p2 - 1.2) / .9);
  let s = laborS(t, Object.assign({}, LAB43, { on: 2 + cap + lig, cur: p2 !== undefined ? 4 : 3 }));
  s += elbow43(SX43, SY43, SZ43, t, { l: [1, 1, cap, lig, 0, 0], rot: a !== undefined ? 1 : 0 });
  if (p !== undefined && p2 === undefined) s += SL43(116, -40, 760, 'Gelenkkapsel', 'Capsula articularis', (p - 2.2) / .35);
  if (p1 !== undefined && p2 === undefined) s += SL43(20, 5, 1100, 'Gelenkflüssigkeit', 'Synovia', (p1 - .4) / .35, 760);
  if (p2 !== undefined) s += SL43(88, 10, 780, 'Seitenbänder', 'Ligg. collateralia', (p2 - 1.8) / .35) + SL43(-38, 30, 1100, 'Ringband', 'Lig. anulare radii', (p2 - 3) / .35, 760);
  if (a !== undefined) s += ring43(t, -38, 24, 60);
  return W(s + shadeS(), slot(ev, [['panel', 'Schicht 3: eine Kapsel für drei'], ['p1', 'Gelenkflüssigkeit schmiert'], ['p2', 'Schicht 4: Bänder'], ['act', 'Ringband hält die Speiche', 'hot']])); };
WMASC.h43b = (ev, t) => { if (ev.act !== undefined) { const w = Math.sin(t * 4) * .6; return stay3([220 + 6 * w, 1537], 1, { r: 6 * w, nospin: 1 }); } return BIG3(); };

// ---------- Teil 3: Muskeln und Nerv ----------
WORLD.h43c = function (sc, ev, t, lt) { const p = ev.panel, p1 = ev.p1, p2 = ev.p2, a = ev.act; const mu = p === undefined ? 0 : cl((p - 1.4) / 1), nv = p2 === undefined ? 0 : cl((p2 - 3.4) / 1.2);
  let s = laborS(t, Object.assign({}, LAB43, { on: 4 + mu + nv, cur: p2 !== undefined ? 6 : 5 }));
  s += elbow43(SX43, SY43, SZ43, t, { l: [1, 1, 1, 1, mu, nv], zap: a !== undefined ? 1 : 0 });
  if (p !== undefined && p2 === undefined) s += SL43(-30, -200, 700, 'Bizeps', 'M. biceps brachii', (p - 1.8) / .35) + SL43(80, -160, 900, 'Trizeps (hinten)', 'M. triceps brachii', (p - 3.2) / .35);
  if (p1 !== undefined && p2 === undefined) s += ring43(t, -34, 54, 36) + ring43(t, 34, 10, 40);
  if (p2 !== undefined) s += SL43(100, -40, 1090, 'Ellennerv', 'N. ulnaris', (p2 - 3.8) / .35, 760);
  if (a !== undefined) s += ring43(t, 104, -40, 50);
  return W(s + shadeS(), slot(ev, [['panel', 'Schicht 5: Bizeps und Trizeps'], ['p1', 'Sehnen an Speiche und Elle'], ['p2', 'Schicht 6: Ellennerv', 'hot'], ['act', 'Kribbeln: Musikknochen', 'hot']])); };
WMASC.h43c = (ev, t) => { const a = ev.act; if (a !== undefined) { const w = Math.sin(t * 18) * (1 - cl(a / 1.5)); return stay3([220 + 5 * w, 1537], 1, { r: 4 * w, nospin: 1, mood: 'shock' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.h43out = function (sc, ev, t, lt) { const sv = ev.save; let s = laborS(t, Object.assign({}, LAB43, { noList: 1 }));
  s += elbow43(SX43, SY43 + 140 * (sv === undefined ? 0 : ease(cl(sv / .6))), SZ43 * (sv === undefined ? 1 : lerp(1, .62, ease(cl(sv / .6)))), t, { l: [1, 1, 1, 1, 1, 1] });
  return W(s + shadeS()); };
WMASC.h43out = (ev, t) => BIG3();

['h43hook', 'h43a', 'h43b', 'h43c', 'h43out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(polishZ(inner(sc, ev, t, lt, E), t, { licht: [640, 800, 560, '#A8E63C', .12], dust: '#DFF8B0', vig: .5 }), sc, t, lt, '#A8E63C'); });
