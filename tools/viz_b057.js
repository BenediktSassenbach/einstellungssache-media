// B057 "Warum hatte der T. rex so kurze Arme?" (Bio, Skript Dino mit Skript 4, Kostuem Dino-Kostuem), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Flussebene der spaeten Kreidezeit, Nadelbaeume, Farne, Abendlicht. T. rex aus viz_dino.js (rexd).
// Einstieg: Massband zeigt rund 12 m Koerper und rund 1 m Arm. Teil 1: Schaedel als Waffe, Zahn neben Banane. Teil 2: Wissenschaftsmodus, die eine Lupe: Arm mit zwei Krallenfingern, Bizeps rund 200 kg gegen Menschenarm.
// Teil 3: zwei T. rex an einer Beute, Schnapper verfehlt den kurzen Arm, Schild "nicht bewiesen". Nutzt rexd, ferntD, lowD, lupeH, slot, stay3, look3, fuse33, lab33. Zum Loeschen: diese Datei und videos/B057.
var ACb57 = '#A8E63C', STb57 = '#0B1020', XCb57 = 600, GCb57 = 1150, XFb57 = 220, GFb57 = 1537;
var BGb57 = null;
function plain57(t) {
  if (!BGb57) { let b = '<defs><linearGradient id="sk57" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A8CD8"/><stop offset="1" stop-color="#FFC98A"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk57)"/><circle cx="200" cy="640" r="60" fill="#FFF0C0"/>';
    b += '<path d="M0 980 L120 900 L260 960 L420 880 L600 950 L780 870 L1080 950 V1080 H0 Z" fill="#7A8AB8" stroke="' + STb57 + '" stroke-width="4"/>';
    for (let i = 0; i < 6; i++) { const x = 60 + i * 190 + 40 * rnd(i + 5700); b += '<path d="M' + x + ' 1010 L' + (x - 34) + ' 1010 L' + x + ' ' + (880 - 40 * rnd(i + 5710)).toFixed(0) + ' L' + (x + 34) + ' 1010 Z" fill="#3E6A3A" stroke="' + STb57 + '" stroke-width="4"/>'; }
    b += '<path d="M0 1010 Q540 990 1080 1010 V1920 H0 Z" fill="#8CBF4A" stroke="' + STb57 + '" stroke-width="5"/><path d="M0 1090 Q540 1070 1080 1100" stroke="#5CB8FF" stroke-width="26" fill="none" opacity=".7"/>';
    BGb57 = b; }
  return BGb57 + ferntD(80, 1180, 230, t, 0) + lowD(t, 1, 1300); }
const tape57 = (x1, x2, y, lab, col) => '<path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + col + '" stroke-width="6"/><path d="M' + x1 + ' ' + (y - 14) + ' v28 M' + x2 + ' ' + (y - 14) + ' v28" stroke="' + col + '" stroke-width="6"/><rect x="' + ((x1 + x2) / 2 - 90) + '" y="' + (y - 52) + '" width="180" height="40" rx="12" fill="' + col + '"/>' + svgT((x1 + x2) / 2, y - 22, lab, 24, STb57);

// ---------- Einstieg ----------
WORLD.b57Hook = function (sc, ev, t, lt) { const lo = ev.loop; let s = plain57(t) + rexd(760, 1060, .78, t, { id: 'h57', head: 3 * Math.sin(t * 1.2) });
  const k = ease(cl((lt - .4) / .5)); if (k > 0) s += '<g opacity="' + k.toFixed(2) + '">' + tape57(300, 1040, 640, 'rund 12 m', '#FFD24A') + '</g>';
  const a = ease(cl((lt - 1.6) / .5)); if (a > 0) s += '<g opacity="' + a.toFixed(2) + '"><circle cx="640" cy="890" r="46" fill="none" stroke="#FF6B6B" stroke-width="6"/><path d="M520 880 H596" stroke="#FF6B6B" stroke-width="5"/><rect x="330" y="860" width="190" height="40" rx="12" fill="#FF6B6B"/>' + svgT(425, 890, 'Arm: rund 1 m', 22, STb57) + '</g>';
  if (lo !== undefined) s += cardZ(300, 1040, 260, 76, ACb57, cl(lo / .4)) + svgT(300, 1052, 'Wie stark?', 30, '#C8F07A');
  return W(s + shade3()); };
WMASC.b57Hook = (ev, t, lt) => stay3([XCb57 - 300, GCb57 + 60], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' });

// ---------- Teil 1: Kopf statt Arme ----------
WORLD.b57Kopf = function (sc, ev, t, lt) { const ko = ev.kopf, bi = ev.biss, kl = ev.klein; let s = plain57(t);
  const k = ko === undefined ? 0 : ease(cl(ko / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 860, 760, 470, ACb57) + '<g transform="translate(-110 -70)">' + rexd(700, 1120, .62, t, { id: 'k57', jaw: bi !== undefined ? .5 + .5 * Math.sin(t * 5) : 0, shadow: 0 }) + '</g>';
    if (bi !== undefined) { s += '<g transform="translate(300 760)"><path d="M0 0 L22 -70 L44 0 Z" fill="#FFF6DF" stroke="' + STb57 + '" stroke-width="5"/></g>' + svgT(322, 800, 'Zahn', 22, '#F4F6FB') + '<path d="M380 720 Q420 680 470 690 Q440 720 390 760 Z" fill="#FFD24A" stroke="' + STb57 + '" stroke-width="4"/>' + svgT(430, 800, 'Banane', 22, '#FFE68A') + svgT(360, 660, 'gleich lang', 24, '#C8F07A'); }
    if (kl !== undefined) s += '<rect x="230" y="1010" width="620" height="56" rx="16" fill="#A8E63C"/>' + svgT(540, 1048, 'Vermutung: Arme wurden kleiner', 26, STb57);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['kopf', 'Kopf als Hauptwaffe'], ['biss', 'Einer der stärksten Bisse', 'hot'], ['klein', 'Arme wurden kleiner (Vermutung)']])); };
