// I019 "Was passiert, wenn du 'Alle akzeptieren' drueckst?" (Informatik, Skript 4 mit Look-Regeln, Kostuem I1 Hacker-Hoodie), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Schreibtisch im Zimmer bei Nacht (grosser Laptop mit Cookie-Banner, Schreibtischlampe, Pinnwand, Pflanze, Stuhl vorn).
// Einstieg: Banner springt auf, Schalti drueckt "Alle akzeptieren", ein Schwarm kleiner Firmen-Symbole fliegt aus dem Bildschirm.
// Teil 1: die eine Lupe (Kennung wird auf dem Geraet gespeichert, Seite erkennt wieder, Warenkorb als notwendig). Teil 2: Wissenschaftsmodus (Partner-Liste zaehlt hoch, Spur ueber mehrere Seiten wird zum Profil).
// Teil 3: Fusszeile mit "Cookie-Einstellungen", Schalter gehen aus. Keine echten Firmennamen. Nutzt lupeH, slot, stay3, look3, fuse33, lab33, cardZ, glowZ.
var ACi19 = '#2EE6A0', STi19 = '#0B1020', XCi19 = 260, GCi19 = 1150, XFi19 = 220, GFi19 = 1537;
var BGi19 = null;
function desk19i(t) {
  if (!BGi19) { let b = '<defs><linearGradient id="wl19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14183A"/><stop offset="1" stop-color="#1E2450"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#wl19)"/>';
    // Ebene 1: Wand mit Pinnwand, Lichterkette, Poster
    b += '<rect x="60" y="560" width="260" height="200" rx="8" fill="#B08A5A" stroke="' + STi19 + '" stroke-width="6"/>'; [[90, 590, '#FFE14D'], [180, 600, '#5CE1FF'], [250, 590, '#FF6BD6'], [110, 670, '#7CF29A'], [210, 680, '#F4F6FB']].forEach(([x, y, c], i) => { b += '<rect x="' + x + '" y="' + y + '" width="60" height="56" fill="' + c + '" transform="rotate(' + (i * 7 - 10) + ' ' + (x + 30) + ' ' + (y + 28) + ')"/><circle cx="' + (x + 30) + '" cy="' + (y + 6) + '" r="5" fill="#E8384F"/>'; });
    b += '<rect x="820" y="540" width="200" height="280" rx="6" fill="#2A2050" stroke="#9A6BFF" stroke-width="6"/><circle cx="920" cy="640" r="60" fill="#9A6BFF" opacity=".6"/><path d="M860 760 h120" stroke="#F4F6FB" stroke-width="10"/>';
    // Ebene 2: Tisch, Laptop, Lampe, Becher
    b += shadZ(540, 1150, 500, 30, .5) + '<rect x="20" y="1000" width="1040" height="36" rx="8" fill="#6A4A34" stroke="' + STi19 + '" stroke-width="6"/><rect x="40" y="1036" width="30" height="114" fill="#4A3424"/><rect x="1010" y="1036" width="30" height="114" fill="#4A3424"/>';
    b += '<path d="M330 600 H830 V960 H330 Z" fill="#1C2030" stroke="#3A4060" stroke-width="10" stroke-linejoin="round"/><path d="M280 1000 L330 960 H830 L880 1000 Z" fill="#3A4060" stroke="' + STi19 + '" stroke-width="5"/>';
    b += '<path d="M960 1000 v-20 h60 v20 Z" fill="#2A2E44"/><path d="M990 980 L940 800 L880 760" stroke="#2A2E44" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M840 740 l70 -20 l20 60 Z" fill="#2EE6A0" stroke="' + STi19 + '" stroke-width="5"/>';
    b += '<rect x="130" y="930" width="60" height="70" rx="10" fill="#E86A6A" stroke="' + STi19 + '" stroke-width="5"/><path d="M190 950 q30 0 30 25 q0 25 -30 25" fill="none" stroke="#E86A6A" stroke-width="10"/>';
    // Ebene 3: Boden, Stuhl, Teppich
    b += '<rect x="0" y="1150" width="1080" height="770" fill="#2A2E52"/>'; for (let i = 0; i < 9; i++) b += '<path d="M0 ' + (1170 + i * i * 9) + ' H1080" stroke="#232848" stroke-width="3"/>';
    b += '<ellipse cx="560" cy="1560" rx="480" ry="170" fill="#3A3A6A"/><ellipse cx="560" cy="1560" rx="400" ry="130" fill="none" stroke="#2EE6A0" stroke-width="5" opacity=".4" stroke-dasharray="16 12"/>';
    b += shadZ(800, 1880, 200, 20, .5) + '<rect x="660" y="1600" width="300" height="70" rx="30" fill="#2EE6A0" opacity=".85" stroke="' + STi19 + '" stroke-width="6"/><rect x="790" y="1670" width="30" height="180" fill="#3A4060"/><path d="M700 1860 h220" stroke="#3A4060" stroke-width="16" stroke-linecap="round"/><rect x="680" y="1380" width="260" height="230" rx="40" fill="#24C088" stroke="' + STi19 + '" stroke-width="6"/>';
    BGi19 = b; }
  let s = BGi19 + '<g style="mix-blend-mode:screen">' + glowZ(860, 780, 300, '#BFFFE6', .3) + glowZ(580, 780, 360, '#5CE1FF', .18) + '</g>';
  for (let i = 0; i < 10; i++) { const x = 70 + i * 100, y = 540 + 14 * Math.sin(i * .9); s += glowZ(x, y, 20, ['#FFD23F', '#FF6B8A', '#5CE1FF'][i % 3], .5 * (.7 + .3 * Math.sin(t * 3 + i))) + '<circle cx="' + x + '" cy="' + y.toFixed(0) + '" r="6" fill="' + ['#FFD23F', '#FF6B8A', '#5CE1FF'][i % 3] + '"/>'; }
  return s; }
