# Gag-Geraeusche synthetisch erzeugen (keine fremden Aufnahmen): python3 tools/sfx_gen.py <ID> ...
# Je Video zwei Dateien in videos/_sfx: <ID>_0.wav endet am Einschlag (Aufbau), <ID>_1.wav beginnt am Einschlag.
# Pegel bewusst unter der Stimme (Spitze etwa -6 dB), weich ein- und ausgeblendet.
import sys, os, wave
import numpy as np
SR = 44100
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(SR * d)) / SR
def noise(n): return rng.standard_normal(n)
def lp(x, a):  # einfacher Tiefpass 1. Ordnung, a in (0,1): kleiner = dumpfer
    y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y
def hp(x, a): return x - lp(x, a)
def env(n, att, rel, sr=SR):
    e = np.ones(n); A = max(1, int(att * sr)); R = max(1, int(rel * sr))
    e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R) ** 1.5; return e
def norm(x, peak=0.5): m = np.max(np.abs(x)) or 1; return x / m * peak
def save(name, x):
    x = np.clip(x, -1, 1); d = os.path.join(os.path.dirname(__file__), '..', 'videos', '_sfx'); os.makedirs(d, exist_ok=True)
    with wave.open(os.path.join(d, name), 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
    print(name, round(len(x) / SR, 2), 's')

def growl(d, f0, f1, rough=.6):
    t = T(d); f = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    am = 1 + rough * np.sin(2 * np.pi * 28 * t + 3 * np.sin(2 * np.pi * 7 * t))
    s = (np.sin(ph) + .5 * np.sin(2 * ph + .3) + .3 * np.sin(3 * ph + .9)) * am
    s += .5 * lp(noise(len(t)), .08) * am
    return s

def B006():  # Velociraptor faucht: tiefes Grollen, dann geschichteter Fauch-Schrei mit Atem und Hall, Spitze unter der Stimme
    a = growl(.8, 70, 120, .7) * np.linspace(.2, 1, int(SR * .8)) ** 1.5
    save('B006_0.wav', norm(lp(a, .25) * env(len(a), .15, .02), .45))
    d = 1.3; t = T(d)
    scr = growl(d, 420, 260, .9); scr = hp(lp(scr, .5), .02)
    hiss = hp(noise(len(t)), .35) * np.exp(-t * 2.2)
    low = growl(d, 110, 70, .5)
    x = .55 * scr * np.exp(-t * 1.6) + .5 * low * np.exp(-t * 2.5) + .35 * hiss
    for dl, g in ((.07, .35), (.13, .25), (.21, .15)): k = int(dl * SR); x[k:] += g * x[:-k]
    save('B006_1.wav', norm(x * env(len(t), .01, .5), .5))

def I028():  # Schalti zeichnet 30 Bilder im Akkord: immer schnellere Blaetter-Ticks, dann ein weicher Plumps
    d = 1.0; n = int(SR * d); x = np.zeros(n); t = 0.0; step = .12
    while t < d - .02:
        k = int(t * SR); m = min(n - k, int(.025 * SR)); x[k:k + m] += hp(noise(m), .3) * np.exp(-np.arange(m) / SR * 160); step = max(.03, step * .9); t += step
    save('I028_0.wav', norm(x * np.linspace(.4, 1, n), .4))
    d = .6; t = T(d); th = np.sin(2 * np.pi * np.linspace(90, 45, len(t)) * t) * np.exp(-t * 9) + .4 * lp(noise(len(t)), .05) * np.exp(-t * 12)
    save('I028_1.wav', norm(th * env(len(t), .003, .3), .5))

def I029():  # Kiste unter Druck: aechzendes Knarzen, das ansteigt, dann ein Plopp mit herumfliegenden Spielehuellen
    d = .9; t = T(d); f = np.linspace(55, 140, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    cr = np.sign(np.sin(ph)) * (1 + .5 * np.sin(2 * np.pi * 13 * t)); cr = lp(cr, .2) + .3 * lp(noise(len(t)), .1)
    save('I029_0.wav', norm(cr * np.linspace(.2, 1, len(t)) ** 1.3 * env(len(t), .1, .02), .38))
    d = 1.2; t = T(d); pop = (np.sin(2 * np.pi * np.linspace(160, 60, len(t)) * t) * np.exp(-t * 18) + .8 * lp(noise(len(t)), .3) * np.exp(-t * 25))
    cl = np.zeros(len(t))
    for i in range(9):
        k = int((.08 + .1 * i + .04 * rng.random()) * SR); m = int(.04 * SR)
        if k + m < len(t): cl[k:k + m] += hp(noise(m), .4) * np.exp(-np.arange(m) / SR * 90) * (1 - i / 10)
    save('I029_1.wav', norm((pop + .5 * cl) * env(len(t), .002, .4), .5))

def P028():  # Schaltis Schatten rennt hinterher: schnelle Schritte, ein anschwellendes Vorbeisausen, dann ein leises Wusch und Ausrutschen
    d = 1.2; n = int(SR * d); x = np.zeros(n); t = 0.0; step = .2
    while t < d - .03:
        k = int(t * SR); m = min(n - k, int(.04 * SR)); x[k:k + m] += lp(noise(m), .25) * np.exp(-np.arange(m) / SR * 90); step = max(.09, step * .9); t += step
    tt = T(d); wh = hp(lp(noise(n), .3), .02) * (tt / d) ** 3
    save('P028_0.wav', norm((.8 * x + wh) * env(n, .05, .02), .4))
    d = 1.0; tt = T(d); n = len(tt); wh = hp(lp(noise(n), .25), .02) * np.exp(-tt * 4); sl = lp(noise(n), .06) * np.exp(-((tt - .45) / .12) ** 2)
    save('P028_1.wav', norm((wh + .6 * sl) * env(n, .005, .4), .45))

def C021():  # Cola: Sprudeln, das immer staerker wird, dann zischende Fontaene mit Platschen
    d = 1.0; t = T(d); x = np.zeros(len(t))
    for i in range(int(260)):
        k = int(rng.random() ** .6 * (len(t) - 600)); m = 300; f = 1200 + 2500 * rng.random()
        x[k:k + m] += np.sin(2 * np.pi * f * np.arange(m) / SR) * np.exp(-np.arange(m) / SR * 400)
    x += .4 * hp(noise(len(t)), .3) * np.linspace(0, 1, len(t)) ** 2
    save('C021_0.wav', norm(x * env(len(t), .2, .02), .38))
    d = 1.5; t = T(d); wh = hp(lp(noise(len(t)), .35), .05) * (np.exp(-t * 1.8)); sp = np.zeros(len(t))
    for i in range(6):
        k = int((.35 + .17 * i) * SR); m = int(.12 * SR)
        if k + m < len(t): sp[k:k + m] += lp(noise(m), .2) * np.exp(-np.arange(m) / SR * 30) * (1 - i / 7)
    save('C021_1.wav', norm((wh + .7 * sp) * env(len(t), .01, .5), .5))

def P022H():  # Schalti hoert seine eigene Aufnahme: Bandstopp nach unten (Aufbau), dann ein trockenes, tiefes "Bonk" und kurzes Zirpen (Fremdscham)
    d = .6; t = T(d); f = 520 * (1 - .8 * (t / d) ** 1.5); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + .4 * np.sin(2 * ph)) * (1 - .6 * t / d) + .15 * hp(noise(len(t)), .3)
    save('P022H_0.wav', norm(x * env(len(t), .02, .05), .32))
    d = .9; t = T(d); bonk = np.sin(2 * np.pi * (140 - 60 * t) * t) * np.exp(-t * 14)
    ch = np.zeros(len(t))
    for i in range(3):
        k = int((.32 + .14 * i) * SR); m = int(.05 * SR); tt = np.arange(m) / SR; ch[k:k + m] += np.sin(2 * np.pi * 4200 * tt) * np.exp(-tt * 60)
    save('P022H_1.wav', norm((bonk + .25 * ch) * env(len(t), .003, .3), .42))

def C020H():  # Chili: Zischen, das anschwillt, dann ein weicher Feuerstoss
    d = .7; t = T(d); x = hp(noise(len(t)), .2) * (t / d) ** 2
    save('C020H_0.wav', norm(x * env(len(t), .05, .03), .3))
    d = .9; t = T(d); x = lp(noise(len(t)), .12) * np.exp(-t * 5) + .3 * hp(noise(len(t)), .3) * np.exp(-t * 9)
    save('C020H_1.wav', norm(x * env(len(t), .005, .3), .42))
def I022H():  # iPhone: Ausschalt-Ton nach unten, dann leise Bluetooth-Pings
    d = .5; t = T(d); f = 900 * (1 - .7 * t / d); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - t / d)
    save('I022H_0.wav', norm(x * env(len(t), .01, .05), .28))
    d = 1.0; t = T(d); x = np.zeros(len(t))
    for i in range(3):
        k = int((.1 + .28 * i) * SR); m = int(.12 * SR); tt = np.arange(m) / SR; x[k:k + m] += np.sin(2 * np.pi * 1800 * tt) * np.exp(-tt * 30) * (1 - .25 * i)
    save('I022H_1.wav', norm(x, .3))
