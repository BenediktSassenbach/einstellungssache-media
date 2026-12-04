// C040 "Warum werden Plaetzchen weich oder hart?" (Chemie, Skript 4, Kostuem Labor), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Kuechenregal mit Keksdosen, Lichterkette, Fenster mit Schnee. Teil 1: Wassertropfen wandern von feucht nach trocken. Teil 2 (Lupe): Lebkuchen gibt Wasser ab, Spritzgebaeck nimmt es auf.
// Teil 3: Apfelstueck in der Lebkuchendose, getrennte Dosen. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/C040.
var AC40c = '#FF6BD6', ST40c = '#0B1020', BG40c = null;
function shelf40(t) { if (!BG40c) { let b = '<rect width="1080" height="1920" fill="#3A2A44"/><rect x="620" y="560" width="300" height="280" rx="12" fill="#5A7AB8" stroke="' + ST40c + '" stroke-width="8"/>';
    b += '<rect x="80" y="1040" width="920" height="26" fill="#C98A5A" stroke="' + ST40c + '" stroke-width="5"/><rect x="0" y="1150" width="1080" height="770" fill="#4A3A54"/>';
    [[200, '#C0453A'], [380, '#2E6A9A'], [560, '#E0A030']].forEach(([x, c]) => b += '<rect x="' + (x - 70) + '" y="900" width="140" height="140" rx="16" fill="' + c + '" stroke="' + ST40c + '" stroke-width="6"/><rect x="' + (x - 78) + '" y="886" width="156" height="24" rx="8" fill="#F4F6FB" stroke="' + ST40c + '" stroke-width="5"/>'); BG40c = b; }
  let s = BG40c; for (let i = 0; i < 10; i++) s += '<circle cx="' + (80 + i * 100) + '" cy="' + (600 + 20 * Math.sin(i)) + '" r="10" fill="' + ['#FFD24A', '#FF6B6B', '#5CE1FF'][i % 3] + '" opacity="' + (.6 + .4 * Math.sin(t * 3 + i)).toFixed(2) + '"/>'; return s; }
const leb40 = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="60" fill="#8A4A1E" stroke="' + ST40c + '" stroke-width="6"/><circle r="44" fill="none" stroke="#F4F6FB" stroke-width="5" stroke-dasharray="10 8"/></g>';
const spr40 = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-60 -20 Q0 -50 60 -20 Q70 20 0 30 Q-70 20 -60 -20 Z" fill="#F6D58A" stroke="' + ST40c + '" stroke-width="6"/><path d="M-40 -10 H40 M-40 8 H40" stroke="#C99A4A" stroke-width="5"/></g>';
const drop40 = (x, y, o) => '<path d="M' + x + ' ' + (y - 16) + ' Q' + (x + 12) + ' ' + y + ' ' + x + ' ' + (y + 10) + ' Q' + (x - 12) + ' ' + y + ' ' + x + ' ' + (y - 16) + ' Z" fill="#5CE1FF" opacity="' + o.toFixed(2) + '"/>';

WORLD.c40Hook = function (sc, ev, t, lt) { let s = shelf40(t) + leb40(780, 980, .9) + spr40(900, 990, .8) + k3loop(ev, 300, 760, 320, 'Der Apfel-Trick?', AC40c); return W(s + shade3()); };
WMASC.c40Hook = k3mHook(K3.XC + 140, K3.GC + 90);

