// C022 "Warum laesst eine Banane anderes Obst schneller reifen?" (Chemie, Skript 4 mit Look-Regeln, Kostuem C1 Laborkittel), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Kuechentisch am Abend (Haengelampe, Regal mit Glaesern, Obstschale mit Bananen, Aepfeln und harten Avocados, Papiertuete).
// Einstieg: Schalti klopft auf eine harte Avocado (klonk), legt eine Banane dazu, die Avocado wird weich. Teil 1: die eine Lupe (Ethylen-Molekuel steigt auf).
// Teil 2: Wissenschaftsmodus (Kettenreaktion: Fruechte faerben sich, geben selbst mehr Gas ab). Teil 3: Papiertuete haelt das Gas, danach getrennte Schalen.
// Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/C022.
var ACc22 = '#FF6BD6', STc22 = '#0B1020', XCc22 = 300, GCc22 = 1150, XFc22 = 220, GFc22 = 1537;
var BGc22 = null;
function table22c(t, o) { o = o || {};
  if (!BGc22) { let b = '<defs><linearGradient id="wl22" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A3A"/><stop offset="1" stop-color="#5A4048"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#wl22)"/>';
    // Ebene 1: Fenster mit Abendhimmel, Regal mit Glaesern
    b += '<rect x="620" y="560" width="380" height="300" fill="#2A3A6A"/><rect x="620" y="760" width="380" height="100" fill="#E88A5A" opacity=".6"/><circle cx="900" cy="740" r="40" fill="#FFB070"/><rect x="610" y="550" width="400" height="320" fill="none" stroke="#C9A878" stroke-width="18"/><path d="M810 550 V870" stroke="#C9A878" stroke-width="12"/>';
    b += '<rect x="80" y="640" width="400" height="16" fill="#8A6444"/><rect x="80" y="780" width="400" height="16" fill="#8A6444"/>'; [[110, 640, '#E86A6A'], [190, 640, '#FFD23F'], [270, 640, '#7CB342'], [350, 640, '#E8A040'], [130, 780, '#C8A060'], [240, 780, '#9A6BFF'], [360, 780, '#E86A6A']].forEach(([x, y, c]) => { b += '<rect x="' + x + '" y="' + (y - 90) + '" width="60" height="90" rx="10" fill="' + c + '" opacity=".75" stroke="' + STc22 + '" stroke-width="4"/><rect x="' + (x - 4) + '" y="' + (y - 100) + '" width="68" height="16" rx="5" fill="#C9CFDB" stroke="' + STc22 + '" stroke-width="4"/>'; });
    // Ebene 2: Tisch
    b += shadZ(540, 1150, 520, 30, .5) + '<rect x="40" y="960" width="1000" height="40" rx="8" fill="#B07A4A" stroke="' + STc22 + '" stroke-width="6"/><rect x="40" y="960" width="1000" height="10" fill="#D09A6A"/><rect x="80" y="1000" width="30" height="150" fill="#7A5232"/><rect x="970" y="1000" width="30" height="150" fill="#7A5232"/>';
    // Ebene 3: Boden mit Teppich, Stuhl vorn
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#5A3A30"/>'; for (let i = 0; i < 9; i++) b += '<path d="M0 ' + (1170 + i * i * 9) + ' H1080" stroke="#4A2E26" stroke-width="3"/>';
    b += '<ellipse cx="540" cy="1520" rx="520" ry="200" fill="#8A4A5A" opacity=".7"/><ellipse cx="540" cy="1520" rx="440" ry="160" fill="none" stroke="#E8C060" stroke-width="6" opacity=".5" stroke-dasharray="18 12"/>';
    b += shadZ(880, 1880, 200, 20, .5) + '<rect x="740" y="1680" width="300" height="40" rx="10" fill="#9A6A40" stroke="' + STc22 + '" stroke-width="6"/><rect x="760" y="1720" width="24" height="200" fill="#7A5232"/><rect x="1000" y="1720" width="24" height="200" fill="#7A5232"/><rect x="980" y="1420" width="40" height="270" rx="10" fill="#9A6A40" stroke="' + STc22 + '" stroke-width="6"/>';
    BGc22 = b; }
  let s = BGc22 + '<path d="M540 0 V420" stroke="#1A1A22" stroke-width="6"/><path d="M460 470 Q540 400 620 470 Z" fill="#E8C060" stroke="' + STc22 + '" stroke-width="5"/><g style="mix-blend-mode:screen">' + glowZ(540, 520, 520, '#FFD890', .45) + '</g><path d="M470 470 L240 960 H840 L610 470 Z" fill="#FFE2A0" opacity=".07"/>';
  return s; }