def B017H():  # T. rex: tiefes Grollen, dann geschichtetes Bruellen mit Atem, Spitze unter der Stimme
    d = .8; g = growl(d, 55, 80, .5); save('B017H_0.wav', norm(lp(g, .2) * env(len(g), .2, .05), .3))
    d = 1.4; t = T(d); r = growl(d, 120, 70, .9) + .6 * hp(lp(noise(len(t)), .3), .02) * np.exp(-t * 2)
    save('B017H_1.wav', norm(lp(r, .35) * env(len(t), .04, .6), .45))
def B023H():  # Kitzeln: Federwisch, dann klappernde Knochen
    d = .5; t = T(d); x = hp(lp(noise(len(t)), .4), .05) * np.sin(np.pi * t / d)
    save('B023H_0.wav', norm(x, .25))
    d = 1.0; t = T(d); x = np.zeros(len(t))
    for i in range(9):
        k = int((.04 + .1 * i + .02 * np.sin(i * 3)) * SR); m = int(.03 * SR); tt = np.arange(m) / SR; x[k:k + m] += np.sin(2 * np.pi * (700 + 160 * (i % 3)) * tt) * np.exp(-tt * 120)
    save('B023H_1.wav', norm(x * env(len(t), .005, .3), .35))
def B029H():  # Schichten loesen sich: kurzes Rascheln, dann weiche Aufpraller nacheinander
    d = .4; t = T(d); x = hp(lp(noise(len(t)), .3), .03) * (t / d)
    save('B029H_0.wav', norm(x * env(len(t), .05, .02), .22))
    d = 1.6; t = T(d); x = np.zeros(len(t))
    for i in range(5):
        k = int((.12 * i + .25) * SR); m = int(.18 * SR); tt = np.arange(m) / SR; x[k:k + m] += np.sin(2 * np.pi * (110 - 8 * i) * tt) * np.exp(-tt * 22) + .3 * lp(noise(m), .1) * np.exp(-tt * 30)
    save('B029H_1.wav', norm(x * env(len(t), .005, .3), .4))

