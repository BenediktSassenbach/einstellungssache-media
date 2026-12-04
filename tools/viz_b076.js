// B076 "Kommt Muskelkater von Milchsaeure?" (Bio, Skript Anatomie mit Skript 4, Kostuem Forscher), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Fitnessstudio am Abend, Hantelbank, Kurzhanteln, Spiegel. Teil 1: Laktat-Kurve faellt in etwa einer Stunde, Schmerz-Kurve steigt nach 1 bis 3 Tagen.
// Teil 2 (Lupe): Muskelfasern mit winzigen Schaeden beim Abbremsen. Teil 3: zweites Training, kleinerer Balken. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/B076.
var AC76b = '#A8E63C', ST76b = '#0B1020', BG76b = null;
function gym76(t) { if (!BG76b) { let b = '<rect width="1080" height="1920" fill="#22263A"/><rect x="600" y="580" width="400" height="460" rx="10" fill="#3A4A6A" stroke="#5A6A8A" stroke-width="8"/>' + k3floor(1100, '#2E2E3E', '#3A3A4E');
    b += '<rect x="140" y="980" width="380" height="40" rx="14" fill="#C0453A" stroke="' + ST76b + '" stroke-width="6"/><path d="M200 1020 V1100 M460 1020 V1100" stroke="#5A6080" stroke-width="14"/>';
    b += '<path d="M640 1080 H760 M820 1080 H940" stroke="#9FB0D0" stroke-width="10"/><rect x="620" y="1060" width="20" height="40" fill="#1C2030"/><rect x="760" y="1060" width="20" height="40" fill="#1C2030"/><rect x="800" y="1060" width="20" height="40" fill="#1C2030"/><rect x="940" y="1060" width="20" height="40" fill="#1C2030"/>'; BG76b = b; }
  return BG76b; }
const fiber76 = (y, dmg, t) => { let s = '<rect x="-260" y="' + (y - 22) + '" width="520" height="44" rx="22" fill="#E0605A" stroke="#7A1A2A" stroke-width="4"/>'; for (let i = -240; i < 260; i += 40) s += '<path d="M' + i + ' ' + (y - 20) + ' V' + (y + 20) + '" stroke="#A8303A" stroke-width="3"/>';
  if (dmg) [-120, 60, 180].forEach((x, i) => s += '<path d="M' + x + ' ' + (y - 22) + ' l8 18 l-10 10 l8 16" stroke="#FFF4C8" stroke-width="5" fill="none" opacity="' + (.6 + .4 * Math.sin(t * 5 + i)).toFixed(2) + '"/>'); return s; };

WORLD.b76Hook = function (sc, ev, t, lt) { let s = gym76(t) + '<g transform="translate(330 900)"><circle cx="0" cy="-90" r="40" fill="#FFD8B8" stroke="' + ST76b + '" stroke-width="5"/><rect x="-50" y="-50" width="100" height="140" rx="30" fill="#A8E63C" stroke="' + ST76b + '" stroke-width="5"/></g>';
  if (lt > 1.3) s += svgT(400, 760, 'Au!', 56, '#FF6B6B'); s += k3loop(ev, 780, 680, 320, 'Zweites Mal?', AC76b); return W(s + shade3()); };
WMASC.b76Hook = k3mHook(K3.XC + 60, K3.GC + 80);

WORLD.b76Laktat = function (sc, ev, t, lt) { const la = ev.laktat, ab = ev.abbau, sp = ev.spaeter; let s = gym76(t); const k = la === undefined ? 0 : ease(cl(la / .5));
  let c = '<path d="M220 1000 H880 M220 1000 V700" stroke="#9FB0D0" stroke-width="5"/>'; [[220, 'Training'], [380, '1 h'], [640, '1 bis 3 Tage']].forEach(([x, l]) => c += svgT(x, 1040, l, 22, '#9FB0D0'));
  c += '<path d="M230 720 Q300 730 380 980" stroke="#FFD24A" stroke-width="7" fill="none"/>' + svgT(300, 700, 'Laktat', 26, '#FFE68A');
  if (sp !== undefined) c += '<path d="M230 990 Q460 980 640 740 Q760 720 860 960" stroke="#FF6B6B" stroke-width="7" fill="none"/>' + svgT(700, 700, 'Muskelkater', 26, '#FF9F9F');
  if (ab !== undefined && sp === undefined) c += k3tag(560, 860, 340, 'nach ~1 Stunde weg', '#FFD24A', 24);
  s += k3card(k, AC76b, c); return W(s + shade3(), slot(ev, [['laktat', 'Laktat entsteht im Muskel'], ['abbau', 'In etwa einer Stunde abgebaut'], ['spaeter', 'Kater erst nach 1 bis 3 Tagen', 'hot']])); };
WMASC.b76Laktat = (ev, t, lt) => BIG3();

WORLD.b76Faser = k3lab(gym76, 'riss', (t, ev) => { let s = svgT(0, -250, 'Muskelfasern', 36, '#FF9F9F'); [-140, -40, 60, 160].forEach((y, i) => s += fiber76(y, i % 2 === 0, t));
  s += svgT(0, 230, 'winzige Schäden beim Abbremsen', 30, '#FFF4C8');
  if (ev.nerv !== undefined) for (let i = 0; i < 4; i++) s += '<circle cx="' + (-200 + i * 130) + '" cy="-40" r="' + (16 + 6 * Math.sin(t * 6 + i)).toFixed(0) + '" fill="#FFE14D" opacity=".7"/>';
  if (ev.weh !== undefined) s += k3tag(0, 290, 360, 'tut später weh', '#FF6B6B', 32);
  return s; }, [['riss', 'Winzige Schäden in den Fasern', 'hot'], ['nerv', 'Nerven werden empfindlich'], ['weh', 'Darum Schmerz erst später']]);
WMASC.b76Faser = k3mLab('riss', 'nerv');

WORLD.b76Schutz = function (sc, ev, t, lt) { const an = ev.anpass, we = ev.weniger, la = ev.langsam; let s = gym76(t); const k = an === undefined ? 0 : ease(cl(an / .5));
  let c = '<path d="M240 1000 H840" stroke="#9FB0D0" stroke-width="5"/><rect x="300" y="720" width="140" height="280" rx="14" fill="#FF6B6B"/>' + svgT(370, 1040, '1. Training', 24, '#F4F6FB');
  if (we !== undefined) c += '<rect x="620" y="900" width="140" height="100" rx="14" fill="#A8E63C"/>' + svgT(690, 1040, '2. Training', 24, '#F4F6FB');
  c += svgT(540, 700, 'Muskel passt sich an', 30, '#C8F07A'); if (la !== undefined) c += k3tag(690, 820, 280, 'langsam einsteigen', '#A8E63C', 24);
  s += k3card(k, AC76b, c); return W(s + shade3(), slot(ev, [['anpass', 'Muskel passt sich an'], ['weniger', 'Beim zweiten Mal schwächer', 'hot'], ['langsam', 'Langsam einsteigen']])); };
WMASC.b76Schutz = k3mRe('anpass');

WORLD.b76Out = k3out(gym76, 'b76'); WMASC.b76Out = k3mOut(K3.XC + 60, K3.GC + 80);
k3wrap(['b76Hook', 'b76Laktat', 'b76Faser', 'b76Schutz', 'b76Out'], AC76b, '#C8F07A');
