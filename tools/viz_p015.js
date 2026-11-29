// P015 "Warum hoerst du den Knall erst nach dem Licht?" (Physik, Skript 4 mit Abschnitt 9 und Neue Werkzeuge, Kostuem P1 Professor), stumme Demo v1 (27.11.2026).
// Ort eigens gebaut: Balkon in der Silvesternacht, Gelaender, Lichterkette, Stadt mit Fernsehturm in der Ferne, Raketen platzen ueber der Stadt.
// Einstieg: Rakete platzt (Licht), Schalti zuckt erst beim Knall eine Sekunde spaeter. Teil 1: die eine Lupe (Erde, Licht laeuft mehr als siebenmal herum).
// Teil 2: Wissenschaftsmodus (Druckwelle aus Luftteilchen, Tempo-Balken Licht gegen Schall). Teil 3: Gegenstand Stoppuhr, Entfernungsband bis 1 km.
// Nur Erklaerung, keine Anleitung zum Feuerwerk. Nutzt lupeH, fuse33, lab33, lab33dots, slot, stay3, look3. Zum Loeschen: diese Datei und videos/P015.
var AC15 = '#5CE1FF', ST15 = '#0B1020', XC15 = 790, GC15 = 1140, XF15 = 270, GF15 = 1537;
const mv15 = (a, b, k) => lerp(a, b, ease(cl(k)));

