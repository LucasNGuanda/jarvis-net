"""Cálculo 3 e 4 (módulos MK3 e MK4): confere as contas escritas à mão nos temas, SEM biblioteca simbólica.
Derivadas por diferença central, integrais por Simpson e por somas, comprimentos por poligonal, curvaturas pelo círculo por três pontos.
Rodar: python3 tools/matematica/confere-c34.py   (toda linha deve começar por "ok"; no fim, "tudo certo")"""
from math import sqrt, sin, cos, tan, atan, atan2, acos, asin, pi, hypot, radians, degrees, exp, log, sinh, cosh, e

falhas = 0
def ok(cond, msg):
    global falhas
    print(("ok " if cond else "FALHA ") + msg)
    falhas += 0 if cond else 1
def okk(msg, cond): ok(bool(cond), msg)
def perto(a, b, t=1e-6): return abs(a - b) <= t * max(1.0, abs(a), abs(b))
def simpson(f, a, b, n=2000):
    if n % 2: n += 1
    h = (b - a) / n
    return (f(a) + f(b) + sum(f(a + i * h) * (4 if i % 2 else 2) for i in range(1, n))) * h / 3
def dupla(f, x0, x1, y0, y1, n=400, dentro=None):
    hx, hy = (x1 - x0) / n, (y1 - y0) / n; s = 0.0
    for i in range(n):
        x = x0 + (i + 0.5) * hx
        for j in range(n):
            y = y0 + (j + 0.5) * hy
            if dentro is None or dentro(x, y): s += f(x, y)
    return s * hx * hy
def deriva(f, t, h=1e-5): return tuple((a - b) / (2 * h) for a, b in zip(f(t + h), f(t - h)))
def norma(v): return sqrt(sum(x * x for x in v))
def poligonal(f, a, b, n=20000): return sum(norma(tuple(p - q for p, q in zip(f(a + (i + 1) * (b - a) / n), f(a + i * (b - a) / n)))) for i in range(n))
def circunraio(P, Q, S):
    """raio do círculo que passa por três pontos (em qualquer dimensão): abc / (4·área)"""
    a, b, c = norma(tuple(x - y for x, y in zip(Q, S))), norma(tuple(x - y for x, y in zip(P, S))), norma(tuple(x - y for x, y in zip(P, Q))); s = (a + b + c) / 2
    return a * b * c / (4 * sqrt(max(1e-300, s * (s - a) * (s - b) * (s - c))))

# ---------- CIII01 ----------
def _ciii01():
    # Teorema 1: quocientes de (3t; 2t²) em t = 2
    r = lambda t: (3 * t, 2 * t * t)
    okk("CIII01 Teorema 1: quocientes de (3t; 2t²) em t = 2 com h = 0,1 e 0,01: (3; 8,2) e (3; 8,02); derivada (3; 8)", perto((r(2.1)[1] - r(2)[1]) / 0.1, 8.2) and perto((r(2.01)[1] - r(2)[1]) / 0.01, 8.02) and all(perto(a, b, 1e-5) for a, b in zip(deriva(r, 2), (3, 8))))
    # exemplo 1
    r = lambda t: (3 * t, 2 * t * t)
    okk("CIII01 exemplo 1: r(t) = (3t; 2t²): r′(2) = (3; 8), rapidez √73", all(perto(a, b, 1e-5) for a, b in zip(deriva(r, 2), (3, 8))) and perto(norma(deriva(r, 2)), sqrt(73), 1e-5))
    # hélice: rapidez, comprimento, curvatura
    for a, b, c in [(3, 4, 5), (4, 3, 5), (6, 8, 10), (5, 12, 13), (12, 5, 13)]:
        h = lambda t: (a * cos(t), a * sin(t), b * t)
        okk(f"CIII01 hélice a={a}, b={b}: rapidez {c} em 5 instantes, uma volta = {2 * c}π (poligonal), curvatura a/(a²+b²) (círculo por 3 pontos)", all(perto(norma(deriva(h, t)), c, 1e-5) for t in [0, 0.7, 2, 3.3, 5]) and perto(poligonal(h, 0, 2 * pi), 2 * c * pi, 1e-6) and perto(1 / circunraio(h(1 - 1e-3), h(1), h(1 + 1e-3)), a / (a * a + b * b), 1e-4))
    okk("CIII01 Teorema 3: circunferência de raio 3 por 6, 60 e 600 cordas: 18; 18,841; 18,8495; exato 6π", perto(6 * 2 * 3 * sin(pi / 6), 18) and abs(60 * 2 * 3 * sin(pi / 60) - 18.841) < 5e-4 and abs(600 * 2 * 3 * sin(pi / 600) - 18.8495) < 5e-5)
    for T, L in [(3, 14 / 3), (8, 52 / 3), (15, 42)]:
        okk(f"CIII01 comprimento de (t; (2/3)t^(3/2)) de 0 a {T}: {L:.4f} (poligonal)", perto(poligonal(lambda t: (t, 2 / 3 * t ** 1.5), 0, T), L, 1e-5))
    for a in [1, 2, 5]:
        okk(f"CIII01 cicloide de raio {a}: um arco mede {8 * a} (poligonal) e a rapidez é 2a·sen(t/2)", perto(poligonal(lambda t: (a * (t - sin(t)), a * (1 - cos(t))), 0, 2 * pi), 8 * a, 1e-6) and all(perto(norma(deriva(lambda t: (a * (t - sin(t)), a * (1 - cos(t))), t)), 2 * a * sin(t / 2), 1e-5) for t in [0.5, 2, 4, 6]))
    for b in [0.5, 1, 1.5, 2]:
        okk(f"CIII01 catenária y = cosh x de 0 a {b}: comprimento senh({b}) = {sinh(b):.4f}", perto(poligonal(lambda x: (x, cosh(x)), 0, b), sinh(b), 1e-6))
    # curvaturas
    for Rg in [2, 4, 10]:
        c = lambda t: (Rg * cos(t), Rg * sin(t)); okk(f"CIII01 curvatura da circunferência de raio {Rg}: 1/{Rg} (círculo por três pontos)", perto(circunraio(c(0.3), c(0.3 + 1e-3), c(0.3 + 2e-3)), Rg, 1e-5))
    for a, x0 in [(1, 0), (1, 1), (2, 0), (0.5, 2), (1, 1.5), (2.5, 0)]:
        k = 2 * a / (1 + 4 * a * a * x0 * x0) ** 1.5; pq = lambda t: (t, a * t * t)
        okk(f"CIII01 curvatura de y = {a}x² em x = {x0}: {k:.4f} (inverso do raio do círculo por três pontos)", perto(1 / circunraio(pq(x0 - 1e-3), pq(x0), pq(x0 + 1e-3)), k, 1e-4))
    okk("CIII01 Teorema 4: parábola (t; t²): κ = 2 no vértice; em t = 1, κ = 2/5^1,5 ≈ 0,179 e raio ≈ 5,59", abs(2 / 5 ** 1.5 - 0.179) < 5e-4 and abs(5 ** 1.5 / 2 - 5.59) < 5e-3)
    # movimento circular: aceleração e perpendicularidade
    Rg, w = 2, 3; c = lambda t: (Rg * cos(w * t), Rg * sin(w * t)); v = lambda t: deriva(c, t); ac = deriva(v, 0.4, 1e-4)
    okk("CIII01 movimento circular R = 2, ω = 3: |r″| = 18 e r′ ⟂ r″", abs(norma(ac) - 18) < 1e-3 and abs(sum(x * y for x, y in zip(v(0.4), ac))) < 1e-3)
    # aceleração tangencial e normal de (t; t²/2)
    for nu, de, hp in [(3, 4, 5), (4, 3, 5), (5, 12, 13), (8, 15, 17)]:
        t = nu / de; aT = (sqrt(1 + (t + 1e-6) ** 2) - sqrt(1 + (t - 1e-6) ** 2)) / 2e-6; kap = 1 / (1 + t * t) ** 1.5
        okk(f"CIII01 (t; t²/2) em t = {nu}/{de}: a_T = {nu}/{hp}, a_N = {de}/{hp} = κ·v²", perto(aT, nu / hp, 1e-5) and perto(sqrt(1 - aT * aT), de / hp, 1e-5) and perto(kap * (1 + t * t), de / hp, 1e-6))
    okk("CIII01 ex. 10: (t; t² − 6t): r′·r″ = 2(2t − 6) = 0 em t = 3", 2 * (2 * 3 - 6) == 0)
    # comprimento não depende da parametrização: t = u² em (t; t²) de 0 a 2
    okk("CIII01 chefão (b): o comprimento de (t; t²), t de 0 a 2, é o mesmo com t = u² (u de 0 a √2)", perto(poligonal(lambda t: (t, t * t), 0, 2), poligonal(lambda u: (u * u, u ** 4), 0, sqrt(2)), 1e-6))
_ciii01()