function banana22c(x, y, r, ripe) { const c = ripe > .5 ? '#FFD23F' : '#B8D040'; let s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M-70 0 Q0 60 70 -10 Q0 30 -70 -14 Z" fill="' + c + '" stroke="' + STc22 + '" stroke-width="5" stroke-linejoin="round"/><path d="M70 -10 l12 -8" stroke="#5A3A26" stroke-width="8" stroke-linecap="round"/>'; if (ripe > .7) for (let i = 0; i < 4; i++) s += '<circle cx="' + (-40 + i * 24) + '" cy="' + (10 + 4 * (i % 2)) + '" r="4" fill="#6A4A2A"/>'; return s + '</g>'; }
function avo22c(x, y, ripe) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="0" rx="40" ry="54" fill="' + mxd('#4A7A2A', '#2A3A1A', ripe) + '" stroke="' + STc22 + '" stroke-width="5"/><ellipse cx="-12" cy="-18" rx="10" ry="16" fill="#fff" opacity=".15"/></g>'; }
function apple22c(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="40" fill="#E84A4A" stroke="' + STc22 + '" stroke-width="5"/><path d="M' + x + ' ' + (y - 40) + ' v-16" stroke="#5A3A26" stroke-width="6"/><ellipse cx="' + (x + 12) + '" cy="' + (y - 54) + '" rx="14" ry="7" fill="#7CB342"/>'; }
// Ethylen-Molekuel (zwei C, Doppelbindung, vier H)
function eth22c(x, y, s, a) { return '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + (a || 0).toFixed(0) + ') scale(' + s + ')"><path d="M-22 -4 H22 M-22 4 H22" stroke="#F4F6FB" stroke-width="4"/><path d="M-22 0 l-18 -18 M-22 0 l-18 18 M22 0 l18 -18 M22 0 l18 18" stroke="#F4F6FB" stroke-width="4"/><circle cx="-22" cy="0" r="12" fill="#3A3A44" stroke="#F4F6FB" stroke-width="3"/><circle cx="22" cy="0" r="12" fill="#3A3A44" stroke="#F4F6FB" stroke-width="3"/>' + [[-40, -18], [-40, 18], [40, -18], [40, 18]].map(([a, b]) => '<circle cx="' + a + '" cy="' + b + '" r="8" fill="#F4F6FB"/>').join('') + '</g>'; }
function bowl22c(t, o) { o = o || {}; const r = o.ripe || 0; let s = shadZ(600, 966, 190, 16, .5) + '<path d="M420 900 Q600 1020 780 900 Z" fill="#E8E2D8" stroke="' + STc22 + '" stroke-width="6"/><path d="M420 900 H780" stroke="' + STc22 + '" stroke-width="6"/>';
  s += avo22c(520, 880, r) + avo22c(610, 870, r * .9) + apple22c(700, 880) + (o.banana ? banana22c(600, 830, -8, 1) : ''); return s; }

// ---------- Einstieg ----------
WORLD.c22Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = table22c(t);
  const ba = lt > 1.4, rp = cl((lt - 1.8) / 1.4); s += bowl22c(t, { banana: ba, ripe: rp });
  if (lt > .6 && lt < 1.2) s += '<g transform="translate(560 720) rotate(-6)"><rect x="-100" y="-44" width="200" height="80" rx="14" fill="#7CB342" stroke="' + STc22 + '" stroke-width="5"/>' + svgT(0, 12, 'KLONK', 44, STc22) + '</g>';
  if (lt > 1.1 && lt < 1.5) s += banana22c(lerp(XCc22 + 60, 600, cl((lt - 1.1) / .3)), lerp(GCc22 - 120, 830, cl((lt - 1.1) / .3)), -8, 1);
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(860 760)"><path d="M-70 120 L-60 -40 H60 L70 120 Z" fill="#C8A070" stroke="' + STc22 + '" stroke-width="5"/><path d="M-60 -40 l20 -20 h80 l20 20" fill="#B08A5A" stroke="' + STc22 + '" stroke-width="5"/></g>'; }
  return W(s + shade3()); };
WMASC.c22Hook = (ev, t, lt) => { if (lt < .6) return stay3([lerp(XCc22 - 60, XCc22, ease(cl(lt / .6))), GCc22], 1, { r: 0, mood: 'happy' });
  if (lt < 1.2) { const j = Math.sin(Math.PI * cl((lt - .6) / .3)); return stay3([XCc22, GCc22 - 10 * j], 1, { r: 8 * j, mood: 'shock' }); }
  return stay3([XCc22, GCc22], 1, { r: 3 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'cool' }); };

// ---------- Teil 1: Ein Reifegas (die eine Lupe) ----------
function lupe22c(t, ev) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#1A1626"/>' + glowZ(0, 120, 220, '#FFD23F', .2) + banana22c(0, 180, -6, 1);
  for (let i = 0; i < 5; i++) { const q = (t * .35 + i / 5) % 1; s += eth22c(-160 + i * 80 + 30 * Math.sin(t + i), 140 - 380 * q, 1.2, 30 * Math.sin(t * .7 + i)); }
  if (ev.unsicht !== undefined) s += '<g opacity="' + cl(ev.unsicht / .5).toFixed(2) + '">' + svgT(0, -260, 'Ethylen', 40, '#FFE14D') + '</g>';
  return s; }