// Feuerwerk: Kugel aus Funken bei (x,y), Alter a in s (ab 0), Farbe. Mit Schein, Schweif und Glitzern; faerbt die Szene.
function burst15(x, y, a, col, r0) { if (a < 0 || a > 2.2) return ''; r0 = r0 || 150; const k = ease(cl(a / .6)), f = 1 - cl((a - 1) / 1.2); let s = washZ(x, y, col, f * (a < .5 ? 1 : .6));
  s += '<g style="mix-blend-mode:screen">' + glowZ(x, y, r0 * (1.2 + .8 * k), col, .5 * f) + '</g>';
  if (a < .25) s += glowZ(x, y, 90 + 260 * a, '#FFF6D8', .9 * (1 - a / .25));
  for (let i = 0; i < 22; i++) { const g = i / 22 * Math.PI * 2 + .14 * (i % 2), rr = r0 * k * (i % 2 ? 1 : .72), px = x + Math.cos(g) * rr, py = y + Math.sin(g) * rr + 40 * a * a, qx = x + Math.cos(g) * rr * .45, qy = y + Math.sin(g) * rr * .45 + 26 * a * a;
    s += '<path d="M' + qx.toFixed(0) + ' ' + qy.toFixed(0) + ' L' + px.toFixed(0) + ' ' + py.toFixed(0) + '" stroke="' + col + '" stroke-width="9" stroke-linecap="round" opacity="' + (.35 * f).toFixed(2) + '"/><path d="M' + ((qx + px) / 2).toFixed(0) + ' ' + ((qy + py) / 2).toFixed(0) + ' L' + px.toFixed(0) + ' ' + py.toFixed(0) + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round" opacity="' + f.toFixed(2) + '"/><circle cx="' + px.toFixed(0) + '" cy="' + py.toFixed(0) + '" r="' + (4 + 3 * Math.abs(Math.sin(a * 14 + i))).toFixed(1) + '" fill="#FFFBEA" opacity="' + f.toFixed(2) + '"/>'; }
  if (a > .5) for (let i = 0; i < 14; i++) { const g = rnd(i + 610) * Math.PI * 2, rr = r0 * (.3 + .8 * rnd(i + 611)); s += '<circle cx="' + (x + Math.cos(g) * rr).toFixed(0) + '" cy="' + (y + Math.sin(g) * rr + 60 * a * a * rnd(i + 612)).toFixed(0) + '" r="3" fill="#FFFBEA" opacity="' + (f * Math.abs(Math.sin(a * 11 + i * 2))).toFixed(2) + '"/>'; }
  return s; }
// Ort: Balkon bei Nacht in drei Ebenen (ferne Stadt im Dunst, nahe Haeuser, Balkon mit Fliesen). fl = Blitzlicht 0..1
var BG15 = null;
function balc15(t, o) { o = o || {};
  if (!BG15) { let b = '<defs><linearGradient id="sk15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04061C"/><stop offset=".3" stop-color="#0C1238"/><stop offset=".47" stop-color="#27225E"/><stop offset=".56" stop-color="#5A3A7C"/></linearGradient><linearGradient id="fl15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#565C8C"/><stop offset=".45" stop-color="#3A3F6C"/><stop offset="1" stop-color="#1C2044"/></linearGradient><linearGradient id="fr15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14183A"/><stop offset="1" stop-color="#070A1E"/></linearGradient><clipPath id="cf15"><rect x="0" y="1140" width="1080" height="420"/></clipPath></defs><rect width="1080" height="1920" fill="url(#sk15)"/>';
    // Ebene 1: ferne Stadt, blass im Dunst
    for (let i = 0; i < 22; i++) { const x = i * 52 - 10, h = 50 + 110 * rnd(i + 5200); b += '<rect x="' + x + '" y="' + (1010 - h).toFixed(0) + '" width="46" height="' + (h + 60).toFixed(0) + '" fill="#2E2C66" opacity=".75"/>'; }
    b += hazeZ(1000, 260, '#8A5AA8', .5);
    // Ebene 2: nahe Haeuser mit warmen Fenstern, Fernsehturm
    b += '<rect x="702" y="770" width="10" height="290" fill="#191C46"/><path d="M707 700 L700 770 H714 Z" fill="#191C46"/><ellipse cx="707" cy="800" rx="30" ry="18" fill="#1F2352"/><rect x="677" y="796" width="60" height="5" fill="#3A4080"/>';
    for (let i = 0; i < 12; i++) { const x = i * 94 - 20, w = 84, h = 110 + 130 * rnd(i + 5230); b += '<rect x="' + x + '" y="' + (1080 - h).toFixed(0) + '" width="' + w + '" height="' + (h + 10).toFixed(0) + '" fill="#161A40"/><rect x="' + x + '" y="' + (1080 - h).toFixed(0) + '" width="' + w + '" height="4" fill="#3A3F7A"/>'; if (rnd(i + 5260) > .5) b += '<rect x="' + (x + 30) + '" y="' + (1080 - h - 22).toFixed(0) + '" width="6" height="22" fill="#161A40"/>';
      for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const wy = 1080 - h + 18 + r * 30; if (wy > 1040 || rnd(i * 31 + r * 7 + c) < .5) continue; b += '<rect x="' + (x + 12 + c * 24) + '" y="' + wy.toFixed(0) + '" width="13" height="16" rx="2" fill="' + (rnd(i + r + c * 3) > .3 ? '#FFD27A' : '#9FD0FF') + '" opacity=".85"/>'; } }
    // Ebene 3: Balkon. Boden mit Fliesen in Perspektive, Gelaender mit Lichtkante
    b += '<rect x="0" y="1140" width="1080" height="420" fill="url(#fl15)"/><g clip-path="url(#cf15)" stroke="#23274E" stroke-width="3" opacity=".8">'; for (let i = -6; i <= 14; i++) { const xb = i * 150 - 60; b += '<path d="M' + xb + ' 1560 L' + (540 + (xb - 540) * .52).toFixed(0) + ' 1140"/>'; } for (let i = 1; i < 6; i++) b += '<path d="M0 ' + (1140 + 420 * Math.pow(i / 6, 1.5)).toFixed(0) + ' H1080"/>'; b += '</g>';
    b += '<rect x="0" y="1560" width="1080" height="360" fill="url(#fr15)"/><rect x="0" y="1556" width="1080" height="8" fill="#6A70A8" opacity=".7"/>';
    b += '<defs><linearGradient id="rs15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="0" y="1140" width="1080" height="70" fill="url(#rs15)"/>';
    for (let i = 0; i < 18; i++) b += '<rect x="' + (20 + i * 60) + '" y="972" width="9" height="168" fill="#7078A8"/><rect x="' + (20 + i * 60) + '" y="972" width="3" height="168" fill="#B8C0E8"/>';
    b += '<rect x="0" y="958" width="1080" height="16" rx="4" fill="#8A92C0"/><rect x="0" y="958" width="1080" height="5" fill="#D0D8FA"/><rect x="0" y="1132" width="1080" height="10" fill="#565C8C"/>';
    // Vordergrund: Tischchen mit Laterne und zwei Tassen (rechts unten), Topfpflanze am linken Rand
    b += shadZ(850, 1532, 120, 20, .5) + '<rect x="843" y="1440" width="14" height="92" fill="#3A2A22"/><ellipse cx="850" cy="1440" rx="96" ry="20" fill="#7A5236"/><ellipse cx="850" cy="1436" rx="96" ry="20" fill="#A8744A"/><ellipse cx="850" cy="1434" rx="80" ry="14" fill="#C08A5A" opacity=".5"/>';
    b += '<rect x="800" y="1404" width="26" height="30" rx="5" fill="#E8E2D8"/><rect x="800" y="1404" width="26" height="7" rx="3" fill="#5A3A2A"/><rect x="876" y="1406" width="26" height="28" rx="5" fill="#E86A6A"/><rect x="876" y="1406" width="26" height="7" rx="3" fill="#5A3A2A"/>';
    b += shadZ(40, 1500, 90, 16, .5) + '<path d="M-10 1420 H80 L68 1500 H2 Z" fill="#B0603E"/><path d="M-10 1420 H80 L78 1434 H-8 Z" fill="#D0805A"/>';
    BG15 = b; }
  let s = BG15;
  for (let i = 0; i < 40; i++) s += '<circle cx="' + (rnd(i + 500) * 1080).toFixed(0) + '" cy="' + (60 + rnd(i + 501) * 640).toFixed(0) + '" r="' + (1 + 1.6 * rnd(i + 502)).toFixed(1) + '" fill="#fff" opacity="' + (.3 + .3 * Math.sin(t + i)).toFixed(2) + '"/>';
  s += '<circle cx="707" cy="700" r="6" fill="#FF6B6B" opacity="' + (.5 + .5 * Math.sin(t * 3)).toFixed(2) + '"/>' + glowZ(707, 700, 40, '#FF6B6B', .4 + .3 * Math.sin(t * 3));
  // Topfpflanze wiegt sich, Laterne flackert, Tassen dampfen
  for (let i = 0; i < 5; i++) s += '<path d="M' + (14 + i * 12) + ' 1422 q' + (-20 + i * 10 + 4 * Math.sin(t * 1.2 + i)).toFixed(0) + ' -60 ' + (-30 + i * 16 + 8 * Math.sin(t * 1.2 + i)).toFixed(0) + ' -110" stroke="' + (i % 2 ? '#3E8A56' : '#2E6E46') + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  const fk = .8 + .2 * Math.sin(t * 9) * Math.sin(t * 3.1); s += '<g style="mix-blend-mode:screen">' + glowZ(850, 1400, 190, '#FFB86A', .34 * fk) + '</g><rect x="838" y="1376" width="24" height="56" rx="6" fill="#2A2420"/><rect x="842" y="1384" width="16" height="40" rx="4" fill="#FFD890" opacity="' + fk.toFixed(2) + '"/><path d="M836 1376 h28 l-6 -12 h-16 Z" fill="#2A2420"/>';
  [813, 889].forEach((x, i) => { const q = (t * .5 + i * .5) % 1; s += '<path d="M' + x + ' ' + (1400 - 40 * q).toFixed(0) + ' q8 -10 0 -20 q-8 -10 0 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + (.3 * (1 - q)).toFixed(2) + '"/>'; });
  // Lichterkette mit Schein
  s += '<path d="M0 940 Q270 990 540 940 T1080 940" fill="none" stroke="#1A1A2A" stroke-width="3"/>'; for (let i = 0; i < 16; i++) { const x = 30 + i * 68, y = 958 - 18 * Math.cos((x % 540) / 540 * Math.PI * 2), c = ['#FFD23F', '#FF6B8A', '#5CE1FF'][i % 3], op = .7 + .3 * Math.sin(t * 3 + i); s += glowZ(x, y, 26, c, .5 * op) + '<circle cx="' + x + '" cy="' + y.toFixed(0) + '" r="7" fill="' + c + '" opacity="' + op.toFixed(2) + '"/><circle cx="' + (x - 2) + '" cy="' + (y - 2).toFixed(0) + '" r="2.5" fill="#fff" opacity=".8"/>'; }
  if (o.fl > 0) s += '<rect width="1080" height="1920" fill="#FFE9C0" opacity="' + (.18 * cl(o.fl)).toFixed(2) + '"/>';
  return s; }
// Knall-Ringe bei (x,y), k 0..1
function bang15(x, y, k) { if (!(k > 0 && k < 1)) return ''; let s = ''; for (let i = 0; i < 3; i++) { const c = cl(k * 1.3 - i * .15); if (c <= 0 || c >= 1) continue; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (40 + 200 * c).toFixed(0) + '" fill="none" stroke="#FFE14D" stroke-width="' + (10 * (1 - c)).toFixed(1) + '" opacity="' + (1 - c).toFixed(2) + '"/>'; } return s; }

// ---------- Einstieg ----------
WORLD.p15Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; const a = lt - .1, fl = a > 0 && a < .4 ? 1 - a / .4 : 0;
  let s = balc15(t, { fl: fl }) + burst15(420, 720, a, '#FF6BD6', 140);
  const bk = cl((lt - 1.1) / .8); s += bang15(XC15 - 40, GC15 - 150, bk);
  if (lt > 1.1 && lt < 1.6) s += '<g transform="translate(' + (XC15 - 210) + ' 860) rotate(-8)"><rect x="-90" y="-46" width="180" height="80" rx="14" fill="#FFE14D" stroke="' + ST15 + '" stroke-width="5"/>' + svgT(0, 12, 'BUMM', 44, ST15) + '</g>';
  if (fr !== undefined) s += burst15(600, 700, fr - .2, '#5CE1FF', 120);
  if (lo !== undefined) { s += burst15(300, 740, lo - .1, '#7BC74D', 110); const k = ease(cl((lo - .3) / .5)); s += '<g opacity="' + k.toFixed(2) + '"><path d="M300 760 L' + (XC15 - 60) + ' ' + (GC15 - 120) + '" stroke="#F4F6FB" stroke-width="5" stroke-dasharray="14 10"/>' + svgT(520, 860, '? m', 50, '#F4F6FB') + '</g>'; }
  return W(s + shade3()); };
WMASC.p15Hook = (ev, t, lt) => { const fr = ev.frage, lo = ev.loop;
  if (lo !== undefined) return stay3([XC15, GC15 - 14 * Math.abs(Math.sin(Math.PI * cl(lo / .6)))], 1, { r: -4, mood: 'happy' });
  if (fr !== undefined) return stay3([XC15, GC15], 1, { r: -6 * Math.sin(Math.PI * cl(fr / 1)), mood: 'shock' });
  if (lt > 1.1 && lt < 2.2) { const j = Math.sin(Math.PI * cl((lt - 1.1) / .6)); return stay3([XC15 + 20 * j, GC15 - 60 * j], 1, { r: 16 * j, mood: 'shock' }); }
  return stay3([XC15, GC15], 1, { r: -6, mood: 'happy' }); };

// ---------- Teil 1: Licht ist schnell (die eine Lupe) ----------
function earth15(t, k) { let s = '<rect x="-320" y="-320" width="640" height="640" fill="#060A24"/>' + glowZ(0, 0, 230, '#5CA8FF', .45) + '<defs><radialGradient id="er15" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5CA8E8"/><stop offset=".6" stop-color="#2F6FA8"/><stop offset="1" stop-color="#0E2A5A"/></radialGradient></defs><circle r="170" fill="url(#er15)"/><path d="M-100 -80 q40 -40 90 -10 q30 30 -10 60 q-50 20 -80 -50 Z M30 40 q60 -10 80 40 q-20 50 -70 30 Z" fill="#7CB342"/><circle r="170" fill="none" stroke="#BFE2FF" stroke-width="4" opacity=".7"/><path d="M-120 -100 q60 -50 130 -40" stroke="#fff" stroke-width="8" fill="none" opacity=".25" stroke-linecap="round"/>';
  const laps = 7.5 * cl(k), a = laps * Math.PI * 2; s += '<circle r="215" fill="none" stroke="#3A4070" stroke-width="4" stroke-dasharray="8 8"/>';
  s += '<circle cx="' + (215 * Math.cos(a - Math.PI / 2)).toFixed(0) + '" cy="' + (215 * Math.sin(a - Math.PI / 2)).toFixed(0) + '" r="16" fill="#FFF6C8"/><circle cx="' + (215 * Math.cos(a - Math.PI / 2)).toFixed(0) + '" cy="' + (215 * Math.sin(a - Math.PI / 2)).toFixed(0) + '" r="34" fill="#FFF6C8" opacity=".3"/>';
  return s; }
WORLD.p15Licht = function (sc, ev, t, lt) { const sc1 = ev.schnell, so = ev.sofort, ru = ev.rund; let s = balc15(t) + (ru === undefined ? burst15(520, 780, lt % 2.6, '#FFD23F', 100) : '');
    if (so !== undefined && ru === undefined) { const c = cl(so / .5); s += '<path d="M520 780 L' + lerp(520, XC15 - 90, c).toFixed(0) + ' ' + lerp(780, GC15 - 175, c).toFixed(0) + '" stroke="#FFF6C8" stroke-width="26" stroke-linecap="round" opacity=".25"/><path d="M520 780 L' + lerp(520, XC15 - 90, c).toFixed(0) + ' ' + lerp(780, GC15 - 175, c).toFixed(0) + '" stroke="#FFFBEA" stroke-width="8" stroke-linecap="round"/>' + glowZ(lerp(520, XC15 - 90, c), lerp(780, GC15 - 175, c), 50, '#FFF6C8', .8); }
  if (ru !== undefined) { const k = ease(cl(ru / .5)); s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(400, 800, 170, earth15(t, cl((ru - .4) / 2.2)), k) + '<g opacity="' + k.toFixed(2) + '">' + cardZ(400, 1050, 300, 72, '#FFE14D') + svgT(400, 1065, Math.min(7.5, 7.5 * cl((ru - .4) / 2.2)).toFixed(1).replace('.', ',') + ' Runden', 42, '#FFE14D') + '</g>'; }
  return W(s + shade3(), slot(ev, [['schnell', 'Licht: rund 300.000 km/s'], ['sofort', 'Praktisch sofort da', 'hot'], ['rund', 'Mehr als 7-mal um die Erde']])); };
WMASC.p15Licht = (ev, t, lt) => { const so = ev.sofort; if (so !== undefined && ev.rund === undefined) { const j = Math.sin(Math.PI * cl(so / .5)); return stay3([XC15, GC15 - 20 * j], 1, { r: -10 * j, mood: 'shock' }); }
  return stay3([mv15(XC15 + 20, XC15, lt / .5), GC15], 1, { r: 3 * Math.sin(t * 2), mood: ev.rund !== undefined ? 'happy' : 'cool' }); };

// ---------- Teil 2: Schall ist langsam (Wissenschaftsmodus) ----------
function sci15(t, ev) { const dr = ev.druck, la = ev.lahm, mi = ev.million; let s = '';
  if (dr !== undefined && mi === undefined) { const k = cl(dr / .5); s += cardZ(540, 860, 800, 440, '#5CE1FF', k); // Luftteilchen, Druckwelle laeuft nach rechts
    for (let r = 0; r < 6; r++) for (let i = 0; i < 18; i++) { const x0 = 200 + i * 40, wx = (t * 140) % 720, d = x0 - 200 - wx, push = 38 * Math.exp(-(d * d) / 1600) * Math.sign(-d || 1); s += '<circle cx="' + (x0 + push).toFixed(0) + '" cy="' + (720 + r * 46) + '" r="' + (9 + 4 * Math.exp(-(d * d) / 3000)).toFixed(1) + '" fill="' + mxd('#7F9CE0', '#FFFFFF', Math.exp(-(d * d) / 3000)) + '" opacity="' + (k * .9).toFixed(2) + '"/>'; }
    s += '<g style="mix-blend-mode:screen" opacity="' + k.toFixed(2) + '">' + glowZ(200 + (t * 140) % 720, 835, 190, '#5CE1FF', .35) + '</g>';
    s += svgT(540, 1040, 'Druckwelle in der Luft', 40, '#F4F6FB'); }
  
  if (mi !== undefined) { const k = ease(cl(mi / .8)); s += cardZ(540, 870, 720, 460, '#5CE1FF', k);
    s += '<g opacity="' + k.toFixed(2) + '">' + svgT(250, 740, 'Licht', 40, '#FFF6C8', 'start') + '' + glowZ(250 + 600 * k, 785, 60, '#FFF6C8', .7) + '<rect x="250" y="760" width="' + (600 * k).toFixed(0) + '" height="50" rx="25" fill="#FFF6C8"/>' + svgT(250, 900, 'Schall', 40, '#FFE14D', 'start') + '<rect x="250" y="920" width="6" height="50" fill="#FFE14D"/>' + svgT(280, 960, 'winzig', 34, '#FFE14D', 'start') + '</g>'; }
  return s; }
WORLD.p15Schall = function (sc, ev, t, lt) { const bg = fuse33(balc15(t), sc, t, lt); const m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci15(t, ev) + '</g>' + shade3(), slot(ev, [['druck', 'Schall = Druckwelle'], ['lahm', 'Rund 330 m pro Sekunde', 'hot'], ['million', 'Licht: rund 900.000 Mal schneller']])); };
WMASC.p15Schall = (ev, t, lt) => { const la = ev.lahm; if (la !== undefined && ev.million === undefined) { const j = Math.sin(Math.PI * cl((la - .3) / .6)); return stay3([XF15, GF15 - 24 * Math.max(0, j)], 1, { r: -8 * Math.max(0, j), mood: 'shock' }); }
  if (ev.druck !== undefined || ev.million !== undefined) return stay3([XF15, GF15], 1, { r: 2 * Math.sin(t * 2), mood: 'happy' });
  const k = cl(lt / .35); return stay3([lerp(XC15, XF15, ease(k)), lerp(GC15, GF15, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); };

// ---------- Teil 3: Selbst messen ----------
function watch15(x, y, sec, k) { if (!(k > 0)) return ''; const e = back(cl(k)), a = sec / 60 * Math.PI * 2 * 5; return '<g transform="translate(' + x + ' ' + y + ') scale(' + (.8 * e).toFixed(3) + ')"><rect x="-20" y="-150" width="40" height="30" rx="6" fill="#C9CFDB" stroke="' + ST15 + '" stroke-width="4"/><circle r="130" fill="#F4F6FB" stroke="' + ST15 + '" stroke-width="8"/><path d="M0 0 L' + (90 * Math.sin(a)).toFixed(0) + ' ' + (-90 * Math.cos(a)).toFixed(0) + '" stroke="#E8384F" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="' + ST15 + '"/>' + svgT(0, 70, Math.floor(sec) + ' s', 50, ST15) + '</g>'; }
WORLD.p15Mess = function (sc, ev, t, lt) { const za = ev.zaehl, dr = ev.drei, ei = ev.eins; let s = balc15(t);
  if (za !== undefined && dr === undefined) { s += burst15(190, 770, za - .2, '#FF6BD6', 140); s += watch15(400, 800, Math.min(3, Math.max(0, za - .2)), cl(za / .4)); s += bang15(XC15 - 40, GC15 - 150, cl((za - 3.2) / .8)); }
  if (dr !== undefined && ei === undefined) { const k = ease(cl(dr / .5)); s += '<g transform="translate(20 135) scale(.84)" opacity="' + k.toFixed(2) + '">' + cardZ(505, 765, 830, 230, '#FFE14D') + '<path d="M150 790 H860" stroke="#F4F6FB" stroke-width="8"/><path d="M150 770 v40 M860 770 v40" stroke="#F4F6FB" stroke-width="8"/>' + svgT(505, 750, '3 Sekunden', 44, '#FFE14D') + svgT(505, 850, 'rund 1 Kilometer', 44, '#F4F6FB') + '</g>'; }
  if (ei !== undefined) { const k = ease(cl(ei / .5)); s += '<g transform="translate(20 135) scale(.84)" opacity="' + k.toFixed(2) + '">' + cardZ(505, 765, 830, 230, '#FFE14D') + '<path d="M150 790 H387" stroke="#F4F6FB" stroke-width="8"/><path d="M150 770 v40 M387 770 v40" stroke="#F4F6FB" stroke-width="8"/>' + svgT(505, 750, '1 Sekunde', 44, '#FFE14D') + svgT(505, 850, 'rund 330 Meter', 44, '#F4F6FB') + '</g>'; }
  return W(s + shade3(), slot(ev, [['zaehl', 'Sekunden zählen'], ['drei', '3 s ≈ 1 km', 'hot'], ['eins', '1 s ≈ 330 m']])); };
WMASC.p15Mess = (ev, t, lt) => { const rh = ev.rehook, za = ev.zaehl, ei = ev.eins;
  if (za !== undefined && ev.drei === undefined) { const j = za > 3.2 && za < 4 ? Math.sin(Math.PI * cl((za - 3.2) / .6)) : 0; return stay3([XC15, GC15 - 50 * j], 1, { r: 14 * j, mood: j > .1 ? 'shock' : 'cool' }); }
  if (ei !== undefined) { const j = Math.sin(Math.PI * cl((ei - .3) / .7)); return stay3([XC15, GC15 - 30 * j], 1, { r: 8 * j, mood: 'happy' }); }
  if (rh !== undefined && za === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XF15, XC15, ease(k)), lerp(GF15, GC15, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XC15, GC15], 1, { r: 3 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Schluss ----------
WORLD.p15Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(balc15(t) + burst15(400, 820, (lt % 2.4), '#5CE1FF', 120) + '<defs><linearGradient id="od15" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od15)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.p15Out = (ev, t, lt) => stay3([XC15 - 40 * Math.sin(Math.PI * cl((lt - 1) / 5)), GC15 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['p15Hook', 'p15Licht', 'p15Schall', 'p15Mess', 'p15Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8D8FF' }), sc, t, lt, AC15); });