# ---------- CIII02 ----------
def _ciii02():
    # grade cartesiana de ponto médio: a região é dada só pela desigualdade
    def cart(f, cond, L, n=500):
        h = 2 * L / n; s = 0.0
        for i in range(n):
            x = -L + (i + 0.5) * h
            for j in range(n):
                y = -L + (j + 0.5) * h
                if cond(x, y): s += f(x, y)
        return s * h * h
    def cart3(f, cond, L, n=90):
        h = 2 * L / n; s = 0.0
        for i in range(n):
            x = -L + (i + 0.5) * h
            for j in range(n):
                y = -L + (j + 0.5) * h
                for k in range(n):
                    z = -L + (k + 0.5) * h
                    if cond(x, y, z): s += f(x, y, z)
        return s * h ** 3
    okk("CIII02 Teorema 1: células de abertura 0,5 rad: de 3 a 4 mede 1,75 = 3,5·1·0,5; de 1 a 2 mede 0,75 = 1,5·1·0,5", perto(0.5 * 16 / 2 - 0.5 * 9 / 2, 1.75) and perto(3.5 * 0.5, 1.75) and perto(0.5 * 4 / 2 - 0.5 / 2, 0.75) and perto(1.5 * 0.5, 0.75))
    for Rg in [1, 2, 3, 4]:
        okk(f"CIII02 integral de x² + y² no disco de raio {Rg}: {Rg ** 4 / 2}π (grade cartesiana)", abs(cart(lambda x, y: x * x + y * y, lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - Rg ** 4 / 2 * pi) < 0.01 * Rg ** 4 / 2 * pi)
        okk(f"CIII02 integral de (x² + y²)² no disco de raio {Rg}: {Rg ** 6 / 3:.4f}π", abs(cart(lambda x, y: (x * x + y * y) ** 2, lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - Rg ** 6 / 3 * pi) < 0.012 * Rg ** 6 / 3 * pi)
    for Rg in [3, 6, 9]:
        okk(f"CIII02 integral de √(x² + y²) no disco de raio {Rg}: {2 * Rg ** 3 // 3}π", abs(cart(lambda x, y: sqrt(x * x + y * y), lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - 2 * Rg ** 3 / 3 * pi) < 0.01 * 2 * Rg ** 3 / 3 * pi)
        okk(f"CIII02 integral de y no semidisco de raio {Rg}: {2 * Rg ** 3 // 3}; baricentro em 4R/(3π)", abs(cart(lambda x, y: y, lambda x, y: x * x + y * y <= Rg * Rg and y >= 0, Rg + 0.1) - 2 * Rg ** 3 / 3) < 0.01 * 2 * Rg ** 3 / 3 and perto((2 * Rg ** 3 / 3) / (pi * Rg * Rg / 2), 4 * Rg / (3 * pi)))
    for r1, r2 in [(1, 4), (2, 3), (1, 2), (3, 7)]:
        okk(f"CIII02 integral de 1/√(x² + y²) na coroa de {r1} a {r2}: {2 * (r2 - r1)}π", abs(cart(lambda x, y: 1 / sqrt(x * x + y * y), lambda x, y: r1 * r1 <= x * x + y * y <= r2 * r2, r2 + 0.1) - 2 * (r2 - r1) * pi) < 0.01 * 2 * (r2 - r1) * pi)
    for r1, r2, n0, d0 in [(1, 3, 1, 2), (0, 2, 1, 3), (2, 5, 2, 3), (1, 4, 1, 4), (0, 3, 1, 1)]:
        ang = n0 / d0 * pi; k = n0 / d0 * (r2 * r2 - r1 * r1) / 2
        def dentro(x, y):
            t = atan2(y, x)
            if t < 0: t += 2 * pi
            return r1 * r1 <= x * x + y * y <= r2 * r2 and t <= ang
        okk(f"CIII02 área do setor de coroa de {r1} a {r2}, abertura {n0}π/{d0}: {k:.4f}π", abs(cart(lambda x, y: 1, dentro, r2 + 0.1) - k * pi) < 0.012 * k * pi)
    for a, b in [(3, 2), (4, 3), (5, 2), (4, 1), (7, 6)]:
        okk(f"CIII02 área da elipse de semieixos {a} e {b}: {a * b}π", abs(cart(lambda x, y: 1, lambda x, y: x * x / (a * a) + y * y / (b * b) <= 1, max(a, b) + 0.1) - a * b * pi) < 0.01 * a * b * pi)
    # jacobiano linear: área da imagem do quadrado unitário (fórmula dos cadarços)
    def cad(ps): return abs(sum(ps[i][0] * ps[(i + 1) % len(ps)][1] - ps[(i + 1) % len(ps)][0] * ps[i][1] for i in range(len(ps)))) / 2
    for a, b, c, d in [(2, 1, 1, 3), (3, -2, 2, 4), (-3, 2, 4, 2), (2, 0, -3, 4), (4, 3, 2, -2)]:
        im = [(a * u + b * v, c * u + d * v) for u, v in [(0, 0), (1, 0), (1, 1), (0, 1)]]
        okk(f"CIII02 jacobiano de x = {a}u + {b}v, y = {c}u + {d}v: |{a * d - b * c}| = área da imagem do quadrado unitário", perto(cad(im), abs(a * d - b * c)))
    okk("CIII02 Teorema 2: o quadrado unitário vai em (0;0), (2;1), (3;4), (1;3), de área 5", [(2 * u + v, u + 3 * v) for u, v in [(0, 0), (1, 0), (1, 1), (0, 1)]] == [(0, 0), (2, 1), (3, 4), (1, 3)] and perto(cad([(0, 0), (2, 1), (3, 4), (1, 3)]), 5))
    # jacobiano das polares por diferenças finitas
    for r, t in [(1, 0.3), (2.5, 1.2), (4, 5)]:
        h = 1e-6; xr = (cos(t) * (r + h) - cos(t) * (r - h)) / (2 * h); yr = (sin(t) * (r + h) - sin(t) * (r - h)) / (2 * h); xt = r * (cos(t + h) - cos(t - h)) / (2 * h); yt = r * (sin(t + h) - sin(t - h)) / (2 * h)
        okk(f"CIII02 jacobiano das polares em r = {r}, θ = {t}: {r} (derivadas por diferenças)", perto(xr * yt - xt * yr, r, 1e-6))
    for Rg in [1, 2, 3]:
        okk(f"CIII02 volume sob z = {Rg * Rg} − x² − y²: {Rg ** 4 / 2}π (grade)", abs(cart(lambda x, y: Rg * Rg - x * x - y * y, lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - Rg ** 4 / 2 * pi) < 0.01 * Rg ** 4 / 2 * pi)
        okk(f"CIII02 volume da esfera de raio {Rg}: {4 * Rg ** 3 / 3:.4f}π (grade 3D) e massa com densidade ρ: {Rg ** 4}π", abs(cart3(lambda x, y, z: 1, lambda x, y, z: x * x + y * y + z * z <= Rg * Rg, Rg + 0.05) - 4 * Rg ** 3 / 3 * pi) < 0.02 * 4 * Rg ** 3 / 3 * pi and abs(cart3(lambda x, y, z: sqrt(x * x + y * y + z * z), lambda x, y, z: x * x + y * y + z * z <= Rg * Rg, Rg + 0.05) - Rg ** 4 * pi) < 0.02 * Rg ** 4 * pi)
    for fg, fat in [(60, 1 / 3), (90, 2 / 3), (120, 1)]:
        Rg = 3; c0 = cos(radians(fg))
        okk(f"CIII02 bola de raio 3 dentro do cone φ ≤ {fg}°: {fat * 27:.0f}π (grade 3D, condição z ≥ ρ cos φ0)", abs(cart3(lambda x, y, z: 1, lambda x, y, z: x * x + y * y + z * z <= 9 and z >= c0 * sqrt(x * x + y * y + z * z), 3.05) - fat * 27 * pi) < 0.02 * fat * 27 * pi)
    for Rg, h in [(2, 3), (1, 5), (3, 2)]:
        okk(f"CIII02 integral de x² + y² no cilindro de raio {Rg} e altura {h}: {h * Rg ** 4 / 2}π", abs(h * cart(lambda x, y: x * x + y * y, lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - h * Rg ** 4 / 2 * pi) < 0.01 * h * Rg ** 4 / 2 * pi)
    for Rg in [0.5, 1, 1.5, 2]:
        okk(f"CIII02 integral de e^(−x²−y²) no disco de raio {Rg}: π(1 − e^(−{Rg * Rg})) = {pi * (1 - exp(-Rg * Rg)):.4f}", abs(cart(lambda x, y: exp(-x * x - y * y), lambda x, y: x * x + y * y <= Rg * Rg, Rg + 0.1) - pi * (1 - exp(-Rg * Rg))) < 0.01)
    okk("CIII02 Teorema 4: integral de e^(−x²) de −8 a 8 = √π (Simpson)", perto(simpson(lambda x: exp(-x * x), -8, 8, 4000), sqrt(pi), 1e-9))
    okk("CIII02 chefão (e): elipsoide de semieixos 3, 2, 1: 4π·6/3 = 8π (grade 3D)", abs(cart3(lambda x, y, z: 1, lambda x, y, z: x * x / 9 + y * y / 4 + z * z <= 1, 3.05, 120) - 8 * pi) < 0.02 * 8 * pi)
    for ro, fi, v in [(4, 60, 2), (6, 120, -3), (10, 60, 5), (2, 180, -2), (8, 90, 0), (5, 0, 5)]:
        okk(f"CIII02 esféricas: ρ = {ro}, φ = {fi}°: z = {v}", abs(ro * cos(radians(fi)) - v) < 1e-9)
    for r, g, q, v in [(4, 60, 0, 2), (6, 30, 1, 3), (2, 90, 1, 2), (8, 120, 0, -4), (6, 150, 1, 3), (4, 180, 0, -4), (10, 210, 1, -5), (2, 300, 0, 1), (8, 240, 0, -4), (6, 270, 1, -6)]:
        okk(f"CIII02 polares: r = {r}, θ = {g}°: {'y' if q else 'x'} = {v}", abs(r * (sin(radians(g)) if q else cos(radians(g))) - v) < 1e-9)
_ciii02()

# ---------- CIII03 ----------
def _ciii03():
    h = 1e-5
    def dx(f, x, y): return (f(x + h, y) - f(x - h, y)) / (2 * h)
    def dy(f, x, y): return (f(x, y + h) - f(x, y - h)) / (2 * h)
    def fluxo(P, Q, x0, x1, y0, y1, n=2000):
        s = 0.0
        for i in range(n):
            y = y0 + (i + 0.5) * (y1 - y0) / n; x = x0 + (i + 0.5) * (x1 - x0) / n
            s += (P(x1, y) - P(x0, y)) * (y1 - y0) / n + (Q(x, y1) - Q(x, y0)) * (x1 - x0) / n
        return s
    def circ(P, Q, x0, x1, y0, y1, n=2000):
        s = 0.0
        for i in range(n):
            y = y0 + (i + 0.5) * (y1 - y0) / n; x = x0 + (i + 0.5) * (x1 - x0) / n
            s += (P(x, y0) - P(x, y1)) * (x1 - x0) / n + (Q(x1, y) - Q(x0, y)) * (y1 - y0) / n
        return s
    # Teorema 1
    f = lambda x, y: x * x + y * y
    def dd(f, x, y, u): return (f(x + h * u[0], y + h * u[1]) - f(x - h * u[0], y - h * u[1])) / (2 * h)
    okk("CIII03 Teorema 1: f = x² + y² em (1,5; 2): gradiente (3; 4); taxas 3, 4, 5 e 0 nas direções (1;0), (0;1), (0,6;0,8) e (0,8;−0,6)", perto(dx(f, 1.5, 2), 3, 1e-6) and perto(dy(f, 1.5, 2), 4, 1e-6) and perto(dd(f, 1.5, 2, (1, 0)), 3, 1e-6) and perto(dd(f, 1.5, 2, (0, 1)), 4, 1e-6) and perto(dd(f, 1.5, 2, (0.6, 0.8)), 5, 1e-6) and abs(dd(f, 1.5, 2, (0.8, -0.6))) < 1e-6)
    mx = max(dd(f, 1.5, 2, (cos(radians(g / 10)), sin(radians(g / 10)))) for g in range(3600))
    okk("CIII03 Teorema 1: varrendo 3600 direções, a maior taxa é 5 = |gradiente|", abs(mx - 5) < 1e-5)
    # Teoremas 2 e 3 com números
    okk("CIII03 Teorema 2: F = (3x; 2y) no quadrado [1;2]²: lados 6, −3, 4, −2; fluxo 5 = div", perto(fluxo(lambda x, y: 3 * x, lambda x, y: 2 * y, 1, 2, 1, 2), 5) and 6 - 3 + 4 - 2 == 5)
    okk("CIII03 Teorema 3: F = (−2y; 3x) no quadrado [1;2]²: contribuições −2, 6, 4, −3; circulação 5 = rot", perto(circ(lambda x, y: -2 * y, lambda x, y: 3 * x, 1, 2, 1, 2), 5) and -2 + 6 + 4 - 3 == 5)
    okk("CIII03 Teorema 4: f = x²y: rotacional do gradiente (2xy; x²) é zero em 4 pontos", all(abs(dx(lambda x, y: x * x, x, y) - dy(lambda x, y: 2 * x * y, x, y)) < 1e-6 for x, y in [(1, 2), (-2, 3), (0.5, -1), (3, 3)]))
    # exemplos
    for a, b, x0, y0, u1, u2 in [(2, 3, 2, 3, 3, 4), (4, 2, 3, 2, 4, 3), (3, 3, 2, 2, 3, 4)]:
        f = lambda x, y: a * x * x + b * y * y; g = (2 * a * x0, 2 * b * y0)
        okk(f"CIII03 exemplo 1: f = {a}x² + {b}y² em ({x0}; {y0}): gradiente {g}, derivada na direção ({u1}/5; {u2}/5) = {(g[0] * u1 + g[1] * u2) / 5}", perto(dx(f, x0, y0), g[0], 1e-6) and perto(dy(f, x0, y0), g[1], 1e-6) and perto(dd(f, x0, y0, (u1 / 5, u2 / 5)), (g[0] * u1 + g[1] * u2) / 5, 1e-6))
    for a, b, x0, y0 in [(2, 3, 2, 3), (4, 2, 3, 2), (3, 4, 2, 2)]:
        P = lambda x, y: a * x * x * y; Q = lambda x, y: b * x * y * y; e = 0.01
        okk(f"CIII03 exemplo 2: F = ({a}x²y; {b}xy²) em ({x0}; {y0}): div {2 * (a + b) * x0 * y0}, rot {b * y0 * y0 - a * x0 * x0} (derivadas e fluxo/circulação num quadradinho)", perto(dx(P, x0, y0) + dy(Q, x0, y0), 2 * (a + b) * x0 * y0, 1e-6) and perto(dx(Q, x0, y0) - dy(P, x0, y0), b * y0 * y0 - a * x0 * x0, 1e-6) and abs(fluxo(P, Q, x0 - e, x0 + e, y0 - e, y0 + e, 400) / (4 * e * e) - 2 * (a + b) * x0 * y0) < 1e-3 * 2 * (a + b) * x0 * y0 and abs(circ(P, Q, x0 - e, x0 + e, y0 - e, y0 + e, 400) / (4 * e * e) - (b * y0 * y0 - a * x0 * x0)) < 0.01)
    # rotacional 3D por diferenças
    def rot3(F, p):
        def d(i, j):  # derivada da componente i em relação à variável j
            a = list(p); b = list(p); a[j] += h; b[j] -= h
            return (F(*a)[i] - F(*b)[i]) / (2 * h)
        return (d(2, 1) - d(1, 2), d(0, 2) - d(2, 0), d(1, 0) - d(0, 1))
    def div3(F, p):
        s = 0
        for j in range(3):
            a = list(p); b = list(p); a[j] += h; b[j] -= h
            s += (F(*a)[j] - F(*b)[j]) / (2 * h)
        return s
    for a, b, c in [(2, 3, 4), (5, 2, 3)]:
        Fc = lambda x, y, z: (-a * y, b * x, c * z)
        okk(f"CIII03 exemplo 3: F = (−{a}y; {b}x; {c}z): rot (0; 0; {a + b}), div {c}", all(perto(u, v, 1e-6) for u, v in zip(rot3(Fc, (1.3, -0.7, 2)), (0, 0, a + b))) and perto(div3(Fc, (1.3, -0.7, 2)), c, 1e-6))
    for a, b, c in [(1, 4, 2), (3, 2, 5)]:
        Fc = lambda x, y, z: (a * y * z, b * x * z, c * x * y); x, y, z = 1.5, -2, 3
        okk(f"CIII03 ex. 9: F = ({a}yz; {b}xz; {c}xy): rot = (({c}−{b})x; ({a}−{c})y; ({b}−{a})z)", all(perto(u, v, 1e-5) for u, v in zip(rot3(Fc, (x, y, z)), ((c - b) * x, (a - c) * y, (b - a) * z))))
        Gc = lambda x, y, z: (a * x * y, b * y * z, c * z * x)
        okk(f"CIII03 ex. 8: F = ({a}xy; {b}yz; {c}zx): div = {a}y + {b}z + {c}x", perto(div3(Gc, (x, y, z)), a * y + b * z + c * x, 1e-6))
    # identidades em funções de teste
    ft = lambda x, y, z: sin(x * y) + x * z * z + exp(y) * z
    grad = lambda x, y, z: ((ft(x + h, y, z) - ft(x - h, y, z)) / (2 * h), (ft(x, y + h, z) - ft(x, y - h, z)) / (2 * h), (ft(x, y, z + h) - ft(x, y, z - h)) / (2 * h))
    okk("CIII03 identidade: rot(grad f) = 0 para f = sen(xy) + xz² + e^y·z (diferenças de diferenças)", all(abs(u) < 1e-4 for u in rot3(grad, (0.4, 0.7, -0.3))))
    Ft = lambda x, y, z: (x * y * z + sin(z), x * x * z - cos(y * z), exp(x) * y + z * z * x)
    rotF = lambda x, y, z: rot3(Ft, (x, y, z))
    okk("CIII03 identidade: div(rot F) = 0 para um campo de teste", abs(div3(rotF, (0.4, 0.7, -0.3))) < 1e-4)
    # campo do chefão
    P = lambda x, y: -y / (x * x + y * y); Q = lambda x, y: x / (x * x + y * y)
    okk("CIII03 chefão (c): (−y; x)/(x² + y²) tem rotacional zero em 4 pontos e circulação 2π em circunferências de raio 0,5, 1 e 3", all(abs(dx(Q, x, y) - dy(P, x, y)) < 1e-6 for x, y in [(1, 2), (-2, 0.5), (0.3, -1), (3, 3)]) and all(perto(sum((P(Rg * cos(t), Rg * sin(t)) * (-Rg * sin(t)) + Q(Rg * cos(t), Rg * sin(t)) * (Rg * cos(t))) * 2 * pi / 2000 for t in [(i + 0.5) * 2 * pi / 2000 for i in range(2000)]), 2 * pi) for Rg in [0.5, 1, 3]))
    lf = lambda x, y: log(sqrt(x * x + y * y)); k = 1e-3
    okk("CIII03 chefão (d): laplaciano de ln r é zero em 3 pontos (diferenças segundas)", all(abs((lf(x + k, y) + lf(x - k, y) + lf(x, y + k) + lf(x, y - k) - 4 * lf(x, y)) / (k * k)) < 1e-5 for x, y in [(1, 2), (-2, 0.5), (3, 3)]))
    # exercícios de fluxo e circulação
    for a, b, c, L in [(3, 2, 1, 2), (4, 1, 3, 4), (1, 1, 2, 2)]:
        okk(f"CIII03 ex. 13: fluxo de ({a}x + {c}y; {c}x + {b}y) no quadrado de lado {L}: {(a + b) * L * L}", perto(fluxo(lambda x, y: a * x + c * y, lambda x, y: c * x + b * y, -L / 2, L / 2, -L / 2, L / 2), (a + b) * L * L))
    for a, b, Rg in [(1, 3, 2), (4, 2, 3), (2, 2, 1)]:
        okk(f"CIII03 ex. 14: circulação de (−{a}y; {b}x) na circunferência de raio {Rg}: {(a + b) * Rg * Rg}π", perto(sum(((-a * Rg * sin(t)) * (-Rg * sin(t)) + (b * Rg * cos(t)) * (Rg * cos(t))) * 2 * pi / 2000 for t in [(i + 0.5) * 2 * pi / 2000 for i in range(2000)]), (a + b) * Rg * Rg * pi))
    for x0, y0 in [(1, 2), (-3, 1), (2, 3)]:
        okk(f"CIII03 ex. 15: div de (x² + y²)(x; y) em ({x0}; {y0}): {4 * (x0 * x0 + y0 * y0)}", perto(dx(lambda x, y: (x * x + y * y) * x, x0, y0) + dy(lambda x, y: (x * x + y * y) * y, x0, y0), 4 * (x0 * x0 + y0 * y0), 1e-6))
    for a, b, c, x0, y0 in [(1, 2, 3, 2, 1), (3, 1, 4, 3, 2)]:
        pot = lambda x, y: a * x * x + c * x * y + b * y * y
        okk(f"CIII03 ex. 11: ({2 * a}x + {c}y; {c}x + {2 * b}y) é o gradiente de {a}x² + {c}xy + {b}y²; f({x0}; {y0}) = {pot(x0, y0)}", perto(dx(pot, x0, y0), 2 * a * x0 + c * y0, 1e-6) and perto(dy(pot, x0, y0), c * x0 + 2 * b * y0, 1e-6))
    okk("CIII03 ex. 10: (kxy + b; ax²) com k = 2a é o gradiente de ax²y + bx (a = 3, b = 2)", perto(dx(lambda x, y: 3 * x * x * y + 2 * x, 1.2, 0.7), 6 * 1.2 * 0.7 + 2, 1e-6) and perto(dy(lambda x, y: 3 * x * x * y + 2 * x, 1.2, 0.7), 3 * 1.44, 1e-6))
    for nome, P, Q, dv, rt in [("(x; y)", lambda x, y: x, lambda x, y: y, 2, 0), ("(−y; x)", lambda x, y: -y, lambda x, y: x, 0, 2), ("(x; −y)", lambda x, y: x, lambda x, y: -y, 0, 0), ("(x − y; x + y)", lambda x, y: x - y, lambda x, y: x + y, 2, 2), ("(y; 0)", lambda x, y: y, lambda x, y: 0, 0, -1)]:
        okk(f"CIII03 campo {nome}: div {dv} e rot {rt} (derivadas e quadradinho)", perto(dx(P, 0.7, -1.2) + dy(Q, 0.7, -1.2), dv, 1e-6) and perto(dx(Q, 0.7, -1.2) - dy(P, 0.7, -1.2), rt, 1e-6) and perto(fluxo(P, Q, 0.2, 1.2, -1.7, -0.7, 200), dv) and perto(circ(P, Q, 0.2, 1.2, -1.7, -0.7, 200), rt))
_ciii03()

# ---------- CIII04 ----------
def _ciii04():
    # integral de linha como soma de F(ponto médio)·Δr numa poligonal fina; não usa a derivada do caminho
    def lin(P, Q, r, t0=0.0, t1=1.0, n=4000):
        s = 0.0; ant = r(t0)
        for i in range(1, n + 1):
            q = r(t0 + (t1 - t0) * i / n); xm, ym = (ant[0] + q[0]) / 2, (ant[1] + q[1]) / 2
            s += P(xm, ym) * (q[0] - ant[0]) + Q(xm, ym) * (q[1] - ant[1]); ant = q
        return s
    def esc(f, r, t0=0.0, t1=1.0, n=4000):
        s = 0.0; ant = r(t0)
        for i in range(1, n + 1):
            q = r(t0 + (t1 - t0) * i / n)
            s += f(*[(a + b) / 2 for a, b in zip(ant, q)]) * norma(tuple(a - b for a, b in zip(q, ant))); ant = q
        return s
    seg = lambda A, B: (lambda t: (A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])))
    def tres(P, Q, A, B):
        """a mesma integral por três caminhos: reta, em L e por um arco"""
        d = (B[0] - A[0], B[1] - A[1]); w = (-0.35 * d[1], 0.35 * d[0])
        return [lin(P, Q, seg(A, B)), lin(P, Q, seg(A, (B[0], A[1]))) + lin(P, Q, seg((B[0], A[1]), B)), lin(P, Q, lambda t: (A[0] + t * d[0] + 4 * t * (1 - t) * w[0], A[1] + t * d[1] + 4 * t * (1 - t) * w[1]))]
    okk("CIII04 Teorema 1: F = (y; x) de (0;0) a (2;4): pela parábola 8, pela reta 8, e f = xy dá 8", perto(lin(lambda x, y: y, lambda x, y: x, lambda t: (2 * t, 4 * t * t)), 8, 1e-6) and perto(lin(lambda x, y: y, lambda x, y: x, seg((0, 0), (2, 4))), 8))
    for a, b, c in [(2, 3, 3), (4, 2, 2), (3, 3, 3)]:
        okk(f"CIII04 exemplo 1: F = ({a}y; {b}x) pela parábola até ({c}; {c * c}): {(a + 2 * b) * c ** 3 / 3:.4f}", perto(lin(lambda x, y: a * y, lambda x, y: b * x, lambda t: (c * t, c * c * t * t)), (a + 2 * b) * c ** 3 / 3, 1e-6))
    for a, b, A, B in [(2, 3, (2, 2), (3, 4)), (3, 5, (2, 3), (3, 5))]:
        f = lambda x, y: a * x * x * y + b * y; ws = tres(lambda x, y: 2 * a * x * y, lambda x, y: a * x * x + b, A, B)
        okk(f"CIII04 exemplo 2: F = ({2 * a}xy; {a}x² + {b}) de {A} a {B}: três caminhos dão f(B) − f(A) = {f(*B) - f(*A)}", all(perto(w, f(*B) - f(*A), 1e-5) for w in ws))
    for Rg, k in [(3, 2), (4, 5), (2, 3)]:
        okk(f"CIII04 exemplo 3: arame semicircular de raio {Rg}, densidade {k}y: massa {2 * k * Rg * Rg}", perto(esc(lambda x, y: k * y, lambda t: (Rg * cos(t), Rg * sin(t)), 0, pi), 2 * k * Rg * Rg, 1e-6))
    okk("CIII04 Teorema 3: (2xy; x² + 3) é o gradiente de x²y + 3y (derivadas por diferenças)", all(perto((lambda f: (f(x + 1e-5, y) - f(x - 1e-5, y)) / 2e-5)(lambda x, y: x * x * y + 3 * y), 2 * x * y, 1e-6) and perto((lambda f: (f(x, y + 1e-5) - f(x, y - 1e-5)) / 2e-5)(lambda x, y: x * x * y + 3 * y), x * x + 3, 1e-6) for x, y in [(1, 2), (-2, 0.5), (3, -1)]))
    # chute e chefão (d)
    for nome, P, Q, k in [("(−y; x)", lambda x, y: -y, lambda x, y: x, 1), ("(−y; x)/(x² + y²)", lambda x, y: -y / (x * x + y * y), lambda x, y: x / (x * x + y * y), 1)]:
        okk(f"CIII04 {nome} de (1;0) a (−1;0): π por cima e −π por baixo", perto(lin(P, Q, lambda t: (cos(t), sin(t)), 0, pi), pi, 1e-6) and perto(lin(P, Q, lambda t: (cos(t), sin(t)), 0, -pi), -pi, 1e-6))
    # exercícios
    okk("CIII04 ex. 1: campo constante (3; 2) de (−2;−1) a (3;2): 21", perto(lin(lambda x, y: 3, lambda x, y: 2, seg((-2, -1), (3, 2))), 21))
    for x0, y0 in [(3, 2), (4, 3)]:
        okk(f"CIII04 ex. 2: (y; x) da origem a ({x0}; {y0}): {x0 * y0}", perto(lin(lambda x, y: y, lambda x, y: x, seg((0, 0), (x0, y0))), x0 * y0))
    for a, c in [(3, 2), (9, 3), (6, 1)]:
        okk(f"CIII04 ex. 3: ({a}y; 0) pela parábola até x = {c}: {a * c ** 3 / 3}", perto(lin(lambda x, y: a * y, lambda x, y: 0, lambda t: (c * t, c * c * t * t)), a * c ** 3 / 3, 1e-6))
    for A, B in [((1, 1), (3, 2)), ((-2, 1), (4, 3))]:
        okk(f"CIII04 ex. 4: (x; y) de {A} a {B}: três caminhos dão {(B[0] ** 2 + B[1] ** 2 - A[0] ** 2 - A[1] ** 2) / 2}", all(perto(w, (B[0] ** 2 + B[1] ** 2 - A[0] ** 2 - A[1] ** 2) / 2, 1e-5) for w in tres(lambda x, y: x, lambda x, y: y, A, B)))
    for Rg, a in [(2, 1), (3, 2)]:
        okk(f"CIII04 ex. 5: circulação de (−{a}y; {a}x) no raio {Rg}: {2 * a * Rg * Rg}π", perto(lin(lambda x, y: -a * y, lambda x, y: a * x, lambda t: (Rg * cos(t), Rg * sin(t)), 0, 2 * pi), 2 * a * Rg * Rg * pi, 1e-6))
    # ex. 6: conservativos (três caminhos iguais) e não conservativos (diferentes)
    for nome, P, Q in [("(2xy; x²)", lambda x, y: 2 * x * y, lambda x, y: x * x), ("(y; x)", lambda x, y: y, lambda x, y: x), ("(2x; 3y²)", lambda x, y: 2 * x, lambda x, y: 3 * y * y), ("(y²; 2xy)", lambda x, y: y * y, lambda x, y: 2 * x * y)]:
        ws = tres(P, Q, (-1, 0.5), (2, 3)); okk(f"CIII04 ex. 6: {nome} é conservativo (três caminhos iguais)", max(ws) - min(ws) < 1e-5)
    for nome, P, Q in [("(−y; x)", lambda x, y: -y, lambda x, y: x), ("(y; 0)", lambda x, y: y, lambda x, y: 0), ("(x²; xy)", lambda x, y: x * x, lambda x, y: x * y), ("(y²; x)", lambda x, y: y * y, lambda x, y: x), ("(xy; xy)", lambda x, y: x * y, lambda x, y: x * y), ("(0; x²)", lambda x, y: 0, lambda x, y: x * x)]:
        ws = tres(P, Q, (-1, 0.5), (2, 3)); okk(f"CIII04 ex. 6: {nome} não é conservativo (caminhos diferentes)", max(ws) - min(ws) > 0.1)
    for a, b, c, k in [(3, 4, 5, 2), (5, 12, 13, 3)]:
        okk(f"CIII04 ex. 7: arame da origem a ({a}; {b}), densidade {k}x: {k * a * c / 2}", perto(esc(lambda x, y: k * x, seg((0, 0), (a, b))), k * a * c / 2))
    okk("CIII04 ex. 8: (2xy; x²) de (1;2) a (3;1): 7", all(perto(w, 7, 1e-5) for w in tres(lambda x, y: 2 * x * y, lambda x, y: x * x, (1, 2), (3, 1))))
    okk("CIII04 ex. 9: peso (0; −5) de y = 1 a y = 4 por uma trilha ondulada: −15", perto(lin(lambda x, y: 0, lambda x, y: -5, lambda t: (1 + 5 * t, 1 + 3 * t + 0.8 * sin(3 * pi * t))), -15, 1e-6))
    for Rg in [1, 3, 5]:
        okk(f"CIII04 ex. 10: integral de y ds na semicircunferência de raio {Rg}: {2 * Rg * Rg}", perto(esc(lambda x, y: y, lambda t: (Rg * cos(t), Rg * sin(t)), 0, pi), 2 * Rg * Rg, 1e-6))
    for c, x0, y0 in [(3, 2, 2), (5, 3, 1)]:
        okk(f"CIII04 ex. 11: (y²; 2xy + {c}) da origem a ({x0}; {y0}) por uma curva torta: {x0 * y0 * y0 + c * y0}", perto(lin(lambda x, y: y * y, lambda x, y: 2 * x * y + c, lambda t: (x0 * t + 1.2 * sin(2 * pi * t), y0 * t + 3 * sin(pi * t) * (1 - t)), n=8000), x0 * y0 * y0 + c * y0, 1e-5))
    for A, B in [((3, 1), (1, 2)), ((4, -2), (-3, 3))]:
        okk(f"CIII04 ex. 12: (−y; x) pelo segmento de {A} a {B}: {A[0] * B[1] - B[0] * A[1]}", perto(lin(lambda x, y: -y, lambda x, y: x, seg(A, B)), A[0] * B[1] - B[0] * A[1]))
    for c, d, a, b in [(1, 3, 4, 2), (4, 1, 2, 3)]:
        T = [(0, 0), (a, 0), (0, b)]
        okk(f"CIII04 ex. 13: circulação de ({c}y; {d}x) no triângulo de catetos {a} e {b}: {(d - c) * a * b / 2}", perto(sum(lin(lambda x, y: c * y, lambda x, y: d * x, seg(T[i], T[(i + 1) % 3])) for i in range(3)), (d - c) * a * b / 2))
    ws = tres(lambda x, y: 3 * y * y + x, lambda x, y: 6 * x * y, (-1, 0.5), (2, 3))
    okk("CIII04 ex. 14: (ky² + x; 6xy) com k = 3 é conservativo (três caminhos iguais) e com k = 2 não é", max(ws) - min(ws) < 1e-5 and (lambda w: max(w) - min(w) > 0.1)(tres(lambda x, y: 2 * y * y + x, lambda x, y: 6 * x * y, (-1, 0.5), (2, 3))))
    for a, b, c in [(3, 4, 5), (4, 3, 5), (6, 8, 10)]:
        okk(f"CIII04 ex. 15: hélice ({a}; {b}), densidade z: {2 * b * c}π²", perto(esc(lambda x, y, z: z, lambda t: (a * cos(t), a * sin(t), b * t), 0, 2 * pi), 2 * b * c * pi * pi, 1e-6))
    # chefão (c): potencial k/r e (e): potencial no espaço
    fk = lambda x, y: 2 / sqrt(x * x + y * y)
    okk("CIII04 chefão (c): gradiente de 2/r é −2(x; y)/r³, e a integral numa curva torta de r = 1 a r = 2,6 é 2/2,6 − 2/1", all(perto((fk(x + 1e-5, y) - fk(x - 1e-5, y)) / 2e-5, -2 * x / (x * x + y * y) ** 1.5, 1e-6) for x, y in [(1, 2), (-2, 0.5)]) and perto(lin(lambda x, y: -2 * x / (x * x + y * y) ** 1.5, lambda x, y: -2 * y / (x * x + y * y) ** 1.5, lambda t: ((1 + 1.6 * t) * cos(2.4 * t + 0.3), (1 + 1.6 * t) * sin(2.4 * t + 0.3))), 2 / 2.6 - 2, 1e-6))
    g = lambda x, y, z: x * x * y + x * z; hh = 1e-5; pt = (1.3, -0.7, 2.1)
    okk("CIII04 chefão (e): gradiente de x²y + xz é (2xy + z; x²; x)", perto((g(pt[0] + hh, pt[1], pt[2]) - g(pt[0] - hh, pt[1], pt[2])) / (2 * hh), 2 * pt[0] * pt[1] + pt[2], 1e-6) and perto((g(pt[0], pt[1] + hh, pt[2]) - g(pt[0], pt[1] - hh, pt[2])) / (2 * hh), pt[0] ** 2, 1e-6) and perto((g(pt[0], pt[1], pt[2] + hh) - g(pt[0], pt[1], pt[2] - hh)) / (2 * hh), pt[0], 1e-6))
_ciii04()

# ---------- CIII05 ----------
def _ciii05():
    def lin(P, Q, r, t0=0.0, t1=1.0, n=4000):
        s = 0.0; ant = r(t0)
        for i in range(1, n + 1):
            q = r(t0 + (t1 - t0) * i / n); xm, ym = (ant[0] + q[0]) / 2, (ant[1] + q[1]) / 2
            s += P(xm, ym) * (q[0] - ant[0]) + Q(xm, ym) * (q[1] - ant[1]); ant = q
        return s
    seg = lambda A, B: (lambda t: (A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])))
    def pol(P, Q, ps): return sum(lin(P, Q, seg(ps[i], ps[(i + 1) % len(ps)]), n=1500) for i in range(len(ps)))
    def cad(ps): return sum(ps[i][0] * ps[(i + 1) % len(ps)][1] - ps[(i + 1) % len(ps)][0] * ps[i][1] for i in range(len(ps))) / 2
    def dentro_tri(T):
        sg = 1 if cad(T) > 0 else -1
        def f(x, y): return all(sg * ((T[(i + 1) % 3][0] - T[i][0]) * (y - T[i][1]) - (T[(i + 1) % 3][1] - T[i][1]) * (x - T[i][0])) >= 0 for i in range(3))
        return f
    circ = lambda Rg: (lambda t: (Rg * cos(t), Rg * sin(t)))
    # Teorema 1 com números
    P = lambda x, y: x * y; Q = lambda x, y: x * x; Rt = [(0, 0), (2, 0), (2, 1), (0, 1)]
    okk("CIII05 Teorema 1: F = (xy; x²) no retângulo 2 × 1: lados 0, 4, −2, 0; circulação 2 = integral dupla de x", perto(pol(P, Q, Rt), 2, 1e-6) and perto(lin(P, Q, seg((2, 0), (2, 1))), 4) and perto(lin(P, Q, seg((2, 1), (0, 1))), -2, 1e-6) and perto(dupla(lambda x, y: x, 0, 2, 0, 1), 2))
    okk("CIII05 Teorema 2: integral de x dy no triângulo (0;0), (4;0), (0;3): 6 = área", perto(pol(lambda x, y: 0, lambda x, y: x, [(0, 0), (4, 0), (0, 3)]), 6))
    okk("CIII05 Teorema 3: fluxo de (3x; 2y) para fora do retângulo 2 × 1: 10; (−y; x) na coroa de 1 a 3: 16π", perto(pol(lambda x, y: -2 * y, lambda x, y: 3 * x, Rt), 10) and perto(lin(lambda x, y: -y, lambda x, y: x, circ(3), 0, 2 * pi) - lin(lambda x, y: -y, lambda x, y: x, circ(1), 0, 2 * pi), 16 * pi, 1e-6))
    okk("CIII05 chute: integral de x dy no quadrado unitário: 1", perto(pol(lambda x, y: 0, lambda x, y: x, [(0, 0), (1, 0), (1, 1), (0, 1)]), 1))
    # exemplo 1 e ex. 9: os dois lados do teorema num triângulo
    for a, b, c, d in [(4, 2, 2, 3), (2, 3, 3, 4), (4, 3, 2, 2)]:
        T = [(0, 0), (a, 0), (0, b)]; v = 2 * d * a * a * b / 6 - c * a * b / 2
        okk(f"CIII05 exemplo 1: ({c}y; {d}x²) no triângulo de catetos {a} e {b}: {v:.4f} pela integral de linha e pela dupla", perto(pol(lambda x, y: c * y, lambda x, y: d * x * x, T), v, 1e-6) and abs(dupla(lambda x, y: 2 * d * x - c, 0, a, 0, b, 600, dentro_tri(T)) - v) < 0.02 * (1 + abs(v)))
    for a, b in [(3, 1), (2, 4), (4, 3)]:
        T = [(0, 0), (a, 0), (0, b)]; v = a * b * (a - b) / 3
        okk(f"CIII05 ex. 9: (y²; x²) no triângulo de catetos {a} e {b}: {v:.4f} dos dois lados", perto(pol(lambda x, y: y * y, lambda x, y: x * x, T), v, 1e-6) and abs(dupla(lambda x, y: 2 * x - 2 * y, 0, a, 0, b, 600, dentro_tri(T)) - v) < 0.02 * (1 + abs(v)))
    for a, b in [(3, 2), (4, 3), (5, 2)]:
        el = lambda t: (a * cos(t), b * sin(t))
        okk(f"CIII05 exemplo 2: área da elipse {a} × {b} por ½∮(x dy − y dx) e por ∮ x dy: {a * b}π; no sentido horário, ∮ −y dx + x dy = −{2 * a * b}π", perto(lin(lambda x, y: -y / 2, lambda x, y: x / 2, el, 0, 2 * pi), a * b * pi, 1e-6) and perto(lin(lambda x, y: 0, lambda x, y: x, el, 0, 2 * pi), a * b * pi, 1e-6) and perto(lin(lambda x, y: -y, lambda x, y: x, lambda t: el(-t), 0, 2 * pi), -2 * a * b * pi, 1e-6))
    for a, b, Rg in [(3, 2, 2), (5, 4, 3)]:
        okk(f"CIII05 exemplo 3: fluxo de ({a}x; {b}y) para fora do disco de raio {Rg}: {(a + b) * Rg * Rg}π", perto(lin(lambda x, y: -b * y, lambda x, y: a * x, circ(Rg), 0, 2 * pi), (a + b) * Rg * Rg * pi, 1e-6))
    for a, b, c, d in [(3, 2, 1, 2), (5, 4, 3, 1)]:
        okk(f"CIII05 ex. 1: (−{c}y; {d}x) no retângulo {a} × {b}: {(c + d) * a * b}", perto(pol(lambda x, y: -c * y, lambda x, y: d * x, [(0, 0), (a, 0), (a, b), (0, b)]), (c + d) * a * b))
    for a, b in [(2, 3), (4, 1)]:
        okk(f"CIII05 ex. 2: (xy; x²) no retângulo {a} × {b}: {a * a * b / 2}", perto(pol(lambda x, y: x * y, lambda x, y: x * x, [(0, 0), (a, 0), (a, b), (0, b)]), a * a * b / 2, 1e-6))
    for a, b, Rg in [(1, 4, 2), (5, 2, 3)]:
        okk(f"CIII05 ex. 3: ({a}y; {b}x) no raio {Rg}: {(b - a) * Rg * Rg}π", perto(lin(lambda x, y: a * y, lambda x, y: b * x, circ(Rg), 0, 2 * pi), (b - a) * Rg * Rg * pi, 1e-6))
    for T in [[(1, 1), (5, 2), (2, 4)], [(-1, -2), (1, 0), (2, 2)], [(-3, 0), (4, -2), (-1, 3)]]:
        okk(f"CIII05 ex. 4: ∮ x dy no triângulo {T}: área {cad(T)} (cadarços), positiva", perto(pol(lambda x, y: 0, lambda x, y: x, T), cad(T)) and cad(T) > 0 and abs(dupla(lambda x, y: 1, -4, 6, -3, 5, 600, dentro_tri(T)) - cad(T)) < 0.03 * (1 + cad(T)))
    Q4 = [(0, 0), (4, 1), (5, 4), (1, 3)]
    okk("CIII05 ex. 5: quadrilátero (0;0), (4;1), (5;4), (1;3): área 11 pelos cadarços e pela integral de linha", perto(cad(Q4), 11) and perto(pol(lambda x, y: -y / 2, lambda x, y: x / 2, Q4), 11))
    # ex. 6: quais integrais dão a área (numa curva torta)
    cv = lambda t: (2.6 * cos(t) + 0.5 * cos(2 * t), 1.8 * sin(t) + 0.4 * sin(3 * t)); ar = lin(lambda x, y: 0, lambda x, y: x, cv, 0, 2 * pi)
    okk("CIII05 ex. 6: ∮ x dy = −∮ y dx = ½∮(x dy − y dx) = área (positiva); ∮ y dx = −área; ∮ x dx, ∮ y dy, ∮(x dy + y dx), ∮(x dx + y dy) = 0; ½∮ x dy = metade", ar > 1 and perto(-lin(lambda x, y: y, lambda x, y: 0, cv, 0, 2 * pi), ar, 1e-6) and perto(lin(lambda x, y: -y / 2, lambda x, y: x / 2, cv, 0, 2 * pi), ar, 1e-6) and all(abs(lin(Pq, Qq, cv, 0, 2 * pi)) < 1e-6 for Pq, Qq in [(lambda x, y: x, lambda x, y: 0), (lambda x, y: 0, lambda x, y: y), (lambda x, y: y, lambda x, y: x), (lambda x, y: x, lambda x, y: y)]))
    for a, b, L, H in [(2, 3, 3, 2), (5, 1, 4, 4)]:
        okk(f"CIII05 ex. 7: fluxo de ({a}x; {b}y) para fora do retângulo {L} × {H}: {(a + b) * L * H}", perto(pol(lambda x, y: -b * y, lambda x, y: a * x, [(0, 0), (L, 0), (L, H), (0, H)]), (a + b) * L * H))
    for Rg in [1, 2, 3]:
        okk(f"CIII05 ex. 8: fluxo de (x³; y³) para fora do disco de raio {Rg}: {3 * Rg ** 4 / 2}π", perto(lin(lambda x, y: -y ** 3, lambda x, y: x ** 3, circ(Rg), 0, 2 * pi, 8000), 3 * Rg ** 4 / 2 * pi, 1e-5))
    for c, Rg in [(3, 2), (5, 1)]:
        okk(f"CIII05 ex. 10: (2xy + {c}y; x²) no raio {Rg}: −{c * Rg * Rg}π", perto(lin(lambda x, y: 2 * x * y + c * y, lambda x, y: x * x, circ(Rg), 0, 2 * pi), -c * Rg * Rg * pi, 1e-6))
    for a, b, Rg in [(1, 3, 2), (4, 2, 3)]:
        okk(f"CIII05 ex. 11: (x³ − {a}y; {b}x + y³) no raio {Rg}: {(a + b) * Rg * Rg}π", perto(lin(lambda x, y: x ** 3 - a * y, lambda x, y: b * x + y ** 3, circ(Rg), 0, 2 * pi), (a + b) * Rg * Rg * pi, 1e-6))
    for Rg in [3, 6]:
        okk(f"CIII05 ex. 12: (0; xy) no contorno do semidisco de raio {Rg}: {2 * Rg ** 3 / 3}", perto(lin(lambda x, y: 0, lambda x, y: x * y, circ(Rg), 0, pi) + lin(lambda x, y: 0, lambda x, y: x * y, seg((-Rg, 0), (Rg, 0))), 2 * Rg ** 3 / 3, 1e-6))
    for r1, r2, c in [(1, 3, 2), (2, 4, 3)]:
        okk(f"CIII05 ex. 14: (−{c}y; {c}x) na coroa de {r1} a {r2}: {2 * c * (r2 * r2 - r1 * r1)}π", perto(lin(lambda x, y: -c * y, lambda x, y: c * x, circ(r2), 0, 2 * pi) + lin(lambda x, y: -c * y, lambda x, y: c * x, lambda t: circ(r1)(-t), 0, 2 * pi), 2 * c * (r2 * r2 - r1 * r1) * pi, 1e-6))
    for a in [1, 2, 4]:
        cic = lambda t: (a * (t - sin(t)), a * (1 - cos(t)))
        okk(f"CIII05 ex. 15: área sob um arco de cicloide de raio {a}: {3 * a * a}π (−∮ y dx, arco percorrido de 2π a 0)", perto(-lin(lambda x, y: y, lambda x, y: 0, lambda t: cic(2 * pi - t), 0, 2 * pi), 3 * a * a * pi, 1e-6))
    # chefão (d): circulação 2π numa curva torta em volta da origem; (e) fluxo do gradiente = integral do laplaciano
    Pc = lambda x, y: -y / (x * x + y * y); Qc = lambda x, y: x / (x * x + y * y)
    okk("CIII05 chefão (d): (−y; x)/(x² + y²) numa curva torta em volta da origem: 2π", perto(lin(Pc, Qc, lambda t: (2.7 * cos(t) + 0.4 * cos(2 * t), 2 * sin(t) + 0.5 * sin(2 * t)), 0, 2 * pi, 8000), 2 * pi, 1e-6))
    fx = lambda x, y: 3 * x * x * y + 2 * x; fy = lambda x, y: x ** 3 + 2 * y  # gradiente de x³y + x² + y²; laplaciano 6xy + 4
    okk("CIII05 chefão (e): fluxo do gradiente de x³y + x² + y² para fora do retângulo [0;2] × [0;1] = integral do laplaciano 6xy + 4 = 14", perto(pol(lambda x, y: -fy(x, y), lambda x, y: fx(x, y), Rt), 14, 1e-6) and perto(dupla(lambda x, y: 6 * x * y + 4, 0, 2, 0, 1), 14, 1e-5))
_ciii05()

# ---------- CIII06 ----------
def _ciii06():
    def cr(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
    def sb(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
    def malha(r, u0, u1, v0, v1, f=None, Fc=None, n=160):
        """superfície como malha de triângulos feita só com pontos: devolve (área ou soma de f·área, fluxo de Fc no sentido de r_u × r_v)"""
        ar = 0.0; fl = 0.0
        P = [[r(u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * j / n) for j in range(n + 1)] for i in range(n + 1)]
        for i in range(n):
            for j in range(n):
                for (a, b, c) in ((P[i][j], P[i + 1][j], P[i][j + 1]), (P[i + 1][j + 1], P[i][j + 1], P[i + 1][j])):
                    w = cr(sb(b, a), sb(c, a)); g = tuple((a[k] + b[k] + c[k]) / 3 for k in range(3))
                    ar += norma(w) / 2 * (f(*g) if f else 1)
                    if Fc: F = Fc(*g); fl += (F[0] * w[0] + F[1] * w[1] + F[2] * w[2]) / 2
        return ar, fl
    esf = lambda Rg: (lambda u, v: (Rg * sin(u) * cos(v), Rg * sin(u) * sin(v), Rg * cos(u)))
    cil = lambda Rg: (lambda u, v: (Rg * cos(v), Rg * sin(v), u))
    T = 3e-3
    okk("CIII06 Teorema 1: plano z = 2x + 2y: |(1;0;2) × (0;1;2)| = |(−2;−2;1)| = 3, e o quadrado unitário vira área 3", cr((1, 0, 2), (0, 1, 2)) == (-2, -2, 1) and perto(malha(lambda u, v: (u, v, 2 * u + 2 * v), 0, 1, 0, 1, n=20)[0], 3))
    for a, b, n in [(2, 2, 3), (4, 8, 9), (8, 4, 9), (12, 12, 17), (6, 18, 19)]:
        okk(f"CIII06 fator do plano z = {a}x + {b}y: {n}; área sobre o retângulo 3 × 2: {6 * n}", a * a + b * b + 1 == n * n and perto(malha(lambda u, v: (u, v, a * u + b * v), 0, 3, 0, 2, n=20)[0], 6 * n))
    for Rg, h in [(2, 5), (1, 3)]:
        okk(f"CIII06 ex. 3: lateral do cilindro {Rg} × {h}: {2 * Rg * h}π (malha)", perto(malha(cil(Rg), 0, h, 0, 2 * pi)[0], 2 * Rg * h * pi, T))
        okk(f"CIII06 ex. 14: massa da casca cilíndrica {Rg} × {h} com densidade z: {Rg * h * h}π", perto(malha(cil(Rg), 0, h, 0, 2 * pi, f=lambda x, y, z: z)[0], Rg * h * h * pi, T))
        okk(f"CIII06 ex. 15: fluxo de (x; y; 0) para fora da lateral do cilindro {Rg} × {h}: {2 * Rg * Rg * h}π", perto(abs(malha(cil(Rg), 0, h, 0, 2 * pi, Fc=lambda x, y, z: (x, y, 0))[1]), 2 * Rg * Rg * h * pi, T))
    for Rg in [1, 2, 3]:
        ar, fl = malha(esf(Rg), 0, pi, 0, 2 * pi, Fc=lambda x, y, z: (x, y, z))
        okk(f"CIII06 esfera de raio {Rg}: área {4 * Rg * Rg}π e fluxo de (x; y; z) para fora {4 * Rg ** 3}π (malha; r_φ × r_θ aponta para fora)", perto(ar, 4 * Rg * Rg * pi, T) and perto(fl, 4 * Rg ** 3 * pi, T))
        s, fz = malha(esf(Rg), 0, pi / 2, 0, 2 * pi, f=lambda x, y, z: z, Fc=lambda x, y, z: (0, 0, z))
        okk(f"CIII06 hemisfério de raio {Rg}: ∬ z dS = {Rg ** 3}π e fluxo de (0; 0; z) = {2 * Rg ** 3 / 3:.4f}π", perto(s, Rg ** 3 * pi, T) and perto(fz, 2 * Rg ** 3 / 3 * pi, T))
        for fi, k in [(60, 1), (90, 2), (120, 3)]:
            okk(f"CIII06 ex. 5: calota de raio {Rg} até φ = {fi}°: {k * Rg * Rg}π", perto(malha(esf(Rg), 0, radians(fi), 0, 2 * pi)[0], k * Rg * Rg * pi, T))
        Fq = lambda x, y, z: tuple(c / (x * x + y * y + z * z) ** 1.5 for c in (x, y, z))
        okk(f"CIII06 chefão (d): fluxo de r/|r|³ pela esfera de raio {Rg}: 4π", perto(malha(esf(Rg), 0, pi, 0, 2 * pi, Fc=Fq)[1], 4 * pi, T))
    okk("CIII06 Teorema 2: hemisfério de raio 2: ∬ z dS = 8π; área 8π; altura média 1", perto(malha(esf(2), 0, pi / 2, 0, 2 * pi, f=lambda x, y, z: z)[0], 8 * pi, T) and perto(malha(esf(2), 0, pi / 2, 0, 2 * pi)[0], 8 * pi, T))
    okk("CIII06 Teorema 3: fluxo de (1; 2; 9) pelo plano z = 2x + 2y sobre o quadrado unitário: 3", perto(malha(lambda u, v: (u, v, 2 * u + 2 * v), 0, 1, 0, 1, Fc=lambda x, y, z: (1, 2, 9), n=20)[1], 3))
    for a, b, c, L, H in [(1, 2, 9, 2, 3), (3, 3, 4, 4, 1)]:
        okk(f"CIII06 ex. 9: fluxo de ({a}; {b}; {c}) pelo plano z = 2x + 2y sobre {L} × {H}: {(c - 2 * a - 2 * b) * L * H}", perto(malha(lambda u, v: (u, v, 2 * u + 2 * v), 0, L, 0, H, Fc=lambda x, y, z: (a, b, c), n=20)[1], (c - 2 * a - 2 * b) * L * H))
    okk("CIII06 chute: fluxo de (0; 0; 1) por um telhado inclinado sobre o retângulo 3 × 2 = 6, a área do terreno; a área do telhado é maior", perto(malha(lambda u, v: (u, v, 0.7 * u + 0.2 * v), 0, 3, 0, 2, Fc=lambda x, y, z: (0, 0, 1), n=20)[1], 6) and malha(lambda u, v: (u, v, 0.7 * u + 0.2 * v), 0, 3, 0, 2, n=20)[0] > 6.5)
    for h in [1, 3, 5]:
        okk(f"CIII06 ex. 7: cone z = r até z = {h}: {h * h}√2·π", perto(malha(lambda u, v: (u * cos(v), u * sin(v), u), 0, h, 0, 2 * pi)[0], h * h * sqrt(2) * pi, T))
    for q in [3, 8, 15]:
        m = round(sqrt(1 + q))
        okk(f"CIII06 paraboloide z = r²/2 sobre o disco de raio √{q}: {2 * (m ** 3 - 1)}π/3", m * m == 1 + q and perto(malha(lambda u, v: (u * cos(v), u * sin(v), u * u / 2), 0, sqrt(q), 0, 2 * pi)[0], 2 * (m ** 3 - 1) * pi / 3, T))
    okk("CIII06 laboratório: paraboloide até u = 2: (2π/3)(5√5 − 1); cone até 2: 4√2·π; plano (u+v)/2 em [−1,5; 1,5]²: 9√1,5", perto(malha(lambda u, v: (u * cos(v), u * sin(v), u * u / 2), 0, 2, 0, 2 * pi)[0], 2 * pi * (5 ** 1.5 - 1) / 3, T) and perto(malha(lambda u, v: (u * cos(v), u * sin(v), u), 0, 2, 0, 2 * pi)[0], 4 * sqrt(2) * pi, T) and perto(malha(lambda u, v: (u, v, (u + v) / 2), -1.5, 1.5, -1.5, 1.5, n=20)[0], 9 * sqrt(1.5)))
    # chefão (c): faixa da esfera entre dois planos à distância h: 2πRh, onde quer que estejam
    for Rg, z1, z2 in [(2, 2, 1), (2, 0.5, -0.5), (2, -1, -2), (3, 1.2, 0.2)]:
        okk(f"CIII06 chefão (c): faixa da esfera de raio {Rg} entre z = {z1} e z = {z2}: 2π·{Rg}·{z1 - z2:.1f}", perto(malha(esf(Rg), acos(z1 / Rg), acos(z2 / Rg), 0, 2 * pi)[0], 2 * pi * Rg * (z1 - z2), T))
    for a, b in [(3, 1), (2, 0.5)]:
        okk(f"CIII06 chefão (e): toro a = {a}, b = {b}: 4π²ab", perto(malha(lambda u, v: ((a + b * cos(u)) * cos(v), (a + b * cos(u)) * sin(v), b * sin(u)), 0, 2 * pi, 0, 2 * pi)[0], 4 * pi * pi * a * b, T))
_ciii06()

# ---------- CIII07 ----------
def _ciii07():
    def cr(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
    def sb(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
    def fluxo(r, u0, u1, v0, v1, Fc, n=120):
        """fluxo de Fc por uma superfície dada só por pontos (malha de triângulos), no sentido de r_u × r_v"""
        fl = 0.0; P = [[r(u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * j / n) for j in range(n + 1)] for i in range(n + 1)]
        for i in range(n):
            for j in range(n):
                for (a, b, c) in ((P[i][j], P[i + 1][j], P[i][j + 1]), (P[i + 1][j + 1], P[i][j + 1], P[i + 1][j])):
                    w = cr(sb(b, a), sb(c, a)); g = tuple((a[k] + b[k] + c[k]) / 3 for k in range(3)); F = Fc(*g); fl += (F[0] * w[0] + F[1] * w[1] + F[2] * w[2]) / 2
        return fl
    h = 1e-5
    def div(Fc): return lambda x, y, z: (Fc(x + h, y, z)[0] - Fc(x - h, y, z)[0] + Fc(x, y + h, z)[1] - Fc(x, y - h, z)[1] + Fc(x, y, z + h)[2] - Fc(x, y, z - h)[2]) / (2 * h)
    def rot(Fc): return lambda x, y, z: ((Fc(x, y + h, z)[2] - Fc(x, y - h, z)[2] - Fc(x, y, z + h)[1] + Fc(x, y, z - h)[1]) / (2 * h), (Fc(x, y, z + h)[0] - Fc(x, y, z - h)[0] - Fc(x + h, y, z)[2] + Fc(x - h, y, z)[2]) / (2 * h), (Fc(x + h, y, z)[1] - Fc(x - h, y, z)[1] - Fc(x, y + h, z)[0] + Fc(x, y - h, z)[0]) / (2 * h))
    def tripla(g, X, Y, Z, dentro=None, n=40):
        s = 0.0
        for i in range(n):
            x = X[0] + (i + 0.5) * (X[1] - X[0]) / n
            for j in range(n):
                y = Y[0] + (j + 0.5) * (Y[1] - Y[0]) / n
                for k in range(n):
                    z = Z[0] + (k + 0.5) * (Z[1] - Z[0]) / n
                    if dentro is None or dentro(x, y, z): s += g(x, y, z)
        return s * (X[1] - X[0]) * (Y[1] - Y[0]) * (Z[1] - Z[0]) / n ** 3
    def caixa(Fc, L, M, H, n=20):
        return (fluxo(lambda u, v: (L, u, v), 0, M, 0, H, Fc, n) - fluxo(lambda u, v: (0, u, v), 0, M, 0, H, Fc, n) + fluxo(lambda u, v: (v, M, u), 0, H, 0, L, Fc, n) - fluxo(lambda u, v: (v, 0, u), 0, H, 0, L, Fc, n) + fluxo(lambda u, v: (u, v, H), 0, L, 0, M, Fc, n) - fluxo(lambda u, v: (u, v, 0), 0, L, 0, M, Fc, n))
    esf = lambda Rg: (lambda u, v: (Rg * sin(u) * cos(v), Rg * sin(u) * sin(v), Rg * cos(u)))
    def circ(Fc, r, t0=0.0, t1=2 * pi, n=4000):
        s = 0.0; ant = r(t0)
        for i in range(1, n + 1):
            q = r(t0 + (t1 - t0) * i / n); F = Fc(*[(a + b) / 2 for a, b in zip(ant, q)]); s += sum(F[k] * (q[k] - ant[k]) for k in range(3)); ant = q
        return s
    T = 4e-3
    # Teorema 1 com números e chute
    F1 = lambda x, y, z: (x * x, y, z)
    okk("CIII07 Teorema 1: (x²; y; z) no cubo unitário: fluxo 3 pelas faces e 3 pela integral do divergente", perto(caixa(F1, 1, 1, 1), 3, 1e-6) and perto(tripla(div(F1), (0, 1), (0, 1), (0, 1), n=20), 3, 1e-5))
    Fr = lambda x, y, z: (x, y, z)
    okk("CIII07 chute: (x; y; z) num cubo de aresta 2 em três posições diferentes: fluxo 24", all(perto(fluxo(lambda u, v: (x0 + 2, y0 + u, z0 + v), 0, 2, 0, 2, Fr, 8) - fluxo(lambda u, v: (x0, y0 + u, z0 + v), 0, 2, 0, 2, Fr, 8) + fluxo(lambda u, v: (x0 + v, y0 + 2, z0 + u), 0, 2, 0, 2, Fr, 8) - fluxo(lambda u, v: (x0 + v, y0, z0 + u), 0, 2, 0, 2, Fr, 8) + fluxo(lambda u, v: (x0 + u, y0 + v, z0 + 2), 0, 2, 0, 2, Fr, 8) - fluxo(lambda u, v: (x0 + u, y0 + v, z0), 0, 2, 0, 2, Fr, 8), 24) for x0, y0, z0 in [(0, 0, 0), (5, -3, 2), (-10, 7, 1.5)]))
    # Teorema 2: três contas, um resultado
    Fg = lambda x, y, z: (-y, x, 0)
    okk("CIII07 Teorema 2: (−y; x; 0) na circunferência de raio 2: circulação 8π = fluxo do rotacional pelo disco = pelo hemisfério", perto(circ(Fg, lambda t: (2 * cos(t), 2 * sin(t), 0)), 8 * pi, 1e-6) and perto(fluxo(lambda u, v: (u * cos(v), u * sin(v), 0), 0, 2, 0, 2 * pi, rot(Fg)), 8 * pi, T) and perto(fluxo(esf(2), 0, pi / 2, 0, 2 * pi, rot(Fg)), 8 * pi, T))
    okk("CIII07 Teorema 3: fluxo de (0; 0; 2) pela esfera de raio 2: zero (8π sai por cima, 8π entra por baixo); volume = (1/3)·fluxo de (x; y; z) = 32π/3", abs(fluxo(esf(2), 0, pi, 0, 2 * pi, lambda x, y, z: (0, 0, 2))) < 1e-6 and perto(fluxo(esf(2), 0, pi / 2, 0, 2 * pi, lambda x, y, z: (0, 0, 2)), 8 * pi, T) and perto(fluxo(esf(2), 0, pi, 0, 2 * pi, Fr) / 3, 32 * pi / 3, T))
    # exemplos
    for Rg in [2, 3]:
        Fc = lambda x, y, z: (x ** 3, y ** 3, z ** 3)
        okk(f"CIII07 exemplo 1 / ex. 14: (x³; y³; z³) pela esfera de raio {Rg}: {12 * Rg ** 5 / 5}π pela superfície e pela integral do divergente", perto(fluxo(esf(Rg), 0, pi, 0, 2 * pi, Fc), 12 * Rg ** 5 / 5 * pi, T) and abs(tripla(div(Fc), (-Rg, Rg), (-Rg, Rg), (-Rg, Rg), lambda x, y, z: x * x + y * y + z * z <= Rg * Rg, 60) - 12 * Rg ** 5 / 5 * pi) < 0.02 * 12 * Rg ** 5 / 5 * pi)
    for a, b, c, Rg in [(2, 3, 4, 2), (5, 2, 3, 3)]:
        Fc = lambda x, y, z: (a * z, b * x, c * y)
        okk(f"CIII07 exemplo 2 / ex. 7 e 8: ({a}z; {b}x; {c}y): rot = ({c}; {a}; {b}); circulação no raio {Rg}: {b * Rg * Rg}π", all(perto(u, v, 1e-5) for u, v in zip(rot(Fc)(0.3, -1.2, 2), (c, a, b))) and perto(circ(Fc, lambda t: (Rg * cos(t), Rg * sin(t), 0)), b * Rg * Rg * pi, 1e-6))
    for a, c, Rg in [(2, 3, 3), (1, 4, 3), (3, 5, 6)]:
        Fc = lambda x, y, z: (a * x, a * y, c * z)
        okk(f"CIII07 exemplo 3 / ex. 11: ({a}x; {a}y; {c}z) pelo hemisfério aberto de raio {Rg}: {(2 * a + c) * 2 * Rg ** 3 / 3}π; pela tampa z = 0: zero", perto(fluxo(esf(Rg), 0, pi / 2, 0, 2 * pi, Fc), (2 * a + c) * 2 * Rg ** 3 / 3 * pi, T) and abs(fluxo(lambda u, v: (u * cos(v), u * sin(v), 0), 0, Rg, 0, 2 * pi, Fc)) < 1e-9)
    # exercícios
    for a, b, c, L, M, H in [(2, 1, 3, 2, 3, 1), (4, 4, 1, 1, 2, 3)]:
        okk(f"CIII07 ex. 1: ({a}x; {b}y; {c}z) na caixa {L} × {M} × {H}: {(a + b + c) * L * M * H}", perto(caixa(lambda x, y, z: (a * x, b * y, c * z), L, M, H), (a + b + c) * L * M * H, 1e-6))
    for a, b, c, Rg in [(1, 2, 3, 3), (4, 1, 2, 6)]:
        okk(f"CIII07 ex. 2: ({a}x; {b}y; {c}z) pela esfera de raio {Rg}: {(a + b + c) * 4 * Rg ** 3 // 3}π", perto(fluxo(esf(Rg), 0, pi, 0, 2 * pi, lambda x, y, z: (a * x, b * y, c * z)), (a + b + c) * 4 * Rg ** 3 / 3 * pi, T))
    for Rg, hh in [(2, 3), (1, 5)]:
        lat = fluxo(lambda u, v: (Rg * cos(u), Rg * sin(u), v), 0, 2 * pi, 0, hh, Fr); cima = fluxo(lambda u, v: (u * cos(v), u * sin(v), hh), 0, Rg, 0, 2 * pi, Fr); baixo = fluxo(lambda u, v: (u * cos(v), u * sin(v), 0), 0, Rg, 0, 2 * pi, Fr)
        okk(f"CIII07 ex. 3: (x; y; z) pelo cilindro fechado {Rg} × {hh}: {3 * Rg * Rg * hh}π (lateral + tampa; base zero)", perto(lat + cima - baixo, 3 * Rg * Rg * hh * pi, T) and abs(baixo) < 1e-9)
    for L in [1, 2, 3]:
        okk(f"CIII07 ex. 4: (x²; y²; z²) no cubo de aresta {L}: {3 * L ** 4}", perto(caixa(lambda x, y, z: (x * x, y * y, z * z), L, L, L), 3 * L ** 4, 1e-6))
    for nome, Fc, zero in [("(y; z; x)", lambda x, y, z: (y, z, x), True), ("(yz; xz; xy)", lambda x, y, z: (y * z, x * z, x * y), True), ("(x; y; −2z)", lambda x, y, z: (x, y, -2 * z), True), ("(−y; x; 0)", Fg, True), ("(x; y; z)", Fr, False), ("(x²; 0; 0)", lambda x, y, z: (x * x, 0, 0), False), ("(0; 0; z)", lambda x, y, z: (0, 0, z), False), ("(x; y; 0)", lambda x, y, z: (x, y, 0), False), ("(xy; 0; 0)", lambda x, y, z: (x * y, 0, 0), False), ("(x; −y; z)", lambda x, y, z: (x, -y, z), False)]:
        fl = caixa(Fc, 2, 3, 1)
        okk(f"CIII07 ex. 5: {nome}: fluxo pela caixa 2 × 3 × 1 {'zero' if zero else 'diferente de zero'}", (abs(fl) < 1e-6) == zero)
    for a, b, Rg, hh in [(1, 3, 2, 1), (4, 2, 3, 0)]:
        okk(f"CIII07 ex. 6: (−{a}y; {b}x; 0) no raio {Rg}, plano z = {hh}: {(a + b) * Rg * Rg}π", perto(circ(lambda x, y, z: (-a * y, b * x, 0), lambda t: (Rg * cos(t), Rg * sin(t), hh)), (a + b) * Rg * Rg * pi, 1e-6))
    for Rg in [1, 2]:
        okk(f"CIII07 ex. 10: (xy²; yz²; zx²) pela esfera de raio {Rg}: {4 * Rg ** 5 / 5}π", perto(fluxo(esf(Rg), 0, pi, 0, 2 * pi, lambda x, y, z: (x * y * y, y * z * z, z * x * x)), 4 * Rg ** 5 / 5 * pi, T))
    for Rg, hh in [(3, 2), (6, 5)]:
        Fz = lambda x, y, z: (0, 0, z); lat = fluxo(lambda u, v: (u * cos(v), u * sin(v), hh * u / Rg), 0, Rg, 0, 2 * pi, Fz); base = fluxo(lambda u, v: (u * cos(v), u * sin(v), hh), 0, Rg, 0, 2 * pi, Fz)
        okk(f"CIII07 ex. 12: (0; 0; z) pelo cone fechado {Rg} × {hh}: base {hh * Rg * Rg}π para fora, lateral {2 * Rg * Rg * hh / 3:.3f}π para dentro, total {Rg * Rg * hh / 3:.3f}π", perto(base, hh * Rg * Rg * pi, T) and perto(lat, 2 * Rg * Rg * hh / 3 * pi, T) and perto(base - lat, Rg * Rg * hh / 3 * pi, T))
    for Rg in [2, 4]:
        Fc = lambda x, y, z: (-y, x, z * z)
        okk(f"CIII07 ex. 13: (−y; x; z²): fluxo do rotacional pelo hemisfério de raio {Rg} = circulação no equador = {2 * Rg * Rg}π", perto(fluxo(esf(Rg), 0, pi / 2, 0, 2 * pi, rot(Fc)), 2 * Rg * Rg * pi, T) and perto(circ(Fc, lambda t: (Rg * cos(t), Rg * sin(t), 0)), 2 * Rg * Rg * pi, 1e-6))
    for a, k1, k2, k3 in [(2, 1, 1, 1), (3, 2, 1, 3)]:
        Fc = lambda x, y, z: (k2 * z, k3 * x, k1 * y); A_, B_, C_ = (a, 0, 0), (0, a, 0), (0, 0, a)
        ci = sum(circ(Fc, (lambda P, Q: (lambda t: tuple(P[k] + t * (Q[k] - P[k]) for k in range(3))))(P, Q), 0, 1, 500) for P, Q in [(A_, B_), (B_, C_), (C_, A_)])
        okk(f"CIII07 ex. 15: ({k2}z; {k3}x; {k1}y) no triângulo de vértices a = {a}: {(k1 + k2 + k3) * a * a / 2} pela borda e pelo fluxo do rotacional", perto(ci, (k1 + k2 + k3) * a * a / 2) and perto(fluxo(lambda u, v: (u, v * (a - u), a - u - v * (a - u)), 0, a, 0, 1, rot(Fc), 60), (k1 + k2 + k3) * a * a / 2, T))
    # chefão (d) e (e)
    c = 1.7; p = lambda x, y, z: 5 - c * z; blob = lambda u, v: ((1.5 + 0.4 * cos(3 * u)) * sin(u) * cos(v), (1.2 + 0.3 * sin(2 * v)) * sin(u) * sin(v), 1.8 * cos(u) + 0.3)
    fx = -fluxo(blob, 0, pi, 0, 2 * pi, lambda x, y, z: (p(x, y, z), 0, 0), 160); fz = -fluxo(blob, 0, pi, 0, 2 * pi, lambda x, y, z: (0, 0, p(x, y, z)), 160); vol = fluxo(blob, 0, pi, 0, 2 * pi, Fr, 160) / 3
    okk("CIII07 chefão (d): num corpo torto, a força da pressão p = p0 − cz é vertical e vale c·V", abs(fx) < 5e-3 and vol > 5 and perto(fz, c * vol, 5e-3))
    Fq = lambda x, y, z: tuple(q / (x * x + y * y + z * z) ** 1.5 for q in (x, y, z))
    okk("CIII07 chefão (e): fluxo de r/|r|³ pelo mesmo corpo torto (que envolve a origem): 4π", perto(fluxo(blob, 0, pi, 0, 2 * pi, Fq, 200), 4 * pi, 5e-3))
_ciii07()

# ---------- CIV01 ----------
def _civ01():
    from fractions import Fraction as Fr
    from math import factorial
    def tras(a, n0, n1): return sum(a(n) for n in range(n1, n0 - 1, -1))
    okk("CIV01 chute: a harmônica passa de 10 pela primeira vez com 12 367 termos", tras(lambda n: 1 / n, 1, 12366) < 10 < tras(lambda n: 1 / n, 1, 12367))
    okk("CIV01 Teorema 1: somas parciais da geométrica de razão 1/2: 1; 1,5; 1,75; 1,875", [float(sum(Fr(1, 2) ** k for k in range(n))) for n in (1, 2, 3, 4)] == [1, 1.5, 1.75, 1.875])
    okk("CIV01 Teorema 2: 1/3 + 1/4 > 1/2; 1/5 + … + 1/8 > 1/2; 1 + 1/4 + 1/9 + 1/16 = 1,4236; resto menor que 0,25", Fr(1, 3) + Fr(1, 4) > Fr(1, 2) and sum(Fr(1, n) for n in range(5, 9)) > Fr(1, 2) and abs(float(sum(Fr(1, n * n) for n in range(1, 5))) - 1.4236) < 5e-5 and pi ** 2 / 6 - float(sum(Fr(1, n * n) for n in range(1, 5))) < 0.25)
    okk("CIV01 Teorema 3: razão de n/2ⁿ: 1; 0,75; 0,667 e tende a 1/2", [(n + 1) / (2 * n) for n in (1, 2)] == [1, 0.75] and abs(4 / 6 - 0.667) < 5e-4 and abs((10 ** 6 + 1) / (2 * 10 ** 6) - 0.5) < 1e-6)
    ps = [float(sum(Fr((-1) ** (n + 1), n) for n in range(1, k + 1))) for k in range(1, 6)]
    okk("CIV01 Teorema 4: somas parciais da harmônica alternada: 1; 0,5; 0,833; 0,583; 0,783; limite ln 2 = 0,693", all(abs(a - b) < 6e-4 for a, b in zip(ps, [1, 0.5, 0.833, 0.583, 0.783])) and abs(log(2) - 0.693) < 5e-4 and abs(tras(lambda n: (-1) ** (n + 1) / n, 1, 200000) - log(2)) < 1e-5)
    for k in [2, 3, 4, 5]:
        okk(f"CIV01 exemplo 1: n²/{k}ⁿ: a razão em n = 10⁶ é 1/{k} e a soma de 200 termos estaciona", abs(((10 ** 6 + 1) ** 2 / 10 ** 12) / k - 1 / k) < 1e-5 and abs(tras(lambda n: n * n / k ** n, 1, 200) - tras(lambda n: n * n / k ** n, 1, 100)) < 1e-12)
        Hk = sum(Fr(1, i) for i in range(1, k + 1))
        okk(f"CIV01 exemplo 2 / ex. 4: soma de 1/(n(n + {k})) = H_{k}/{k} = {float(Hk / k):.4f} (frações parciais exatas e soma de 10⁶ termos)", all(Fr(1, n * (n + k)) == Fr(1, k) * (Fr(1, n) - Fr(1, n + k)) for n in range(1, 30)) and abs(tras(lambda n: 1 / (n * (n + k)), 1, 10 ** 6) - float(Hk / k)) < 2e-6)
    okk("CIV01 ex. 4 com k = 1: soma 1", abs(tras(lambda n: 1 / (n * (n + 1)), 1, 10 ** 6) - 1) < 2e-6)
    alt = tras(lambda n: (-1) ** (n + 1) / n ** 2, 1, 10 ** 6)
    for M in [3, 4, 5, 6]:
        okk(f"CIV01 exemplo 3: série alternada de 1/n²: o erro com {M} termos é menor que 1/{(M + 1) ** 2}; soma π²/12", abs(alt - pi ** 2 / 12) < 1e-9 and abs(alt - tras(lambda n: (-1) ** (n + 1) / n ** 2, 1, M)) < 1 / (M + 1) ** 2)
    for a, k in [(3, 2), (9, 6)]:
        okk(f"CIV01 ex. 1: geométrica {a}·(1/{k})ⁿ desde n = 0: {a * k / (k - 1):.4f}", abs(tras(lambda n: a / k ** n, 0, 200) - a * k / (k - 1)) < 1e-12)
    for k in [2, 3, 6]:
        okk(f"CIV01 ex. 8: (1/{k})ⁿ desde n = 2: 1/{k * (k - 1)}", abs(tras(lambda n: 1 / k ** n, 2, 200) - 1 / (k * (k - 1))) < 1e-12)
        okk(f"CIV01 ex. 12: soma de n/{k}ⁿ: {k}/{(k - 1) ** 2}", abs(tras(lambda n: n / k ** n, 1, 300) - k / (k - 1) ** 2) < 1e-12)
    okk("CIV01 ex. 9: dízimas 0,ddd… = d/9", all(abs(tras(lambda n: d / 10 ** n, 1, 60) - d / 9) < 1e-14 for d in range(1, 9)))
    for q in [2, 3, 5]:
        okk(f"CIV01 ex. 10: integral de 1/x^{q} de 1 a infinito: 1/{q - 1} (Simpson até 50 mais a cauda com x = 1/t)", abs(simpson(lambda x: x ** -q, 1, 50, 20000) + simpson(lambda t: t ** (q - 2), 0, 1 / 50, 2000) - 1 / (q - 1)) < 1e-6)
    okk("CIV01 ex. 11: razão de n!/nⁿ tende a 1/e (n = 10⁶); a série converge", abs((10 ** 6 / (10 ** 6 + 1)) ** (10 ** 6) - 1 / e) < 1e-6)
    okk("CIV01 ex. 6: com N termos da harmônica alternada o erro é menor que 1/(N + 1) (N = 10, 100, 1000)", all(abs(log(2) - tras(lambda n: (-1) ** (n + 1) / n, 1, Nn)) < 1 / (Nn + 1) for Nn in (10, 100, 1000)))
    for M, v in [(3, 2.6667), (4, 2.7083), (5, 2.7167), (6, 2.7181)]:
        okk(f"CIV01 ex. 15: soma de 1/n! até n = {M}: {v}", abs(float(sum(Fr(1, factorial(n)) for n in range(M + 1))) - v) < 6e-5)
    # ex. 13 e 14: destino das séries por comparação no limite (quociente com a série-p) e pelo comportamento das somas
    for nome, a, cmp, c in [("(2n + 1)/(n³ + 5) ~ 2/n²", lambda n: (2 * n + 1) / (n ** 3 + 5), lambda n: 1 / n ** 2, 2), ("3n²/(n³ + 1) ~ 3/n", lambda n: 3 * n * n / (n ** 3 + 1), lambda n: 1 / n, 3), ("√n/(n² + 4) ~ 1/n^1,5", lambda n: sqrt(n) / (n * n + 4), lambda n: n ** -1.5, 1), ("(n + 7)/(n√n) ~ 1/√n", lambda n: (n + 7) / (n * sqrt(n)), lambda n: n ** -0.5, 1)]:
        okk(f"CIV01 ex. 13: {nome}: o quociente em n = 10⁸ é {c}", abs(a(10 ** 8) / cmp(10 ** 8) - c) < 1e-3)
    okk("CIV01 ex. 14: (−1)ⁿ/√n converge (somas de 10⁶ e 10⁶ + 1 termos diferem em 0,001) e a série dos módulos passa de 1000; (−1)ⁿ·n/(n + 1) tem termo de módulo perto de 1", abs(tras(lambda n: (-1) ** n / sqrt(n), 1, 10 ** 6) - tras(lambda n: (-1) ** n / sqrt(n), 1, 10 ** 6 + 1)) < 1.1e-3 and tras(lambda n: 1 / sqrt(n), 1, 10 ** 6) > 1000 and abs(10 ** 6 / (10 ** 6 + 1) - 1) < 1e-5)
    # chefão
    okk("CIV01 chefão (a): os blocos da harmônica que terminam em 1/2^k somam pelo menos 1/2 (k = 1 a 12)", all(sum(Fr(1, n) for n in range(2 ** (k - 1) + 1, 2 ** k + 1)) >= Fr(1, 2) for k in range(1, 13)))
    okk("CIV01 chefão (b): soma de 1/n² até 10⁶ é menor que 2 e vale π²/6 a menos de 10⁻⁶", tras(lambda n: 1 / n ** 2, 1, 10 ** 6) < 2 and abs(tras(lambda n: 1 / n ** 2, 1, 10 ** 6) - pi ** 2 / 6) < 1.1e-6)
    okk("CIV01 chefão (e): a integral de 1/(x ln x) de 2 a X é ln(ln X) − ln(ln 2), que cresce sem limite (X = 10, 10⁴, 10⁸)", all(abs(simpson(lambda u: 1 / u, log(2), log(X), 4000) - (log(log(X)) - log(log(2)))) < 1e-6 for X in (10, 10 ** 4, 10 ** 8)) and log(log(10 ** 8)) > log(log(10 ** 4)) > log(log(10)))
_civ01()

# ---------- CIV02 ----------
def _civ02():
    def integ(g, a=-pi, b=pi, n=4000): return simpson(g, a, b, n)
    def coef(trechos, trig, k):
        """(1/π)·∫ f·trig(kx) em (−π; π), por Simpson em cada trecho contínuo [(f, a, b)]"""
        return sum(integ(lambda x: f(x) * trig(k * x), a, b) for f, a, b in trechos) / pi
    quad = lambda h: [(lambda x: -h, -pi, 0), (lambda x: h, 0, pi)]
    okk("CIV02 Teorema 1: ortogonalidade em todos os pares de 1 a 6 (sen·sen, cos·cos: 0 ou π; sen·cos: 0)", all(abs(integ(lambda x: sin(m * x) * sin(n * x)) - (pi if m == n else 0)) < 1e-9 and abs(integ(lambda x: cos(m * x) * cos(n * x)) - (pi if m == n else 0)) < 1e-9 and abs(integ(lambda x: sin(m * x) * cos(n * x))) < 1e-9 for m in range(1, 7) for n in range(1, 7)))
    f8 = lambda x: 3 + 2 * cos(2 * x) - 5 * sin(3 * x)
    okk("CIV02 Teorema 2 / ex. 8: de 3 + 2cos 2x − 5sen 3x as integrais pescam b₃ = −5, a₂ = 2, média 3, e zero no resto", abs(integ(lambda x: f8(x) * sin(3 * x)) / pi + 5) < 1e-9 and abs(integ(lambda x: f8(x) * cos(2 * x)) / pi - 2) < 1e-9 and abs(integ(f8) / (2 * pi) - 3) < 1e-9 and all(abs(integ(lambda x: f8(x) * sin(k * x)) / pi) < 1e-9 for k in (1, 2, 4, 5)))
    for h in [1, 2, 3, 6]:
        okk(f"CIV02 onda quadrada de altura {h}: b_n = {4 * h}/(nπ) para n ímpar e 0 para n par (n até 9); a_n = 0", all(abs(coef(quad(h), sin, k) - (4 * h / (k * pi) if k % 2 else 0)) < 1e-9 and abs(coef(quad(h), cos, k)) < 1e-9 for k in range(1, 10)))
    okk("CIV02 Teorema 3: quadrada: b₁ = 1,273; b₃ = 0,424; b₅ = 0,255; triangular: a₁ = −1,273; a₃ = −0,141; a₅ = −0,051", all(abs(4 / (k * pi) - v) < 6e-4 for k, v in [(1, 1.273), (3, 0.424), (5, 0.255)]) and all(abs(-4 / (pi * k * k) - v) < 6e-4 for k, v in [(1, -1.273), (3, -0.141), (5, -0.051)]))
    for c in [1, 2, 3, 5]:
        okk(f"CIV02 f = {c}x: b_n = {2 * c}(−1)^(n+1)/n (n até 8), sem cossenos", all(abs(coef([(lambda x: c * x, -pi, pi)], sin, k) - 2 * c * (-1) ** (k + 1) / k) < 1e-9 and abs(coef([(lambda x: c * x, -pi, pi)], cos, k)) < 1e-9 for k in range(1, 9)))
        okk(f"CIV02 f = {c}x²: média {c}π²/3 e a_n = {4 * c}(−1)^n/n² (n até 8), sem senos", abs(integ(lambda x: c * x * x) / (2 * pi) - c * pi ** 2 / 3) < 1e-9 and all(abs(coef([(lambda x: c * x * x, -pi, pi)], cos, k) - 4 * c * (-1) ** k / k ** 2) < 1e-8 and abs(coef([(lambda x: c * x * x, -pi, pi)], sin, k)) < 1e-9 for k in range(1, 9)))
        tri = [(lambda x: -c * x, -pi, 0), (lambda x: c * x, 0, pi)]
        okk(f"CIV02 f = {c}|x|: média {c}π/2, a_n = −{4 * c}/(πn²) para n ímpar e 0 para n par", abs(sum(integ(f, a, b) for f, a, b in tri) / (2 * pi) - c * pi / 2) < 1e-9 and all(abs(coef(tri, cos, k) - (-4 * c / (pi * k * k) if k % 2 else 0)) < 1e-9 for k in range(1, 9)))
    ret = [(lambda x: -sin(x), -pi, 0), (lambda x: sin(x), 0, pi)]
    okk("CIV02 seno retificado: média 2/π; a_n = −4/(π(n² − 1)) para n par e 0 para n ímpar", abs(sum(integ(f, a, b) for f, a, b in ret) / (2 * pi) - 2 / pi) < 1e-9 and all(abs(coef(ret, cos, k) - (0 if k % 2 else -4 / (pi * (k * k - 1)))) < 1e-9 for k in range(1, 9)))
    okk("CIV02 exemplo 2 (passo ii): ∫₀^π x sen(nx) dx = −π cos(nπ)/n; exemplo 3: ∫₀^π x² cos(nx) dx = 2π cos(nπ)/n²; ex. 13: ∫₀^π x cos(nx) dx = (cos(nπ) − 1)/n²", all(abs(integ(lambda x: x * sin(k * x), 0, pi) + pi * cos(k * pi) / k) < 1e-9 and abs(integ(lambda x: x * x * cos(k * x), 0, pi) - 2 * pi * cos(k * pi) / k ** 2) < 1e-9 and abs(integ(lambda x: x * cos(k * x), 0, pi) - (cos(k * pi) - 1) / k ** 2) < 1e-9 for k in range(1, 7)))
    # somas famosas
    okk("CIV02 somas: 1 − 1/3 + 1/5 − … = π/4; Σ1/n² = π²/6; ímpares: π²/8; pares: π²/24", abs(sum((-1) ** n / (2 * n + 1) for n in range(10 ** 6)) - pi / 4) < 1e-6 and abs(sum(1 / n ** 2 for n in range(10 ** 6, 0, -1)) - pi ** 2 / 6) < 1.1e-6 and abs(sum(1 / (2 * n + 1) ** 2 for n in range(10 ** 6, -1, -1)) - pi ** 2 / 8) < 1e-6 and abs(pi ** 2 / 8 + pi ** 2 / 24 - pi ** 2 / 6) < 1e-12)
    # valor da série em pontos: serra em π/2, x² em π, |x| em 0, salto da quadrada
    def S(m, a, b, N, x): return m + sum(a(k) * cos(k * x) + b(k) * sin(k * x) for k in range(1, N + 1))
    z = lambda k: 0
    okk("CIV02 a série do dente de serra em π/2 tende a π/2; a de x² em π tende a π²; a de |x| em 0 tende a 0; a da onda quadrada em 0 vale 0", abs(S(0, z, lambda k: 2 * (-1) ** (k + 1) / k, 20001, pi / 2) - pi / 2) < 1e-3 and abs(S(pi ** 2 / 3, lambda k: 4 * (-1) ** k / k ** 2, z, 20000, pi) - pi ** 2) < 1e-3 and abs(S(pi / 2, lambda k: -4 / (pi * k * k) if k % 2 else 0, z, 20001, 0)) < 1e-3 and S(0, z, lambda k: 4 / (k * pi) if k % 2 else 0, 99, 0) == 0)
    # Gibbs
    pico = max(S(0, z, lambda k: 4 / (k * pi) if k % 2 else 0, 199, 0.001 * i) for i in range(1, 60))
    okk("CIV02 Teorema 3: junto do salto da onda quadrada (salto 2), a soma com 199 harmônicos chega a cerca de 1,18: passa do patamar em cerca de 9% do salto", abs((pico - 1) / 2 - 0.0895) < 0.002)
    # Parseval
    okk("CIV02 Teorema 4 / ex. 11: ∫(3 sen x + 4 cos 2x)² = 25π; Parseval para f = x: (1/π)∫x² = 2π²/3 = Σ4/n²", abs(integ(lambda x: (3 * sin(x) + 4 * cos(2 * x)) ** 2) - 25 * pi) < 1e-9 and abs(integ(lambda x: x * x) / pi - 2 * pi ** 2 / 3) < 1e-9 and abs(sum(4 / n ** 2 for n in range(10 ** 6, 0, -1)) - 2 * pi ** 2 / 3) < 5e-6)
    for M, v in [(1, 0.8106), (3, 0.9006), (5, 0.9331)]:
        okk(f"CIV02 ex. 15: fração da energia da onda quadrada até n = {M}: {v}; total Σb_n² = 2", abs(sum((4 / (n * pi)) ** 2 for n in range(1, M + 1, 2)) / 2 - v) < 6e-5 and abs(sum((4 / (n * pi)) ** 2 for n in range(1, 2 * 10 ** 6, 2)) - 2) < 1e-6)
    okk("CIV02 ex. 1: ∫(a sen nx)² = a²π (a = 3, n = 2; a = 6, n = 5)", abs(integ(lambda x: (3 * sin(2 * x)) ** 2) - 9 * pi) < 1e-9 and abs(integ(lambda x: (6 * sin(5 * x)) ** 2) - 36 * pi) < 1e-9)
    from math import gcd
    for a, b in [(6, 4), (3, 5), (8, 12), (4, 4)]:
        T = 2 * pi / gcd(a, b); f = lambda x: sin(a * x) + cos(b * x)
        okk(f"CIV02 ex. 10: sen({a}x) + cos({b}x) tem período 2π/{gcd(a, b)} e nenhum período 2π/k com k maior (k até 40)", all(abs(f(x + T) - f(x)) < 1e-9 for x in (0.1, 0.7, 2.3)) and not any(all(abs(f(x + 2 * pi / k) - f(x)) < 1e-9 for x in (0.1, 0.7, 2.3, 3.9)) for k in range(gcd(a, b) + 1, 41)))
_civ02()

# ---------- CIV03 ----------
def _civ03():
    def rk(f, y0, v0, T, h=0.001):
        """RK4 de y'' = f(t, y, y'); devolve y(T)"""
        y, v, t = y0, v0, 0.0
        for _ in range(round(T / h)):
            k1y, k1v = v, f(t, y, v); k2y, k2v = v + h / 2 * k1v, f(t + h / 2, y + h / 2 * k1y, v + h / 2 * k1v)
            k3y, k3v = v + h / 2 * k2v, f(t + h / 2, y + h / 2 * k2y, v + h / 2 * k2v); k4y, k4v = v + h * k3v, f(t + h, y + h * k3y, v + h * k3v)
            y += h / 6 * (k1y + 2 * k2y + 2 * k3y + k4y); v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); t += h
        return y
    def res(y, b, c, rhs, ts=(0.3, 0.9, 1.7), h=1e-4):
        """maior resíduo de y'' + b y' + c y − rhs(t), com derivadas por diferenças"""
        return max(abs((y(t + h) - 2 * y(t) + y(t - h)) / h ** 2 + b * (y(t + h) - y(t - h)) / (2 * h) + c * y(t) - rhs(t)) / (1 + abs(y(t))) for t in ts)
    d1 = lambda y, t=0.0, h=1e-6: (y(t + h) - y(t - h)) / (2 * h)
    z = lambda t: 0
    okk("CIV03 Teorema 1: e^(2t) e e^(3t) resolvem y'' − 5y' + 6y = 0", res(lambda t: exp(2 * t), -5, 6, z) < 1e-5 and res(lambda t: exp(3 * t), -5, 6, z) < 1e-5)
    okk("CIV03 Teorema 2: y'' + 2γy' + 9y = 0: γ = 1 dá −1 ± √8 i; γ = 3 dá raiz dupla −3; γ = 5 dá −1 e −9", res(lambda t: exp(-t) * cos(sqrt(8) * t), 2, 9, z) < 1e-5 and res(lambda t: t * exp(-3 * t), 6, 9, z) < 1e-5 and res(lambda t: exp(-t), 10, 9, z) < 1e-5 and res(lambda t: exp(-9 * t), 10, 9, z) < 1e-4)
    okk("CIV03 Teorema 3: 2e^(5t) resolve y'' − 5y' + 6y = 12e^(5t)", res(lambda t: 2 * exp(5 * t), -5, 6, lambda t: 12 * exp(5 * t), ts=(0.1, 0.3, 0.5)) < 1e-4)
    okk("CIV03 Teorema 4: 2cos 2t resolve y'' + 9y = 10cos 2t; com cos 2,9t a amplitude é 16,9; (10/6)·t·sen 3t resolve com cos 3t", res(lambda t: 2 * cos(2 * t), 0, 9, lambda t: 10 * cos(2 * t)) < 1e-5 and abs(10 / (9 - 2.9 ** 2) - 16.9) < 0.06 and res(lambda t: 10 / 6 * t * sin(3 * t), 0, 9, lambda t: 10 * cos(3 * t)) < 1e-5)
    okk("CIV03 chute: (t/2)·sen t resolve y'' + y = cos t com y(0) = y'(0) = 0, e a integração numérica dá o mesmo em t = 20", res(lambda t: t / 2 * sin(t), 0, 1, cos) < 1e-5 and abs(rk(lambda t, y, v: cos(t) - y, 0, 0, 20) - 10 * sin(20)) < 1e-6)
    for r1, r2, y0, v0 in [(3, 2, 2, 5), (5, 3, 4, 9), (2, 1, 3, 4), (2, -1, 5, 1), (1, -2, 2, 7)]:
        k1 = (v0 - r2 * y0) / (r1 - r2); k2 = y0 - k1; y = lambda t: k1 * exp(r1 * t) + k2 * exp(r2 * t)
        okk(f"CIV03 exemplo 1 / ex. 3: raízes {r1} e {r2}, y(0) = {y0}, y'(0) = {v0}: C₁ = {k1:.4f}; resolve a equação, vale nas condições iniciais e coincide com a integração numérica em t = 0,5", res(y, -(r1 + r2), r1 * r2, z, ts=(0.1, 0.3, 0.5)) < 1e-4 and perto(y(0), y0) and perto(d1(y), v0, 1e-5) and perto(rk(lambda t, yy, v: (r1 + r2) * v - r1 * r2 * yy, y0, v0, 0.5), y(0.5), 1e-6))
    for a, w, y0 in [(2, 3, 2), (3, 4, 5), (4, 3, 3)]:
        y = lambda t: y0 * exp(-a * t) * cos(w * t)
        okk(f"CIV03 exemplo 2 / ex. 5: y = {y0}e^(−{a}t)cos {w}t resolve y'' + {2 * a}y' + {a * a + w * w}y = 0 com y(0) = {y0}, y'(0) = −{a * y0}", res(y, 2 * a, a * a + w * w, z) < 1e-4 and perto(d1(y), -a * y0, 1e-5) and perto(rk(lambda t, yy, v: -2 * a * v - (a * a + w * w) * yy, y0, -a * y0, 1), y(1), 1e-6))
    for r1, r2, s, k in [(2, 3, 5, 12), (2, 4, 6, 16), (3, 4, 5, 6)]:
        A_ = k / ((s - r1) * (s - r2))
        okk(f"CIV03 exemplo 3: {A_:.4f}·e^({s}t) resolve y'' − {r1 + r2}y' + {r1 * r2}y = {k}e^({s}t)", res(lambda t: A_ * exp(s * t), -(r1 + r2), r1 * r2, lambda t: k * exp(s * t), ts=(0.1, 0.2, 0.4)) < 1e-4)
    for r, y0, v0 in [(2, 1, 5), (-3, 4, -3), (1, 2, 9)]:
        k2 = v0 - r * y0; y = lambda t: (y0 + k2 * t) * exp(r * t)
        okk(f"CIV03 ex. 4: raiz dupla {r}, y(0) = {y0}, y'(0) = {v0}: C₂ = {k2}", res(y, -2 * r, r * r, z, ts=(0.1, 0.3, 0.5)) < 1e-4 and perto(d1(y), v0, 1e-5))
    okk("CIV03 ex. 6: cos(nt) resolve y'' + n²y = 0 e tem período 2π/n (n = 1 a 6)", all(res(lambda t: cos(n * t), 0, n * n, z) < 1e-4 and perto(cos(n * (0.37 + 2 * pi / n)), cos(n * 0.37)) for n in range(1, 7)))
    okk("CIV03 ex. 7: com b = 2m, t·e^(−mt) resolve y'' + by' + m²y = 0 (m = 1 a 7)", all(res(lambda t: t * exp(-m * t), 2 * m, m * m, z) < 1e-4 for m in range(1, 8)))
    okk("CIV03 ex. 8: y'' + 3y' + 2y = 10: a constante 5 resolve, e a integração a partir de y(0) = 0 chega a 5 em t = 30", res(lambda t: 5, 3, 2, lambda t: 10) < 1e-9 and abs(rk(lambda t, y, v: 10 - 3 * v - 2 * y, 0, 0, 30, 0.002) - 5) < 1e-6)
    for a, b, s, k in [(1, 2, 2, 16), (5, 6, 3, 60)]:
        okk(f"CIV03 ex. 9: A = {k / (s * s + a * s + b):.4f} em y'' + {a}y' + {b}y = {k}e^({s}t)", res(lambda t: k / (s * s + a * s + b) * exp(s * t), a, b, lambda t: k * exp(s * t), ts=(0.1, 0.2, 0.3)) < 1e-4)
    for w0, w, F0 in [(3, 2, 10), (2, 5, -42), (4, 1, 30)]:
        okk(f"CIV03 ex. 10: A = {F0 / (w0 * w0 - w * w):.4f} em y'' + {w0 * w0}y = {F0}cos({w}t)", res(lambda t: F0 / (w0 * w0 - w * w) * cos(w * t), 0, w0 * w0, lambda t: F0 * cos(w * t)) < 1e-4)
    for a, b, c, F0 in [(3, 4, 5, 10), (5, 12, 13, 26), (8, 6, 10, 30)]:
        w = 2; w02 = 4 + a; g = b / 4
        # amplitude permanente medida na integração numérica, depois de o transitório morrer
        ys = []; y, v, t, h = 0.0, 0.0, 0.0, 0.001
        f = lambda t, y, v: F0 * cos(w * t) - 2 * g * v - w02 * y
        for i in range(60000):
            k1y, k1v = v, f(t, y, v); k2y, k2v = v + h / 2 * k1v, f(t + h / 2, y + h / 2 * k1y, v + h / 2 * k1v); k3y, k3v = v + h / 2 * k2v, f(t + h / 2, y + h / 2 * k2y, v + h / 2 * k2v); k4y, k4v = v + h * k3v, f(t + h, y + h * k3y, v + h * k3v)
            y += h / 6 * (k1y + 2 * k2y + 2 * k3y + k4y); v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); t += h
            if i > 50000: ys.append(abs(y))
        okk(f"CIV03 ex. 11: y'' + {2 * g}y' + {w02}y = {F0}cos 2t: amplitude permanente {F0 / c} (fórmula e máximo medido na integração numérica)", perto(F0 / sqrt((w02 - 4) ** 2 + (2 * g * 2) ** 2), F0 / c) and abs(max(ys) - F0 / c) < 1e-3 * F0 / c)
    for w0, F0 in [(2, 8), (3, 6)]:
        y = lambda t: F0 / (2 * w0) * t * sin(w0 * t)
        okk(f"CIV03 ex. 12 / chefão (d): (F₀/2ω₀)·t·sen ω₀t resolve y'' + {w0 * w0}y = {F0}cos({w0}t) com repouso inicial; integração numérica igual em t = 10", res(y, 0, w0 * w0, lambda t: F0 * cos(w0 * t)) < 1e-4 and perto(y(0), 0) and abs(d1(y)) < 1e-5 and abs(rk(lambda t, yy, v: F0 * cos(w0 * t) - w0 * w0 * yy, 0, 0, 10) - y(10)) < 1e-6)
    okk("CIV03 ex. 13: e^(−γt) cai à metade em ln 2/γ", all(perto(exp(-g * log(2) / g), 0.5) for g in (0.1, 0.25, 0.5, 2)))
    for r1, r2, k in [(2, 1, 3), (5, 2, 9), (1, -1, 4)]:
        A_ = k / (r1 - r2)
        okk(f"CIV03 ex. 14: {A_:.4f}·t·e^({r1}t) resolve y'' − {r1 + r2}y' + {r1 * r2}y = {k}e^({r1}t)", res(lambda t: A_ * t * exp(r1 * t), -(r1 + r2), r1 * r2, lambda t: k * exp(r1 * t), ts=(0.1, 0.3, 0.5)) < 1e-4)
    for w02, g, wr in [(17, 2, 3), (11, 1, 3), (18, 1, 4), (6, 1, 2), (33, 2, 5), (24, 2, 4)]:
        amp = lambda w: 1 / sqrt((w02 - w * w) ** 2 + (2 * g * w) ** 2); wm = max(range(1, 8001), key=lambda i: amp(i / 1000)) / 1000
        okk(f"CIV03 ex. 15 / chefão (e): com ω₀² = {w02} e γ = {g}, a amplitude é máxima em ω = {wr} (varredura de 0,001 em 0,001) e vale 1/(2γ√(ω₀² − γ²))", abs(wm - wr) < 1.5e-3 and perto(amp(wr), 1 / (2 * g * sqrt(w02 - g * g))))
    # chefão (c): amplitude e fase da solução permanente, por substituição
    g, w0, F0, w = 0.7, 2.3, 1.9, 1.6; D = (w0 * w0 - w * w) ** 2 + (2 * g * w) ** 2; A_ = F0 * (w0 * w0 - w * w) / D; B_ = 2 * g * w * F0 / D
    okk("CIV03 chefão (c): A cos ωt + B sen ωt com as fórmulas deduzidas resolve a equação forçada, e A² + B² = F₀²/D", res(lambda t: A_ * cos(w * t) + B_ * sin(w * t), 2 * g, w0 * w0, lambda t: F0 * cos(w * t)) < 1e-5 and perto(A_ * A_ + B_ * B_, F0 * F0 / D))
_civ03()

# ---------- CIV04 ----------
def _civ04():
    def rk2(M, p, T, n=4000):
        f = lambda x, y: (M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y); h = T / n; x, y = p
        for _ in range(n):
            k1 = f(x, y); k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1]); k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1]); k4 = f(x + h * k3[0], y + h * k3[1])
            x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
        return x, y
    def tipo(M):
        T = M[0][0] + M[1][1]; D = M[0][0] * M[1][1] - M[0][1] * M[1][0]; d = T * T - 4 * D
        if D < 0: return "sela"
        if d >= 0: return "nó estável" if T < 0 else "nó instável"
        return "centro" if T == 0 else ("espiral estável" if T < 0 else "espiral instável")
    def comporta(M):
        """pelo que as órbitas fazem: distâncias à origem em t = 20 a partir de 4 pontos; e se a órbita gira (o ângulo polar dá a volta)"""
        ds = []
        for p in [(1, 0.3), (-0.4, 1), (0.7, -0.9), (-1, -0.2)]:
            x, y = rk2(M, p, 20); ds.append(hypot(x, y) / hypot(*p))
        return ("some" if max(ds) < 1e-2 else "foge" if min(ds) > 1e2 else "mistura" if max(ds) > 1e2 else "fica")
    sim2 = lambda l1, l2: [[(l1 + l2) / 2, (l1 - l2) / 2], [(l1 - l2) / 2, (l1 + l2) / 2]]
    okk("CIV04 chute: em x' = −y, y' = x, a órbita de (1; 0) é (cos t; sen t): em t = 2 e t = 7 a integração confere e x² + y² = 1", all(perto(rk2([[0, -1], [1, 0]], (1, 0), T)[0], cos(T), 1e-8) and perto(rk2([[0, -1], [1, 0]], (1, 0), T)[1], sin(T), 1e-8) for T in (2, 7)))
    okk("CIV04 Teorema 1: em x' = x + 2y, y' = 2x + y: (1; 1) tem velocidade (3; 3) e (1; −1) tem velocidade (−1; 1); e^(3t)(1; 1) e e^(−t)(1; −1) conferem com a integração", (1 + 2, 2 + 1) == (3, 3) and (1 - 2, 2 - 1) == (-1, 1) and perto(rk2([[1, 2], [2, 1]], (1, 1), 1)[0], exp(3), 1e-7) and perto(rk2([[1, 2], [2, 1]], (1, -1), 1)[0], exp(-1), 1e-8))
    for M, T, D, t in [([[1, 2], [2, 1]], 2, -3, "sela"), ([[-2, 1], [1, -2]], -4, 3, "nó estável"), ([[-1, -2], [2, -1]], -2, 5, "espiral estável")]:
        okk(f"CIV04 Teorema 2: {M}: T = {T}, D = {D}: {t}", M[0][0] + M[1][1] == T and M[0][0] * M[1][1] - M[0][1] * M[1][0] == D and tipo(M) == t)
    # classificação contra o comportamento, em todas as matrizes usadas no tema e no laboratório
    casos = [[[1, 2], [2, 1]], [[-2, 1], [1, -2]], [[2, 1], [1, 2]], [[-1, -2], [2, -1]], [[1, -3], [3, 1]], [[0, -2], [2, 0]], [[-3, 1], [2, -4]], [[2, 4], [1, -1]], [[-2, -5], [2, -4]], [[2, -5], [4, -2]], [[3, 4], [2, -5]], [[-3, 2], [-2, -4]], [[2, 3], [-3, 4]], [[-0.5, -2], [2, -0.5]], [[0, -2], [0.5, 0]], [[0.25, -1.5], [1.5, 0.25]], [[0, 1], [-5, -2]], [[0, 1], [-13, -4]]]
    esperado = {"sela": "foge", "nó estável": "some", "espiral estável": "some", "nó instável": "foge", "espiral instável": "foge", "centro": "fica"}
    for M in casos:
        extra = True
        if tipo(M) == "sela":  # numa sela, pontos quaisquer fogem; só os da direção estável (autovalor negativo) caem na origem
            T_ = M[0][0] + M[1][1]; D_ = M[0][0] * M[1][1] - M[0][1] * M[1][0]; l = (T_ - sqrt(T_ * T_ - 4 * D_)) / 2; v = (M[0][1], l - M[0][0]); x, y = rk2(M, v, 2)
            extra = l < 0 and perto(hypot(x, y) / hypot(*v), exp(2 * l), 1e-5)
        okk(f"CIV04 {M}: pelo traço e determinante é {tipo(M)}; as órbitas integradas até t = 20: {comporta(M)}" + (" (e, na direção estável, cai na origem)" if tipo(M) == "sela" else ""), comporta(M) == esperado[tipo(M)] and extra)
    for l1, l2, x0, y0 in [(3, -3, 4, 2), (4, 2, 5, 3), (-2, -4, 6, 2), (5, -3, 7, 3), (1, -3, 5, 1), (-1, -5, 9, -5)]:
        M = sim2(l1, l2); k1, k2 = (x0 + y0) / 2, (x0 - y0) / 2; T = 0.4; x, y = rk2(M, (x0, y0), T)
        okk(f"CIV04 exemplo 1 / ex. 3 e 12: autovalores {l1} e {l2} em {M}; com ({x0}; {y0}), C₁ = {k1}, C₂ = {k2}; a solução confere com a integração em t = 0,4", M[0][0] + M[1][1] == l1 + l2 and perto(M[0][0] * M[1][1] - M[0][1] * M[1][0], l1 * l2) and perto(M[0][0] + M[0][1], l1) and perto(M[0][0] - M[0][1], l2) and perto(x, k1 * exp(l1 * T) + k2 * exp(l2 * T), 1e-7) and perto(y, k1 * exp(l1 * T) - k2 * exp(l2 * T), 1e-7))
    for b, c in [(2, 5), (4, 5), (2, 10), (6, 10), (4, 13), (3, 2)]:
        M = [[0, 1], [-c, -b]]
        okk(f"CIV04 exemplo 3 / ex. 8: y'' + {b}y' + {c}y = 0 como sistema: traço −{b}, determinante {c}", M[0][0] + M[1][1] == -b and M[0][0] * M[1][1] - M[0][1] * M[1][0] == c)
    okk("CIV04 exemplo 3: y'' + 2y' + 5y = 0 com y(0) = 1, y'(0) = 0: o sistema integrado dá a solução e^(−t)(cos 2t + 0,5 sen 2t) em t = 1,5", perto(rk2([[0, 1], [-5, -2]], (1, 0), 1.5)[0], exp(-1.5) * (cos(3) + 0.5 * sin(3)), 1e-7))
    # ex. 5: autovetor (1; k)
    for a, b, c, d in [(1, 2, 3, 2), (2, 1, 1, 2), (-1, 3, 3, -1), (0, 2, 2, 3)]:
        l = (a + d + sqrt((a - d) ** 2 + 4 * b * c)) / 2; k = (l - a) / b
        okk(f"CIV04 ex. 5: [[{a}, {b}], [{c}, {d}]]: λ = {l}, autovetor (1; {k:.4f}): A·v = λ·v", perto(a + b * k, l) and perto(c + d * k, l * k))
    for a, w in [(-1, 2), (1, 3), (0, 4), (-4, 5)]:
        M = [[a, -w], [w, a]]; x, y = rk2(M, (1, 0), 0.7)
        okk(f"CIV04 ex. 6 e 7: [[{a}, −{w}], [{w}, {a}]]: autovalores {a} ± {w}i; a órbita de (1; 0) é e^({a}t)(cos {w}t; sen {w}t)", perto(x, exp(a * 0.7) * cos(w * 0.7), 1e-7) and perto(y, exp(a * 0.7) * sin(w * 0.7), 1e-7))
    okk("CIV04 ex. 9: x' = −x: x(1) = 5/e; x' = −2x, x(0) = 9: x(0,5) = 9/e", perto(rk2([[-1, 0], [0, -2]], (5, 3), 1)[0], 5 / e, 1e-8) and perto(rk2([[-2, 0], [0, -1]], (9, 3), 0.5)[0], 9 / e, 1e-8))
    for l1, l2, xe, ye in [(-1, -3, 2, 1), (3, 1, -3, 2), (2, -2, 1, -1)]:
        M = sim2(l1, l2); e1 = -(M[0][0] * xe + M[0][1] * ye); e2 = -(M[1][0] * xe + M[1][1] * ye)
        okk(f"CIV04 ex. 10: com as constantes {e1} e {e2}, o equilíbrio é ({xe}; {ye})", perto(M[0][0] * xe + M[0][1] * ye + e1, 0) and perto(M[1][0] * xe + M[1][1] * ye + e2, 0))
    okk("CIV04 ex. 11: [[k, d], [d, k]] tem autovalores k + d e k − d (d = 2: k = −2 dá 0 e −4; k = −3 dá nó estável; k = 0 dá sela)", tipo([[-3, 2], [2, -3]]) == "nó estável" and tipo([[0, 2], [2, 0]]) == "sela" and perto((-2 + 2) * (-2 - 2), (-2) * (-2) - 4))
    for b, c, w in [(1, 4, 2), (2, 8, 4), (3, 3, 3), (4, 1, 2), (2, 2, 2)]:
        M = [[0, -b], [c, 0]]; x, y = rk2(M, (2, 0), 2 * pi / w)
        okk(f"CIV04 ex. 13 / chefão (c): x' = −{b}y, y' = {c}x: volta a (2; 0) depois de 2π/{w}, e {c}x² + {b}y² se conserva", abs(x - 2) < 1e-6 and abs(y) < 1e-6 and all(perto(c * q[0] ** 2 + b * q[1] ** 2, 4 * c, 1e-7) for q in (rk2(M, (2, 0), 0.3), rk2(M, (2, 0), 1.1))))
    # ex. 14 e chefão (d), (e): sistema não linear x' = x(a − y), y' = y(x − b)
    def rkn(a, b, p, T, n=20000):
        f = lambda x, y: (x * (a - y), y * (x - b)); h = T / n; x, y = p; Hs = []
        for i in range(n):
            k1 = f(x, y); k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1]); k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1]); k4 = f(x + h * k3[0], y + h * k3[1])
            x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
            if i % 500 == 0: Hs.append(x - b * log(x) + y - a * log(y))
        return x, y, Hs
    for a, b in [(2, 3), (1, 1), (4, 2)]:
        hh = 1e-6; f = lambda x, y: x * (a - y); g = lambda x, y: y * (x - b)
        J = [[(f(b + hh, a) - f(b - hh, a)) / (2 * hh), (f(b, a + hh) - f(b, a - hh)) / (2 * hh)], [(g(b + hh, a) - g(b - hh, a)) / (2 * hh), (g(b, a + hh) - g(b, a - hh)) / (2 * hh)]]
        x, y, Hs = rkn(a, b, (b * 1.3, a * 0.8), 12)
        okk(f"CIV04 ex. 14 / chefão (d), (e): a = {a}, b = {b}: o jacobiano em ({b}; {a}) é [[0, −{b}], [{a}, 0]] (det {a * b}, traço 0); em (0; 0) os autovalores são {a} e −{b}; H = x − b ln x + y − a ln y fica constante numa órbita integrada até t = 12", all(abs(u - v) < 1e-5 for u, v in zip(J[0] + J[1], [0, -b, a, 0])) and max(Hs) - min(Hs) < 1e-8 and perto(f(1e-6, 0) / 1e-6, a) and perto(g(0, 1e-6) / 1e-6, -b))
    okk("CIV04 ex. 15: na espiral de parte real −a, a distância à origem cai à metade em ln 2/a (a = 1, 2, 0,25)", all(perto(hypot(*rk2([[-a, -3], [3, -a]], (2.5, 0), log(2) / a)), 1.25, 1e-7) for a in (1, 2, 0.25)))