// Bildschirm-Inhalt (Webseite) in Laptop-Koordinaten 340..820 x 610..950
function page19i(t, o) { o = o || {}; let s = '<rect x="342" y="612" width="476" height="336" fill="#F4F6FB"/><rect x="342" y="612" width="476" height="40" fill="#2EE6A0"/><circle cx="364" cy="632" r="8" fill="#fff"/>';
  s += '<rect x="370" y="676" width="200" height="120" rx="8" fill="#C9D8E8"/><path d="M380 780 l50 -60 l40 40 l30 -30 l60 50 Z" fill="#7CB342"/>'; for (let i = 0; i < 5; i++) s += '<rect x="590" y="' + (680 + i * 24) + '" width="' + (200 - 30 * (i % 2)) + '" height="10" rx="5" fill="#C9CFDB"/>';
  s += '<rect x="370" y="820" width="420" height="10" rx="5" fill="#C9CFDB"/><rect x="370" y="846" width="300" height="10" rx="5" fill="#C9CFDB"/>';
  if (o.cart) s += '<g transform="translate(780 632)"><path d="M-16 -8 h6 l6 18 h18 l6 -14 h-26" fill="none" stroke="#fff" stroke-width="4"/><circle cx="0" cy="14" r="3" fill="#fff"/><circle cx="14" cy="14" r="3" fill="#fff"/></g>';
  if (o.hi) s += '<rect x="560" y="660" width="240" height="40" rx="10" fill="#0B1020" opacity="' + cl(o.hi).toFixed(2) + '"/>' + svgT(680, 688, 'Hallo, wieder da!', 22, '#2EE6A0');
  if (o.footer) s += '<rect x="342" y="908" width="476" height="40" fill="#2A2E44"/>' + svgT(580, 934, 'Cookie-Einstellungen', 20, o.footer > 1 ? '#FFE14D' : '#C9CFDB');
  if (o.banner > 0) { const k = back(cl(o.banner)); s += '<g transform="translate(580 840) scale(' + k.toFixed(2) + ')"><rect x="-230" y="-96" width="460" height="186" rx="16" fill="#0B1020" stroke="#2EE6A0" stroke-width="4"/>' + svgT(0, -56, 'Wir verwenden Cookies 🍪', 24, '#F4F6FB') + '<rect x="-210" y="20" width="200" height="50" rx="12" fill="' + (o.press ? '#7CF29A' : '#2EE6A0') + '"/>' + svgT(-110, 52, 'Alle akzeptieren', 20, STi19) + '<rect x="10" y="20" width="200" height="50" rx="12" fill="none" stroke="#5A6080" stroke-width="3"/>' + svgT(110, 52, 'Einstellungen', 18, '#8A90B0') + '</g>'; }
  return s; }
