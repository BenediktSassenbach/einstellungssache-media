// P033 "Warum bekommst du keinen Schlag, wenn du einen Stecker anfasst?" (Physik, Skript 4, Kostuem Unter Strom), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Flur mit Steckdose, Stehlampe am Kabel, Holzboden. Teil 1: Stromkreis hin und zurueck, offen ohne Geraet. Teil 2 (Lupe): Stecker mit Isolierhuelsen, blankes Metall nur in der Dose.
// Teil 3: kaputtes Kabel, Warnschild, Werkzeug-Symbol "austauschen". Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/P033.
var AC33p = '#5CE1FF', ST33p = '#0B1020', BG33p = null;
function hall33(t) { if (!BG33p) { let b = '<rect width="1080" height="1920" fill="#2E3A5A"/><rect x="0" y="560" width="1080" height="600" fill="#3A4870"/>' + k3floor(1150, '#6A4A34', '#5A3E2A');
    b += '<rect x="700" y="880" width="150" height="190" rx="22" fill="#F4F6FB" stroke="' + ST33p + '" stroke-width="7"/><circle cx="775" cy="975" r="54" fill="#DCE2EE" stroke="' + ST33p + '" stroke-width="5"/><circle cx="755" cy="975" r="9" fill="' + ST33p + '"/><circle cx="795" cy="975" r="9" fill="' + ST33p + '"/>';
    b += '<path d="M200 1150 V720" stroke="#C9CFDB" stroke-width="10"/><path d="M130 720 L270 720 L240 640 L160 640 Z" fill="#FFD27A" stroke="' + ST33p + '" stroke-width="6"/><ellipse cx="200" cy="1150" rx="60" ry="14" fill="#1C2030"/>'; BG33p = b; }
  return BG33p; }
const plug33 = (x, y, s, o) => { o = o || {}; const K = 'stroke="' + ST33p + '" stroke-width="6" stroke-linejoin="round"'; let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
  g += '<path d="M-60 -40 H60 Q70 -40 70 -30 V30 Q70 40 60 40 H-60 Z" fill="#F4F6FB" ' + K + '/><path d="M-60 0 H-200" stroke="#F4F6FB" stroke-width="18"/>';
  [-18, 18].forEach(py => { g += '<rect x="70" y="' + (py - 7) + '" width="90" height="14" rx="7" fill="#D8B860" ' + K + '/>'; if (o.sleeve) g += '<rect x="70" y="' + (py - 9) + '" width="46" height="18" rx="6" fill="#2A2E3A"/>'; });
  return g + '</g>'; };

// ---------- Einstieg ----------
WORLD.p33Hook = function (sc, ev, t, lt) { const q = ease(cl((lt - .5) / 1)); let s = hall33(t) + '<path d="M200 820 Q400 1120 ' + lerp(690, 560, q).toFixed(0) + ' 975" stroke="#F4F6FB" stroke-width="16" fill="none"/>' + plug33(lerp(690, 560, q) - 70, 975, .9, { sleeve: 1 });
  s += k3loop(ev, 300, 1030, 320, 'Wann gefährlich?', '#FF6B6B'); return W(s + shade3()); };
WMASC.p33Hook = k3mHook(K3.XC - 220, K3.GC + 80);

