// B003 "Haben T. rex und Stegosaurus je gegeneinander gekaempft?" (Bio, Dino-Skript mit Look-Regeln, Kostuem B1 Dino-Forscher), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Kino mit Leinwand (Einstieg), Jura-Ebene mit Araukarien (Teil 1), Kreide-Ebene mit Blueten und Laubbaeumen (Teil 2), Zeitstrahl am Himmel (Teil 3).
// Einstieg: auf der Leinwand rennen beide aufeinander zu, laufen aber auf dem Zeitstrahl aneinander vorbei. Stegosaurus als eigene Zeichnung (stego03b), T. rex als rexd.
// Teil 3: Zeitstrahl rund 150 Mio., rund 66 Mio., heute; Abstaende als Klammern. Nutzt rexd, ferntD, lowD (viz_dino.js), slot, stay3, look3, cardZ.
var STb03 = '#0B1020', XCb03 = 220, GCb03 = 1537, RYb03 = 1110;
// Stegosaurus, Ursprung an den Fuessen, schaut nach links. o: walk, flip, id, tail (Schwanz schlagen 0..1)
function stego03b(x, y, s, t, o) { o = o || {}; const wk = o.walk ? 1 : 0, ph = t * 9, bob = wk ? -6 * Math.abs(Math.sin(ph)) : -2 * Math.sin(t * 2), sw = 10 * Math.sin(t * 1.5) + 30 * cl(o.tail || 0) * Math.sin(t * 8), K = 'stroke="' + STb03 + '" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
  let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + (o.shadow === 0 ? '' : '<ellipse cx="20" cy="4" rx="300" ry="26" fill="#000" opacity=".22"/>');
  const leg = (lx, ly, a, w) => '<g transform="translate(' + lx + ' ' + (ly + bob) + ') rotate(' + a.toFixed(1) + ')"><path d="M-' + w + ' 0 h' + 2 * w + ' l-6 ' + (150) + ' h-' + (2 * w - 12) + ' Z" fill="#6A9A4A" ' + K + '/><path d="M-' + (w + 4) + ' 150 h' + (2 * w + 8) + ' v14 h-' + (2 * w + 8) + ' Z" fill="#4A6A34" ' + K + '/></g>';
  g += leg(-130, -150, wk * 14 * Math.sin(ph + 1), 26) + leg(120, -170, -wk * 14 * Math.sin(ph + 1), 34);
  g += '<g transform="translate(0 ' + bob.toFixed(1) + ')">';
  // Schwanz mit Stacheln
  g += '<g transform="translate(240 -230) rotate(' + sw.toFixed(1) + ')"><path d="M-20 -40 Q120 -60 230 -10 Q120 40 -20 50 Z" fill="#7AAA52" ' + K + '/>' + [[150, -40, -40], [180, -36, -20], [150, 30, 40], [180, 28, 20]].map(([a, b, r]) => '<path d="M' + a + ' ' + b + ' l' + (30 * Math.sin(r * Math.PI / 180)).toFixed(0) + ' ' + (b < 0 ? -70 : 70) + ' l14 ' + (b < 0 ? 66 : -66) + ' Z" fill="#F4E8D0" ' + K + '/>').join('') + '</g>';
  // Platten in zwei Reihen
  for (let i = 0; i < 9; i++) { const px = -170 + i * 48, py = -270 - 70 * Math.sin((i + .5) / 9 * Math.PI), h = 60 + 70 * Math.sin((i + .5) / 9 * Math.PI); g += '<path d="M' + (px - 26) + ' ' + (py + 30) + ' L' + px + ' ' + (py - h + 30) + ' L' + (px + 26) + ' ' + (py + 30) + ' Z" fill="' + (i % 2 ? '#E8783A' : '#F09A4A') + '" ' + K + '/>'; }
  // Koerper, Bauch, Kopf
  g += '<path d="M-200 -170 Q-180 -360 40 -360 Q260 -340 260 -200 Q240 -120 40 -110 Q-160 -110 -200 -170 Z" fill="#7AAA52" ' + K + '/><path d="M-160 -150 Q40 -100 220 -170" stroke="#C8E09A" stroke-width="22" fill="none" opacity=".7"/>';
  for (let i = 0; i < 6; i++) g += '<circle cx="' + (-120 + i * 60) + '" cy="' + (-260 + 20 * (i % 2)) + '" r="10" fill="#5A8A3A" opacity=".7"/>';
  g += '<path d="M-200 -170 Q-260 -150 -300 -130 Q-340 -110 -330 -90 Q-300 -80 -250 -110 Q-220 -130 -190 -140" fill="#7AAA52" ' + K + '/><circle cx="-300" cy="-118" r="6" fill="' + STb03 + '"/>';
  g += '</g>';
  g += leg(-90, -150, -wk * 14 * Math.sin(ph), 26) + leg(170, -170, wk * 14 * Math.sin(ph), 34);
  return g + '</g>'; }