def C006H():  # Streusalz: kurzes Wegrutschen (Quietschen), dann dumpfer Aufprall aufs Eis und Schlittern, das ausklingt
    d = .32; t = T(d); f = np.linspace(900, 1700, len(t)); sq = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .3 * np.sin(2 * np.pi * 40 * t))
    a = .6 * sq + .4 * hp(noise(len(t)), .3)
    save('C006H_0.wav', norm(a * env(len(t), .05, .03), .32))
    d = 2.6; t = T(d)
    thud = lp(noise(len(t)), .03) * np.exp(-t * 14) + .8 * np.sin(2 * np.pi * 70 * t) * np.exp(-t * 12)
    scrape = hp(lp(noise(len(t)), .5), .05) * (1 + .5 * np.sin(2 * np.pi * 9 * t)) * np.exp(-t * 1.1) * np.clip(t / .08, 0, 1)
    x = .9 * thud + .45 * scrape
    save('C006H_1.wav', norm(x * env(len(t), .002, .5), .45))

def B013H():  # Schwanzkeule: Ausholen mit anschwellendem Luftzug, dann Holz bricht (Krachen, dumpfer Schlag, Splitter)
    d = .95; t = T(d); w = hp(lp(noise(len(t)), .35), .02) * (t / d) ** 2.2 + .25 * np.sin(2 * np.pi * 55 * t) * (t / d) ** 3
    save('B013H_0.wav', norm(w * env(len(t), .3, .01), .3))
    d = 1.6; t = T(d)
    thud = lp(noise(len(t)), .04) * np.exp(-t * 16) + .9 * np.sin(2 * np.pi * 62 * t) * np.exp(-t * 10)
    crack = hp(noise(len(t)), .4) * np.exp(-t * 28)
    spl = np.zeros(len(t))
    for i in range(7):
        k = int((.06 + .09 * i + .03 * rng.random()) * SR); m = int(.05 * SR); tt = np.arange(m) / SR; spl[k:k + m] += hp(noise(m), .3) * np.exp(-tt * 60) * (1 - i / 9)
    x = .9 * thud + .7 * crack + .4 * spl
    save('B013H_1.wav', norm(x * env(len(t), .002, .4), .45))

def P017():  # Lichterkette: Kerze wird gedreht (knirschende Klicks, schneller werdend), dann Klick und Abschalten (tiefes Ploppen, Brummen faellt ab)
    d = 1.05; t = T(d); x = np.zeros(len(t))
    for i in range(9):
        k = int((.05 + .11 * i - .004 * i * i) * SR); m = int(.03 * SR); tt = np.arange(m) / SR; x[k:k + m] += hp(noise(m), .4) * np.exp(-tt * 120) * (.4 + .06 * i)
    save('P017_0.wav', norm(x * env(len(t), .01, .02), .25))
    d = 1.2; t = T(d); click = np.zeros(len(t)); m = int(.02 * SR); click[:m] = hp(noise(m), .5) * np.exp(-np.arange(m) / SR * 200)
    hum = np.sin(2 * np.pi * np.cumsum(100 * (1 - .6 * t / d)) / SR) * np.exp(-t * 3) * .5
    pop = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18)
    save('P017_1.wav', norm((click + .8 * pop + hum) * env(len(t), .002, .3), .35))

# --- Gag-Geraeusche der 10 Videos vom 26.11.2026 (neue Werkzeuge) ---
def wind_(d, peak): t = T(d); x = lp(noise(len(t)), .06) * (.5 + .5 * np.sin(np.pi * t / d)); return norm(hp(x, .002) * env(len(t), .1, .2), peak)
def clicks_(d, n, f, dec, step):
    t = T(d); x = np.zeros(len(t))
    for i in range(n):
        k = int((.03 + step * i) * SR); m = int(.04 * SR)
        if k + m < len(x): tt = np.arange(m) / SR; x[k:k + m] += np.sin(2 * np.pi * (f + 120 * (i % 3)) * tt) * np.exp(-tt * dec)
    return x
