// P040 "Woher weiss dein Handy um Mitternacht die genaue Zeit?" (Physik, Skript 4, Kostuem Professor), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Dachterrasse in der Silvesternacht, Stadt, Feuerwerk, grosses Handy mit Uhr. Teil 1: Quarz schwingt, Uhr driftet. Teil 2 (Lupe): Handy, Funkmast, Zeitserver, Atomuhr als Kette.
// Teil 3: Atomuhr in Braunschweig, eine Sekunde in einer Million Jahren. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/P040.
var AC40p = '#5CE1FF', ST40p = '#0B1020', BG40p = null;
function nye40(t) { if (!BG40p) { let b = '<rect width="1080" height="1920" fill="#0E1434"/>';
    for (let i = 0; i < 8; i++) { const x = i * 140 - 20, h = 160 + 220 * rnd(i + 4000); b += '<rect x="' + x + '" y="' + (1100 - h).toFixed(0) + '" width="130" height="' + h.toFixed(0) + '" fill="#1E2448"/>'; for (let k = 0; k < 4; k++) b += '<rect x="' + (x + 20 + (k % 2) * 60) + '" y="' + (1120 - h + Math.floor(k / 2) * 60).toFixed(0) + '" width="30" height="34" fill="#FFD27A" opacity=".45"/>'; }
    b += '<rect x="0" y="1100" width="1080" height="820" fill="#2A2E44"/><rect x="0" y="1090" width="1080" height="16" fill="#5A6080"/>'; BG40p = b; }
  let s = BG40p; for (let i = 0; i < 3; i++) { const q = (t * .3 + i / 3) % 1, x = 200 + 330 * i, y = 640 - 30 * i, r = 20 + 110 * q, c = ['#FF6BD6', '#FFD24A', '#5CE1FF'][i]; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; s += '<circle cx="' + (x + r * Math.cos(a)).toFixed(0) + '" cy="' + (y + r * Math.sin(a)).toFixed(0) + '" r="6" fill="' + c + '" opacity="' + (1 - q).toFixed(2) + '"/>'; } }
  return s; }
const phone40 = (x, y, s, txt) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-90" y="-170" width="180" height="340" rx="30" fill="#1C2030" stroke="' + ST40p + '" stroke-width="7"/><rect x="-78" y="-156" width="156" height="312" rx="20" fill="#0B1230"/>' + svgT(0, 10, txt, 46, '#F4F6FB') + '</g>';

// ---------- Einstieg ----------
WORLD.p40Hook = function (sc, ev, t, lt) { const sec = 57 + Math.min(3, Math.floor(lt)); const txt = sec < 60 ? '23:59:' + sec : '00:00:00';
  let s = nye40(t) + phone40(760, 900, 1.2, txt) + k3loop(ev, 760, 640, 300, 'Wie genau?', AC40p); return W(s + shade3()); };
WMASC.p40Hook = k3mHook(K3.XC - 300, K3.GC + 60);

// ---------- Teil 1: Die Quarzuhr ----------
WORLD.p40Quarz = function (sc, ev, t, lt) { const qu = ev.quarz, sw = ev.schwing, fa = ev.falsch; let s = nye40(t); const k = qu === undefined ? 0 : ease(cl(qu / .5));
  const w = 14 * Math.sin(t * 30); let c = '<g transform="translate(400 860)"><rect x="-90" y="-50" width="180" height="100" rx="16" fill="#C9CFDB" stroke="' + ST40p + '" stroke-width="6"/><path d="M-50 0 H' + (50 + w).toFixed(0) + '" stroke="#5CE1FF" stroke-width="16"/></g>' + svgT(400, 960, 'Quarz', 28, '#BFE2FF');
  if (sw !== undefined) c += svgT(400, 740, 'schwingt sehr schnell und gleichmäßig', 24, '#F4F6FB');
  if (fa !== undefined) c += phone40(720, 860, .6, '23:59:5' + (Math.floor(t) % 3 + 6)) + k3tag(720, 1060, 240, 'geht falsch', '#FFD24A');
  s += k3card(k, AC40p, c); return W(s + shade3(), slot(ev, [['quarz', 'Quarzuhr im Handy'], ['schwing', 'Schwingt gleichmäßig, nicht perfekt'], ['falsch', 'Ohne Abgleich geht sie falsch', 'hot']])); };
