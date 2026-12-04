// B060 "Hatte der T. rex Lippen?" (Bio, Dino-Skript mit Skript 4, Kostuem Dino-Forscher), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Flussufer der Kreidezeit am Abend, T. rex (rexd) am Wasser. Teil 1: Krokodil mit offenen Zaehnen im Wasser. Teil 2 (Lupe): Zahnquerschnitt aussen abgenutzt (Alligator) gegen gleichmaessig (Tyrannosaurier-Verwandter).
// Teil 3: Waran mit Lippen, Groessenvergleich. Kennzeichnung "nach heutigem Stand". Nutzt viz_k3.js, rexd. Zum Loeschen: diese Datei und videos/B060.
var AC60b = '#A8E63C', ST60b = '#0B1020', BG60b = null;
function river60(t) { if (!BG60b) { let b = '<defs><linearGradient id="sk60" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A5A"/><stop offset="1" stop-color="#C86A5A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk60)"/>';
    b += '<path d="M0 1000 Q540 960 1080 1000 V1120 H0 Z" fill="#2E5A7A"/>' + k3floor(1110, '#4A6A3A', '#3E5A30'); BG60b = b; }
  return BG60b + ferntD(80, 1140, 220, t, 0); }
const croc60 = (x, y, s) => { const K = 'stroke="' + ST60b + '" stroke-width="6" stroke-linejoin="round"'; let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-160 0 Q-60 -40 80 -20 L200 -10 L200 10 L80 20 Q-60 40 -160 0 Z" fill="#5A7A3A" ' + K + '/>';
  for (let i = 0; i < 7; i++) g += '<path d="M' + (90 + i * 15) + ' -10 l6 14 l6 -14 Z" fill="#FFF6DF" stroke="' + ST60b + '" stroke-width="2"/>'; return g + '<circle cx="60" cy="-24" r="6" fill="#FFD24A"/></g>'; };
const lizard60 = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-180 10 Q-60 -40 60 -30 Q140 -24 190 0 Q140 24 60 20 Q-60 40 -180 10 Z" fill="#7A6A4A" stroke="' + ST60b + '" stroke-width="6"/><path d="M90 2 Q140 6 186 2" stroke="#C99A6A" stroke-width="8"/><circle cx="110" cy="-14" r="6" fill="' + ST60b + '"/></g>';
const tooth60 = (x, y, s, worn) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-50 120 Q-60 -40 0 -140 Q60 -40 50 120 Z" fill="#FFF6DF" stroke="' + ST60b + '" stroke-width="6"/><path d="M' + (worn ? '-46 100 Q-56 -30 -6 -120' : '-36 100 Q-44 -30 0 -120') + '" stroke="#D8B860" stroke-width="' + (worn ? 4 : 10) + '" fill="none"/><path d="M36 100 Q44 -30 0 -120" stroke="#D8B860" stroke-width="10" fill="none"/></g>';

WORLD.b60Hook = function (sc, ev, t, lt) { let s = river60(t) + rexd(720, 1100, .72, t, { id: 'h60', jaw: .3 + .3 * Math.sin(t * 2) }); s += k3loop(ev, 300, 760, 320, 'Welches Tier?', AC60b); return W(s + shade3()); };
WMASC.b60Hook = k3mHook(K3.XC - 340, K3.GC + 80);

WORLD.b60Film = function (sc, ev, t, lt) { const fi = ev.film, kr = ev.kroko, wa = ev.wasser; let s = river60(t); const k = fi === undefined ? 0 : ease(cl(fi / .5));
  let c = svgT(540, 720, 'altes Filmbild: Zähne frei', 30, '#FFE68A'); if (kr !== undefined) c += croc60(500, 880, 1.6) + svgT(500, 990, 'Krokodil: keine Lippen', 26, '#C8F07A');
  if (wa !== undefined) c += '<path d="M180 940 Q540 900 900 940 V1080 H180 Z" fill="#2E7ABA" opacity=".7"/>' + k3tag(540, 1050, 300, 'Wasser hält feucht', '#5CE1FF', 24);
  s += k3card(k, AC60b, c); return W(s + shade3(), slot(ev, [['film', 'Lange: Zähne wie beim Krokodil'], ['kroko', 'Krokodile haben keine Lippen'], ['wasser', 'Im Wasser bleiben Zähne feucht', 'hot']])); };
WMASC.b60Film = (ev, t, lt) => BIG3();

WORLD.b60Schmelz = k3lab(river60, 'studie', (t, ev) => { let s = svgT(0, -270, 'Studie 2023', 38, '#C8F07A');
  if (ev.luft !== undefined) s += tooth60(-150, 0, 1.1, 1) + svgT(-150, 230, 'Alligator', 32, '#F4F6FB') + svgT(-150, 190, 'außen abgenutzt', 26, '#FF9F9F');
  if (ev.heil !== undefined) s += tooth60(150, 0, 1.1, 0) + svgT(150, 230, 'T. rex-Verwandter', 30, '#F4F6FB') + svgT(150, 190, 'gleichmäßig', 26, '#C8F07A');
  return s; }, [['studie', 'Studie von 2023: Zahnschmelz'], ['luft', 'Luft lässt Schmelz außen abnutzen'], ['heil', 'Beim T. rex-Verwandten nicht', 'hot']]);
WMASC.b60Schmelz = k3mLab('heil');

WORLD.b60Waran = function (sc, ev, t, lt) { const wa = ev.waran, ve = ev.verh, li = ev.lippen; let s = river60(t); const k = wa === undefined ? 0 : ease(cl(wa / .5));
  let c = lizard60(500, 840, 1.6) + svgT(500, 740, 'Waran: Zähne unter Lippen', 30, '#C8F07A');
  if (ve !== undefined) c += svgT(540, 980, 'Zähne relativ nicht größer', 26, '#F4F6FB');
  if (li !== undefined) c += k3tag(540, 1060, 440, 'nach heutigem Stand: Lippen', '#A8E63C', 24);
  s += k3card(k, AC60b, c); return W(s + shade3(), slot(ev, [['waran', 'Warane: große Zähne, Lippen'], ['verh', 'T. rex-Zähne nicht größer'], ['lippen', 'Wohl Lippen (Stand heute)', 'hot']])); };
WMASC.b60Waran = k3mRe('waran');

WORLD.b60Out = k3out(river60, 'b60'); WMASC.b60Out = k3mOut(K3.XC - 340, K3.GC + 80);
k3wrap(['b60Hook', 'b60Film', 'b60Schmelz', 'b60Waran', 'b60Out'], AC60b, '#C8F07A');