WORLD.c22Gas = function (sc, ev, t, lt) { let s = table22c(t) + bowl22c(t, { banana: 1, ripe: .3 }); const k = ev.gas === undefined ? 0 : ease(cl((ev.gas - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(540, 800, 220, lupe22c(t, ev), k, 600, 860);
  return W(s + shade3(), slot(ev, [['gas', 'Reifegas: Ethylen'], ['unsicht', 'Unsichtbar, kaum zu riechen'], ['signal', 'Signal: Jetzt reif werden', 'hot']])); };
WMASC.c22Gas = (ev, t, lt) => stay3([XCc22 - 40, GCc22], 1, { r: 3 * Math.sin(t * 2), mood: ev.signal !== undefined ? 'shock' : 'happy' });

// ---------- Teil 2: Es steckt an (Wissenschaftsmodus) ----------
function sci22c(t, ev) { const na = ev.nachbar, me = ev.mehr, ke = ev.kette; if (na === undefined) return ''; const k = ease(cl(na / .5)); let s = cardZ(540, 870, 860, 500, ACc22, k) + '<g opacity="' + k.toFixed(2) + '">';
  const st = me === undefined ? 0 : 1 + (ke === undefined ? cl(me / 2) : 1 + cl(ke / 1.5)); const X = [230, 410, 590, 770, 900];
  s += banana22c(230, 900, 0, 1);
  for (let i = 1; i < 5; i++) { const r = cl(st - (i - 1) * .5); s += avo22c(X[i] - 30, 900, r) + (r > .6 ? '<g style="mix-blend-mode:screen">' + glowZ(X[i] - 30, 900, 70, '#FFD23F', .35) + '</g>' : ''); }
  const n = 3 + Math.floor(6 * cl(st / 2)); for (let i = 0; i < n; i++) { const q = (t * .4 + i / n) % 1, src = X[Math.min(4, Math.floor(i * 5 / n))] - 30; s += eth22c(src + 100 * q, 840 - 140 * q, .7, 40 * q); }
  s += svgT(540, 1080, ke !== undefined ? 'mehr Gas, mehr Reifen' : 'Nachbarn reifen mit', 34, '#F4F6FB');
  return s + '</g>'; }
WORLD.c22Steckt = function (sc, ev, t, lt) { const bg = fuse33(table22c(t) + bowl22c(t, { banana: 1, ripe: .5 }), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci22c(t, ev) + '</g>' + shade3(), slot(ev, [['nachbar', 'Wirkt auf viele Früchte daneben'], ['mehr', 'Die geben selbst mehr ab', 'hot'], ['kette', 'Schaukelt sich hoch']])); };
WMASC.c22Steckt = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCc22, XFc22, ease(k)), lerp(GCc22, GFc22, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFc22, GFc22], 1, { r: 2 * Math.sin(t * 2), mood: ev.mehr !== undefined && ev.kette === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Der Tueten-Trick ----------
function bag22c(x, y, k, t, inside) { const e = back(cl(k)); let s = '<g transform="translate(' + x + ' ' + y + ') scale(' + e.toFixed(2) + ')">' + shadZ(0, 130, 110, 14, .4) + '<path d="M-100 130 L-86 -80 H86 L100 130 Z" fill="#C8A070" stroke="' + STc22 + '" stroke-width="6"/><path d="M-86 -80 l24 -24 h124 l24 24" fill="#B08A5A" stroke="' + STc22 + '" stroke-width="6"/>';
  if (inside) { s += '<g opacity=".8"><clipPath id="bc22"><path d="M-90 120 L-80 -76 H80 L90 120 Z"/></clipPath><g clip-path="url(#bc22)">' + avo22c(-30, 70, cl(inside)) + banana22c(30, 40, -20, 1); for (let i = 0; i < 5; i++) s += eth22c(-50 + 25 * i + 10 * Math.sin(t * 2 + i), -20 + 30 * Math.sin(t * 1.5 + i * 2), .5, 20 * i); s += '</g></g>'; }
  return s + '</g>'; }
WORLD.c22Tuete = function (sc, ev, t, lt) { const tu = ev.tuete, sc2 = ev.schnell, ge = ev.getrennt; let s = table22c(t);
  if (ge === undefined) s += bowl22c(t, { banana: tu === undefined, ripe: .2 }) + (tu !== undefined ? bag22c(820, 840, cl(tu / .4), t, sc2 === undefined ? .2 : .2 + .8 * cl(sc2 / 1.5)) : '');
  if (sc2 !== undefined && ge === undefined) s += svgT(820, 690, 'Gas bleibt drin', 32, '#FFE14D');
  if (ge !== undefined) { const k = ease(cl(ge / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + shadZ(330, 966, 130, 14, .5) + '<path d="M210 900 Q330 990 450 900 Z" fill="#E8E2D8" stroke="' + STc22 + '" stroke-width="6"/>' + banana22c(330, 870, -6, 1) + shadZ(760, 966, 130, 14, .5) + '<path d="M640 900 Q760 990 880 900 Z" fill="#E8E2D8" stroke="' + STc22 + '" stroke-width="6"/>' + avo22c(720, 875, .1) + apple22c(800, 880) + '<path d="M540 830 V950" stroke="#F4F6FB" stroke-width="6" stroke-dasharray="12 10"/></g>'; }
  return W(s + shade3(), slot(ev, [['tuete', 'Ab in die Papiertüte'], ['schnell', 'Reift schneller', 'hot'], ['getrennt', 'Getrennt hält länger']])); };
WMASC.c22Tuete = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.tuete === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFc22, XCc22, ease(k)), lerp(GFc22, GCc22, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCc22, GCc22], 1, { r: 3 * Math.sin(t * 2), mood: ev.schnell !== undefined && ev.getrennt === undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.c22Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(table22c(t) + bowl22c(t, { banana: 1, ripe: .6 }) + '<defs><linearGradient id="odc22" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odc22)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c22Out = (ev, t, lt) => stay3([XCc22, GCc22 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c22Hook', 'c22Gas', 'c22Steckt', 'c22Tuete', 'c22Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFE2A0' }), sc, t, lt, ACc22); });