// Firmen-Symbol (ausgedacht): kleines Quadrat mit Form
function logo19i(x, y, i, s) { const c = ['#FFD23F', '#FF6BD6', '#5CE1FF', '#FF9A3C', '#9A6BFF', '#7CF29A'][i % 6]; return '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + (s || 1) + ')"><rect x="-18" y="-18" width="36" height="36" rx="8" fill="' + c + '" stroke="' + STi19 + '" stroke-width="3"/>' + (i % 3 === 0 ? '<circle r="8" fill="' + STi19 + '"/>' : i % 3 === 1 ? '<path d="M-8 8 L0 -8 L8 8 Z" fill="' + STi19 + '"/>' : '<rect x="-7" y="-7" width="14" height="14" fill="' + STi19 + '"/>') + '</g>'; }

// ---------- Einstieg ----------
WORLD.i19Hook = function (sc, ev, t, lt) { const fr = ev.frage, lo = ev.loop; let s = desk19i(t);
  const pr = lt > 1.3; s += page19i(t, { banner: pr ? 1 - cl((lt - 1.5) / .3) : cl((lt - .2) / .4), press: pr });
  if (lt > 1.5) { const n = 18; for (let i = 0; i < n; i++) { const q = cl((lt - 1.5 - i * .08) / 1.4); if (q <= 0) continue; const a = (i / n) * Math.PI * 1.4 + Math.PI * .8; s += logo19i(580 + Math.cos(a) * 420 * ease(q), 780 + Math.sin(a) * 260 * ease(q) - 60 * Math.sin(t * 2 + i), i, .9 + .3 * rnd(i + 4200)); } }
  if (lo !== undefined) { const k = ease(cl(lo / .5)); s += '<g opacity="' + k.toFixed(2) + '" transform="translate(580 560)"><rect x="-80" y="-40" width="160" height="70" rx="14" fill="#0B1020" stroke="#FFE14D" stroke-width="4"/>' + svgT(0, 8, '↩ zurück?', 28, '#FFE14D') + '</g>'; }
  return W(s + shade3()); };
WMASC.i19Hook = (ev, t, lt) => { if (lt < 1.5) { const j = lt > 1.2 ? Math.sin(Math.PI * cl((lt - 1.2) / .3)) : 0; return stay3([XCi19 + 20 * j, GCi19 - 20 * j], 1, { r: 10 * j, mood: 'happy' }); } return stay3([XCi19, GCi19], 1, { r: 3 * Math.sin(t * 2), mood: ev.loop !== undefined ? 'happy' : 'shock' }); };

