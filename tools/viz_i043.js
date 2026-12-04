// I043 "Wie erkennt Face ID dich im Dunkeln?" (Informatik, Skript 4, Kostuem Roboter), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: dunkles Schlafzimmer, Bett, Handy leuchtet. Eigenes schematisches Gesicht (keine echte Person). Teil 1: unsichtbares Infrarotlicht (als Rot-Schleier gezeigt), Kamera.
// Teil 2 (Lupe): Punktmuster auf dem Gesicht, Tiefenkarte. Teil 3: flaches Foto faellt durch, Augen offen, Schloss auf dem Geraet. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/I043.
var AC43i = '#2EE6A0', ST43i = '#0B1020', BG43i = null;
function dark43(t) { if (!BG43i) { let b = '<rect width="1080" height="1920" fill="#080A18"/><rect x="0" y="1080" width="1080" height="840" fill="#121428"/><rect x="560" y="960" width="480" height="140" rx="30" fill="#1E2240" stroke="#2A2E50" stroke-width="6"/>'; BG43i = b; }
  return BG43i; }
const face43 = (x, y, s, o) => { o = o || {}; const K = 'stroke="#F4F6FB" stroke-width="5" fill="none"'; let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="120" ry="150" fill="' + (o.fill || '#1A2040') + '" stroke="#5A6A9A" stroke-width="5"/>';
  g += o.closed ? '<path d="M-60 -30 h40 M20 -30 h40" ' + K + '/>' : '<circle cx="-40" cy="-30" r="12" fill="#F4F6FB"/><circle cx="40" cy="-30" r="12" fill="#F4F6FB"/>'; g += '<path d="M0 -10 L-12 40 H12" ' + K + '/><path d="M-40 80 Q0 100 40 80" ' + K + '/>';
  if (o.dots) for (let i = 0; i < 90; i++) { const a = rnd(i + 3800) * 6.28, r = Math.sqrt(rnd(i + 3900)), xx = 110 * r * Math.cos(a), yy = 140 * r * Math.sin(a); g += '<circle cx="' + xx.toFixed(0) + '" cy="' + yy.toFixed(0) + '" r="4" fill="#FF5A7A" opacity="' + (.6 + .4 * Math.sin(o.t * 4 + i)).toFixed(2) + '"/>'; }
  return g + '</g>'; };

WORLD.i43Hook = function (sc, ev, t, lt) { let s = dark43(t) + face43(760, 760, 1, {}) + '<rect x="700" y="940" width="120" height="200" rx="20" fill="#1C2030" stroke="#5A6A9A" stroke-width="5"/>';
  if (lt > 1.3) s += '<rect x="712" y="952" width="96" height="176" rx="14" fill="#2EE6A0" opacity=".85"/>' + svgT(760, 1050, 'offen', 26, ST43i);
  s += k3loop(ev, 300, 760, 300, 'Mit Foto?', AC43i); return W(s + shade3()); };
WMASC.i43Hook = k3mHook(K3.XC - 320, K3.GC + 80);

WORLD.i43Infrarot = function (sc, ev, t, lt) { const ir = ev.ir, ka = ev.kamera, du = ev.dunkel; let s = dark43(t); const k = ir === undefined ? 0 : ease(cl(ir / .5));
  let c = face43(700, 860, 1, {}) + '<rect x="230" y="760" width="140" height="220" rx="24" fill="#1C2030" stroke="#5A6A9A" stroke-width="5"/>' + '<path d="M370 800 L580 720 L580 1000 L370 940 Z" fill="#FF3A5A" opacity="' + (.18 + .08 * Math.sin(t * 3)).toFixed(2) + '"/>' + svgT(300, 720, 'Infrarot', 30, '#FF9FB0');
  if (ka !== undefined) c += '<circle cx="300" cy="800" r="18" fill="#2EE6A0"/>' + svgT(300, 1030, 'Infrarot-Kamera', 24, '#C8FFE8');
  if (du !== undefined) c += k3tag(700, 1050, 300, 'kein Licht nötig', '#2EE6A0', 26);
  s += k3card(k, AC43i, c); return W(s + shade3(), slot(ev, [['ir', 'Infrarotlicht, für Augen unsichtbar'], ['kamera', 'Infrarot-Kamera nimmt auf'], ['dunkel', 'Kein Licht im Raum nötig', 'hot']])); };
WMASC.i43Infrarot = (ev, t, lt) => BIG3();

WORLD.i43Punkte = k3lab(dark43, 'punkte', (t, ev) => { let s = face43(-60, -20, 1.7, { dots: 1, t: t }) + svgT(-60, -250, 'Tausende Punkte', 38, '#FF9FB0');
  if (ev.tiefe !== undefined) { for (let i = 0; i < 6; i++) s += '<ellipse cx="200" cy="' + (-120 + i * 45) + '" rx="' + (70 - 8 * Math.abs(i - 2.5)) + '" ry="14" fill="none" stroke="#5CE1FF" stroke-width="4"/>'; s += svgT(200, 180, '3D-Bild', 36, '#5CE1FF'); }
  if (ev.vergleich !== undefined) s += k3tag(0, 260, 380, 'Vergleich: passt', '#2EE6A0', 34);
  return s; }, [['punkte', 'Tausende unsichtbare Punkte'], ['tiefe', 'Tiefenkarte, also 3D', 'hot'], ['vergleich', 'Vergleich mit deinem Gesicht']]);
WMASC.i43Punkte = k3mLab('tiefe', 'vergleich');

WORLD.i43Foto = function (sc, ev, t, lt) { const fl = ev.flach, au = ev.augen, lo = ev.lokal; let s = dark43(t); const k = fl === undefined ? 0 : ease(cl(fl / .5));
  let c = '<rect x="240" y="700" width="260" height="320" rx="12" fill="#F4F6FB"/>' + face43(370, 850, .8, { fill: '#C9CFDB' }) + '<path d="M300 760 L440 960 M440 760 L300 960" stroke="#FF5A5A" stroke-width="12" stroke-linecap="round"/>' + svgT(370, 1050, 'Foto: flach', 26, '#FF9F9F');
  if (au !== undefined) c += face43(720, 830, .7, {}) + svgT(720, 970, 'Augen offen', 26, '#C8FFE8');
  if (lo !== undefined) c += '<g transform="translate(720 1030)"><rect x="-30" y="-10" width="60" height="44" rx="8" fill="#2EE6A0"/><path d="M-18 -10 V-26 Q0 -48 18 -26 V-10" stroke="#2EE6A0" stroke-width="7" fill="none"/></g>';
  s += k3card(k, AC43i, c); return W(s + shade3(), slot(ev, [['flach', 'Foto ist flach, keine Tiefe', 'hot'], ['augen', 'Prüft offene Augen und Blick'], ['lokal', 'Daten bleiben auf dem iPhone']])); };
WMASC.i43Foto = k3mRe('flach');

WORLD.i43Out = k3out(dark43, 'i43'); WMASC.i43Out = k3mOut(K3.XC - 320, K3.GC + 80);
k3wrap(['i43Hook', 'i43Infrarot', 'i43Punkte', 'i43Foto', 'i43Out'], AC43i, '#C8FFE8');