WMASC.p40Quarz = (ev, t, lt) => BIG3();

// ---------- Teil 2: Zeit aus dem Netz (Lupe) ----------
WORLD.p40Netz = k3lab(nye40, 'netz', (t, ev) => { const box = (x, y, l, c, on) => '<g opacity="' + (on ? 1 : .25) + '"><rect x="' + (x - 115) + '" y="' + (y - 60) + '" width="230" height="120" rx="18" fill="' + c + '" stroke="#F4F6FB" stroke-width="5"/>' + svgT(x, y + 13, l, 36, '#0B1020') + '</g>';
  let s = box(-150, 190, 'Handy', '#BFE2FF', 1) + box(-120, -10, 'Netz', '#5CE1FF', 1) + box(150, -200, 'Atomuhr', '#FFD24A', ev.atom !== undefined);
  s += box(150, 0, 'Server', '#2EE6A0', ev.server !== undefined); s += k3arrow(-130, 55, -140, 120, '#F4F6FB', 7);
  if (ev.server !== undefined) s += k3arrow(30, 0, 5, -10, '#F4F6FB', 7); if (ev.atom !== undefined) s += k3arrow(150, -135, 150, -65, '#FFD24A', 7);
  return s; }, [['netz', 'Zeit aus Internet oder Mobilfunk'], ['server', 'Zeitserver'], ['atom', 'Am Ende: Atomuhren', 'hot']]);
WMASC.p40Netz = k3mLab('atom');

// ---------- Teil 3: Die Atomuhr ----------
WORLD.p40Atom = function (sc, ev, t, lt) { const pt = ev.ptb, ca = ev.caesium, mi = ev.million; let s = nye40(t); const k = pt === undefined ? 0 : ease(cl(pt / .5));
  let c = '<rect x="300" y="700" width="200" height="300" rx="20" fill="#C9CFDB" stroke="' + ST40p + '" stroke-width="6"/><rect x="330" y="740" width="140" height="70" rx="10" fill="#1A2440"/><circle cx="360" cy="900" r="18" fill="#5CE1FF"/><circle cx="440" cy="900" r="18" fill="#FFD24A"/><rect x="330" y="950" width="140" height="18" rx="9" fill="#8A93A8"/>' + svgT(400, 788, 'Cs', 44, '#5CE1FF') + svgT(400, 1040, 'Braunschweig', 26, '#BFE2FF');
  if (ca !== undefined) for (let i = 0; i < 5; i++) c += '<circle cx="' + (360 + i * 20) + '" cy="' + (780 + 30 * Math.sin(t * 6 + i)).toFixed(0) + '" r="10" fill="#FFD24A"/>';
  if (mi !== undefined) c += svgT(680, 820, '1 Sekunde', 40, '#FFE68A') + svgT(680, 880, 'in 130 Mio. Jahren', 30, '#F4F6FB');
  s += k3card(k, '#FFD24A', c); return W(s + shade3(), slot(ev, [['ptb', 'Offizielle Zeit aus Braunschweig'], ['caesium', 'Strahlung, auf die Cäsium reagiert'], ['million', 'Rund 1 Sekunde in 130 Mio. Jahren', 'hot']])); };
WMASC.p40Atom = k3mRe('ptb');

WORLD.p40Out = k3out(nye40, 'p40'); WMASC.p40Out = k3mOut(K3.XC - 300, K3.GC + 60);
k3wrap(['p40Hook', 'p40Quarz', 'p40Netz', 'p40Atom', 'p40Out'], AC40p, '#FFE68A');
