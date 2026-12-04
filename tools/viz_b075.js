// B075 "Was ist der Schlafsand in deinen Augen?" (Bio, Skript Anatomie mit Skript 4, Kostuem Skelett), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Badezimmer am Morgen, Spiegel, Waschbecken. Eigenes schematisches Auge (keine echte Person). Teil 1: Traenenfilm aus drei Schichten.
// Teil 2 (Lupe): Lidschlag schiebt Film zum inneren Augenwinkel, nachts sammelt es sich. Teil 3: Ampel normal / zum Arzt. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/B075.
var AC75b = '#A8E63C', ST75b = '#0B1020', BG75b = null;
function bath75(t) { if (!BG75b) { let b = '<rect width="1080" height="1920" fill="#2A3A4A"/>'; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) b += '<rect x="' + (i * 120) + '" y="' + (560 + j * 90) + '" width="116" height="86" fill="#34485A"/>';
    b += '<rect x="560" y="600" width="400" height="320" rx="20" fill="#9FC4E0" stroke="#F4F6FB" stroke-width="10"/><path d="M520 1000 H1000 Q980 1080 760 1080 Q540 1080 520 1000 Z" fill="#F4F6FB" stroke="' + ST75b + '" stroke-width="6"/>' + k3floor(1150, '#3A4A5A', '#46586A'); BG75b = b; }
  return BG75b; }
function eye75(x, y, s, o) { o = o || {}; const lid = o.lid || 0; let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-160 0 Q0 -110 160 0 Q0 110 -160 0 Z" fill="#F4F6FB" stroke="' + ST75b + '" stroke-width="7"/><circle cx="0" cy="0" r="56" fill="#5C8BFF"/><circle cx="0" cy="0" r="24" fill="' + ST75b + '"/>';
  if (lid > 0) g += '<path d="M-160 0 Q0 -110 160 0 L160 ' + (-110 + 220 * lid).toFixed(0) + ' L-160 ' + (-110 + 220 * lid).toFixed(0) + ' Z" fill="#FFD8B8" clip-path="url(#eye75c)"/>';
  if (o.crumb) g += '<circle cx="-150" cy="6" r="14" fill="#E8D08A"/><circle cx="-138" cy="16" r="9" fill="#E8D08A"/>'; return '<defs><clipPath id="eye75c"><path d="M-160 0 Q0 -110 160 0 Q0 110 -160 0 Z"/></clipPath></defs>' + g + '</g>'; }

WORLD.b75Hook = function (sc, ev, t, lt) { let s = bath75(t) + eye75(760, 760, .8, { crumb: 1 }); if (lt > 1) s += '<circle cx="640" cy="765" r="40" fill="none" stroke="#A8E63C" stroke-width="5"/>'; s += k3loop(ev, 300, 760, 320, 'Warum nachts?', AC75b); return W(s + shade3()); };
WMASC.b75Hook = k3mHook(K3.XC - 340, K3.GC + 80);

WORLD.b75Film = function (sc, ev, t, lt) { const fi = ev.film, te = ev.teile, st = ev.staub; let s = bath75(t); const k = fi === undefined ? 0 : ease(cl(fi / .5));
  let c = eye75(330, 860, .9, {}); if (te !== undefined) [['Fett', '#FFD24A'], ['Wasser', '#5CE1FF'], ['Schleim', '#C8B8FF']].forEach(([l, col], i) => c += '<rect x="580" y="' + (740 + i * 70) + '" width="300" height="56" rx="12" fill="' + col + '"/>' + svgT(730, 778 + i * 70, l, 28, ST75b));
  if (st !== undefined) for (let i = 0; i < 8; i++) c += '<circle cx="' + (260 + 140 * rnd(i + 7500)).toFixed(0) + '" cy="' + (840 + 40 * rnd(i + 7600)).toFixed(0) + '" r="5" fill="#8A7A5A"/>';
  c += svgT(540, 1040, st !== undefined ? 'Staub und alte Zellen' : 'Tränenfilm', 28, '#C8F07A');
  s += k3card(k, AC75b, c); return W(s + shade3(), slot(ev, [['film', 'Dünner Tränenfilm'], ['teile', 'Wasser, Schleim und Fett'], ['staub', 'Staub und alte Zellen', 'hot']])); };
WMASC.b75Film = (ev, t, lt) => BIG3();

WORLD.b75Lid = k3lab(bath75, 'lid', (t, ev) => { const night = ev.nacht !== undefined; const bl = night ? 1 : (Math.sin(t * 2.2) > .9 ? 1 : 0); let s = eye75(0, -20, 1.6, { lid: night ? 1 : bl * .9, crumb: ev.fest2 !== undefined });
  if (!night) s += k3arrow(120, 120, -150, 120, '#5CE1FF', 8) + svgT(-10, 190, 'zum inneren Augenwinkel', 32, '#5CE1FF');
  if (night) s += svgT(0, -230, 'nachts kein Lidschlag', 36, '#C8B8FF');
  if (ev.fest2 !== undefined) s += k3tag(0, 260, 380, 'trocknet zu Krümeln', '#E8D08A', 32);
  return s; }, [['lid', 'Lidschlag spült zum Augenwinkel'], ['nacht', 'Nachts kein Blinzeln', 'hot'], ['fest2', 'Wasser verdunstet, Rest wird fest']]);
WMASC.b75Lid = k3mLab('nacht', 'fest2');

WORLD.b75Arzt = function (sc, ev, t, lt) { const no = ev.normal, ar = ev.arzt, wi = ev.wisch; let s = bath75(t); const k = no === undefined ? 0 : ease(cl(no / .5));
  let c = '<circle cx="330" cy="820" r="70" fill="#A8E63C"/>' + svgT(330, 834, 'OK', 40, ST75b) + svgT(330, 940, 'ein paar Krümel', 26, '#F4F6FB');
  if (ar !== undefined) c += '<circle cx="740" cy="820" r="70" fill="#FF6B6B"/>' + svgT(740, 834, '!', 50, ST75b) + svgT(740, 930, 'viel, gelb, grün,', 24, '#FF9F9F') + svgT(740, 965, 'rot oder Schmerz', 24, '#FF9F9F');
  if (wi !== undefined) c += k3tag(330, 1050, 300, 'sauber wegwischen', '#A8E63C', 24);
  s += k3card(k, AC75b, c); return W(s + shade3(), slot(ev, [['normal', 'Ein paar Krümel sind normal'], ['arzt', 'Viel, gelb oder rot: ärztlich ansehen', 'hot'], ['wisch', 'Sauber wegwischen']])); };
WMASC.b75Arzt = k3mRe('normal');

WORLD.b75Out = k3out(bath75, 'b75'); WMASC.b75Out = k3mOut(K3.XC - 340, K3.GC + 80);
k3wrap(['b75Hook', 'b75Film', 'b75Lid', 'b75Arzt', 'b75Out'], AC75b, '#C8F07A');
