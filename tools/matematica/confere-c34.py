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

print("\n" + ("tudo certo" if not falhas else f"{falhas} FALHA(S)"))