var BJb03 = null, BKb03 = null;
function jura03b(t) { if (!BJb03) { let b = '<defs><linearGradient id="sj03" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4AA8E8"/><stop offset="1" stop-color="#FFE8C0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sj03)"/><circle cx="200" cy="640" r="56" fill="#FFF4C8"/>';
    b += '<path d="M0 950 L200 820 L380 900 L560 780 L760 880 L940 800 L1080 880 V1120 H0 Z" fill="#8A7AA8" stroke="' + STb03 + '" stroke-width="4"/>' + hazeZ(920, 180, '#FFF2D0', .5);
    [[860, 1010, 1.2], [980, 1020, .9], [120, 1015, .8]].forEach(([x, y, z]) => { b += '<rect x="' + (x - 8 * z) + '" y="' + (y - 300 * z) + '" width="' + (16 * z) + '" height="' + 300 * z + '" fill="#6A4A2E"/>'; for (let j = 0; j < 4; j++) b += '<ellipse cx="' + x + '" cy="' + (y - 300 * z + j * 50 * z) + '" rx="' + (70 + j * 12) * z + '" ry="' + 18 * z + '" fill="#2E6A3A" stroke="' + STb03 + '" stroke-width="4"/>'; });
    b += '<path d="M0 1010 Q540 980 1080 1010 V1920 H0 Z" fill="#8AB84A" stroke="' + STb03 + '" stroke-width="5"/>'; BJb03 = b; }
  return BJb03 + ferntD(1000, 1080, 200, t, 1) + lowD(t, 1, 1300); }
function kreide03b(t) { if (!BKb03) { let b = '<defs><linearGradient id="sk03" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A8AD8"/><stop offset="1" stop-color="#FFD8A8"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk03)"/><circle cx="880" cy="640" r="56" fill="#FFF4C8"/>';
    b += '<path d="M0 960 L160 880 L340 940 L520 860 L700 930 L880 860 L1080 930 V1120 H0 Z" fill="#7A8AB0" stroke="' + STb03 + '" stroke-width="4"/>' + hazeZ(930, 180, '#FFE8D0', .5);
    [[110, 1010, 1], [250, 1000, .8]].forEach(([x, y, z]) => { b += '<rect x="' + (x - 10 * z) + '" y="' + (y - 160 * z) + '" width="' + 20 * z + '" height="' + 160 * z + '" fill="#6A4A2E"/><circle cx="' + x + '" cy="' + (y - 200 * z) + '" r="' + 90 * z + '" fill="#3E8A4A" stroke="' + STb03 + '" stroke-width="4"/><circle cx="' + (x + 40 * z) + '" cy="' + (y - 230 * z) + '" r="' + 50 * z + '" fill="#4E9A5A"/>'; });
    b += '<path d="M0 1010 Q540 980 1080 1010 V1920 H0 Z" fill="#7CB342" stroke="' + STb03 + '" stroke-width="5"/>'; for (let i = 0; i < 14; i++) b += '<circle cx="' + (40 + rnd(i + 4900) * 1000).toFixed(0) + '" cy="' + (1040 + rnd(i + 4901) * 60).toFixed(0) + '" r="8" fill="' + ['#FFD23F', '#FF6BD6', '#F4F6FB'][i % 3] + '"/>';
    BKb03 = b; }
  return BKb03 + lowD(t, 0, 1300); }