_civ04()

# ---------- CIV05 ----------
def _civ05():
    def L(f, s, T=None, n=40000):
        T = T or 60 / s + 5
        return simpson(lambda t: f(t) * exp(-s * t), 0, T, n)
    def rk(f, y0, v0, T, h=0.0005):
        y, v, t = y0, v0, 0.0
        for _ in range(round(T / h)):
            k1y, k1v = v, f(t, y, v); k2y, k2v = v + h / 2 * k1v, f(t + h / 2, y + h / 2 * k1y, v + h / 2 * k1v); k3y, k3v = v + h / 2 * k2v, f(t + h / 2, y + h / 2 * k2y, v + h / 2 * k2v); k4y, k4v = v + h * k3v, f(t + h, y + h * k3y, v + h * k3v)
            y += h / 6 * (k1y + 2 * k2y + 2 * k3y + k4y); v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); t += h
        return y
    def rk1(f, y0, T, h=0.0005):
        y, t = y0, 0.0
        for _ in range(round(T / h)):
            k1 = f(t, y); k2 = f(t + h / 2, y + h / 2 * k1); k3 = f(t + h / 2, y + h / 2 * k2); k4 = f(t + h, y + h * k3); y += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += h
        return y
    S = (0.5, 1, 2, 3.5, 5)
    okk("CIV05 Teorema 1: ∫e^(−2t) = 1/2; ∫e^(−5t) = 1/5; L{e^(3t)}(5) = 1/2", perto(L(lambda t: 1, 2), 0.5, 1e-7) and perto(L(lambda t: 1, 5), 0.2, 1e-7) and perto(L(lambda t: exp(3 * t), 5, 40), 0.5, 1e-7))
    okk("CIV05 tabela: 1 → 1/s; t → 1/s²; em 5 valores de s", all(perto(L(lambda t: 1, s), 1 / s, 1e-7) and perto(L(lambda t: t, s), 1 / s ** 2, 1e-7) for s in S))
    for a in (1, 2, 4, -0.3):
        okk(f"CIV05 tabela: e^(−{a}t) → 1/(s + {a}); t·e^(−{a}t) → 1/(s + {a})² (deslocamento), em 5 valores de s", all(perto(L(lambda t: exp(-a * t), s), 1 / (s + a), 1e-6) and perto(L(lambda t: t * exp(-a * t), s), 1 / (s + a) ** 2, 1e-6) for s in S))
    for w in (1, 2, 3, 5):
        okk(f"CIV05 tabela: sen({w}t) → {w}/(s² + {w * w}); cos({w}t) → s/(s² + {w * w}), em 5 valores de s", all(perto(L(lambda t: sin(w * t), s, n=80000), w / (s * s + w * w), 1e-6) and perto(L(lambda t: cos(w * t), s, n=80000), s / (s * s + w * w), 1e-6) for s in S))
    okk("CIV05 degrau em t = a → e^(−as)/s (a = 0,5, 2 e 4)", all(perto(simpson(lambda t: exp(-s * t), a, 60 / s + a, 40000), exp(-a * s) / s, 1e-7) for a in (0.5, 2, 4) for s in S))
    # regra da derivada, com várias funções
    for nome, f, df, f0 in [("e^(3t)", lambda t: exp(3 * t), lambda t: 3 * exp(3 * t), 1), ("cos 2t", lambda t: cos(2 * t), lambda t: -2 * sin(2 * t), 1), ("t²", lambda t: t * t, lambda t: 2 * t, 0), ("e^(−t)sen 3t", lambda t: exp(-t) * sin(3 * t), lambda t: exp(-t) * (3 * cos(3 * t) - sin(3 * t)), 0)]:
        okk(f"CIV05 Teorema 2: L{{f'}} = sF − f(0) para f = {nome}, em s = 5 e s = 7", all(perto(L(df, s, 16, 120000), s * L(f, s, 16, 120000) - f0, 1e-6) for s in (5, 7)))
    okk("CIV05 Teorema 2: 2ª derivada: L{f''} = s²F − s·f(0) − f'(0) para f = cos 2t (f'' = −4cos 2t), em s = 1 e 3", all(perto(L(lambda t: -4 * cos(2 * t), s, n=80000), s * s * L(lambda t: cos(2 * t), s, n=80000) - s, 1e-6) for s in (1, 3)))
    for c, k, a, s0 in [(3, 2, 4, 2), (6, 5, 3, 4), (4, 6, 1, 2)]:
        okk(f"CIV05 exemplo 1 / ex. 6: L{{{c} + {k}e^(−{a}t)}}({s0}) = {c / s0 + k / (s0 + a):.5f}", perto(L(lambda t: c + k * exp(-a * t), s0), c / s0 + k / (s0 + a), 1e-6))
    for a, b, y0 in [(2, 6, 5), (5, 25, 6), (3, 6, 5)]:
        yf = b / a; y = lambda t: yf + (y0 - yf) * exp(-a * t)
        okk(f"CIV05 exemplo 2: y' + {a}y = {b}, y(0) = {y0}: y = {yf} + {y0 - yf}e^(−{a}t) confere com a integração em t = 0,7; e {b}/(s(s + {a})) = {yf}/s − {yf}/(s + {a}) em 3 valores de s", perto(rk1(lambda t, yy: b - a * yy, y0, 0.7), y(0.7), 1e-8) and all(perto(b / (s * (s + a)), yf / s - yf / (s + a)) for s in (0.7, 2, 9)))
    for r1, r2, y0 in [(2, 3, 2), (3, 5, 4), (2, 5, 3)]:
        k1 = r2 * y0 / (r2 - r1); k2 = -r1 * y0 / (r2 - r1); y = lambda t: k1 * exp(-r1 * t) + k2 * exp(-r2 * t)
        okk(f"CIV05 exemplo 3: raízes −{r1} e −{r2}, y(0) = {y0}, y'(0) = 0: A = {k1}, B = {k2}; Y(s) confere com as frações em 3 valores de s e y(t) com a integração em t = 0,8", all(perto((y0 * s + (r1 + r2) * y0) / ((s + r1) * (s + r2)), k1 / (s + r1) + k2 / (s + r2)) for s in (0.3, 1, 4)) and perto(rk(lambda t, yy, v: -(r1 + r2) * v - r1 * r2 * yy, y0, 0, 0.8), y(0.8), 1e-8) and perto(L(y, 2), k1 / (2 + r1) + k2 / (2 + r2), 1e-6))
    okk("CIV05 Teorema 3: y' + 2y = 0, y(0) = 5: y = 5e^(−2t) (integração em t = 1) e Y = 5/(s + 2) (em s = 3)", perto(rk1(lambda t, y: -2 * y, 5, 1), 5 * exp(-2), 1e-8) and perto(L(lambda t: 5 * exp(-2 * t), 3), 1, 1e-6))
    okk("CIV05 Teorema 4 / ex. 15: Y = 20/(s(s + 4)) é a transformada de 5(1 − e^(−4t)), que tende a 5 = lim sY", all(perto(L(lambda t: 5 * (1 - exp(-4 * t)), s), 20 / (s * (s + 4)), 1e-6) for s in (1, 2.5)) and perto(1e-9 * 20 / (1e-9 * (1e-9 + 4)), 5, 1e-8))
    for a, b in [(1, 3), (2, 5)]:
        okk(f"CIV05 ex. 10: 1/((s + {a})(s + {b})) = (1/{b - a})·[1/(s + {a}) − 1/(s + {b})], e é a transformada de (e^(−{a}t) − e^(−{b}t))/{b - a}", all(perto(1 / ((s + a) * (s + b)), (1 / (s + a) - 1 / (s + b)) / (b - a)) for s in (0.4, 2, 7)) and perto(L(lambda t: (exp(-a * t) - exp(-b * t)) / (b - a), 2), 1 / ((2 + a) * (2 + b)), 1e-6))
    okk("CIV05 ex. 12: y' + 2y = 10, y(0) = 0: y(1) = 5(1 − e^(−2)); ex. 14: y'' + 4y = 0, y(0) = 0, y'(0) = 6: y(1) = 3 sen 2 (integração numérica)", perto(rk1(lambda t, y: 10 - 2 * y, 0, 1), 5 * (1 - exp(-2)), 1e-8) and perto(rk(lambda t, y, v: -4 * y, 0, 6, 1), 3 * sin(2), 1e-8))
    okk("CIV05 chefão (d): L{t sen t} = 2s/(s² + 1)² em 4 valores de s; e (t/2)sen t resolve y'' + y = cos t com repouso inicial (integração em t = 9)", all(perto(L(lambda t: t * sin(t), s, n=80000), 2 * s / (s * s + 1) ** 2, 1e-6) for s in (0.5, 1, 2, 4)) and perto(rk(lambda t, y, v: cos(t) - y, 0, 0, 9), 4.5 * sin(9), 1e-7))
    okk("CIV05 chefão (c): com f = sen ωt, s²F − ω = −ω²F dá F = ω/(s² + ω²) (ω = 3, s = 2: 3/13)", perto(2 * 2 * (3 / 13) - 3, -9 * (3 / 13)))
