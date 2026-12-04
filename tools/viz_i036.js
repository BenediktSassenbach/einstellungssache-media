// I036 "Warum funktioniert ein QR-Code, obwohl ein Stueck fehlt?" (Informatik, Skript 4, Kostuem Roboter), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Cafe am Abend, Tisch mit Aufsteller und eigenem (zufaelligem, nicht lesbarem) QR-Muster mit Kratzer. Teil 1: Ecken-Quadrate, Felder als 0 und 1.
// Teil 2 (Lupe): Datenfelder plus Pruefdaten, fehlendes Stueck wird zurueckgerechnet. Teil 3: vier Stufen, Logo in der Mitte. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/I036.
var AC36i = '#2EE6A0', ST36i = '#0B1020', BG36i = null;
function cafe36(t) { if (!BG36i) { let b = '<rect width="1080" height="1920" fill="#2A2030"/><rect x="0" y="1080" width="1080" height="840" fill="#4A3428"/><rect x="60" y="1040" width="960" height="40" rx="10" fill="#8A5A3A" stroke="' + ST36i + '" stroke-width="5"/>';
    for (let i = 0; i < 6; i++) b += '<circle cx="' + (120 + i * 170) + '" cy="620" r="26" fill="#FFD27A" opacity=".5"/>'; BG36i = b; }
  return BG36i; }
// eigenes Muster (kein echter Code): 21x21 Raster, drei Ecken-Quadrate
function qr36(x, y, size, o) { o = o || {}; const n = 21, c = size / n; let s = '<g transform="translate(' + (x - size / 2) + ' ' + (y - size / 2) + ')"><rect x="-' + c + '" y="-' + c + '" width="' + (size + 2 * c) + '" height="' + (size + 2 * c) + '" fill="#FFFFFF"/>';
  const fin = (fx, fy) => '<rect x="' + fx * c + '" y="' + fy * c + '" width="' + 7 * c + '" height="' + 7 * c + '" fill="' + (o.hiF ? '#2EE6A0' : '#0B1020') + '"/><rect x="' + (fx + 1) * c + '" y="' + (fy + 1) * c + '" width="' + 5 * c + '" height="' + 5 * c + '" fill="#FFFFFF"/><rect x="' + (fx + 2) * c + '" y="' + (fy + 2) * c + '" width="' + 3 * c + '" height="' + 3 * c + '" fill="' + (o.hiF ? '#2EE6A0' : '#0B1020') + '"/>';
  for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) { const inF = (r < 8 && q < 8) || (r < 8 && q > 12) || (r > 12 && q < 8); if (inF) continue; if (rnd(r * 31 + q * 7 + 3600) > .5) s += '<rect x="' + q * c + '" y="' + r * c + '" width="' + c + '" height="' + c + '" fill="' + (o.ecc && (r + q) % 3 === 0 ? '#5CE1FF' : '#0B1020') + '"/>'; }
  s += fin(0, 0) + fin(14, 0) + fin(0, 14);
  if (o.hole) s += '<path d="M' + 13 * c + ' ' + 13 * c + ' l' + 6 * c + ' 0 l0 ' + 6 * c + ' l-' + 4 * c + ' 0 Z" fill="' + (o.heal ? 'none' : '#4A3428') + '" stroke="#FF6B6B" stroke-width="4"/>';
  if (o.logo) s += '<rect x="' + 8 * c + '" y="' + 8 * c + '" width="' + 5 * c + '" height="' + 5 * c + '" rx="8" fill="#2EE6A0" stroke="#0B1020" stroke-width="4"/>';
  return s + '</g>'; }

WORLD.i36Hook = function (sc, ev, t, lt) { let s = cafe36(t) + '<path d="M600 1040 L640 760 H880 L920 1040 Z" fill="#F4F6FB" stroke="' + ST36i + '" stroke-width="6"/>' + qr36(760, 880, 180, { hole: 1 }); if (lt > 1.2) s += '<circle cx="760" cy="880" r="130" fill="none" stroke="#2EE6A0" stroke-width="6"/>' + k3tag(760, 1010, 140, 'gelesen', '#2EE6A0', 22);
  s += k3loop(ev, 300, 760, 320, 'Logo in der Mitte?', AC36i); return W(s + shade3()); };
