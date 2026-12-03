// B010 "Schmeckst du suess wirklich nur vorne auf der Zunge?" (Bio, Skript Anatomie mit Look-Regeln, Kostuem Skelett), stumme Demo v1 (3.12.2026).
// Ort: Bio-Saal mit Tafel und Schulskelett (classK, skelK). Grossbild an der Tafel: die Zunge von oben.
// Einstieg: alte Zungenkarte an der Tafel, das Skelett leckt an einer Zitrone, die ganze Zunge leuchtet auf. Teil 1: Zonen verschwinden, fuenf Richtungen ueberall.
// Teil 2: Zoom auf Papille und Geschmacksknospe mit Sinneszellen in fuenf Farben. Teil 3: Zeitleiste 1901 (Kurve) und 1942 (Buch), daraus wird falsch die Karte.
// Grenze: nur Aufbau, kein Rat, nichts zu Krankheiten. Lateinische Begriffe nur im Bild. Nutzt classK, skelK, chalkK, ringK, slot, stay3, look3.
var TC10 = ['#FF8FCB', '#FFE14D', '#5CE1FF', '#7CF29A', '#C8A0FF'], TN10 = ['süß', 'sauer', 'salzig', 'bitter', 'umami'];
// Zunge von oben, um 0/0, rund 260 x 340 (gedreht, Spitze nach links). zones 0..1 (alte Karte), all 0..1 (ueberall), glow 0..1
function tongue10b(t, o) { o = o || {}; let s = '<g transform="rotate(-90)"><path d="M-120 -170 Q-140 60 -80 150 Q0 210 80 150 Q140 60 120 -170 Q0 -200 -120 -170 Z" fill="#E87A8A" stroke="#0B1020" stroke-width="6"/><path d="M0 -170 V120" stroke="#C85A6A" stroke-width="6"/>';
  for (let i = 0; i < 40; i++) { const x = -100 + 200 * rnd(i + 5000), y = -150 + 280 * rnd(i + 5001); if (Math.abs(x) > 110 - Math.max(0, y) * .2) continue; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="4" fill="#F4A0AA"/>'; }
  const z = cl(o.zones || 0); if (z > 0) { s += '<g opacity="' + (z * .8).toFixed(2) + '"><path d="M-80 130 Q0 190 80 130 L60 80 Q0 110 -60 80 Z" fill="' + TC10[0] + '"/><path d="M-110 -20 Q-120 60 -80 100 L-60 70 Q-80 20 -70 -30 Z M110 -20 Q120 60 80 100 L60 70 Q80 20 70 -30 Z" fill="' + TC10[2] + '"/><path d="M-120 -160 Q-125 -80 -110 -40 L-70 -50 Q-80 -110 -80 -150 Z M120 -160 Q125 -80 110 -40 L70 -50 Q80 -110 80 -150 Z" fill="' + TC10[1] + '"/><path d="M-110 -170 Q0 -195 110 -170 L80 -150 Q0 -165 -80 -150 Z" fill="' + TC10[3] + '"/></g>'; }
  const a = cl(o.all || 0); if (a > 0) for (let i = 0; i < 30; i++) { const x = -90 + 180 * rnd(i + 5100), y = -150 + 270 * rnd(i + 5101); if (Math.abs(x) > 100 - Math.max(0, y) * .2) continue; s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="9" fill="' + TC10[i % 5] + '" opacity="' + (a * (.7 + .3 * Math.sin(t * 3 + i))).toFixed(2) + '" stroke="#0B1020" stroke-width="2"/>'; }
  if (o.glow > 0) s += '<path d="M-120 -170 Q-140 60 -80 150 Q0 210 80 150 Q140 60 120 -170 Q0 -200 -120 -170 Z" fill="#FFE14D" opacity="' + (.5 * cl(o.glow) * (.6 + .4 * Math.sin(t * 20))).toFixed(2) + '"/>';
  return s + '</g>'; }
function legend10b(k, x, y) { let s = '<g opacity="' + cl(k).toFixed(2) + '">'; for (let i = 0; i < 5; i++) s += '<circle cx="' + x + '" cy="' + (y + i * 34) + '" r="10" fill="' + TC10[i] + '"/>' + chalkK(x + 20, y + i * 34 + 9, TN10[i], 24, 'start'); return s + '</g>'; }
function lemon10b(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse rx="50" ry="36" fill="#FFE14D" stroke="#0B1020" stroke-width="5"/><path d="M48 -6 l14 6 l-14 6" fill="#FFE14D" stroke="#0B1020" stroke-width="4"/><ellipse cx="-14" cy="-12" rx="14" ry="6" fill="#fff" opacity=".4"/></g>'; }

// ---------- Einstieg ----------
WORLD.b10Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const gl = lt > 1.4 && lt < 3 ? 1 - cl((lt - 2.4) / .6) : 0;
  const close = '<g transform="translate(-90 0) scale(.55)">' + tongue10b(t, { zones: lo === undefined ? 1 : 1 - cl(lo / 1), glow: gl }) + '</g>' + legend10b(1, 90, -70) + (lo !== undefined ? chalkK(0, -110, 'Stimmt das?', 30, 'middle', cl(lo / .5)) : '');
  let s = classK(t, { close: close }) + '<g id="figurK">' + skelK(SKX, SKY, SKA, t, { smile: 1, lean: gl > 0 ? 8 * Math.sin(t * 30) : 0 }) + '</g>';
  if (lt > .6 && lt < 1.6) s += lemon10b(lerp(SKX + 140, SKX + 40, cl((lt - .6) / .6)), lerp(1000, 760, cl((lt - .6) / .6)), .8);
  if (lt > 1.4 && lt < 2.4) s += '<g transform="translate(' + (SKX - 230) + ' 640) rotate(-6)"><rect x="-100" y="-44" width="200" height="80" rx="14" fill="#FFE14D" stroke="#0B1020" stroke-width="5"/>' + svgT(0, 12, 'SAUER!', 42, '#0B1020') + '</g>';
  return W(s + shade3()); };
WMASC.b10Hook = (ev, t, lt) => { const j = lt > 1.4 && lt < 2 ? Math.sin(Math.PI * cl((lt - 1.4) / .6)) : 0; return stay3([220, 1537 - 30 * j], 1, { r: -10 * j, mood: ev.loop !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Ueberall alles ----------
WORLD.b10Alles = function (sc, ev, t, lt) { const fa = ev.falsch, ue = ev.ueberall, zo = ev.zonen; const z = fa === undefined ? 1 : 1 - cl((fa - .3) / .8), a = ue === undefined ? 0 : cl(ue / 1.2);
  let close = '<g transform="translate(-90 0) scale(.55)">' + tongue10b(t, { zones: z, all: a }) + '</g>' + legend10b(1, 90, -70);
  if (fa !== undefined && ue === undefined) close += '<path d="M-200 -90 L20 90 M20 -90 L-200 90" stroke="#FF6B6B" stroke-width="10" opacity="' + cl(fa / .4).toFixed(2) + '"/>';
  if (zo !== undefined) close += chalkK(-90, 120, 'kleine Unterschiede, keine Zonen', 22, 'middle', cl(zo / .5));
  const s = classK(t, { close: close }) + '<g id="figurK">' + skelK(SKX, SKY, SKA, t, { smile: 1 }) + '</g>';
  return W(s + shade3(), slot(ev, [['falsch', 'Die Karte ist falsch'], ['ueberall', 'Alle fünf überall, wo Knospen sitzen', 'hot'], ['zonen', 'Keine festen Zonen']])); };
WMASC.b10Alles = (ev, t, lt) => stay3([220, 1537], 1, { r: 2 * Math.sin(t * 2), mood: ev.ueberall !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Die Knospen ----------
function bud10b(t, ze) { let s = '<path d="M-260 60 Q-200 -10 -140 60 Q-80 -10 -20 60 Q40 -10 100 60 Q160 -10 220 60 V100 H-260 Z" fill="#E87A8A" stroke="#0B1020" stroke-width="5"/>' + chalkK(-200, -30, 'Papillen', 24, 'middle');
  s += '<g transform="translate(150 -20)"><ellipse rx="74" ry="96" fill="#F4C0C8" stroke="#0B1020" stroke-width="5"/>'; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, c = ze ? TC10[i % 5] : '#E8A0AA'; s += '<ellipse cx="' + (Math.cos(a) * 32).toFixed(0) + '" cy="' + (Math.sin(a) * 50).toFixed(0) + '" rx="14" ry="34" fill="' + c + '" transform="rotate(' + (a * 180 / Math.PI + 90).toFixed(0) + ' ' + (Math.cos(a) * 32).toFixed(0) + ' ' + (Math.sin(a) * 50).toFixed(0) + ')" stroke="#0B1020" stroke-width="2"/>'; } s += '<circle cy="-96" r="8" fill="#0B1020"/></g>' + chalkK(150, 110, 'Geschmacksknospe', 22, 'middle') + chalkK(150, 132, 'Caliculus gustatorius', 16, 'middle', .6);
  s += '<path d="M-60 40 L80 -60" stroke="#A8E63C" stroke-width="4" stroke-dasharray="10 8"/>';
  return s; }
WORLD.b10Knospe = function (sc, ev, t, lt) { const pa = ev.papille, ze = ev.zellen; const close = pa === undefined ? '<g transform="translate(-90 0) scale(.55)">' + tongue10b(t, { all: 1 }) + '</g>' + legend10b(1, 90, -70) : '<g transform="translate(70 0) scale(.9)">' + bud10b(t, ze !== undefined) + (pa !== undefined ? chalkK(-180, 140, 'einige Tausend', 26, 'middle') : '') + '</g>';
  const s = classK(t, { close: close }) + '<g id="figurK">' + skelK(SKX, SKY, SKA, t, { smile: 1 }) + '</g>';
  return W(s + shade3(), slot(ev, [['papille', 'Einige Tausend Knospen, meist in Papillen'], ['zellen', 'Jede Knospe: mehrere Richtungen', 'hot']])); };
WMASC.b10Knospe = (ev, t, lt) => stay3([220, 1537], 1, { r: 2 * Math.sin(t * 2), mood: ev.zellen !== undefined ? 'shock' : 'happy' });

// ---------- Teil 3: Der Irrtum ----------
WORLD.b10Irrtum = function (sc, ev, t, lt) { const ja = ev['1901'], bu = ev.buch; let close = '';
  if (ja !== undefined) { const k = cl(ja / .5); close += '<g opacity="' + k.toFixed(2) + '">' + chalkK(-180, -80, '1901', 34, 'middle') + '<path d="M-280 40 Q-230 -20 -180 10 Q-130 40 -80 0" stroke="#F4F6FB" stroke-width="5" fill="none"/><path d="M-280 60 H-80" stroke="#F4F6FB" stroke-width="3" opacity=".6"/>' + chalkK(-180, 100, 'kleine Unterschiede', 20, 'middle') + '</g>'; }
  if (bu !== undefined) { const k = cl(bu / .5), m = cl((bu - 1.4) / .8); close += '<g opacity="' + k.toFixed(2) + '">' + chalkK(30, -80, '1942', 34, 'middle') + '<path d="M-30 -40 h60 v100 h-60 Z M30 -40 h60 v100 h-60 Z" fill="#5CA8FF" stroke="#F4F6FB" stroke-width="3"/><path d="M-20 -10 Q0 -40 20 -20" stroke="#FFE14D" stroke-width="5" fill="none"/>' + chalkK(30, 100, 'neu gezeichnet', 20, 'middle') + '</g><path d="M110 10 h40" stroke="#F4F6FB" stroke-width="5" opacity="' + m.toFixed(2) + '"/><g opacity="' + m.toFixed(2) + '" transform="translate(240 0) scale(.32)">' + tongue10b(t, { zones: 1 }) + '</g>' + chalkK(240, 100, 'falsch gelesen', 20, 'middle', m); }
  const s = classK(t, { close: '<g transform="translate(80 0) scale(.86)">' + close + '</g>' }) + '<g id="figurK">' + skelK(SKX, SKY, SKA, t, { smile: 1 }) + '</g>';
  return W(s + shade3(), slot(ev, [['1901', '1901: kleine Unterschiede gemessen'], ['buch', '1942 neu gezeichnet, falsch gelesen', 'hot']])); };
WMASC.b10Irrtum = (ev, t, lt) => { const rh = ev.rehook; const j = rh !== undefined && ev['1901'] === undefined ? Math.sin(Math.PI * cl(lt / .6)) : 0; return stay3([220, 1537 - 30 * j], 1, { r: -8 * j, mood: ev.buch !== undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.b10Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(classK(t, { close: '<g transform="translate(-90 0) scale(.55)">' + tongue10b(t, { all: 1 }) + '</g>' + legend10b(1, 90, -70) }) + '<g id="figurK">' + skelK(SKX, SKY, SKA, t, { smile: 1 }) + '</g><defs><linearGradient id="odb10" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odb10)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b10Out = (ev, t, lt) => stay3([220, 1537 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

// Look wie B019 (Anatomie): Lichtfleck am Boden, Staub, Schluss-Look
['b10Hook', 'b10Alles', 'b10Knospe', 'b10Irrtum', 'b10Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(polishZ(inner(sc, ev, t, lt, E), t, { boden: 'pool', bodenCol: '#FFF3C4', dust: '#FFF3C4' }), sc, t, lt, '#A8E63C'); });