function cinema03b(t, inner) { let s = '<rect width="1080" height="1920" fill="#1A0E1A"/><rect x="0" y="480" width="1080" height="40" fill="#5A1A2A"/>';
  s += '<rect x="80" y="560" width="920" height="520" fill="#0B0610"/><g transform="translate(80 560)"><clipPath id="cl03"><rect width="920" height="520"/></clipPath><g clip-path="url(#cl03)"><g transform="scale(.852 .52) translate(0 -480)">' + inner + '</g></g></g><rect x="70" y="550" width="940" height="540" fill="none" stroke="#C8A060" stroke-width="10"/>';
  s += '<path d="M0 480 Q60 800 0 1150 Z M1080 480 Q1020 800 1080 1150 Z" fill="#9A1A2A"/>';
  s += '<rect x="0" y="1150" width="1080" height="770" fill="#2A1420"/>'; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const y = 1300 + r * 150, x = 60 + c * 150 + (r % 2) * 60; s += '<rect x="' + x + '" y="' + y + '" width="120" height="110" rx="20" fill="#8A1A2A" stroke="' + STb03 + '" stroke-width="5"/><rect x="' + (x + 10) + '" y="' + (y + 10) + '" width="100" height="40" rx="12" fill="#A82A3A"/>'; }
  s += '<g style="mix-blend-mode:screen">' + glowZ(540, 820, 600, '#BFE2FF', .18) + '</g><path d="M540 1920 L80 1080 H1000 Z" fill="#BFE2FF" opacity=".04"/>';
  return s; }
// Zeitstrahl, Positionen in Mio. Jahren (links alt, rechts heute)
function line03b(k, show) { const X = m => 140 + (150 - m) / 150 * 800; let s = cardZ(540, 800, 940, 300, '#A8E63C', k) + '<g opacity="' + k.toFixed(2) + '"><path d="M120 820 H960" stroke="#F4F6FB" stroke-width="8"/><path d="M950 806 l20 14 l-20 14" fill="#F4F6FB"/>';
  [[150, 'Stegosaurus', '#7AAA52'], [66, 'T. rex', '#F58B3A'], [0, 'heute', '#5CA8FF']].forEach(([m, n, c]) => { s += '<circle cx="' + X(m) + '" cy="820" r="18" fill="' + c + '" stroke="' + STb03 + '" stroke-width="4"/>' + svgT(X(m), 780, n, 26, c) + svgT(X(m), 880, m ? 'rund ' + m + ' Mio.' : '', 22, '#F4F6FB'); });
  if (show > 0) { const a = cl(show), b = cl(show - 1); s += '<path d="M' + X(150) + ' 920 V940 H' + lerp(X(150), X(66), a).toFixed(0) + ' V920" stroke="#7AAA52" stroke-width="6" fill="none"/>' + svgT((X(150) + X(66)) / 2, 975, 'rund 80 Mio.', 24, '#7AAA52'); if (b > 0) s += '<path d="M' + X(66) + ' 920 V940 H' + lerp(X(66), X(0), b).toFixed(0) + ' V920" stroke="#5CA8FF" stroke-width="6" fill="none"/>' + svgT((X(66) + X(0)) / 2, 975, 'rund 66 Mio.', 24, '#5CA8FF'); }
  return s + '</g>'; }

// ---------- Einstieg (Kino) ----------
WORLD.b03Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const q = cl(lt / 2.4);
  let film = kreide03b(t) + stego03b(lerp(-200, 1300, q), RYb03, .5, t, { walk: 1, flip: 1, id: 'h1' }) + rexd(lerp(1300, -200, q), RYb03, .5, t, { run: 1, id: 'h2' });
  let s = cinema03b(t, film);
  if (lt > 1 && lt < 1.6) s += '<g transform="translate(540 700)"><rect x="-120" y="-44" width="240" height="80" rx="14" fill="#FFE14D" stroke="' + STb03 + '" stroke-width="5"/>' + svgT(0, 12, 'VERFEHLT', 40, STb03) + '</g>';
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(540 820)"><rect x="-200" y="-50" width="400" height="90" rx="16" fill="#0B1020" stroke="#5CA8FF" stroke-width="4"/>' + svgT(0, 8, 'Wer lebte näher an dir?', 28, '#5CA8FF') + '</g>'; }
  return W(s + shade3()); };
