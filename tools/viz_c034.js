// C034 "Warum flammt Mandarinenschale in der Kerze auf?" (Chemie, Skript 4, Kostuem Labor), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Adventstisch am Abend, Adventskranz-Kerze, Teller mit Mandarinen. Teil 1: Schale mit Oelbläschen, Spritzer beim Knicken. Teil 2 (Lupe): Limonen-Nebel trifft Flamme, kurze Funken.
// Teil 3: Duftwolke im Zimmer, Warnschild Abstand. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/C034.
var AC34c = '#FF6BD6', ST34c = '#0B1020', BG34c = null;
function adv34(t) { if (!BG34c) { let b = '<rect width="1080" height="1920" fill="#2A1A2E"/><rect x="0" y="1060" width="1080" height="860" fill="#5A3A2A"/><rect x="0" y="1040" width="1080" height="30" fill="#7A4E34"/>';
    b += '<ellipse cx="760" cy="1050" rx="200" ry="40" fill="#2E6A3A" stroke="' + ST34c + '" stroke-width="5"/><ellipse cx="330" cy="1050" rx="140" ry="26" fill="#F4F6FB" stroke="' + ST34c + '" stroke-width="5"/>';
    [[290, 1015], [350, 1010], [320, 985]].forEach(([x, y]) => b += '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#FF9A2E" stroke="' + ST34c + '" stroke-width="5"/>');
    b += '<rect x="735" y="880" width="50" height="160" rx="8" fill="#C0453A" stroke="' + ST34c + '" stroke-width="5"/>'; BG34c = b; }
  const f = 1 + .08 * Math.sin(t * 13); return BG34c + '<g transform="translate(760 870) scale(' + f.toFixed(3) + ')"><path d="M0 -60 Q24 -20 0 0 Q-24 -20 0 -60 Z" fill="#FFD24A"/></g><g style="mix-blend-mode:screen">' + glowZ(760, 840, 260, '#FFB04A', .3) + '</g>'; }
const peel34 = (x, y, s, dots) => { let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-90 -20 Q0 -70 90 -20 L80 20 Q0 -20 -80 20 Z" fill="#FF9A2E" stroke="' + ST34c + '" stroke-width="6"/>'; if (dots) for (let i = 0; i < 9; i++) g += '<circle cx="' + (-70 + i * 18) + '" cy="' + (-20 + 6 * Math.sin(i)) + '" r="4" fill="#FFD27A"/>'; return g + '</g>'; };

WORLD.c34Hook = function (sc, ev, t, lt) { let s = adv34(t) + peel34(640, 820, 1, 1); if (lt > 1.2) for (let i = 0; i < 6; i++) { const q = ((t * 2) + i / 6) % 1; s += '<circle cx="' + (680 + 60 * q).toFixed(0) + '" cy="' + (830 + 20 * Math.sin(i)).toFixed(0) + '" r="6" fill="#FFF4A0" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  s += k3loop(ev, 300, 760, 320, 'Duft nach Advent?', AC34c); return W(s + shade3()); };
WMASC.c34Hook = k3mHook(K3.XC - 300, K3.GC + 80);

WORLD.c34Oel = function (sc, ev, t, lt) { const bl = ev.blase, pu = ev.punkte, sp = ev.spritz; let s = adv34(t); const k = bl === undefined ? 0 : ease(cl(bl / .5));
  let c = peel34(540, 860, 3, pu !== undefined); c += svgT(540, 720, 'Ölbläschen in der Schale', 30, '#FFD27A');
  if (sp !== undefined) for (let i = 0; i < 14; i++) { const q = (t * .9 + i / 14) % 1, a = -1.2 + i * .17; c += '<circle cx="' + (540 + 260 * q * Math.cos(a)).toFixed(0) + '" cy="' + (840 + 260 * q * Math.sin(a)).toFixed(0) + '" r="6" fill="#FFE68A" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  s += k3card(k, AC34c, c); return W(s + shade3(), slot(ev, [['blase', 'Winzige Bläschen voller Öl'], ['punkte', 'Sichtbar als kleine Punkte'], ['spritz', 'Knicken spritzt feinen Nebel', 'hot']])); };
WMASC.c34Oel = (ev, t, lt) => BIG3();

WORLD.c34Limonen = k3lab(adv34, 'limonen', (t, ev) => { let s = '<path d="M150 120 Q190 20 150 -80 Q110 20 150 120 Z" fill="#FFD24A"/><rect x="130" y="120" width="40" height="160" fill="#C0453A"/>' + svgT(-90, -170, 'Limonen', 46, '#FFD27A');
  if (ev.nebel !== undefined) for (let i = 0; i < 16; i++) { const q = (t * .8 + i / 16) % 1; s += '<circle cx="' + (-260 + 390 * q).toFixed(0) + '" cy="' + (20 + 50 * Math.sin(i * 1.7)).toFixed(0) + '" r="8" fill="#FFE68A" opacity="' + (.9 - .6 * q).toFixed(2) + '"/>'; }
  if (ev.zisch !== undefined) { for (let i = 0; i < 8; i++) { const a = i * .78; s += '<path d="M150 0 l' + (60 * Math.cos(a)).toFixed(0) + ' ' + (60 * Math.sin(a)).toFixed(0) + '" stroke="#FFF4A0" stroke-width="7" opacity="' + (.5 + .5 * Math.sin(t * 25 + i)).toFixed(2) + '"/>'; } s += k3tag(-80, 230, 300, 'zischt auf', '#FFD24A', 36); }
  return s; }, [['limonen', 'Hauptstoff: Limonen'], ['nebel', 'Brennbar, als Nebel viel Luft'], ['zisch', 'Kurze Stichflamme', 'hot']]);
WMASC.c34Limonen = k3mLab('zisch');

WORLD.c34Duft = function (sc, ev, t, lt) { const du = ev.duft, lu = ev.luft, vo = ev.vorsicht; let s = adv34(t); const k = du === undefined ? 0 : ease(cl(du / .5));
  let c = peel34(330, 860, 1.6, 1); if (lu !== undefined) for (let i = 0; i < 8; i++) { const q = (t * .3 + i / 8) % 1; c += '<circle cx="' + (330 + 450 * q).toFixed(0) + '" cy="' + (840 - 120 * Math.sin(q * 3 + i)).toFixed(0) + '" r="' + (16 + 20 * q).toFixed(0) + '" fill="#FFE68A" opacity="' + (.7 * (1 - q)).toFixed(2) + '"/>'; }
  c += svgT(540, 720, 'typischer Zitrusduft', 30, '#FFD27A');
  if (vo !== undefined) c += '<path d="M700 900 l70 120 h-140 Z" fill="#FFD24A" stroke="' + ST34c + '" stroke-width="6"/>' + svgT(700, 1000, '!', 50, ST34c) + svgT(700, 1060, 'Abstand halten', 26, '#FFE68A');
  s += k3card(k, AC34c, c); return W(s + shade3(), slot(ev, [['duft', 'Limonen: typischer Zitrusduft'], ['luft', 'Landet in der Luft'], ['vorsicht', 'Abstand, Haare zurück', 'hot']])); };
WMASC.c34Duft = k3mRe('duft');

WORLD.c34Out = k3out(adv34, 'c34'); WMASC.c34Out = k3mOut(K3.XC - 300, K3.GC + 80);
k3wrap(['c34Hook', 'c34Oel', 'c34Limonen', 'c34Duft', 'c34Out'], AC34c, '#FFD27A');
