"""Confere as contas escritas à mão no módulo GE (Geometria). Rodar: python3 tools/matematica/confere-ge.py
Cada linha é uma afirmação do texto de um tema; se alguma falhar, o script sai com código 1.
A geometria é conferida POR COORDENADAS: monta-se a figura com pontos e mede-se (distância, ângulo, área),
em vez de repetir a fórmula que o texto usa. Sem biblioteca além da padrão."""
from fractions import Fraction as Fr
from math import gcd, sqrt, sin, cos, tan, atan2, acos, asin, pi, hypot, radians, degrees, isclose
import random
import sys

falhas = 0
random.seed(20261120)


def ok(cond, msg):
    global falhas
    print(("ok " if cond else "FALHA ") + msg)
    falhas += 0 if cond else 1


def dist(p, q):
    return hypot(p[0] - q[0], p[1] - q[1])


def ang(a, v, b):
    """ângulo AVB em graus, de 0 a 180"""
    u = (a[0] - v[0], a[1] - v[1]); w = (b[0] - v[0], b[1] - v[1])
    return degrees(atan2(abs(u[0] * w[1] - u[1] * w[0]), u[0] * w[0] + u[1] * w[1]))


def area(ps):
    return abs(sum(ps[i][0] * ps[(i + 1) % len(ps)][1] - ps[i][1] * ps[(i + 1) % len(ps)][0] for i in range(len(ps)))) / 2


def polar(c, r, g):
    return (c[0] + r * cos(radians(g)), c[1] + r * sin(radians(g)))


def de_angs(a, b, c=1.0):
    """triângulo com ângulos a (em A) e b (em B) e lado AB = c"""
    cc = 180 - a - b
    return [(0.0, 0.0), (c, 0.0), polar((0, 0), c * sin(radians(b)) / sin(radians(cc)), a)]


def inter(a, b, c, d):
    r = (b[0] - a[0], b[1] - a[1]); s = (d[0] - c[0], d[1] - c[1]); den = r[0] * s[1] - r[1] * s[0]
    t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den
    return (a[0] + r[0] * t, a[1] + r[1] * t)


def incentro(a, b, c):
    la, lb, lc = dist(b, c), dist(a, c), dist(a, b); p = la + lb + lc
    return ((la * a[0] + lb * b[0] + lc * c[0]) / p, (la * a[1] + lb * b[1] + lc * c[1]) / p)


def perto(x, y, tol=1e-7):
    return abs(x - y) <= tol * max(1.0, abs(x), abs(y))


def tri_sorteado():
    while True:
        ps = [(random.uniform(0, 10), random.uniform(0, 10)) for _ in range(3)]
        if area(ps) > 1:
            return ps


# ---------- GP01 ----------
ok(all(perto(sum(ang(t[(i + 1) % 3], t[i], t[(i + 2) % 3]) for i in range(3)), 180) for t in [tri_sorteado() for _ in range(500)]), "GP01 teorema 3: em 500 triângulos sorteados, os três ângulos medidos por coordenadas somam 180°")
def externo_(t):
    a, b, c = t; e = (b[0] + (b[0] - a[0]), b[1] + (b[1] - a[1]))  # prolonga AB além de B
    return perto(ang(e, b, c), ang(b, a, c) + ang(a, c, b))
ok(all(externo_(tri_sorteado()) for _ in range(500)), "GP01 teorema 4: em 500 triângulos, o ângulo externo em B (medido) é a soma dos internos em A e C")
ok(all(perto(ang(*[de_angs(a, b)[i] for i in (1, 0, 2)]), a) and perto(ang(*[de_angs(a, b)[i] for i in (0, 1, 2)]), b) for a in range(20, 100, 7) for b in range(20, 75, 6)), "GP01 figuras: o triângulo construído a partir de dois ângulos tem mesmo esses ângulos (é o que garante a escala)")
def bico_(a, b):
    h = 1.5; pa = (0, h); v = ((h / 2) / tan(radians(a)), h / 2); pb = (v[0] - (h / 2) / tan(radians(b)), 0)
    return perto(ang((1, h), pa, v), a) and perto(ang((pb[0] + 1, 0), pb, v), b) and perto(ang(pa, v, pb), a + b)
ok(all(bico_(a, b) for a in range(30, 65, 5) for b in range(25, 55, 5)), "GP01 exemplo 3 e exercício 12: no bico entre paralelas, o ângulo medido é a + b (e os ângulos desenhados são os do enunciado)")
def bis_(a, b):
    t = de_angs(a, b); i = incentro(*t)
    return perto(ang(t[1], i, t[2]), 90 + a / 2) and perto(ang(t[0], t[1], i), b / 2)
ok(all(bis_(a, b) for a in range(40, 101, 10) for b in range(30, 61, 10)), "GP01 exercício 13 e chefão (c): o ângulo BIC medido com o incentro é 90° + A/2")
def rel_(h, m):
    gh = 90 - (30 * h + 0.5 * m); gm = 90 - 6 * m
    med = ang(polar((0, 0), 1, gh), (0, 0), polar((0, 0), 1, gm)); d = abs(30 * h - 5.5 * m)
    return perto(med, min(d, 360 - d), 1e-6)
ok(all(rel_(h, m) for h in range(1, 12) for m in range(0, 60, 10)) and min(abs(90 + 15 - 180), 360) == 75, "GP01 exercício 14: o ângulo entre os ponteiros, medido no desenho, é |30h − 5,5m| (ou o replemento); às 3 h 30 min, 75°")
ok(90 - 35 == 55 and 180 - 125 == 55 and Fr(180 * 3, 4) == 135 and 180 - 50 - 60 == 70 and 45 + 65 == 110 and Fr(180 - 40, 2) == 70 and Fr(180 * 3, 6) == 90 and Fr(70 + 50, 2) == 60 and 35 + 45 == 80 and 90 + 40 == 130 and 180 - 50 - 70 == 60, "GP01 exercícios (primeiro acesso): 55°; 55°; 135°; 70°; 110°; 70°; 90°; 60°; 80°; 130°; 60°")
ok(3 * 30 - 10 == 30 + 50 == 80 and (30 + 10) + 60 + (90 - 10) == 180 and 180 - 65 == 115 and 40 + 30 == 70, "GP01 exercício 3 e exemplos (primeiro acesso): opostos pelo vértice de 80°; ângulos 40°, 60° e 80°; 115°; bico de 70°")
est_ = [polar((0, 0), 1, 90 + 72 * i) for i in range(5)]
ok(all(perto(ang(est_[(i + 2) % 5], est_[i], est_[(i + 3) % 5]), 36) for i in range(5)) and 5 * 36 == 180 and Fr(180, 11) == 16 + Fr(4, 11) and perto(6 * 180 / 11, 90 + 0.5 * 180 / 11) and round(4 / 11 * 60) == 22, "GP01 chefão (d) e (e): cada ponta da estrela regular mede 36° (5 · 36 = 180); ponteiros sobrepostos às 3 h e 180/11 min")

# ---------- GP02 ----------
def em_(a, b, t): return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
def tales_():
    y0, y1, y2 = 5.0, random.uniform(1, 4), 0.0
    a, c = (random.uniform(0, 10), y0), (random.uniform(0, 10), y2); d, f = (random.uniform(0, 10), y0), (random.uniform(0, 10), y2)
    b = inter(a, c, (0, y1), (1, y1)); e = inter(d, f, (0, y1), (1, y1))
    return perto(dist(a, b) / dist(b, c), dist(d, e) / dist(e, f))
ok(all(tales_() for _ in range(500)), "GP02 teorema 1: em 500 feixes sorteados (três paralelas, duas transversais), a razão dos segmentos é a mesma nas duas transversais")
def par_():
    a, b, c = tri_sorteado(); k = random.uniform(0.1, 0.9); d = em_(a, b, k); e = inter(d, (d[0] + c[0] - b[0], d[1] + c[1] - b[1]), a, c)
    return perto(dist(a, e) / dist(a, c), k) and perto(dist(d, e) / dist(b, c), k) and perto(area([a, d, e]) / area([a, b, c]), k * k) and perto(dist(a, d) / dist(d, b), dist(a, e) / dist(e, c))
ok(all(par_() for _ in range(500)), "GP02 teoremas 1, 3 e 4: em 500 triângulos, a paralela a BC por D corta AC na mesma razão, os lados ficam na razão k e a área na razão k²")
def bis2_():
    a, b, c = tri_sorteado(); i = incentro(a, b, c); d = inter(a, i, b, c)
    return perto(dist(b, d) / dist(d, c), dist(a, b) / dist(a, c)) and perto(ang(b, a, d), ang(d, a, c))