// ---------- Teil 1: Strom braucht einen Kreis ----------
WORLD.p33Kreis = function (sc, ev, t, lt) { const kr = ev.kreis, hi = ev.hin, of = ev.offen; let s = hall33(t); const k = kr === undefined ? 0 : ease(cl(kr / .5));
  let c = '<rect x="250" y="700" width="160" height="230" rx="20" fill="#F4F6FB" stroke="' + ST33p + '" stroke-width="6"/>' + svgT(330, 970, 'Steckdose', 24, '#BFE2FF');
  c += '<path d="M410 760 H700 V900 H410" stroke="#9FB0D0" stroke-width="8" fill="none"/><circle cx="700" cy="830" r="44" fill="' + (of !== undefined ? '#3A3E50' : '#FFD27A') + '" stroke="' + ST33p + '" stroke-width="6"/>' + svgT(700, 945, of !== undefined ? 'kein Gerät' : 'Lampe', 24, '#F4F6FB');
  if (hi !== undefined && of === undefined) for (let i = 0; i < 6; i++) { const q = (t * .5 + i / 6) % 1; const p = q < .5 ? [410 + 580 * q, 760] : [700 - 580 * (q - .5), 900]; s += ''; c += '<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1] + '" r="9" fill="#5CE1FF"/>'; }
  if (of !== undefined) c += '<path d="M640 760 H700 M640 900 H700" stroke="#0B1230" stroke-width="12"/>' + k3tag(540, 1060, 300, 'Kreis offen', '#FFD24A');
  s += k3card(k, AC33p, c); return W(s + shade3(), slot(ev, [['kreis', 'Strom braucht einen Kreis'], ['hin', 'Hin über den einen, zurück über den anderen'], ['offen', 'Ohne Gerät: kein Strom', 'hot']])); };
WMASC.p33Kreis = (ev, t, lt) => BIG3();

// ---------- Teil 2: Die Huelsen (Lupe) ----------
WORLD.p33Huelse = k3lab(hall33, 'huelse', (t, ev) => { let s = plug33(-250, -20, 2.1, { sleeve: 1 }) + svgT(-60, -190, 'Isolierhülse', 40, '#BFE2FF');
  if (ev.blank !== undefined) { s += '<rect x="60" y="-150" width="240" height="260" rx="20" fill="#DCE2EE" opacity=".35" stroke="#F4F6FB" stroke-width="5"/>' + svgT(180, 160, 'in der Dose', 36, '#F4F6FB'); }
  if (ev.sicher !== undefined) s += k3tag(0, 250, 520, 'Metall nur in der Dose', '#5CE1FF', 36);
  return s; }, [['huelse', 'Eurostecker: Hülse, Schuko: Mulde'], ['blank', 'Berührbares Metall hat noch keinen Kontakt', 'hot'], ['sicher', 'Keine Berührung unter Spannung']]);
WMASC.p33Huelse = k3mLab('blank', 'sicher');

// ---------- Teil 3: Wann es gefaehrlich wird ----------
WORLD.p33Gefahr = function (sc, ev, t, lt) { const ko = ev.koerper, ka = ev.kabel, ta = ev.tausch; let s = hall33(t); const k = ko === undefined ? 0 : ease(cl(ko / .5));
  let c = '<path d="M200 760 Q400 720 560 790" stroke="#F4F6FB" stroke-width="16" fill="none"/>';
  if (ka !== undefined) c += '<path d="M560 790 l30 -20 l20 30 l30 -24" stroke="#D8B860" stroke-width="6" fill="none"/><path d="M600 800 l40 0" stroke="#FFE14D" stroke-width="5" opacity="' + (.5 + .5 * Math.sin(t * 20)).toFixed(2) + '"/>' + svgT(600, 860, 'kaputtes Kabel', 24, '#FF9F9F');
  c += '<path d="M730 700 l70 120 h-140 Z" fill="#FFD24A" stroke="' + ST33p + '" stroke-width="6"/>' + svgT(730, 800, '!', 54, ST33p);
  if (ta !== undefined) c += k3tag(540, 1040, 420, 'Nicht anfassen, austauschen', '#FF6B6B', 24);
  s += k3card(k, '#FF6B6B', c); return W(s + shade3(), slot(ev, [['koerper', 'Gefahr: Körper schließt den Kreis', 'hot'], ['kabel', 'Zum Beispiel kaputtes Kabel'], ['tausch', 'Austauschen lassen']])); };
WMASC.p33Gefahr = k3mRe('koerper', 'shock');

WORLD.p33Out = k3out(hall33, 'p33'); WMASC.p33Out = k3mOut(K3.XC - 220, K3.GC + 80);
k3wrap(['p33Hook', 'p33Kreis', 'p33Huelse', 'p33Gefahr', 'p33Out'], AC33p, '#BFE2FF');
