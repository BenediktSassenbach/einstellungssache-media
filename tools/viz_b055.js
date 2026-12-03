// B055 "Ist ein Flugsaurier ein Dinosaurier?" (Bio, Skript Dino mit Skript 4, Kostuem Dino-Forscher), stumme Demo v1 (3.12.2026).
// Ort eigens gebaut: Kuestenklippe der Kreidezeit am Nachmittag, Meer, Farne. Flugsaurier eigene Zeichnung (kein Filmbild), T. rex aus viz_dino.js (rexd) am Strand.
// Teil 1: Fluegelkarte mit langem viertem Finger und Flughaut, Spannweite 10 m neben Mensch und Bus. Teil 2: Wissenschaftsmodus, die eine Lupe: Hueftpfanne offen (Dino) gegen geschlossen (Flugsaurier).
// Teil 3: kleiner Raubdino, Pfeil zum Vogel, Taube am Fenster. Nutzt rexd, birdd, ferntD, lowD, lupeH, slot, stay3, look3, fuse33, lab33. Zum Loeschen: diese Datei und videos/B055.
var ACb55 = '#A8E63C', STb55 = '#0B1020', XCb55 = 600, GCb55 = 1150, XFb55 = 220, GFb55 = 1537;
var BGb55 = null;
function coast55(t) {
  if (!BGb55) { let b = '<defs><linearGradient id="sk55" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CB8FF"/><stop offset="1" stop-color="#FFE2B0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#sk55)"/><circle cx="880" cy="600" r="56" fill="#FFF4C8"/>';
    b += '<rect x="0" y="900" width="1080" height="140" fill="#3E8FD0"/><path d="M0 930 H1080" stroke="#BFE6FF" stroke-width="4" opacity=".6"/>';
    b += '<path d="M0 880 L60 760 L160 720 L240 800 L300 1040 H0 Z" fill="#9A7A5A" stroke="' + STb55 + '" stroke-width="5" stroke-linejoin="round"/>';
    b += '<path d="M0 1030 Q540 1000 1080 1030 V1920 H0 Z" fill="#E9D29A" stroke="' + STb55 + '" stroke-width="5"/><path d="M0 1150 Q540 1120 1080 1150 V1920 H0 Z" fill="#7CB342" stroke="' + STb55 + '" stroke-width="5"/>';
    BGb55 = b; }
  return BGb55 + '<path d="M0 ' + (960 + 6 * Math.sin(t * 1.5)).toFixed(0) + ' Q270 950 540 962 T1080 960" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".5"/>' + ferntD(1010, 1170, 240, t, 1) + lowD(t, 1, 1300); }
// Flugsaurier, schaut nach rechts, Ursprung Koerpermitte. f Fluegelschlag 0..1
function ptero55(x, y, s, t, o) { o = o || {}; const f = o.glide ? .15 * Math.sin(t * 2) : Math.sin(t * 6 + (o.ph || 0)), K = 'stroke="' + STb55 + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', wy = -60 * f;
  let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')"' + (o.op !== undefined ? ' opacity="' + o.op.toFixed(2) + '"' : '') + '>';
  g += '<path d="M-10 0 Q-60 ' + (wy - 10) + ' -150 ' + (wy - 20) + ' Q-110 ' + (wy + 20) + ' -20 18 Z" fill="#B0703A" ' + K + '/>';
  g += '<ellipse cx="0" cy="6" rx="40" ry="16" fill="#C98A4A" ' + K + '/><path d="M30 0 L60 -12 L130 -4 L60 6 Z" fill="#E7B070" ' + K + '/><path d="M44 -10 L20 -46 L52 -14" fill="#C0453A" ' + K + '/><circle cx="50" cy="-4" r="4" fill="' + STb55 + '"/>';
  g += '<path d="M10 0 Q60 ' + (wy - 10) + ' 150 ' + (wy - 24) + ' Q100 ' + (wy + 20) + ' 20 18 Z" fill="#D08A4A" ' + K + '/>';
  return g + '</g>'; }