def C007():  # Teig geht auf: leises Ofenbrummen, dann weiche Plopps und ein heller Ding
    d = .4; t = T(d); save('C007_0.wav', norm(np.sin(2 * np.pi * 90 * t) * env(len(t), .2, .05), .15))
    d = 1.2; t = T(d); x = clicks_(d, 4, 180, 40, .14) * .8 + .5 * np.sin(2 * np.pi * 1320 * t) * np.exp(-(t - .7).clip(0) * 6) * (t > .7)
    save('C007_1.wav', norm(x * env(len(t), .005, .3), .32))
def B009():  # Gaensehaut: Windstoss, dann kurzes Bibbern
    save('B009_0.wav', wind_(.5, .25))
    d = .9; save('B009_1.wav', norm(clicks_(d, 8, 600, 140, .09) * env(len(T(d)), .005, .3) + .4 * wind_(d, .2), .3))
def B014():  # Dino im Schnee: Knirschen im Schnee, dann tiefes Grollen
    d = .4; t = T(d); x = np.zeros(len(t))
    for i in range(3): k = int((.05 + .12 * i) * SR); m = int(.08 * SR); x[k:k + m] += hp(noise(m), .3) * np.exp(-np.arange(m) / SR * 40)
    save('B014_0.wav', norm(x, .2))
    d = 1.0; g = growl(d, 60, 75, .5); save('B014_1.wav', norm(lp(g, .2) * env(len(g), .05, .4), .35))
def I031():  # Menschenmenge: schnelle Schritte, dann knapp ausweichen (Wusch)
    d = .45; t = T(d); x = np.zeros(len(t))
    for i in range(6): k = int((.02 + .07 * i) * SR); m = int(.03 * SR); x[k:k + m] += lp(noise(m), .3) * np.exp(-np.arange(m) / SR * 90)
    save('I031_0.wav', norm(x, .2))
    d = .7; t = T(d); x = hp(lp(noise(len(t)), .25), .02) * np.sin(np.pi * t / d) ** 2
    save('I031_1.wav', norm(x * env(len(t), .01, .2), .28))
def C008():  # Kerze: Streichholz anreissen, dann leises Fauchen und Zischen am Wachs
    d = .3; t = T(d); save('C008_0.wav', norm(hp(noise(len(t)), .2) * np.exp(-t * 8) * env(len(t), .01, .05), .25))
    d = 1.1; t = T(d); x = lp(noise(len(t)), .12) * np.exp(-t * 2.5) + .3 * hp(noise(len(t)), .5) * np.exp(-t * 4)
    save('C008_1.wav', norm(x * env(len(t), .02, .4), .3))
def I009():  # Musik-App: Tipp auf Skip, dann Wisch zum naechsten Song
    d = .12; t = T(d); save('I009_0.wav', norm(np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 80), .22))
    d = .6; t = T(d); x = hp(lp(noise(len(t)), .35), .05) * np.sin(np.pi * t / d)
    save('I009_1.wav', norm(x * env(len(t), .01, .15), .25))
def B019():  # Zittern: Windstoss, dann klappernde Knochen des Skeletts
    save('B019_0.wav', wind_(.5, .25))
    d = 1.0; save('B019_1.wav', norm(clicks_(d, 10, 700, 120, .085) * env(len(T(d)), .005, .3), .33))
def I027():  # Verschluesselt: Schloss rastet ein (Klick), dann tiefes Zuschnappen und leises Ping
    d = .15; t = T(d); save('I027_0.wav', norm(hp(noise(len(t)), .4) * np.exp(-t * 60), .2))
    d = .9; t = T(d); x = np.sin(2 * np.pi * 85 * t) * np.exp(-t * 14) + .35 * np.sin(2 * np.pi * 1500 * t) * np.exp(-(t - .25).clip(0) * 8) * (t > .25)
    save('I027_1.wav', norm(x * env(len(t), .003, .3), .32))
def I030H():  # Paket faellt: kurzer Pfeifton nach unten, dann dumpfer Karton-Aufprall mit Rascheln und ein kurzes Hupf-Geraeusch
    d = .35; t = T(d); f = np.linspace(1400, 500, len(t)); w = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + .3 * hp(noise(len(t)), .2) * (t / d)
    save('I030H_0.wav', norm(w * env(len(t), .05, .01), .25))
    d = 1.4; t = T(d)
    thud = lp(noise(len(t)), .05) * np.exp(-t * 18) + .8 * np.sin(2 * np.pi * 90 * t) * np.exp(-t * 14)
    rus = hp(lp(noise(len(t)), .4), .05) * np.exp(-t * 6) * .5
    k = int(.45 * SR); m = int(.25 * SR); tt = np.arange(m) / SR; boing = np.zeros(len(t)); boing[k:k + m] = np.sin(2 * np.pi * np.cumsum(np.linspace(300, 700, m)) / SR) * np.exp(-tt * 10) * .5
    save('I030H_1.wav', norm((thud + rus + boing) * env(len(t), .002, .3), .42))

