// C012 "Warum leuchtet Feuerwerk bunt?" (Chemie, Skript 4 mit Abschnitt 9 und Neue Werkzeuge, Kostuem Labor), stumme Demo v1 (27.11.2026).
// Ort eigens gebaut: Holzsteg an einem See in der Silvesternacht, Feuerwerk spiegelt sich im Wasser. Nur Erklaerung, keine Anleitung.
// Teil 1: die eine Lupe (Leuchtkugel mit Metallsalz-Koernern), Farbkarten. Teil 2: Wissenschaftsmodus (Energietreppe, Elektron springt hoch und faellt zurueck, Licht).
// Teil 3: Blau ist schwer (Thermometer, Blau verblasst). Nutzt lupeH, fuse33, lab33, lab33dots, slot, stay3, look3. Zum Loeschen: diese Datei und videos/C012.
var AC12c = '#FF6BD6', ST12c = '#0B1020', XC12C = 790, GC12C = 1140, XF12c = 270, GF12c = 1537;
const mv12c = (a, b, k) => lerp(a, b, ease(cl(k)));
const COL12 = { rot: '#FF3B4E', gruen: '#3EE07A', blau: '#3B7BFF', gelb: '#FFD23F' };

function burst12(x, y, a, col, r0, pale) { if (a < 0 || a > 2.2) return ''; r0 = r0 || 120; const k = ease(cl(a / .6)), f = (1 - cl((a - 1) / 1.2)) * (pale ? .5 : 1); let s = '<g style="mix-blend-mode:screen">' + glowZ(x, y, r0 * (1.3 + .9 * k), col, .5 * f) + '</g>';
  if (a < .25) s += glowZ(x, y, 80 + 240 * a, '#FFF6D8', .9 * (1 - a / .25));
  for (let i = 0; i < 24; i++) { const g = i / 24 * Math.PI * 2 + .13 * (i % 2), rr = r0 * k * (i % 2 ? 1 : .7), px = x + Math.cos(g) * rr, py = y + Math.sin(g) * rr + 36 * a * a, qx = x + Math.cos(g) * rr * .45, qy = y + Math.sin(g) * rr * .45 + 24 * a * a;
    s += '<path d="M' + qx.toFixed(0) + ' ' + qy.toFixed(0) + ' L' + px.toFixed(0) + ' ' + py.toFixed(0) + '" stroke="' + col + '" stroke-width="9" stroke-linecap="round" opacity="' + (.35 * f).toFixed(2) + '"/><path d="M' + ((qx + px) / 2).toFixed(0) + ' ' + ((qy + py) / 2).toFixed(0) + ' L' + px.toFixed(0) + ' ' + py.toFixed(0) + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round" opacity="' + f.toFixed(2) + '"/><circle cx="' + px.toFixed(0) + '" cy="' + py.toFixed(0) + '" r="' + (4 + 3 * Math.abs(Math.sin(a * 14 + i))).toFixed(1) + '" fill="#FFFBEA" opacity="' + f.toFixed(2) + '"/>'; }
  return s; }
// Ort: See mit Steg in drei Ebenen (Berge im Dunst, Ufer mit Tannen, Steg und Schilf vorn). bursts = [[x,y,a,col,r,pale]] werden gespiegelt und faerben das Wasser
var BG12 = null, FG12 = null;
function lake12(t, bursts) { bursts = bursts || []; let b = ''; bursts.forEach(q => b += burst12(q[0], q[1], q[2], q[3], q[4], q[5]));
  if (!BG12) { let g = '<defs><linearGradient id="sk12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05061C"/><stop offset=".3" stop-color="#0E1038"/><stop offset=".51" stop-color="#2A2260"/></linearGradient><linearGradient id="wa12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A66"/><stop offset=".18" stop-color="#161C48"/><stop offset=".6" stop-color="#0A1030"/><stop offset="1" stop-color="#050818"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk12)"/>';
    g += glowZ(960, 720, 200, '#C8D0FF', .3) + '<circle cx="960" cy="720" r="40" fill="#F0EEDC"/><circle cx="946" cy="710" r="8" fill="#D8D4BC"/><circle cx="973" cy="734" r="5" fill="#D8D4BC"/>';
    g += '<path d="M0 930 L90 860 L200 900 L330 800 L450 890 L560 840 L700 900 L820 790 L950 880 L1080 830 V990 H0 Z" fill="#2A2864"/><path d="M330 800 L350 830 L318 826 Z M820 790 L842 822 L806 820 Z" fill="#8A8CC8" opacity=".6"/>' + hazeZ(930, 150, '#6A60A8', .45);
    g += '<path d="M0 960 L120 910 L260 940 L420 895 L600 935 L780 890 L940 925 L1080 900 V990 H0 Z" fill="#17184A"/>';
    for (let i = 0; i < 26; i++) { const x = i * 44 - 10 + 20 * rnd(i + 7100), h = 40 + 46 * rnd(i + 7101), y0 = 972 - 6 * rnd(i + 7102); g += '<path d="M' + x + ' ' + (y0 - h).toFixed(0) + ' l' + (h * .3).toFixed(0) + ' ' + h.toFixed(0) + ' h' + (-h * .6).toFixed(0) + ' Z" fill="#0C0E2E"/>'; }
    g += '<rect x="0" y="968" width="1080" height="14" fill="#0C0E2E"/>';
    BG12 = g;
    // Vordergrund: Steg mit Lichtkante, Pfosten, Floss, Schilf
    let f = '<defs><linearGradient id="jt12" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E4630"/><stop offset=".55" stop-color="#9A6842"/><stop offset=".72" stop-color="#C08A58"/><stop offset="1" stop-color="#8A5A3A"/></linearGradient></defs>';
    [640, 820, 1000].forEach(x => f += '<rect x="' + (x - 10) + '" y="1168" width="20" height="230" fill="#4A2E1E"/><rect x="' + (x + 2) + '" y="1168" width="5" height="230" fill="#8A5A3A" opacity=".7"/><ellipse cx="' + x + '" cy="1400" rx="34" ry="6" fill="none" stroke="#8FA0E0" stroke-width="3" opacity=".35"/>');
    f += '<rect x="600" y="1140" width="480" height="30" fill="url(#jt12)"/><rect x="600" y="1140" width="480" height="5" fill="#E8B880" opacity=".7"/><rect x="600" y="1166" width="480" height="6" fill="#3A2416"/>'; for (let i = 0; i < 8; i++) f += '<path d="M' + (610 + i * 60) + ' 1144 v24" stroke="#4A2E1E" stroke-width="3"/>';
    f += '<rect x="1003" y="1040" width="12" height="100" fill="#4A2E1E"/><rect x="1010" y="1040" width="4" height="100" fill="#8A5A3A"/>';
    f += shadZ(270, 1568, 210, 18, .5) + '<rect x="105" y="1528" width="330" height="34" rx="8" fill="#7A4E34"/><rect x="105" y="1528" width="330" height="8" rx="4" fill="#B8845A"/>' + [150, 230, 310, 390].map(x => '<path d="M' + x + ' 1532 v28" stroke="#4A2E1E" stroke-width="3"/>').join('') + '<path d="M435 1545 Q520 1500 600 1400" stroke="#C8B090" stroke-width="4" fill="none" opacity=".6"/>';
    FG12 = f; }
  let s = BG12;
  for (let i = 0; i < 36; i++) s += '<circle cx="' + (rnd(i + 700) * 1080).toFixed(0) + '" cy="' + (60 + rnd(i + 701) * 640).toFixed(0) + '" r="' + (1 + 1.5 * rnd(i + 702)).toFixed(1) + '" fill="#fff" opacity="' + (.3 + .3 * Math.sin(t + i)).toFixed(2) + '"/>';
  s += b + '<rect x="0" y="980" width="1080" height="940" fill="url(#wa12)"/>';
  // Spiegelungen: Mond, Feuerwerk (als Lichtsaeulen und gespiegelte Funken)
  for (let i = 0; i < 9; i++) { const y = 1000 + i * 34, w = 30 + 16 * i + 14 * Math.sin(t * 2 + i); s += '<rect x="' + (960 - w / 2 + 8 * Math.sin(t * 1.3 + i)).toFixed(0) + '" y="' + y + '" width="' + w.toFixed(0) + '" height="5" rx="2" fill="#E8E6FF" opacity="' + (.4 - .035 * i).toFixed(2) + '"/>'; }
  bursts.forEach(q => { const a = q[2]; if (a < 0 || a > 2.2) return; const f = (1 - cl((a - 1) / 1.2)) * (q[5] ? .5 : 1); s += '<g style="mix-blend-mode:screen">' + glowZ(q[0], 1040, 260, q[3], .3 * f); for (let i = 0; i < 8; i++) { const w = 50 + 26 * i + 20 * Math.sin(t * 3 + i * 2); s += '<rect x="' + (q[0] - w / 2 + 10 * Math.sin(t * 2 + i)).toFixed(0) + '" y="' + (1004 + i * 38) + '" width="' + w.toFixed(0) + '" height="6" rx="3" fill="' + q[3] + '" opacity="' + (f * (.55 - .06 * i)).toFixed(2) + '"/>'; } s += '</g>'; });
  s += '<g opacity=".3" transform="translate(0 1960) scale(1 -1)">' + b + '</g>';
  for (let i = 0; i < 14; i++) { const y = 1010 + i * 60 * (.4 + i * .06), w = 100 + 80 * rnd(i + 720) + 8 * i; s += '<rect x="' + (((rnd(i + 721) * 1200 + t * (14 + 3 * i) * (i % 2 ? 1 : -1)) % 1300 + 1300) % 1300 - 110).toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + (2 + i * .25).toFixed(1) + '" rx="1.5" fill="#9FB0F0" opacity=".2"/>'; }
  s += hazeZ(985, 60, '#B0A8E8', .3) + FG12;
  // Laterne mit Schein und Lichtfleck auf dem Steg
  const fk = .85 + .15 * Math.sin(t * 7) * Math.sin(t * 2.3); s += '<g style="mix-blend-mode:screen">' + glowZ(1009, 1030, 170, '#FFC070', .45 * fk) + '<ellipse cx="1009" cy="1148" rx="150" ry="10" fill="#FFC070" opacity="' + (.35 * fk).toFixed(2) + '"/></g><rect x="995" y="1008" width="28" height="40" rx="6" fill="#2A2018"/><rect x="1000" y="1014" width="18" height="28" rx="4" fill="#FFE0A0" opacity="' + fk.toFixed(2) + '"/>';
  // Schilf vorn links und rechts, wiegt sich
  [[40, 1700, 1], [100, 1740, .8], [980, 1720, 1], [1040, 1690, .9], [930, 1760, .7]].forEach(([x, y, k], i) => { const sw = 14 * Math.sin(t * .9 + i); s += '<path d="M' + x + ' ' + y + ' q' + (sw * .4).toFixed(0) + ' ' + (-150 * k).toFixed(0) + ' ' + sw.toFixed(0) + ' ' + (-300 * k).toFixed(0) + '" stroke="#14301E" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="' + (x + sw).toFixed(0) + '" cy="' + (y - 310 * k).toFixed(0) + '" rx="9" ry="30" fill="#3A2A1A"/>'; });
  return s; }
function card12(x, y, el, farbe, col, k) { if (!(k > 0)) return ''; const e = back(cl(k)); return '<g transform="translate(' + x + ' ' + y + ') scale(' + e.toFixed(3) + ')">' + cardZ(0, 0, 240, 92, col) + '<circle cx="-84" cy="0" r="16" fill="' + col + '"/>' + glowZ(-84, 0, 34, col, .6) + svgT(18, -6, el, 30, '#F4F6FB') + svgT(18, 30, farbe, 30, col) + '</g>'; }

// ---------- Einstieg ----------
WORLD.c12Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const B = [[300, 780, lt - .1, COL12.rot, 110], [560, 740, lt - .6, COL12.gruen, 110], [400, 820, lt - 1.1, COL12.blau, 100]];
  if (fr !== undefined) B.push([500, 780, fr - .1, COL12.gelb, 110]);
  if (lo !== undefined) B.push([420, 790, lo % 2.2, COL12.blau, 110, lo > 1]);
  let s = lake12(t, B);
  if (lo !== undefined) { const k = back(cl((lo - .8) / .5)); s += '<g transform="translate(420 790) scale(' + k.toFixed(3) + ')"><circle r="56" fill="#0B0F2A" stroke="#F4F6FB" stroke-width="5"/>' + svgT(0, 22, '?', 64, '#9FC2FF') + '</g>'; }
  return W(s + shade3()); };
