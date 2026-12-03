// I023 "Kann jemand deine Chats mitlesen?" (Informatik, Skript 4 mit Look-Regeln, Kostuem I1 Hacker-Hoodie), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Daecher der Stadt bei Nacht. Links dein Haus, rechts das Haus deines Gegenuebers, in der Mitte ein Serverturm mit Blinklichtern, Leitung ueber die Daecher.
// Einstieg: Nachricht saust als Leuchtpaket los, macht am Serverturm Halt, ein Auge schaut hin. Teil 1: die eine Lupe auf dein Handy (Schloss schnappt zu, Schluessel nur auf euren Geraeten).
// Teil 2: Wissenschaftsmodus (der Server sieht Zeichensalat, je nach App eine Karte "wer, wem, wann"). Teil 3: entsperrtes Handy liegt offen, Cloud-Backup mit Schalter "Ende zu Ende".
// Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ. Zum Loeschen: diese Datei und videos/I023.
var ACi23 = '#2EE6A0', STi23 = '#0B1020', XCi23 = 230, GCi23 = 1150, XFi23 = 220, GFi23 = 1537;
var BGi23 = null;
function roofs23i(t, o) { o = o || {};
  if (!BGi23) { let b = '<defs><linearGradient id="sk23" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060A22"/><stop offset=".6" stop-color="#18205A"/><stop offset="1" stop-color="#2A2A6A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk23)"/><circle cx="880" cy="560" r="50" fill="#F4F0D8"/><circle cx="900" cy="550" r="46" fill="#18205A" opacity=".2"/>';
    // Ebene 1: Skyline fern
    for (let i = 0; i < 20; i++) { const h = 60 + 120 * rnd(i + 4300); b += '<rect x="' + (i * 56) + '" y="' + (960 - h).toFixed(0) + '" width="50" height="' + (h + 20).toFixed(0) + '" fill="#232A60" opacity=".8"/>'; }
    b += hazeZ(950, 160, '#4A4A9A', .5);
    // Ebene 2: drei Gebaeude
    b += '<path d="M40 1150 V820 L200 700 L360 820 V1150 Z" fill="#3A3060" stroke="' + STi23 + '" stroke-width="6"/><rect x="150" y="880" width="100" height="90" rx="6" fill="#FFD27A"/><path d="M200 880 V970 M150 925 H250" stroke="#3A3060" stroke-width="8"/>';
    b += '<path d="M720 1150 V820 L880 700 L1040 820 V1150 Z" fill="#30406A" stroke="' + STi23 + '" stroke-width="6"/><rect x="830" y="880" width="100" height="90" rx="6" fill="#9FD0FF"/><path d="M880 880 V970 M830 925 H930" stroke="#30406A" stroke-width="8"/>';
    b += '<rect x="450" y="640" width="180" height="510" rx="10" fill="#1C2240" stroke="' + STi23 + '" stroke-width="6"/>'; for (let r = 0; r < 8; r++) b += '<rect x="470" y="' + (670 + r * 56) + '" width="140" height="40" rx="6" fill="#262E54"/>';
    b += '<path d="M540 640 V560" stroke="#5A6080" stroke-width="8"/><circle cx="540" cy="554" r="10" fill="#E8384F"/>';
    // Ebene 3: Dach im Vordergrund, auf dem Schalti steht
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#2A2440"/>'; for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) b += '<path d="M' + (c * 120 + (r % 2) * 60 - 60) + ' ' + (1170 + r * 80) + ' q60 40 120 0" fill="none" stroke="#3A3058" stroke-width="6"/>';
    b += '<rect x="0" y="1146" width="1080" height="12" fill="#5A4A7A"/>';
    b += shadZ(900, 1700, 120, 18, .5) + '<rect x="840" y="1450" width="120" height="250" fill="#5A3A3A" stroke="' + STi23 + '" stroke-width="6"/><rect x="826" y="1440" width="148" height="30" fill="#4A2A2A" stroke="' + STi23 + '" stroke-width="6"/>';
    b += '<path d="M60 1560 H420" stroke="#8A8AA8" stroke-width="8"/><path d="M80 1560 v-80 M160 1560 v-80 M240 1560 v-80 M320 1560 v-80 M400 1560 v-80 M60 1480 H420" stroke="#8A8AA8" stroke-width="6"/>';
    BGi23 = b; }
  let s = BGi23;
  for (let i = 0; i < 40; i++) s += '<circle cx="' + (rnd(i + 4400) * 1080).toFixed(0) + '" cy="' + (60 + rnd(i + 4401) * 560).toFixed(0) + '" r="' + (1 + 1.5 * rnd(i + 4402)).toFixed(1) + '" fill="#fff" opacity="' + (.3 + .3 * Math.sin(t + i)).toFixed(2) + '"/>';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) s += '<circle cx="' + (490 + c * 32) + '" cy="' + (690 + r * 56) + '" r="5" fill="' + (rnd(r * 9 + c + Math.floor(t * 4)) > .5 ? '#2EE6A0' : '#1A4A3A') + '"/>';
  s += '<circle cx="540" cy="554" r="10" fill="#E8384F" opacity="' + (.5 + .5 * Math.sin(t * 3)).toFixed(2) + '"/>' + glowZ(540, 554, 40, '#E8384F', .4 + .3 * Math.sin(t * 3));
  s += '<path d="M250 860 Q395 700 540 700 Q685 700 830 860" fill="none" stroke="#5A6080" stroke-width="6"/>';
  s += '<g style="mix-blend-mode:screen">' + glowZ(200, 925, 160, '#FFD27A', .4) + glowZ(880, 925, 160, '#9FD0FF', .35) + '</g>';
  if (o.pkt !== undefined) { const q = cl(o.pkt), x = q < .5 ? lerp(250, 540, q * 2) : lerp(540, 830, (q - .5) * 2), y = q < .5 ? 860 - 160 * Math.sin(Math.PI / 2 * q * 2) : 700 + 160 * Math.sin(Math.PI / 2 * (q - .5) * 2); s += glowZ(x, y, 50, '#2EE6A0', .8) + '<rect x="' + (x - 26).toFixed(0) + '" y="' + (y - 18).toFixed(0) + '" width="52" height="36" rx="6" fill="#F4F6FB"/><path d="M' + (x - 26).toFixed(0) + ' ' + (y - 18).toFixed(0) + ' l26 20 l26 -20" fill="none" stroke="#0B1020" stroke-width="3"/>' + (o.lock ? '<g transform="translate(' + (x + 22).toFixed(0) + ' ' + (y - 22).toFixed(0) + ')"><rect x="-10" y="-4" width="20" height="16" rx="3" fill="#FFE14D"/><path d="M-6 -4 v-6 a6 6 0 0 1 12 0 v6" fill="none" stroke="#FFE14D" stroke-width="3"/></g>' : ''); }
  return s; }