# --- 29.11.2026: Gag-Geraeusche fuer P015, C012, B016, B020, I032, P010, C025, B004, I012, I007H, B030 ---
def sweep_(d, f0, f1, peak, nz=.2):
    t = T(d); f = np.linspace(f0, f1, len(t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + nz * hp(noise(len(t)), .2); return norm(x * env(len(t), .05, .03), peak)
def boom_(d, f, peak, crack=.0):
    t = T(d); x = lp(noise(len(t)), .03) * np.exp(-t * 6) + .9 * np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + crack * hp(noise(len(t)), .4) * np.exp(-t * 3) * (np.sin(2 * np.pi * 23 * t) > .3); return norm(x * env(len(t), .002, .4), peak)
def ding_(d, f, peak):
    t = T(d); x = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 9); return norm(x * env(len(t), .002, .2), peak)
def P015():  # Rakete: Pfeifen nach oben, dann Knall mit Knistern
    save('P015_0.wav', sweep_(.45, 600, 2200, .22)); save('P015_1.wav', boom_(1.6, 70, .42, .35))
def C012():  # Feuerwerk: Pfeifen, dann weicher Knall und langes buntes Knistern
    save('C012_0.wav', sweep_(.4, 800, 2400, .2)); save('C012_1.wav', boom_(2.0, 85, .38, .6))
def B016():  # Tag rast vorbei: immer schnellere Uhr-Ticks, dann ein tiefer Gong
    d = .6; save('B016_0.wav', norm(clicks_(d, 10, 900, 160, .055) * env(len(T(d)), .01, .03), .25)); save('B016_1.wav', ding_(1.6, 220, .36))
def B020():  # Licht geht aus: Schalter-Klick, dann abfallendes Summen
    d = .25; save('B020_0.wav', norm(clicks_(d, 1, 1500, 200, .1) * env(len(T(d)), .002, .05), .25))
    d = 1.3; t = T(d); f = np.linspace(320, 70, len(t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.4); save('B020_1.wav', norm(x * env(len(t), .01, .4), .3))
def I032():  # Wasser wird Drahtgitter: digitale Blips, dann ein weiches Platschen
    d = .45; save('I032_0.wav', norm(clicks_(d, 7, 1400, 120, .06) * env(len(T(d)), .005, .03), .22))
    d = 1.3; t = T(d); x = hp(lp(noise(len(t)), .35), .03) * np.exp(-t * 4) * (1 + .5 * np.sin(2 * np.pi * 11 * t)) + .5 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 16); save('I032_1.wav', norm(x * env(len(t), .003, .4), .36))
def P010():  # Sternschnuppe: anschwellendes Sausen, dann kurzes Verzischen
    save('P010_0.wav', wind_(.6, .26)); d = 1.0; t = T(d); x = hp(noise(len(t)), .5) * np.exp(-t * 5) + .3 * np.sin(2 * np.pi * np.cumsum(np.linspace(1800, 600, len(t))) / SR) * np.exp(-t * 8); save('P010_1.wav', norm(x * env(len(t), .003, .3), .3))
def C025():  # Duft: kurzes Spruehen, dann ein heller Doppel-Ding (zwei Gerueche)
    d = .35; t = T(d); save('C025_0.wav', norm(hp(noise(len(t)), .5) * env(len(t), .03, .1), .2))
    a = ding_(1.2, 1050, .3); b = ding_(1.2, 780, .3); k = int(.22 * SR); x = a.copy(); x[k:] += b[:len(b) - k]; save('C025_1.wav', norm(x, .32))
def B004():  # Einschlag: fallendes Heulen, dann tiefe Explosion mit Grollen
    save('B004_0.wav', sweep_(.6, 900, 180, .26, .4)); d = 2.4; t = T(d); x = boom_(d, 48, 1, .2) + .5 * growl(d, 60, 35) * np.exp(-t * 1.6); save('B004_1.wav', norm(x * env(len(t), .002, .6), .45))
def I012():  # Rauschen wird Bild: Rauschen, das abnimmt, dann ein klares Ding
    d = .5; t = T(d); save('I012_0.wav', norm(hp(noise(len(t)), .3) * np.linspace(1, .2, len(t)) * env(len(t), .02, .05), .2)); save('I012_1.wav', ding_(1.2, 1320, .32))
def I007H():  # Leerer Karton: Rascheln beim Oeffnen, dann ein enttaeuschter absteigender Zweiklang
    d = .5; t = T(d); save('I007H_0.wav', norm(hp(lp(noise(len(t)), .4), .05) * (1 + .6 * np.sin(2 * np.pi * 13 * t)) * env(len(t), .03, .08), .22))
    d = 1.2; t = T(d); x = np.sin(2 * np.pi * 330 * t) * (t < .35) * np.exp(-t * 3) + np.sin(2 * np.pi * 247 * t) * (t >= .35) * np.exp(-(t - .35).clip(0) * 3.5); save('I007H_1.wav', norm(x * env(len(t), .005, .3), .3))
def B030():  # Ente rutscht aufs Eis: Schlittern, dann ein kurzes, tiefes Quaken
    d = .6; t = T(d); save('B030_0.wav', norm(hp(lp(noise(len(t)), .5), .05) * (1 + .4 * np.sin(2 * np.pi * 9 * t)) * env(len(t), .05, .1), .24))
    d = .9; t = T(d); q = np.zeros(len(t))
    for k0 in (.02, .3):
        k = int(k0 * SR); m = int(.2 * SR); tt = np.arange(m) / SR; f = np.linspace(520, 380, m); q[k:k + m] += np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (.6 + .4 * np.sin(2 * np.pi * 70 * tt)) * np.exp(-tt * 9)
    save('B030_1.wav', norm(lp(q, .25) * env(len(t), .003, .2), .32))
def P011():  # Bus-Brummen schwillt an, dann Kopfhoerer auf: Brummen faellt ab, kurzer Ding
    d = .7; t = T(d); x = np.sin(2 * np.pi * 70 * t) * (.6 + .4 * np.sin(2 * np.pi * 6 * t)); save('P011_0.wav', norm(x * env(len(t), .3, .05), .3))
    d = 1.0; t = T(d); f = np.linspace(80, 30, len(t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3); save('P011_1.wav', norm(x * env(len(t), .01, .3), .28) + ding_(1.0, 880, .15)[:len(t)])
def P029():  # Tuer auf, kalter Wind, dann Brille beschlaegt (weiches Zischen)
    save('P029_0.wav', wind_(.6, .22)); save('P029_1.wav', sweep_(.8, 3000, 1800, .18, .9))
def P030():  # Schneeball fliegt (Sausen), dann weicher Schnee-Plumps
    save('P030_0.wav', sweep_(.4, 500, 1200, .18, .6)); save('P030_1.wav', boom_(.7, 160, .3, .2))
def C014():  # Wasserstrahl, dann fettiges Quietschen
    save('C014_0.wav', norm(hp(noise(int(SR * .6)), .2) * env(int(SR * .6), .05, .1), .18)); save('C014_1.wav', sweep_(.5, 1400, 900, .2, .1))
def C022():  # Klopfen auf harte Avocado (Klonk), dann weiches Plopp
    d = .3; save('C022_0.wav', norm(clicks_(d, 2, 500, 60, .12) * env(len(T(d)), .002, .05), .3)); save('C022_1.wav', boom_(.6, 200, .25, 0))
def C027():  # Papier reisst (Auspacken), dann ein ueberraschtes Ding nach unten
    save('C027_0.wav', norm(hp(noise(int(SR * .5)), .3) * env(int(SR * .5), .02, .1), .16)); save('C027_1.wav', sweep_(.6, 900, 500, .2, 0))
def I019():  # Klick auf den Knopf, dann Schwarm-Wusch
    d = .2; save('I019_0.wav', norm(clicks_(d, 1, 1800, 220, .1) * env(len(T(d)), .002, .05), .25)); save('I019_1.wav', wind_(1.0, .22))
def I023():  # Nachricht saust los, dann ein Auge (tiefer Doppelton)
    save('I023_0.wav', sweep_(.4, 700, 1800, .18, .3)); save('I023_1.wav', ding_(1.2, 196, .25))
def I020():  # Blubbern, dann Satellit faellt weg (Piep nach unten)
    save('I020_0.wav', norm(lp(noise(int(SR * .6)), .03) * env(int(SR * .6), .05, .2), .2)); save('I020_1.wav', sweep_(.6, 1500, 400, .2, 0))
def I033():  # Sonne geht unter (weicher Abwaertsklang), dann Regen setzt ein
    save('I033_0.wav', sweep_(.8, 900, 300, .16, 0)); save('I033_1.wav', norm(hp(noise(int(SR * 1.6)), .25) * env(int(SR * 1.6), .3, .5), .14))
def B015():  # Ziehen am Knochen (Knarzen), dann Knack
    save('B015_0.wav', sweep_(.6, 200, 320, .18, .5)); save('B015_1.wav', norm(clicks_(.2, 2, 2200, 300, .05) * env(len(T(.2)), .001, .05), .35))
def B003():  # Zwei Dinos rennen (Trampeln), dann verfehlen sich (Wusch)
    d = .7; save('B003_0.wav', norm(clicks_(d, 8, 120, 40, .085) * env(len(T(d)), .05, .05), .3)); save('B003_1.wav', wind_(.6, .22))
def B010():  # Zitrone: Schlecken, dann saures Quietschen
    save('B010_0.wav', norm(lp(noise(int(SR * .3)), .1) * env(int(SR * .3), .02, .1), .16)); save('B010_1.wav', sweep_(.5, 1200, 2400, .2, 0))

# --- 3.12.2026: Gag-Geraeusche der naechsten 15 (P031, P032, P041, C028, C029, I034, I038, I053, I054, B055, B057, B073, B021, B043) ---
def P031():  # Erde zieht vorbei (anschwellendes Sausen), dann heller Ding (naechster Punkt)
    save('P031_0.wav', wind_(.6, .22)); save('P031_1.wav', ding_(1.2, 990, .28))
def P032():  # Sonne sinkt (Abwaertsklang), dann Strassenlaterne geht an (Klick und Summen)
    save('P032_0.wav', sweep_(.6, 800, 350, .16, 0)); d = 1.0; t = T(d); x = clicks_(d, 1, 1500, 200, .1) + .3 * np.sin(2 * np.pi * 120 * t) * env(len(t), .2, .3); save('P032_1.wav', norm(x * env(len(t), .002, .3), .26))
def P041():  # Tippen mit Handschuh (dumpfe Klopfer), dann enttaeuschter Doppelton
    d = .5; save('P041_0.wav', norm(lp(clicks_(d, 3, 300, 60, .14), .2) * env(len(T(d)), .002, .05), .26))
    d = 1.0; t = T(d); x = np.sin(2 * np.pi * 330 * t) * (t < .3) * np.exp(-t * 3) + np.sin(2 * np.pi * 262 * t) * (t >= .3) * np.exp(-(t - .3).clip(0) * 3.5); save('P041_1.wav', norm(x * env(len(t), .005, .3), .26))
def C028():  # Schnuppern, dann weiches Glitzer-Ding
    d = .5; t = T(d); save('C028_0.wav', norm(hp(lp(noise(len(t)), .3), .05) * (np.sin(2 * np.pi * 6 * t) > 0) * env(len(t), .02, .05), .18)); save('C028_1.wav', ding_(1.2, 1320, .26))
def C029():  # Blei zischt ins Wasser, dann Warn-Piep
    d = .6; t = T(d); save('C029_0.wav', norm(hp(noise(len(t)), .4) * np.exp(-t * 4) * env(len(t), .01, .1), .24)); save('C029_1.wav', sweep_(.5, 1200, 1200, .18, 0))
def I034():  # Speicherbalken laeuft voll (steigender Ton), dann Fehler-Doppelton
    save('I034_0.wav', sweep_(.6, 300, 900, .16, 0)); d = .9; t = T(d); x = np.sign(np.sin(2 * np.pi * 220 * t)) * ((t < .2) | ((t > .3) & (t < .5))) * .5; save('I034_1.wav', norm(lp(x, .3) * env(len(t), .003, .2), .22))
def I038():  # Musik-Wellen (Rauschen), dann Treffer-Ding
    d = .5; t = T(d); save('I038_0.wav', norm(lp(noise(len(t)), .2) * (1 + .5 * np.sin(2 * np.pi * 8 * t)) * env(len(t), .05, .05), .18)); save('I038_1.wav', ding_(1.1, 1175, .3))
def I053():  # Auto rast (Motor steigt), dann faellt durch den Boden (Pfeifen nach unten)
    save('I053_0.wav', sweep_(.6, 120, 260, .22, .5)); save('I053_1.wav', sweep_(1.0, 1400, 200, .22, .1))
def I054():  # Autos fahren vorbei (Wusch), dann Navi-Ping
    save('I054_0.wav', wind_(.5, .22)); save('I054_1.wav', ding_(1.0, 1050, .28))
def B055():  # Flugsaurier schlaegt mit den Fluegeln (Flattern), dann Ruf nach oben
    d = .6; t = T(d); save('B055_0.wav', norm(lp(noise(len(t)), .15) * (np.sin(2 * np.pi * 7 * t) > .2) * env(len(t), .02, .05), .24)); save('B055_1.wav', sweep_(.7, 700, 1300, .2, .4))
def B057():  # T. rex: tiefes Grollen, dann kurzes Bruellen
    d = .6; g = growl(d, 55, 65, .5); save('B057_0.wav', norm(lp(g, .2) * env(len(g), .1, .05), .26))
    d = 1.4; t = T(d); g = growl(d, 90, 60, .8); save('B057_1.wav', norm(g * env(len(t), .03, .5), .4))
def B073():  # Decke raschelt, dann sanftes Ausatmen
    d = .5; t = T(d); save('B073_0.wav', norm(hp(lp(noise(len(t)), .4), .05) * (1 + .6 * np.sin(2 * np.pi * 9 * t)) * env(len(t), .05, .1), .18)); save('B073_1.wav', norm(lp(noise(int(SR * 1.0)), .08) * env(int(SR * 1.0), .2, .6), .18))
def B021():  # Zuendschnur zischt, dann Boeller-Knall
    d = .6; t = T(d); save('B021_0.wav', norm(hp(noise(len(t)), .5) * (1 + .4 * np.sin(2 * np.pi * 30 * t)) * env(len(t), .02, .02), .18)); save('B021_1.wav', boom_(1.2, 75, .42, .2))
def B043():  # Schichten loesen sich: kurzes Rascheln, dann weiche Aufpraller nacheinander
    d = .35; t = T(d); save('B043_0.wav', norm(hp(lp(noise(len(t)), .4), .05) * env(len(t), .03, .08), .2))
    d = 1.4; save('B043_1.wav', norm(lp(clicks_(d, 5, 180, 30, .12), .3) * env(len(T(d)), .002, .3), .3))

# --- 4.12.2026: Gag-Geraeusche der naechsten 20 (ohne iPhone-Tipps) ---
def P033():  # Stecker wird gezogen (Klack), dann kurzes Entwarnungs-Ding
    d = .4; save('P033_0.wav', norm(lp(clicks_(d, 1, 900, 80, .12), .4) * env(len(T(d)), .002, .1), .3)); save('P033_1.wav', ding_(1.0, 880, .24))
def P040():  # Uhr tickt, dann Neujahrs-Gong
    d = .6; save('P040_0.wav', norm(clicks_(d, 3, 2400, 300, .08) * env(len(T(d)), .002, .05), .22)); save('P040_1.wav', ding_(1.4, 523, .3))
def P042():  # Ausatmen, dann weiches Glitzer
    save('P042_0.wav', norm(lp(noise(int(SR * .6)), .1) * env(int(SR * .6), .2, .3), .2)); save('P042_1.wav', ding_(1.0, 1320, .22))
def C030():  # Toaster springt (Ploing)
    save('C030_0.wav', sweep_(.4, 300, 500, .14, 0)); d = .8; t = T(d); save('C030_1.wav', norm(np.sin(2 * np.pi * (600 + 300 * np.exp(-t * 8)) * t) * np.exp(-t * 5) * env(len(t), .002, .3), .3))
def C034():  # Schale knickt, dann kurzes Zischen
    save('C034_0.wav', norm(lp(clicks_(.3, 1, 1200, 80, .1), .5) * env(len(T(.3)), .002, .05), .26)); d = .6; t = T(d); save('C034_1.wav', norm(hp(noise(len(t)), .5) * np.exp(-t * 6) * env(len(t), .005, .1), .24))
def C040():  # Dose geht auf (Blech), dann Knuspern
    d = .5; t = T(d); save('C040_0.wav', norm(np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 9) + .5 * np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 12), .22)); save('C040_1.wav', norm(hp(clicks_(.8, 7, 2000, 200, .08), .2) * env(len(T(.8)), .002, .2), .24))