// Kleiner Raubdino (eigene Zeichnung), schaut nach rechts, Ursprung Fuesse
function raptor55(x, y, s, t) { const K = 'stroke="' + STb55 + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"', b = 3 * Math.sin(t * 3);
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-30 -60 L-50 0 M10 -60 L20 0" ' + K + ' fill="none"/><path d="M-130 -90 Q-60 -110 0 -90 Q40 -80 40 -60 Q0 -40 -60 -60 Z" fill="#6FA34A" ' + K + '/><path d="M20 -80 Q50 ' + (-130 + b) + ' 90 ' + (-130 + b) + ' L110 ' + (-118 + b) + ' L70 ' + (-108 + b) + ' Z" fill="#7FB85A" ' + K + '/><circle cx="84" cy="' + (-124 + b) + '" r="4" fill="' + STb55 + '"/><path d="M30 -70 L50 -50" ' + K + '/><path d="M-120 -96 l10 -20 l10 20 M-90 -102 l10 -22 l10 22 M-60 -104 l10 -20 l10 20" stroke="#E7623C" stroke-width="5" fill="none"/></g>'; }

// ---------- Einstieg ----------
WORLD.b55Hook = function (sc, ev, t, lt) { const lo = ev.loop; let s = coast55(t) + rexd(820, 1080, .5, t, { id: 'h55', head: 4 * Math.sin(t) });
  s += ptero55(lerp(-150, 1200, ((t * .12) % 1)), 680 + 30 * Math.sin(t * 1.3), .9, t, { id: 'a' });
  if (lo !== undefined) s += birdd(lerp(1150, 700, ease(cl(lo / 1.2))), 760, .5, t, { col: '#9AA4B8', id: 'l55' });
  return W(s + shade3()); };
WMASC.b55Hook = (ev, t, lt) => stay3([XCb55 - 180, GCb55 + 60], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' });

// ---------- Teil 1: Der Fluegel ----------
WORLD.b55Fluegel = function (sc, ev, t, lt) { const fi = ev.finger, sp = ev.spann, ze = ev.zeit; let s = coast55(t);
  const k = fi === undefined ? 0 : ease(cl(fi / .5));
  if (k > 0 && sp === undefined) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 860, 760, 460, ACb55) + '<path d="M240 820 L400 760 L520 790 L860 700 L560 960 Z" fill="#E7B070" opacity=".75" stroke="' + STb55 + '" stroke-width="4"/>';
    s += '<path d="M240 820 L400 760 L520 790" stroke="#FFF6DF" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M520 790 L860 700" stroke="#FFD24A" stroke-width="12" stroke-linecap="round"/>' + svgT(700, 690, '4. Finger', 28, '#FFE68A') + svgT(520, 1000, 'Flughaut', 28, '#F4F6FB');
    for (let i = 0; i < 3; i++) s += '<path d="M520 790 l' + (20 + i * 8) + ' -' + (34 - i * 6) + '" stroke="#FFF6DF" stroke-width="7" stroke-linecap="round"/>'; s += '</g>'; }
  if (sp !== undefined) { const q = ease(cl(sp / .6)); s += '<g opacity="' + q.toFixed(2) + '">' + cardZ(540, 870, 820, 420, ACb55) + ptero55(540, 820, 2.3, t, { glide: 1 }) + '<path d="M200 940 H880" stroke="#FFD24A" stroke-width="6"/><path d="M200 925 v30 M880 925 v30" stroke="#FFD24A" stroke-width="6"/>' + svgT(540, 990, 'rund 10 m Spannweite', 32, '#FFE68A');
    s += '<g transform="translate(250 1040)"><circle cx="0" cy="-50" r="10" fill="#F4F6FB"/><path d="M0 -40 V-12 M0 -12 l-8 14 M0 -12 l8 14 M-10 -30 H10" stroke="#F4F6FB" stroke-width="5"/></g>' + svgT(310, 1036, 'Mensch', 20, '#F4F6FB');
    if (ze !== undefined) s += '<rect x="620" y="1010" width="260" height="54" rx="14" fill="#A8E63C"/>' + svgT(750, 1046, 'Zeit der Dinos', 26, STb55);
    s += '</g>'; }
  return W(s + shade3(), slot(ev, [['finger', 'Haut am langen 4. Finger'], ['spann', 'Bis rund 10 m Spannweite', 'hot'], ['zeit', 'Lebten mit den Dinos']])); };
WMASC.b55Fluegel = (ev, t, lt) => BIG3();

// ---------- Teil 2: Die Huefte (Wissenschaftsmodus, die eine Lupe) ----------
function hip55(t, ev) { const be = ev.beine, ni = ev.nicht, ve = ev.verwandt; let s = '<rect x="-320" y="-320" width="640" height="640" fill="#10220E"/>';
  const pan = (x, open, lab, col) => { let g = '<g transform="translate(' + x + ' -20)"><path d="M-110 -120 Q0 -170 110 -120 L90 40 Q0 70 -90 40 Z" fill="#FFF6DF" stroke="' + STb55 + '" stroke-width="6"/><circle cx="0" cy="-20" r="56" fill="#E0CBA0" stroke="' + STb55 + '" stroke-width="5"/>';
    g += open ? '<circle cx="0" cy="-20" r="30" fill="#10220E" stroke="' + STb55 + '" stroke-width="5"/>' : '<circle cx="0" cy="-20" r="30" fill="#CDB27E"/>';
    return g + '</g>' + svgT(x, 120, lab, 26, col); };
  s += pan(-150, 1, 'Dinosaurier', '#A8E63C');
  if (be !== undefined) s += '<path d="M-150 -40 L-150 -20" stroke="#FFD24A" stroke-width="0"/>' + svgT(-150, 170, 'Loch in der Pfanne', 22, '#FFE68A');
  if (ni !== undefined) { const q = cl(ni / .4); s += '<g opacity="' + q.toFixed(2) + '">' + pan(150, 0, 'Flugsaurier', '#FFB070') + svgT(150, 170, 'geschlossen', 22, '#FFB070') + '</g>'; }
  if (ve !== undefined) s += '<rect x="-210" y="210" width="420" height="60" rx="16" fill="#FFB070"/>' + svgT(0, 252, 'Verwandte, keine Dinos', 28, STb55);
  return s; }