function phone23i(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-90" y="-170" width="180" height="340" rx="28" fill="#0B1020" stroke="#C9CFDB" stroke-width="6"/><rect x="-76" y="-150" width="152" height="300" rx="14" fill="#1C2A3A"/>' + (inner || '') + '</g>'; }
function bubbles23i(o) { o = o || {}; return '<rect x="-60" y="-120" width="100" height="36" rx="14" fill="#2A3A4A"/><rect x="-20" y="-70" width="86" height="36" rx="14" fill="#2EE6A0"/><rect x="-60" y="-20" width="110" height="36" rx="14" fill="#2A3A4A"/>' + (o.open ? '<rect x="-50" y="-114" width="70" height="8" rx="4" fill="#C9CFDB"/><rect x="-10" y="-60" width="60" height="8" rx="4" fill="#0B1020"/><rect x="-50" y="-14" width="80" height="8" rx="4" fill="#C9CFDB"/>' : ''); }

// ---------- Einstieg ----------
WORLD.i23Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = roofs23i(t, { pkt: lt < 1 ? lt * .5 : lt < 2.2 ? .5 : .5 + (lt - 2.2) * .4 });
  if (lt > .9 && lt < 2.4) { const k = Math.sin(Math.PI * cl((lt - .9) / 1.5)); s += '<g transform="translate(540 760) scale(' + k.toFixed(2) + ')"><ellipse rx="60" ry="34" fill="#F4F6FB" stroke="' + STi23 + '" stroke-width="5"/><circle r="20" fill="#5C8BFF"/><circle r="9" fill="' + STi23 + '"/></g>'; }
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(380 560)"><rect x="-100" y="-40" width="200" height="72" rx="14" fill="#0B1020" stroke="#FF6B6B" stroke-width="4"/>' + svgT(0, 8, 'Schwachstelle?', 26, '#FF6B6B') + '</g>'; }
  return W(s + shade3()); };