WMASC.b03Hook = (ev, t, lt) => { const j = lt > 1 && lt < 1.6 ? Math.sin(Math.PI * cl((lt - 1) / .6)) : 0; return stay3([XCb03, GCb03 - 30 * j], 1, { r: -10 * j, mood: ev.loop !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Der Stegosaurus (Jura) ----------
WORLD.b03Steg = function (sc, ev, t, lt) { const ze = ev.zeit, pl = ev.platten; let s = jura03b(t);
  const sx = lerp(1350, 640, ease(cl(lt / 3))); s += stego03b(sx, RYb03, .62, t, { walk: lt < 3, flip: 0, id: 's1', tail: pl !== undefined ? cl((pl - .5) / .5) * (1 - cl((pl - 2) / .5)) : 0 });
  if (ze !== undefined) { const k = ease(cl(ze / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(300 720)">' + cardZ(0, 0, 340, 120, '#A8E63C') + svgT(0, -6, 'rund 150 Mio.', 34, '#F4F6FB') + svgT(0, 34, 'spätes Jura', 24, '#A8E63C') + '</g>'; }
  if (pl !== undefined) { const k = ease(cl(pl / .5)); s += '<g opacity="' + k.toFixed(2) + '"><path d="M' + (sx - 20) + ' 760 v40" stroke="#FFE14D" stroke-width="5"/>' + svgT(sx - 20, 750, 'Platten', 28, '#FFE14D') + '<path d="M' + (sx + 300) + ' 840 v40" stroke="#FFE14D" stroke-width="5"/>' + svgT(sx + 300, 830, 'Stacheln', 28, '#FFE14D') + '</g>'; }
  return W(s + shade3(), slot(ev, [['zeit', 'Rund 150 Mio. Jahre'], ['platten', 'Platten und Schwanzstacheln', 'hot']])); };
WMASC.b03Steg = (ev, t, lt) => { const j = ev.platten !== undefined ? Math.sin(Math.PI * cl((ev.platten - .5) / .8)) : 0; return stay3([XCb03 - 40 * j, GCb03 - 30 * j], 1, { r: -12 * j, mood: j > .1 ? 'shock' : 'happy' }); };

// ---------- Teil 2: Der T. rex (Kreide) ----------
WORLD.b03Rex = function (sc, ev, t, lt) { const ze = ev.zeit, lu = ev.luecke; let s = kreide03b(t);
  const rx = lerp(1350, 700, ease(cl(lt / 2.6))); s += rexd(rx, RYb03, .62, t, { run: lt < 2.6 ? 1 : 0, id: 'r3', jaw: lu !== undefined ? .5 : 0 });
  if (ze !== undefined && lu === undefined) { const k = ease(cl(ze / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(300 720)">' + cardZ(0, 0, 360, 120, '#A8E63C') + svgT(0, -6, 'rund 68 bis 66 Mio.', 30, '#F4F6FB') + svgT(0, 34, 'Ende der Kreidezeit', 24, '#A8E63C') + '</g>'; }
  if (lu !== undefined) { const k = ease(cl(lu / .5)); s = s.replace(/^/, '') + '<g opacity="' + k.toFixed(2) + '">' + line03b(1, 0) + '</g>'; }
  return W(s + shade3(), slot(ev, [['zeit', 'Rund 68 bis 66 Mio. Jahre'], ['luecke', 'Dazwischen rund 80 Mio. Jahre', 'hot']])); };
WMASC.b03Rex = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.zeit === undefined) { const j = Math.sin(Math.PI * cl(lt / .6)); return stay3([XCb03, GCb03 - 40 * j], 1, { r: -10 * j, mood: 'shock' }); } return stay3([XCb03, GCb03], 1, { r: 3 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 3: Naeher an dir (Zeitstrahl) ----------
WORLD.b03Dir = function (sc, ev, t, lt) { const he = ev.heute, na = ev.naeher; let s = kreide03b(t) + rexd(700, RYb03, .62, t, { id: 'r4' });
  s += line03b(ease(cl(lt / .5)), he === undefined ? (lt > .5 ? 1 : 0) : 1 + cl(he / 1.2));
  if (na !== undefined) { const k = back(cl(na / .5)); s += '<g transform="translate(540 1040) scale(' + k.toFixed(2) + ')"><rect x="-230" y="-40" width="460" height="74" rx="16" fill="#5CA8FF" stroke="' + STb03 + '" stroke-width="5"/>' + svgT(0, 10, 'T. rex: näher an dir', 30, STb03) + '</g>'; }
  return W(s + shade3(), slot(ev, [['heute', 'T. rex bis heute: rund 66 Mio.'], ['naeher', 'Näher an dir als am Stegosaurus', 'hot']])); };
WMASC.b03Dir = (ev, t, lt) => stay3([XCb03, GCb03], 1, { r: 3 * Math.sin(t * 2), mood: ev.naeher !== undefined ? 'shock' : 'happy' });

// ---------- Schluss ----------
WORLD.b03Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(jura03b(t) + stego03b(380, RYb03, .5, t, { id: 'o1' }) + '<defs><linearGradient id="odb03" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odb03)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b03Out = (ev, t, lt) => stay3([XCb03, GCb03 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b03Hook', 'b03Steg', 'b03Rex', 'b03Dir', 'b03Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#FFF2D0' }), sc, t, lt, '#A8E63C'); });
