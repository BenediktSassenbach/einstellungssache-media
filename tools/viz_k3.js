// Gemeinsame Helfer fuer die Folgen vom 4.12.2026 (Skript 4): Karte, Lupe im Wissenschaftsmodus, Schalti-Wege, Schluss, Huelle.
// Nutzt cardZ, svgT, lupeH, slot, stay3, BIG3, shade3, fuse33, lab33, lab33dots, look3, withFinZ. Zum Loeschen: nur wenn keine viz-Datei mehr k3... benutzt.
var K3 = { XC: 600, GC: 1150, XF: 220, GF: 1537 };
// Karte mit Inhalt, eingeblendet ueber k (0..1)
function k3card(k, col, inner, o) { o = o || {}; if (k <= 0) return ''; const x = o.x || 540, y = o.y || 860, w = o.w || 760, h = o.h || 460;
  return '<g opacity="' + cl(k).toFixed(2) + '">' + cardZ(x, y, w, h, col) + inner + '</g>'; }
// Schild auf farbiger Platte
function k3tag(x, y, w, txt, col, size, tc) { size = size || 26; return '<rect x="' + (x - w / 2) + '" y="' + (y - size - 10) + '" width="' + w + '" height="' + (size + 28) + '" rx="14" fill="' + col + '"/>' + svgT(x, y + 2, txt, size, tc || '#0B1020'); }
// Pfeil von (x1,y1) nach (x2,y2)
function k3arrow(x1, y1, x2, y2, col, w) { w = w || 7; const a = Math.atan2(y2 - y1, x2 - x1), L = 22, p = (d) => (x2 - L * Math.cos(a + d)).toFixed(0) + ' ' + (y2 - L * Math.sin(a + d)).toFixed(0);
  return '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="M' + x2 + ' ' + y2 + ' L' + p(.45) + ' L' + p(-.45) + ' Z" fill="' + col + '"/>'; }
// Welt fuer Teil 2 im Wissenschaftsmodus: Hintergrund + Lupe (inner bekommt t, ev), Start mit Ereignis first
function k3lab(bgFn, first, innerFn, slots) { return function (sc, ev, t, lt) { const bg = fuse33(bgFn(t), sc, t, lt), m = lab33(sc, t); let g = '';
  const k = ev[first] === undefined ? 0 : ease(cl(ev[first] / .5)); if (k > 0) g = lupeH(560, 860, 250, '<rect x="-320" y="-320" width="640" height="640" fill="#0B1230"/>' + innerFn(t, ev), k);
  return W(bg + '<g opacity="' + m.toFixed(3) + '">' + lab33dots() + '</g>' + g + shade3(), slot(ev, slots)); }; }
function k3mLab(shockEv, calmEv) { return (ev, t, lt) => { const k = cl(lt / .35); if (lt < .35) return stay3([lerp(K3.XC, K3.XF, ease(k)), lerp(K3.GC, K3.GF, k * k)], 1, { r: 10 * Math.sin(Math.PI * k), mood: 'happy' });
  return stay3([K3.XF, K3.GF], 1, { r: 2 * Math.sin(t * 2), mood: shockEv && ev[shockEv] !== undefined && (!calmEv || ev[calmEv] === undefined) ? 'shock' : 'happy' }); }; }
function k3mRe(firstEv, mood) { return (ev, t, lt) => { if (ev.rehook !== undefined && ev[firstEv] === undefined) { const k = cl(lt / .8), j = Math.sin(Math.PI * k); return stay3([lerp(K3.XF, 220, ease(k)), K3.GF - 60 * j], 1, { r: -8 * j, mood: mood || 'happy' }); } return BIG3(); }; }
function k3mHook(x, y) { return (ev, t, lt) => stay3([x, y], 1, { r: 3 * Math.sin(t * 2), mood: ev.frage !== undefined && ev.loop === undefined ? 'shock' : 'happy' }); }
function k3mOut(x, y) { return (ev, t, lt) => stay3([x, y - 8 * Math.abs(Math.sin(t * 7)) * (lt > 1 && lt < 6 ? 1 : 0)], 1, { r: 2 * Math.sin(t * 2), mood: ev.save !== undefined ? 'happy' : undefined }); }
function k3out(bgFn, id) { return function (sc, ev, t, lt) { const k = ease(cl(lt / .6)); return W(bgFn(t) + '<defs><linearGradient id="od' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".32" stop-color="#05071A" stop-opacity=".92"/><stop offset=".64" stop-color="#05071A" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#od' + id + ')" opacity="' + k.toFixed(2) + '"/>' + shade3()); }; }
function k3loop(ev, x, y, w, txt, col, tc) { const lo = ev.loop; if (lo === undefined) return ''; return cardZ(x, y, w, 80, col, cl(lo / .4)) + svgT(x, y + 12, txt, 30, tc || '#F4F6FB'); }
function k3wrap(names, AC, dust) { names.forEach(n => { const inner = WORLD[n]; WORLD[n] = (sc, ev, t, lt, E) => look3(withFinZ(inner(sc, ev, t, lt, E), t, { dust: dust }), sc, t, lt, AC); }); }
// Boden mit Fluchtlinien
function k3floor(y, col, line) { let b = '<rect x="0" y="' + y + '" width="1080" height="' + (1920 - y) + '" fill="' + col + '"/>'; for (let i = 0; i < 8; i++) b += '<path d="M' + (i * 150 - 60) + ' 1920 L' + (540 + (i * 150 - 600) * .35).toFixed(0) + ' ' + y + '" stroke="' + line + '" stroke-width="4"/>'; return b; }
