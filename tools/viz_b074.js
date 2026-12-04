// B074 "Warum hebt sich dein Arm von ganz allein?" (Bio, Skript Anatomie mit Skript 4, Kostuem Skelett), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: Flur mit Tuerrahmen am Abend. Eigene schematische Figur (keine echte Person). Teil 1: Handruecken drueckt nach aussen, Timer 30 s. Teil 2 (Lupe): Nervensignal laeuft weiter zum Schultermuskel, Arm schwebt.
// Teil 3: Hand haelt den Arm an, Uhr 10 bis 60 s. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/B074.
var AC74b = '#A8E63C', ST74b = '#0B1020', BG74b = null;
function hall74(t) { if (!BG74b) { let b = '<rect width="1080" height="1920" fill="#262A44"/>' + k3floor(1150, '#5A4434', '#4A3828');
    b += '<rect x="560" y="560" width="40" height="590" fill="#C99A6A" stroke="' + ST74b + '" stroke-width="5"/><rect x="900" y="560" width="40" height="590" fill="#C99A6A" stroke="' + ST74b + '" stroke-width="5"/><rect x="560" y="540" width="380" height="40" fill="#C99A6A" stroke="' + ST74b + '" stroke-width="5"/>'; BG74b = b; }
  return BG74b; }
// Figur von vorn, rechter Arm (Bildseite links) mit Winkel a (0 = haengt, 90 = waagerecht)
function body74(x, y, a, o) { o = o || {}; const K = 'stroke="' + ST74b + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'; let s = '<g transform="translate(' + x + ' ' + y + ')"><rect x="-60" y="-200" width="120" height="210" rx="34" fill="#5CA8E0" ' + K + '/><circle cx="0" cy="-250" r="46" fill="#FFD8B8" ' + K + '/>';
  s += '<path d="M60 -180 L80 -40" stroke="#5CA8E0" stroke-width="30" stroke-linecap="round"/>' + '<g transform="translate(-60 -180) rotate(' + a.toFixed(1) + ')"><path d="M0 0 L0 150" stroke="#5CA8E0" stroke-width="30" stroke-linecap="round"/><circle cx="0" cy="165" r="18" fill="#FFD8B8" ' + K + '/></g>';
  if (o.sig) for (let i = 0; i < 3; i++) { const q = (o.t * 1.2 + i / 3) % 1; s += '<circle cx="' + (-10 - 40 * q).toFixed(0) + '" cy="' + (-260 + 80 * q).toFixed(0) + '" r="9" fill="#FFE14D" opacity="' + (1 - q).toFixed(2) + '"/>'; }
  return s + '<path d="M-30 10 L-34 120 M30 10 L34 120" ' + K + ' stroke-width="20" stroke="#3A3A5A"/></g>'; }

WORLD.b74Hook = function (sc, ev, t, lt) { const up = ease(cl((lt - 1.6) / 2.4)); let s = hall74(t) + body74(760, 940, -(10 + 60 * up)); s += k3loop(ev, 300, 760, 320, 'Stoppen möglich?', AC74b); return W(s + shade3()); };
WMASC.b74Hook = k3mHook(K3.XC - 340, K3.GC + 80);

WORLD.b74Tuer = function (sc, ev, t, lt) { const tu = ev.tuer, ha = ev.halten, ra = ev.raus; let s = hall74(t); const k = tu === undefined ? 0 : ease(cl(tu / .5));
  let c = '<rect x="230" y="660" width="26" height="400" fill="#C99A6A"/>' + body74(ra !== undefined ? 480 : 380, 960, -(ra !== undefined ? 0 : 18), {}) + k3arrow(330, 800, 268, 800, '#FF6B6B', 8);
  if (ha !== undefined) { const sec = Math.min(30, Math.floor((ha || 0) * 8)); c += '<circle cx="740" cy="820" r="80" fill="#1A2040" stroke="#F4F6FB" stroke-width="6"/>' + svgT(740, 836, sec + ' s', 44, '#FFE68A'); }
  if (ra !== undefined) c += k3tag(740, 1010, 260, 'Arm locker', '#A8E63C', 28);
  s += k3card(k, AC74b, c); return W(s + shade3(), slot(ev, [['tuer', 'Handrücken gegen den Rahmen drücken'], ['halten', 'Etwa 30 Sekunden halten', 'hot'], ['raus', 'Raus und Arm locker lassen']])); };
WMASC.b74Tuer = (ev, t, lt) => BIG3();

WORLD.b74Nerv = k3lab(hall74, 'schwebt', (t, ev) => { const up = ease(cl(((ev.schwebt || 0)) / 3)); let s = body74(60, 160, -(5 + 70 * up), { sig: ev.weiter !== undefined, t: t }).replace('translate(60 160)', 'translate(60 160) scale(1.25)');
  if (ev.weiter !== undefined) s += svgT(-40, -270, 'Signal läuft weiter', 36, '#FFE14D');
  if (ev.name !== undefined) s += k3tag(0, 270, 460, 'Kohnstamm-Phänomen', '#A8E63C', 34);
  return s; }, [['schwebt', 'Meist schwebt der Arm hoch', 'hot'], ['weiter', 'Ansteuerung läuft wohl weiter'], ['name', 'Kohnstamm-Phänomen']]);
WMASC.b74Nerv = k3mLab('schwebt', 'weiter');

WORLD.b74Stopp = function (sc, ev, t, lt) { const fr = ev.fremd, st = ev.stopp, ha = ev.harmlos; let s = hall74(t); const k = fr === undefined ? 0 : ease(cl(fr / .5));
  let c = body74(400, 980, -45, {}) + svgT(720, 720, 'fühlt sich fremd an', 30, '#C8F07A');
  if (st !== undefined) c += '<path d="M250 800 l40 0" stroke="#FFD8B8" stroke-width="26" stroke-linecap="round"/>' + k3tag(400, 1060, 260, 'jederzeit stoppbar', '#A8E63C', 24);
  if (ha !== undefined) c += '<circle cx="760" cy="840" r="80" fill="#1A2040" stroke="#F4F6FB" stroke-width="6"/>' + svgT(760, 830, '10 bis', 30, '#FFE68A') + svgT(760, 870, '60 s', 30, '#FFE68A') + svgT(760, 960, 'hört von selbst auf', 24, '#F4F6FB');
  s += k3card(k, AC74b, c); return W(s + shade3(), slot(ev, [['fremd', 'Kein bewusster Befehl'], ['stopp', 'Du kannst ihn anhalten', 'hot'], ['harmlos', 'Hört von selbst auf']])); };
WMASC.b74Stopp = k3mRe('fremd');

WORLD.b74Out = k3out(hall74, 'b74'); WMASC.b74Out = k3mOut(K3.XC - 340, K3.GC + 80);
k3wrap(['b74Hook', 'b74Tuer', 'b74Nerv', 'b74Stopp', 'b74Out'], AC74b, '#C8F07A');