// ---------- Teil 1: Kleine Dateien (die eine Lupe) ----------
function file19i(t, ev) { const wi = ev.wieder, no = ev.noetig; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#0E1430"/>' + glowZ(0, 0, 240, '#2EE6A0', .2);
  s += '<rect x="-220" y="-200" width="200" height="380" rx="26" fill="#1C2030" stroke="#5A6080" stroke-width="6"/><rect x="-200" y="-170" width="160" height="300" rx="10" fill="#2A3050"/>' + svgT(-120, 220, 'dein Gerät', 28, '#BFE2FF');
  s += '<g transform="translate(-120 -40)"><path d="M-46 -56 h64 l28 28 v86 h-92 Z" fill="#F4F6FB"/><path d="M18 -56 v28 h28" fill="#C9CFDB"/>' + svgT(0, 6, '🍪', 36, '#000') + svgT(0, 44, 'ID 7Q4', 20, '#0B1020') + '</g>';
  s += '<rect x="60" y="-150" width="220" height="140" rx="12" fill="#F4F6FB"/><rect x="60" y="-150" width="220" height="28" rx="12" fill="#2EE6A0"/>' + svgT(170, -80, 'Webseite', 26, '#0B1020');
  const q = (t * .6) % 1; s += '<path d="M-20 -40 H60" stroke="#2EE6A0" stroke-width="5" stroke-dasharray="10 8"/><circle cx="' + lerp(-20, 60, q).toFixed(0) + '" cy="-40" r="8" fill="#2EE6A0"/>';
  if (wi !== undefined) s += '<g opacity="' + cl(wi / .4).toFixed(2) + '">' + svgT(170, 30, 'erkennt dich', 28, '#2EE6A0') + '</g>';
  if (no !== undefined) s += '<g opacity="' + cl(no / .4).toFixed(2) + '"><rect x="60" y="80" width="220" height="110" rx="12" fill="#0B1020" stroke="#FFE14D" stroke-width="4"/>' + svgT(170, 124, 'Warenkorb', 26, '#FFE14D') + svgT(170, 164, 'ohne Zustimmung ok', 20, '#F4F6FB') + '</g>';
  return s; }
WORLD.i19Datei = function (sc, ev, t, lt) { let s = desk19i(t) + page19i(t, { cart: 1, hi: ev.wieder !== undefined ? 1 : 0 }); const k = ev.cookie === undefined ? 0 : ease(cl((ev.cookie - .2) / .5));
  if (k > 0) s += '<rect width="1080" height="1920" fill="#05071A" opacity="' + (.45 * k).toFixed(2) + '"/>' + lupeH(560, 800, 220, file19i(t, ev), k, 580, 780);
  return W(s + shade3(), slot(ev, [['cookie', 'Cookies auf deinem Gerät'], ['wieder', 'Kann dich wiedererkennen'], ['noetig', 'Notwendige: ohne Zustimmung', 'hot']])); };
WMASC.i19Datei = (ev, t, lt) => stay3([XCi19, GCi19], 1, { r: 3 * Math.sin(t * 2), mood: ev.noetig !== undefined ? 'happy' : 'cool' });

// ---------- Teil 2: Viele Partner (Wissenschaftsmodus) ----------
function sci19i(t, ev) { const li = ev.liste, pr = ev.profil; if (li === undefined) return ''; const k = ease(cl(li / .5)); let s = cardZ(540, 860, 860, 520, ACi19, k) + '<g opacity="' + k.toFixed(2) + '">';
  if (pr === undefined) { const n = Math.floor(lerp(3, 312, ease(cl((li - .3) / 3)))); s += svgT(540, 1100, 'Partner: ' + n, 40, '#FFE14D'); const off = (t * 60) % 60; s += '<clipPath id="cl19"><rect x="170" y="720" width="740" height="360"/></clipPath><g clip-path="url(#cl19)">'; for (let i = 0; i < 8; i++) { const y = 740 + i * 60 - off; s += logo19i(220, y + 20, i + Math.floor(t), .8) + '<rect x="260" y="' + (y + 12).toFixed(0) + '" width="' + (300 + 120 * rnd(i + Math.floor(t * 1) * 3)).toFixed(0) + '" height="16" rx="8" fill="#5A6080"/><rect x="820" y="' + (y + 6).toFixed(0) + '" width="50" height="28" rx="14" fill="#2EE6A0"/><circle cx="856" cy="' + (y + 20).toFixed(0) + '" r="11" fill="#fff"/>'; } s += '</g>'; }
  else { const c = ease(cl(pr / 2.5)); const P = [[250, 760, 'News'], [460, 700, 'Shop'], [700, 760, 'Rezepte'], [820, 920, 'Sport'], [560, 960, 'Spiele']]; for (let i = 0; i < 5; i++) { const on = cl(c * 5 - i); s += '<rect x="' + (P[i][0] - 70) + '" y="' + (P[i][1] - 40) + '" width="140" height="80" rx="12" fill="#F4F6FB" opacity="' + (.3 + .7 * on).toFixed(2) + '"/>' + svgT(P[i][0], P[i][1] + 10, P[i][2], 24, '#0B1020') + logo19i(P[i][0] + 60, P[i][1] - 36, 1, .7); if (i > 0 && on > 0) s += '<path d="M' + P[i - 1][0] + ' ' + P[i - 1][1] + ' L' + lerp(P[i - 1][0], P[i][0], on) + ' ' + lerp(P[i - 1][1], P[i][1], on) + '" stroke="#FF6BD6" stroke-width="5" stroke-dasharray="10 8"/>'; }
    if (c > .8) s += '<g transform="translate(300 1000)"><rect x="-110" y="-46" width="220" height="92" rx="14" fill="#0B1020" stroke="#FF6BD6" stroke-width="4"/>' + svgT(0, -8, 'Werbeprofil', 26, '#FF6BD6') + svgT(0, 26, 'Sport, Spiele …', 20, '#F4F6FB') + '</g>'; }
  return s + '</g>'; }