_civ05()

# ---------- CIV06 ----------
def _civ06():
    h = 1e-3
    def ut(u, x, t): return (u(x, t + h) - u(x, t - h)) / (2 * h)
    def utt(u, x, t): return (u(x, t + h) - 2 * u(x, t) + u(x, t - h)) / h ** 2
    def uxx(u, x, t): return (u(x + h, t) - 2 * u(x, t) + u(x - h, t)) / h ** 2
    PT = [(0.4, 0.3), (1.3, 0.7), (2.6, 0.1)]
    def calor_ok(u, k, tol=2e-4): return all(abs(ut(u, x, t) - k * uxx(u, x, t)) < tol * (1 + abs(ut(u, x, t))) for x, t in PT)
    def onda_ok(u, c, tol=2e-4): return all(abs(utt(u, x, t) - c * c * uxx(u, x, t)) < tol * (1 + abs(utt(u, x, t))) for x, t in PT)
    okk("CIV06 Teorema 1: e^(−4t)sen 2x resolve u_t = u_xx e zera nas pontas; e^(−t)sen 2x não resolve", calor_ok(lambda x, t: exp(-4 * t) * sin(2 * x), 1) and abs(exp(-1) * sin(2 * pi)) < 1e-12 and not calor_ok(lambda x, t: exp(-t) * sin(2 * x), 1))
    okk("CIV06 Teorema 2: 4e^(−0,5t)sen x + 2e^(−4,5t)sen 3x resolve u_t = 0,5u_xx; em t = 0,5 os fatores são 78% e 11%", calor_ok(lambda x, t: 4 * exp(-0.5 * t) * sin(x) + 2 * exp(-4.5 * t) * sin(3 * x), 0.5) and abs(exp(-0.25) - 0.78) < 5e-3 and abs(exp(-2.25) - 0.11) < 5e-3)
    okk("CIV06 Teorema 3: cos 6t·sen 2x resolve u_tt = 9u_xx", onda_ok(lambda x, t: cos(6 * t) * sin(2 * x), 3))
    okk("CIV06 Teorema 4: e^(−9) = 0,00012 e cos 3 = −0,99", abs(exp(-9) - 0.00012) < 5e-6 and abs(cos(3) + 0.99) < 5e-4)
    for k, n in [(1, 1), (2, 3), (0.5, 2), (5, 4)]:
        okk(f"CIV06 modo do calor: e^(−{k * n * n}t)sen {n}x resolve u_t = {k}u_xx (ex. 1: λ = {k * n * n})", calor_ok(lambda x, t: exp(-k * n * n * t) * sin(n * x), k, 5e-4))
    for c, n in [(1, 1), (3, 2), (2, 5), (4, 3)]:
        okk(f"CIV06 modo da onda: cos({n * c}t)sen {n}x resolve u_tt = {c * c}u_xx (ex. 6: ω = {n * c}); o período comum é 2π/{c}", onda_ok(lambda x, t: cos(n * c * t) * sin(n * x), c, 1e-3) and perto(cos(n * c * (0.3 + 2 * pi / c)), cos(n * c * 0.3)))
    okk("CIV06 ex. 5: e^(−t)cos x, e^(−9t)sen 3x resolvem u_t = u_xx; e^(−2t)sen 2x, cos t·sen x, e^(t)sen x, e^(−3t)sen 3x e t·sen x não", calor_ok(lambda x, t: exp(-t) * cos(x), 1) and calor_ok(lambda x, t: exp(-9 * t) * sin(3 * x), 1, 1e-3) and not any(calor_ok(u, 1) for u in [lambda x, t: exp(-2 * t) * sin(2 * x), lambda x, t: cos(t) * sin(x), lambda x, t: exp(t) * sin(x), lambda x, t: exp(-3 * t) * sin(3 * x), lambda x, t: t * sin(x)]))
    # coeficientes das séries de senos por integral numérica
    bn = lambda f, n: 2 / pi * simpson(lambda x: f(x) * sin(n * x), 0, pi, 4000)
    okk("CIV06 série de senos do patamar: b_n = 4/(nπ) para n ímpar e 0 para n par (n até 9)", all(abs(bn(lambda x: 1, n) - (4 / (n * pi) if n % 2 else 0)) < 1e-9 for n in range(1, 10)))
    tri = lambda x: x if x < pi / 2 else pi - x
    okk("CIV06 série de senos do triângulo: b_n = 4 sen(nπ/2)/(πn²) (n até 9)", all(abs(2 / pi * (simpson(lambda x: x * sin(n * x), 0, pi / 2, 2000) + simpson(lambda x: (pi - x) * sin(n * x), pi / 2, pi, 2000)) - 4 * sin(n * pi / 2) / (pi * n * n)) < 1e-9 for n in range(1, 10)))
    okk("CIV06 ex. 9: de 3 sen x − 2 sen 4x, a integral dá b₁ = 3, b₄ = −2 e b₂ = 0", abs(bn(lambda x: 3 * sin(x) - 2 * sin(4 * x), 1) - 3) < 1e-9 and abs(bn(lambda x: 3 * sin(x) - 2 * sin(4 * x), 4) + 2) < 1e-9 and abs(bn(lambda x: 3 * sin(x) - 2 * sin(4 * x), 2)) < 1e-9)
    # calor por diferenças explícitas contra a série (triângulo e patamar)
    def ftcs(f, k, T, M=120):
        hx = pi / M; dt = 0.2 * hx * hx / k; st = int(T / dt) + 1; d = T / st; v = [0 if i in (0, M) else f(i * hx) for i in range(M + 1)]
        for _ in range(st): v = [0] + [v[i] + k * d / hx ** 2 * (v[i + 1] - 2 * v[i] + v[i - 1]) for i in range(1, M)] + [0]
        return v[M // 2]
    for nome, f, b in [("triângulo", tri, lambda n: 4 * sin(n * pi / 2) / (pi * n * n)), ("patamar", lambda x: 1, lambda n: 4 / (n * pi) if n % 2 else 0)]:
        for k, T in [(1, 0.3), (0.5, 1.2)]:
            serie = sum(b(n) * sin(n * pi / 2) * exp(-k * n * n * T) for n in range(1, 200))
            okk(f"CIV06 calor, {nome}, k = {k}, t = {T}: no meio da barra a série dá {serie:.4f}, como a simulação por diferenças numa grade", abs(ftcs(f, k, T) - serie) < 2e-3)
    # onda: série contra d'Alembert
    def ext(g):
        def e(x):
            y = x % (2 * pi)
            return g(y) if y <= pi else -g(2 * pi - y)
        return e
    ft = ext(tri)
    okk("CIV06 onda, triângulo: a série coincide com d'Alembert (metade da forma inicial para cada lado) em 4 pontos e instantes", all(abs(sum(4 * sin(n * pi / 2) / (pi * n * n) * sin(n * x) * cos(n * c * t) for n in range(1, 4000)) - (ft(x - c * t) + ft(x + c * t)) / 2) < 1e-3 for x, t, c in [(1, 0.4, 1), (2, 1.3, 2), (0.5, 2.2, 1), (pi / 2, pi, 1)]))
    okk("CIV06 chefão (c): F(x − ct) + G(x + ct) resolve a equação da onda (F = e^(−x²), G = sen 2x·x, c = 1,7)", onda_ok(lambda x, t: exp(-(x - 1.7 * t) ** 2) + sin(2 * (x + 1.7 * t)) * (x + 1.7 * t), 1.7, 2e-3))
    okk("CIV06 chefão (d): sen nx·cos nct = ½[sen n(x − ct) + sen n(x + ct)] (n = 3, c = 2, 3 pontos)", all(perto(sin(3 * x) * cos(6 * t), (sin(3 * (x - 2 * t)) + sin(3 * (x + 2 * t))) / 2) for x, t in PT))
    # exemplos e exercícios com valores
    okk("CIV06 exemplo 1: 4e^(−2t)sen 2x resolve u_t = 0,5u_xx; fator em t = 0,5: e^(−1) = 0,368", calor_ok(lambda x, t: 4 * exp(-2 * t) * sin(2 * x), 0.5) and abs(exp(-1) - 0.368) < 5e-4)
    okk("CIV06 exemplo 2 / ex. 11: 4e^(−0,25) − 2e^(−2,25) = 2,904; 5e^(−0,5) − 2e^(−4,5) = 3,010", abs(4 * exp(-0.25) - 2 * exp(-2.25) - 2.904) < 6e-4 and abs(5 * exp(-0.5) - 2 * exp(-4.5) - 3.010) < 6e-4)
    okk("CIV06 exemplo 3: 3cos(4t)sen 2x resolve u_tt = 4u_xx e volta em 2π/4", onda_ok(lambda x, t: 3 * cos(4 * t) * sin(2 * x), 2) and perto(cos(4 * (0.2 + 2 * pi / 4)), cos(0.8)))
    okk("CIV06 ex. 2, 3, 8 e 12: 6e^(−1) = 2,207; ln 2/0,5 = 1,386; 4cos 2 = −1,665; 2cos 3 = −1,980", abs(6 * exp(-1) - 2.207) < 6e-4 and abs(log(2) / 0.5 - 1.386) < 6e-4 and abs(4 * cos(2) + 1.665) < 6e-4 and abs(2 * cos(3) + 1.980) < 6e-4)
    for L, n, k in [(2, 3, 4), (5, 5, 1)]:
        lam = k * (n * pi / L) ** 2
        okk(f"CIV06 ex. 10: barra de comprimento {L}: e^(−λt)sen({n}πx/{L}) com λ = {k * n * n / (L * L)}π² resolve u_t = {k}u_xx e zera em x = {L}", all(abs(ut(lambda x, t: exp(-lam * t) * sin(n * pi * x / L), x, t) - k * uxx(lambda x, t: exp(-lam * t) * sin(n * pi * x / L), x, t)) < 1e-3 * (1 + abs(lam)) for x, t in [(0.4, 0.01), (1.3, 0.02)]) and abs(sin(n * pi)) < 1e-9)
    okk("CIV06 ex. 13: o perfil reto 20 + 12x (de 20 a 80 em comprimento 5) tem u_xx = 0 e vale 44 em x = 2", abs(uxx(lambda x, t: 20 + 12 * x, 2, 0)) < 1e-6 and 20 + 12 * 2 == 44 and 20 + 12 * 5 == 80)
    okk("CIV06 ex. 15: corda de comprimento 3 com período 2: c = 3; cos(πct/L)·sen(πx/L) resolve a equação e repete em t = 2", onda_ok(lambda x, t: cos(pi * 3 * t / 3) * sin(pi * x / 3), 3, 1e-3) and perto(cos(pi * (0.3 + 2)), cos(pi * 0.3)))
    # chefão (b) e (e)
    E = lambda t: simpson(lambda x: sum(4 * sin(n * pi / 2) / (pi * n * n) * sin(n * x) * exp(-n * n * t) for n in range(1, 40)) ** 2, 0, pi, 400)
    okk("CIV06 chefão (b): para o triângulo, ∫u² dx diminui com o tempo (t = 0; 0,1; 0,5; 1; 2)", E(0) > E(0.1) > E(0.5) > E(1) > E(2) > 0)
    for kt in (0.5, 1, 2):
        u = sum(4 / (n * pi) * sin(n * pi / 2) * exp(-n * n * kt) for n in range(1, 400, 2)); a1 = 4 / pi * exp(-kt)
        okk(f"CIV06 chefão (e): patamar, kt = {kt}: no meio u = {u:.6f}; a aproximação (4/π)e^(−kt) erra menos que (4/3π)e^(−9kt)", abs(u - a1) < 4 / (3 * pi) * exp(-9 * kt) and (kt != 1 or abs(abs(u - a1) / a1 - 1e-4) < 3e-5))
_civ06()

print("\n" + ("tudo certo" if not falhas else f"{falhas} FALHA(S)"))
