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

print("\n" + ("tudo certo" if not falhas else f"{falhas} FALHA(S)"))