def I044():  # Handy klingelt, dann Warnton
    d = .6; t = T(d); save('I044_0.wav', norm(np.sin(2 * np.pi * 1300 * t) * (np.sin(2 * np.pi * 12 * t) > 0) * env(len(t), .01, .05), .2)); save('I044_1.wav', sweep_(.5, 700, 700, .2, 0))
def I036():  # Scanner-Piep, dann Treffer-Ding
    save('I036_0.wav', sweep_(.25, 1800, 1800, .16, 0)); save('I036_1.wav', ding_(1.0, 1175, .26))
def I043():  # leises Summen, dann Entsperr-Klick
    d = .5; t = T(d); save('I043_0.wav', norm(np.sin(2 * np.pi * 220 * t) * env(len(t), .1, .1), .12)); save('I043_1.wav', norm(lp(clicks_(.4, 2, 1500, 100, .1), .6) * env(len(T(.4)), .002, .1), .26))
def B056():  # Zapfpistole klackt, dann Blubbern
    save('B056_0.wav', norm(lp(clicks_(.3, 1, 700, 60, .1), .4) * env(len(T(.3)), .002, .05), .28)); d = 1.0; t = T(d); save('B056_1.wav', norm(np.sin(2 * np.pi * (180 + 60 * np.sin(2 * np.pi * 9 * t)) * t) * env(len(t), .02, .4), .2))