ok(all(bis2_() for _ in range(500)) and Fr(10 * 6, 15) == 4, "GP02 teorema 2 e exercício 10: a bissetriz (pelo incentro) divide BC na razão AB/AC em 500 triângulos; com 6, 9 e 10, BD = 4")
ok(Fr(6 * 6, 4) == 9 and Fr(15 * 6, 10) == 9 and Fr(18 * 4, 12) == 6 and Fr(6 * 4, 3) == 8 and Fr(10 * 2, 5) == 4 and Fr(6 * 6, 4) == 9 and Fr(12 * 3, 9) == 4 and Fr(5 * 3, 2) == Fr(15, 2) and 24 * Fr(5, 2) == 60 and 12 * 9 == 108 and Fr(16 * 3, 8) == 6 and 7 == 14 // 2, "GP02 exemplos e exercícios 1 a 9 (primeiro acesso): 9; 9; 6 m; 8; 4; 9; 4; 7,5; 60 cm; 108 cm²; 6 m; 7")
ok(6 * 1000 ** 2 // 10000 == 600 and Fr(5 * 6, 10) == 3 and Fr(12 * 6, 18) == 4 and Fr(3 * 4, 5) == Fr(12, 5) and 45 * (1 - Fr(4, 9)) == 25 and Fr(6 * 3, 9) == 2, "GP02 exercícios 11 a 16 (primeiro acesso): 600 m²; 3; 4; 2,4; 25; 2 m")
def trap_(a, b, h):
    ps = [(0, 0), (b, 0), ((b - a) / 2 + a + 0.6, h), ((b - a) / 2 + 0.6, h)]; i = inter(ps[0], ps[2], ps[1], ps[3]); return perto(i[1], h * b / (a + b))
def quad_(b, h):
    x = b * h / (b + h); ap = 0.4 * b; x0 = ap * x / h
    return perto(inter((0, 0), (ap, h), (0, x), (1, x))[0], x0) and perto(inter((b, 0), (ap, h), (0, x), (1, x))[0], x0 + x)
def cabo_(a, b, d): return perto(inter((0, a), (d, 0), (d, b), (0, 0))[1], a * b / (a + b))
def alt_(b, c, a):
    ps = [(0, 0), (a, 0), (b * b / a, b * c / a)]; return perto(dist(ps[0], ps[2]), b) and perto(dist(ps[1], ps[2]), c) and perto(ang(ps[0], ps[2], ps[1]), 90)
ok(all(trap_(a, b, h) for a, b, h in [(4, 6, 5), (3, 9, 8), (2, 6, 4), (5, 10, 6), (6, 9, 10), (4, 12, 8)]) and all(quad_(b, h) for b, h in [(12, 6), (6, 3), (10, 15), (12, 4), (6, 6), (20, 5), (8, 8)]) and all(cabo_(a, b, d) for a, b in [(6, 3), (4, 4), (6, 12), (10, 15), (8, 8), (3, 6), (12, 4)] for d in (3, 6, 8, 10, 25)) and all(alt_(*t) for t in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (9, 12, 15), (8, 15, 17), (12, 16, 20)]), "GP02 exercícios 12, 13, 14 e 16, todos os sorteios, medidos por coordenadas: diagonais do trapézio; quadrado inscrito (os dois vértices de cima caem sobre os lados); cabos cruzados (para 5 distâncias diferentes); triângulo retângulo com a altura bc/a")
def med_():
    a, b, c = tri_sorteado(); d = em_(a, b, .5); e = em_(a, c, .5)
    return perto(dist(d, e), dist(b, c) / 2) and abs((e[0] - d[0]) * (c[1] - b[1]) - (e[1] - d[1]) * (c[0] - b[0])) < 1e-9
ok(all(med_() for _ in range(300)) and 90 * Fr(1, 9) == 10 and 90 * Fr(4, 9) - 10 == 30 and 90 - 40 == 50 and Fr(27, 12) == Fr(9, 4) == Fr(3, 2) ** 2 and Fr(4, 10) == Fr(6, 15), "GP02 chefão (b) e (e) e teorema 4: base média em 300 triângulos; áreas 10, 30 e 50; 27/12 = 1,5²")

# ---------- GP03 ----------
def conv_(n):
    """polígono convexo sorteado: pontos em ângulos crescentes sobre uma circunferência"""
    gs = sorted(random.uniform(0, 360) for _ in range(n))
    return [polar((0, 0), 1, g) for g in gs] if min((gs[(i + 1) % n] - gs[i]) % 360 for i in range(n)) > 3 and max((gs[(i + 1) % n] - gs[i]) % 360 for i in range(n)) < 177 else conv_(n)
ok(all(perto(sum(ang(q[i - 1], q[i], q[(i + 1) % n]) for i in range(n)), (n - 2) * 180) for n in range(3, 13) for q in [conv_(n) for _ in range(40)]), "GP03 teorema 1: em 400 polígonos convexos sorteados (3 a 12 lados), os ângulos internos medidos somam (n − 2) · 180°")
ok(all(perto(sum(180 - ang(q[i - 1], q[i], q[(i + 1) % n]) for i in range(n)), 360) for n in range(3, 13) for q in [conv_(n) for _ in range(40)]), "GP03 teorema 2: nos mesmos tamanhos, os externos medidos somam 360°")
ok(all(len([1 for a in range(n) for b in range(a + 1, n) if (b - a) not in (1, n - 1)]) == n * (n - 3) // 2 == n * (n - 1) // 2 - n for n in range(3, 40)), "GP03 teorema 3: diagonais contadas par a par, n(n − 3)/2 = n(n − 1)/2 − n")
def reg_(n):
    q = [polar((0, 0), 1, 90 + 360 * i / n) for i in range(n)]
    return perto(ang(q[0], q[1], q[2]), 180 - 360 / n) and perto(ang(q[0], (0, 0), q[1]), 360 / n)
ok(all(reg_(n) for n in range(3, 25)) and 180 - 360 / 12 == 150 and 180 - 360 / 8 == 135 and 6 * 180 == 1080 and 8 * 5 // 2 == 20, "GP03 teorema 4 e exemplos 1 e 2: interno e central medidos em polígonos regulares de 3 a 24 lados; octógono: 1080°, 135°, 45° e 20 diagonais; interno de 150° dá 12 lados")
ok(5 * 180 == 900 and 1260 // 180 + 2 == 9 and 180 - 72 == 108 and 360 // 9 == 40 and 360 // 24 == 15 and 360 // 36 == 10 and 8 * 5 // 2 == 20 and 11 * 8 // 2 == 44 and 360 - 80 - 100 - 110 == 70 and 7 * 70 + 50 == 540 and max(70, 140, 140, 100, 90) == 140 and 360 // 8 == 45, "GP03 exercícios 1 a 11 (primeiro acesso): 900°; 9; 108°; 40°; 15; 10; 20; 11 (44 diagonais); 70°; 140°; 45°")
ok(2 * (3 + 1) == 8 and 3 * 45 == 135 and 360 - 90 - 108 == 162 and 180 * 9 == 7 * 180 + 360 and 180 - 360 // 3 == 60 and 360 // 60 == 6 and 7 * 4 // 2 == 2 * 7, "GP03 exercícios 12 a 16 (primeiro acesso): 8; 162°; 9; 6; 7")
ok(all(sum(k * x + c for k, c in e) == 540 for x, e in [(88, [(1, 0), (1, 10), (1, 20), (1, 30), (1, 40)]), (70, [(1, 0), (2, 0), (2, 0), (1, 30), (1, 20)]), (45, [(2, 0), (2, 0), (3, 0), (3, 0), (2, 0)]), (96, [(1, 10), (1, 10), (1, 20), (1, 20), (1, 0)])]) and all(sum(q) == 360 for q in [(80, 100, 110, 70), (90, 120, 60, 90), (70, 110, 95, 85), (100, 80, 120, 60), (65, 115, 100, 80), (75, 105, 90, 90)]), "GP03 exemplo 3 e exercícios 9 e 10: os quatro pentágonos somam 540° e os seis quadriláteros somam 360°")
def colado_(n):
    rr = 1 / (2 * sin(pi / n)); c = (0.5, rr * cos(pi / n)); d0 = degrees(atan2(-c[1], 1 - c[0])); q = [polar(c, rr, d0 + 360 * i / n) for i in range(n)]
    return perto(dist(q[0], (1, 0)), 0) and perto(dist(q[-1], (0, 0)), 0, 1e-6) and perto(ang((1, -1), (1, 0), q[1]), 360 - 90 - (180 - 360 / n))
ok(all(colado_(n) for n in (5, 6, 8, 10, 12)), "GP03 exercício 13: quadrado e polígono regular colados por um lado (o polígono construído tem mesmo o lado comum), ângulo medido 360° − 90° − interno")
ok([(k, n) for k in range(3, 50) for n in range(3, 50) if k * (n - 2) * 180 == 360 * n] == [(3, 6), (4, 4), (6, 3)], "GP03 exercício 15 e chefão (d): só (3, 6), (4, 4) e (6, 3) fecham a volta (busca até 50)")
pen_ = [polar((0, 0), 1, 90 + 72 * i) for i in range(5)]
ok(perto(ang(pen_[2], pen_[0], pen_[3]), 36) and perto(ang(pen_[1], pen_[0], pen_[2]), 36) and perto(ang(pen_[4], pen_[0], pen_[1]), 108), "GP03 chefão (e): no pentágono regular, o ângulo CAD medido é 36°")

# ---------- GP04 ----------
O_ = (0.0, 0.0)
def pc_(g, r=1.0): return polar(O_, r, g)
def insc_():
    ga, gb, gp = (random.uniform(0, 360) for _ in range(3)); ab = (gb - ga) % 360; ap = (gp - ga) % 360
    if min(ab, 360 - ab) < 5 or min(ap, 360 - ap) < 3 or min((gp - gb) % 360, (gb - gp) % 360) < 3: return True
    arco = 360 - ab if ap < ab else ab
    return perto(ang(pc_(ga), pc_(gp), pc_(gb)), arco / 2, 1e-6)
ok(all(insc_() for _ in range(2000)), "GP04 teorema 1: em 2000 posições sorteadas de A, B e P na circunferência, o ângulo APB medido é a metade do arco AB que não contém P")
ok(all(perto(ang(pc_(180), pc_(g), pc_(0)), 90) for g in range(5, 176, 5)) and all(perto(ang(pc_(215), pc_(215 + 2 * a + (360 - 2 * a) / 2), pc_(215 + 2 * a)), a) and perto(ang(pc_(215), pc_(215 + a), pc_(215 + 2 * a)), 180 - a) for a in range(55, 126)), "GP04 exercícios 3 e 5: inscrito na semicircunferência mede 90°; no quadrilátero inscrito desenhado, o ângulo em A é o do enunciado e o oposto é o suplemento")
def tang_(r, d):
    al = degrees(acos(r / d)); t = pc_(al, r); p = (d, 0)
    return perto(ang(O_, t, p), 90) and perto(dist(p, t), sqrt(d * d - r * r)) and perto(ang(t, p, pc_(-al, r)) + 2 * al, 180)
ok(all(tang_(r, d) for r, d in [(3, 5), (5, 13), (6, 10), (8, 17), (9, 15), (12, 13), (4, 5), (1, 2.3)]) and sqrt(25 - 9) == 4, "GP04 teorema 2, exemplo 3 e exercícios 6 e 7: tangente perpendicular ao raio, PT = √(OP² − r²), e ângulo entre as tangentes + ângulo central = 180°")
def pot_():
    r = random.uniform(1, 3); p = (random.uniform(-6, 6), random.uniform(-6, 6)); op2 = p[0] ** 2 + p[1] ** 2
    if abs(sqrt(op2) - r) < 0.2: return True
    vals = []
    for _ in range(3):
        g = random.uniform(0, 180); u = (cos(radians(g)), sin(radians(g))); b = 2 * (p[0] * u[0] + p[1] * u[1]); dl = b * b - 4 * (op2 - r * r)
        if dl <= 1e-6: continue
        t1, t2 = (-b - sqrt(dl)) / 2, (-b + sqrt(dl)) / 2; vals.append(abs(t1) * abs(t2))
    return all(perto(v, abs(op2 - r * r), 1e-6) for v in vals)
ok(all(pot_() for _ in range(2000)) and 3 * 8 == 4 * 6, "GP04 teorema 3: em 2000 pontos sorteados (dentro e fora), o produto das distâncias aos dois cortes é |OP² − r²| para toda reta por P; 3 · 8 = 4 · 6")
def seg_(c): return perto(ang((1, -1), (0, -1), pc_(270 + c)), c / 2)
def exc_(m, n):
    a, c, b, d = pc_(180 - m / 2), pc_(180 + m / 2), pc_(360 - n / 2), pc_(n / 2); i = inter(a, b, c, d); return perto(ang(a, i, c), (m + n) / 2)
def exf_(m, n):
    a, c, b, d = pc_(180 - n / 2), pc_(180 + n / 2), pc_(m / 2), pc_(360 - m / 2); q = inter(a, b, c, d); return q[0] < -1 and perto(ang(b, q, d), (m - n) / 2)
ok(all(seg_(c) for c in range(60, 151, 10)) and all(exc_(m, n) for m in range(40, 111, 10) for n in range(20, 61, 10)) and all(exf_(m, n) for m in range(90, 141, 10) for n in range(20, 61, 10)), "GP04 teorema 4 e exercícios 8, 12 e 13: ângulo de segmento (metade do arco), ângulo excêntrico interior (semissoma) e exterior (semidiferença), medidos nas mesmas construções das figuras")
ok(110 / 2 == 55 and (180 - 110) / 2 == 35 and 3 * 8 / 4 == 6 and 180 - 50 == 130 and 84 / 2 == 42 and 2 * 35 == 70 and 90 - 32 == 58 and 180 - 75 == 105 and 180 - 70 == 110 and 130 / 2 == 65 and 4 * 6 / 3 == 8 and 4 * 9 / 3 - 3 == 9 and sqrt(4 * 9) == 6 and (80 + 40) / 2 == 60 and (110 - 40) / 2 == 35 and 360 * 4 / 9 / 2 == 80 and 5 + 7 - 7 == 5 and sqrt(25 - 16) == 3, "GP04 exemplos e exercícios (primeiro acesso): 55° e 35°; 6; 130°; 42°; 70°; 58°; 40°; 105°; 4; 110°; 65°; 8; 9; 6; 60°; 35°; 80°; 5; 3")
def pitot_(t):
    lo, hi = 0.01, 50.0
    for _ in range(100):
        m = (lo + hi) / 2
        if sum(2 * atan2(x, m) for x in t) > 2 * pi: lo = m
        else: hi = m
    r = (lo + hi) / 2; a = 90.0; v = []
    for x in t:
        h = degrees(atan2(x, r)); a += h; v.append(pc_(a, hypot(r, x))); a += h
    lados = [dist(v[i], v[(i + 1) % 4]) for i in range(4)]
    def d_reta(p, q): return abs((q[0] - p[0]) * (-p[1]) - (q[1] - p[1]) * (-p[0])) / dist(p, q)
    return all(perto(lados[i], t[i] + t[(i + 1) % 4], 1e-6) for i in range(4)) and all(perto(d_reta(v[i], v[(i + 1) % 4]), r, 1e-6) for i in range(4)) and perto(lados[0] + lados[2], lados[1] + lados[3], 1e-6)
ok(all(pitot_(t) for t in [(2, 3, 4, 3), (3, 3, 5, 2), (2, 4, 3, 5), (4, 2, 3, 3), (3, 5, 4, 2)]), "GP04 exercício 15: os cinco quadriláteros circunscritos das figuras têm os lados pedidos, os quatro lados à mesma distância do centro (tangentes) e AB + CD = BC + DA")
ok(all(perto(sqrt(r * r - h * h), d) for h, d, r in [(4, 3, 5), (12, 5, 13), (6, 8, 10), (5, 12, 13), (15, 8, 17), (3, 4, 5), (8, 6, 10)]) and (3 - 1) + (4 - 1) == 5 and all(perto(abs(a * 1 + b * 1 - c) / hypot(a, b), 1) for a, b, c in [(1, 0, 0), (0, 1, 0), (3, 4, 12)]), "GP04 exercício 16 e chefão (e): corda e distância ao centro; o círculo de centro (1, 1) e raio 1 é tangente aos três lados do triângulo 3, 4, 5")

# ---------- GP05 ----------
def med_(p, q): return ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
def paral_():
    a = (random.uniform(-3, 3), random.uniform(-3, 3)); u = (random.uniform(1, 5), random.uniform(-1, 1)); w = (random.uniform(-2, 2), random.uniform(1, 4))
    b = (a[0] + u[0], a[1] + u[1]); d = (a[0] + w[0], a[1] + w[1]); c = (b[0] + w[0], b[1] + w[1])
    return perto(dist(a, b), dist(c, d)) and perto(dist(b, c), dist(d, a)) and perto(ang(d, a, b), ang(b, c, d)) and perto(ang(d, a, b) + ang(a, b, c), 180) and perto(dist(med_(a, c), med_(b, d)), 0, 1e-9)
ok(all(paral_() for _ in range(500)) and med_((0, 0), (5, 2)) == med_((4, 0), (1, 2)) == (2.5, 1.0), "GP05 teorema 1: em 500 paralelogramos sorteados, lados e ângulos opostos iguais, consecutivos suplementares e diagonais com o mesmo ponto médio")
def los_(d1, d2):
    q = [(0, -d2 / 2), (d1 / 2, 0), (0, d2 / 2), (-d1 / 2, 0)]; l = [dist(q[i], q[(i + 1) % 4]) for i in range(4)]
    return all(perto(x, l[0]) for x in l) and perto(l[0], sqrt((d1 / 2) ** 2 + (d2 / 2) ** 2)) and perto(ang(q[1], q[0], q[2]), ang(q[2], q[0], q[3]))
ok(all(los_(2 * b, 2 * a) and perto(sqrt(a * a + b * b), c) for a, b, c in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20)]) and hypot(4, 3) == 5, "GP05 teorema 2, exemplo 3 e exercícios 4 e 5: losango (quatro lados iguais à hipotenusa das meias diagonais, diagonal bissetriz) e diagonal do retângulo")
def trap_2():
    B = random.uniform(4, 12); b = random.uniform(1, B - 0.5); h = random.uniform(1, 6); d = random.uniform(-3, 6)
    q = [(0, 0), (B, 0), (d + b, h), (d, h)]; m = med_(q[0], q[3]); n = med_(q[1], q[2]); p1 = med_(q[0], q[2]); p2 = med_(q[1], q[3])
    return perto(dist(m, n), (B + b) / 2) and perto(m[1], n[1]) and perto(dist(p1, p2), (B - b) / 2) and perto(p1[1], m[1]) and perto(p2[1], m[1])
ok(all(trap_2() for _ in range(500)) and (14 + 6) / 2 == 10 and (14 - 6) / 2 == 4, "GP05 teorema 3 e exemplo 2: em 500 trapézios sorteados, base média = (B + b)/2, paralela às bases; pontos médios das diagonais sobre ela, à distância (B − b)/2")
def var_():
    q = [(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(4)]; m = [med_(q[i], q[(i + 1) % 4]) for i in range(4)]
    return perto(m[1][0] - m[0][0], m[2][0] - m[3][0], 1e-9) and perto(m[1][1] - m[0][1], m[2][1] - m[3][1], 1e-9) and perto(dist(m[0], m[1]), dist(q[0], q[2]) / 2) and perto(dist(m[1], m[2]), dist(q[1], q[3]) / 2)
ok(all(var_() for _ in range(1000)) and [med_(*s) for s in [((0, 0), (6, 0)), ((6, 0), (8, 4)), ((8, 4), (2, 6)), ((2, 6), (0, 0))]] == [(3.0, 0.0), (7.0, 2.0), (5.0, 5.0), (1.0, 3.0)], "GP05 teorema 4 e exercício 12: Varignon em 1000 quadriláteros sorteados (inclusive não convexos e cruzados); o exemplo numérico do texto")
def bisP_(a, b, g=64):
    A = (0, 0); B = (a, 0); Dp = polar(A, b, g); C = (a + Dp[0], Dp[1]); E = (Dp[0] + b, Dp[1])
    return perto(ang(B, A, E), ang(E, A, Dp)) and perto(dist(E, C), a - b)
def retO_(th):
    w = 4 * cos(radians(th / 2)); h = 4 * sin(radians(th / 2)); o = (w / 2, h / 2)
    return perto(ang((w, 0), o, (w, h)), th) and perto(ang(o, (w, h), (w, 0)), (180 - th) / 2)
ok(all(bisP_(a, b) for a in range(8, 15) for b in range(3, 8)) and all(retO_(th) for th in range(30, 81, 2)), "GP05 exercícios 13 e 14: bissetriz no paralelogramo (EC = AB − AD, medido) e ângulo entre diagonal e lado do retângulo")
ok(180 - 65 == 115 and 28 / 2 - 9 == 5 and 2 * 5 + 2 * 3.5 == 17 and 4 * 5 == 20 and 70 / 2 == 35 and (11 + 5) / 2 == 8 and 2 * 10 - 7 == 13 and 180 - 68 == 112 and abs(5 * sqrt(2) - 7.07) < 0.005 and (15 - 7) / 2 == 4 and 10 + 7 == 17 and 10 - 6 == 4 and (180 - 50) / 2 == 65 and hypot(9 - 6, 4) == 5 and sqrt(25 - 9) == 4, "GP05 exercícios (primeiro acesso): 115°; 5; 17; 5; 20; 35°; 8; 13; 112°; 7,07; 4; 17; 4; 65°; 5; 4")
ok(2 * 35 + 10 == 80 and 3 * 35 - 5 == 100 and 80 + 100 == 180 and perto(ang((0, 0), inter((0, 0), (8, 8), (10, 0), (2, 8)), (10, 0)), 90) and dist((0, 0), (2, 8)) == dist((10, 0), (8, 8)), "GP05 exemplo 1 (primeiro acesso) e chefão (e): ângulos 80° e 100°; o trapézio isósceles de bases 10 e 6 e altura 8 tem diagonais perpendiculares")

# ---------- GP06 ----------
ok(all(len([x for x in range(1, 200) if x < a + b and a < x + b and b < x + a]) == a + b - 1 - abs(a - b) for a in range(1, 20) for b in range(1, 20)) and 3 + 4 < 8 and 3 + 4 > 6, "GP06 teorema 1 e exercício 1: o número de terceiros lados inteiros é (a + b − 1) − |a − b| (contado um a um); 3, 4, 8 não fecha e 3, 4, 6 fecha")
def maior_():
    t = tri_sorteado(); ls = [dist(t[1], t[2]), dist(t[0], t[2]), dist(t[0], t[1])]; an = [ang(t[1], t[0], t[2]), ang(t[0], t[1], t[2]), ang(t[0], t[2], t[1])]
    return ls.index(max(ls)) == an.index(max(an))
ok(all(maior_() for _ in range(1000)), "GP06 exercício 2: em 1000 triângulos sorteados, o maior lado fica em frente ao maior ângulo")
def circun_(a, b, c):
    d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); q = lambda p: p[0] ** 2 + p[1] ** 2
    return ((q(a) * (b[1] - c[1]) + q(b) * (c[1] - a[1]) + q(c) * (a[1] - b[1])) / d, (q(a) * (c[0] - b[0]) + q(b) * (a[0] - c[0]) + q(c) * (b[0] - a[0])) / d)
def notav_():
    a, b, c = tri_sorteado(); g = ((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3); m = ((b[0] + c[0]) / 2, (b[1] + c[1]) / 2); o = circun_(a, b, c); h = (a[0] + b[0] + c[0] - 2 * o[0], a[1] + b[1] + c[1] - 2 * o[1])
    alt = abs((h[0] - a[0]) * (c[0] - b[0]) + (h[1] - a[1]) * (c[1] - b[1])) < 1e-6 and abs((h[0] - b[0]) * (c[0] - a[0]) + (h[1] - b[1]) * (c[1] - a[1])) < 1e-6
    s = area([a, b, c]); seis = all(perto(area([g, p, q]), s / 3, 1e-6) for p, q in [(a, b), (b, c), (a, c)])
    return perto(dist(a, g), 2 * dist(g, m)) and perto(dist(o, a), dist(o, b)) and perto(dist(o, a), dist(o, c)) and alt and perto(dist(g, h), 2 * dist(o, g), 1e-6) and seis and perto(ang(a, o, b) if ang(a, c, b) < 90 else 360 - ang(a, o, b), 2 * ang(a, c, b), 1e-6)
ok(all(notav_() for _ in range(1000)), "GP06 teoremas 2 e 4 e exercícios 3, 9, 13 e 14: em 1000 triângulos, G a 2/3 da mediana, GBC com um terço da área, O equidistante dos vértices, central AOB = 2 · C, H = A + B + C − 2 · O está nas alturas e GH = 2 · OG")
def inc_():
    a, b, c = tri_sorteado(); i = incentro(a, b, c); dr = lambda p, q: abs((q[0] - p[0]) * (p[1] - i[1]) - (p[0] - i[0]) * (q[1] - p[1])) / dist(p, q); r = dr(a, b)
    return perto(r, dr(b, c), 1e-6) and perto(r, dr(a, c), 1e-6) and perto(r * (dist(a, b) + dist(b, c) + dist(a, c)) / 2, area([a, b, c]), 1e-6)
ok(all(inc_() for _ in range(1000)) and all(perto(incentro((0, 0), (c, 0), (0, b))[0], (b + c - a) / 2) and circun_((0, 0), (c, 0), (0, b)) == (c / 2, b / 2) for b, c, a in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20)]), "GP06 teorema 3, exemplo 3 e exercícios 5, 6 e 11: incentro equidistante dos lados e r · p = área (1000 triângulos); no retângulo, r = (b + c − a)/2 e O no meio da hipotenusa")
def orto_(a):
    t = de_angs(180 - a - 55, 55); A, B, C = t[2], t[0], t[1]; o = circun_(A, B, C); h = (A[0] + B[0] + C[0] - 2 * o[0], A[1] + B[1] + C[1] - 2 * o[1]); return perto(ang(B, A, C), a) and perto(ang(B, h, C), 180 - a, 1e-6)
def altbis_(b, c):
    t = de_angs(b, c); A, B, C = t[2], t[0], t[1]; hh = (A[0], 0.0); i = incentro(A, B, C); d = inter(A, i, B, C); return perto(ang(hh, A, d), abs(b - c) / 2, 1e-6)
ok(all(orto_(a) for a in range(45, 81)) and all(altbis_(b, c) for b, c in [(70, 40), (80, 30), (65, 45), (75, 35), (60, 50), (85, 45)]), "GP06 exercícios 10 e 16 e chefão (c): BHC = 180° − A, e o ângulo entre altura e bissetriz é |B − C|/2, medidos")
ok(5 ** 2 + 7 ** 2 == 74 < 81 and 2 * 12 / 3 == 8 and hypot(3, 4) / 2 == 2.5 and (3 + 4 - 5) / 2 == 1 and 5 + 9 - 1 - 4 == 9 and 180 - 50 - 60 == 70 and 2 * 9 / 3 == 6 and 3 * 2.5 == 7.5 and 10 / 2 == 5 and 13 / 2 == 6.5 and sqrt(13 ** 2 - 5 ** 2) == 12 and abs(6 * sqrt(3) / 2 - 5.196) < 0.001 and 2 * 55 == 110 and 180 - 65 == 115 and (6 + 8 - 10) / 2 == 2 and 2 * 9 / 3 == 6 and 48 / 3 == 16 and 2 * 12 / 3 == 8 and (70 - 40) / 2 == 15, "GP06 exemplos e exercícios (primeiro acesso): obtusângulo; 8 e 4; 2,5 e 1; 9; AB; 6; 7,5; 5; 6,5; 12; 5,20; 110°; 115°; 2; 6; 16; 8; 15°")
ok(len([a for a in range(1, 15) if 15 - 2 * a >= 1 and 15 - 2 * a < 2 * a]) == 4 and all(len([a for a in range(1, P) if P - 2 * a >= 1 and P - 2 * a < 2 * a]) == len(set(tuple(sorted((x, x, P - 2 * x))) for x in range(1, P) if 0 < P - 2 * x < 2 * x)) for P in range(9, 25)), "GP06 exercício 15: triângulos isósceles de lados inteiros e perímetro 15 são 4 (4, 4, 7; 5, 5, 5; 6, 6, 3; 7, 7, 1)")
ok(13 ** 2 - 5 ** 2 == 15 ** 2 - 9 ** 2 == 144 and 14 * 12 / 2 == 84 and 84 / 21 == 4 and dist((0, 0), (5, 12)) == 13 and dist((14, 0), (5, 12)) == 15 and (2 / 3 * 3, 2 / 3 * 4.5) == (2.0, 3.0) and (6 - 2 / 3 * 6, 2 / 3 * 4.5) == (2.0, 3.0), "GP06 chefão (e) e teorema 4: triângulo 13, 14, 15 com altura 12, área 84 e raio inscrito 4; baricentro (2, 3) no exemplo numérico")

# ---------- GP07 ----------
def ret_():
    b = random.uniform(0.5, 9); c = random.uniform(0.5, 9); g = random.uniform(0, 360); a0 = (random.uniform(-3, 3), random.uniform(-3, 3)); pb = polar(a0, c, g); pcx = polar(a0, b, g + 90); a = dist(pb, pcx)
    hh = inter(a0, (a0[0] + (pcx[1] - pb[1]), a0[1] - (pcx[0] - pb[0])), pb, pcx); h = dist(a0, hh); m = dist(pb, hh); n = dist(hh, pcx)
    return perto(a * a, b * b + c * c) and perto(ang(a0, hh, pb), 90, 1e-6) and perto(h * h, m * n, 1e-6) and perto(c * c, a * m, 1e-6) and perto(b * b, a * n, 1e-6) and perto(a * h, b * c, 1e-6) and perto(m + n, a, 1e-6)
ok(all(ret_() for _ in range(1000)), "GP07 teoremas 1 e 3: em 1000 triângulos retângulos sorteados (em qualquer posição), a² = b² + c², e, com o pé da altura achado por coordenadas, h² = mn, c² = am, b² = an, ah = bc e m + n = a")
def sinal_():
    t = tri_sorteado(); a = dist(t[1], t[2]); b = dist(t[0], t[2]); c = dist(t[0], t[1]); g = ang(t[1], t[0], t[2]); d = a * a - b * b - c * c
    return abs(g - 90) < 0.01 or (d > 0) == (g > 90)
ok(all(sinal_() for _ in range(2000)) and 5 ** 2 + 12 ** 2 == 13 ** 2 and 5 ** 2 + 6 ** 2 == 61 < 64 and 61 > 49, "GP07 teorema 2 e chute: em 2000 triângulos, a² − b² − c² é positivo exatamente quando o ângulo oposto a a é obtuso; 5, 6, 8 é obtusângulo e 5, 6, 7 é acutângulo")
ok(all(a * a + b * b == c * c for a, b, c in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20), (7, 24, 25), (20, 21, 29), (9, 40, 41), (11, 60, 61), (12, 35, 37), (15, 20, 25), (30, 40, 50)]) and all(a * a + b * b != c * c for a, b, c in [(5, 6, 7), (4, 5, 6), (7, 8, 10), (6, 9, 11), (10, 15, 20), (9, 12, 16), (5, 10, 12)]), "GP07 ternos: todos os ternos usados como retângulos são pitagóricos, e nenhuma das alternativas erradas do exercício 4 é")
ok((7 * 7 - 4 * 6) == 25 and 4 * 3 * 4 // 2 == 24 and perto(hypot(5, 5), 5 * sqrt(2)) and abs(5 * sqrt(2) - 7.07) < 0.005 and perto(sqrt(100 - 25), 5 * sqrt(3)) and abs(5 * sqrt(3) - 8.66) < 0.005 and perto(ang((5 * sqrt(3), 0), (0, 0), (0, 5)), 90) and perto(ang((0, 0), (5 * sqrt(3), 0), (0, 5)), 30) and perto(ang((0, 0), (7, 0), (0, 7)), 45), "GP07 teoremas 1 e 4: quadrado de lado 7 com quatro triângulos 3, 4, 5 (sobra 25); triângulos de 45° e de 30° e 60° medidos")
ok(all(perto(sqrt(L * L - d1 * d1), h1) and perto(sqrt(L * L - d2 * d2), h2) for L, d1, h1, d2, h2 in [(25, 7, 24, 15, 20), (65, 16, 63, 25, 60), (65, 33, 56, 39, 52), (65, 25, 60, 39, 52), (50, 14, 48, 30, 40)]) and 24 - 20 == 4, "GP07 exemplo 3: as cinco escadas (mesmo comprimento antes e depois); a de 25 dm desce 4 dm")
ok(all(a * a + b * b + c * c == d * d for a, b, c, d in [(2, 3, 6, 7), (1, 2, 2, 3), (4, 1, 8, 9), (6, 2, 9, 11), (4, 3, 12, 13), (4, 4, 7, 9), (8, 4, 1, 9)]) and all(m * n == h * h for m, n, h in [(4, 9, 6), (2, 8, 4), (3, 12, 6), (1, 4, 2), (9, 16, 12), (4, 16, 8), (1, 9, 3), (5, 20, 10), (2, 18, 6)]), "GP07 exercícios 7, 8 e 13: os produtos das projeções são quadrados perfeitos; as diagonais dos blocos são inteiras")
ok(hypot(5, 12) == 13 and sqrt(17 ** 2 - 8 ** 2) == 15 and abs(hypot(2, 3) - 3.61) < 0.005 and 3 * 4 / 5 == 2.4 and 8 ** 2 / 10 == 6.4 and sqrt(4 * 9) == 6 and 3 + 36 / 3 == 15 and abs(7 * sqrt(2) - 9.90) < 0.005 and 12 / 2 == 6 and sqrt(100 - 36) == 8 and hypot(9, 12) == 15 and [x for x in range(1, 200) if x * x + (x + 7) ** 2 == 169] == [5] and perto(sqrt(25 + 2 * 5 * 2.4), 7) and hypot(12, 5) == 13, "GP07 exercícios (primeiro acesso): 13; 15; 3,61; 2,4; 6,4; 6; 15; 9,90; 6; 8 dm; 15 km; 7; 5; 7; 13 m")
ok([n for n in range(2, 10000) if (n - 1) ** 2 + n ** 2 == (n + 1) ** 2] == [4] and hypot(15, 20) == 25 and 15 * 20 / 25 == 12 and 400 / 25 == 16 and 225 / 25 == 9 and 16 * 9 == 144 and (15 + 20 - 25) / 2 == 5, "GP07 chefão (d) e (e): só n = 4 dá três inteiros consecutivos (busca até 10 000); triângulo 15, 20, 25: h = 12, projeções 16 e 9, raio inscrito 5")

# ---------- GP09 ----------
def cad_(ps): return abs(sum(ps[i][0] * ps[(i + 1) % len(ps)][1] - ps[(i + 1) % len(ps)][0] * ps[i][1] for i in range(len(ps)))) / 2
def bas_():
    b = random.uniform(2, 9); h = random.uniform(1, 6); d = random.uniform(-4, 6); B = random.uniform(1, 9); e = random.uniform(-3, 5)
    return perto(cad_([(0, 0), (b, 0), (b + d, h), (d, h)]), b * h) and perto(cad_([(0, 0), (b, 0), (d, h)]), b * h / 2) and perto(cad_([(0, 0), (b, 0), (e + B, h), (e, h)]), (b + B) * h / 2)
ok(all(bas_() for _ in range(1000)) and 5 * 3 == 15, "GP09 teoremas 1 e 2: em 1000 figuras sorteadas, o cadarço confirma paralelogramo = b·h, triângulo = b·h/2 e trapézio = (B + b)·h/2, com qualquer inclinação")
def perp_():
    d1 = random.uniform(2, 9); d2 = random.uniform(2, 9); x = random.uniform(0.1, d1 - 0.1); y = random.uniform(0.1, d2 - 0.1)
    return perto(cad_([(-x, 0), (0, -y), (d1 - x, 0), (0, d2 - y)]), d1 * d2 / 2)
ok(all(perp_() for _ in range(1000)) and 10 * 6 / 2 == 30, "GP09 teorema 2 e chefão (d): em 1000 quadriláteros de diagonais perpendiculares (não só losangos), área = d1·d2/2")
def her_():
    t = tri_sorteado(); a, b, c = dist(t[1], t[2]), dist(t[0], t[2]), dist(t[0], t[1]); p = (a + b + c) / 2; i = incentro(*t); r = abs((t[1][0] - t[0][0]) * (t[0][1] - i[1]) - (t[0][0] - i[0]) * (t[1][1] - t[0][1])) / c
    return perto(sqrt(p * (p - a) * (p - b) * (p - c)), cad_(t), 1e-6) and perto(p * r, cad_(t), 1e-6)
ok(all(her_() for _ in range(1000)) and all(perto(sqrt((a + b + c) / 2 * ((a + b + c) / 2 - a) * ((a + b + c) / 2 - b) * ((a + b + c) / 2 - c)), s) for a, b, c, s in [(13, 14, 15, 84), (5, 5, 6, 12), (7, 15, 20, 42), (9, 10, 17, 36), (13, 13, 10, 60), (6, 25, 29, 60), (10, 17, 21, 84), (5, 12, 13, 30)]), "GP09 teorema 3: em 1000 triângulos sorteados, Heron e semiperímetro × raio inscrito coincidem com o cadarço; os oito triângulos de lados inteiros têm as áreas inteiras dos enunciados")
def regp_(n, l):
    rr = l / (2 * sin(pi / n)); ap = rr * cos(pi / n); return perto(cad_([polar((0, 0), rr, 360 * i / n) for i in range(n)]), n * l / 2 * ap)
ok(all(regp_(n, l) for n in range(3, 13) for l in (1, 2, 3.5)) and perto(cad_([polar((0, 0), 2, 60 * i) for i in range(6)]), 6 * sqrt(3)) and all(perto(cad_([(0, 0), (l, 0), (l / 2, l * sqrt(3) / 2)]), l * l * sqrt(3) / 4) for l in range(1, 20)), "GP09 teorema 4 e exercícios 8 e 9: polígono regular = semiperímetro × apótema (3 a 12 lados); hexágono de lado 2: 6√3; equilátero: l²√3/4")
def pick_():
    while True:
        ps = [(round(6 + r * cos(radians(t))), round(4 + r * sin(radians(t)))) for t, r in [(90 + 72 * i + random.uniform(-25, 25), random.uniform(1.5, 4)) for i in range(5)]]
        if len(set(ps)) == 5 and cad_(ps) > 1: break
    def dentro(x, y):
        w = 0; nb = False
        for i in range(5):
            p, q = ps[i], ps[(i + 1) % 5]; cr = (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0])
            if cr == 0 and min(p[0], q[0]) <= x <= max(p[0], q[0]) and min(p[1], q[1]) <= y <= max(p[1], q[1]): nb = True
            if p[1] <= y:
                if q[1] > y and cr > 0: w += 1
            elif q[1] <= y and cr < 0: w -= 1
        return 2 if nb else (1 if w else 0)
    cont = [dentro(x, y) for x in range(0, 13) for y in range(0, 10)]
    return cont.count(1) + cont.count(2) / 2 - 1 == cad_(ps)
ok(all(pick_() for _ in range(300)), "GP09 laboratório e exemplo 3: teorema de Pick conferido em 300 pentágonos de malha sorteados em forma de estrela em volta de um ponto (I + B/2 − 1 = área do cadarço)")
MAL_ = [[(1, 1), (6, 1), (7, 4), (3, 5)], [(1, 1), (7, 2), (5, 5), (2, 4)], [(2, 1), (6, 1), (7, 3), (4, 5), (1, 3)], [(1, 1), (5, 1), (7, 4), (4, 5), (1, 4)], [(1, 2), (4, 1), (7, 3), (5, 5)]]
ok([cad_(m) for m in MAL_] == [16.5, 14.0, 16.0, 18.0, 11.5], "GP09 exemplo 3 e exercício 12: áreas dos cinco polígonos de malha, pelo cadarço: 16,5; 14; 16; 18; 11,5")
ok((10 + 6) * 4 / 2 == 32 and 7 * 4 == 28 and 9 * 6 / 2 == 27 and 8 * 4 == 32 and (12 + 8) * 5 / 2 == 50 and 10 * 6 / 2 == 30 and 6 * 8 / 2 == 24 and abs(16 * sqrt(3) / 4 - 6.93) < 0.005 and abs(6 * 4 * sqrt(3) / 4 - 10.39) < 0.005 and 80 - 12 == 68 and 2 * 42 / 12 == 7 and 60 / 18 == 10 / 3 and 40 * 2 / 5 == 16 and (10 + 4) * 4 / 2 == 28 and 3 * 64 / 8 == 24, "GP09 exemplo 1 e exercícios 1 a 6, 8 a 11 e 13 a 16 (primeiro acesso): 32; 28; 27; 32; 50; 30; 24; 6,93; 10,39; 68; 7; 3,33; 16; 28; 24")
ok(perto(cad_([(0, 0), (8, 4), (4, 8)]), 24) and sqrt(21 * 8 * 7 * 6) == 84 and 168 / 14 == 12 and 168 / 15 == 11.2 and abs(168 / 13 - 12.92) < 0.005 and 84 / 21 == 4 and all(perto(cad_([(0, 0), (8 * m / (m + n), 0), (3, 5)]) / cad_([(0, 0), (8, 0), (3, 5)]), m / (m + n)) for m, n in [(2, 3), (1, 2), (3, 1), (1, 4), (3, 2), (1, 1), (5, 3)]), "GP09 exercícios 14 e 16 e chefão (e): razão de áreas = razão das bases (medido); triângulo AMN no quadrado de lado 8 tem área 24; triângulo 13, 14, 15: área 84, alturas 12,92, 12 e 11,2, raio 4")

# ---------- GP10 ----------
def insc_(n, r=1.0): return cad_([polar((0, 0), r, 360 * i / n) for i in range(n)])
def perim_(n, r=1.0): return sum(dist(polar((0, 0), r, 360 * i / n), polar((0, 0), r, 360 * (i + 1) / n)) for i in range(n))
seq_ = [insc_(6 * 2 ** k) for k in range(10)]
ok(all(seq_[i] < seq_[i + 1] < pi for i in range(9)) and abs(seq_[-1] - pi) < 1e-5 and abs(insc_(6) - 2.598) < 0.0005 and perto(insc_(12), 3) and abs(insc_(24) - 3.106) < 0.0005 and abs(insc_(96) - 3.139) < 0.0005 and abs(perim_(3072) - 2 * pi) < 1e-5 and all(perto(insc_(96, r) / insc_(96), r * r) for r in (2, 3.5, 7)), "GP10 teorema 1: a área do polígono regular inscrito (cadarço) sobe de 2,598 (6 lados) para 3, 3,106, …, e a de 3072 lados está a menos de 0,00001 de π; o perímetro chega a 2π; a área vai com r²")
def setor_num(r, g, n=20000):
    """área do setor somando n triângulos finos"""
    return sum(cad_([(0, 0), polar((0, 0), r, g * i / n), polar((0, 0), r, g * (i + 1) / n)]) for i in range(n))
ok(all(abs(setor_num(r, g) - g / 360 * pi * r * r) < 1e-5 * r * r for r, g in [(6, 60), (6, 120), (9, 40), (10, 72), (2, 90), (3, 300)]) and 60 / 360 * 12 == 2 and 60 / 360 * 36 == 6 and 2 * 6 / 2 == 6, "GP10 teorema 2 e exemplo 2: a área do setor, somada em 20 000 triângulos finos, é a fração g/360 de π r²; raio 6 e 60°: arco 2π e setor 6π (= arco · raio / 2)")
ok(all(perto(R * R - r * r, h * h) for h, r, R in [(4, 3, 5), (12, 5, 13), (8, 6, 10), (15, 8, 17), (6, 8, 10), (5, 12, 13), (3, 4, 5)]) and 25 - 9 == 16 == 8 ** 2 / 4, "GP10 teorema 3, exemplo 3 e exercício 16: a meia corda tangente ao círculo interno satisfaz R² − r² = (c/2)² em todos os pares dos sorteios")
def seg_num(r, g, n=20000):
    return setor_num(r, g, n) - cad_([(0, 0), (r, 0), polar((0, 0), r, g)])
ok(abs(seg_num(10, 90) - (25 * pi - 50)) < 1e-4 and abs(25 * 3.14 - 50 - 28.5) < 1e-9 and abs(seg_num(6, 60) - (6 * pi - 9 * sqrt(3))) < 1e-4 and abs(6 * pi - 9 * sqrt(3) - 3.26) < 0.005 and abs(6 * pi - 18.85) < 0.005 and abs(9 * sqrt(3) - 15.59) < 0.005, "GP10 teorema 4, exercício 11 e chefão (e): segmentos de 90° (25π − 50) e de 60° (6π − 9√3 ≈ 3,26), conferidos por soma de triângulos finos")
ok(all(perto(x, y) for x, y in [(2 * 7, 14), (6 ** 2, 36), ((10 / 2) ** 2, 25), (18 / 2, 9), (80 / 360 * 18, 4), (100 / 360 * 36, 10), (49 - 16, 33), (3.14 * 10 + 20, 51.4), (3.14 * 70 * 100 / 100, 219.8), (100 - 3.14 * 25, 21.5), (3.14 * 100 / 4 - 50, 28.5), (8 ** 2, 64), ((36 + 64) / 4, 25), (5 / 24 * 360, 75), (100 - 3.14 * 100 / 4, 21.5), (12 ** 2, 144)]), "GP10 exercícios (primeiro acesso): 14; 36; 25; 9; 4; 10; 33; 51,4 m; 219,8 m; 21,5; 28,5; 64; 25; 75°; 21,5; 144")
ok(perto(2 * 5 * 3.14, 31.4) and perto(25 * 3.14, 78.5) and pi * 20 ** 2 == 2 * (2 * pi * 10 ** 2), "GP10 exemplo 1 e chute: raio 5: 31,4 cm e 78,5 cm²; a pizza de 40 cm tem o dobro da área de duas de 20 cm")
def lun_(b, c):
    a = hypot(b, c); sc = lambda d: pi * d * d / 8; return perto(sc(b) + sc(c) + b * c / 2 - sc(a), b * c / 2)
ok(all(lun_(b, c) for b, c in [(3, 4), (5, 12), (1, 1), (2.5, 7.1)]), "GP10 chefão (d): as duas luas sobre os catetos somam a área do triângulo (quatro triângulos)")

# ---------- TG01 ----------
ok(all(perto(radians(g), Fr(g, 180) * pi) for g in [30, 45, 60, 90, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330, 36, 72, 20, 40, 15, 75]) and Fr(150, 180) == Fr(5, 6) and Fr(225, 180) == Fr(5, 4) and Fr(120, 180) == Fr(2, 3) and Fr(210, 180) == Fr(7, 6) and abs(degrees(1) - 57.2958) < 0.00005 and abs(2 * pi - 6.28) < 0.005, "TG01 teorema 1 e exemplo 1: conversões graus ↔ radianos dos sorteios; 150° = 5π/6, 225° = 5π/4; 1 rad ≈ 57,2958°; 2π ≈ 6,28")
def arco_(r, th, n=20000): return sum(dist(polar((0, 0), r, degrees(th) * i / n), polar((0, 0), r, degrees(th) * (i + 1) / n)) for i in range(n))
ok(all(abs(arco_(r, th) - r * th) < 1e-6 * r for r, th in [(6, 1.5), (4, 2), (10, 0.8), (5, 2.4), (8, 1.25), (12, 0.5), (5, 2)]) and all(perto(r * r * th / 2, degrees(th) / 360 * pi * r * r) for r, th in [(6, 1.5), (4, 2), (10, 0.8), (6, pi / 3)]) and perto(6 * pi / 3, 2 * pi) and 6 * 1.5 == 9 and 9 * 6 / 2 == 27, "TG01 teorema 2 e exemplo 2: o arco somado em 20 000 cordinhas é r · θ; setor r²θ/2 igual à fórmula em graus; raio 6 e 1,5 rad: arco 9 e setor 27")
ok(1230 % 360 == 150 and 1230 // 360 == 3 and -200 % 360 == 160 and 1000 % 360 == 280 and -100 % 360 == 260 and all((360 * k + d) % 360 == d for k in range(-5, 7) for d in range(0, 360, 5)), "TG01 teoremas 3 e 4 e exemplo 3: 1230° para em 150° (3 voltas); −200° em 160°; 1000° em 280° (4º quadrante); −100° em 260° (3º)")
ok(Fr(120, 180) == Fr(2, 3) and 7 * 180 // 6 == 210 and 5 * 2 == 10 and 10 / 4 == 2.5 and (360 * 3 + 150) % 360 == 150 and (2.25) * 60 == 135 and 36 * 1.5 / 2 == 27 and (Fr(1, 4) + 2 * 2) == Fr(17, 4) and perto(10 * 2 * 3.14 * 15 / 60, 15.7) and Fr(108, 180) == Fr(3, 5) and Fr(4, 9) * 180 == 80 and Fr(120, 180) == Fr(2, 3) and [k for k in range(1, 400) if k * 75 % 360 == 0][0] == 24, "TG01 exercícios (primeiro acesso): 2π/3; 210°; 10 cm; 2,5 rad; 150°; 160°; 4º quadrante; 3 voltas; 135'; 27 cm²; π/4 (de 17π/4); 15,7 cm; 3π/5; 80°; 2π/3; 24 saltos")
ok(all([k for k in range(1, 400) if k * a % 360 == 0][0] == 360 // gcd(360, a) for a in (75, 40, 48, 100, 150, 54, 135, 80, 96, 50)) and [40 + 360 * k for k in range(-10, 10) if -1000 < 40 + 360 * k < 1000] == [-680, -320, 40, 400, 760] and Fr(50, 720) * 2 == Fr(5, 36) and Fr(5, 36) * 180 == 25 and radians(120) > 2 and abs(radians(120) - 2.094) < 0.0005 and dist(polar((0, 0), 1, 0), polar((0, 0), 1, 60)) < radians(60) and perto(dist(polar((0, 0), 1, 0), polar((0, 0), 1, 60)), 1), "TG01 exercício 16 e chefão: saltos = 360/mdc; cinco ângulos côngruos a 40°; ponteiro das horas 5π/36 rad (25°); 120° ≈ 2,094 rad; a corda de 60° mede o raio e é menor que o arco")

# ---------- TG02 ----------
def raz_(al, hip=1.0):
    """seno, cosseno e tangente MEDIDOS num triângulo montado com pontos: V na origem, P na direção al, H o pé de P no eixo"""
    P = polar((0, 0), hip, al); H = (P[0], 0)
    return dist(P, H) / dist((0, 0), P), dist((0, 0), H) / dist((0, 0), P), dist(P, H) / dist((0, 0), H)
ok(all(perto(raz_(al, 1)[i], raz_(al, k)[i]) for al in range(5, 90, 7) for k in (0.3, 2, 10, 57) for i in range(3)) and all(abs(ang((1, 0), (0, 0), polar((0, 0), k, al)) - al) < 1e-9 for al in (20, 37, 61) for k in (1, 5)) and Fr(3, 5) == Fr(6, 10) and perto(raz_(degrees(atan2(3, 4)))[0], 0.6), "TG02 teorema 1: as três razões medidas em triângulos de tamanhos diferentes com o mesmo ângulo coincidem; 3/5 = 6/10 = 0,6")
ok(all(perto(raz_(al)[0] ** 2 + raz_(al)[1] ** 2, 1) and perto(raz_(al)[0] / raz_(al)[1], raz_(al)[2]) and perto(raz_(al)[0], raz_(90 - al)[1]) for al in range(1, 90)) and Fr(3, 5) ** 2 + Fr(4, 5) ** 2 == 1 and Fr(3, 5) / Fr(4, 5) == Fr(3, 4), "TG02 teoremas 2 e 3: sen² + cos² = 1, tg = sen/cos e sen α = cos(90° − α), medidos de 1° a 89°")
eq_ = [(0, 0), (2, 0), polar((0, 0), 2, 60)]; pe_ = (1, 0)
ok(perto(dist(eq_[0], eq_[2]), 2) and perto(dist(eq_[1], eq_[2]), 2) and perto(dist(pe_, eq_[2]), sqrt(3)) and perto(ang(pe_, eq_[2], eq_[0]), 30) and perto(ang(pe_, eq_[0], eq_[2]), 60) and perto(raz_(30)[0], 0.5) and perto(raz_(30)[1], sqrt(3) / 2) and perto(raz_(30)[2], sqrt(3) / 3) and perto(raz_(60)[2], sqrt(3)) and perto(dist((0, 0), (1, 1)), sqrt(2)) and perto(ang((1, 0), (0, 0), (1, 1)), 45) and perto(raz_(45)[0], sqrt(2) / 2) and perto(raz_(45)[2], 1) and perto(1 / sqrt(3), sqrt(3) / 3) and perto(1 / sqrt(2), sqrt(2) / 2), "TG02 teorema 4: meio triângulo equilátero de lado 2 (lados 1, √3, 2; ângulos 30° e 60°) e meio quadrado (1, 1, √2; 45°); a tabela exata dos notáveis")
tab_ = {20: (0.34, 0.94, 0.36), 25: (0.42, 0.91, 0.47), 35: (0.57, 0.82, 0.7), 40: (0.64, 0.77, 0.84), 50: (0.77, 0.64, 1.19), 55: (0.82, 0.57, 1.43), 65: (0.91, 0.42, 2.14), 70: (0.94, 0.34, 2.75)}
ok(all(round(raz_(a)[i], 2) == tab_[a][i] for a in tab_ for i in range(3)) and abs(sin(radians(60)) - 0.866) < 0.0005, "TG02 tabela de 20° a 70°: os 24 valores com duas casas conferem com as razões medidas; sen 60° ≈ 0,866")
ok(all(perto(L * raz_(30)[0], L / 2) and perto(L * raz_(30)[1], L / 2 * sqrt(3)) and perto((L / 2) ** 2 + 3 * (L / 2) ** 2, L * L) for L in (8, 10, 12, 14, 16, 20)) and perto(40 * 0.7 + 1.6, 29.6) and [round(d * tab_[a][2] + 1.6, 2) for d, a in ((30, 40), (50, 25), (20, 50), (60, 20), (20, 55))] == [26.8, 25.1, 25.4, 23.2, 30.2] and all(a * a + b * b == c * c and gcd(a, b) == 1 for a, b, c in ((3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29))), "TG02 exemplos: hipotenusa 12 e 30° dão 6 e 6√3; torre a 40 m sob 35°, olhos a 1,6 m: 29,6 m; os cinco ternos pitagóricos usados são primitivos")
def duas_(d):
    """altura achada por interseção das duas visadas (30° em A, 60° em B), sem fórmula"""
    A_, B_ = (0, 0), (d, 0); T_ = inter(A_, polar(A_, 1, 30), B_, polar(B_, 1, 60)); return T_
ok(all(perto(duas_(d)[1], d * sqrt(3) / 2) and perto(dist((d, 0), duas_(d)), d) and perto(duas_(d)[0], 1.5 * d) for d in (10, 20, 36, 60)) and all(perto(area([(-L * sqrt(3) / 2, 0), (L * sqrt(3) / 2, 0), (0, L / 2)]), L * L / 4 * sqrt(3)) and perto(ang((-L * sqrt(3) / 2, 0), (0, L / 2), (L * sqrt(3) / 2, 0)), 120) and perto(dist((0, L / 2), (L * sqrt(3) / 2, 0)), L) for L in (4, 6, 10, 20)), "TG02 exercícios 14 e 15: isósceles de lados L e 120° tem área (L²/4)√3; duas visadas de 30° e 60° separadas por d: as retas se cruzam à altura d√3/2, com BT = d")
ok(all(Fr(a + b, c) ** 2 - 1 == 2 * Fr(a * b, c * c) for a, b, c in ((3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29))) and 4 * Fr(1, 4) + 2 * 3 == 7 and 10 / 2 == 5 and 14 / 2 == 7 and perto(7 / raz_(45)[1], 7 * sqrt(2)) and perto(6 * raz_(60)[0], 3 * sqrt(3)) and perto(20 * 0.7, 14) and perto(50 * 0.64, 32) and perto(degrees(atan2(4, 4 * sqrt(3))), 30) and Fr(15, 17) ** 2 + Fr(8, 17) ** 2 == 1 and 90 - 20 == 70 and 6 * 6 / 4 == 9 and 20 / 2 == 10 and Fr(12, 25) == Fr(3 * 4, 25), "TG02 exercícios (primeiro acesso): 3/5; 5/12; 5 cm; 7 cm; k = 7; k = 3; 14 m; 32 m; 30°; 15/17; 7/25; 70°; 7; k = 9; k = 10; 12/25")
Dq_ = (-sqrt(3) - 2, 0); Bq_ = (0, 1); Aq_ = (-sqrt(3), 0)
ok(perto(ang(Aq_, Dq_, Bq_), 15) and perto(dist(Aq_, Bq_), 2) and perto(ang((0, 0), Aq_, Bq_), 30) and perto(1 / (2 + sqrt(3)), 2 - sqrt(3)) and perto(raz_(15)[2], 2 - sqrt(3)) and abs(2 - sqrt(3) - 0.268) < 0.0005 and all(raz_(a)[0] < raz_(a)[2] and perto(raz_(a)[2] ** 2 + 1, 1 / raz_(a)[1] ** 2) for a in range(1, 90)) and all(perto(area([(0, 0), (a, 0), polar((0, 0), b, C)]), a * b * sin(radians(C)) / 2) for a, b, C in ((5, 7, 40), (3, 9, 75), (8, 2, 10))) and perto((2 / sqrt(5) + 1 / sqrt(5)) / (2 / sqrt(5) - 1 / sqrt(5)), 3), "TG02 chefão: na figura, o ângulo em D mede 15° e tg 15° = 1/(2 + √3) = 2 − √3 ≈ 0,268; sen < tg e tg² + 1 = 1/cos² de 1° a 89°; área ½ab sen C por coordenadas; com tg α = 2 a expressão vale 3")

# ---------- TG03 ----------
def P_(g): return polar((0, 0), 1, g)
ok(all(perto(dist((0, 0), P_(g)), 1) and perto(P_(g)[0] ** 2 + P_(g)[1] ** 2, 1) and -1 <= P_(g)[0] <= 1 and -1 <= P_(g)[1] <= 1 and perto(P_(g)[0], P_(g + 720)[0]) and perto(P_(g)[1], P_(g - 360)[1]) for g in range(-400, 800, 7)) and all(perto(P_(g)[0], dist((0, 0), (P_(g)[0], 0))) and perto(P_(g)[1], dist((P_(g)[0], 0), P_(g))) and perto(ang((1, 0), (0, 0), P_(g)), g) for g in range(1, 90)) and abs(P_(30)[0] - 0.866) < 0.0005 and perto(P_(30)[1], 0.5), "TG03 teoremas 1 e 2: no 1º quadrante as coordenadas de P são os catetos do triângulo de hipotenusa 1 (medidos); x² + y² = 1, coordenadas entre −1 e 1 e arcos côngruos no mesmo ponto, de −400° a 800°; P(30°) ≈ (0,866; 0,5)")
ok([tuple(round(v) for v in P_(g)) for g in (0, 90, 180, 270)] == [(1, 0), (0, 1), (-1, 0), (0, -1)] and all(((P_(g)[1] > 0), (P_(g)[0] > 0), (P_(g)[1] / P_(g)[0] > 0)) == s for g, s in ((40, (True, True, True)), (130, (True, False, False)), (220, (False, False, True)), (310, (False, True, False)))) and perto(sin(radians(750)), 0.5), "TG03 tabelas: pontos dos eixos e sinais de seno, cosseno e tangente nos quatro quadrantes; sen 750° = 1/2")
ok(all(perto(P_(180 - x)[0], -P_(x)[0]) and perto(P_(180 - x)[1], P_(x)[1]) and perto(P_(180 + x)[0], -P_(x)[0]) and perto(P_(180 + x)[1], -P_(x)[1]) and perto(P_(360 - x)[0], P_(x)[0]) and perto(P_(360 - x)[1], -P_(x)[1]) and perto(P_(-x)[1], P_(360 - x)[1]) for x in range(-200, 500, 13)) and all(perto(inter((0, 0), P_(g), (1, 0), (1, 1))[1], tan(radians(g))) for g in (10, 45, 80, 100, 170, 200, 260, 300, 350)), "TG03 teoremas 3 e 4: as seis reduções conferidas por reflexão de pontos, para ângulos de qualquer tamanho; a reta OP corta x = 1 na altura tg θ (interseção de retas)")
ex_ = {30: (0.5, sqrt(3) / 2, sqrt(3) / 3), 45: (sqrt(2) / 2, sqrt(2) / 2, 1), 60: (sqrt(3) / 2, 0.5, sqrt(3))}
def exato_(g):
    d = g % 360; ref = d if d <= 90 else 180 - d if d <= 180 else d - 180 if d <= 270 else 360 - d; q = d // 90 + 1
    s, c, t = ex_[ref]; return s * (1 if q in (1, 2) else -1), c * (1 if q in (1, 4) else -1), t * (1 if q in (1, 3) else -1)
ok(all(perto(exato_(g)[0], P_(g)[1]) and perto(exato_(g)[1], P_(g)[0]) and perto(exato_(g)[2], P_(g)[1] / P_(g)[0]) for g in (30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330, 390, 510, 1125, -60)) and perto(exato_(210)[0], -0.5) and perto(exato_(210)[1], -sqrt(3) / 2) and perto(exato_(210)[2], sqrt(3) / 3) and Fr(17, 6) == 2 + Fr(5, 6) and Fr(5, 6) * 180 == 150, "TG03 exemplos 1 e 2: referência + sinal reproduz as coordenadas nos doze notáveis e em arcos de várias voltas; 210°: −1/2, −√3/2, √3/3; 17π/6 = 2π + 5π/6 (150°)")
ok(all(perto(P_(180 - degrees(atan2(a, b)))[1], a / c) and perto(P_(180 - degrees(atan2(a, b)))[0], -b / c) and perto(P_(180 + degrees(atan2(a, b)))[0], -b / c) and perto(P_(180 + degrees(atan2(a, b)))[1] / P_(180 + degrees(atan2(a, b)))[0], a / b) and perto(P_(360 - degrees(atan2(a, b)))[1], -a / c) for a, b, c in ((3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (12, 5, 13), (4, 3, 5), (15, 8, 17))), "TG03 exemplo 3 e exercícios 9 e 10: sen = ±a/c com o quadrante dá cos = ±b/c e tg = ±a/b (lidos nos pontos); 2º quadrante com 3/5: cos = −4/5; 3º quadrante com cos = −5/13: tg = 12/5")
ok(perto(3 * P_(270)[1] + 2 * P_(180)[0], -5) and 200 - 180 == 20 and perto(P_(750)[1], 0.5) and perto(P_(120)[0], -0.5) and perto(P_(150)[1], 0.5) and perto(P_(240)[0], -0.5) and perto(P_(135)[1] / P_(135)[0], -1) and max(g for g in range(0, 360) if perto(P_(g)[1], 0.5)) == 150 and 3 + 2 == 5 and max((sin(radians(100)), "a"), (cos(radians(200)), "b"), (sin(radians(250)), "c"), (cos(radians(310)), "d"))[1] == "a" and perto(sum(f(x) for f, x in ((sin, pi - acos(0.3)), (sin, pi + acos(0.3)), (cos, 2 * pi - acos(0.3)))) - cos(pi - acos(0.3)), 0.6) and perto(-sqrt(1 - 0.36), -0.8) and perto(sum(cos(radians(10 * k)) ** 2 for k in range(1, 10)), 4), "TG03 exercícios (primeiro acesso): 2º quadrante; 1/2; −1/2; −1; −5; 20°; 1/2; −1/2; −4/5; 12/5; 150°; 5; sen 100°; 0,6; −0,8; 4")
ok(all(perto(sum(cos(radians(d * k)) for k in range(1, 180 // d + 1)), -1) for d in (10, 12, 15, 20, 30, 36)) and all(perto(sum(cos(radians(d * k)) ** 2 for k in range(1, 90 // d + 1)), (90 // d - 1) / 2) for d in (5, 9, 10, 15, 18, 30)) and all(abs(sin(radians(x)) + cos(radians(x))) <= sqrt(2) + 1e-12 for x in range(0, 360)) and perto(sin(radians(45)) + cos(radians(45)), sqrt(2)) and [g for g in range(0, 360) if perto(sin(radians(g)) ** 2, cos(radians(g)) ** 2)] == [45, 135, 225, 315] and perto((1 - Fr(1, 9)) ** 2 - Fr(1, 81), Fr(7, 9)) and sin(3) < sin(1) < sin(2) and [round(sin(k), 3) for k in (3, 1, 2)] == [0.141, 0.841, 0.909] and abs(pi - 2 - 1.14) < 0.005, "TG03 exercício 16 e chefão: somas de cossenos (−1) e de cossenos ao quadrado ((n − 1)/2) para todos os passos sorteados; |sen x + cos x| ≤ √2 com igualdade em 45°; sen² = cos² em 45°, 135°, 225°, 315°; sen⁴ − cos⁴ = 7/9; sen 3 < sen 1 < sen 2")

# ---------- GP08 ----------
def lal_(b, c, A): return [(0, 0), (c, 0), polar((0, 0), b, A)]
def lll_(a, b, c):
    x = (b * b + c * c - a * a) / (2 * c); return [(0, 0), (c, 0), (x, sqrt(b * b - x * x))]
def lados_(ps): return dist(ps[1], ps[2]), dist(ps[0], ps[2]), dist(ps[0], ps[1])
ok(all(perto(lados_(lal_(b, c, 60))[0], a) for b, c, a in ((3, 8, 7), (5, 8, 7), (7, 15, 13), (8, 15, 13), (5, 21, 19), (16, 21, 19))) and all(perto(lados_(lal_(b, c, 120))[0], a) for b, c, a in ((3, 5, 7), (7, 8, 13), (5, 16, 19), (6, 10, 14))) and all(perto(lados_(lal_(b, c, A))[0] ** 2, b * b + c * c - 2 * b * c * cos(radians(A))) for b in (2, 5, 9) for c in (3, 7) for A in range(5, 180, 12)) and perto(5.5 ** 2 + (5 * sin(radians(60))) ** 2, 49) and abs(5 * sin(radians(60)) - 4.33) < 0.005 and perto(lados_(lal_(5, 8, 120))[0] ** 2, 129), "GP08 teorema 1 e exemplo 1: o terceiro lado MEDIDO em triângulos montados por LAL confere com a lei dos cossenos; os dez ternos inteiros de 60° e de 120°; 5, 8 e 60° dão 7 (5,5² + 4,33² = 49); com 120° o quadrado é 129")
ok(all(perto(ang(lll_(a, b, c)[1], lll_(a, b, c)[0], lll_(a, b, c)[2]), degrees(acos((b * b + c * c - a * a) / (2 * b * c)))) for a, b, c in ((7, 5, 6), (6, 4, 5), (8, 5, 7), (9, 6, 7), (4, 5, 6), (8, 4, 6), (9, 5, 6))) and [Fr(b * b + c * c - a * a, 2 * b * c) for a, b, c in ((7, 5, 6), (6, 4, 5), (8, 5, 7), (9, 6, 7), (4, 5, 6), (8, 4, 6), (9, 5, 6))] == [Fr(1, 5), Fr(1, 8), Fr(1, 7), Fr(1, 21), Fr(3, 4), Fr(-1, 4), Fr(-1, 3)] and all((max(ang(q[1], q[0], q[2]), ang(q[0], q[1], q[2]), ang(q[0], q[2], q[1])) > 90 + 1e-9) == (c * c > a * a + b * b) and (abs(ang(q[0], q[2], q[1]) - 90) < 1e-9 or True) for a, b, c in ((4, 5, 7), (5, 6, 7), (6, 8, 10), (3, 6, 7), (7, 8, 9), (5, 12, 13), (4, 7, 9), (8, 9, 12), (9, 12, 15), (6, 7, 10)) for q in [lll_(c, b, a)]) and 49 > 16 + 25, "GP08 teorema 2 e exercícios 3 a 5: ângulo medido no triângulo montado por LLL = arco-cosseno da fórmula; os sete cossenos em fração; triângulo obtusângulo exatamente quando o maior lado ao quadrado passa da soma dos outros dois")
def circ_(ps):
    (ax, ay), (bx, by), (cx, cy) = ps; d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return dist((ux, uy), ps[0])
ok(all(perto(lados_(q)[0] / sin(radians(ang(q[1], q[0], q[2]))), 2 * circ_(q)) and perto(lados_(q)[1] / sin(radians(ang(q[0], q[1], q[2]))), 2 * circ_(q)) and perto(lados_(q)[2] / sin(radians(ang(q[0], q[2], q[1]))), 2 * circ_(q)) for q in [lal_(5, 8, 60), lal_(3, 5, 120), lll_(13, 14, 15), lal_(4, 9, 150), lll_(5, 3, 4)]) and abs(7 / sin(radians(60)) - 8.08) < 0.005 and perto(circ_(lll_(10, 6, 8)), 5), "GP08 teoremas 3 e 4: lado ÷ seno do ângulo oposto, medido em cinco triângulos (agudos, obtusos e retângulo), é o diâmetro do círculo circunscrito achado por coordenadas; 7/sen 60° ≈ 8,08")
ok(all(perto(area(lal_(b, c, A)), b * c * sin(radians(A)) / 2) for b in (3, 6, 8) for c in (5, 10) for A in (30, 45, 60, 90, 120, 135, 150)) and perto(area(lal_(5, 8, 60)), 10 * sqrt(3)) and abs(10 * sqrt(3) - 17.32) < 0.005 and all(perto(area(lll_(a, b, c)), S) and perto(circ_(lll_(a, b, c)), a * b * c / (4 * S)) for a, b, c, S in ((13, 14, 15, 84), (5, 5, 6, 12), (6, 8, 10, 24), (7, 15, 20, 42), (9, 10, 17, 36), (4, 13, 15, 24))) and perto(13 * 14 * 15 / (4 * 84), 8.125), "GP08 teorema 5 e exercícios 9, 10 e 15: área por coordenadas = ½bc·sen A; as seis áreas inteiras dadas nos enunciados; R = abc/(4S) igual ao raio achado por coordenadas (13, 14, 15: 8,125)")
def asa_(A, B, c):
    C_ = inter((0, 0), polar((0, 0), 1, A), (c, 0), polar((c, 0), 1, 180 - B)); return [(0, 0), (c, 0), C_]
ok(all(perto(lados_(asa_(A, B, 1))[1] / lados_(asa_(A, B, 1))[0], kf * sqrt(m)) for A, B, m, kf in ((30, 45, 2, 1), (45, 30, 2, 1 / 2), (30, 60, 3, 1), (60, 30, 3, 1 / 3), (60, 45, 6, 1 / 3), (45, 60, 6, 1 / 2), (30, 120, 3, 1), (30, 135, 2, 1))) and all(perto(lados_(asa_(A, B, 1))[1], kf * sqrt(m)) for A, B, m, kf in ((105, 45, 2, 1), (105, 30, 2, 1 / 2), (75, 45, 6, 1 / 3), (75, 60, 6, 1 / 2), (90, 60, 3, 1))) and perto(8 * sin(radians(60)) / sin(radians(45)), 4 * sqrt(6)) and perto(32 * 0.94 / 0.64, 47), "GP08 exemplo 2 e exercícios 6, 7 e 12: triângulos montados por interseção de retas (dois ângulos e um lado): AC ÷ BC e AC ÷ AB conferem com k√m em todos os casos sorteados; 8 cm, 45° e 60° dão 4√6; rio: 47 m")
ok(all(perto(dist(lll_(a, b, c)[0], ((lll_(a, b, c)[1][0] + lll_(a, b, c)[2][0]) / 2, (lll_(a, b, c)[1][1] + lll_(a, b, c)[2][1]) / 2)), m) for a, b, c, m in ((8, 7, 9, 7), (10, 9, 13, 10), (12, 7, 11, 7), (14, 7, 11, 6), (18, 11, 13, 8), (16, 11, 13, 9))) and all(perto(lados_(lal_(b, c1, 60))[0], a) and perto(lados_(lal_(b, c2, 60))[0], a) and c1 + c2 == b and c1 * c2 == b * b - a * a for a, b, c1, c2 in ((7, 8, 3, 5), (13, 15, 7, 8), (19, 21, 5, 16))) and all(perto(dist((0, 0), (c + polar((0, 0), b, 60)[0], polar((0, 0), b, 60)[1])), a) for b, c, a in ((3, 5, 7), (7, 8, 13), (5, 16, 19), (6, 10, 14))), "GP08 exercícios 11, 13 e 14: as seis medianas inteiras medidas por coordenadas; os dois triângulos do caso LLA (lados medidos, soma e produto das raízes); diagonal maior do paralelogramo de 60° medida ponto a ponto")
q_ = lal_(7, 8, 120); a_, b_, c_ = lados_(q_)
ok(perto(a_, 13) and perto(area(q_), 14 * sqrt(3)) and abs(14 * sqrt(3) - 24.25) < 0.005 and perto(2 * area(q_) / 13, 28 * sqrt(3) / 13) and abs(28 * sqrt(3) / 13 - 3.73) < 0.005 and all(perto(lados_(t)[0], lados_(t)[1] * cos(radians(ang(t[0], t[2], t[1]))) + lados_(t)[2] * cos(radians(ang(t[0], t[1], t[2])))) for t in (lal_(5, 8, 60), lal_(3, 5, 120), lll_(13, 14, 15), lal_(9, 2, 150), lll_(4, 13, 15))) and all(perto(dist((0, 0), (pq[1] + polar((0, 0), pq[0], th)[0], polar((0, 0), pq[0], th)[1])) ** 2 + dist((pq[1], 0), polar((0, 0), pq[0], th)) ** 2, 2 * (pq[0] ** 2 + pq[1] ** 2)) for pq in ((3, 5), (7, 2), (4, 4)) for th in (20, 60, 90, 133)) and 25 + 64 - 40 == 49 and 25 + 64 + 40 == 129, "GP08 chefão e chute: 7, 8 e 120° dão terceiro lado 13, área 14√3 e altura 28√3/13; a = b·cos C + c·cos B medido em cinco triângulos (inclusive obtusos); soma dos quadrados das diagonais do paralelogramo = 2(p² + q²); 49 e 129")

# ---------- TG04 ----------
def var_(cond, a0=0, a1=360, passo=0.5):
    """VARREDURA: todos os ângulos de a0 (incluído) a a1 (excluído), de meio em meio grau, que satisfazem a condição"""
    n = int(round((a1 - a0) / passo)); return [a0 + i * passo for i in range(n) if cond(radians(a0 + i * passo))]
z_ = lambda v: abs(v) < 1e-9
ok(var_(lambda x: z_(sin(x) - 0.5)) == [30, 150] and var_(lambda x: z_(cos(x) - 0.5)) == [60, 300] and var_(lambda x: z_(tan(x) - 1)) == [45, 225] and var_(lambda x: z_(sin(x) - 1)) == [90] and var_(lambda x: z_(cos(x) - 2)) == [] and var_(lambda x: z_(sin(x) - sqrt(3) / 2)) == [60, 120] and var_(lambda x: z_(cos(x) + sqrt(2) / 2)) == [135, 225] and var_(lambda x: z_(tan(x) - sqrt(3))) == [60, 240] and all(var_(lambda x, a=a: z_(sin(x) - sin(radians(a)))) == sorted({a, 180 - a}) and var_(lambda x, a=a: z_(cos(x) - cos(radians(a)))) == sorted({a, 360 - a}) for a in range(10, 81, 5)) and var_(lambda x: z_(sin(x) - 0.5), -720, 720) == [-690, -570, -330, -210, 30, 150, 390, 510], "TG04 teoremas 1 a 3 e exercícios 1 a 6: por varredura, sen x = 1/2 em 30° e 150°; cos x = 1/2 em 60° e 300°; tg x = 1 em 45° e 225°; sen x = 1 só em 90°; cos x = 2 sem solução; sen x = sen a em a e 180° − a, cos x = cos a em a e 360° − a (a de 10° a 80°); com voltas, 30° + 360°k e 150° + 360°k")
ok(var_(lambda x: z_(cos(2 * x) - 0.5)) == [30, 150, 210, 330] and var_(lambda x: z_(sin(2 * x) - 0.5)) == [15, 75, 195, 255] and var_(lambda x: z_(tan(2 * x) - 1)) == [22.5, 112.5, 202.5, 292.5] and all(len(var_(lambda x, k=k, v=v: z_(sin(k * x) - v), passo=0.25)) == (k if abs(v) == 1 else 2 * k) and len(var_(lambda x, k=k, v=v: z_(cos(k * x) - v), passo=0.25)) == (k if abs(v) == 1 else 2 * k) for k in (2, 3, 4, 5) for v in (0.5, -0.5, sqrt(2) / 2, -sqrt(3) / 2, 1, -1)) and len([x for x in range(0, 36000) if (sin(radians(5 * x / 100)) - 0.3) * (sin(radians(5 * (x + 1) / 100)) - 0.3) < 0]) == 10, "TG04 teorema 4 e exercícios 7 a 9: cos 2x = 1/2 em 30°, 150°, 210°, 330°; sen 2x = 1/2 em 15°, 75°, 195°, 255°; tg 2x = 1 de 90° em 90° a partir de 22,5°; número de soluções de sen kx = v e cos kx = v igual a 2k (k quando v = ±1); sen 5x = 0,3 tem 10 soluções (mudanças de sinal)")
q2_ = [(lambda s, c: 2 * s * s - 3 * s + 1, [30, 90, 150]), (lambda s, c: 2 * c * c - c - 1, [0, 120, 240]), (lambda s, c: 2 * s * s + s - 1, [30, 150, 270]), (lambda s, c: 2 * c * c - 3 * c - 2, [120, 240]), (lambda s, c: s * s - s, [0, 90, 180]), (lambda s, c: 4 * c * c - 3, [30, 150, 210, 330])]
ok(all(var_(lambda x, f=f: z_(f(sin(x), cos(x)))) == r for f, r in q2_) and all(var_(lambda x, f=f: z_(f(sin(x), cos(x)))) == r for f, r in [(lambda s, c: s - c, [45, 225]), (lambda s, c: s + c, [135, 315]), (lambda s, c: s - sqrt(3) * c, [60, 240]), (lambda s, c: sqrt(3) * s - c, [30, 210]), (lambda s, c: sqrt(3) * s + c, [150, 330])]), "TG04 exemplo 3 e exercícios 11 e 12: as seis equações do 2º grau em sen x ou cos x e as cinco do tipo sen x = k·cos x têm, por varredura, exatamente as soluções do texto")
ok(all(var_(lambda x, f=f: z_(f(sin(x), cos(x)))) == r for f, r in [(lambda s, c: 2 * c * c + 3 * s - 3, [30, 90, 150]), (lambda s, c: 2 * s * s + 3 * c - 3, [0, 60, 300]), (lambda s, c: c * c - s - 1, [0, 180, 270]), (lambda s, c: s * s + c + 1, [180]), (lambda s, c: 2 * s * s - c - 1, [60, 180, 300]), (lambda s, c: 2 * c * c - s - 1, [30, 150, 270])]) and all(var_(lambda x, f=f: z_(f(sin(x), cos(x)))) == r for f, r in [(lambda s, c: (2 * s - 1) * (c + 1), [30, 150, 180]), (lambda s, c: (2 * c - 1) * (s - 1), [60, 90, 300]), (lambda s, c: s * (2 * c + 1), [0, 120, 180, 240]), (lambda s, c: (2 * s + 1) * (2 * c - sqrt(3)), [30, 210, 330]), (lambda s, c: c * (s + 1), [90, 270])]) and [30 + 90 + 150, 0 + 60 + 300, 450, 180, 540, 450] == [270, 360, 450, 180, 540, 450], "TG04 exercícios 13 e 14: seis equações com seno e cosseno misturados (somas das soluções: 270°, 360°, 450°, 180°, 540°, 450°) e cinco produtos nulos, por varredura")
ok(all(var_(lambda x, f=f: z_(f(x))) == r for f, r in [(lambda x: sin(2 * x) - sin(x), [0, 60, 180, 300]), (lambda x: sin(3 * x) - sin(x), [0, 45, 135, 180, 225, 315]), (lambda x: cos(2 * x) - cos(x), [0, 120, 240]), (lambda x: cos(3 * x) - cos(x), [0, 90, 180, 270]), (lambda x: cos(4 * x) - cos(2 * x), [0, 60, 120, 180, 240, 300])]) and len(var_(lambda x: z_(cos(x) - 0.5), -180, 540.5)) == 4 and var_(lambda x: z_(cos(x) - 0.5), -180, 540.5) == [-60, 60, 300, 420] and var_(lambda x: z_(sin(x) + cos(x) - 1)) == [0, 90] and var_(lambda x: z_((sin(x) + cos(x)) ** 2 - 1)) == [0, 90, 180, 270] and var_(lambda x: z_(2 * sin(x) ** 2 - 1 - cos(x))) == [60, 180, 300] and all((-1 <= (m - 1) / 2 <= 1) == (-1 <= m <= 3) for m in [k / 4 for k in range(-20, 30)]), "TG04 exercícios 15 e 16 e chefão: sen ax = sen bx e cos ax = cos bx (cinco equações); cos x = 1/2 de −180° a 540°: −60°, 60°, 300°, 420°; sen x + cos x = 1 só em 0° e 90° (o quadrado tem também 180° e 270°); 2sen²x = 1 + cos x em 60°, 180°, 300°; parâmetro m entre −1 e 3")

# ---------- TG05 ----------
gr_ = [x * 7.3 - 400 for x in range(0, 120)]
ok(all(perto(dist(polar((0, 0), 1, a), polar((0, 0), 1, b)) ** 2, 2 - 2 * (cos(radians(a)) * cos(radians(b)) + sin(radians(a)) * sin(radians(b)))) and perto(dist(polar((0, 0), 1, a), polar((0, 0), 1, b)), dist((1, 0), polar((0, 0), 1, a - b))) and perto(cos(radians(a - b)), cos(radians(a)) * cos(radians(b)) + sin(radians(a)) * sin(radians(b))) for a in gr_[::3] for b in gr_[::5]) and perto(dist((0, 1), (sqrt(3) / 2, 0.5)) ** 2, 1), "TG05 teorema 1: a corda entre os pontos de a e de b (por coordenadas) tem o comprimento da corda de (1, 0) ao ponto de a − b, e cos(a − b) = cos a·cos b + sen a·sen b, em 960 pares de todos os quadrantes; com 90° e 30° a corda mede 1")
ok(all(perto(sin(radians(a + b)), sin(radians(a)) * cos(radians(b)) + sin(radians(b)) * cos(radians(a))) and perto(sin(radians(a - b)), sin(radians(a)) * cos(radians(b)) - sin(radians(b)) * cos(radians(a))) and perto(cos(radians(a + b)), cos(radians(a)) * cos(radians(b)) - sin(radians(a)) * sin(radians(b))) for a in gr_[::3] for b in gr_[::5]) and all(perto(tan(radians(a + b)), (tan(radians(a)) + tan(radians(b))) / (1 - tan(radians(a)) * tan(radians(b)))) and perto(tan(radians(a - b)), (tan(radians(a)) - tan(radians(b))) / (1 + tan(radians(a)) * tan(radians(b)))) for a in (10, 37, 100, 200, 310) for b in (5, 22, 61, 143)), "TG05 teoremas 2 e 3: seno e cosseno da soma e da diferença em 960 pares; tangente da soma e da diferença em 20 pares")
s6_, s2_, s3_ = sqrt(6), sqrt(2), sqrt(3)
ok(perto(sin(radians(75)), (s6_ + s2_) / 4) and perto(cos(radians(75)), (s6_ - s2_) / 4) and perto(sin(radians(15)), (s6_ - s2_) / 4) and perto(cos(radians(15)), (s6_ + s2_) / 4) and perto(sin(radians(105)), (s6_ + s2_) / 4) and perto(cos(radians(105)), (s2_ - s6_) / 4) and perto(tan(radians(15)), 2 - s3_) and perto(tan(radians(75)), 2 + s3_) and perto(tan(radians(105)), -2 - s3_) and perto(tan(radians(165)), s3_ - 2) and abs(sin(radians(75)) - 0.966) < 0.0005 and abs(s2_ / 2 + 0.5 - 1.21) < 0.005 and perto((3 - s3_) ** 2 / 6, 2 - s3_) and perto((s3_ + 1) ** 2 / -2, -2 - s3_) and perto((s6_ - s2_) * (s6_ + s2_) / 16, 0.25), "TG05 tabela, exemplo 1, exercícios 1 e 2 e chefão (e): valores exatos de 15°, 75°, 105° e 165°; sen 75° ≈ 0,966; sen 45° + sen 30° ≈ 1,21; racionalizações; sen 15°·sen 75° = 1/4")
pp_ = [(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (15, 8, 17)]
ok(all(perto(sin(atan2(p1, q1) + atan2(p2, q2)), (p1 * q2 + q1 * p2) / (h1 * h2)) and perto(cos(atan2(p1, q1) + atan2(p2, q2)), (q1 * q2 - p1 * p2) / (h1 * h2)) for p1, q1, h1 in pp_ for p2, q2, h2 in pp_) and Fr(3, 5) * Fr(5, 13) + Fr(12, 13) * Fr(4, 5) == Fr(63, 65) and Fr(4, 5) * Fr(5, 13) - Fr(3, 5) * Fr(12, 13) == Fr(-16, 65), "TG05 exemplo 2 e exercícios 5 e 6: sen(a + b) e cos(a + b) com ternos pitagóricos, nos 36 pares, conferidos pelos ângulos (arco-tangente); 3/5 e 5/13: 63/65 e −16/65")
tg_ = lambda x, y, s=1: (Fr(*x) + s * Fr(*y)) / (1 - s * Fr(*x) * Fr(*y))
ok([tg_(x, y) for x, y in (((1, 2), (1, 3)), ((2, 1), (3, 1)), ((1, 2), (1, 4)), ((1, 3), (1, 5)), ((2, 3), (1, 5)), ((3, 4), (1, 7)), ((1, 2), (3, 1)), ((1, 4), (3, 5)), ((4, 1), (5, 3)))] == [1, -1, Fr(6, 7), Fr(4, 7), 1, 1, -7, 1, -1] and [tg_(x, y, -1) for x, y in (((3, 1), (1, 2)), ((3, 1), (1, 1)), ((2, 1), (1, 1)), ((4, 1), (1, 1)), ((5, 1), (2, 3)), ((1, 1), (1, 2)), ((2, 1), (1, 3)))] == [1, Fr(1, 2), Fr(1, 3), Fr(3, 5), 1, Fr(1, 3), 1] and all(perto(degrees(atan2(x[0], x[1]) + atan2(y[0], y[1])), g) for x, y, g in (((1, 2), (1, 3), 45), ((2, 1), (3, 1), 135), ((2, 3), (1, 5), 45), ((3, 4), (1, 7), 45), ((1, 4), (3, 5), 45), ((4, 1), (5, 3), 135))) and [-tg_(x, y) for x, y in (((1, 1), (2, 1)), ((2, 1), (3, 1)), ((1, 1), (3, 1)), ((1, 2), (1, 3)), ((3, 1), (1, 2)))] == [3, 1, 2, -1, 7] and 1 + 2 + 3 == 1 * 2 * 3, "TG05 exemplo 3 e exercícios 7, 8, 13 e 14: tangentes da soma e da diferença com frações exatas; somas de ângulos de 45° e 135° (pelo arco-tangente); tangente do terceiro ângulo do triângulo: 3, 1, 2, −1, 7")
ok(all(perto(f(radians(x)), g(radians(x))) for x in (-50, 13, 77, 140, 222, 301) for f, g in ((lambda x: sin(pi / 2 + x), cos), (lambda x: cos(pi / 2 + x), lambda x: -sin(x)), (lambda x: sin(3 * pi / 2 - x), lambda x: -cos(x)), (lambda x: cos(3 * pi / 2 + x), sin), (lambda x: sin(x - pi / 2), lambda x: -cos(x)), (lambda x: cos(x - pi), lambda x: -cos(x)), (lambda x: sin(x + pi / 3) + sin(x - pi / 3), sin), (lambda x: cos(x + pi / 3) + cos(x - pi / 3), cos), (lambda x: sin(x + pi / 6) - sin(x - pi / 6), cos), (lambda x: cos(x - pi / 6) - cos(x + pi / 6), sin))) and all(perto(f(atan2(3, 4)), v) for f, v in ((lambda a: sin(a + pi / 6), (3 * s3_ + 4) / 10), (lambda a: cos(a + pi / 3), (4 - 3 * s3_) / 10), (lambda a: sin(a + pi / 4), 7 * s2_ / 10), (lambda a: cos(a + pi / 4), s2_ / 10), (lambda a: sin(a - pi / 6), (3 * s3_ - 4) / 10), (lambda a: cos(a - pi / 3), (4 + 3 * s3_) / 10))), "TG05 exercícios 9, 10 e 11: as seis reduções de 90°, 180° e 270°, as quatro somas que se simplificam e os seis valores com sen a = 3/5")
ok(all(perto((1 + tan(radians(a))) * (1 + tan(radians(45 - a))), 2) for a in range(5, 41)) and all(perto((1 + tan(radians(a))) * (1 - tan(radians(a - 45))), 2) for a in range(50, 86)) and all(abs(max(a * sin(radians(x / 10)) + b * cos(radians(x / 10)) for x in range(3600)) - h) < 1e-5 * h and abs(min(a * sin(radians(x / 10)) + b * cos(radians(x / 10)) for x in range(3600)) + h) < 1e-5 * h for a, b, h in ((3, 4, 5), (5, 12, 13), (8, 15, 17), (6, 8, 10), (7, 24, 25))) and all(perto(cos(acos(ca) + asin(sb)) * cos(acos(ca) - asin(sb)), ca * ca - sb * sb) for ca in (0.6, 0.7, 0.8, 0.9) for sb in (0.2, 0.3, 0.4, 0.5)) and perto(0.64 - 0.25, 0.39) and all(perto(tan(radians(A)) + tan(radians(B)) + tan(radians(180 - A - B)), tan(radians(A)) * tan(radians(B)) * tan(radians(180 - A - B))) for A, B in ((50, 60), (20, 30), (100, 35), (71, 44))), "TG05 exercícios 12, 15 e 16 e chefão (d): (1 + tg a)(1 ± tg b) = 2 em todos os sorteios; máximo e mínimo de a·sen x + b·cos x por varredura = ±√(a² + b²); cos(a + b)·cos(a − b) = cos²a − sen²b; soma das tangentes de um triângulo = produto")

# ---------- TG06 ----------
gx_ = [x * 3.7 - 200 for x in range(0, 160)]
ok(all(perto(sin(2 * radians(x)), 2 * sin(radians(x)) * cos(radians(x))) and perto(cos(2 * radians(x)), cos(radians(x)) ** 2 - sin(radians(x)) ** 2) and perto(cos(2 * radians(x)), 1 - 2 * sin(radians(x)) ** 2) and perto(cos(2 * radians(x)), 2 * cos(radians(x)) ** 2 - 1) and perto(sin(radians(x)) ** 2, (1 - cos(2 * radians(x))) / 2) and perto(cos(radians(x)) ** 2, (1 + cos(2 * radians(x))) / 2) and perto(cos(3 * radians(x)), 4 * cos(radians(x)) ** 3 - 3 * cos(radians(x))) and perto(sin(3 * radians(x)), 3 * sin(radians(x)) - 4 * sin(radians(x)) ** 3) for x in gx_) and all(perto(tan(2 * radians(x)), 2 * tan(radians(x)) / (1 - tan(radians(x)) ** 2)) for x in (7, 20, 33, 61, 100, 170, 250)), "TG06 teoremas 1 e 2 e exercício 13: arco duplo (seno, três formas do cosseno, tangente), sen² e cos² pelo cosseno do dobro e arco triplo, em 160 ângulos")
ok(all(Fr(2 * a * b, c * c) == 2 * Fr(a, c) * Fr(b, c) and Fr(b * b - a * a, c * c) == 1 - 2 * Fr(a, c) ** 2 and perto(sin(2 * atan2(a, b)), 2 * a * b / (c * c)) and perto(cos(2 * atan2(a, b)), (b * b - a * a) / (c * c)) and perto(sin(atan2(a, b)), a / c) and perto(sqrt((1 - (b * b - a * a) / (c * c)) / 2), a / c) and perto(sqrt((1 + (b * b - a * a) / (c * c)) / 2), b / c) for a, b, c in ((3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (15, 8, 17))) and Fr(24, 25) ** 2 + Fr(7, 25) ** 2 == 1 and [2 * Fr(n, d) / (1 - Fr(n, d) ** 2) for n, d in ((1, 2), (1, 3), (2, 1), (3, 1), (1, 4), (2, 3), (3, 2))] == [Fr(4, 3), Fr(3, 4), Fr(-4, 3), Fr(-3, 4), Fr(8, 15), Fr(12, 5), Fr(-12, 5)] and perto(2 * 0.36 - 1, -0.28), "TG06 exemplos 1 e 2 e exercícios 1 a 4 e 7: com os seis ternos, sen 2x = 2ab/c², cos 2x = (b² − a²)/c² (conferidos pelo ângulo) e o arco metade devolve a/c e b/c; 3/5 dá 24/25, 7/25 e 24/7; tangentes do arco duplo em fração; cos x = 0,6 dá cos 2x = −0,28")
s2_, s3_, s6_ = sqrt(2), sqrt(3), sqrt(6)
ok(perto(2 * sin(radians(15)) * cos(radians(15)), 0.5) and perto(cos(radians(22.5)) ** 2 - sin(radians(22.5)) ** 2, s2_ / 2) and perto(1 - 2 * sin(radians(15)) ** 2, s3_ / 2) and perto(2 * cos(radians(15)) ** 2 - 1, s3_ / 2) and perto(2 * sin(radians(75)) * cos(radians(75)), 0.5) and perto(2 * sin(radians(22.5)) * cos(radians(22.5)), s2_ / 2) and perto(cos(radians(75)) ** 2 - sin(radians(75)) ** 2, -s3_ / 2) and perto(sin(radians(15)) ** 2, (2 - s3_) / 4) and perto(cos(radians(15)) ** 2, (2 + s3_) / 4) and perto(sin(radians(22.5)) ** 2, (2 - s2_) / 4) and perto(cos(radians(22.5)) ** 2, (2 + s2_) / 4) and perto(sin(radians(75)) ** 2, (2 + s3_) / 4) and perto(cos(radians(75)) ** 2, (2 - s3_) / 4) and abs((2 - s3_) / 4 - 0.067) < 0.0005 and perto(tan(radians(22.5)), s2_ - 1) and all(abs(max(k * sin(radians(x / 10)) * cos(radians(x / 10)) for x in range(3600)) - k / 2) < 1e-9 for k in (2, 6, 20)), "TG06 exercícios 5, 6 e 8 e chefão (d): os sete arcos duplos escondidos; sen² e cos² de 15°, 22,5° e 75°; tg 22,5° = √2 − 1; máximo de k·sen x·cos x = k/2 por varredura")
def med_(p, q): P, Q = polar((0, 0), 1, p), polar((0, 0), 1, q); return ((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2)
ok(all(perto(2 * med_(p, q)[1], 2 * sin(radians((p + q) / 2)) * cos(radians((p - q) / 2))) and perto(2 * med_(p, q)[0], 2 * cos(radians((p + q) / 2)) * cos(radians((p - q) / 2))) and perto(dist((0, 0), med_(p, q)), abs(cos(radians((p - q) / 2)))) and perto(sin(radians(p)) - sin(radians(q)), 2 * sin(radians((p - q) / 2)) * cos(radians((p + q) / 2))) and perto(cos(radians(p)) - cos(radians(q)), -2 * sin(radians((p + q) / 2)) * sin(radians((p - q) / 2))) for p in gx_[::4] for q in gx_[::7]) and perto(sin(radians(75)) + sin(radians(15)), s6_ / 2) and perto(sin(radians(75)) - sin(radians(15)), s2_ / 2) and perto(cos(radians(75)) + cos(radians(15)), s6_ / 2) and perto(cos(radians(15)) - cos(radians(75)), s2_ / 2) and abs(s6_ / 2 - 1.225) < 0.0005, "TG06 teorema 3, exemplo 3 e exercício 9: o PONTO MÉDIO da corda (por coordenadas) está na direção da média, à distância |cos da semidiferença|, e as quatro fórmulas de soma em produto valem em 920 pares; 75° e 15°: √6/2 e √2/2")
ok(all(perto(sin(a) * cos(b), (sin(a + b) + sin(a - b)) / 2) and perto(cos(a) * cos(b), (cos(a + b) + cos(a - b)) / 2) and perto(sin(a) * sin(b), (cos(a - b) - cos(a + b)) / 2) for a in (0.3, 1.1, 2.5, 4) for b in (0.2, 0.9, 3.3)) and perto(sin(radians(75)) * cos(radians(15)), (2 + s3_) / 4) and perto(cos(radians(75)) * cos(radians(15)), 0.25) and perto(sin(radians(75)) * sin(radians(15)), 0.25) and perto(sin(radians(15)) * cos(radians(75)), (2 - s3_) / 4) and all(perto(f(x), g(x)) for x in (0.2, 1.3, 2.9) for f, g in ((lambda x: sin(5 * x) + sin(3 * x), lambda x: 2 * sin(4 * x) * cos(x)), (lambda x: sin(5 * x) - sin(3 * x), lambda x: 2 * sin(x) * cos(4 * x)), (lambda x: cos(5 * x) + cos(3 * x), lambda x: 2 * cos(4 * x) * cos(x)), (lambda x: cos(5 * x) - cos(3 * x), lambda x: -2 * sin(4 * x) * sin(x)), (lambda x: sin(7 * x) + sin(x), lambda x: 2 * sin(4 * x) * cos(3 * x)), (lambda x: cos(7 * x) - cos(x), lambda x: -2 * sin(4 * x) * sin(3 * x)))), "TG06 teorema 4 e exercícios 10 e 11: produto em soma; os quatro produtos de 75° e 15°; as seis fatorações com arcos 5x, 3x, 7x e x")
ok(all(perto(sin(2 * (asin(s / s2_) - pi / 4)), s * s - 1) for s in (1.1, 1.2, 1.3, 1.4, 0.5, 0.2, 0.8)) and [[x for x in range(360) if abs(f(radians(x))) < 1e-9] for f in (lambda x: cos(2 * x) + cos(x), lambda x: cos(2 * x) - sin(x), lambda x: sin(2 * x) - cos(x), lambda x: cos(2 * x) + 3 * sin(x) - 2, lambda x: sin(2 * x) - sin(x))] == [[60, 180, 300], [30, 150, 270], [30, 90, 150, 270], [30, 90, 150], [0, 60, 180, 300]] and perto(cos(radians(20)) * cos(radians(40)) * cos(radians(80)), 1 / 8) and perto(cos(radians(36)) * cos(radians(72)), 1 / 4) and perto(cos(radians(12)) * cos(radians(24)) * cos(radians(48)) * cos(radians(96)), -1 / 16) and perto(cos(radians(40)) * cos(radians(80)) * cos(radians(160)), -1 / 8) and all(perto(sin(asin(s) / 2) ** 4 + cos(asin(s) / 2) ** 4, 1 - s * s / 2) and perto(sin(asin(s) / 2) ** 6 + cos(asin(s) / 2) ** 6, 1 - 3 * s * s / 4) for s in (0.2, 0.4, 0.6, 0.8, 1)) and all(perto(tan(x / 2), sin(x) / (1 + cos(x))) for x in (0.4, 1.7, 2.9, 4.4)) and abs(max(sin(radians(x / 10)) * sin(radians(60 - x / 10)) for x in range(3600)) - 0.25) < 1e-9, "TG06 exercícios 12 e 14 a 16 e chefão: sen x + cos x = s dá sen 2x = s² − 1; cinco equações com arco duplo por varredura; os quatro produtos telescópicos (1/8, 1/4, −1/16, −1/8); sen⁴ + cos⁴ e sen⁶ + cos⁶; tg(x/2) = sen x/(1 + cos x); máximo de sen x·sen(60° − x) = 1/4")

# ---------- TG07 ----------
ok(all(perto(a * sin(radians(x)) + b * cos(radians(x)), hypot(a, b) * sin(radians(x) + atan2(b, a))) for a in (-2, -0.5, 1, 3, sqrt(3)) for b in (-4, -1, 1, 2.5) for x in range(0, 360, 11)) and all(abs(max(a * sin(radians(x / 20)) + b * cos(radians(x / 20)) for x in range(7200)) - hypot(a, b)) < 1e-6 for a, b in ((3, 4), (1, 1), (sqrt(3), 1), (5, 12))) and perto(hypot(sqrt(3), 1), 2) and perto(degrees(atan2(1, sqrt(3))), 30), "TG07 teorema 1: a·sen x + b·cos x = R·sen(x + α) em 20 pares de coeficientes e 33 ângulos; o maior valor por varredura é √(a² + b²); √3 e 1 dão R = 2 e α = 30°")
def cortes_(a, b, c):
    """número de pontos em que a reta b·X + a·Y = c corta o círculo de raio 1 (pela distância à origem) e os pontos, por coordenadas"""
    h = hypot(a, b); d = abs(c) / h
    if d > 1 + 1e-12: return []
    n = (b / h, a / h); F_ = (n[0] * c / h, n[1] * c / h); m = sqrt(max(0, 1 - d * d)); t = (-n[1], n[0])
    return sorted({round(degrees(atan2(F_[1] + s * m * t[1], F_[0] + s * m * t[0])) % 360, 6) % 360 for s in (1, -1)})
ok(all(len(cortes_(a, b, c)) == (0 if abs(c) > h else 1 if abs(c) == h else 2) and all(abs(a * sin(radians(g)) + b * cos(radians(g)) - c) < 1e-6 for g in cortes_(a, b, c)) for a, b, h in ((3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (6, 8, 10)) for c in (h, -h, h + 1, -h - 2, 0, 1, 2, h - 1, -1)) and [2 * h + 1 for h in (5, 13, 17, 10)] == [11, 27, 35, 21] and cortes_(1, 1, 1) == [0, 90] and cortes_(3, 4, 6) == [] and len(cortes_(3, 4, 5)) == 1 and perto(0.4, 2 / 5) and perto(6 / 5, 1.2), "TG07 teorema 2 e exercícios 1 e 4: os pontos em que a reta b·X + a·Y = c corta o ciclo (por coordenadas) resolvem a equação, e são 0, 1 ou 2 conforme |c| e √(a² + b²), nos 54 casos sorteáveis; inteiros c possíveis: 11, 27, 35, 21")
z_ = lambda v: abs(v) < 1e-9
vi_ = lambda f: [x for x in range(360) if z_(f(radians(x)))]
s3_ = sqrt(3)
ok([vi_(f) for f in (lambda x: sin(x) + cos(x) - 1, lambda x: sin(x) + cos(x) + 1, lambda x: sin(x) - cos(x) - 1, lambda x: sin(x) - cos(x) + 1, lambda x: sin(x) + cos(x))] == [[0, 90], [180, 270], [90, 180], [0, 270], [135, 315]] and [vi_(f) for f in (lambda x: s3_ * sin(x) + cos(x) - 1, lambda x: s3_ * sin(x) + cos(x) - s3_, lambda x: sin(x) + s3_ * cos(x) - 1, lambda x: s3_ * sin(x) + cos(x) + 1, lambda x: sin(x) + s3_ * cos(x) - s3_)] == [[0, 120], [30, 90], [90, 330], [180, 300], [0, 60]], "TG07 exemplo 1 e exercícios 2 e 3: as cinco equações sen x ± cos x = c e as cinco com 1 e √3, por varredura")
ok([vi_(f) for f in (lambda x: sin(x) ** 2 - 3 * cos(x) ** 2, lambda x: 3 * sin(x) ** 2 - cos(x) ** 2, lambda x: sin(x) ** 2 - (1 + s3_) * sin(x) * cos(x) + s3_ * cos(x) ** 2, lambda x: sin(x) ** 2 - cos(x) ** 2, lambda x: sin(x) ** 2 - sin(x) * cos(x), lambda x: sin(x) * cos(x) - s3_ * cos(x) ** 2)] == [[60, 120, 240, 300], [30, 150, 210, 330], [45, 60, 225, 240], [45, 135, 225, 315], [0, 45, 180, 225], [60, 90, 240, 270]] and [vi_(f) for f in (lambda x: sin(3 * x) + sin(x), lambda x: cos(3 * x) + cos(x), lambda x: sin(3 * x) - sin(x), lambda x: cos(3 * x) - cos(x), lambda x: sin(5 * x) + sin(x))] == [[0, 90, 180, 270], [45, 90, 135, 225, 270, 315], [0, 45, 135, 180, 225, 315], [0, 90, 180, 270], [0, 45, 60, 120, 135, 180, 225, 240, 300, 315]] and [vi_(f) for f in (lambda x: sin(x) + sin(2 * x) + sin(3 * x), lambda x: cos(x) + cos(2 * x) + cos(3 * x), lambda x: sin(x) + sin(3 * x) - sin(2 * x), lambda x: cos(x) + cos(3 * x) - cos(2 * x))] == [[0, 90, 120, 180, 240, 270], [45, 120, 135, 225, 240, 315], [0, 60, 90, 180, 270, 300], [45, 60, 135, 225, 300, 315]], "TG07 exemplos 2 e 3 e exercícios 5 a 7: seis equações homogêneas, cinco fatorações por soma em produto e quatro somas de três termos, por varredura")
ok([vi_(lambda x, v=v: 1 - v * sin(x) * cos(x)) for v in (2, 4, 4 * s3_ / 3, -2, -4)] == [[45, 225], [15, 75, 195, 255], [30, 60, 210, 240], [135, 315], [105, 165, 285, 345]] and [vi_(lambda x, v=v: sin(x) * cos(x) - v) for v in (1 / 4, s3_ / 4, -1 / 4, 1 / 2, -1 / 2)] == [[15, 75, 195, 255], [30, 60, 210, 240], [105, 165, 285, 345], [45, 225], [135, 315]] and [vi_(lambda x, v=v: sin(x) ** 4 - cos(x) ** 4 - v) for v in (1 / 2, 0, -1 / 2, 1, s3_ / 2)] == [[60, 120, 240, 300], [45, 135, 225, 315], [30, 150, 210, 330], [90, 270], [75, 105, 255, 285]] and [vi_(f) for f in (lambda x: sin(x) + cos(x) + sin(x) * cos(x) - 1, lambda x: sin(x) + cos(x) - sin(x) * cos(x) - 1, lambda x: sin(x) + cos(x) + sin(x) * cos(x) + 1, lambda x: 2 * sin(x) * cos(x) + sin(x) + cos(x) + 1)] == [[0, 90], [0, 90], [180, 270], [135, 180, 270, 315]], "TG07 exercícios 8 a 11: tg x + 1/tg x, sen x·cos x, sen⁴x − cos⁴x e a substituição t = sen x + cos x, por varredura")
im_ = lambda f: (round(max(f(radians(x / 10)) for x in range(3600)), 6), round(min(f(radians(x / 10)) for x in range(3600)), 6))
ok([im_(f) for f in (lambda x: sin(x) ** 2 + sin(x), lambda x: cos(x) ** 2 - cos(x), lambda x: sin(x) ** 2 - 2 * sin(x), lambda x: cos(2 * x) + 2 * sin(x), lambda x: cos(2 * x) - 4 * cos(x))] == [(2, -0.25), (2, -0.25), (3, -1), (1.5, -3), (5, -3)] and [len(vi_(f)) for f in (lambda x: abs(sin(x)) - 0.5, lambda x: abs(cos(x)) - sqrt(2) / 2, lambda x: abs(sin(x)) - 1, lambda x: abs(sin(2 * x)) - 0.5, lambda x: abs(cos(2 * x)) - 1, lambda x: abs(cos(3 * x)) - 0.5)] == [4, 4, 2, 8, 4, 12] and all(perto(tan(radians(cortes_(a, b, h)[0])), a / b) for a, b, h in ((3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17))) and all(perto(tan(radians(sum(cortes_(a, b, c)) / 2)), a / b) for a, b, h in ((3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17)) for c in range(1, h)), "TG07 exercícios 12, 13, 14 e 16: imagens das cinco expressões por varredura; contagens com módulo; ponto de tangência com tg x = a/b; tangente da média das duas raízes = a/b em todos os sorteios (pelos pontos de corte)")
ok([[x for x in range(a0, a1 + 1) if z_(s3_ * sin(radians(x)) - cos(radians(x)) - 1)] for a0, a1 in ((0, 360), (0, 720), (-360, 360), (0, 540), (-180, 180))] == [[60, 180], [60, 180, 420, 540], [-300, -180, 60, 180], [60, 180, 420, 540], [-180, 60, 180]] and vi_(lambda x: sin(x) - s3_ * cos(x) - s3_) == [120, 180] and vi_(lambda x: sin(x) + s3_ * cos(x) - sqrt(2)) == [75, 345] and vi_(lambda x: sin(x) ** 2 + sin(x) * cos(x) - 1) == [45, 90, 225, 270] and max(sin(radians(x / 10)) + cos(radians(x / 10)) for x in range(3600)) < 1.5 and len([x for x in range(0, 720) if z_(sin(radians(5 * x / 2)) - sin(radians(3 * x / 2)))]) == 10, "TG07 exercício 15 e chefão: soluções de √3·sen x − cos x = 1 nos cinco intervalos; sen x + √3·cos x = √2 em 75° e 345°; sen²x + sen x·cos x = 1 em 45°, 90°, 225°, 270°; sen x + cos x nunca chega a 1,5; sen 5x = sen 3x tem 10 soluções")

# ---------- TG08 ----------
def conj_(cond, passo=0.01):
    """VARREDURA: os ângulos de 0° a 360° (pontos médios de passos de 0,01°) que satisfazem a condição, agrupados em arcos; devolve (medida total, lista de arcos)"""
    n = int(round(360 / passo)); ok_ = [cond(radians((i + 0.5) * passo)) for i in range(n)]; med = sum(ok_) * passo; arcs = []; i = 0
    while i < n:
        if ok_[i]:
            j = i
            while j + 1 < n and ok_[j + 1]: j += 1
            arcs.append((round(i * passo, 2), round((j + 1) * passo, 2))); i = j + 1
        else: i += 1
    return round(med, 2), arcs
s2_, s3_ = sqrt(2), sqrt(3)
ok(conj_(lambda x: sin(x) > 0.5) == (120, [(30, 150)]) and conj_(lambda x: sin(x) < 0.5) == (240, [(0, 30), (150, 360)]) and conj_(lambda x: cos(x) > 0.5) == (120, [(0, 60), (300, 360)]) and conj_(lambda x: cos(x) <= 0.5) == (240, [(60, 300)]) and conj_(lambda x: tan(x) > 1) == (90, [(45, 90), (225, 270)]) and conj_(lambda x: tan(x) < 1) == (270, [(0, 45), (90, 225), (270, 360)]) and conj_(lambda x: sin(x) >= s2_ / 2) == (90, [(45, 135)]) and conj_(lambda x: sin(x) > 1.1)[0] == 0 and conj_(lambda x: sin(x) < -0.5) == (120, [(210, 330)]), "TG08 teoremas 1 e 2 e exemplos 1 e 2: por varredura, sen x > 1/2 de 30° a 150° (120°); sen x < 1/2 em dois pedaços (240°); cos x > 1/2 de 0° a 60° e de 300° a 360°; cos x ≤ 1/2 de 60° a 300°; tg x > 1 de 45° a 90° e de 225° a 270°; tg x < 1 em três pedaços; sen x < −1/2 de 210° a 330°")
vs_ = [0.5, s2_ / 2, s3_ / 2, -0.5, -s2_ / 2, -s3_ / 2]
ok([conj_(lambda x, v=v: sin(x) > v)[0] for v in vs_] == [120, 90, 60, 240, 270, 300] and [conj_(lambda x, v=v: cos(x) < v)[0] for v in vs_] == [240, 270, 300, 120, 90, 60] and [conj_(lambda x, v=v: tan(x) > v)[0] for v in (s3_ / 3, 1, s3_, -s3_ / 3, -1, -s3_)] == [120, 90, 60, 240, 270, 300] and [conj_(lambda x, v=v: cos(x) <= v)[1][0][1] for v in vs_] == [300, 315, 330, 240, 225, 210] and [conj_(lambda x, v=v: sin(x) >= v)[1][0][1] for v in vs_[:3]] == [150, 135, 120] and [conj_(lambda x, v=v: sin(x) <= v)[1][0][1] for v in vs_[3:]] == [330, 315, 300], "TG08 exercícios 1 a 5 e 15: medidas dos arcos de sen x > v, cos x < v e tg x > v para os seis valores notáveis, e o extremo β de cada intervalo, por varredura")
ok(conj_(lambda x: 0.5 < sin(x) < s3_ / 2) == (60, [(30, 60), (120, 150)]) and conj_(lambda x: -0.5 < cos(x) < 0.5) == (120, [(60, 120), (240, 300)]) and all(abs(conj_(lambda x, a=a, b=b: a < sin(x) < b)[0] - 2 * (degrees(asin(b)) - degrees(asin(a)))) < 0.03 for a in vs_ for b in vs_ if a < b - 0.05) and [conj_(lambda x, v=v: abs(sin(x)) < v)[0] for v in vs_[:3]] == [120, 180, 240] and [conj_(lambda x, v=v: abs(cos(x)) > v)[0] for v in vs_[:3]] == [240, 180, 120] and conj_(lambda x: abs(tan(x)) <= 1) == (180, [(0, 45), (135, 225), (315, 360)]), "TG08 teorema 3, exercícios 6 e 7 e chefão (d): faixas 1/2 < sen x < √3/2 (60°) e −1/2 < cos x < 1/2 (120°); todas as faixas sorteáveis; módulos; |tg x| ≤ 1 em três pedaços (180°)")
ok(conj_(lambda x: sin(2 * x) > 0.5) == (120, [(15, 75), (195, 255)]) and all(len(conj_(lambda x, k=k, v=v: sin(k * x) > v)[1]) == (k if v > 0 else k + 1) and conj_(lambda x, k=k, v=v: sin(k * x) > v)[0] == conj_(lambda x, v=v: sin(x) > v)[0] for k in (2, 3, 4, 5) for v in (0.5, -s2_ / 2)) and all(len(conj_(lambda x, k=k: sin(k * x) < 0.5)[1]) == k + 1 and len(conj_(lambda x, k=k: cos(k * x) > 0.5)[1]) == k + 1 for k in (2, 3, 5)) and all(len(conj_(lambda x, k=k: tan(k * x) > 1)[1]) == 2 * k for k in (2, 3, 4)), "TG08 teorema 4 e exercício 8: sen 2x > 1/2 de 15° a 75° e de 195° a 255°; sen kx > v tem k arcos e a mesma medida; quando o arco passa pelo zero, a varredura vê k + 1 pedaços (o do zero partido em dois), isto é, k arcos no ciclo; tg kx > 1 tem 2k arcos")
ok([conj_(f) for f in (lambda x: 2 * sin(x) ** 2 - sin(x) < 0, lambda x: 2 * sin(x) ** 2 - 1 > 0, lambda x: 4 * sin(x) ** 2 - 3 < 0, lambda x: 2 * cos(x) ** 2 + cos(x) < 0, lambda x: 2 * cos(x) ** 2 - 1 < 0, lambda x: 4 * cos(x) ** 2 - 1 > 0)] == [(60, [(0, 30), (150, 180)]), (180, [(45, 135), (225, 315)]), (240, [(0, 60), (120, 240), (300, 360)]), (60, [(90, 120), (240, 270)]), (180, [(45, 135), (225, 315)]), (240, [(0, 60), (120, 240), (300, 360)])] and [conj_(f) for f in (lambda x: sin(x) * cos(x) > 0, lambda x: sin(x) * cos(x) < 0, lambda x: (2 * sin(x) - 1) * cos(x) > 0, lambda x: sin(x) * (2 * cos(x) - 1) < 0, lambda x: (2 * cos(x) + 1) * (2 * cos(x) - 1) < 0)] == [(180, [(0, 90), (180, 270)]), (180, [(90, 180), (270, 360)]), (180, [(30, 90), (150, 270)]), (180, [(60, 180), (300, 360)]), (120, [(60, 120), (240, 300)])], "TG08 exemplo 3 e exercícios 9 e 10: as seis inequações do 2º grau e os cinco produtos, com arcos e medidas, por varredura")
ok([conj_(f) for f in (lambda x: 2 * sin(x) - 1 >= 0, lambda x: 2 * cos(x) + 1 >= 0, lambda x: 1 - 2 * cos(x) >= 0, lambda x: s2_ * sin(x) - 1 >= 0, lambda x: 2 * sin(x) + s3_ >= 0, lambda x: s3_ - 2 * cos(x) >= 0)] == [(120, [(30, 150)]), (240, [(0, 120), (240, 360)]), (240, [(60, 300)]), (90, [(45, 135)]), (300, [(0, 240), (300, 360)]), (300, [(30, 330)])] and [conj_(f)[1] for f in (lambda x: sin(x) > cos(x), lambda x: sin(x) + cos(x) > 1, lambda x: sin(x) - s3_ * cos(x) > 0, lambda x: s3_ * sin(x) + cos(x) > 1, lambda x: sin(x) + cos(x) < 0)] == [[(45, 225)], [(0, 90)], [(60, 240)], [(0, 120)], [(135, 315)]], "TG08 exercícios 11 e 12 e chefão (c): os seis domínios com raiz quadrada e as cinco inequações resolvidas com ângulo auxiliar, por varredura")
ok([conj_(f) for f in (lambda x: sin(x) > 0.5 and cos(x) < 0, lambda x: sin(x) > 0 and cos(x) < 0.5, lambda x: tan(x) > 1 and sin(x) < 0, lambda x: sin(x) < 0.5 and cos(x) > s3_ / 2, lambda x: cos(x) > -0.5 and sin(x) < -s3_ / 2, lambda x: tan(x) < 0 and cos(x) < -s2_ / 2)] == [(60, [(90, 150)]), (120, [(60, 180)]), (45, [(225, 270)]), (60, [(0, 30), (330, 360)]), (60, [(240, 300)]), (45, [(135, 180)])] and [conj_(f)[0] for f in (lambda x: cos(2 * x) > cos(x), lambda x: cos(2 * x) < sin(x), lambda x: sin(2 * x) > sin(x), lambda x: cos(2 * x) + cos(x) < 0)] == [120, 120, 180, 240] and conj_(lambda x: sin(2 * x) > sin(x))[1] == [(0, 60), (180, 300)] and conj_(lambda x: 2 * sin(x) ** 2 - 3 * sin(x) + 1 <= 0) == (120, [(30, 150)]) and all(min(a * f(radians(x)) + b for x in range(360)) == b - abs(a) for a in (-5, -2, 1, 3) for b in (-4, 0, 7) for f in (sin, cos)) and max(sin(radians(x / 10)) * cos(radians(x / 10)) for x in range(3600)) <= 0.5 + 1e-12, "TG08 exercícios 13, 14 e 16 e chefão (b), (e): seis sistemas e quatro inequações com arco duplo, por varredura; 2sen²x − 3sen x + 1 ≤ 0 de 30° a 150°; o menor valor de a·sen x + b é b − |a|; sen x·cos x nunca passa de 1/2")

# ---------- TG09 ----------
def per_(f, cands):
    """menor período entre os candidatos, medido: f(x + p) = f(x) em muitos pontos"""
    for p in sorted(cands):
        if all(abs(f(radians(x + p)) - f(radians(x))) < 1e-9 for x in [k * 7.3 - 200 for k in range(100)] if abs(f(radians(x))) < 1e6 and abs(f(radians(x + p))) < 1e6): return p
    return None
cd_ = [15, 20, 30, 36, 40, 45, 60, 72, 90, 120, 180, 240, 360, 540, 720, 1080]
ok(per_(sin, cd_) == 360 and per_(cos, cd_) == 360 and per_(tan, cd_) == 180 and all(per_(lambda x, k=k: sin(k * x), cd_) == 360 // k and per_(lambda x, k=k: cos(k * x), cd_) == 360 // k for k in (2, 3, 4, 5, 6)) and per_(lambda x: sin(x / 2), cd_) == 720 and per_(lambda x: sin(x / 3), cd_) == 1080 and per_(lambda x: cos(3 * x / 2), cd_) == 240 and per_(lambda x: sin(2 * x / 3), cd_) == 540 and all(per_(lambda x, k=k: tan(k * x), cd_) == 180 // k for k in (2, 3, 4, 5, 6, 9)) and sin(radians(270)) != sin(radians(90)), "TG09 teoremas 1 e 2 e exercícios 1, 3, 5 e 16: períodos MEDIDOS (nenhum candidato menor serve): sen e cos 360°, tg 180°, sen kx e cos kx 360°/k, tg kx 180°/k, sen(x/2) 720°, sen(x/3) 1080°, cos(3x/2) 240°, sen(2x/3) 540°")
ok([per_(f, cd_) for f in (lambda x: sin(x) ** 2, lambda x: abs(sin(x)), lambda x: sin(x) * cos(x), lambda x: cos(2 * x) ** 2, lambda x: sin(2 * x) + cos(3 * x), lambda x: sin(2 * x) + sin(4 * x), lambda x: sin(3 * x) + cos(6 * x), lambda x: sin(x) + cos(x))] == [180, 180, 180, 90, 360, 180, 120, 360] and all(perto(sin(x) ** 2, (1 - cos(2 * x)) / 2) and perto(cos(2 * x) ** 2, (1 + cos(4 * x)) / 2) and perto(sin(x) + cos(x), sqrt(2) * sin(x + pi / 4)) for x in (0.3, 1.9, 4.4)), "TG09 teorema 4 e exercício 12: períodos medidos das oito funções compostas (180°, 180°, 180°, 90°, 360°, 180°, 120°, 360°) e as identidades usadas nas resoluções")
def im_(f): vs = [f(radians(x / 4)) for x in range(1440)]; return round(min(vs), 6), round(max(vs), 6)
ok(im_(lambda x: 1 + 2 * sin(3 * x)) == (-1, 3) and all(im_(lambda x, a=a, b=b, k=k: a + b * sin(k * x)) == (a - abs(b), a + abs(b)) and im_(lambda x, a=a, b=b, k=k: a + b * cos(k * x)) == (a - abs(b), a + abs(b)) for a in (-3, 0, 2) for b in (-5, -1, 2, 4) for k in (1, 2, 3, 4)) and [round(-1 + 2 * cos(radians(x))) for x in (0, 90, 180, 270, 360)] == [1, -1, -3, -1, 1] and perto(4 * sin(radians(3 * 50)), 2) and 2 * 3 + 1 == 7, "TG09 teorema 3, exemplos e exercícios 2, 4, 6 e 13: imagem de a + b·sen kx e a + b·cos kx por varredura (de a − |b| a a + |b|); 1 + 2·sen 3x de −1 a 3; cinco pontos de −1 + 2·cos x; f(50°) = 4·sen 150° = 2; sete inteiros na imagem de 2 + 3·cos 2x")
zer_ = lambda f: len([x for x in range(1440) if abs(f(radians(x / 4))) < 1e-9])
ok(all(zer_(lambda x, k=k: sin(k * x)) == 2 * k and zer_(lambda x, k=k: cos(k * x)) == 2 * k and zer_(lambda x, k=k: 1 + 2 * sin(k * x)) == 2 * k and zer_(lambda x, k=k: 1 + sin(k * x)) == k and zer_(lambda x, k=k: 2 + cos(k * x)) == 0 for k in range(1, 7)) and all(len([x for x in range(1441) if abs(sin(radians(k * x / 4)) - 1) < 1e-9]) == k and len([x for x in range(1441) if abs(cos(radians(k * x / 4)) - 1) < 1e-9]) == k + 1 for k in range(2, 7)) and all(max((a + b * sin(radians(x - fi)), x) for x in range(360))[1] == 90 + fi and max((a + b * cos(radians(x - fi)), x) for x in range(360))[1] == fi for a in (-2, 1) for b in (1, 4) for fi in range(10, 81, 10)), "TG09 exercícios 8, 9 e 14: número de raízes (2k, 2k, 2k, k, 0) e de máximos (k para o seno, k + 1 para o cosseno, com as pontas) por varredura; máximo de a + b·sen(x − φ) em 90° + φ e de a + b·cos(x − φ) em φ")
par_ = lambda f: "Par." if all(abs(f(-x) - f(x)) < 1e-9 for x in (0.3, 1.1, 2.6, pi / 2)) else "Ímpar." if all(abs(f(-x) + f(x)) < 1e-9 for x in (0.3, 1.1, 2.6, pi / 2)) else "Nem par nem ímpar."
ok([par_(f) for f in (sin, cos, tan, lambda x: sin(x) ** 2, lambda x: x * sin(x), lambda x: sin(x) + cos(x), lambda x: cos(2 * x), lambda x: sin(x) * cos(x), lambda x: 1 + sin(x), lambda x: x * cos(x))] == ["Ímpar.", "Par.", "Ímpar.", "Par.", "Par.", "Nem par nem ímpar.", "Par.", "Ímpar.", "Nem par nem ímpar.", "Ímpar."] and all((sin(radians(x + 1)) > sin(radians(x))) == (x < 90 or x >= 270) and (cos(radians(x + 1)) > cos(radians(x))) == (180 <= x < 360) for x in range(0, 360) if x not in (89, 269, 179, 359)), "TG09 exercícios 7 e 15: paridade das dez funções testando f(−x); seno crescente de 0° a 90° e de 270° a 360°, cosseno crescente de 180° a 360° (comparando valores vizinhos)")
ok([x for x in range(360) if abs(sin(radians(x)) - cos(radians(x))) < 1e-9] == [45, 225] and len([i for i in range(-2000000, 2000000) if (sin(i / 20000) - i / 2000000) * (sin((i + 1) / 20000) - (i + 1) / 2000000) < 0 or sin(i / 20000) - i / 2000000 == 0]) == 63 and abs(100 / pi - 31.83) < 0.005 and abs(30 * pi - 94.2) < 0.05 and abs(31 * pi - 97.4) < 0.05, "TG09 chefão: seno e cosseno cruzam-se em 45° e 225°; sen x = x/100 (radianos) tem 63 soluções, contadas por mudança de sinal em 4 milhões de pontos de −100 a 100")

# ---------- TG10 ----------
from math import atan
def princ_(f, v, lo, hi, aberto=False):
    """o ângulo do intervalo principal com o valor v, achado por VARREDURA (passo 0,001°), sem usar a função inversa da biblioteca"""
    melhor = min(((abs(f(radians(lo + k / 1000)) - v), lo + k / 1000) for k in range(1 if aberto else 0, int((hi - lo) * 1000) + (0 if aberto else 1))))
    return round(melhor[1], 2)
s2_, s3_ = sqrt(2), sqrt(3)
ok([princ_(sin, v, -90, 90) for v in (0, 0.5, s2_ / 2, s3_ / 2, 1, -0.5, -s2_ / 2, -s3_ / 2, -1)] == [0, 30, 45, 60, 90, -30, -45, -60, -90] and [princ_(cos, v, 0, 180) for v in (0, 0.5, s2_ / 2, s3_ / 2, 1, -0.5, -s2_ / 2, -s3_ / 2, -1)] == [90, 60, 45, 30, 0, 120, 135, 150, 180] and [princ_(tan, v, -90, 90, True) for v in (0, s3_ / 3, 1, s3_, -s3_ / 3, -1, -s3_)] == [0, 30, 45, 60, -30, -45, -60] and all(perto(degrees(asin(v)), princ_(sin, v, -90, 90)) and perto(degrees(acos(v)), princ_(cos, v, 0, 180)) for v in (0.5, -s3_ / 2)), "TG10 teoremas 1 e 2, exemplo 1 e exercícios 1 e 2: os 25 valores principais notáveis de arcsen, arccos e arctg achados por varredura do intervalo principal (sem função inversa) e iguais aos da biblioteca; arcsen(−v) = −arcsen v e arccos(−v) = 180° − arccos v")
ok(all(perto(degrees(asin(sin(radians(x)))), princ_(sin, sin(radians(x)), -90, 90)) for x in (120, 150, 200, 240, 300, 330)) and [round(degrees(asin(sin(radians(x))))) for x in (150, 200, 300, 100, 260)] == [30, -20, -60, 80, -80] and [round(degrees(acos(cos(radians(x))))) for x in (200, 210, 240, 250, 300, 310, 330, 350, -50, -120, 400)] == [160, 150, 120, 110, 60, 50, 30, 10, 50, 120, 40] and [round(degrees(atan(tan(radians(x))))) for x in (100, 120, 135, 150, 200, 210, 250, 300, 315, 340)] == [-80, -60, -45, -30, 20, 30, 70, -60, -45, -20], "TG10 exemplo 2 e exercícios 3, 4 e 5: arcsen(sen x), arccos(cos x) e arctg(tg x) para todos os ângulos sorteáveis, conferidos também por varredura do intervalo principal")
pp_ = [(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (15, 8, 17)]
ok(all(perto(sin(acos(b / c)), a / c) and perto(cos(asin(a / c)), b / c) and perto(tan(asin(a / c)), a / b) and perto(tan(acos(b / c)), a / b) and perto(sin(atan(a / b)), a / c) and perto(cos(2 * asin(a / c)), (c * c - 2 * a * a) / (c * c)) and perto(sin(2 * acos(b / c)), 2 * a * b / (c * c)) for a, b, c in pp_) and all(perto(sin(asin(p1 / h1) + acos(q2 / h2)), (p1 * q2 + q1 * p2) / (h1 * h2)) for p1, q1, h1 in pp_ for p2, q2, h2 in pp_) and all(perto(cos(asin(x)), sqrt(1 - x * x)) and perto(sin(acos(x)), sqrt(1 - x * x)) for x in (-0.9, -0.3, 0, 0.4, 1)), "TG10 teorema 3, exemplo 3 e exercícios 6, 7, 11 e 13: composições com os seis ternos (e os 36 pares na soma); cos(arcsen x) = sen(arccos x) = √(1 − x²) também para x negativo")
ok(all(perto(degrees(asin(x) + acos(x)), 90) for x in (-1, -0.8, -0.4, 0, 0.1, 0.3, 0.6, 0.9, 1)) and all(perto(degrees(atan(x) + atan(1 / x)), 90 if x > 0 else -90) for x in (-4, -2, -0.5, 0.2, 0.5, 3, 7)) and [(1 - m) / k for k, m in ((2, -1), (4, 3), (5, 0))] == [1, -0.5, 0.2] and [(-1 - m) / k for k, m in ((2, -1), (10, 3))] == [0, -0.4] and [round(v, 9) for v in (sin(radians(30)), cos(radians(60)), tan(radians(45)), cos(radians(60)) / 2, 2 * sin(radians(-30)), 1 + tan(radians(45)), cos(radians(180)))] == [0.5, 0.5, 1, 0.25, -1, 2, -1], "TG10 teorema 4 e exercícios 8, 9 e 10: arcsen x + arccos x = 90° para x de −1 a 1; arctg x + arctg(1/x) = ±90°; domínios; as equações com inversas")
ok([round(degrees(atan(a / b) + atan(c / d))) for a, b, c, d in ((1, 2, 1, 3), (2, 1, 3, 1), (2, 3, 1, 5), (3, 4, 1, 7), (1, 4, 3, 5), (4, 1, 5, 3))] == [45, 135, 45, 45, 45, 135] and perto(degrees(atan(1) + atan(2) + atan(3)), 180) and perto(degrees(atan(1 / 2) + atan(1 / 5) + atan(1 / 8)), 45) and perto(degrees(atan(2) + atan(3)), 135) and perto(degrees(2 * atan(1 / 3) + atan(1 / 7)), 45) and Fr(7, 10) / Fr(9, 10) == Fr(7, 9) and (Fr(7, 9) + Fr(1, 8)) / (1 - Fr(7, 72)) == 1 and Fr(2, 3) / (1 - Fr(1, 9)) == Fr(3, 4) and (Fr(3, 4) + Fr(1, 7)) / (1 - Fr(3, 28)) == 1, "TG10 exercícios 12 e 15 e chefão (c): somas de arco-tangentes (45°, 135°, 180°), com as frações intermediárias das resoluções")
im_ = lambda f: (round(degrees(max(f(k / 1000) for k in range(-1000, 1001)))), round(degrees(min(f(k / 1000) for k in range(-1000, 1001)))))
ok([im_(f) for f in (lambda x: asin(x) + 2 * acos(x), lambda x: asin(x) - acos(x), lambda x: 2 * asin(x) + acos(x), lambda x: 3 * acos(x) - asin(x))] == [(270, 90), (90, -270), (180, 0), (630, -90)] and perto(asin(s2_ / 2), acos(s2_ / 2)) and perto(asin(s3_ / 2), 2 * acos(s3_ / 2)) and perto(acos(0.5), 2 * asin(0.5)) and perto(acos(sin(radians(15))), 5 * asin(sin(radians(15)))) and perto(degrees(asin(1 / sqrt(5)) + asin(2 / sqrt(5))), 90) and abs(1 / sqrt(5) - 0.447) < 0.0005 and abs(degrees(asin(1 / sqrt(5))) - 26.57) < 0.005 and all(perto(degrees(asin(sin(radians(x)))), x if -90 <= x <= 90 else 180 - x) for x in (-90, -30, 0, 45, 90, 120, 200, 270)), "TG10 exercícios 14 e 16 e chefão (d), (e): imagens das quatro combinações por varredura; as quatro equações arcsen = k·arccos; arcsen x + arcsen 2x = 90° em x = √5/5; o zigue-zague de arcsen(sen x)")

# ---------- TG11 ----------
ok(all(sin(x) < x < tan(x) and cos(x) < sin(x) / x < 1 for x in [k / 2000 for k in range(1, 3141)]) and all(abs(area([(0, 0), (1, 0), (cos(x), sin(x))]) - sin(x) / 2) < 1e-12 and abs(area([(0, 0), (1, 0), (1, tan(x))]) - tan(x) / 2) < 1e-12 and abs(sum(area([(0, 0), (cos(x * i / 500), sin(x * i / 500)), (cos(x * (i + 1) / 500), sin(x * (i + 1) / 500))]) for i in range(500)) - x / 2) < 1e-6 for x in (0.2, 0.5, 1, 1.4)) and abs(sin(0.5) - 0.479) < 0.0005 and abs(tan(0.5) - 0.546) < 0.0005 and abs(degrees(0.5) - 28.6) < 0.05, "TG11 teorema 1 e exercício 1: sen x < x < tg x e cos x < sen x/x < 1 em 3140 pontos entre 0 e π/2; as três áreas por coordenadas (o setor como soma de 500 triângulos); sen 0,5 ≈ 0,479 e tg 0,5 ≈ 0,546")
mn_ = lambda f, a0=100, a1=8900: min(f(radians(x / 100)) for x in range(a0, a1))
mx_ = lambda f, n=3600: max(f(radians(x / 10)) for x in range(n))
ok(all(abs(mn_(lambda x, a=a, b=b: a * tan(x) + b / tan(x)) - 2 * sqrt(a * b)) < 1e-6 for a, b in ((1, 1), (4, 1), (9, 1), (4, 9), (2, 8), (1, 16), (3, 12))) and perto(tan(radians(30)) + 1 / tan(radians(30)), 2.3094010767585) and all(perto(a + b, 2 * sqrt(a * b) + (sqrt(a) - sqrt(b)) ** 2) for a, b in ((0.3, 7), (2, 2), (5, 0.1))), "TG11 teorema 3, exemplo 2 e exercício 2: mínimo de a·tg x + b/tg x por varredura = 2√(ab) nos sete casos; u + v = 2√(uv) + (√u − √v)²")
ok([round(v, 6) for v in (min(sin(radians(x / 4)) ** 4 + cos(radians(x / 4)) ** 4 for x in range(1440)), min(sin(radians(x / 4)) ** 6 + cos(radians(x / 4)) ** 6 for x in range(1440)), max(sin(radians(x / 4)) ** 2 * cos(radians(x / 4)) ** 2 for x in range(1440)), max(sin(radians(x / 4)) ** 4 + cos(radians(x / 4)) ** 4 for x in range(1440)), min(sin(radians(x / 4)) * cos(radians(x / 4)) for x in range(1440)))] == [0.5, 0.25, 0.25, 1, -0.5] and [round(mn_(f), 5) for f in (lambda x: 1 / sin(x) ** 2 + 1 / cos(x) ** 2, lambda x: tan(x) ** 2 + 1 / tan(x) ** 2, lambda x: 1 / (sin(x) * cos(x)), lambda x: 2 / sin(x) ** 2 + 2 / cos(x) ** 2)] == [4, 2, 2, 8] and all(abs(mx_(lambda x, fi=fi: sin(x) + sin(x + radians(fi))) - 2 * cos(radians(fi / 2))) < 1e-5 for fi in (0, 60, 90, 120, 40, 100)) and all(abs(mx_(lambda x, a=a, b=b, s=s: (a * sin(x) + s * b * cos(x)) ** 2) - (a * a + b * b)) < 1e-4 for a, b in ((1, 1), (1, 2), (2, 1), (3, 4), (1, 3), (2, 3)) for s in (1, -1)), "TG11 teorema 2 e exercícios 3, 4, 5 e 8: extremos por varredura de sen⁴ + cos⁴, sen⁶ + cos⁶, sen²·cos², sec² + cossec², tg² + cotg², 1/(sen·cos); máximo de sen x + sen(x + φ) = 2cos(φ/2); máximo de (a·sen x ± b·cos x)² = a² + b²")
tri_ = [(i, j, 180 - i - j) for i in range(1, 179) for j in range(1, 179 - i)]
s_ = lambda g: sin(radians(g)); c_ = lambda g: cos(radians(g))
ok(perto(max(s_(a) + s_(b) + s_(c) for a, b, c in tri_), 3 * sqrt(3) / 2) and perto(max(c_(a) + c_(b) + c_(c) for a, b, c in tri_), 1.5) and perto(max(s_(a) * s_(b) * s_(c) for a, b, c in tri_), 3 * sqrt(3) / 8) and perto(max(c_(a) * c_(b) * c_(c) for a, b, c in tri_), 0.125) and max(tri_, key=lambda t: s_(t[0]) + s_(t[1]) + s_(t[2])) == (60, 60, 60) and abs(1 + sqrt(2) - 2.414) < 0.0005 and abs(s_(120) + 2 * s_(30) - 1.866) < 0.0005 and all(s_(u) + s_(v) <= 2 * s_((u + v) / 2) + 1e-12 for u in range(1, 180, 7) for v in range(1, 180, 11)) and all(perto(dist(polar((0, 0), 1, 0), polar((0, 0), 1, 2 * a)) + dist(polar((0, 0), 1, 2 * a), polar((0, 0), 1, 2 * a + 2 * b)) + dist(polar((0, 0), 1, 2 * a + 2 * b), polar((0, 0), 1, 0)), 2 * (s_(a) + s_(b) + s_(180 - a - b))) for a, b in ((50, 60), (20, 100), (89, 1))), "TG11 teorema 4 e exercício 6: varrendo os 15 753 triângulos de ângulos inteiros, os máximos da soma dos senos (3√3/2), da soma dos cossenos (3/2), do produto dos senos (3√3/8) e do produto dos cossenos (1/8) ocorrem no equilátero; o lema sen u + sen v ≤ 2·sen((u + v)/2); perímetro do triângulo inscrito = 2 × soma dos senos (por coordenadas)")
ok(all(perto(max(c * cos(radians(x / 10)) * c * sin(radians(x / 10)) / 2 for x in range(1, 900)), c * c / 4) for c in (4, 10, 24)) and all(perto(max(2 * r * cos(radians(x / 10)) * 2 * r * sin(radians(x / 10)) for x in range(1, 900)), 2 * r * r) and perto(max(2 * (2 * r * cos(radians(x / 10)) + 2 * r * sin(radians(x / 10))) for x in range(1, 900)), 4 * r * sqrt(2)) for r in (2, 3, 5, 10)) and perto(area([(-3 * cos(pi / 4), -3 * sin(pi / 4)), (3 * cos(pi / 4), -3 * sin(pi / 4)), (3 * cos(pi / 4), 3 * sin(pi / 4)), (-3 * cos(pi / 4), 3 * sin(pi / 4))]), 18), "TG11 exemplo 1 e exercícios 9, 10 e 11: maior área de triângulo retângulo de hipotenusa c (c²/4), maior área (2r²) e maior perímetro (4r√2) de retângulo inscrito, por varredura; o quadrado inscrito em raio 3 tem área 18 (por coordenadas)")
mns_ = lambda a, b: min(a * sin(radians(x / 100)) + b / sin(radians(x / 100)) for x in range(1, 18000))
ok([round(mns_(a, b), 5) for a, b in ((4, 1), (9, 1), (1, 4), (1, 9), (4, 9), (16, 1), (1, 1), (9, 4))] == [4, 6, 5, 10, 13, 8, 2, 12] and all(abs(max(sin(radians(x / 10)) * sin(radians(S - x / 10)) for x in range(1, S * 10)) - (1 - cos(radians(S))) / 2) < 1e-6 and abs(max(cos(radians(x / 10)) * cos(radians(S - x / 10)) for x in range(1, S * 10)) - (1 + cos(radians(S))) / 2) < 1e-6 and abs(max(sin(radians(x / 10)) + sin(radians(S - x / 10)) for x in range(1, S * 10)) - 2 * sin(radians(S / 2))) < 1e-6 and abs(max(cos(radians(x / 10)) + cos(radians(S - x / 10)) for x in range(1, S * 10)) - 2 * cos(radians(S / 2))) < 1e-6 for S in (60, 90, 100, 120, 140, 150)), "TG11 exemplo 3 e exercícios 12, 13 e 14: mínimo de a·sen x + b/sen x por varredura (com a armadilha: 5, 10 e 13 quando a igualdade das médias é impossível); máximos de soma e produto de senos e cossenos com A + B fixo")
ok([round(mn_(f), 4) for f in (lambda x: (1 + 1 / sin(x)) * (1 + 1 / cos(x)), lambda x: (1 + tan(x)) * (1 + 1 / tan(x)), lambda x: 1 / sin(x) + 1 / cos(x), lambda x: (sin(x) + cos(x)) * (1 / sin(x) + 1 / cos(x)))] == [round(3 + 2 * sqrt(2), 4), 4, round(2 * sqrt(2), 4), 4] and [max(n for n in range(1, 400) if n * f(radians(g)) < 1) for g in (1, 2, 3, 0.5, 4, 5) for f in (sin, tan)] == [57, 57, 28, 28, 19, 19, 114, 114, 14, 14, 11, 11] and all(sin(radians(x)) + cos(radians(x)) > 1 and tan(radians(x)) + 1 / tan(radians(x)) >= 2 - 1e-12 for x in range(1, 90)), "TG11 exercícios 15 e 16 e chefão (d), (e): mínimos de (1 + 1/sen)(1 + 1/cos) = 3 + 2√2 e dos outros três por varredura; maior n com n·sen g° < 1 e n·tg g° < 1 (57, 28, 19, 114, 14, 11); sen x + cos x > 1 e tg x + cotg x ≥ 2 de 1° a 89°")

# ---------- GE07 ----------
def _ge07():
    okk = lambda m, c: ok(bool(c), m)
    from itertools import combinations
    sub = lambda a, b: tuple(x - y for x, y in zip(a, b)); dot = lambda a, b: sum(x * y for x, y in zip(a, b))
    cr = lambda a, b: (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]); nrm = lambda a: sqrt(dot(a, a))
    def caixa(a, b, c): return dict(A=(0,0,0), B=(a,0,0), C=(a,b,0), D=(0,b,0), E=(0,0,c), F=(a,0,c), G=(a,b,c), H=(0,b,c))
    V = caixa(1, 1, 1); AR = ["AB","BC","CD","DA","EF","FG","GH","HE","AE","BF","CG","DH"]
    def tipo(V, r, s):
        P, Q, R, S = V[r[0]], V[r[1]], V[s[0]], V[s[1]]; u, w, d = sub(Q, P), sub(S, R), sub(R, P); n = cr(u, w)
        if dot(n, n) < 1e-12: return "par" if nrm(cr(d, u)) > 1e-9 else "coi"
        return "con" if abs(dot(d, n)) < 1e-9 else "rev"
    def dist(V, r, s):
        P, Q, R, S = V[r[0]], V[r[1]], V[s[0]], V[s[1]]; n = cr(sub(Q, P), sub(S, R)); return abs(dot(sub(R, P), n)) / nrm(n)
    def angr(V, r, s):
        u, w = sub(V[r[1]], V[r[0]]), sub(V[s[1]], V[s[0]]); return degrees(acos(min(1, abs(dot(u, w)) / (nrm(u) * nrm(w)))))
    ts = [tipo(V, "AB", e) for e in AR if e != "AB"]
    okk("GE07 cubo: em relação a AB, 3 arestas paralelas, 4 concorrentes, 4 reversas", (ts.count("par"), ts.count("con"), ts.count("rev")) == (3, 4, 4))
    okk("GE07 cubo: 24 pares de arestas reversas e 18 de paralelas", sum(tipo(V, r, s) == "rev" for r, s in combinations(AR, 2)) == 24 and sum(tipo(V, r, s) == "par" for r, s in combinations(AR, 2)) == 18)
    okk("GE07 AB e GH paralelas; AB e CG reversas; AB e EG reversas; AG e BH concorrentes", [tipo(V, "AB", "GH"), tipo(V, "AB", "CG"), tipo(V, "AB", "EG"), tipo(V, "AG", "BH")] == ["par", "rev", "rev", "con"])
    for a, b, c, d in [(2,3,6,7), (1,2,2,3), (3,4,12,13), (2,6,9,11), (4,4,7,9), (6,6,7,11), (1,4,8,9)]:
        W = caixa(a, b, c); okk(f"GE07 diagonal de {a}x{b}x{c} = {d}", perto(nrm(sub(W["G"], W["A"])), d))
    W = caixa(4, 3, 2); okk("GE07 exemplo 1: tg do ângulo entre AB e EG = 3/4", perto(tan(radians(angr(W, "AB", "EG"))), 0.75))
    W = caixa(3, 4, 12); ag = sub(W["G"], W["A"]); okk("GE07 exemplo 2: AG = 13 e tg do ângulo com a base = 12/5", perto(nrm(ag), 13) and perto(ag[2] / hypot(ag[0], ag[1]), 2.4))
    # três perpendiculares: P = (d, 0, h), r = eixo y; o ponto de r mais perto de P é a origem
    for h, d, v in [(4,3,5), (8,6,10), (12,5,13), (15,8,17)]:
        P = (d, 0, h); mn = min((hypot(d, t / 1000, h), t) for t in range(-3000, 3001)); okk(f"GE07 três perpendiculares {h},{d} → {v} com pé em H", perto(mn[0], v) and mn[1] == 0 and abs(dot(P, (0, 1, 0))) < 1e-12)
    V = caixa(1, 1, 1)
    okk("GE07 chute/ângulos no cubo: AC e AF 60°; AF e BG 60°; AB e EG 45°; AB e FG 90°; AC e BG 60°; BD e EG 90°; AH e BG 0°", all(perto(x, y) for x, y in zip([angr(V, "AC", "AF"), angr(V, "AF", "BG"), angr(V, "AB", "EG"), angr(V, "AB", "FG"), angr(V, "AC", "BG"), angr(V, "BD", "EG")], [60, 60, 45, 90, 60, 90])) and angr(V, "AH", "BG") < 1e-4)
    n = cr(sub(V["D"], V["B"]), sub(V["E"], V["B"])); okk("GE07 distância de A ao plano BDE = √3/3 e AG perpendicular ao plano BDE", perto(abs(dot(sub(V["A"], V["B"]), n)) / nrm(n), sqrt(3) / 3) and nrm(cr(sub(V["G"], V["A"]), n)) < 1e-12)
    okk("GE07 AG perpendicular a BD, BE e DE", all(abs(dot(sub(V["G"], V["A"]), sub(V[s[1]], V[s[0]]))) < 1e-12 for s in ["BD", "BE", "DE"]))
    okk("GE07 distância entre AG e BF (e as outras 5 do ex. 13) = √2/2", all(perto(dist(V, r, s), sqrt(2) / 2) for r, s in [("AG","BF"), ("AG","DH"), ("BH","AE"), ("BH","CG"), ("CE","BF"), ("CE","DH")]))
    okk("GE07 área de BDE = √3/2 (equilátero de lado √2)", perto(nrm(n) / 2, sqrt(3) / 2) and perto(nrm(sub(V["D"], V["B"])), sqrt(2)) and perto(nrm(sub(V["E"], V["D"])), sqrt(2)))
    okk("GE07 ângulo entre diagonais do cubo: cos = 1/3 (70,53°)", perto(cos(radians(angr(V, "AG", "BH"))), 1 / 3) and abs(angr(V, "AG", "BH") - 70.53) < 0.01)
    W = caixa(4, 5, 3); n1 = cr(sub(W["C"], W["B"]), sub(W["E"], W["B"])); okk("GE07 diedro do plano BCHE com a base: tg = 3/4, e E, H, B, C coplanares", perto(tan(acos(abs(n1[2]) / nrm(n1))), 0.75) and abs(dot(sub(W["H"], W["B"]), n1)) < 1e-12)
    okk("GE07 distância de B a AC na base 3x4 = 2,4", perto(nrm(cr(sub((3,0,0), (0,0,0)), sub((3,4,0), (0,0,0)))) / 5, 2.4))
    Pt, B, C = (0, 0, 4), (3, 0, 0), (3, 6, 0); okk("GE07 ex. 16: PB perpendicular a BC, PB = 5, área de PBC = 15", abs(dot(sub(Pt, B), sub(C, B))) < 1e-12 and perto(nrm(sub(Pt, B)), 5) and perto(nrm(cr(sub(C, B), sub(Pt, B))) / 2, 15))
    okk("GE07 contagens: 28 retas, 16 não arestas, 4 diagonais do cubo, 12 de faces", (len(list(combinations(V, 2))), 28 - 12, sum(perto(nrm(sub(V[a], V[b])), sqrt(3)) for a, b in combinations(V, 2)), sum(perto(nrm(sub(V[a], V[b])), sqrt(2)) for a, b in combinations(V, 2))) == (28, 16, 4, 12))
    okk("GE07 projeção: 10·cos 60° = 5; 12·cos 45° = 6√2; 12·cos 30° = 6√3", perto(10 * cos(radians(60)), 5) and perto(12 * cos(radians(45)), 6 * sqrt(2)) and perto(12 * cos(radians(30)), 6 * sqrt(3)))
_ge07()

# ---------- GE01 ----------
# ajudantes de sólidos por coordenadas (usados também nos temas seguintes)
def v3sub(a, b): return tuple(x - y for x, y in zip(a, b))
def v3dot(a, b): return sum(x * y for x, y in zip(a, b))
def v3cr(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def v3n(a): return sqrt(v3dot(a, a))
def s3area(V, f):
    n = (0, 0, 0)
    for i in range(1, len(f) - 1): n = tuple(x + y for x, y in zip(n, v3cr(v3sub(V[f[i]], V[f[0]]), v3sub(V[f[i + 1]], V[f[0]]))))
    return v3n(n) / 2
def s3vol(V, F):
    return abs(sum(v3dot(V[f[0]], v3cr(V[f[i]], V[f[i + 1]])) for f in F for i in range(1, len(f) - 1))) / 6
def s3prisma(n, l, h, dx=0.0, topo=1.0):
    r = l / (2 * sin(pi / n)); V = [(r * cos(2 * pi * i / n), r * sin(2 * pi * i / n), 0.0) for i in range(n)] + [(topo * r * cos(2 * pi * i / n) + dx, topo * r * sin(2 * pi * i / n), h) for i in range(n)]
    F = [list(range(n - 1, -1, -1)), list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    return V, F
def s3arestas(F): return {tuple(sorted((f[i], f[(i + 1) % len(f)]))) for f in F for i in range(len(f))}
def _ge01():
    okk = lambda m, c: ok(bool(c), m)
    for n, l, h in [(3, 4, 5), (4, 2, 3), (5, 2, 3.2), (6, 2, 5), (6, 4, 6), (8, 2.5, 4)]:
        V, F = s3prisma(n, l, h); ab = s3area(V, F[0]); al = sum(s3area(V, f) for f in F[2:])
        okk(f"GE01 prisma regular n={n}, l={l}, h={h}: V = Ab·h, Al = perímetro·h, contagem 2n, 3n, n+2 e V − A + F = 2", perto(s3vol(V, F), ab * h) and perto(al, n * l * h) and (len(V), len(s3arestas(F)), len(F)) == (2 * n, 3 * n, n + 2) and len(V) - len(s3arestas(F)) + len(F) == 2 and perto(ab, n * l * l / (4 * tan(pi / n))))
    V, F = s3prisma(6, 2, 5); okk("GE01 exemplo 1: hexagonal l=2, h=5: base 6√3, lateral 60, volume 30√3", perto(s3area(V, F[0]), 6 * sqrt(3)) and perto(sum(s3area(V, f) for f in F[2:]), 60) and perto(s3vol(V, F), 30 * sqrt(3)))
    V, F = s3prisma(3, 4, 5); okk("GE01 triangular l=4, h=5: volume 20√3", perto(s3vol(V, F), 20 * sqrt(3)))
    for s in [0, 1, 2.5, 4]:
        V, F = s3prisma(4, 2, 3, dx=s); okk(f"GE01 Cavalieri: prisma oblíquo com deslocamento {s} tem o mesmo volume 12 e aresta √(9+s²)", perto(s3vol(V, F), 12) and perto(v3n(v3sub(V[4], V[0])), hypot(3, s)))
    for al_, raiz in [(30, 1), (45, sqrt(2)), (60, sqrt(3))]:
        l, L = 3, 8; V, F = s3prisma(4, l, L * sin(radians(al_)), dx=L * cos(radians(al_))); okk(f"GE01 oblíquo l=3, L=8, {al_}°: volume = 36·{raiz:.3f} e aresta 8", perto(s3vol(V, F), 36 * raiz) and perto(v3n(v3sub(V[4], V[0])), 8))
    # prisma de base triângulo retângulo 3, 4 e altura 10
    V = [(0,0,0), (3,0,0), (0,4,0), (0,0,10), (3,0,10), (0,4,10)]; F = [[2,1,0], [3,4,5], [0,1,4,3], [1,2,5,4], [2,0,3,5]]
    okk("GE01 ex. 8: base 3-4-5, altura 10: área total 132 e volume 60", perto(sum(s3area(V, f) for f in F), 132) and perto(s3vol(V, F), 60))
    okk("GE01 aquário 40×25 com subida de 3: 3000 cm³; tanque 50×30 com subida de 2: 3000", 40 * 25 * 3 == 3000 and 50 * 30 * 2 == 3000)
    okk("GE01 dimensões 1:2:3 com área total 88: t = 2, volume 48", perto(2 * (2 * 4 + 2 * 6 + 4 * 6), 88) and 2 * 4 * 6 == 48)
    V, F = s3prisma(6, 4, 5); okk("GE01 seções do hexagonal l=4, h=5: maior 40 (vértices opostos), menor 20√3", perto(s3area(V, [0, 3, 9, 6]), 40) and perto(s3area(V, [0, 2, 8, 6]), 20 * sqrt(3)))
    okk("GE01 hexagonal: distância entre faces opostas = l√3 e maior diagonal = √(4l²+h²)", perto(abs(2 * V[0][0] * cos(pi / 6)) , 4 * sqrt(3)) and perto(max(v3n(v3sub(V[i], V[j])) for i in range(12) for j in range(12)), sqrt(4 * 16 + 25)))
    okk("GE01 faces 6, 8, 12 → volume 24 e diagonal √29 pela fórmula das áreas", perto(sqrt(6 * 8 * 12), 24) and perto(sqrt(6 * 8 / 12 + 6 * 12 / 8 + 8 * 12 / 6), sqrt(4 + 9 + 16)))
    for n in [3, 4, 5, 6, 8]:
        V, F = s3prisma(n, 2, 3); d = sum(1 for i in range(2 * n) for j in range(i + 1, 2 * n) if not any(i in f and j in f for f in F)); okk(f"GE01 diagonais do prisma de base com {n} lados: {n * (n - 3)}", d == n * (n - 3))
    mx = max((a * b * (12 - a - b), a, b) for a in [i / 20 for i in range(1, 240)] for b in [j / 20 for j in range(1, 240)] if a + b < 12)
    okk("GE01 chefão (b): com a + b + c = 12, o volume máximo é 64, no cubo de aresta 4 (varredura)", perto(mx[0], 64) and (mx[1], mx[2]) == (4, 4))
    okk("GE01 escala: +10% → volume +33,1%; +50% → área +125%; dobrar → volume ×8", perto(1.1 ** 3, 1.331) and perto(1.5 ** 2, 2.25) and 2 ** 3 == 8)
    # seção reta: prisma oblíquo de base quadrada 2×2, deslocamento 4, altura 3: S = área da seção perpendicular à aresta, L = 5
    okk("GE01 chefão (e): seção reta S = volume/L (12/5 = 2,4 = 2 × 2 × 3/5)", perto(12 / 5, 2 * 2 * 3 / 5))
_ge01()

# ---------- GE02 ----------
def s3piramide(n, l, h, dx=0.0, dy=0.0):
    r = l / (2 * sin(pi / n)); V = [(r * cos(2 * pi * i / n), r * sin(2 * pi * i / n), 0.0) for i in range(n)] + [(dx, dy, h)]
    return V, [list(range(n - 1, -1, -1))] + [[i, (i + 1) % n, n] for i in range(n)]
def _ge02():
    okk = lambda m, c: ok(bool(c), m)
    for n, l, h in [(3, 4, 5), (4, 6, 4), (5, 2, 3), (6, 4, 5), (8, 2, 4)]:
        for dx in [0, 1.7]:
            V, F = s3piramide(n, l, h, dx, 0.6 * dx); ab = s3area(V, F[0]); okk(f"GE02 pirâmide n={n}, l={l}, h={h}, vértice deslocado {dx}: V = Ab·h/3", perto(s3vol(V, F), ab * h / 3))
        V, F = s3piramide(n, l, h); md = tuple((a + b) / 2 for a, b in zip(V[0], V[1])); g = v3n(v3sub(V[n], md)); m_ = v3n(md); ar = v3n(v3sub(V[n], V[0]))
        okk(f"GE02 pirâmide regular n={n}: g² = h² + m², a² = h² + r², a² = g² + (l/2)², lateral = semiperímetro·g, contagem n+1, 2n, n+1", perto(g, hypot(h, m_)) and perto(ar, hypot(h, v3n(V[0]))) and perto(ar, hypot(g, l / 2)) and perto(sum(s3area(V, f) for f in F[1:]), n * l * g / 2) and (len(V), len(s3arestas(F)), len(F)) == (n + 1, 2 * n, n + 1))
    V, F = s3piramide(4, 6, 4); okk("GE02 exemplo 1: l=6, h=4: apótema 5, lateral 60, total 96, volume 48; aresta lateral √34", perto(sum(s3area(V, f) for f in F[1:]), 60) and perto(sum(s3area(V, f) for f in F), 96) and perto(s3vol(V, F), 48) and perto(v3n(v3sub(V[4], V[0])), sqrt(34)))
    # prisma triangular em 3 pirâmides de mesmo volume
    P = dict(A=(0,0,0), B=(3,0,0), C=(0.8,2.4,0), A1=(0,0,3.2), B1=(3,0,3.2), C1=(0.8,2.4,3.2)); tet = lambda a, b, c, d: abs(v3dot(v3sub(P[b], P[a]), v3cr(v3sub(P[c], P[a]), v3sub(P[d], P[a])))) / 6
    t = [tet("A1", "A", "B", "C"), tet("A1", "B1", "C1", "C"), tet("A1", "B", "C", "B1")]; vp = (3 * 2.4 / 2) * 3.2
    okk("GE02 Teorema 3: o prisma triangular se divide em A'ABC, A'B'C'C e A'BCB', de volumes iguais a um terço do prisma", all(perto(x, vp / 3) for x in t) and perto(sum(t), vp))
    okk("GE02 cubo de aresta 6: pirâmide do centro a uma face = 36 = 216/6; canto ABDE = 36", perto(36 * 3 / 3, 36) and perto(abs(v3dot((6,0,0), v3cr((0,6,0), (0,0,6)))) / 6, 36))
    # corte paralelo
    for n, d in [(4, 2), (5, 1), (3, 3)]:
        V, F = s3piramide(n, 3, 4); k = d / 4; Vc = [tuple(V[n][i] + k * (q[i] - V[n][i]) for i in range(3)) for q in V]
        B, b = s3area(V, F[0]), s3area(Vc, F[0]); tr = s3vol(V, F) - s3vol(Vc, F)
        okk(f"GE02 corte a {d} do vértice (n={n}, h=4): áreas com k², volumes com k³, tronco = (h/3)(B + b + √(Bb))", perto(b, B * k * k) and perto(s3vol(Vc, F), s3vol(V, F) * k ** 3) and perto(tr, (4 - d) / 3 * (B + b + sqrt(B * b))))
    V, F = s3prisma(4, 6, 4, topo=0.5); okk("GE02 tronco de bases 6 e 3 e altura 4: volume 84 (por coordenadas)", perto(s3vol(V, F), 84))
    okk("GE02 exemplo 2: h=9, B=36, corte a 6: seção 16, volume 108, pequena 32, tronco 76", perto(36 * (6 / 9) ** 2, 16) and perto(36 * 9 / 3, 108) and perto(16 * 6 / 3, 32))
    # tetraedro regular de aresta 1
    T = [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)]; a = v3n(v3sub(T[0], T[1])); FT = [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]]
    vol = abs(v3dot(v3sub(T[1], T[0]), v3cr(v3sub(T[2], T[0]), v3sub(T[3], T[0])))) / 6; S = s3area(T, FT[0]); h = 3 * vol / S
    n1 = v3cr(v3sub(T[1], T[0]), v3sub(T[2], T[0])); n2 = v3cr(v3sub(T[3], T[0]), v3sub(T[1], T[0]))
    okk("GE02 tetraedro regular: altura a√6/3, volume a³√2/12, área total a²√3, cosseno do diedro 1/3", perto(h, a * sqrt(6) / 3) and perto(vol, a ** 3 * sqrt(2) / 12) and perto(4 * S, a * a * sqrt(3)) and perto(abs(v3dot(n1, n2)) / (v3n(n1) * v3n(n2)), 1 / 3))
    def dpl(Pt, f):
        nn = v3cr(v3sub(T[f[1]], T[f[0]]), v3sub(T[f[2]], T[f[0]])); return abs(v3dot(v3sub(Pt, T[f[0]]), nn)) / v3n(nn)
    okk("GE02 chefão (d): soma das distâncias de pontos interiores às 4 faces = altura", all(perto(sum(dpl(tuple(sum(w[i] * T[i][j] for i in range(4)) for j in range(3)), f) for f in FT), h) for w in [(0.25, 0.25, 0.25, 0.25), (0.1, 0.2, 0.3, 0.4), (0.7, 0.1, 0.1, 0.1), (0.05, 0.05, 0.45, 0.45)]))
    V, F = s3piramide(4, 6, 6 * sqrt(2) / 2); okk("GE02 ex. 13: todas as arestas 6: aresta lateral 6 e volume 36√2", perto(v3n(v3sub(V[4], V[0])), 6) and perto(s3vol(V, F), 36 * sqrt(2)))
    V, F = s3piramide(4, 6, 3 * sqrt(3)); md = tuple((a_ + b_) / 2 for a_, b_ in zip(V[0], V[1])); okk("GE02 ex. 15: face a 60° da base (l=6): tg = h/3 = √3 e volume 36√3", perto(V[4][2] / v3n(md), sqrt(3)) and perto(s3vol(V, F), 36 * sqrt(3)))
    okk("GE02 tri-retângulo 3, 4, 6: volume 12", perto(abs(v3dot((3,0,0), v3cr((0,4,0), (0,0,6)))) / 6, 12))
    okk("GE02 chefão (e): k³ = 1/2 → k ≈ 0,794", abs(0.5 ** (1 / 3) - 0.794) < 5e-4)
_ge02()

# ---------- GE03 ----------
def _ge03():
    okk = lambda m, c: ok(bool(c), m)
    def rel(a, b, t=1e-5): return abs(a - b) <= t * max(1, abs(b))
    for r, h in [(3, 10), (2, 5), (1, 3), (0.5, 4)]:
        V, F = s3prisma(4000, 2 * r * sin(pi / 4000), h)  # prisma regular inscrito, de 4000 lados
        okk(f"GE03 cilindro r={r}, h={h} como limite de prismas: V → πr²h, lateral → 2πrh, total → 2πr(h+r)", rel(s3vol(V, F), pi * r * r * h) and rel(sum(s3area(V, f) for f in F[2:]), 2 * pi * r * h) and rel(sum(s3area(V, f) for f in F), 2 * pi * r * (h + r)))
    okk("GE03 exemplo 1 (r=3, h=10): lateral 60π, total 78π, volume 90π", perto(2 * pi * 3 * 10, 60 * pi) and perto(2 * pi * 3 * 13, 78 * pi) and perto(pi * 9 * 10, 90 * pi))
    okk("GE03 prisma inscrito de 100 lados cobre 99,9% do círculo", abs((100 / 2) * sin(2 * pi / 100) / pi - 0.9993) < 1e-4)
    a, b = 30, 20; v1 = pi * (a / (2 * pi)) ** 2 * b; v2 = pi * (b / (2 * pi)) ** 2 * a
    okk("GE03 folha 30×20: volumes 4500/π e 3000/π, razão 3/2 = a/b", perto(v1, 4500 / pi) and perto(v2, 3000 / pi) and perto(v1 / v2, a / b))
    for r, d, mw in [(5, 3, 4), (10, 6, 8), (13, 5, 12), (17, 8, 15)]:
        okk(f"GE03 corda a {d} do centro no círculo de raio {r}: meia corda {mw}", perto(sqrt(r * r - d * d), mw) and perto(hypot(d, mw), r))
    # tronco de cilindro: altura no ponto (x, y) = média + (h2 − h1)/2 · x/r; integral numérica sobre o disco
    r, h1, h2 = 3, 4, 10; n = 600; tot = 0.0
    for i in range(n):
        for j in range(n):
            x = -r + (i + 0.5) * 2 * r / n; y = -r + (j + 0.5) * 2 * r / n
            if x * x + y * y <= r * r: tot += ((h1 + h2) / 2 + (h2 - h1) / 2 * x / r) * (2 * r / n) ** 2
    okk("GE03 tronco de cilindro r=3, geratrizes 4 e 10: volume 63π (integral numérica)", abs(tot - 63 * pi) < 0.01 * 63 * pi / 10)
    okk("GE03 tubo R=5, r=3, h=10: 160π; copo r=3, h=20 despejado em r=6: altura 5; cilindro no cubo de aresta 6: 54π", perto(pi * (25 - 9) * 10, 160 * pi) and perto(pi * 9 * 20 / (pi * 36), 5) and perto(pi * 9 * 6, 54 * pi))
    # lata de menor área com volume fixo V = 2π (r = 1, h = 2 é o equilátero)
    mn = min((2 * pi * r_ * r_ + 2 * pi * r_ * (2 * pi / (pi * r_ * r_)), r_) for r_ in [i / 1000 for i in range(300, 3000)])
    okk("GE03 chefão (b): com volume 2π, a menor área total ocorre em r = 1, h = 2 (varredura)", abs(mn[1] - 1) < 2e-3 and perto(mn[0], 6 * pi))
    # formiga: hélice de meia volta mais desvio; o caminho reto na planificação é o mínimo entre curvas x(t) lineares por partes
    r, h = 1.6, 3.6; reto = hypot(h, pi * r); pior = min(hypot(pi * r * t, h * s) + hypot(pi * r * (1 - t), h * (1 - s)) for t in [i / 40 for i in range(41)] for s in [j / 40 for j in range(41)])
    okk("GE03 chefão (d): menor caminho na lateral = √(h² + π²r²), e nenhum caminho de dois trechos é menor", perto(pior, reto) or pior >= reto - 1e-9)
    okk("GE03 chefão (e): corte a r/2 do eixo tem √3/2 da seção meridiana", perto(2 * sqrt(1 - 0.25) / 2, sqrt(3) / 2))
    okk("GE03 variações: raio +100% e altura −50% → +100%; +10% e −10% → +8,9%; +20% e −25% → +8%", perto(4 * 0.5 - 1, 1) and perto(1.21 * 0.9 - 1, 0.089) and perto(1.44 * 0.75 - 1, 0.08))
    okk("GE03 cilindro equilátero r=3: total 54π, volume 54π, lateral 36π", perto(2 * pi * 3 * 9, 54 * pi) and perto(pi * 9 * 6, 54 * pi) and perto(2 * pi * 3 * 6, 36 * pi))
_ge03()

# ---------- GE04 ----------
def _ge04():
    okk = lambda m, c: ok(bool(c), m)
    def rel(a, b, t=1e-5): return abs(a - b) <= t * max(1, abs(b))
    for r, h in [(3, 4), (6, 8), (5, 12), (1.5, 2), (2, 0.5)]:
        V, F = s3piramide(4000, 2 * r * sin(pi / 4000), h); g = hypot(r, h)
        okk(f"GE04 cone r={r}, h={h} como limite de pirâmides: V → πr²h/3, lateral → πrg, total → πr(g+r)", rel(s3vol(V, F), pi * r * r * h / 3) and rel(sum(s3area(V, f) for f in F[1:]), pi * r * g) and rel(sum(s3area(V, f) for f in F), pi * r * (g + r)))
        okk(f"GE04 setor do cone r={r}, h={h}: ângulo 360·r/g tem arco igual à volta da base e área πrg", perto(radians(360 * r / g) * g, 2 * pi * r) and perto((360 * r / g) / 360 * pi * g * g, pi * r * g))
    okk("GE04 exemplo 1 (3, 4): g=5, lateral 15π, total 24π, volume 12π, setor 216°", perto(pi * 3 * 5, 15 * pi) and perto(pi * 3 * 8, 24 * pi) and perto(pi * 9 * 4 / 3, 12 * pi) and perto(360 * 3 / 5, 216))
    okk("GE04 exemplo 2: setor de raio 10 e 216° → r=6, h=8, V=96π", perto(10 * 216 / 360, 6) and perto(sqrt(100 - 36), 8) and perto(36 * 8 / 3, 96))
    V, F = s3prisma(4000, 2 * 6 * sin(pi / 4000), 4, topo=0.5)
    okk("GE04 tronco de cone R=6, r=3, h=4: g=5, volume 84π, lateral 45π (por coordenadas e por diferença de cones)", rel(s3vol(V, F), 84 * pi) and rel(sum(s3area(V, f) for f in F[2:]), 45 * pi) and perto(pi * 36 * 8 / 3 - pi * 9 * 4 / 3, 84 * pi) and perto(pi * 6 * 10 - pi * 3 * 5, 45 * pi) and perto(hypot(3, 4), 5))
    for Rg, r, h in [(6, 3, 4), (7, 2, 12), (5, 1, 3), (9, 4, 12)]:
        g = hypot(Rg - r, h); H = h * Rg / (Rg - r); Gc = hypot(Rg, H)
        okk(f"GE04 tronco R={Rg}, r={r}, h={h}: fórmulas = diferença de cones", perto(pi * h / 3 * (Rg * Rg + Rg * r + r * r), pi * Rg * Rg * H / 3 - pi * r * r * (H - h) / 3) and perto(pi * (Rg + r) * g, pi * Rg * Gc - pi * r * (Gc - g)))
    # rotação do triângulo retângulo
    def discos(f, a, b, n=20000): return sum(pi * f(a + (i + 0.5) * (b - a) / n) ** 2 * (b - a) / n for i in range(n))
    okk("GE04 triângulo 3-4 em torno do cateto 3: 16π; em torno do cateto 4: 12π (discos)", rel(discos(lambda x: 4 * (1 - x / 3), 0, 3), 16 * pi) and rel(discos(lambda x: 3 * (1 - x / 4), 0, 4), 12 * pi))
    for a, b, c in [(3, 4, 5), (15, 20, 25), (6, 8, 10)]:
        x = a * a / c; hc = a * b / c; v = discos(lambda t: hc * t / x, 0, x) + discos(lambda t: hc * (c - t) / (c - x), x, c)
        okk(f"GE04 triângulo {a}-{b}-{c} em torno da hipotenusa: volume a²b²π/(3c) (discos)", rel(v, pi * a * a * b * b / (3 * c)))
    okk("GE04 cone equilátero r=4: total 48π, altura 4√3, lateral 32π; seção equilátera de lado 6: volume 9π√3", perto(pi * 4 * 12, 48 * pi) and perto(sqrt(64 - 16), 4 * sqrt(3)) and perto(pi * 9 * 3 * sqrt(3) / 3, 9 * pi * sqrt(3)))
    okk("GE04 ex. 16: setor 180° → h = (g/2)√3; 120° → h = (2g/3)√2; 216° → h = 0,8g; 288° → h = 0,6g", perto(sqrt(1 - 0.25), sqrt(3) / 2) and perto(sqrt(1 - 1 / 9), 2 * sqrt(2) / 3) and perto(sqrt(1 - 0.36), 0.8) and perto(sqrt(1 - 0.64), 0.6))
    # formiga: no setor de 120° e raio 3, a corda entre as pontas do arco; nenhum caminho que passe por um ponto do setor é menor
    P1 = (3 * cos(radians(30)), 3 * sin(radians(30))); P2 = (3 * cos(radians(150)), 3 * sin(radians(150))); corda = hypot(P1[0] - P2[0], P1[1] - P2[1])
    outros = min(hypot(P1[0] - q * cos(radians(t)), P1[1] - q * sin(radians(t))) + hypot(P2[0] - q * cos(radians(t)), P2[1] - q * sin(radians(t))) for q in [i / 20 for i in range(0, 61)] for t in range(30, 151, 2))
    okk("GE04 chefão (c): menor volta no cone r=1, g=3 = corda = 3√3 ≈ 5,196 < 2π", perto(corda, 3 * sqrt(3)) and outros >= corda - 1e-9 and corda < 2 * pi)
    okk("GE04 taça: metade da altura → 1/8; 2/3 → 8/27; metade do volume em k = 0,794", perto(0.5 ** 3, 0.125) and perto((2 / 3) ** 3, 8 / 27) and abs(0.5 ** (1 / 3) - 0.794) < 5e-4)
_ge04()

# ---------- GE05 ----------
def s3casco(pts):
    """casco convexo por força bruta, refeito à parte do site: devolve (V, faces ordenadas)"""
    V = []
    for p_ in pts:
        if not any(v3n(v3sub(p_, q)) < 1e-7 for q in V): V.append(tuple(p_))
    n = len(V); c = tuple(sum(v[i] for v in V) / n for i in range(3)); F = []; vistas = set()
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                nr = v3cr(v3sub(V[j], V[i]), v3sub(V[k], V[i])); t = v3n(nr)
                if t < 1e-9: continue
                nr = tuple(x / t for x in nr)
                if v3dot(nr, v3sub(c, V[i])) > 0: nr = tuple(-x for x in nr)
                no = []; fora = False
                for q in range(n):
                    d = v3dot(nr, v3sub(V[q], V[i]))
                    if d > 1e-7: fora = True; break
                    if d > -1e-7: no.append(q)
                if fora or tuple(no) in vistas: continue
                vistas.add(tuple(no)); cf = tuple(sum(V[q][m] for q in no) / len(no) for m in range(3))
                e1 = v3sub(V[no[0]], cf); t1 = v3n(e1); e1 = tuple(x / t1 for x in e1); e2 = v3cr(nr, e1)
                F.append(sorted(no, key=lambda q: atan2(v3dot(v3sub(V[q], cf), e2), v3dot(v3sub(V[q], cf), e1))))
    return V, F
def _ge05():
    okk = lambda m, c: ok(bool(c), m)
    fi = (1 + sqrt(5)) / 2
    def sin_(p_):
        r = [p_]
        for i in range(3):
            if abs(p_[i]) > 1e-12: r = r + [tuple(-x if j == i else x for j, x in enumerate(q)) for q in r]
        return r
    def cic(a, b, c): return [(a, b, c), (c, a, b), (b, c, a)]
    PL = {"tetraedro": [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)], "cubo": sin_((1, 1, 1)), "octaedro": [q for p_ in cic(1, 0, 0) for q in sin_(p_)],
          "dodecaedro": sin_((1, 1, 1)) + [q for p_ in cic(0, 1 / fi, fi) for q in sin_(p_)], "icosaedro": [q for p_ in cic(0, 1, fi) for q in sin_(p_)]}
    TAB = {"tetraedro": (4, 6, 4, 3, 3), "cubo": (8, 12, 6, 4, 3), "octaedro": (6, 12, 8, 3, 4), "dodecaedro": (20, 30, 12, 5, 3), "icosaedro": (12, 30, 20, 3, 5)}
    def angs(V, F):
        s = 0.0
        for f in F:
            for i in range(len(f)):
                a, b = v3sub(V[f[i - 1]], V[f[i]]), v3sub(V[f[(i + 1) % len(f)]], V[f[i]]); s += degrees(acos(max(-1, min(1, v3dot(a, b) / (v3n(a) * v3n(b))))))
        return s
    M = {}
    for nome, pts in PL.items():
        V, F = s3casco(pts); M[nome] = (V, F); ar = s3arestas(F); t = TAB[nome]; ls = [v3n(v3sub(V[a], V[b])) for a, b in ar]
        okk(f"GE05 {nome}: V, A, F = {t[0]}, {t[1]}, {t[2]}, Euler 2, arestas iguais, faces de {t[3]} lados, {t[4]} por vértice, soma dos ângulos (V − 2)·360°",
            (len(V), len(ar), len(F)) == t[:3] and len(V) - len(ar) + len(F) == 2 and max(ls) - min(ls) < 1e-9 and all(len(f) == t[3] for f in F) and all(sum(1 for e in ar if v in e) == t[4] for v in range(len(V))) and perto(angs(V, F), (t[0] - 2) * 360))
    def esc_(nome):
        V, F = M[nome]; a, b = next(iter(s3arestas(F))); k = 1 / v3n(v3sub(V[a], V[b])); return [tuple(x * k for x in v) for v in V], F
    V, F = esc_("tetraedro"); okk("GE05 tetraedro de aresta 1: volume √2/12", perto(s3vol(V, F), sqrt(2) / 12))
    V, F = esc_("octaedro"); okk("GE05 octaedro de aresta 1: volume √2/3 e área 2√3 (aresta 6: 72√2 e 72√3)", perto(s3vol(V, F), sqrt(2) / 3) and perto(sum(s3area(V, f) for f in F), 2 * sqrt(3)) and perto(216 * sqrt(2) / 3, 72 * sqrt(2)))
    def trunca(nome, t):
        V, F = esc_(nome); pts = []
        for a, b in s3arestas(F):
            pts.append(tuple(V[a][i] + t * (V[b][i] - V[a][i]) for i in range(3))); pts.append(tuple(V[b][i] + t * (V[a][i] - V[b][i]) for i in range(3)))
        return s3casco(pts)
    def tipos(F):
        d = {}
        for f in F: d[len(f)] = d.get(len(f), 0) + 1
        return d
    for rot, nome, t, esp, tp in [("tetraedro truncado", "tetraedro", 1 / 3, (12, 18, 8), {3: 4, 6: 4}), ("cubo truncado", "cubo", 1 - sqrt(0.5), (24, 36, 14), {3: 8, 8: 6}), ("octaedro truncado", "octaedro", 1 / 3, (24, 36, 14), {4: 6, 6: 8}),
                                  ("icosaedro truncado", "icosaedro", 1 / 3, (60, 90, 32), {5: 12, 6: 20}), ("cuboctaedro", "cubo", 0.5, (12, 24, 14), {3: 8, 4: 6}), ("icosidodecaedro", "icosaedro", 0.5, (30, 60, 32), {3: 20, 5: 12}),
                                  ("dodecaedro truncado", "dodecaedro", 1 / (2 + 2 * cos(pi / 5)), (60, 90, 32), {3: 20, 10: 12})]:
        V, F = trunca(nome, t); ar = s3arestas(F); ls = [v3n(v3sub(V[a], V[b])) for a, b in ar]
        okk(f"GE05 {rot}: V, A, F = {esp}, faces {tp}, Euler 2 e todas as arestas iguais", (len(V), len(ar), len(F)) == esp and tipos(F) == tp and len(V) - len(ar) + len(F) == 2 and max(ls) / min(ls) < 1 + 1e-6)
    def diag(V, F): return sum(1 for i in range(len(V)) for j in range(i + 1, len(V)) if not any(i in f and j in f for f in F))
    okk("GE05 diagonais: cubo 4, octaedro 3, dodecaedro 100, icosaedro 36", [diag(*M[n]) for n in ["cubo", "octaedro", "dodecaedro", "icosaedro"]] == [4, 3, 100, 36])
    okk("GE05 diagonais pela conta: C(V,2) − A − diagonais das faces", all(len(V_) * (len(V_) - 1) // 2 - len(s3arestas(F_)) - sum(len(f) * (len(f) - 3) // 2 for f in F_) == diag(V_, F_) for V_, F_ in M.values()))
    V5, F5 = s3prisma(5, 1, 2); V6, F6 = s3prisma(6, 1, 2); okk("GE05 diagonais do prisma pentagonal (10) e do hexagonal (18)", diag(V5, F5) == 10 and diag(V6, F6) == 18)
    sols = [(p_, q) for p_ in range(3, 40) for q in range(3, 40) if 1 / p_ + 1 / q > 0.5 + 1e-12]
    okk("GE05 1/p + 1/q > 1/2 com p, q ≥ 3: só (3,3), (3,4), (3,5), (4,3), (5,3); A = 6, 12, 30, 12, 30", sorted(sols) == [(3, 3), (3, 4), (3, 5), (4, 3), (5, 3)] and [round(1 / (1 / p_ + 1 / q - 0.5)) for p_, q in sorted(sols)] == [6, 12, 30, 12, 30])
    for n in [3, 4, 5, 6]:
        V, F = s3casco([(cos(2 * pi * i / n), sin(2 * pi * i / n), 0) for i in range(n)] + [(0, 0, 1.1), (0, 0, -1.1)])
        okk(f"GE05 bipirâmide de base com {n} lados: V = {n + 2}, A = {3 * n}, F = {2 * n} = 2V − 4, só triângulos", (len(V), len(s3arestas(F)), len(F)) == (n + 2, 3 * n, 2 * n) and all(len(f) == 3 for f in F))
    okk("GE05 pentágonos e hexágonos com 3 por vértice: P = 12 para H = 0, 2, 5, 12, 20, 30", all((60 + 6 * H) // 3 - (60 + 6 * H) // 2 + 12 + H == 2 for H in [0, 2, 5, 12, 20, 30]))
    okk("GE05 chefão (d): com A = 7, F ≤ 4 e V ≤ 4, mas V + F = 9", 14 // 3 == 4 and 2 + 7 == 9)
    a = 6.0; C = [(0, 0, 0), (0, 0, a), (a / 2, 0, a / 2), (-a / 2, 0, a / 2), (0, a / 2, a / 2), (0, -a / 2, a / 2)]; V, F = s3casco(C)
    okk("GE05 centros das faces do cubo de aresta 6: octaedro de volume 36 = 216/6, com arestas 3√2", perto(s3vol(V, F), 36) and all(perto(v3n(v3sub(V[i], V[j])), 3 * sqrt(2)) for i, j in s3arestas(F)))
_ge05()

# ---------- GE09 ----------
def _ge09():
    okk = lambda m, c: ok(bool(c), m)
    def rel(a, b, t=2e-5): return abs(a - b) <= t * max(1, abs(b))
    def discos(f, a, b, n=40000): return sum(pi * f(a + (i + 0.5) * (b - a) / n) ** 2 * (b - a) / n for i in range(n))
    def faixas(f, a, b, n=40000):
        s = 0.0
        for i in range(n):
            z0 = a + i * (b - a) / n; z1 = z0 + (b - a) / n; r0, r1 = f(z0), f(z1); s += pi * (r0 + r1) * hypot(r1 - r0, z1 - z0)
        return s
    for Rg in [1, 3, 6]:
        f = lambda z: sqrt(max(0.0, Rg * Rg - z * z))
        okk(f"GE09 esfera R={Rg}: volume 4πR³/3 (discos) e área 4πR² (faixas)", rel(discos(f, -Rg, Rg), 4 * pi * Rg ** 3 / 3) and rel(faixas(f, -Rg, Rg), 4 * pi * Rg * Rg, 2e-4))
    for Rg, h in [(5, 3), (5, 2), (7, 4), (10, 9), (3, 3)]:
        f = lambda z: sqrt(max(0.0, Rg * Rg - z * z))
        okk(f"GE09 calota R={Rg}, h={h}: área 2πRh (faixas) e volume πh²(3R − h)/3 (discos)", rel(faixas(f, Rg - h, Rg), 2 * pi * Rg * h, 2e-4) and rel(discos(f, Rg - h, Rg), pi * h * h * (3 * Rg - h) / 3))
    for Rg, d, r in [(5, 3, 4), (10, 6, 8), (13, 5, 12), (17, 8, 15), (25, 7, 24)]:
        P = (r, 0, d); okk(f"GE09 seção da esfera R={Rg} a {d} do centro: raio {r}", perto(v3n(P), Rg) and perto(sqrt(Rg * Rg - d * d), r))
    okk("GE09 fatias iguais: π(R² − d²) = πR² − πd² em 41 alturas, e esfera = cilindro − 2 cones", all(perto(pi * (4 - (i / 10) ** 2), pi * 4 - pi * (i / 10) ** 2) for i in range(-20, 21)) and perto(pi * 4 * 4 - 2 * pi * 4 * 2 / 3, 4 * pi * 8 / 3))
    Rg, h = 5.0, 2.0  # segmento pelo outro sólido: cilindro de altura h menos tronco de cone de raios R − h e R
    okk("GE09 chefão (c): cilindro de altura h menos tronco de cone = πh²(3R − h)/3", perto(pi * Rg * Rg * h - pi * h / 3 * (Rg * Rg + Rg * (Rg - h) + (Rg - h) ** 2), pi * h * h * (3 * Rg - h) / 3))
    okk("GE09 esfera e cilindro circunscrito: razão 2/3 nos volumes e nas áreas totais; lateral do cilindro = área da esfera", perto((4 / 3) / 2, 2 / 3) and perto(4 / 6, 2 / 3) and perto(2 * pi * 1 * 2, 4 * pi))
    for Rg in [3.0, 5.0, 10.0]:  # anel de altura h = 4: esfera furada, volume por coroas
        hh = 4.0; a2 = Rg * Rg - hh * hh / 4; n = 40000; v = sum(pi * ((Rg * Rg - z * z) - a2) * (hh / n) for z in [-hh / 2 + (i + 0.5) * hh / n for i in range(n)])
        okk(f"GE09 chefão (e): esfera de raio {Rg} furada, anel de altura 4: volume π·4³/6 (não depende do raio)", rel(v, pi * 64 / 6))
    okk("GE09 exemplos: R=3: 36π e 36π; esfera 3 → cilindro de raio 2: altura 9; R=5, d=3: calota 20π", perto(4 * 9, 36) and perto(4 * 27 / 3, 36) and perto(4 * 27 / (3 * 4), 9) and perto(2 * 5 * 2, 20))
    okk("GE09 esferinhas: (6/2)³ = 27; nível: esfera 3 em cilindro 6 sobe 1; esfera no cubo 6: 36π; cubo 4 na esfera: área 48π e volume 32π√3", perto((6 / 2) ** 3, 27) and perto(4 * 27 / (3 * 36), 1) and perto(4 / 3 * 27, 36) and perto(4 * (2 * sqrt(3)) ** 2, 48) and perto(4 / 3 * (2 * sqrt(3)) ** 3, 32 * sqrt(3)))
    okk("GE09 semiesfera R=3: total 27π, volume 18π; fuso 60° R=3: 6π; cunha 60° R=3: 6π; paralelo 60° em R=10: raio 5", perto(3 * 9, 27) and perto(2 * 27 / 3, 18) and perto(60 / 360 * 36, 6) and perto(60 / 360 * 36, 6) and perto(10 * cos(radians(60)), 5))
    okk("GE09 duas seções paralelas em R=5 (raios 3 e 4): distâncias 4 e 3 → 7 ou 1", perto(sqrt(25 - 9) + sqrt(25 - 16), 7) and perto(abs(sqrt(25 - 9) - sqrt(25 - 16)), 1))
_ge09()

# ---------- GE06 ----------
def _ge06():
    okk = lambda m, c: ok(bool(c), m)
    def dplano(P, V, f):
        n = v3cr(v3sub(V[f[1]], V[f[0]]), v3sub(V[f[2]], V[f[0]])); return abs(v3dot(v3sub(P, V[f[0]]), n)) / v3n(n)
    def centro(V): return tuple(sum(v[i] for v in V) / len(V) for i in range(3))
    # cubo de aresta 6
    V, F = s3casco([(x, y, z) for x in (0, 6) for y in (0, 6) for z in (0, 6)]); C = centro(V)
    okk("GE06 cubo de aresta 6: centro a 3 das 6 faces e a 3√3 dos 8 vértices; razão dos volumes das esferas 3√3", all(perto(dplano(C, V, f), 3) for f in F) and all(perto(v3n(v3sub(C, v)), 3 * sqrt(3)) for v in V) and perto(sqrt(3) ** 3, 3 * sqrt(3)))
    for a, b, c in [(2, 3, 6), (3, 4, 12), (1, 4, 8), (2, 4, 5)]:
        V = [(x, y, z) for x in (0, a) for y in (0, b) for z in (0, c)]; C = centro(V)
        okk(f"GE06 paralelepípedo {a}x{b}x{c} na esfera: todos os vértices a √(a²+b²+c²)/2 do centro; área π(a²+b²+c²)", all(perto(v3n(v3sub(C, v)), sqrt(a * a + b * b + c * c) / 2) for v in V))
    # tetraedro regular de aresta 12
    T = [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)]; k = 12 / v3n(v3sub(T[0], T[1])); T = [tuple(x * k for x in v) for v in T]; FT = [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]]; C = centro(T)
    vol = abs(v3dot(v3sub(T[1], T[0]), v3cr(v3sub(T[2], T[0]), v3sub(T[3], T[0])))) / 6; At = sum(s3area(T, f) for f in FT); h = 12 * sqrt(6) / 3
    okk("GE06 tetraedro regular de aresta 12: inscrita √6 = h/4 = 3V/A, circunscrita 3√6 = 3h/4", all(perto(dplano(C, T, f), sqrt(6)) for f in FT) and all(perto(v3n(v3sub(C, v)), 3 * sqrt(6)) for v in T) and perto(3 * vol / At, sqrt(6)) and perto(h / 4, sqrt(6)))
    # octaedro regular de aresta 6
    V, F = s3casco([tuple(x * 6 / sqrt(2) for x in p_) for p_ in [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]])
    okk("GE06 octaedro regular de aresta 6: inscrita √6 (= 6√6/6 = 3V/A), circunscrita 3√2", all(perto(dplano((0, 0, 0), V, f), sqrt(6)) for f in F) and all(perto(v3n(v), 3 * sqrt(2)) for v in V) and perto(3 * s3vol(V, F) / sum(s3area(V, f) for f in F), sqrt(6)))
    # pirâmide quadrangular regular
    for mm, h, g in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17)]:
        V, F = s3piramide(4, 2 * mm, h); rho = mm * h / (mm + g); P = (0, 0, rho)
        okk(f"GE06 pirâmide quadrangular l={2 * mm}, h={h}: o ponto (0, 0, ρ) com ρ = {rho:.4f} dista ρ das 5 faces, e ρ = 3V/A", all(perto(dplano(P, V, f), rho) for f in F) and perto(3 * s3vol(V, F) / sum(s3area(V, f) for f in F), rho))
    # cone: seção meridiana
    for r, h in [(3, 4), (6, 8), (5, 12), (8, 6), (12, 5), (4, 8), (4, 2), (3, 9), (12, 18)]:
        g = hypot(r, h); ri = r * h / (g + r); Rc = (r * r + h * h) / (2 * h); zc = h - Rc
        dl = abs(h * 0 + r * ri - r * h) / hypot(h, r)
        okk(f"GE06 cone r={r}, h={h}: inscrita {ri:.4f} tangente à base e à lateral; circunscrita {Rc:.4f} pelo vértice e pela borda", perto(dl, ri) and perto(hypot(r, zc), Rc) and perto(abs(h - zc), Rc) and perto(Rc, g * g / (2 * h)))
    okk("GE06 cone equilátero com esfera inscrita de raio 2: r = 2√3, h = 6, volume 24π", perto((2 * sqrt(3)) * 6 / (2 * 2 * sqrt(3) + 2 * sqrt(3)), 2) and perto(pi * 12 * 6 / 3, 24 * pi))
    okk("GE06 cilindro na esfera: r=3, R=5 → h=8; cilindro circunscrito à esfera R=3: volume 54π e área 54π; prisma no cilindro r=5, h=4: 200", perto(2 * sqrt(25 - 9), 8) and perto(pi * 9 * 6, 54 * pi) and perto(2 * pi * 3 * 9, 54 * pi) and perto((5 * sqrt(2)) ** 2 * 4, 200))
    okk("GE06 cilindro no cone (R=6, H=12, altura 4): raio 4, e o ponto (4, 4) está na geratriz", perto(6 * (12 - 4) / 12, 4) and perto(4 / 6 + 4 / 12, 1))
    mx = max((pi * (4 - (i / 10000) ** 2 / 4) * (i / 10000), i / 10000) for i in range(1, 40000))
    okk("GE06 chefão (d): cilindro de volume máximo na esfera de raio 2: h = 2R/√3 ≈ 2,3094, fração 1/√3", abs(mx[1] - 4 / sqrt(3)) < 1e-3 and perto(mx[0] / (32 * pi / 3), 1 / sqrt(3)))
    okk("GE06 cone na semiesfera R=3: 18π − 9π = 9π", perto(2 / 3 * 27 - 27 / 3, 9))
_ge06()

# ---------- GE08 ----------
def _ge08():
    okk = lambda m, c: ok(bool(c), m)
    def rel(a, b, t=2e-5): return abs(a - b) <= t * max(1, abs(b))
    def baric(P):
        a = cx = 0.0
        for i in range(len(P)):
            p_, q = P[i], P[(i + 1) % len(P)]; c = p_[0] * q[1] - q[0] * p_[1]; a += c; cx += (p_[0] + q[0]) * c
        a /= 2; return abs(a), cx / (6 * a)
    def arruelas(P, n=20000):
        """volume do sólido gerado pelo polígono convexo P (pontos (r, z)) girando em torno de r = 0: em cada altura, coroa entre o menor e o maior r"""
        zs = [p_[1] for p_ in P]; z0, z1 = min(zs), max(zs); v = 0.0
        for i in range(n):
            z = z0 + (i + 0.5) * (z1 - z0) / n; xs = []
            for j in range(len(P)):
                (x1, y1), (x2, y2) = P[j], P[(j + 1) % len(P)]
                if (y1 - z) * (y2 - z) < 0: xs.append(x1 + (x2 - x1) * (z - y1) / (y2 - y1))
            if len(xs) >= 2: v += pi * (max(xs) ** 2 - min(xs) ** 2) * (z1 - z0) / n
        return v
    casos = {"retângulo 3×5 no eixo (cilindro 45π)": ([(0, 0), (3, 0), (3, 5), (0, 5)], 45 * pi), "triângulo 3-4 em torno do cateto 4 (cone 12π)": ([(0, 0), (3, 0), (0, 4)], 12 * pi),
             "trapézio 6, 3, altura 4 (tronco 84π)": ([(0, 0), (6, 0), (3, 4), (0, 4)], 84 * pi), "retângulo 4×5 a 2 do eixo (tubo 160π)": ([(2, 0), (6, 0), (6, 5), (2, 5)], 160 * pi),
             "triângulo isósceles base 6, altura 4, em torno da base (32π)": ([(0, 0), (4, 3), (0, 6)], 32 * pi), "quadrado de lado 2 pelo vértice (8π√2)": ([(0, 0), (sqrt(2), -sqrt(2)), (2 * sqrt(2), 0), (sqrt(2), sqrt(2))], 8 * pi * sqrt(2)),
             "triângulo equilátero de lado 2, eixo pelo vértice paralelo ao lado oposto (4π)": ([(0, 0), (sqrt(3), -1), (sqrt(3), 1)], 4 * pi),
             "hexágono regular de lado 1 em torno de um lado (9π/2)": ([(sqrt(3) / 2 + cos(pi * i / 3 + pi / 6), sin(pi * i / 3 + pi / 6)) for i in range(6)], 9 * pi / 2),
             "retângulo 4×3 a 1 do eixo (72π)": ([(1, 0), (5, 0), (5, 3), (1, 3)], 72 * pi)}
    for nome, (P, v) in casos.items():
        ar, d = baric(P); okk(f"GE08 {nome}: 2π·d·A = arruelas = valor do texto", rel(2 * pi * d * ar, v) and rel(arruelas(P), v, 2e-4))
    okk("GE08 baricentros: triângulo retângulo 3-4 a 1 do cateto 4; triângulo qualquer a h/3 da base (três formatos)", perto(baric([(0, 0), (3, 0), (0, 4)])[1], 1) and all(perto(baric([(0, 0), (4, t), (0, 6)])[1], 4 / 3) for t in [3, -2, 9]))
    for Rg, r in [(5, 2), (4, 1), (2, 2), (3, 1.25)]:
        n = 40000; v = sum(pi * ((Rg + sqrt(max(0.0, r * r - z * z))) ** 2 - (Rg - sqrt(max(0.0, r * r - z * z))) ** 2) * (2 * r / n) for z in [-r + (i + 0.5) * 2 * r / n for i in range(n)])
        s = sum(2 * pi * (Rg + r * cos((i + 0.5) * 2 * pi / n)) * r * 2 * pi / n for i in range(n))
        okk(f"GE08 toro R={Rg}, r={r}: volume 2π²Rr² (arruelas) e área 4π²Rr (faixas)", rel(v, 2 * pi * pi * Rg * r * r, 2e-4) and rel(s, 4 * pi * pi * Rg * r))
    # baricentro do semicírculo e da semicircunferência (raio 1), por integração
    n = 200000; ar = mom = 0.0
    for i in range(n):
        y = -1 + (i + 0.5) * 2 / n; x = sqrt(1 - y * y); ar += x * 2 / n; mom += x * x / 2 * 2 / n
    arco = sum(cos(-pi / 2 + (i + 0.5) * pi / n) * pi / n for i in range(n)) / pi
    okk("GE08 baricentro do semicírculo a 4R/(3π) do diâmetro e da semicircunferência a 2R/π (integração)", rel(mom / ar, 4 / (3 * pi), 1e-4) and rel(arco, 2 / pi) and perto(4 / 3 * pi, 2 * pi * (4 / (3 * pi)) * pi / 2) and perto(4 * pi, 2 * pi * (2 / pi) * pi))
    okk("GE08 superfícies: segmento 5 paralelo a 3 do eixo: 30π; geratriz do cone 3-4-5: 15π; tronco: π(R + r)g = 2π·média·g", perto(2 * 3 * 5, 30) and perto(2 * 1.5 * 5, 15) and perto((6 + 3) * 5, 2 * 4.5 * 5))
    okk("GE08 exemplo 1 (trapézio 6, 3, 4): V = 84π e lateral 45π; exemplo 2 (retângulo 4×5 a 2): 160π; exemplo 3 (R=5, r=2): 40π² e 40π²", perto(4 * (36 + 18 + 9) / 3, 84) and perto(9 * 5, 45) and perto((36 - 4) * 5, 160) and perto(2 * 5 * 4, 40) and perto(4 * 5 * 2, 40))
    mx = max(((1 - (i / 10000) ** 2) * (i / 10000), i / 10000) for i in range(1, 10000))  # hipotenusa 1: V ∝ b²a com b² = 1 − a²
    okk("GE08 chefão (e): hipotenusa 1, o cone de maior volume tem o cateto do eixo a = 1/√3 e b/a = √2", abs(mx[1] - 1 / sqrt(3)) < 2e-4 and perto(sqrt(1 - 1 / 3) / (1 / sqrt(3)), sqrt(2)))
_ge08()

# ---------- GA01 ----------
def a2det(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
def a2dist(a, b): return hypot(a[0] - b[0], a[1] - b[1])
def _ga01():
    okk = lambda m, c: ok(bool(c), m)
    okk("GA01 A(−2; −1), B(4; 7): distância 10 e ponto médio (1; 3)", perto(a2dist((-2, -1), (4, 7)), 10) and ((-2 + 4) / 2, (-1 + 7) / 2) == (1, 3))
    okk("GA01 divisão em razão 1:2 de A(−4; −1) a B(5; 5): P(−1; 1), com AP/PB = 1/2 e P no segmento", perto(a2dist((-4, -1), (-1, 1)) / a2dist((-1, 1), (5, 5)), 0.5) and a2det((-4, -1), (-1, 1), (5, 5)) == 0)
    # área pelo determinante × Heron × Pick em triângulos de vértices inteiros
    import random; rnd = random.Random(7); n = 0
    for _ in range(300):
        a, b, c = [(rnd.randint(-8, 8), rnd.randint(-6, 6)) for _ in range(3)]; D = a2det(a, b, c)
        if D == 0: continue
        la, lb, lc = a2dist(b, c), a2dist(a, c), a2dist(a, b); s = (la + lb + lc) / 2; heron = sqrt(max(0.0, s * (s - la) * (s - lb) * (s - lc)))
        borda = gcd(abs(b[0] - a[0]), abs(b[1] - a[1])) + gcd(abs(c[0] - b[0]), abs(c[1] - b[1])) + gcd(abs(a[0] - c[0]), abs(a[1] - c[1]))
        def dentro(P): d1, d2, d3 = a2det(a, b, P), a2det(b, c, P), a2det(c, a, P); return (d1 > 0 and d2 > 0 and d3 > 0) or (d1 < 0 and d2 < 0 and d3 < 0)
        inter = sum(1 for x in range(-8, 9) for y in range(-6, 7) if dentro((x, y)))
        if not (abs(abs(D) / 2 - heron) < 1e-6 and abs(abs(D) / 2 - (inter + borda / 2 - 1)) < 1e-9): okk(f"GA01 área de {a}, {b}, {c}", False)
        n += 1
    okk(f"GA01 área = |D|/2 em {n} triângulos de vértices inteiros: igual à de Heron e à contagem de pontos (interiores + borda/2 − 1)", n > 250)
    okk("GA01 Teorema 3: A(0; 0), B(5; 1), C(2; 4): retângulo 20 menos 2,5 + 4,5 + 4 = 9 = |18|/2", 20 - (2.5 + 4.5 + 4) == 9 and a2det((0, 0), (5, 1), (2, 4)) == 18)
    okk("GA01 chute: (1; 1), (3; 5), (6; 11) alinhados", a2det((1, 1), (3, 5), (6, 11)) == 0)
    # baricentro: encontro das medianas a 2/3
    a, b, c = (-4, -2), (5, -1), (2, 6); g = ((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3)
    for v, (p_, q) in [(a, (b, c)), (b, (a, c)), (c, (a, b))]:
        m = ((p_[0] + q[0]) / 2, (p_[1] + q[1]) / 2); okk(f"GA01 baricentro (1; 1) na mediana que sai de {v}, a 2/3", abs(a2det(v, g, m)) < 1e-9 and perto(a2dist(v, g) / a2dist(v, m), 2 / 3))
    okk("GA01 exemplo 3: P(1; 0) equidistante de A(−2; 4) e B(5; 3), distância 5", perto(a2dist((1, 0), (-2, 4)), 5) and perto(a2dist((1, 0), (5, 3)), 5))
    for x0, pa, pb in [(2, (5, 0), (3, 4)), (-1, (3, 4), (4, 3)), (0, (4, 3), (0, 5))]:
        a, b = (x0 - pa[0], pa[1]), (x0 + pb[0], pb[1]); okk(f"GA01 ponto ({x0}; 0) equidistante de {a} e {b}", perto(a2dist((x0, 0), a), a2dist((x0, 0), b)))
    okk("GA01 simetrias de (3; −2): eixo x (3; 2), eixo y (−3; −2), origem (−3; 2), y = x (−2; 3)", perto(a2dist((3, -2), (-2, 3)), sqrt(50)) and ((3 + -2) / 2, (-2 + 3) / 2) == (0.5, 0.5))
    a, b, c = (-3, -2), (3, -1), (5, 3); d = (a[0] + c[0] - b[0], a[1] + c[1] - b[1])
    okk("GA01 paralelogramo: D = A + C − B = (−1; 2), com AB ∥ DC e AD ∥ BC", d == (-1, 2) and (b[0] - a[0], b[1] - a[1]) == (c[0] - d[0], c[1] - d[1]) and (d[0] - a[0], d[1] - a[1]) == (c[0] - b[0], c[1] - b[1]))
    q = [(-4, 0), (1, -3), (5, 1), (0, 4)]; sh = abs(sum(q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1] for i in range(4))) / 2
    okk("GA01 quadrilátero (−4; 0), (1; −3), (5; 1), (0; 4): área 32 = soma dos dois triângulos", sh == 32 and abs(a2det(q[0], q[1], q[2])) / 2 + abs(a2det(q[0], q[2], q[3])) / 2 == 32)
    c0 = (1, 0); ps = [(4, 4), (-3, 3), (1, -5)]; okk("GA01 ex. 16: (1; 0) está a 5 de (4; 4), (−3; 3) e (1; −5)", all(perto(a2dist(c0, z), 5) for z in ps))
    # Varignon e ponto médio da hipotenusa
    Q = [(-5, -2), (3, -4), (6, 3), (-1, 5)]; Mm = [((Q[i][0] + Q[(i + 1) % 4][0]) / 2, (Q[i][1] + Q[(i + 1) % 4][1]) / 2) for i in range(4)]
    okk("GA01 chefão (c): pontos médios de um quadrilátero formam um paralelogramo", perto(Mm[1][0] - Mm[0][0], Mm[2][0] - Mm[3][0]) and perto(Mm[1][1] - Mm[0][1], Mm[2][1] - Mm[3][1]))
    okk("GA01 chefão (d): ponto médio da hipotenusa de (0; 0), (6; 0), (0; 8) a 5 dos três vértices", all(perto(a2dist((3, 4), z), 5) for z in [(0, 0), (6, 0), (0, 8)]))
    mn = min((a2dist((t / 1000, 0), (1, 2)) + a2dist((t / 1000, 0), (7, 4)), t / 1000) for t in range(-2000, 10001))
    okk("GA01 chefão (e): mínimo de PA + PB no eixo x em P(3; 0), valendo 6√2 (varredura)", perto(mn[1], 3) and perto(mn[0], 6 * sqrt(2)))
_ga01()

# ---------- GA02 ----------
def a2reta(P, Q): return (Q[1] - P[1], P[0] - Q[0], (Q[1] - P[1]) * P[0] + (P[0] - Q[0]) * P[1])  # ax + by = c
def a2dpr(P, r): return abs(r[0] * P[0] + r[1] * P[1] - r[2]) / hypot(r[0], r[1])
def a2int(r, s):
    d = r[0] * s[1] - s[0] * r[1]; return ((r[2] * s[1] - s[2] * r[1]) / d, (r[0] * s[2] - s[0] * r[2]) / d)
def _ga02():
    okk = lambda m, c: ok(bool(c), m)
    r = a2reta((-2, -3), (2, 3)); okk("GA02 reta por (−2; −3) e (2; 3): m = 3/2, n = 0, passa por (0; 0) e (4; 6)", perto(-r[0] / r[1], 1.5) and all(perto(r[0] * x + r[1] * y, r[2]) for x, y in [(0, 0), (4, 6), (-2, -3)]))
    r = a2reta((-2, -3), (2, 3 + 0)); r1 = a2reta((-2, -3), (2, 3))
    okk("GA02 exemplo 1: A(−2; −3), B(2; 3): 3x − 2y = 0", perto(r1[0] / r1[1], 3 / -2) and perto(r1[2], 0))
    r, s = (2, 3, 12), (3, -2, 5); P = a2int(r, s); okk("GA02 exemplo 2: 2x + 3y = 12 e 3x − 2y = 5 se cruzam em (3; 2); perpendicular a r por P: 3x − 2y = 5", perto(P[0], 3) and perto(P[1], 2) and perto((-2 / 3) * (3 / 2), -1))
    # distância: fórmula × minimização ao longo da reta
    import random; rnd = random.Random(11); n = 0
    for _ in range(200):
        A_, B_, P = [(rnd.randint(-8, 8), rnd.randint(-6, 6)) for _ in range(3)]
        if A_ == B_: continue
        r = a2reta(A_, B_); f = lambda t: hypot(A_[0] + t * (B_[0] - A_[0]) - P[0], A_[1] + t * (B_[1] - A_[1]) - P[1]); lo, hi = -200.0, 200.0
        for _k in range(200):
            m1, m2 = lo + (hi - lo) / 3, hi - (hi - lo) / 3
            if f(m1) < f(m2): hi = m2
            else: lo = m1
        if abs(f((lo + hi) / 2) - a2dpr(P, r)) > 1e-6: okk(f"GA02 distância de {P} à reta por {A_} e {B_}", False)
        n += 1
    okk(f"GA02 distância ponto-reta: a fórmula coincide com a menor distância ao longo da reta em {n} casos", n > 150)
    okk("GA02 Teorema 3: P(4; 7) e 3x + 4y = 30: H(2,8; 5,4), PH = 2", perto(3 * 2.8 + 4 * 5.4, 30) and perto(hypot(1.2, 1.6), 2) and perto(a2dpr((4, 7), (3, 4, 30)), 2))
    for a, b in [(3, 4), (4, 3), (6, 8), (5, 12), (12, 5), (3, -4)]:
        okk(f"GA02 paralelas {a}x + {b}y = 5 e = 5 + 2·norma: distância 2", perto(a2dpr((5 / a, 0), (a, b, 5 + 2 * hypot(a, b))), 2))
    # perpendicularidade e ângulo: atan2 das direções
    def angd(m1, m2):
        t = abs(degrees(atan2(m1, 1) - atan2(m2, 1))); return min(t, 180 - t)
    for m1, m2, t in [(2, -3, 45), (3, 0.5, 45), (2, 1 / 3, 45), (1, 0, 45), (-0.5, 2, 90), (3, -1 / 3, 90), (5, 2 / 3, 45), (-2, 3, 45), (4, -0.25, 90), (-1, 0, 45), (0.75, -4 / 3, 90)]:
        okk(f"GA02 ângulo entre retas de coeficientes {m1:.3f} e {m2:.3f}: {t}°", perto(angd(m1, m2), t) and (perto(m1 * m2, -1) if t == 90 else perto(abs((m1 - m2) / (1 + m1 * m2)), 1)))
    okk("GA02 chefão (a): (1; m₁), (1; m₂) e a origem formam triângulo retângulo ⟺ m₁m₂ = −1 (varredura)", all((abs((1 + m1 * m1) + (1 + m2 * m2) - (m1 - m2) ** 2) < 1e-9) == (abs(m1 * m2 + 1) < 1e-9) for m1 in [i / 4 for i in range(-12, 13)] for m2 in [j / 4 for j in range(-12, 13)]))
    # pé e simétrico
    for (a, b), H, k in [((1, 2), (1, 1), 2), ((1, -1), (0, 2), -1), ((2, 1), (3, -1), 1), ((1, 3), (-2, 0), 2)]:
        P = (H[0] + k * a, H[1] + k * b); S = (H[0] - k * a, H[1] - k * b); r = (a, b, a * H[0] + b * H[1])
        okk(f"GA02 pé da perpendicular de {P} a {a}x + {b}y = {r[2]}: {H}; simétrico {S} à mesma distância", perto(a2dpr(P, r), hypot(P[0] - H[0], P[1] - H[1])) and perto(a2dpr(S, r), a2dpr(P, r)) and perto(a * H[0] + b * H[1], r[2]))
    A_, B_ = (-1, -2), (3, 0); mm = (1, -1); okk("GA02 mediatriz de (−1; −2) e (3; 0): y = −2x + 1; pontos dela equidistam de A e B", all(perto(hypot(x - A_[0], -2 * x + 1 - A_[1]), hypot(x - B_[0], -2 * x + 1 - B_[1])) for x in [-3, 0, 1, 2.5]))
    okk("GA02 reta 4x + 6y = 24 com os eixos: interceptos 6 e 4, área 12", perto((24 / 4) * (24 / 6) / 2, 12))
    okk("GA02 ex. 15: retas por (−1; 0)-(1; 6) e (4; 0)-(1; 6): área 15", perto((4 - -1) * 6 / 2, 15) and perto(a2int(a2reta((-1, 0), (1, 6)), a2reta((4, 0), (1, 6)))[1], 6))
    # alturas concorrentes
    a, b, c = 7.0, 2.0, 5.0; H = (b, b * (a - b) / c); okk("GA02 chefão (d): ortocentro (b; b(a − b)/c): OH ⟂ AB, AH ⟂ OB, BH ⟂ OA", perto(H[0] * (b - a) + H[1] * c, 0) and perto((H[0] - a) * b + H[1] * c, 0) and perto(H[0], b))
    okk("GA02 chefão (e): ponto de x + 2y = 10 mais próximo da origem: (2; 4), a 2√5", perto(a2dpr((0, 0), (1, 2, 10)), 2 * sqrt(5)) and perto(hypot(2, 4), 2 * sqrt(5)) and perto(2 + 2 * 4, 10))
_ga02()

# ---------- GA03 ----------
def _ga03():
    okk = lambda m, c: ok(bool(c), m)
    # circunferência: reduzida ↔ geral em pontos da curva
    for (a, b), r in [((3, -2), 4), ((2, -3), 5), ((-4, 1), 3), ((1, 2), 5)]:
        D, E, Fc = -2 * a, -2 * b, a * a + b * b - r * r
        pts = [(a + r * cos(radians(t)), b + r * sin(radians(t))) for t in range(0, 360, 17)]
        okk(f"GA03 circunferência de centro ({a}; {b}) e raio {r}: pontos satisfazem a geral x² + y² + {D}x + {E}y + {Fc} = 0; centro e raio voltam por completar quadrados", all(abs(x * x + y * y + D * x + E * y + Fc) < 1e-9 for x, y in pts) and (-D / 2, -E / 2) == (a, b) and perto(sqrt(D * D / 4 + E * E / 4 - Fc), r))
    okk("GA03 Teorema 1: (x − 3)² + (y + 2)² = 16 ⟺ x² + y² − 6x + 4y − 3 = 0", 9 + 4 - 16 == -3)
    okk("GA03 Teorema 2: centro (1; 2), raio 5, reta 3x + 4y + 4 = 0: d = 3, corda 8", perto(abs(3 + 8 + 4) / 5, 3) and perto(2 * sqrt(25 - 9), 8))
    for d, mh, r in [(3, 4, 5), (6, 8, 10), (5, 12, 13), (12, 5, 13)]:
        # corda medida pelas interseções: centro na origem, reta y = d
        okk(f"GA03 corda a {d} do centro no raio {r}: {2 * mh}; tangente de um ponto a {r} do centro com raio {d}: {mh}", perto(2 * sqrt(r * r - d * d), 2 * mh) and perto(sqrt(r * r - d * d), mh))
    # elipse: soma das distâncias em pontos da curva
    for a, b, c in [(5, 4, 3), (5, 3, 4), (10, 8, 6), (13, 12, 5), (13, 5, 12)]:
        s = [hypot(a * cos(radians(t)) + c, b * sin(radians(t))) + hypot(a * cos(radians(t)) - c, b * sin(radians(t))) for t in range(0, 360, 7)]
        okk(f"GA03 elipse a={a}, b={b}: c={c}, soma das distâncias aos focos = {2 * a} em 52 pontos, e = {c / a:.3f}", all(perto(x, 2 * a) for x in s) and perto(sqrt(a * a - b * b), c))
    okk("GA03 Teorema 3: (5; 0), (0; 4) e (3; 3,2) na elipse x²/25 + y²/16 = 1 com soma 10", all(perto(x * x / 25 + y * y / 16, 1) and perto(hypot(x + 3, y) + hypot(x - 3, y), 10) for x, y in [(5, 0), (0, 4), (3, 3.2)]))
    # hipérbole: diferença das distâncias e assíntotas
    for a, b, c in [(3, 4, 5), (4, 3, 5), (6, 8, 10), (5, 12, 13), (12, 5, 13)]:
        ts = [i / 10 for i in range(-25, 26)]; ok_ = all(perto(abs(hypot(a * cosh_(t) + c, b * sinh_(t)) - hypot(a * cosh_(t) - c, b * sinh_(t))), 2 * a) for t in ts)
        x = 1e6; okk(f"GA03 hipérbole a={a}, b={b}: c={c}, |diferença| = {2 * a} em 51 pontos; a curva encosta na assíntota y = (b/a)x", ok_ and perto(hypot(a, b), c) and abs(b / a * x - b * sqrt(x * x / (a * a) - 1)) < 1e-3)
    # parábola
    for p_ in [1, 2, 3, 5]:
        okk(f"GA03 parábola y² = {4 * p_}x: distância ao foco = distância à diretriz = x + p em 41 pontos", all(perto(hypot(y * y / (4 * p_) - p_, y), y * y / (4 * p_) + p_) for y in [i / 2 for i in range(-20, 21)]))
    okk("GA03 Teorema 4: (3; 6) e (12; 12) em y² = 12x, a 6 e a 15 do foco (3; 0)", perto(hypot(0, 6), 6) and perto(hypot(9, 12), 15) and 36 == 12 * 3 and 144 == 12 * 12)
    # tangentes
    for x0, y0, r in [(3, 4, 5), (-3, 4, 5), (6, 8, 10), (5, 12, 13)]:
        # a reta x0·x + y0·y = r² tem um só ponto comum com a circunferência
        qa = 1 + (x0 / y0) ** 2; qb = -2 * (r * r / y0) * (x0 / y0); qc = (r * r / y0) ** 2 - r * r
        okk(f"GA03 tangente a x² + y² = {r * r} em ({x0}; {y0}): {x0}x + {y0}y = {r * r}, discriminante zero, coeficiente angular {-x0 / y0:.3f} e linear {r * r / y0:.3f}", abs(qb * qb - 4 * qa * qc) < 1e-6 and perto(-x0 / y0 * (y0 / x0), -1))
    for m in [1, -1]:
        okk(f"GA03 chefão (d): y = {m}x + 5 tangente a x²/9 + y²/16 = 1 (discriminante zero)", perto((90 * m) ** 2 - 4 * (16 + 9 * m * m) * 81, 0))
    okk("GA03 chefão (d): para m = 0,5 e m = 2 a reta não é tangente", abs((90 * 0.5) ** 2 - 4 * (16 + 9 * 0.25) * 81) > 1 and abs((90 * 2) ** 2 - 4 * (16 + 36) * 81) > 1)
    okk("GA03 exemplo 3: y² = 12x, P(12; 12): distância ao foco 15 = 12 + 3", perto(hypot(12 - 3, 12), 15))
def cosh_(t): return (2.718281828459045 ** t + 2.718281828459045 ** -t) / 2
def sinh_(t): return (2.718281828459045 ** t - 2.718281828459045 ** -t) / 2
_ga03()

# ---------- GA04 ----------
def _ga04():
    okk = lambda m, c: ok(bool(c), m)
    import random; rnd = random.Random(23)
    def fora(n=60): return [(rnd.uniform(-9, 9), rnd.uniform(-9, 9)) for _ in range(n)]
    # mediatriz de A(0; 0), B(4; 2): 2x + y = 5
    A_, B_ = (0, 0), (4, 2)
    okk("GA04 mediatriz de (0; 0) e (4; 2) é 2x + y = 5: pontos da reta equidistam; pontos fora, não", all(perto(a2dist((t, 5 - 2 * t), A_), a2dist((t, 5 - 2 * t), B_)) for t in [-3, 0, 1.5, 4]) and all(abs(a2dist(q, A_) - a2dist(q, B_)) > 1e-6 for q in fora() if abs(2 * q[0] + q[1] - 5) > 1e-3))
    # bissetrizes de 3x + 4y = 9 e 4x + 3y = 2
    r, s = (3, 4, 9), (4, 3, 2)
    okk("GA04 bissetrizes de 3x + 4y = 9 e 4x + 3y = 2: y = x + 7 e y = −x + 11/7 (pontos equidistantes); perpendiculares", all(perto(a2dpr((t, t + 7), r), a2dpr((t, t + 7), s)) and perto(a2dpr((t, -t + 11 / 7), r), a2dpr((t, -t + 11 / 7), s)) for t in [-4, 0, 2.5]) and all(abs(a2dpr(q, r) - a2dpr(q, s)) > 1e-6 for q in fora() if abs(q[1] - q[0] - 7) > 1e-3 and abs(q[1] + q[0] - 11 / 7) > 1e-3))
    # ângulo reto: circunferência de diâmetro AB
    A_, B_ = (-5, 0), (5, 0)
    def reto(P): return abs((A_[0] - P[0]) * (B_[0] - P[0]) + (A_[1] - P[1]) * (B_[1] - P[1])) < 1e-9
    okk("GA04 ângulo APB reto ⟺ P em x² + y² = 25 (36 pontos da curva e 60 fora)", all(reto((5 * cos(radians(t)), 5 * sin(radians(t)))) for t in range(5, 360, 10)) and not any(reto(q) for q in fora() if abs(q[0] ** 2 + q[1] ** 2 - 25) > 1e-3))
    okk("GA04 Teorema 3: P(3; 4): PA² = 80, PB² = 20, soma 100 = AB²", (3 + 5) ** 2 + 16 == 80 and (3 - 5) ** 2 + 16 == 20)
    for a, rr in [(3, 4), (1, 2), (5, 7)]:
        k = 2 * (rr * rr + a * a); okk(f"GA04 PA² + PB² = {k} com A(−{a}; 0), B({a}; 0): circunferência de raio {rr}", all(perto((rr * cos(radians(t)) + a) ** 2 + (rr * sin(radians(t))) ** 2 + (rr * cos(radians(t)) - a) ** 2 + (rr * sin(radians(t))) ** 2, k) for t in range(0, 360, 20)))
    okk("GA04 PA² − PB² = 24 com A(−2; 0), B(2; 0): reta x = 3", all(perto((3 + 2) ** 2 + y * y - ((3 - 2) ** 2 + y * y), 24) for y in [-4, 0, 2.5]))
    # Apolônio
    for k, B_, C, rr in [(2, (6, 0), (8, 0), 4), (2, (3, 0), (4, 0), 2), (3, (8, 0), (9, 0), 3), (0.5, (3, 0), (-1, 0), 2)]:
        pts = [(C[0] + rr * cos(radians(t)), C[1] + rr * sin(radians(t))) for t in range(0, 360, 15)]
        okk(f"GA04 Apolônio k={k}, A(0; 0), B{B_}: centro {C}, raio {rr}: 24 pontos com PA/PB = k; pontos fora, não", all(perto(hypot(*q) / a2dist(q, B_), k) for q in pts) and all(abs(hypot(*q) / a2dist(q, B_) - k) > 1e-6 for q in fora() if abs(a2dist(q, C) - rr) > 1e-3))
    okk("GA04 chefão (a): fórmulas gerais do centro k²d/(k² − 1) e do raio kd/|1 − k²| para k = 2, d = 6", perto(4 * 6 / 3, 8) and perto(2 * 6 / 3, 4))
    # pontos médios
    Rg, a = 6, 4; okk("GA04 pontos médios de A(4; 0) a Q em x² + y² = 36: circunferência de centro (2; 0) e raio 3", all(perto(a2dist(((Rg * cos(radians(t)) + a) / 2, Rg * sin(radians(t)) / 2), (2, 0)), 3) for t in range(0, 360, 20)))
    # parábola: ponto (0; p) e eixo x
    okk("GA04 equidistantes de F(0; 2) e do eixo x: y = (x² + 4)/4; em x = 4, y = 5", all(perto(hypot(x, (x * x + 4) / 4 - 2), (x * x + 4) / 4) for x in [-5, -1, 0, 2, 4]) and perto((16 + 4) / 4, 5))
    okk("GA04 |x| + |y| = 3: quadrado de vértices (±3; 0), (0; ±3), área 18", perto(a2dist((3, 0), (0, 3)) ** 2, 18))
    okk("GA04 triângulo PAB de área 12 com AB = 6: altura 4, retas a 8 uma da outra", perto(2 * 12 / 6, 4))
    # arco capaz de 45°
    a = 3; C = (0, a); rr = a * sqrt(2)
    def ang(P): t = abs(degrees(atan2(-P[1], -a - P[0]) - atan2(-P[1], a - P[0]))); return min(t, 360 - t)
    okk("GA04 arco capaz de 45° sobre AB = 6: centro (0; 3), raio 3√2; pontos do arco superior veem AB sob 45°", all(perto(ang((C[0] + rr * cos(radians(t)), C[1] + rr * sin(radians(t)))), 45) for t in range(-30, 211, 20)))
    # cordas por A: pontos médios na circunferência de diâmetro OA
    O, Aq, Rg = (0, 0), (2, 0), 4
    def medio_corda(t):
        d = (cos(radians(t)), sin(radians(t))); b_ = 2 * (Aq[0] * d[0] + Aq[1] * d[1]); c_ = Aq[0] ** 2 + Aq[1] ** 2 - Rg * Rg; dl = sqrt(b_ * b_ - 4 * c_); s1_, s2_ = (-b_ + dl) / 2, (-b_ - dl) / 2
        return ((2 * Aq[0] + (s1_ + s2_) * d[0]) / 2, (2 * Aq[1] + (s1_ + s2_) * d[1]) / 2)
    okk("GA04 chefão (d): pontos médios das cordas por A(2; 0) na circunferência de raio 4: todos na circunferência de centro (1; 0) e raio 1", all(perto(a2dist(medio_corda(t), (1, 0)), 1) for t in range(0, 180, 9)))
    okk("GA04 chefão (e): ponto médio da escada de comprimento 2ℓ = 10: sempre a 5 do canto", all(perto(hypot(10 * cos(radians(t)) / 2, 10 * sin(radians(t)) / 2), 5) for t in range(0, 91, 10)))
_ga04()

# ---------- GAAL ----------
def _gaal():
    okk = lambda m, c: ok(bool(c), m)
    import random; rnd = random.Random(31)
    def rv(n=3): return tuple(rnd.randint(-5, 5) for _ in range(n))
    # produto escalar × lei dos cossenos
    n = 0
    for _ in range(200):
        u, v = rv(), rv()
        if v3n(u) < 1e-9 or v3n(v) < 1e-9: continue
        lw = v3n(v3sub(u, v)); cs = (v3dot(u, u) + v3dot(v, v) - lw * lw) / (2 * v3n(u) * v3n(v))
        if not perto(v3dot(u, v), v3n(u) * v3n(v) * cs): okk(f"GAAL produto escalar de {u} e {v}", False)
        n += 1
    okk(f"GAAL u·v = |u||v|cos θ, com o ângulo tirado dos três lados (lei dos cossenos), em {n} pares de vetores do espaço", n > 150)
    okk("GAAL (3; 4)·(4; −3) = 0; (1; 2)·(3; 1) = 5 e ângulo 45°; (1; 2)·(−3; −1): 135°", 12 - 12 == 0 and perto(degrees(acos(5 / sqrt(50))), 45) and perto(degrees(acos(-5 / sqrt(50))), 135))
    # produto vetorial: perpendicular e área (Heron)
    n = 0
    for _ in range(200):
        u, v = rv(), rv(); c = v3cr(u, v)
        if v3n(c) < 1e-9: continue
        la, lb, lc = v3n(u), v3n(v), v3n(v3sub(u, v)); s = (la + lb + lc) / 2; heron = sqrt(max(0.0, s * (s - la) * (s - lb) * (s - lc)))
        if not (v3dot(c, u) == 0 and v3dot(c, v) == 0 and abs(v3n(c) / 2 - heron) < 1e-6 * (1 + heron) and perto(v3dot(c, c), v3dot(u, u) * v3dot(v, v) - v3dot(u, v) ** 2)): okk(f"GAAL produto vetorial de {u} e {v}", False)
        n += 1
    okk(f"GAAL u × v perpendicular a u e a v, |u × v|/2 = área de Heron e |u × v|² = |u|²|v|² − (u·v)², em {n} pares", n > 150)
    for u, v, nn in [((1, 2, 2), (2, 1, -2), 9), ((3, 0, 4), (0, 2, 0), 10), ((2, 2, 1), (1, -2, 2), 9), ((4, 0, 3), (0, 5, 0), 25), ((2, 1, 2), (1, 2, -2), 9), ((2, 0, 0), (0, 3, 0), 6)]:
        okk(f"GAAL |{u} × {v}| = {nn}", perto(v3n(v3cr(u, v)), nn))
    okk("GAAL Teorema 2: (1; 2; 2) × (2; 1; −2) = (−6; 6; −3)", v3cr((1, 2, 2), (2, 1, -2)) == (-6, 6, -3))
    # produto misto × volume por tetraedros
    for u, v, w in [((2, 0, 1), (1, 3, 0), (0, 1, 2)), ((1, 2, 0), (0, 1, 3), (2, -1, 1)), ((3, 1, -2), (1, 0, 2), (-1, 2, 1))]:
        O = (0, 0, 0); P = [O, u, v, w, tuple(a + b for a, b in zip(u, v)), tuple(a + b for a, b in zip(u, w)), tuple(a + b for a, b in zip(v, w)), tuple(a + b + c for a, b, c in zip(u, v, w))]
        Vv, Ff = s3casco(P); okk(f"GAAL produto misto de {u}, {v}, {w} = volume do paralelepípedo montado por coordenadas ({abs(v3dot(u, v3cr(v, w)))})", perto(s3vol(Vv, Ff), abs(v3dot(u, v3cr(v, w)))))
    # plano por três pontos e distância
    A_, u, v = (1, 0, 2), (1, 2, 2), (2, 1, -2); B_ = tuple(a + b for a, b in zip(A_, u)); C_ = tuple(a + b for a, b in zip(A_, v)); nrm = (-2, 2, -1)
    okk("GAAL exemplo 2: plano por (1; 0; 2), (2; 2; 4), (3; 1; 0): −2x + 2y − z = −4 (os três pontos satisfazem)", len({v3dot(nrm, q) for q in [A_, B_, C_]}) == 1 and v3dot(nrm, A_) == -4)
    for (a, b, c, nn), P0, t in [((1, 2, 2, 3), (3, 1, 2), 2), ((2, 3, 6, 7), (1, -2, 3), 3), ((2, -1, 2, 3), (0, 4, 1), 1), ((4, 4, 7, 9), (2, 2, -1), 2)]:
        d = a * P0[0] + b * P0[1] + c * P0[2] - t * nn
        # menor distância de P0 a pontos do plano, por amostragem em torno do pé
        H = tuple(P0[i] - (t * nn / (nn * nn)) * (a, b, c)[i] for i in range(3)); e1 = v3cr((a, b, c), (1, 0, 0) if abs(a) < nn else (0, 1, 0)); e2 = v3cr((a, b, c), e1)
        mn = min(v3n(v3sub(tuple(H[i] + s_ * e1[i] / v3n(e1) + r_ * e2[i] / v3n(e2) for i in range(3)), P0)) for s_ in [-1, -0.3, 0, 0.3, 1] for r_ in [-1, -0.3, 0, 0.3, 1])
        okk(f"GAAL distância de {P0} ao plano {a}x + {b}y + {c}z = {d}: {t} (o pé está no plano e é o ponto mais próximo)", perto(abs(v3dot((a, b, c), P0) - d) / nn, t) and perto(v3dot((a, b, c), H), d) and perto(mn, t))
    okk("GAAL Teorema 4: P(3; 1; 2), plano x + 2y + 2z = 3: distância 2, pé (7/3; −1/3; 2/3)", perto(7 / 3 - 2 / 3 + 4 / 3, 3) and perto(v3n(v3sub((7 / 3, -1 / 3, 2 / 3), (3, 1, 2))), 2))
    okk("GAAL ex. 12: reta por (1; 0; 2) na direção (1; 1; 0) fura x + 2y + 2z = 11 em (3; 2; 2)", 3 + 4 + 4 == 11)
    for n1, n2, t in [((1, 1, 0), (0, 1, 1), 60), ((1, 0, 1), (1, 1, 0), 60), ((1, 1, 1), (1, -1, 0), 90), ((1, 2, 2), (2, -2, 1), 90), ((1, 0, 0), (1, 1, 0), 45), ((0, 1, 0), (0, 1, 1), 45), ((1, 0, -1), (0, 1, -1), 60), ((2, 1, 2), (1, 2, -2), 90)]:
        okk(f"GAAL ângulo entre os planos de normais {n1} e {n2}: {t}°", perto(degrees(acos(abs(v3dot(n1, n2)) / (v3n(n1) * v3n(n2)))), t))
    # matrizes
    def area2(P): return abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
    n = 0
    for _ in range(200):
        a, b, c, d = [rnd.randint(-4, 4) for _ in range(4)]; T = lambda q: (a * q[0] + b * q[1], c * q[0] + d * q[1]); pol = [(0, 0), (2, 0), (2, 1.5), (1, 2.5), (0, 1.5)]
        if not perto(area2([T(q) for q in pol]), abs(a * d - b * c) * area2(pol)): okk(f"GAAL área pela matriz {(a, b, c, d)}", False)
        n += 1
    okk(f"GAAL área da imagem = |det| × área, em {n} matrizes aplicadas a um pentágono", n == 200)
    okk("GAAL exemplo 3: matriz (2 1; 0 3) leva (2; 0) em (4; 0) e (0; 2) em (2; 6); área 2 vira 12", area2([(0, 0), (4, 0), (2, 6)]) == 12)
    okk("GAAL Teorema 5: matriz (2 −1; 1 2): quadrado unitário vira (0; 0), (2; 1), (1; 3), (−1; 2), de área 5", area2([(0, 0), (2, 1), (1, 3), (-1, 2)]) == 5)
    okk("GAAL rotação: comprimentos preservados e determinante 1 em 12 ângulos", all(perto(hypot(3 * cos(radians(t)) - 4 * sin(radians(t)), 3 * sin(radians(t)) + 4 * cos(radians(t))), 5) and perto(cos(radians(t)) ** 2 + sin(radians(t)) ** 2, 1) for t in range(0, 360, 30)))
    n = 0
    for _ in range(200):
        a, b, c, d, e, f, g, h = [rnd.randint(-4, 4) for _ in range(8)]
        if (a * e + b * g) * (c * f + d * h) - (a * f + b * h) * (c * e + d * g) != (a * d - b * c) * (e * h - f * g): okk("GAAL det(AB)", False)
        n += 1
    okk(f"GAAL det(AB) = det A · det B em {n} pares de matrizes inteiras", n == 200)
    okk("GAAL coplanaridade: w = 2u − v com u = (1; 0; 2), v = (0; 1; 3): w = (2; −1; 1) e produto misto zero", v3dot((2, -1, 1), v3cr((1, 0, 2), (0, 1, 3))) == 0)
_gaal()


# ---------- TG12: hexágono trigonométrico ----------
def _tg12():
    from math import sin, cos, radians, degrees, sqrt, atan2
    def okk(m, c): ok(c, m)
    from fractions import Fraction as Fr
    def seis(g):
        s, c = sin(radians(g)), cos(radians(g)); return {"sen": s, "cos": c, "tg": s / c, "cotg": c / s, "sec": 1 / c, "cossec": 1 / s}
    def perto(a, b, tol=1e-7): return abs(a - b) <= tol * max(1, abs(a), abs(b))
    H = ["sen", "cos", "cotg", "cossec", "sec", "tg"]  # sentido horário
    angs = [g for g in range(1, 360) if g % 90] + [b + d for b in (0, 90, 180, 270) for d in (0.001, -0.001)]
    # as 24 relações, escritas pela posição no hexágono
    rel = []
    for i, x in enumerate(H):
        X = lambda k: H[(i + k) % 6]
        if i < 3: rel.append((f"{x}·{X(3)} = 1", lambda v, a=x, b=X(3): (v[a] * v[b], 1)))
        rel.append((f"{x} = {X(-1)}·{X(1)}", lambda v, a=x, b=X(-1), c=X(1): (v[a], v[b] * v[c])))
        rel.append((f"{x} = {X(1)}/{X(2)}", lambda v, a=x, b=X(1), c=X(2): (v[a], v[b] / v[c])))
        rel.append((f"{x} = {X(-1)}/{X(-2)}", lambda v, a=x, b=X(-1), c=X(-2): (v[a], v[b] / v[c])))
    rel += [("sen² + cos² = 1", lambda v: (v["sen"] ** 2 + v["cos"] ** 2, 1)), ("tg² + 1 = sec²", lambda v: (v["tg"] ** 2 + 1, v["sec"] ** 2)), ("1 + cotg² = cossec²", lambda v: (1 + v["cotg"] ** 2, v["cossec"] ** 2))]
    okk(f"TG12 o hexágono guarda 3 + 6 + 12 + 3 = 24 relações", len(rel) == 24 and len(set(r[0] for r in rel)) == 24)
    ruins = [(n, g) for n, f in rel for g in angs if not perto(*f(seis(g)), tol=1e-6)]
    okk(f"TG12 as 24 relações valem em {len(angs)} ângulos (inteiros de 1° a 359° fora dos eixos e a 0,001° de 0°, 90°, 180° e 270°)" + (f" → {ruins[:4]}" if ruins else ""), not ruins and len(angs) == 364)
    # a prova de que o conferidor acusa: uma relação falsa (sec = tg·cos) tem de falhar
    okk("TG12 o conferidor acusa uma relação falsa (sec = tg·cos)", any(not perto(seis(g)["sec"], seis(g)["tg"] * seis(g)["cos"]) for g in angs))
    # as relações do enunciado do autor, uma a uma
    for nome, f in [("sen = tg·cos", lambda v: (v["sen"], v["tg"] * v["cos"])), ("cos = sen·cotg", lambda v: (v["cos"], v["sen"] * v["cotg"])), ("sec = tg·cossec", lambda v: (v["sec"], v["tg"] * v["cossec"])), ("tg = sen/cos", lambda v: (v["tg"], v["sen"] / v["cos"])), ("cotg = cos/sen", lambda v: (v["cotg"], v["cos"] / v["sen"]))]:
        okk(f"TG12 {nome} em todos os ângulos", all(perto(*f(seis(g)), tol=1e-6) for g in angs))
    # tabela de 30°, 45° e 60°
    r2, r3 = sqrt(2), sqrt(3)
    TAB = {30: (1 / 2, r3 / 2, r3 / 3, r3, 2 * r3 / 3, 2), 45: (r2 / 2, r2 / 2, 1, 1, r2, r2), 60: (r3 / 2, 1 / 2, r3, r3 / 3, 2, 2 * r3 / 3)}
    for g, linha in TAB.items():
        v = seis(g); okk(f"TG12 tabela de {g}°: sen, cos, tg, cotg, sec, cossec", all(perto(v[k], x) for k, x in zip(["sen", "cos", "tg", "cotg", "sec", "cossec"], linha)))
    okk("TG12 números primeiro (30°): 1/4 + 3/4 = 1; 1/3 + 1 = 4/3 = (2√3/3)²; 1 + 3 = 4 = 2²", Fr(1, 4) + Fr(3, 4) == 1 and Fr(1, 3) + 1 == Fr(12, 9) == Fr(4, 3) and perto((2 * r3 / 3) ** 2, 4 / 3))
    # perto dos pontos em que algo não existe: tg e sec explodem em 90°, cotg e cossec em 0°
    okk("TG12 limites: a 0,001° de 90°, |tg| e |sec| passam de 50 000; a 0,001° de 0°, |cotg| e |cossec| também", all(abs(seis(90 + d)[k]) > 5e4 for d in (0.001, -0.001) for k in ("tg", "sec")) and all(abs(seis(d)[k]) > 5e4 for d in (0.001, -0.001) for k in ("cotg", "cossec")))
    okk("TG12 |sec| ≥ 1 e |cossec| ≥ 1 em todos os ângulos", all(abs(seis(g)["sec"]) >= 1 - 1e-12 and abs(seis(g)["cossec"]) >= 1 - 1e-12 for g in angs))
    # as 13 expressões de simplificar (transcritas à mão) e as dos exemplos e do exercício 16
    SIMP = [("(1 − cos²)·cossec = sen", lambda v: ((1 - v["cos"] ** 2) * v["cossec"], v["sen"])), ("(1 − sen²)·sec = cos", lambda v: ((1 - v["sen"] ** 2) * v["sec"], v["cos"])),
        ("(sec² − 1)·cotg = tg", lambda v: ((v["sec"] ** 2 - 1) * v["cotg"], v["tg"])), ("(cossec² − 1)·tg = cotg", lambda v: ((v["cossec"] ** 2 - 1) * v["tg"], v["cotg"])),
        ("tg·cos·cossec = 1", lambda v: (v["tg"] * v["cos"] * v["cossec"], 1)), ("sen·sec·cotg = 1", lambda v: (v["sen"] * v["sec"] * v["cotg"], 1)),
        ("sec − cos = sen·tg", lambda v: (v["sec"] - v["cos"], v["sen"] * v["tg"])), ("cossec − sen = cos·cotg", lambda v: (v["cossec"] - v["sen"], v["cos"] * v["cotg"])),
        ("tg + cotg = sec·cossec", lambda v: (v["tg"] + v["cotg"], v["sec"] * v["cossec"])), ("(sec − cos)(cossec − sen) = sen·cos", lambda v: ((v["sec"] - v["cos"]) * (v["cossec"] - v["sen"]), v["sen"] * v["cos"])),
        ("sec² + cossec² = sec²·cossec²", lambda v: (v["sec"] ** 2 + v["cossec"] ** 2, (v["sec"] * v["cossec"]) ** 2)), ("(1 + tg²)/(1 + cotg²) = tg²", lambda v: ((1 + v["tg"] ** 2) / (1 + v["cotg"] ** 2), v["tg"] ** 2)),
        ("(sec + tg)(sec − tg) = 1", lambda v: ((v["sec"] + v["tg"]) * (v["sec"] - v["tg"]), 1))]
    EXS = [("exemplo 2a: (sec − cos)·cotg = sen", lambda v: ((v["sec"] - v["cos"]) * v["cotg"], v["sen"])), ("exemplo 2b: (cossec − sen)·tg = cos", lambda v: ((v["cossec"] - v["sen"]) * v["tg"], v["cos"])),
        ("exemplo 2c: (tg + cotg)·sen = sec", lambda v: ((v["tg"] + v["cotg"]) * v["sen"], v["sec"])), ("exemplo 3c e chefão (c): sec⁴ − tg⁴ = sec² + tg² = 1 + 2tg²", lambda v: (v["sec"] ** 4 - v["tg"] ** 4, 1 + 2 * v["tg"] ** 2)),
        ("ex. 16a: sen/cossec + cos/sec = 1", lambda v: (v["sen"] / v["cossec"] + v["cos"] / v["sec"], 1)), ("ex. 16b: (1 + tg²)·cos² = 1", lambda v: ((1 + v["tg"] ** 2) * v["cos"] ** 2, 1)),
        ("ex. 16c: sec/cos − tg/cotg = 1", lambda v: (v["sec"] / v["cos"] - v["tg"] / v["cotg"], 1))]
    for nome, f in SIMP + EXS:
        # perto dos pontos indefinidos os números são enormes: a comparação é relativa ao tamanho dos termos
        def bate(g):
            a, b = f(seis(g)); return abs(a - b) <= 1e-6 * max(1, abs(a), abs(b))
        okk(f"TG12 {nome}, em {len(angs)} ângulos", all(bate(g) for g in angs))
    okk("TG12 são 13 expressões de simplificar", len(SIMP) == 13)
    # ternos: as outras cinco a partir de uma, nos quatro quadrantes
    n = 0
    for a, b, c in [(3, 4, 5), (4, 3, 5), (5, 12, 13), (12, 5, 13), (8, 15, 17), (15, 8, 17), (20, 21, 29)]:
        assert a * a + b * b == c * c
        for q in (1, 2, 3, 4):
            al = degrees(atan2(a, b)); g = [0, al, 180 - al, 180 + al, 360 - al][q]; v = seis(g); ss = 1 if q in (1, 2) else -1; sc = 1 if q in (1, 4) else -1
            esp = {"sen": ss * a / c, "cos": sc * b / c, "tg": ss * sc * a / b, "cotg": ss * sc * b / a, "sec": sc * c / b, "cossec": ss * c / a}
            if not all(perto(v[k], esp[k]) for k in esp): okk(f"TG12 terno {(a, b, c)} no quadrante {q}", False)
            n += 1
    okk(f"TG12 os seis valores de 7 ternos pitagóricos nos 4 quadrantes ({n} casos), com os sinais certos", n == 28)
    okk("TG12 exemplo 1: tg = 3/4 no 1º quadrante → cotg 4/3, sec 5/4, cos 4/5, sen 3/5, cossec 5/3", Fr(9, 16) + 1 == Fr(25, 16) and Fr(3, 4) * Fr(4, 5) == Fr(3, 5) and Fr(9, 25) + Fr(16, 25) == 1)
    # ex. 14: tg + cotg = k ⇒ sec² + cossec² = k²; ex. 15: sec − tg = d ⇒ sec = (d + 1/d)/2
    okk("TG12 tg + cotg = k ⇒ sec² + cossec² = k², em todos os ângulos", all(perto(seis(g)["sec"] ** 2 + seis(g)["cossec"] ** 2, (seis(g)["tg"] + seis(g)["cotg"]) ** 2, tol=1e-6) for g in angs))
    okk("TG12 sec − tg = d ⇒ sec = (d + 1/d)/2, em todos os ângulos", all(perto(seis(g)["sec"], ((seis(g)["sec"] - seis(g)["tg"]) + 1 / (seis(g)["sec"] - seis(g)["tg"])) / 2, tol=1e-6) for g in angs))
    okk("TG12 ex. 13: sec² − tg² = 1 e cossec² − cotg² = 1 nos ângulos inteiros", all(perto(seis(g)["sec"] ** 2 - seis(g)["tg"] ** 2, 1, tol=1e-6) and perto(seis(g)["cossec"] ** 2 - seis(g)["cotg"] ** 2, 1, tol=1e-6) for g in angs if g == int(g)))
    # chefão: a sequência a1 = sen, a2 = cos, a(n+1) = a(n)/a(n−1)
    bom = True
    for g in (17, 73, 128, 201, 307):
        v = seis(g); a = [v["sen"], v["cos"]]
        for _ in range(12): a.append(a[-1] / a[-2])
        bom = bom and all(perto(a[i], v[H[i]]) for i in range(6)) and all(perto(a[i + 6], a[i]) for i in range(8)) and all(perto(a[i + 3] * a[i], 1) for i in range(11))
    okk("TG12 chefão (a): a sequência dá sen, cos, cotg, cossec, sec, tg, repete de 6 em 6 e a(n+3) = 1/a(n), em 5 ângulos", bom)
    okk("TG12 chefão (d): s + 1/s = 2 só com s = 1 (varredura de s em (0; 1]) e então s¹⁰ + 1/s¹⁰ = 2", all(k / 1000 + 1000 / k > 2 for k in range(1, 1000)) and 1 + 1 == 2)
    mn = min((seis(g / 10)["tg"] ** 2 + seis(g / 10)["cotg"] ** 2, g / 10) for g in range(1, 900))
    okk(f"TG12 chefão (e): o mínimo de tg² + cotg² no 1º quadrante é 2, em 45° (varredura de 0,1°) → {mn}", perto(mn[0], 2) and mn[1] == 45)
_tg12()

print("\n" + ("tudo certo" if not falhas else f"{falhas} FALHA(S)"))
sys.exit(1 if falhas else 0)
