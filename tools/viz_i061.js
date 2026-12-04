// I061 "Warum ruckelt Online-Spielen nicht bei jedem Lag?" (Informatik, Skript 4, Kostuem Gamer, Spiele-Platz ohne Spielbilder), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Zocker-Zimmer bei Nacht, Monitor mit eigener schlichter Arena (zwei Figuren als Kreise), Ping-Anzeige. Teil 1: Weg zum Server und zurueck. Teil 2 (Lupe): eigene Figur sofort, Gegner leicht verzoegert, Korrektur.
// Teil 3: Server schaut zurueck, Treffer hinter der Wand. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/I061.
var AC61i = '#7C5CFF', ST61i = '#0B1020', BG61i = null;
function den61(t) { if (!BG61i) { let b = '<rect width="1080" height="1920" fill="#14102A"/><rect x="0" y="1100" width="1080" height="820" fill="#1E1838"/><rect x="120" y="1060" width="840" height="40" rx="8" fill="#2A2040"/>'; BG61i = b; }
  return BG61i + '<rect x="0" y="1096" width="1080" height="8" fill="#FF6BD6" opacity="' + (.5 + .3 * Math.sin(t * 2)).toFixed(2) + '"/>'; }
// Arena-Bildschirm bei (x,y) Breite w: Spieler (blau) bei px, Gegner (rot) bei ex, Wand bei wx (alle 0..1)
function arena61(x, y, w, o) { const h = w * .56; let s = '<g transform="translate(' + (x - w / 2) + ' ' + (y - h / 2) + ')"><rect x="-14" y="-14" width="' + (w + 28) + '" height="' + (h + 28) + '" rx="16" fill="#0E0E16" stroke="' + ST61i + '" stroke-width="6"/><rect width="' + w + '" height="' + h + '" fill="#2A3A5A"/>';
  if (o.wall !== undefined) s += '<rect x="' + (o.wall * w - 12) + '" y="' + (h * .2) + '" width="24" height="' + (h * .6) + '" fill="#C9A070"/>';
  if (o.ghost !== undefined) s += '<circle cx="' + (o.ghost * w) + '" cy="' + (h * .5) + '" r="' + (w * .04) + '" fill="#FF6B6B" opacity=".35"/>';
  if (o.e !== undefined) s += '<circle cx="' + (o.e * w) + '" cy="' + (h * .5) + '" r="' + (w * .04) + '" fill="#FF6B6B"/>';
  if (o.p !== undefined) s += '<circle cx="' + (o.p * w) + '" cy="' + (h * .5) + '" r="' + (w * .04) + '" fill="#5CE1FF"/>';
  if (o.ping) s += svgT(w - 10, 34, o.ping, w * .05, '#FFD24A', 'end'); return s + '</g>'; }

WORLD.i61Hook = function (sc, ev, t, lt) { const q = (t * .3) % 1; let s = den61(t) + arena61(540, 820, 760, { p: .2 + .5 * q, e: .8 - .3 * q, ping: 'Ping 180 ms' }); s += k3loop(ev, 760, 1010, 340, 'Hinter der Wand?', AC61i); return W(s + shade3()); };
WMASC.i61Hook = k3mHook(K3.XC - 340, K3.GC + 90);

WORLD.i61Server = function (sc, ev, t, lt) { const se = ev.server, pi = ev.ping, wa = ev.warten; let s = den61(t); const k = se === undefined ? 0 : ease(cl(se / .5));
  let c = '<rect x="220" y="760" width="180" height="140" rx="16" fill="#5CE1FF"/>' + svgT(310, 840, 'Du', 36, ST61i) + '<rect x="680" y="740" width="180" height="180" rx="16" fill="#7C5CFF"/>' + svgT(770, 840, 'Server', 32, '#F4F6FB');
  if (pi !== undefined) { const q = (t * .6) % 1; c += '<path d="M400 800 H680 M680 860 H400" stroke="#9FB0D0" stroke-width="5" stroke-dasharray="14 10"/><circle cx="' + (q < .5 ? 400 + 560 * q : 680 - 560 * (q - .5)).toFixed(0) + '" cy="' + (q < .5 ? 800 : 860) + '" r="12" fill="#FFD24A"/>' + svgT(540, 760, 'hin und zurück = Ping', 26, '#FFE68A'); }
  if (wa !== undefined) c += k3tag(540, 1030, 340, 'Warten = Stocken', '#FF6B6B', 26);
  s += k3card(k, AC61i, c); return W(s + shade3(), slot(ev, [['server', 'Der Server entscheidet'], ['ping', 'Ping: hin und zurück'], ['warten', 'Warten würde ruckeln', 'hot']])); };
WMASC.i61Server = (ev, t, lt) => BIG3();

WORLD.i61Voraus = k3lab(den61, 'sofort', (t, ev) => { const q = (t * .25) % 1; let s = arena61(0, -40, 560, { p: .2 + .5 * q, e: ev.weiter !== undefined ? .75 - .3 * q : undefined, ghost: ev.weiter !== undefined ? .72 - .3 * q : undefined });
  s += svgT(-130, -250, 'du: sofort', 38, '#5CE1FF'); if (ev.weiter !== undefined) s += svgT(130, 180, 'Gegner: leicht verzögert', 32, '#FF9F9F');
  if (ev.korrektur !== undefined) s += k3tag(0, 260, 360, 'leise korrigiert', '#7C5CFF', 34);
  return s; }, [['sofort', 'Eigene Bewegung sofort'], ['weiter', 'Andere leicht verzögert, Lücken gefüllt'], ['korrektur', 'Server-Antwort korrigiert', 'hot']]);
WMASC.i61Voraus = k3mLab('korrektur');

WORLD.i61Wand = function (sc, ev, t, lt) { const zu = ev.zurueck, bi = ev.bild, tr = ev.treffer; let s = den61(t); const k = zu === undefined ? 0 : ease(cl(zu / .5));
  let c = arena61(380, 840, 320, { p: .15, e: .7, wall: .6 }) + svgT(380, 700, 'Schütze sah', 26, '#F4F6FB');
  if (bi !== undefined) c += arena61(720, 840, 320, { p: .15, e: .9, wall: .6, ghost: .7 }) + svgT(720, 700, 'Server jetzt', 26, '#F4F6FB');
  if (tr !== undefined) c += k3tag(540, 1050, 380, 'Treffer zählt trotzdem', '#FF6B6B', 26);
  s += k3card(k, AC61i, c); return W(s + shade3(), slot(ev, [['zurueck', 'Server schaut beim Schuss zurück'], ['bild', 'Beim Schützen noch keine Deckung'], ['treffer', 'Treffer hinter der Wand', 'hot']])); };
WMASC.i61Wand = k3mRe('zurueck', 'shock');

WORLD.i61Out = k3out(den61, 'i61'); WMASC.i61Out = k3mOut(K3.XC - 340, K3.GC + 90);
k3wrap(['i61Hook', 'i61Server', 'i61Voraus', 'i61Wand', 'i61Out'], AC61i, '#C8B8FF');
