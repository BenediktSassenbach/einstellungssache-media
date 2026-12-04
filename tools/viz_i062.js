// I062 "Wie erkennen Spiele Cheater?" (Informatik, Skript 4, Kostuem Gamer, Spiele-Platz ohne Spielbilder), stumme Demo v1 (4.12.2026).
// Ort eigens gebaut: LAN-Raum bei Nacht mit Monitorreihe. Teil 1: Anti-Cheat-Scanner am PC, Schichten bis zum Kernel. Teil 2 (Lupe): Zielgeschwindigkeit als Kurve, menschlich gegen uebermenschlich.
// Teil 3: Kalender, Bann-Welle trifft viele Konten auf einmal. Nutzt viz_k3.js. Zum Loeschen: diese Datei und videos/I062.
var AC62i = '#7C5CFF', ST62i = '#0B1020', BG62i = null;
function lan62(t) { if (!BG62i) { let b = '<rect width="1080" height="1920" fill="#120E26"/><rect x="0" y="1100" width="1080" height="820" fill="#1C1636"/>';
    for (let i = 0; i < 4; i++) b += '<rect x="' + (60 + i * 250) + '" y="880" width="210" height="140" rx="10" fill="#0E0E16" stroke="#2A2448" stroke-width="5"/><rect x="' + (140 + i * 250) + '" y="1020" width="50" height="80" fill="#2A2448"/>'; b += '<rect x="20" y="1090" width="1040" height="20" fill="#2A2448"/>'; BG62i = b; }
  let s = BG62i; for (let i = 0; i < 4; i++) s += '<rect x="' + (70 + i * 250) + '" y="890" width="190" height="120" fill="' + ['#2A3A6A', '#3A2A5A', '#2A4A5A', '#3A3A6A'][i] + '" opacity="' + (.7 + .3 * Math.sin(t * 2 + i)).toFixed(2) + '"/>'; return s; }

WORLD.i62Hook = function (sc, ev, t, lt) { let s = lan62(t); if (lt > 1.4) s += '<g transform="translate(415 950)"><rect x="-90" y="-50" width="180" height="100" rx="10" fill="#FF3A5A" opacity=".85"/>' + svgT(0, 12, 'GESPERRT', 30, '#F4F6FB') + '</g>';
  s += k3loop(ev, 760, 760, 320, 'Warum so spät?', AC62i); return W(s + shade3()); };
WMASC.i62Hook = k3mHook(K3.XC - 360, K3.GC + 90);

WORLD.i62Scan = function (sc, ev, t, lt) { const sa = ev.scan, su = ev.suche, ti = ev.tief; let s = lan62(t); const k = sa === undefined ? 0 : ease(cl(sa / .5));
  const layers = [['Spiel', '#5CE1FF'], ['Programme', '#7C5CFF'], ['Kernel', '#FF6BD6']]; let c = ''; layers.forEach(([l, col], i) => { const on = i < 2 || ti !== undefined; c += '<rect x="250" y="' + (700 + i * 100) + '" width="400" height="80" rx="14" fill="' + col + '" opacity="' + (on ? 1 : .2) + '"/>' + svgT(450, 750 + i * 100, l, 32, ST62i); });
  if (su !== undefined) { const y = 700 + ((t * 120) % 300); c += '<rect x="240" y="' + y.toFixed(0) + '" width="420" height="8" fill="#2EE6A0" opacity=".9"/>' + svgT(820, 800, 'sucht Cheats', 28, '#C8FFE8'); }
  if (ti !== undefined) c += k3tag(820, 1000, 260, 'ganz tief', '#FF6BD6', 28);
  s += k3card(k, AC62i, c); return W(s + shade3(), slot(ev, [['scan', 'Anti-Cheat läuft mit dem Spiel'], ['suche', 'Sucht Cheat-Programme und Eingriffe'], ['tief', 'Manche bis in den Kernel', 'hot']])); };
WMASC.i62Scan = (ev, t, lt) => BIG3();

WORLD.i62Verhalten = k3lab(lan62, 'moeglich', (t, ev) => { let s = '<path d="M-260 180 H260 M-260 180 V-200" stroke="#9FB0D0" stroke-width="5"/>' + svgT(0, 230, 'Zeit', 30, '#9FB0D0') + svgT(-130, -230, 'Zielbewegung', 34, '#F4F6FB');
  s += '<path d="M-250 160 Q-150 140 -80 60 Q-20 0 40 -20 Q140 -40 250 -50" stroke="#5CE1FF" stroke-width="8" fill="none"/>' + svgT(170, 0, 'Mensch', 30, '#5CE1FF');
  if (ev.auffaellig !== undefined) s += '<path d="M-250 160 L-240 -160 H250" stroke="#FF5A5A" stroke-width="8" fill="none"/>' + svgT(0, -190, 'zu schnell', 32, '#FF9F9F');
  if (ev.ki !== undefined) s += k3tag(0, 290, 300, 'KI hilft', '#7C5CFF', 32);
  return s; }, [['moeglich', 'Server prüft: Ist das möglich?'], ['auffaellig', 'Übermenschlich schnell fällt auf', 'hot'], ['ki', 'Teils mit KI']]);
WMASC.i62Verhalten = k3mLab('auffaellig', 'ki');

WORLD.i62Welle = function (sc, ev, t, lt) { const we = ev.welle, ge = ev.geheim, sp = ev.spaet; let s = lan62(t); const k = we === undefined ? 0 : ease(cl(we / .5));
  let c = ''; for (let i = 0; i < 12; i++) { const x = 230 + (i % 6) * 110, y = 740 + Math.floor(i / 6) * 120; const hit = we !== undefined && i % 3 !== 1 && (we || 0) > 1.2; c += '<rect x="' + x + '" y="' + y + '" width="90" height="90" rx="14" fill="' + (hit ? '#FF3A5A' : '#3A3A6A') + '"/>'; }
  if (ge !== undefined) c += svgT(540, 990, 'Welcher Trick flog auf?', 28, '#FFE68A');
  if (sp !== undefined) c += k3tag(540, 1060, 360, 'Tage oder Wochen später', '#FF6B6B', 26);
  s += k3card(k, AC62i, c); return W(s + shade3(), slot(ev, [['welle', 'Manche sperren in Wellen'], ['geheim', 'Cheat-Hersteller tappen im Dunkeln'], ['spaet', 'Sperre oft verzögert', 'hot']])); };
WMASC.i62Welle = k3mRe('welle');

WORLD.i62Out = k3out(lan62, 'i62'); WMASC.i62Out = k3mOut(K3.XC - 360, K3.GC + 90);
k3wrap(['i62Hook', 'i62Scan', 'i62Verhalten', 'i62Welle', 'i62Out'], AC62i, '#C8B8FF');