WORLD.b55Huefte = function (sc, ev, t, lt) { const bg = fuse33(coast55(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev.beine === undefined ? 0 : ease(cl(ev.beine / .5)); if (k > 0) g = lupeH(560, 860, 250, hip55(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, [['beine', 'Dino-Hüfte: Pfanne mit Loch'], ['nicht', 'Flugsaurier: kein Loch', 'hot'], ['verwandt', 'Nahe Verwandte, keine Dinos']])); };
WMASC.b55Huefte = (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(XCb55, XFb55, ease(k)), lerp(GCb55, GFb55, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' }); return stay3([XFb55, GFb55], 1, { r: 2 * Math.sin(t * 2), mood: ev.nicht !== undefined && ev.verwandt === undefined ? 'shock' : 'happy' }); };

// ---------- Teil 3: Echte Flug-Dinos ----------
WORLD.b55Vogel = function (sc, ev, t, lt) { const vo = ev.vogel, ab = ev.ab, ta = ev.taube; let s = coast55(t);
  const k = vo === undefined ? 0 : ease(cl(vo / .5));
  if (k > 0 && ta === undefined) { s += '<g opacity="' + k.toFixed(2) + '">' + cardZ(540, 870, 780, 420, ACb55);
    if (ab !== undefined) s += raptor55(330, 980, 1, t) + '<path d="M480 860 H600" stroke="#A8E63C" stroke-width="8"/><path d="M600 846 l24 14 l-24 14 Z" fill="#A8E63C"/>' + svgT(330, 1030, 'kleiner Raubdino', 24, '#C8F07A');
    s += birdd(ab !== undefined ? 760 : 540, 840, 1.5, t, { col: '#9AA4B8', id: 'v55' }) + svgT(ab !== undefined ? 760 : 540, 1030, 'Vogel = Dino', 28, '#C8F07A') + '</g>'; }
  if (ta !== undefined) { const q = ease(cl(ta / .5)); s += '<g opacity="' + q.toFixed(2) + '"><rect x="190" y="620" width="700" height="460" rx="16" fill="#C9E6FF" stroke="' + STb55 + '" stroke-width="8"/><path d="M540 620 V1080 M190 850 H890" stroke="#FFFFFF" stroke-width="12"/><rect x="170" y="1070" width="740" height="30" rx="8" fill="#E9E1D0" stroke="' + STb55 + '" stroke-width="5"/>';
    s += '<g transform="translate(700 1066)"><ellipse cx="0" cy="-40" rx="46" ry="34" fill="#9AA4B8" stroke="' + STb55 + '" stroke-width="5"/><circle cx="36" cy="-76" r="20" fill="#8A94A8" stroke="' + STb55 + '" stroke-width="5"/><path d="M54 -76 l16 4 l-16 4" fill="#E7B070" stroke="' + STb55 + '" stroke-width="3"/><circle cx="40" cy="-80" r="3" fill="' + STb55 + '"/><path d="M-10 -8 v10 M10 -8 v10" stroke="#E7623C" stroke-width="5"/></g>';
    s += ptero55(330, 760, .8, t, { op: .45, glide: 1 }) + '<path d="M270 720 L390 800 M390 720 L270 800" stroke="#FF5A5A" stroke-width="10" stroke-linecap="round"/>' + '<rect x="560" y="900" width="280" height="54" rx="14" fill="#A8E63C"/>' + svgT(700, 936, 'Taube = Dino', 28, STb55) + '</g>'; }
  return W(s + shade3(), slot(ev, [['vogel', 'Fliegende Dinos: Vögel'], ['ab', 'Abstammung von kleinen Raubdinos'], ['taube', 'Taube ja, Flugsaurier nein', 'hot']])); };
WMASC.b55Vogel = (ev, t, lt) => { const rh = ev.rehook; if (rh !== undefined && ev.vogel === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(XFb55, 220, ease(k)), GFb55 - 60 * j], 1, { r: -8 * j, mood: 'shock' }); } return BIG3(); };

// ---------- Schluss ----------
WORLD.b55Out = function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(coast55(t) + ptero55(lerp(-150, 1200, ((t * .12) % 1)), 700, .8, t, {}) + '<defs><linearGradient id="od55" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od55)" opacity="' + k.toFixed(2) + '"/>' + shade3()); };
WMASC.b55Out = (ev, t, lt) => stay3([XCb55, GCb55 + 60 - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined });

['b55Hook', 'b55Fluegel', 'b55Huefte', 'b55Vogel', 'b55Out'].forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: '#C8F07A' }), sc, t, lt, ACb55); });