WORLD.i19Partner = function (sc, ev, t, lt) { const bg = fuse33(desk19i(t) + page19i(t, {}), sc, t, lt), m = lab33(sc, t);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + sci19i(t, ev) + '</g>' + shade3(), slot(ev, [['liste', 'Manchmal hunderte Werbepartner'], ['profil', 'Daraus wird ein Werbeprofil', 'hot']])); };
WMASC.i19Partner = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCi19, XFi19, ease(k)), lerp(GCi19, GFi19, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFi19, GFi19], 1, { r: 2 * Math.sin(t * 2), mood: ev.profil !== undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Zuruecknehmen ----------
WORLD.i19Zurueck = function (sc, ev, t, lt) { const wi = ev.widerruf, li = ev.link; let s = desk19i(t) + page19i(t, { footer: li !== undefined ? 2 : 1 });
  if (wi !== undefined) { const k = ease(cl(wi / .5)); s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(580, 800, 440, 260, ACi19) + svgT(580, 720, 'Einwilligung', 30, '#F4F6FB'); ['Werbung', 'Analyse', 'Partner'].forEach((n, i) => { const off = cl((wi - .6 - i * .3) / .3); s += svgT(400, 784 + i * 50, n, 26, '#F4F6FB', 'start') + '<rect x="680" y="' + (760 + i * 50) + '" width="70" height="34" rx="17" fill="' + mxd('#2EE6A0', '#5A6080', off) + '"/><circle cx="' + lerp(733, 697, off).toFixed(0) + '" cy="' + (777 + i * 50) + '" r="13" fill="#fff"/>'; }); s += '</g>'; }
  if (li !== undefined) s += '<path d="M580 960 v30" stroke="#FFE14D" stroke-width="6"/><path d="M570 980 l10 14 l10 -14" fill="#FFE14D"/>';
  return W(s + shade3(), slot(ev, [['widerruf', 'Jederzeit widerrufen', 'hot'], ['link', 'Link unten auf der Seite']])); };
WMASC.i19Zurueck = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.widerruf === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFi19, XCi19, ease(k)), lerp(GFi19, GCi19, ease(k)) - 120 * j], 1, { r: -10 * j, mood: 'happy' }); }
  return stay3([XCi19, GCi19], 1, { r: 3 * Math.sin(t * 2), mood: 'happy' }); };

// ---------- Schluss ----------
WORLD.i19Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(desk19i(t) + page19i(t, { footer: 1 }) + '<defs><linearGradient id="odi19" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#odi19)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.i19Out = (ev, t, lt) => stay3([XCi19, GCi19 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['i19Hook', 'i19Datei', 'i19Partner', 'i19Zurueck', 'i19Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#BFFFE6' }), sc, t, lt, ACi19); });