WMASC.i23Hook = (ev, t, lt) => { const j = lt > .9 && lt < 1.5 ? Math.sin(Math.PI * cl((lt - .9) / .6)) : 0; return stay3([XCi23 + 300 * 0, GCi23 - 30 * j], 1, { r: -10 * j, mood: lt > .9 && ev.loop === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 1: Das Schloss (die eine Lupe) ----------
function lock23i(t, ev) { const zu = ev.zu, sc2 = ev.schluessel; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0E1430"/>' + glowZ(0, 0, 240, '#2EE6A0', .2);
  s += phone23i(-150, 10, .9, bubbles23i({ open: 1 })) + phone23i(150, 10, .9, bubbles23i({ open: sc2 !== undefined }));
  const c = zu === undefined ? 0 : ease(cl(zu / .6)); s += '<g transform="translate(0 -10)"><rect x="-44" y="-20" width="88" height="70" rx="12" fill="#FFE14D" stroke="' + STi23 + '" stroke-width="5"/><path d="M-26 -20 v-26 a26 26 0 0 1 52 0 v' + (26 - 26 * (1 - c)).toFixed(0) + '" fill="none" stroke="#FFE14D" stroke-width="10" transform="translate(0 ' + (-20 * (1 - c)).toFixed(0) + ')"/></g>';
  if (sc2 !== undefined) { const k = ease(cl(sc2 / .5)); [-150, 150].forEach(x => { s += '<g opacity="' + k.toFixed(2) + '" transform="translate(' + x + ' 220)"><circle r="18" fill="none" stroke="#2EE6A0" stroke-width="7"/><path d="M18 0 h50 v14 M52 0 v12" stroke="#2EE6A0" stroke-width="7" fill="none"/></g>'; }); s += svgT(0, 290, 'Schlüssel nur auf euren Geräten', 26, '#2EE6A0'); }
  return s; }
WORLD.i23Schloss = function (sc, ev, t, lt) { let s = roofs23i(t, { pkt: (t * .25) % 1, lock: 1 }); const k = ev.e2e === undefined ? 0 : ease(cl((ev.e2e - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(560, 840, 230, lock23i(t, ev), k);
  return W(s + shade3(), slot(ev, [['e2e', 'Ende-zu-Ende-Verschlüsselung'], ['zu', 'Schon auf dem Handy verschlossen'], ['schluessel', 'Schlüssel nur auf euren Geräten', 'hot']])); };
WMASC.i23Schloss = (ev, t, lt) => stay3([XCi23, GCi23], 1, { r: 3 * Math.sin(t * 2), mood: ev.schluessel !== undefined ? 'happy' : 'cool' });

// ---------- Teil 2: Der Server (Wissenschaftsmodus) ----------
var GL23 = 'x7#Qk!m9@Zp$2Lw&8Rv%Tq3*Hn';
function sci23i(t, ev) { const sa = ev.salat, me = ev.meta; if (sa === undefined) return ''; const k = ease(cl(sa / .5)); let s = cardZ(540, 860, 860, 520, ACi23, k) + '<g opacity="' + k.toFixed(2) + '">';
  for (let r = 0; r < 3; r++) { let str = ''; for (let i = 0; i < 18; i++) str += GL23[(i * 7 + r * 5 + Math.floor(t * 6)) % GL23.length]; s += '<rect x="200" y="' + (720 + r * 70) + '" width="680" height="54" rx="12" fill="#1C2240"/>' + svgT(540, 758 + r * 70, str, 32, '#2EE6A0'); }
  if (me !== undefined) { const c = ease(cl(me / .5)); s += '<g opacity="' + c.toFixed(2) + '"><rect x="220" y="950" width="640" height="110" rx="14" fill="#0B1020" stroke="#FFE14D" stroke-width="4"/>' + svgT(540, 994, 'je nach App: wer, wem, wann', 28, '#FFE14D') + svgT(540, 1036, 'A → B · 21:14 Uhr', 28, '#F4F6FB') + '</g>'; }
  return s + '</g>'; }
WORLD.i23Server = function (sc, ev, t, lt) { const bg = fuse33(roofs23i(t, { pkt: (t * .25) % 1, lock: 1 }), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci23i(t, ev) + '</g>' + shade3(), slot(ev, [['salat', 'Server: nur Zeichensalat'], ['meta', 'Je nach App: wer, wem, wann', 'hot']])); };
WMASC.i23Server = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi23, XFi23, ease(k)), lerp(GCi23, GFi23, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi23, GFi23], 1, { r: 2 * Math.sin(t * 2), mood: ev.meta !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Die Schwachstelle ----------
WORLD.i23Schwach = function (sc, ev, t, lt) { const of = ev.offen, ha = ev.hand, ba = ev.backup; let s = roofs23i(t);
  if (of !== undefined && ba === undefined) { const k = ease(cl(of / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + phone23i(560, 860, 1.1, bubbles23i({ open: 1 }) + '<g transform="translate(0 110)"><rect x="-14" y="-2" width="28" height="22" rx="4" fill="#7CF29A"/><path d="M-8 -2 v-8 a8 8 0 0 1 16 0" fill="none" stroke="#7CF29A" stroke-width="4" transform="rotate(-25 8 -2)"/></g>') + svgT(560, 1080, 'entsperrt', 30, '#7CF29A') + '</g>';
    if (ha !== undefined) { const c = ease(cl(ha / .6)); [[760, 720], [860, 720]].forEach(([x, y], i) => { s += '<g transform="translate(' + lerp(1160, x, c).toFixed(0) + ' ' + y + ')"><ellipse rx="44" ry="28" fill="#F4F6FB" stroke="' + STi23 + '" stroke-width="5"/><circle cx="-12" r="14" fill="#5C8BFF"/><circle cx="-14" r="6" fill="' + STi23 + '"/></g>'; }); } }
  if (ba !== undefined) { const k = ease(cl(ba / .5)), on = cl((ba - 1.2) / .4); s += '<g opacity="' + k.toFixed(2) + '"><path d="M380 900 q-80 0 -80 -70 q0 -70 80 -70 q20 -80 120 -80 q100 0 130 80 q90 -10 90 70 q0 70 -80 70 Z" fill="#DCEBFF" stroke="' + STi23 + '" stroke-width="6"/>' + svgT(520, 820, 'Backup', 34, '#0B1020') + '<rect x="300" y="940" width="440" height="80" rx="16" fill="#0B1020" stroke="#2EE6A0" stroke-width="4"/>' + svgT(330, 992, 'Ende zu Ende', 28, '#F4F6FB', 'start') + '<rect x="620" y="960" width="80" height="40" rx="20" fill="' + mxd('#5A6080', '#2EE6A0', on) + '"/><circle cx="' + lerp(640, 680, on).toFixed(0) + '" cy="980" r="15" fill="#fff"/>' + svgT(520, 1060, 'oft extra einschalten', 26, '#FFE14D') + '</g>'; }
  return W(s + shade3(), slot(ev, [['offen', 'Entsperrt wieder lesbar'], ['hand', 'Wer es in der Hand hat, liest mit', 'hot'], ['backup', 'Backup: oft extra verschlüsseln']])); };
WMASC.i23Schwach = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.offen === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi23, XCi23, ease(k)), lerp(GFi23, GCi23, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCi23, GCi23], 1, { r: 3 * Math.sin(t * 2), mood: ev.hand !== undefined && ev.backup === undefined ? 'shock' : 'happy' }); };

// ---------- Schluss ----------
WORLD.i23Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(roofs23i(t, { pkt: (t * .25) % 1, lock: 1 }) + '<defs><linearGradient id="odi23" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odi23)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i23Out = (ev, t, lt) => stay3([XCi23, GCi23 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i23Hook', 'i23Schloss', 'i23Server', 'i23Schwach', 'i23Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#BFE2FF' }), sc, t, lt, ACi23); });
