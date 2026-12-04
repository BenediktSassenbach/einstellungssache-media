// I044 "Enkeltrick mit KI-Stimme: So erkennst du den Fake-Anruf" (Informatik, Skript 4, Kostuem Hacker), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Wohnzimmer am Abend, Sofa, Handy klingelt mit "Unbekannt". Teil 1: Sprachwelle wird kopiert. Teil 2 (Lupe): Warnzeichen Druck, Notlage, Geld. Teil 3: Codewort-Karte, Familie.
// Keine echten Personen, keine echten Nummern. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/I044.
var AC44i = '#2EE6A0', ST44i = '#0B1020', BG44i = null;
function room44(t) { if (!BG44i) { let b = '<rect width="1080" height="1920" fill="#1E2240"/><rect x="0" y="1100" width="1080" height="820" fill="#2E2A44"/>';
    b += '<rect x="560" y="900" width="460" height="160" rx="40" fill="#6A4A8A" stroke="' + ST44i + '" stroke-width="7"/><rect x="580" y="840" width="420" height="100" rx="34" fill="#7A5A9A" stroke="' + ST44i + '" stroke-width="7"/>';
    b += '<rect x="120" y="620" width="240" height="180" rx="12" fill="#2A3A6A" stroke="' + ST44i + '" stroke-width="6"/><circle cx="240" cy="690" r="34" fill="#FFD27A" opacity=".6"/>'; BG44i = b; }
  return BG44i; }
const ring44 = (x, y, s, t, txt) => { const sh = 6 * Math.sin(t * 40); return '<g transform="translate(' + (x + sh).toFixed(1) + ' ' + y + ') scale(' + s + ')"><rect x="-90" y="-170" width="180" height="340" rx="30" fill="#1C2030" stroke="' + ST44i + '" stroke-width="7"/><rect x="-78" y="-156" width="156" height="312" rx="20" fill="#2A3050"/>' + svgT(0, -60, txt, 26, '#F4F6FB') + '<circle cx="-40" cy="100" r="26" fill="#FF5A5A"/><circle cx="40" cy="100" r="26" fill="#2EE6A0"/></g>'; };

WORLD.i44Hook = function (sc, ev, t, lt) { let s = room44(t) + ring44(740, 760, 1, t, 'Unbekannt'); for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; s += '<circle cx="740" cy="760" r="' + (190 + 80 * q).toFixed(0) + '" fill="none" stroke="#2EE6A0" stroke-width="5" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  s += k3loop(ev, 300, 960, 300, 'Welches Wort?', AC44i); return W(s + shade3()); };
WMASC.i44Hook = k3mHook(K3.XC - 340, K3.GC + 70);

const wave44 = (x, y, w, t, col, ph) => { let d = ''; for (let i = 0; i <= 40; i++) { const xx = x + w * i / 40, a = Math.sin(i * .9 + ph) * Math.sin(i * .25) * 50; d += (i ? 'L' : 'M') + xx.toFixed(0) + ' ' + (y + a * Math.sin(t * 4 + i)).toFixed(0); } return '<path d="' + d + '" stroke="' + col + '" stroke-width="6" fill="none"/>'; };
WORLD.i44Stimme = function (sc, ev, t, lt) { const ki = ev.ki, vi = ev.video, tr = ev.trick; let s = room44(t); const k = ki === undefined ? 0 : ease(cl(ki / .5));
  let c = wave44(200, 790, 300, t, '#5CE1FF', 0) + svgT(350, 720, 'echte Stimme', 26, '#BFE2FF') + k3arrow(520, 800, 580, 800, '#F4F6FB') + wave44(600, 790, 300, t, '#FF6B6B', 0) + svgT(750, 720, 'KI-Kopie', 26, '#FF9F9F');
  if (vi !== undefined) c += '<rect x="250" y="880" width="200" height="120" rx="14" fill="#2A3050" stroke="#F4F6FB" stroke-width="4"/><path d="M330 910 l40 30 l-40 30 Z" fill="#F4F6FB"/>' + svgT(350, 1040, 'kurzes Video', 22, '#F4F6FB');
  if (tr !== undefined) c += k3tag(750, 960, 260, 'Enkeltrick', '#FF6B6B', 28);
  s += k3card(k, AC44i, c); return W(s + shade3(), slot(ev, [['ki', 'KI kopiert Stimmen aus Sekunden'], ['video', 'Kurzes Video kann reichen'], ['trick', 'Betrüger nutzen das', 'hot']])); };
WMASC.i44Stimme = (ev, t, lt) => BIG3();

WORLD.i44Druck = k3lab(room44, 'druck', (t, ev) => { const row = (y, ic, l, on) => '<g opacity="' + (on ? 1 : .2) + '"><circle cx="-200" cy="' + y + '" r="44" fill="#FF6B6B"/>' + svgT(-200, y + 14, ic, 38, '#0B1020') + svgT(-120, y + 14, l, 38, '#F4F6FB', 'start') + '</g>';
  let s = row(-200, '!', 'Zeitdruck', 1) + row(-90, '!', 'Notlage', 1) + row(20, '€', 'Geld', 1) + row(130, '?', 'Nummer kann falsch sein', ev.nummer !== undefined);
  if (ev.rueckruf !== undefined) s += k3tag(0, 250, 460, 'Auflegen, zurückrufen', '#2EE6A0', 34);
  return s; }, [['druck', 'Zeitdruck, Notlage, Geld'], ['nummer', 'Angezeigte Nummer kann gefälscht sein'], ['rueckruf', 'Auflegen und bekannte Nummer anrufen', 'hot']]);
WMASC.i44Druck = k3mLab('rueckruf');

WORLD.i44Code = function (sc, ev, t, lt) { const co = ev.code, fr = ev.frag, om = ev.oma; let s = room44(t); const k = co === undefined ? 0 : ease(cl(co / .5));
  let c = '<rect x="300" y="700" width="480" height="200" rx="24" fill="#FFF4C8" stroke="' + ST44i + '" stroke-width="6"/>' + svgT(540, 780, 'Unser Codewort:', 32, ST44i) + svgT(540, 850, '* * * * *', 44, '#C0453A');
  if (fr !== undefined) c += svgT(540, 960, 'Wie ist unser Codewort?', 30, '#BFE2FF');
  if (om !== undefined) { c += '<g transform="translate(860 980)"><circle cx="0" cy="-40" r="34" fill="#FFD8B8" stroke="' + ST44i + '" stroke-width="5"/><path d="M-30 -60 Q0 -90 30 -60" stroke="#E6E6EE" stroke-width="16" fill="none"/><rect x="-40" y="-6" width="80" height="70" rx="20" fill="#A85AC8" stroke="' + ST44i + '" stroke-width="5"/></g>' + k3tag(380, 1030, 300, 'Allen erzählen', '#2EE6A0', 26); }
  s += k3card(k, AC44i, c); return W(s + shade3(), slot(ev, [['code', 'Familien-Codewort vereinbaren'], ['frag', 'Bei komischem Anruf danach fragen'], ['oma', 'KI kennt es nicht, wenn es nicht online steht', 'hot']])); };
WMASC.i44Code = k3mRe('code');

WORLD.i44Out = k3out(room44, 'i44'); WMASC.i44Out = k3mOut(K3.XC - 340, K3.GC + 70);
k3wrap(['i44Hook', 'i44Stimme', 'i44Druck', 'i44Code', 'i44Out'], AC44i, '#C8FFE8');