WORLD.c40Wasser = function (sc, ev, t, lt) { const wa = ev.wandert, gl = ev.gleich, ae = ev.aendern; let s = shelf40(t); const k = wa === undefined ? 0 : ease(cl(wa / .5));
  let c = '<rect x="200" y="720" width="260" height="280" rx="20" fill="#2E6A9A"/>' + svgT(330, 1040, 'feucht', 28, '#BFE2FF') + '<rect x="620" y="720" width="260" height="280" rx="20" fill="#C99A4A"/>' + svgT(750, 1040, 'trocken', 28, '#FFE68A');
  const g = gl !== undefined ? ease(cl(gl / 2)) : 0; for (let i = 0; i < 8; i++) { const q = (t * .4 + i / 8) % 1, moved = i < 4 * g ? 1 : 0; c += drop40(moved ? 680 + (i % 4) * 40 : lerp(260 + (i % 4) * 40, 680 + (i % 4) * 40, wa !== undefined && !gl ? q : 0), 800 + Math.floor(i / 4) * 80, 1); }
  if (ae !== undefined) c += k3tag(540, 690, 420, 'Härte ändert sich', AC40c, 28);
  s += k3card(k, AC40c, c); return W(s + shade3(), slot(ev, [['wandert', 'Wasser wandert von feucht nach trocken'], ['gleich', 'Bis ein Gleichgewicht erreicht ist'], ['aendern', 'Plätzchen ändern ihre Härte', 'hot']])); };
WMASC.c40Wasser = (ev, t, lt) => BIG3();

WORLD.c40Tausch = k3lab(shelf40, 'leb', (t, ev) => { let s = leb40(-160, -40, 1.6) + svgT(-160, 120, 'Lebkuchen', 34, '#FFD27A') + svgT(-160, 170, 'wird hart', 30, '#FF9F9F');
  for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4) % 1; s += drop40(-160 + 40 * (i - 1.5), -130 - 100 * q, 1 - q); }
  if (ev.spritz !== undefined) { s += spr40(160, -40, 1.6) + svgT(160, 120, 'Spritzgebäck', 34, '#FFE68A') + svgT(160, 170, 'wird weich', 30, '#9FB8FF'); for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4) % 1; s += drop40(160 + 40 * (i - 1.5), -230 + 100 * q, q); } }
  if (ev.dose !== undefined) s += k3arrow(-60, -200, 60, -200, '#5CE1FF', 8) + k3tag(0, 260, 360, 'in einer Dose', '#5CE1FF', 34);
  return s; }, [['leb', 'Lebkuchen gibt Wasser ab'], ['spritz', 'Spritzgebäck zieht Wasser'], ['dose', 'Zusammen: Wasser wandert rüber', 'hot']]);
WMASC.c40Tausch = k3mLab('dose');

WORLD.c40Apfel = function (sc, ev, t, lt) { const ap = ev.apfel, we = ev.weich, ge = ev.getrennt; let s = shelf40(t); const k = ap === undefined ? 0 : ease(cl(ap / .5));
  let c = '<rect x="200" y="720" width="320" height="280" rx="24" fill="#C0453A" stroke="' + ST40c + '" stroke-width="6"/>' + leb40(300, 900, .8) + leb40(420, 900, .8) + '<path d="M330 800 Q360 760 400 790 Q380 830 330 800 Z" fill="#F4E07A" stroke="' + ST40c + '" stroke-width="5"/>' + svgT(360, 1040, 'Lebkuchen + Apfel', 26, '#FFD27A');
  if (we !== undefined) for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; c += drop40(360 + (i - 1) * 40, 820 + 60 * q, 1 - q); }
  if (ge !== undefined) c += '<rect x="600" y="760" width="260" height="240" rx="24" fill="#E0A030" stroke="' + ST40c + '" stroke-width="6"/>' + spr40(730, 880, .9) + svgT(730, 1040, 'getrennt, luftdicht', 26, '#FFE68A');
  s += k3card(k, AC40c, c); return W(s + shade3(), slot(ev, [['apfel', 'Apfelstück gibt Wasser ab'], ['weich', 'Weich bleiben, Apfel öfter tauschen', 'hot'], ['getrennt', 'Knuspriges getrennt lagern']])); };
WMASC.c40Apfel = k3mRe('apfel');

WORLD.c40Out = k3out(shelf40, 'c40'); WMASC.c40Out = k3mOut(K3.XC + 140, K3.GC + 90);
k3wrap(['c40Hook', 'c40Wasser', 'c40Tausch', 'c40Apfel', 'c40Out'], AC40c, '#FFD27A');
