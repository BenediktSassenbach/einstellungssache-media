// B068 "Lebten Menschen und Dinosaurier zusammen?" (Bio, Dino-Skript mit Skript 4, Kostuem Dino-Kostuem), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Museumssaal mit T. rex (rexd) und Zeitstrahl an der Wand. Teil 1: Zeitstrahl 66 Mio. Jahre bis heute. Teil 2 (Lupe): 24-Stunden-Uhr, Mensch in den letzten 6,5 Minuten.
// Teil 3: Amsel und Huhn als Dinos. Nutzt viz_k3.js, rexd. Zum Loeschen: diese Datei und videos/B068.
var AC68b = '#A8E63C', ST68b = '#0B1020', BG68b = null;
function mus68(t) { if (!BG68b) { let b = '<rect width="1080" height="1920" fill="#26243A"/><rect x="0" y="1100" width="1080" height="820" fill="#3A3650"/>';
    for (let i = 0; i < 4; i++) b += '<rect x="' + (60 + i * 260) + '" y="560" width="200" height="40" rx="8" fill="#FFD27A" opacity=".25"/>'; BG68b = b; }
  return BG68b + rexd(760, 1090, .62, t, { id: 'm68', head: 3 * Math.sin(t) }); }
const bird68 = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="50" ry="36" fill="' + c + '" stroke="' + ST68b + '" stroke-width="5"/><circle cx="40" cy="-34" r="22" fill="' + c + '" stroke="' + ST68b + '" stroke-width="5"/><path d="M60 -34 l22 6 l-22 6" fill="#FFB020" stroke="' + ST68b + '" stroke-width="3"/><circle cx="46" cy="-38" r="4" fill="' + ST68b + '"/><path d="M-10 34 v20 M10 34 v20" stroke="#FFB020" stroke-width="5"/></g>';

WORLD.b68Hook = function (sc, ev, t, lt) { let s = mus68(t); const q = (t * .9) % 1; s += '<g transform="translate(' + lerp(420, 200, q).toFixed(0) + ' 1000)"><circle cx="0" cy="-80" r="24" fill="#FFD8B8" stroke="' + ST68b + '" stroke-width="5"/><path d="M0 -56 V0 M0 0 l-20 40 M0 0 l20 40 M-24 -36 H24" stroke="#F4F6FB" stroke-width="8"/></g>';
  if (lt > 1.5) s += k3tag(300, 760, 220, 'Film', '#FF6B6B', 30); s += k3loop(ev, 760, 640, 320, 'Dinos heute?', AC68b); return W(s + shade3()); };
WMASC.b68Hook = k3mHook(K3.XC - 340, K3.GC + 80);

WORLD.b68Zeit = function (sc, ev, t, lt) { const au = ev.aus, ho = ev.homo, sa = ev.sapiens; let s = mus68(t); const k = au === undefined ? 0 : ease(cl(au / .5));
  const X = m => 200 + 680 * (66 - m) / 66; let c = '<path d="M200 880 H880" stroke="#9FB0D0" stroke-width="8"/>' + '<path d="M200 860 v40" stroke="#A8E63C" stroke-width="8"/>' + svgT(220, 950, 'vor 66 Mio.', 26, '#C8F07A') + svgT(860, 950, 'heute', 26, '#F4F6FB');
  if (ho !== undefined) c += '<path d="M' + X(2.8).toFixed(0) + ' 850 v60" stroke="#FFD24A" stroke-width="6"/>' + svgT(780, 800, 'Homo: 2 bis 3 Mio.', 24, '#FFE68A');
  if (sa !== undefined) c += '<path d="M' + X(.3).toFixed(0) + ' 830 v90" stroke="#FF6B6B" stroke-width="6"/>' + k3tag(700, 1050, 340, 'wir: 300.000 Jahre', '#FF6B6B', 24);
  s += k3card(k, AC68b, c); return W(s + shade3(), slot(ev, [['aus', 'Dinos aus vor rund 66 Mio. Jahren'], ['homo', 'Menschen seit 2 bis 3 Mio. Jahren'], ['sapiens', 'Unsere Art: rund 300.000 Jahre', 'hot']])); };
WMASC.b68Zeit = (ev, t, lt) => BIG3();

WORLD.b68Tag = k3lab(mus68, 'tag', (t, ev) => { let s = '<circle cx="0" cy="-20" r="230" fill="#1A2040" stroke="#F4F6FB" stroke-width="8"/>'; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 - 1.571; s += '<path d="M' + (210 * Math.cos(a)).toFixed(0) + ' ' + (-20 + 210 * Math.sin(a)).toFixed(0) + ' L' + (190 * Math.cos(a)).toFixed(0) + ' ' + (-20 + 190 * Math.sin(a)).toFixed(0) + '" stroke="#9FB0D0" stroke-width="' + (i % 6 ? 3 : 7) + '"/>'; }
  const h = ev.minuten !== undefined ? 1 : ease(cl((ev.tag || 0) / 2.5)) * .97; const a = h * 6.283 - 1.571; s += '<path d="M0 -20 L' + (170 * Math.cos(a)).toFixed(0) + ' ' + (-20 + 170 * Math.sin(a)).toFixed(0) + '" stroke="#A8E63C" stroke-width="10" stroke-linecap="round"/>';
  s += svgT(0, -280, '1 Tag = 66 Mio. Jahre', 34, '#C8F07A');
  if (ev.minuten !== undefined) s += '<path d="M0 -20 L0 -250 A230 230 0 0 0 -6.3 -249.9 Z" fill="#FF6B6B"/>' + k3tag(0, 280, 420, 'letzte 6,5 Minuten', '#FF6B6B', 34);
  return s; }, [['tag', 'Zeit seit den Dinos als ein Tag'], ['minuten', 'Wir: letzte 6,5 Minuten', 'hot'], ['luecke', 'Dazwischen fast der ganze Tag']]);
WMASC.b68Tag = k3mLab('minuten', 'luecke');

WORLD.b68Heute = function (sc, ev, t, lt) { const vo = ev.voegel, ra = ev.raub, hu = ev.huhn; let s = mus68(t); const k = vo === undefined ? 0 : ease(cl(vo / .5));
  let c = bird68(330, 880, 1.4, '#2A2A30') + svgT(330, 1030, 'Amsel', 28, '#F4F6FB'); if (hu !== undefined) c += bird68(760, 880, 1.6, '#F4E6C8') + svgT(760, 1030, 'Huhn', 28, '#F4F6FB');
  if (ra !== undefined) c += svgT(540, 720, 'Nachfahren kleiner Raubdinos', 30, '#C8F07A');
  s += k3card(k, AC68b, c); return W(s + shade3(), slot(ev, [['voegel', 'Überlebt haben die Vögel'], ['raub', 'Von kleinen Raubdinos'], ['huhn', 'Jede Amsel ist ein Dino', 'hot']])); };
WMASC.b68Heute = k3mRe('voegel', 'shock');

WORLD.b68Out = k3out(mus68, 'b68'); WMASC.b68Out = k3mOut(K3.XC - 340, K3.GC + 80);
k3wrap(['b68Hook', 'b68Zeit', 'b68Tag', 'b68Heute', 'b68Out'], AC68b, '#C8F07A');