WMASC.i36Hook = k3mHook(K3.XC - 320, K3.GC + 80);

WORLD.i36Ecken = function (sc, ev, t, lt) { const ec = ev.ecken, fe = ev.felder, bi = ev.bit; let s = cafe36(t); const k = ec === undefined ? 0 : ease(cl(ec / .5));
  let c = qr36(380, 860, 300, { hiF: fe === undefined }); if (fe !== undefined) c += svgT(760, 760, 'schwarz = 1', 34, '#F4F6FB') + svgT(760, 820, 'weiß = 0', 34, '#F4F6FB');
  if (bi !== undefined) c += k3tag(760, 940, 260, '1 0 1 1 0 0 1', '#2EE6A0', 26);
  s += k3card(k, AC36i, c); return W(s + shade3(), slot(ev, [['ecken', 'Ecken zeigen Lage und Drehung'], ['felder', 'Dazwischen die Daten'], ['bit', 'Jedes Feld: 0 oder 1', 'hot']])); };
WMASC.i36Ecken = (ev, t, lt) => BIG3();

WORLD.i36Korrektur = k3lab(cafe36, 'pruef', (t, ev) => { let s = qr36(0, -30, 400, { ecc: 1, hole: ev.zurueck !== undefined || ev.name !== undefined, heal: ev.name !== undefined }) + svgT(0, -270, 'blau = Prüfdaten', 34, '#5CE1FF');
  if (ev.zurueck !== undefined && ev.name === undefined) s += svgT(0, 230, 'Lücke wird zurückgerechnet', 32, '#FFE68A');
  if (ev.name !== undefined) s += k3tag(0, 250, 400, 'Fehlerkorrektur', '#2EE6A0', 34);
  return s; }, [['pruef', 'Zusätzlich Prüfdaten'], ['zurueck', 'Fehlendes wird zurückgerechnet', 'hot'], ['name', 'Fehlerkorrektur']]);
WMASC.i36Korrektur = k3mLab('zurueck', 'name');

WORLD.i36Logo = function (sc, ev, t, lt) { const st = ev.stufen, lo = ev.logo, li = ev.liest; let s = cafe36(t); const k = st === undefined ? 0 : ease(cl(st / .5));
  let c = ''; ['L', 'M', 'Q', 'H'].forEach((l, i) => { c += '<rect x="' + (200 + i * 80) + '" y="' + (980 - 40 * (i + 1)) + '" width="60" height="' + 40 * (i + 1) + '" rx="8" fill="' + (i === 3 ? '#2EE6A0' : '#5A6A8A') + '"/>' + svgT(230 + i * 80, 1020, l, 28, '#F4F6FB'); });
  c += svgT(350, 740, 'höchste Stufe:', 26, '#BFE2FF') + svgT(350, 790, 'rund 30 % dürfen fehlen', 26, '#F4F6FB');
  if (lo !== undefined) c += qr36(740, 860, 260, { logo: 1 }); if (li !== undefined) c += '<circle cx="740" cy="860" r="170" fill="none" stroke="#2EE6A0" stroke-width="6"/>' + k3tag(740, 1050, 160, 'gelesen', '#2EE6A0', 24);
  s += k3card(k, AC36i, c); return W(s + shade3(), slot(ev, [['stufen', 'Vier Stufen der Korrektur'], ['logo', 'Platz für ein Logo', 'hot'], ['liest', 'Code liest sich trotzdem']])); };
WMASC.i36Logo = k3mRe('stufen');

WORLD.i36Out = k3out(cafe36, 'i36'); WMASC.i36Out = k3mOut(K3.XC - 320, K3.GC + 80);
k3wrap(['i36Hook', 'i36Ecken', 'i36Korrektur', 'i36Logo', 'i36Out'], AC36i, '#C8FFE8');