def B068():  # Laufschritte, dann Bruellen
    save('B068_0.wav', norm(lp(clicks_(.6, 4, 300, 40, .12), .3) * env(len(T(.6)), .002, .05), .26)); d = 1.2; t = T(d); save('B068_1.wav', norm(growl(d, 90, 60, .8) * env(len(t), .03, .4), .36))
def B060():  # Zaehne klacken, dann Grollen
    save('B060_0.wav', norm(lp(clicks_(.3, 2, 900, 60, .12), .5) * env(len(T(.3)), .002, .05), .26)); d = .9; g = growl(d, 60, 70, .6); save('B060_1.wav', norm(lp(g, .2) * env(len(g), .05, .3), .28))
def B074():  # Aufwaerts-Schweben
    save('B074_0.wav', wind_(.5, .14)); save('B074_1.wav', sweep_(1.0, 400, 900, .18, .3))
def B076():  # Hantel landet (dumpf), dann Au-Ton
    save('B076_0.wav', boom_(.4, 90, .3, .2)); save('B076_1.wav', sweep_(.5, 700, 400, .18, 0))
def B075():  # Gaehnen-Ton, dann Glitzer
    save('B075_0.wav', sweep_(.6, 300, 180, .14, .2)); save('B075_1.wav', ding_(1.0, 1320, .22))
def I061():  # Netzwerk-Rauschen, dann Treffer-Ton
    save('I061_0.wav', norm(hp(noise(int(SR * .4)), .3) * env(int(SR * .4), .02, .1), .14)); save('I061_1.wav', norm(lp(clicks_(.3, 1, 2500, 100, .1), .6) * env(len(T(.3)), .002, .1), .3))
def I062():  # Alarm, dann Bann-Stempel
    save('I062_0.wav', sweep_(.5, 900, 1200, .18, 0)); save('I062_1.wav', boom_(.8, 70, .4, .15))
def P048():  # Motor, dann Crash
    save('P048_0.wav', sweep_(.6, 120, 260, .22, .5)); save('P048_1.wav', boom_(1.2, 60, .45, .5))
for a in sys.argv[1:]: globals()[a]()