WMASC.b57Kopf = (ev, t, lt) => BIG3();

// ---------- Teil 2: Kurz, aber stark (Wissenschaftsmodus, die eine Lupe) ----------
function arm57(t, ev) { const kr = ev.krallen, ki = ev.kilo, me = ev.mensch; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#10220E"/>';
  const K = 'stroke="' + STb57 + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  s += '<path d="M-260 -200 Q-120 -170 -40 -40 Q0 20 60 50 L90 -10 Q20 -40 -10 -100 Q-90 -230 -240 -260 Z" fill="#F58B3A" ' + K + '/>';
  if (ki !== undefined) s += '<ellipse cx="-140" cy="-170" rx="80" ry="40" transform="rotate(35 -140 -170)" fill="#FF6B6B" opacity="' + (.6 + .3 * Math.sin(t * 6)).toFixed(2) + '"/>' + svgT(-120, -230, 'Bizeps', 24, '#FF9F9F');
  const F = 'stroke="#F58B3A" stroke-width="22" stroke-linecap="round" fill="none"'; s += '<path d="M60 40 Q110 70 140 120" ' + F + '/><path d="M80 0 Q140 -10 180 30" ' + F + '/><path d="M132 116 l20 44 l-40 -16 Z" fill="#FFF6DF" ' + K + '/><path d="M176 24 l40 26 l-42 8 Z" fill="#FFF6DF" ' + K + '/>';
  if (kr !== undefined) s += svgT(110, 210, '2 Finger mit Krallen', 26, '#C8F07A');
  if (ki !== undefined) s += '<rect x="-150" y="200" width="300" height="60" rx="16" fill="#FFD24A"/>' + svgT(0, 242, 'rund 200 kg', 32, STb57);
  if (me !== undefined) s += '<rect x="160" y="-260" width="140" height="80" rx="14" fill="#0B1020" stroke="#C8F07A" stroke-width="4"/>' + svgT(230, -212, '3,5 x Mensch', 22, '#C8F07A');
  return s; }
WORLD.b57Stark = function (sc, ev, t, lt) { const bg = fuse33(plain57(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.krallen === undefined ? 0 : ease(cl(ev.krallen / .5)); if (k > 0) g = lupeH(560, 860, 250, arm57(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['krallen', 'Zwei kräftige Krallenfinger'], ['kilo', 'Bizeps: rund 200 kg (Schätzung)', 'hot'], ['mensch', 'Rund 3,5-mal Menschenarm']])); };
WMASC.b57Stark = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCb57, XFb57, ease(k)), lerp(GCb57, GFb57, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFb57, GFb57], 1, { r: 2 * Math.sin(t * 2), mood: ev.kilo !== undefined && ev.mensch === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Die neue Idee ----------
WORLD.b57Idee = function (sc, ev, t, lt) { const gr = ev.gruppe, si = ev.sicher, of = ev.offen; let s = plain57(t);
  const k = gr === undefined ? 0 : ease(cl(gr / .5));
  if (k > 0) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 870, 800, 440, ACb57) + '<ellipse cx="540" cy="1000" rx="110" ry="34" fill="#8A6A4A" stroke="' + STb57 + '" stroke-width="5"/>' + svgT(540, 1060, 'Beute', 22, '#F4F6FB');
    s += rexd(400, 1010, .42, t, { id: 'g1', head: 18, jaw: si !== undefined ? .4 + .4 * Math.sin(t * 6) : .2, shadow: 0, flip: 1 }) + rexd(690, 1010, .42, t, { id: 'g2', head: 18, jaw: .2, shadow: 0 });
    if (si !== undefined) s += '<circle cx="470" cy="890" r="36" fill="none" stroke="#A8E63C" stroke-width="5"/>' + svgT(470, 820, 'Arm bleibt weg', 22, '#C8F07A');
    if (of !== undefined) s += '<rect x="660" y="680" width="240" height="56" rx="14" fill="#FFD24A"/>' + svgT(780, 716, 'nicht bewiesen', 26, STb57);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['gruppe', 'Mehrere T. rex an einer Beute'], ['sicher', 'Kurze Arme: sicherer vor Bissen'], ['offen', 'Nicht bewiesen', 'hot']])); };
WMASC.b57Idee = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.gruppe === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFb57, 220, ease(k)), GFb57 - 60 * j], 1, { r: -8 * j, mood: 'happy' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.b57Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(plain57(t) + rexd(760, 1060, .78, t, { id: 'o57' }) + '<defs><linearGradient id="od57" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od57)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b57Out = (ev, t, lt) => stay3([XCb57 - 300, GCb57 + 60 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b57Hook', 'b57Kopf', 'b57Stark', 'b57Idee', 'b57Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8F07A' }), sc, t, lt, ACb57); });