WMASC.c12Hook = (ev, t, lt) => { const fr = ev.frage, lo = ev.loop; if (lo !== undefined) return stay3([XC12C, GC12C], 1, { r: -6, mood: 'happy' });
  if (fr !== undefined) { const j = Math.sin(Math.PI * cl(fr / .8)); return stay3([XC12C, GC12C - 30 * j], 1, { r: -8 * j, mood: 'shock' }); }
  return stay3([XC12C, GC12C], 1, { r: 4 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Teil 1: Metall macht die Farbe ----------
function ball12(t) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0B0F2A"/><defs><radialGradient id="bl12" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6A6488"/><stop offset=".7" stop-color="#3A3550"/><stop offset="1" stop-color="#1E1A30"/></radialGradient></defs><circle r="200" fill="url(#bl12)" stroke="#F4F6FB" stroke-width="6"/>';
  const cs = [COL12.rot, COL12.gruen, COL12.blau, COL12.gelb]; for (let i = 0; i < 46; i++) { const a = rnd(i + 740) * Math.PI * 2, r = 170 * Math.sqrt(rnd(i + 741)); s += '<rect x="' + (Math.cos(a) * r - 9).toFixed(0) + '" y="' + (Math.sin(a) * r - 9).toFixed(0) + '" width="18" height="18" rx="3" transform="rotate(' + (rnd(i) * 90).toFixed(0) + ' ' + (Math.cos(a) * r).toFixed(0) + ' ' + (Math.sin(a) * r).toFixed(0) + ')" fill="' + cs[i % 4] + '"/>'; }
  s += '<rect x="-170" y="232" width="340" height="62" rx="14" fill="#05071A"/>' + svgT(0, 276, 'Metallsalze', 40, '#F4F6FB'); return s; }
WORLD.c12Metall = function (sc, ev, t, lt) { const sa = ev.salz, rg = ev.rotgruen, bg = ev.blaugelb; let B = [];
  if (rg !== undefined) B = [[230, 760, rg - .1, COL12.rot, 90], [480, 760, rg - .7, COL12.gruen, 90]];
  if (bg !== undefined) B = [[230, 760, bg - .1, COL12.blau, 90], [480, 760, bg - .7, COL12.gelb, 90]];
  let s = lake12(t, B);
  if (sa !== undefined && rg === undefined) { const k = ease(cl(sa / .5)); s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(370, 850, 195, ball12(t), k); }
  if (rg !== undefined && bg === undefined) s += card12(230, 920, 'Strontium', 'rot', COL12.rot, rg / .5) + card12(480, 920, 'Barium', 'grün', COL12.gruen, (rg - .7) / .5);
  if (bg !== undefined) s += card12(230, 920, 'Kupfer', 'blau', COL12.blau, bg / .5) + card12(480, 920, 'Natrium', 'gelb', COL12.gelb, (bg - .7) / .5);
  return W(s + shade3(), slot(ev, [['salz', 'Metallsalze in der Kugel'], ['rotgruen', 'Jedes Metall: eigene Farbe', 'hot'], ['blaugelb', 'Kupfer blau, Natrium gelb']])); };
WMASC.c12Metall = (ev, t, lt) => { const rg = ev.rotgruen, bg = ev.blaugelb; const q = bg !== undefined ? bg : rg;
  if (q !== undefined) { const j = Math.sin(Math.PI * cl((q - .1) / .6)); return stay3([XC12C, GC12C - 26 * Math.max(0, j)], 1, { r: -6 * j, mood: 'happy' }); }
  return stay3([mv12c(XC12C + 20, XC12C, lt / .5), GC12C], 1, { r: 3 * Math.sin(t * 2), mood: 'cool' }); };

// ---------- Teil 2: Elektronen springen (Wissenschaftsmodus) ----------
// Energietreppe bei (x,y): Stufen h, Elektron springt hoch (up 0..1) und faellt (dn 0..1), Licht in col
function stairs12(x, y, top, up, dn, col, lab) { let s = '<path d="M' + (x - 110) + ' ' + y + ' H' + (x + 110) + '" stroke="#F4F6FB" stroke-width="6"/><path d="M' + (x - 110) + ' ' + (y - top) + ' H' + (x + 110) + '" stroke="#F4F6FB" stroke-width="6" stroke-dasharray="14 8"/>';
  s += svgT(x, y + 66, lab, 36, '#F4F6FB');
  const ey = up < 1 ? lerp(y, y - top, ease(cl(up))) : lerp(y - top, y, ease(cl(dn)));
  s += glowZ(x, ey - 14, 40, '#5CE1FF', .7) + '<circle cx="' + x + '" cy="' + (ey - 14).toFixed(0) + '" r="14" fill="#5CE1FF" stroke="#F4F6FB" stroke-width="3"/>';
  if (dn > .3) { const k = cl((dn - .3) / .7); let w = 'M' + (x + 30) + ' ' + (y - top / 2); for (let i = 0; i < 4; i++) w += ' q12 -18 24 0 q12 18 24 0'; s += '<path d="' + w + '" fill="none" stroke="' + col + '" stroke-width="7" opacity="' + k.toFixed(2) + '" transform="translate(' + (20 * k).toFixed(0) + ' 0)"/>'; }
  return s; }
function sci12c(t, ev) { const hi = ev.hitze, zu = ev.zurueck, fe = ev.fest; let s = '';
  if (hi !== undefined && fe === undefined) { const up = cl((hi - 1.4) / 1), dn = zu !== undefined ? cl((zu - .2) / .8) : 0; s += cardZ(540, 870, 620, 420, '#FF8A3D') + stairs12(450, 980, 200, up, dn, COL12.gruen, 'Elektron im Metallteilchen');
    s += '<g transform="translate(290 1000)"><path d="M0 0 q-20 -40 0 -80 q10 30 20 10 q16 30 0 70 Z" fill="#FF8A3D" opacity="' + (.6 + .4 * Math.sin(t * 9)).toFixed(2) + '"/></g>' + svgT(450, 720, zu !== undefined ? 'zurück → Licht' : 'Hitze → hoch', 40, zu !== undefined ? COL12.gruen : '#FF8A3D'); }
  if (fe !== undefined) { const k = ease(cl(fe / .5)), c = (fe * .8) % 1.6; s += cardZ(540, 870, 740, 460, '#FF6BD6', k) + '<g opacity="' + k.toFixed(2) + '">' + stairs12(300, 1000, 110, cl(c / .4), cl((c - .5) / .6), COL12.rot, 'Strontium') + stairs12(640, 1000, 250, cl(c / .4), cl((c - .5) / .6), COL12.blau, 'Kupfer') + '</g>'; }
  return s; }
WORLD.c12Spring = function (sc, ev, t, lt) { const bg = fuse33(lake12(t), sc, t, lt); const m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci12c(t, ev) + '</g>' + shade3(), slot(ev, [['hitze', 'Hitze hebt Elektronen an'], ['zurueck', 'Zurück = Licht', 'hot'], ['fest', 'Feste Stufe, feste Farbe']])); };
WMASC.c12Spring = (ev, t, lt) => { const zu = ev.zurueck; if (zu !== undefined && ev.fest === undefined) { const j = Math.sin(Math.PI * cl((zu - .4) / .6)); return stay3([XF12c, GF12c - 24 * Math.max(0, j)], 1, { r: -8 * Math.max(0, j), mood: 'shock' }); }
  if (ev.hitze !== undefined || ev.fest !== undefined) return stay3([XF12c, GF12c], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' });
  const k = cl(lt / .35); return stay3([lerp(XC12C, XF12c, ease(k)), lerp(GC12C, GF12c, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); };

// ---------- Teil 3: Blau ist schwer ----------
function therm12(x, y, lvl, k) { if (!(k > 0)) return ''; const e = back(cl(k)), h = 260 * lvl; return '<g transform="translate(' + x + ' ' + y + ') scale(' + e.toFixed(3) + ')"><rect x="-26" y="-300" width="52" height="300" rx="26" fill="#F4F6FB" stroke="' + ST12c + '" stroke-width="5"/><rect x="-12" y="' + (-20 - h).toFixed(0) + '" width="24" height="' + (h + 20).toFixed(0) + '" fill="#FF3B4E"/><circle r="44" fill="#FF3B4E" stroke="' + ST12c + '" stroke-width="5"/></g>'; }
WORLD.c12Blau = function (sc, ev, t, lt) { const ku = ev.kupfer, he = ev.heiss, sw = ev.schwer; let B = [];
  if (he === undefined) B = [[440, 780, (ku !== undefined ? ku : lt) % 2.2, COL12.blau, 110]];
  if (he !== undefined && sw === undefined) B = [[440, 780, he % 2.2, he > 1 ? '#B8C8F0' : COL12.blau, 110, he > 1]];
  let s = lake12(t, B);
  if (he !== undefined && sw === undefined) { s += cardZ(170, 895, 140, 410, '#FF3B4E', cl(he / .4)) + therm12(170, 1040, cl(he / 1.2), cl(he / .4)); const k = cl((he - 1) / .4); s += '<g opacity="' + k.toFixed(2) + '"><rect x="200" y="880" width="340" height="70" rx="14" fill="#05071A"/>' + svgT(370, 928, 'Blau wird blass', 38, '#B8C8F0') + '</g>'; }
  if (sw !== undefined) { const k = back(cl(sw / .5)); s += '<g transform="translate(380 790) scale(' + k.toFixed(3) + ')">' + cardZ(0, 0, 520, 240, COL12.blau) + '<g transform="translate(-150 0)">' + [-1, 0, 1].map(i => '<circle cx="' + (i * 40) + '" cy="0" r="30" fill="' + [COL12.rot, COL12.gruen, COL12.blau][i + 1] + '" opacity="' + (i === 1 ? 1 : .5) + '"/>').join('') + '</g>' + svgT(90, -12, 'Blau:', 40, '#F4F6FB') + svgT(90, 40, 'am schwierigsten', 34, COL12.blau) + '</g>'; }
  return W(s + shade3(), slot(ev, [['kupfer', 'Blau braucht Kupfer'], ['heiss', 'Zu heiß: Blau verblasst', 'hot'], ['schwer', 'Schwierigste Farbe']])); };
WMASC.c12Blau = (ev, t, lt) => { const rh = ev.rehook, he = ev.heiss;
  if (he !== undefined && ev.schwer === undefined) { const j = Math.sin(Math.PI * cl((he - 1) / .6)); return stay3([XC12C, GC12C - 20 * Math.max(0, j)], 1, { r: 8 * j, mood: he > 1 ? 'shock' : 'cool' }); }
  if (rh !== undefined && ev.kupfer === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XF12c, XC12C, ease(k)), lerp(GF12c, GC12C, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XC12C, GC12C], 1, { r: 3 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Schluss ----------
WORLD.c12Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(lake12(t, [[380, 820, lt % 2.4, [COL12.rot, COL12.gruen, COL12.blau][Math.floor(lt / 2.4) % 3], 110]]) + '<defs><linearGradient id="od12" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od12)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.c12Out = (ev, t, lt) => stay3([XC12C + 30 * Math.sin(Math.PI * cl((lt - 1) / 5)), GC12C - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['c12Hook', 'c12Metall', 'c12Spring', 'c12Blau', 'c12Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8C8FF' }), sc, t, lt, AC12c); });
