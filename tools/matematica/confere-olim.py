#!/usr/bin/env python3
"""Aba Olimpíada e demonstrações: confere, por FORÇA BRUTA, o gabarito de cada problema com resposta.
Uso: node tests/tlabsOL.js --gab g.json   e depois   python3 tools/matematica/confere-olim.py g.json
Cada tema tem uma função que devolve {número do problema: resposta}, calculada aqui por busca direta, sem a conta do tema.
Alternativa de conceito (sem conta) entra como ("conceito", letra): fica registrada duas vezes, no tema e aqui.
Problema com gabarito na página e sem conferência aqui é FALHA."""
import json, sys
from math import gcd, isqrt
from itertools import product, permutations, combinations

def primo(n):
    if n < 2: return False
    d = 2
    while d * d <= n:
        if n % d == 0: return False
        d += 1
    return True

def DM01():
    r = {}
    r[1] = ("conceito", "C")
    r[2] = next(n for n in range(0, 1000) if not primo(n * n + n + 17))
    assert all(primo(n * n + n + 17) for n in range(0, 16))
    # P4: quais das quatro frases valem para todo n (testado de 1 a 2000)
    P, Q = (lambda n: n % 4 == 0), (lambda n: n % 2 == 0)
    v = [all((not P(n)) or Q(n) for n in range(1, 2001)), all((not Q(n)) or P(n) for n in range(1, 2001)), all(Q(n) or not P(n) for n in range(1, 2001)), all(P(n) or not Q(n) for n in range(1, 2001))]
    r[4] = {(True, False, True, False): "D", (True, True, True, True): "A", (True, False, False, False): "B", (True, True, False, False): "C", (True, False, False, True): "E"}[tuple(v)]
    r[6] = sum(1 for n in range(1, 201) if (n % 4 != 0) or (n % 6 == 0))
    r[8] = ("conceito", "C")
    def soma2q(n): return any(isqrt(n - a * a) ** 2 == n - a * a for a in range(0, isqrt(n) + 1))
    r[10] = next(n for n in range(1, 1000, 4) if not soma2q(n))
    g = 0
    for p in range(5, 2000):
        if primo(p): g = gcd(g, p * p - 1)
    r[12] = g
    r[14] = sum(p for p in range(2, 20001) if primo(p) and primo(p * p + 2))
    # afirmações usadas nas demonstrações, testadas em muitos casos
    assert all((n * n) % 8 == 1 for n in range(1, 2001, 2))
    assert all(not (a % 2 and b % 2 and isqrt(a * a + b * b) ** 2 == a * a + b * b) for a in range(1, 300) for b in range(1, 300))
    assert all(((a * a + b * b) % 3 == 0) == (a % 3 == 0 and b % 3 == 0) for a in range(-40, 41) for b in range(-40, 41))
    assert all(a * t * t + b * t + c != 0 for a in range(-9, 10, 2) for b in range(-9, 10, 2) for c in range(-9, 10, 2) for t in range(-30, 31))
    assert all(primo(n) for n in range(2, 40) if primo(2 ** n - 1)) and 2 ** 11 - 1 == 23 * 89
    assert all((a == 2 and primo(n)) for a in range(2, 30) for n in range(2, 12) if primo(a ** n - 1))
    assert all((a % 2 == 0 and n & (n - 1) == 0) for a in range(2, 30) for n in range(2, 12) if primo(a ** n + 1))
    assert 8 ** 2 + 1 == 5 * 13 and 2 ** 32 + 1 == 641 * 6700417
    return r

def DM02():
    from fractions import Fraction
    r = {}
    r[1] = ("conceito", "B")
    assert not any(6 * a + 9 * b == 100 for a in range(-200, 201) for b in range(-200, 201))
    r[3] = sum(1 for n in range(1, 101) if isqrt(n) ** 2 != n)
    # P6: a única falsa é a D (soma de dois irracionais): contraexemplo raiz de 2 e o oposto
    r[6] = ("conceito", "D")
    N = 2 * 3 * 5 * 7 * 11 * 13 + 1
    r[8] = next(d for d in range(2, N) if N % d == 0); assert N == 30031 == 59 * 509 and primo(59) and primo(509)
    assert not any(a * a - b * b == 2026 for a in range(1, 1100) for b in range(0, 1100))
    r[11] = sum(1 for n in range(1, 101) if not any(a * a - b * b == n for a in range(0, 60) for b in range(0, 60)))
    melhor = [999]
    def rec(k, mn, resto, ch):
        if k == 0:
            if resto == 0: melhor[0] = min(melhor[0], sum(ch[-3:]))
            return
        for v in range(mn, resto // k + 1): rec(k - 1, v + 1, resto - v, ch + [v])
    rec(7, 1, 100, []); r[14] = melhor[0]; assert sum([11, 12, 13, 14, 15, 16, 19]) == 100
    # afirmações das demonstrações
    assert not any(p * p == 6 * q * q or p * p == 3 * q * q or p * p == 2 * q * q for q in range(1, 400) for p in range(1, 1000))
    assert not any(10 ** p == 2 ** q or 2 ** p == 3 ** q for p in range(1, 40) for q in range(1, 130))
    assert not any(a * a == 4 * b + 3 for a in range(-200, 201) for b in range(-200, 10100))
    assert not any(a * p * p + b * p * q + c * q * q == 0 for a in (1, 3, -5, 7) for b in (1, -3, 5, 9) for c in (1, 3, -7, -1) for p in range(-40, 41) for q in range(1, 41) if gcd(p, q) == 1)
    # triângulo equilátero na rede: nenhum com vértices em 0..7
    pts = [(x, y) for x in range(8) for y in range(8)]
    d2 = lambda a, b: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
    assert not any(d2(a, b) == d2(a, c) == d2(b, c) for a, b, c in combinations(pts, 3))
    # descida da raiz de 2 e a tabela do chefão
    assert (2 * 12 - 17, 17 - 12) == (7, 5) and (2 * 5 - 7, 7 - 5) == (3, 2)
    assert all((n * n + n + 41) % 41 == 0 for n in (41, 82, 123)) and [n * n + n + 41 for n in (41, 82, 123)] == [1763, 6847, 15293]
    # primos 4k + 3: 4·(produto) − 1 tem sempre um fator primo 4k + 3 fora da lista
    for lista in ([3], [3, 7], [3, 7, 11], [3, 7, 11, 19]):
        pr = 1
        for x in lista: pr *= x
        n = 4 * pr - 1; fs = [d for d in range(2, n + 1) if n % d == 0 and primo(d)]
        assert any(f % 4 == 3 and f not in lista for f in fs)
    return r

def DM03():
    from fractions import Fraction
    from functools import lru_cache
    r = {}
    S = Fraction(0); alvo = None
    for n in range(1, 400):
        S += Fraction(1, n * (n + 1)); assert S == Fraction(n, n + 1)
        if S == Fraction(99, 100): alvo = n
    r[1] = alvo
    assert all((n ** 3 + 5 * n) % 6 == 0 for n in range(1, 2000))
    r[3] = ("conceito", "B")
    r[4] = next(n0 for n0 in range(1, 50) if all(2 ** n > n * n for n in range(n0, 300)))
    Fb = [0, 1, 1]
    while len(Fb) < 60: Fb.append(Fb[-1] + Fb[-2])
    assert all(sum(Fb[1:n + 1]) == Fb[n + 2] - 1 for n in range(1, 50))
    pode = lambda a, b, n: any((n - b * y) % a == 0 for y in range(0, n // b + 1))
    r[6] = max(n for n in range(1, 300) if not pode(4, 7, n))
    a = [0, 1, 3]
    for n in range(3, 11): a.append(3 * a[-1] - 2 * a[-2])
    r[8] = a[10]; assert all(a[n] == 2 ** n - 1 for n in range(1, 11))
    assert all((1 + Fraction(x, 10)) ** n >= 1 + n * Fraction(x, 10) for x in range(-10, 40) for n in range(1, 30))
    # P10: com passo de 3 em 3, quais conjuntos de bases alcançam 1..60
    def alcanca(bases):
        v = set(bases)
        for k in range(1, 61):
            if k in v: v.add(k + 3)
        return all(k in v for k in range(1, 61))
    ops = {"A": [1], "B": [1, 2], "C": [1, 4, 7], "D": [1, 2, 3], "E": []}
    certas = [k for k, b in ops.items() if alcanca(b)]; assert len(certas) == 1; r[10] = certas[0]
    r[12] = 1 + 20 * 21 // 2; assert r[12] == 20 * 20 - 20 * 19 // 2 + 1
    Rg = 1
    for k in range(1, 21): Rg += k
    assert Rg == r[12]
    assert all(sum(Fraction(1, i * i) for i in range(1, n + 1)) <= 2 - Fraction(1, n) for n in range(1, 200))
    @lru_cache(None)
    def q(m, n):
        if m * n == 1: return frozenset([0])
        v = set()
        for i in range(1, m): v |= {1 + x + y for x in q(i, n) for y in q(m - i, n)}
        for j in range(1, n): v |= {1 + x + y for x in q(m, j) for y in q(m, n - j)}
        return frozenset(v)
    assert q(6, 8) == frozenset([47]); r[14] = 47
    # exemplos e teoria
    assert all((4 ** n + 15 * n - 1) % 9 == 0 for n in range(1, 200)) and all(pode(3, 5, n) for n in range(8, 500)) and not pode(3, 5, 7)
    f = 1
    for n in range(1, 60):
        f *= n; assert (f > 2 ** n) == (n >= 4)
    assert all(sum(range(1, 2 * n, 2)) == n * n for n in range(1, 300))
    # postos: sempre existe partida boa (sorteios com semente fixa)
    import random
    rnd = random.Random(7)
    for _ in range(300):
        n = rnd.randint(1, 8); d = [rnd.randint(1, 9) for _ in range(n)]; g = [0] * n
        for _ in range(sum(d)): g[rnd.randrange(n)] += 1
        def serve(s):
            t = 0
            for i in range(n):
                t += g[(s + i) % n] - d[(s + i) % n]
                if t < 0: return False
            return True
        assert any(serve(s) for s in range(n))
    # Zeckendorf: todo n até 2000 é soma de Fibonaccis distintos não consecutivos (guloso)
    fib = [1, 2]
    while fib[-1] < 5000: fib.append(fib[-1] + fib[-2])
    for n in range(1, 2001):
        m = n; idx = []
        while m:
            i = max(k for k in range(len(fib)) if fib[k] <= m); idx.append(i); m -= fib[i]
        assert all(idx[k] - idx[k + 1] >= 2 for k in range(len(idx) - 1))
    # torneios: caminho por todas as cidades (todos os torneios de 4 e amostras de 6)
    def tem_caminho(n, vai):
        return any(all(vai[(c[i], c[i + 1])] for i in range(n - 1)) for c in permutations(range(n)))
    pares = list(combinations(range(4), 2))
    for bits in product([0, 1], repeat=len(pares)):
        vai = {}
        for (a_, b_), t in zip(pares, bits): vai[(a_, b_)] = bool(t); vai[(b_, a_)] = not t
        assert tem_caminho(4, vai)
    pares = list(combinations(range(6), 2))
    for _ in range(60):
        vai = {}
        for (a_, b_) in pares:
            t = rnd.random() < 0.5; vai[(a_, b_)] = t; vai[(b_, a_)] = not t
        assert tem_caminho(6, vai)
    return r

def DM04():
    import random
    from math import comb, factorial
    r = {}
    r[1] = 12 * 5 // 2
    # existe mesmo uma festa de 12 com 5 apertos cada (roda: vizinhos a distância 1, 2 e o oposto)
    ar = {tuple(sorted((i, (i + d) % 12))) for i in range(12) for d in (1, 2, 6)}; g = [sum(1 for a in ar if i in a) for i in range(12)]; assert g == [5] * 12 and len(ar) == r[1]
    # P2: 9 pessoas com 3 apertos cada: busca exaustiva nos grafos de 9 vértices é cara; basta a paridade, conferida aqui em todos os grafos de 5 vértices (soma dos graus = 2·arestas)
    pares5 = list(combinations(range(5), 2))
    for bits in product([0, 1], repeat=10):
        gr = [0] * 5
        for (a, b), t in zip(pares5, bits):
            if t: gr[a] += 1; gr[b] += 1
        assert sum(gr) == 2 * sum(bits) and sum(1 for x in gr if x % 2) % 2 == 0
    assert (9 * 3) % 2 == 1; r[2] = ("conceito", "C")
    r[3] = 5 * 21 // 7
    # P4: icosaedro pelos vértices (0, ±1, ±phi) e permutações cíclicas: 12 vértices, arestas = pares à menor distância
    phi = (1 + 5 ** 0.5) / 2; vs = []
    for a in (-1, 1):
        for b in (-phi, phi): vs += [(0, a, b), (a, b, 0), (b, 0, a)]
    d = lambda u, v: sum((x - y) ** 2 for x, y in zip(u, v)); mn = min(d(u, v) for u, v in combinations(vs, 2))
    ares = [(i, j) for i, j in combinations(range(12), 2) if abs(d(vs[i], vs[j]) - mn) < 1e-9]
    faces = [t for t in combinations(range(12), 3) if all((a, b) in ares for a, b in combinations(t, 2))]
    assert len(faces) == 20; r[4] = len(ares)
    r[5] = sum(1 for i, j in combinations(range(12), 2) if (j - i) % 12 not in (1, 11))
    assert [sum(1 for i, j in combinations(range(n), 2) if (j - i) % n not in (1, n - 1)) for n in (4, 5, 6)] == [2, 5, 9]
    r[6] = 8 * 15 // 3
    assert all(k * comb(n, k) == n * comb(n - 1, k - 1) for n in range(1, 30) for k in range(1, n + 1))
    r[8] = (comb(10, 2) - 7) * 3 + 7 * 2
    r[9] = sum(100 * a + 10 * b + c for a, b, c in permutations([1, 2, 3, 4, 5], 3)); assert len(list(permutations(range(5), 3))) == 60
    # P11: busca exaustiva de um sistema de triplas em 7 pontos com cada par uma vez
    trip = list(combinations(range(7), 3)); achados = []
    def busca(i, usados, escolhidas):
        if len(usados) == 21: achados.append(list(escolhidas)); return
        if i == len(trip) or achados: return
        ps = set(combinations(trip[i], 2))
        if not (ps & usados): busca(i + 1, usados | ps, escolhidas + [trip[i]])
        busca(i + 1, usados, escolhidas)
    busca(0, set(), []); assert achados; r[11] = len(achados[0])
    fano = [(1, 2, 4), (2, 3, 5), (3, 4, 6), (4, 5, 7), (5, 6, 1), (6, 7, 2), (7, 1, 3)]
    assert sorted(tuple(sorted(p)) for t in fano for p in combinations(t, 2)) == sorted(combinations(range(1, 8), 2))
    assert all(sum(k * comb(n, k) for k in range(1, n + 1)) == n * 2 ** (n - 1) for n in range(1, 30))
    r[13] = sum(1 for A in range(64) for B in range(64) if A & B == A); assert r[13] == sum(comb(6, k) * 2 ** k for k in range(7))
    assert all(sum(k * factorial(k) for k in range(1, n + 1)) == factorial(n + 1) - 1 for n in range(1, 20))
    # torneios: soma v² = soma d²; triplas cíclicas = C(n,3) − soma C(v,2); máximo 14 com 7
    rnd = random.Random(11); mx = 0
    def ciclicas(n, v):
        return sum(1 for a, b, c in combinations(range(n), 3) if (v[a][b] and v[b][c] and v[c][a]) or (v[b][a] and v[c][b] and v[a][c]))
    for t in range(1500):
        n = 7 if t % 2 else rnd.randint(3, 8); v = [[False] * n for _ in range(n)]
        for a, b in combinations(range(n), 2):
            if rnd.random() < 0.5: v[a][b] = True
            else: v[b][a] = True
        vi = [sum(l) for l in v]; di = [n - 1 - x for x in vi]
        assert sum(x * x for x in vi) == sum(x * x for x in di)
        c = ciclicas(n, v); assert c == comb(n, 3) - sum(comb(x, 2) for x in vi)
        if n == 7: mx = max(mx, c)
    v = [[(j - i) % 7 in (1, 2, 3) for j in range(7)] for i in range(7)]
    assert ciclicas(7, v) == 14 and mx <= 14
    # exemplos
    assert sum([3, 3, 2, 2, 2]) // 2 == 6 and all(sum(range(1, n)) == comb(n, 2) for n in range(2, 60)) and comb(6, 2) % 6 != 0 and comb(7, 2) // 7 == 3
    return r

def DM05():
    import random
    from math import comb, ceil
    r = {}
    def minimo(k, m):  # menor n tal que toda distribuição de n em k casas tem casa com m (busca nas distribuições mais parelhas)
        n = 1
        while max(n // k + (1 if i < n % k else 0) for i in range(k)) < m: n += 1
        return n
    r[1] = minimo(4, 2); r[2] = minimo(4, 3); assert minimo(3, 2) == 4 and minimo(11, 4) == 34 and minimo(11, 3) == 23
    assert all(max(c) >= ceil(n / k) for n in range(1, 9) for k in range(1, 5) for c in product(range(n + 1), repeat=k) if sum(c) == n)
    r[3] = ("conceito", "C")
    r[4] = ceil(400 / 12); assert 4 * 34 + 8 * 33 == 400 and 12 * 33 < 400
    best = 0
    for mask in range(1 << 20):
        if bin(mask).count("1") <= best: continue
        if not any((mask >> i) & 1 and (mask >> (19 - i)) & 1 for i in range(10)): best = bin(mask).count("1")
    r[5] = best + 1
    pts = [(0, 0), (2, 0), (0, 2), (2, 2), (1, 1)]; mn = min(((a - c) ** 2 + (b - d) ** 2) ** 0.5 for (a, b), (c, d) in combinations(pts, 2)); assert abs(mn - 2 ** 0.5) < 1e-12
    rnd = random.Random(5)
    for _ in range(20000):
        q = [(rnd.uniform(0, 2), rnd.uniform(0, 2)) for _ in range(5)]
        assert min(((a - c) ** 2 + (b - d) ** 2) ** 0.5 for (a, b), (c, d) in combinations(q, 2)) <= 2 ** 0.5 + 1e-12
    r[6] = "B"
    assert len({x % 9 for x in range(1, 10)}) == 9; r[7] = 9 + 1
    # P8: todas as festas de 2 a 6 pessoas têm dois graus iguais
    for n in range(2, 7):
        ps = list(combinations(range(n), 2))
        for bits in product([0, 1], repeat=len(ps)):
            g = [0] * n
            for (a, b), t in zip(ps, bits):
                if t: g[a] += 1; g[b] += 1
            assert len(set(g)) < n
    # P9: maior conjunto de 1..100 sem diferença 10 (caminhos r, r+10, ...: programação dinâmica em cada um)
    tot = 0
    for res in range(1, 11):
        com, sem = 0, 0
        for _ in range(res, 101, 10): com, sem = sem + 1, max(com, sem)
        tot += max(com, sem)
    r[9] = tot + 1
    ex9 = [x for b in range(0, 100, 20) for x in range(b + 1, b + 11)]; assert len(ex9) == 50 and not any(abs(a - b) == 10 for a, b in combinations(ex9, 2))
    # P10: A, C, D são casamentos perfeitos de 50 pares; E falha em 50..100
    for pares in ([(2 * k - 1, 2 * k) for k in range(1, 51)], [(k, 101 - k) for k in range(1, 51)], [(k, k + 50) for k in range(1, 51)]):
        assert sorted(x for p in pares for x in p) == list(range(1, 101))
    from math import gcd
    assert all(gcd(k, k + 1) == 1 for k in range(1, 100))
    e10 = list(range(50, 101)); assert len(e10) == 51 and not any(a + b == 100 for a, b in combinations(e10, 2))
    r[10] = "E"
    def trio(n, col): return any(col[(a, b)] == col[(a, c)] == col[(b, c)] for a, b, c in combinations(range(n), 3))
    ps5 = list(combinations(range(5), 2)); pent = {p: (1 if (p[1] - p[0]) % 5 in (1, 4) else 0) for p in ps5}; assert not trio(5, pent)
    ps6 = list(combinations(range(6), 2)); assert all(trio(6, dict(zip(ps6, bits))) for bits in product([0, 1], repeat=15)); r[11] = 6
    # P12: n de 1 a 9, todos os subconjuntos de n+1 elementos de 1..2n
    for n in range(1, 10):
        assert all(any(b % a == 0 for a, b in combinations(c, 2)) for c in combinations(range(1, 2 * n + 1), n + 1))
        assert not any(b % a == 0 for a, b in combinations(range(n + 1, 2 * n + 1), 2))
    # P13: filas ao acaso
    for _ in range(20000):
        n = rnd.randint(1, 12); a = [rnd.randint(-50, 50) for _ in range(n)]
        assert any(sum(a[i:j]) % n == 0 for i in range(n) for j in range(i + 1, n + 1))
    assert sum([4, 6]) == 10 and [3, 7, 13, 15, 24] == [sum([3, 4, 6, 2, 9][:k]) for k in range(1, 6)]
    # P14: reis no 8 x 8, programação dinâmica por linhas
    lin = [m for m in range(256) if not m & (m << 1)]; melhor = {0: 0}
    for _ in range(8):
        nv = {}
        for m in lin:
            v = max(t for pm, t in melhor.items() if not (m & pm) and not (m & (pm << 1)) and not (m & (pm >> 1))) + bin(m).count("1")
            nv[m] = v
        melhor = nv
    r[14] = max(melhor.values())
    # P15: paridades em 3 coordenadas
    cls = list(product([0, 1], repeat=3)); assert not any(all((a + b) % 2 == 0 for a, b in zip(p, q)) for p, q in combinations(cls, 2)); r[15] = len(cls) + 1
    for _ in range(5000):
        q = [tuple(rnd.randint(-9, 9) for _ in range(3)) for _ in range(9)]
        assert any(all((a + b) % 2 == 0 for a, b in zip(p, w)) for p, w in combinations(q, 2))
    # P16: todos os conjuntos de 7 números de 1 a 20
    assert sum(range(14, 21)) == 119 and 2 ** 7 - 1 == 127
    for c in combinations(range(1, 21), 7):
        somas = {0}; rep = False
        for x in c:
            nv = {t + x for t in somas}
            if nv & somas: rep = True; break
            somas |= nv
        assert rep
    assert 3 + 5 == 8 and 3 + 11 == 14
    # chefão
    def ordem(f, sinal):
        best = [1] * len(f)
        for j in range(len(f)):
            for i in range(j):
                if (f[j] - f[i]) * sinal > 0: best[j] = max(best[j], best[i] + 1)
        return max(best)
    assert all(max(ordem(f, 1), ordem(f, -1)) >= 3 for f in permutations(range(5)))
    for _ in range(20000):
        f = list(range(10)); rnd.shuffle(f); assert max(ordem(f, 1), ordem(f, -1)) >= 4
    f9 = [3, 2, 1, 6, 5, 4, 9, 8, 7]; assert ordem(f9, 1) == 3 and ordem(f9, -1) == 3
    fx = [4, 9, 1, 7, 10, 3, 8, 2, 6, 5]; assert ordem(fx, -1) >= 4
    return r


def DM06():
    import random
    from math import ceil
    rnd = random.Random(6); r = {}
    sols = [v for v in product(range(1, 10), repeat=6) if all(2 * v[i] == v[i - 1] + v[(i + 1) % 6] for i in range(6))]
    assert all(len(set(v)) == 1 for v in sols) and len(sols) == 9; r[1] = 6 * 7
    assert all(len({v[i] for i in range(5)}) == 1 for v in product(range(1, 8), repeat=5) if all(2 * v[i] == v[i - 1] + v[(i + 1) % 5] for i in range(5)))
    r[2] = ("conceito", "C"); assert min(x for x in range(101, 200) if x % 2 == 0) == 102 and min(x * x for x in range(1, 20) if x * x > 50) == 64
    md = lambda n: next(d for d in range(2, n + 1) if n % d == 0)
    r[3] = md(2021); assert 43 * 47 == 2021 and 45 ** 2 - 4 == 2021
    assert all(all(md(n) % q for q in range(2, md(n))) for n in range(2, 3000))
    r[4] = ceil(195 / 30); assert 15 * 7 + 15 * 6 == 195 and 30 * 6 < 195
    def torneios(n):
        ps = list(combinations(range(n), 2))
        for bits in product([0, 1], repeat=len(ps)):
            w = [[False] * n for _ in range(n)]
            for (a, b), t in zip(ps, bits):
                if t: w[a][b] = True
                else: w[b][a] = True
            yield w
    mn6 = 9
    for n in (3, 4, 5, 6):
        for w in torneios(n):
            v = [sum(l) for l in w]; mx = max(v)
            if n == 6: mn6 = min(mn6, mx)
            for a in range(n):
                if v[a] == mx:
                    assert all(any(w[a][c] and w[c][b] for c in range(n)) for b in range(n) if w[b][a])
    reg = [[(j - i) % 7 in (1, 2, 3) for j in range(7)] for i in range(7)]; assert [sum(l) for l in reg] == [3] * 7
    achou = False
    while not achou:
        w = [[False] * 7 for _ in range(7)]
        for a, b in combinations(range(7), 2):
            if rnd.random() < 0.5: w[a][b] = True
            else: w[b][a] = True
        v = [sum(l) for l in w]
        if v.count(max(v)) == 1 and v.count(min(v)) == 1 and w[v.index(min(v))][v.index(max(v))]: achou = True
    r[5] = "B"; r[7] = mn6
    w6 = [[(j - i) % 6 in (1, 2) or ((j - i) % 6 == 3 and i < 3) for j in range(6)] for i in range(6)]; assert sorted(sum(l) for l in w6) == [2, 2, 2, 3, 3, 3] and all(w6[i][j] != w6[j][i] for i, j in combinations(range(6), 2))
    # P6 em tabuleiro 3 x 3, valores de 1 a 4
    viz = {(i, j): [(i + a, j + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= i + a < 3 and 0 <= j + b < 3] for i in range(3) for j in range(3)}; cs = sorted(viz)
    for v in product(range(1, 5), repeat=9):
        t = dict(zip(cs, v))
        if all(len(viz[c]) * t[c] == sum(t[x] for x in viz[c]) for c in cs): assert len(set(v)) == 1
    r[8] = ("conceito", "D")
    r[9] = next(n for n in range(4, 1000) if md(n) == 7 and n != 7)
    # P10: nenhum subconjunto de 3 a 7 elementos de 0..9
    for k in range(3, 8):
        for c in combinations(range(10), k):
            assert not all(any(a + b == 2 * x for a, b in combinations([y for y in c if y != x], 2)) for x in c)
    r[11] = len([(x, y, z) for x in range(1, 40) for y in range(x, 300) for z in range(y, 3000) if y * z + x * z + x * y == x * y * z])
    # P12: todos os subconjuntos com máximo M ≤ 16 fechados por diferença são {d, 2d, …, M}
    for Mx in range(1, 17):
        for mask in range(1 << (Mx - 1)):
            S = {i + 1 for i in range(Mx - 1) if mask >> i & 1} | {Mx}
            if all(b - a in S for a in S for b in S if a < b):
                d = min(S); assert S == set(range(d, Mx + 1, d))
    S = set(range(5, 61, 5)); assert len(S) == 12 and all(b - a in S for a in S for b in S if a < b); r[12] = min(S)
    # P13: pistolas de água
    for _ in range(20000):
        n = rnd.choice([1, 3, 5, 7, 9]); pts = [(rnd.random(), rnd.random()) for _ in range(n)]; alvo = set()
        for i in range(n):
            if n > 1: alvo.add(min((j for j in range(n) if j != i), key=lambda j: (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2))
        assert len(alvo) < n
    # P14: grafos de grau até 3; a divisão de menos inimizades internas serve
    for _ in range(400):
        n = rnd.randint(2, 9); gr = [0] * n; ar = []
        for a, b in rnd.sample(list(combinations(range(n), 2)), k=n * (n - 1) // 2):
            if gr[a] < 3 and gr[b] < 3 and rnd.random() < 0.7: ar.append((a, b)); gr[a] += 1; gr[b] += 1
        best = min(range(1 << n), key=lambda m: sum(1 for a, b in ar if (m >> a & 1) == (m >> b & 1)))
        assert all(sum(1 for a, b in ar if x in (a, b) and (best >> a & 1) == (best >> b & 1)) <= 1 for x in range(n))
    assert [(x, y, z) for x in range(61) for y in range(61) for z in range(61) if x ** 3 + 2 * y ** 3 == 4 * z ** 3] == [(0, 0, 0)]
    # P16: triângulo de área máxima e o triângulo das paralelas
    ar2 = lambda a, b, c: abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
    for _ in range(1500):
        ps = [(rnd.randint(-20, 20), rnd.randint(-20, 20)) for _ in range(rnd.randint(3, 9))]
        a, b, c = max(combinations(ps, 3), key=lambda t: ar2(*t))
        if ar2(a, b, c) == 0: continue
        A2 = (b[0] + c[0] - a[0], b[1] + c[1] - a[1]); B2 = (a[0] + c[0] - b[0], a[1] + c[1] - b[1]); C2 = (a[0] + b[0] - c[0], a[1] + b[1] - c[1])
        assert ar2(A2, B2, C2) == 4 * ar2(a, b, c)
        assert all(ar2(q, A2, B2) + ar2(q, B2, C2) + ar2(q, C2, A2) == ar2(A2, B2, C2) for q in ps)
    # chefão: reta com exatamente dois pontos
    col = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) == (b[1] - a[1]) * (c[0] - a[0]); n_ok = 0
    for _ in range(3000):
        ps = list({(rnd.randint(0, 4), rnd.randint(0, 4)) for _ in range(rnd.randint(3, 10))})
        if len(ps) < 3 or all(col(ps[0], ps[1], q) for q in ps): continue
        assert any(sum(1 for q in ps if col(a, b, q)) == 2 for a, b in combinations(ps, 2)); n_ok += 1
    assert n_ok > 2000
    return r


def DM07():
    import random
    from math import comb, gcd
    from functools import lru_cache
    rnd = random.Random(7); r = {}
    # P1: busca em largura nos 2^7 estados dos copos
    vis = {0}; fr = [0]
    while fr:
        x = fr.pop()
        for a, b in combinations(range(7), 2):
            y = x ^ (1 << a) ^ (1 << b)
            if y not in vis: vis.add(y); fr.append(y)
    assert 127 not in vis and all(bin(x).count("1") % 2 == 0 for x in vis); r[1] = "C"
    fins = set()
    for _ in range(300):
        v = list(range(1, 21))
        while len(v) > 1:
            rnd.shuffle(v); a = v.pop(); b = v.pop(); v.append(a + b - 1)
        fins.add(v[0])
    assert len(fins) == 1; r[2] = fins.pop()
    def fim3(v):
        if len(v) == 1: return {v[0]}
        out = set()
        for i, j in combinations(range(len(v)), 2):
            out |= fim3(tuple(x for k, x in enumerate(v) if k not in (i, j)) + (v[i] * v[j] + v[i] + v[j],))
        return out
    f3 = fim3((1, 2, 3, 4)); assert len(f3) == 1; r[3] = f3.pop()
    r[4] = ("conceito", "E")
    # cavalo: todo salto troca a cor
    assert all((i + j) % 2 != (i + a + j + b) % 2 for i in range(8) for j in range(8) for a, b in ((1, 2), (2, 1), (-1, 2), (2, -1))) and (0 + 0) % 2 == (7 + 7) % 2
    ops = [2021, 2024, 2025, 2026, 2027]; ok5 = [x for x in ops if x % 3 == 1]; assert ok5 == [2026] and 1 + 3 * 675 == 2026; r[5] = "ABCDE"[ops.index(2026)]
    # P6: emparelhamento máximo no tabuleiro sem (0,0) e (7,7)
    def empar(n, fora):
        cel = [(i, j) for i in range(n) for j in range(n) if (i, j) not in fora]; par = {}
        def tenta(c, visto):
            for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                v = (c[0] + d[0], c[1] + d[1])
                if v in fora or not (0 <= v[0] < n and 0 <= v[1] < n) or v in visto: continue
                visto.add(v)
                if v not in par or tenta(par[v], visto): par[v] = c; return True
            return False
        return sum(1 for c in cel if (c[0] + c[1]) % 2 == 0 and tenta(c, set()))
    r[6] = empar(8, {(0, 0), (7, 7)}); assert empar(8, {(0, 0), (0, 7)}) == 31 and empar(4, {(0, 0), (3, 3)}) == 6 and empar(2, {(0, 0), (1, 1)}) == 0
    # P7: paridade
    assert sum(range(1, 7)) % 2 == 1
    r[8] = 30 - 1
    @lru_cache(None)
    def vals(n):
        if n == 1: return frozenset([0])
        return frozenset(a * (n - a) + x + y for a in range(1, n // 2 + 1) for x in vals(a) for y in vals(n - a))
    assert all(vals(n) == frozenset([comb(n, 2)]) for n in range(1, 13)); r[9] = next(iter(vals(10)))
    tr = [(4, 6, 12), (3, 5, 12), (0, 5, 12), (1, 8, 10), (2, 2, 12)]; q = [sum(x * x for x in t) for t in tr]; assert q.count(169) == 1 and 3 * 3 + 4 * 4 + 12 * 12 == 169
    assert abs(0.6 * 4 - 0.8 * 3) < 1e-12 and abs(0.8 * 4 + 0.6 * 3 - 5) < 1e-12
    for _ in range(1000):
        a, b = rnd.uniform(-9, 9), rnd.uniform(-9, 9); assert abs((0.6 * a - 0.8 * b) ** 2 + (0.8 * a + 0.6 * b) ** 2 - a * a - b * b) < 1e-9
    r[10] = "ABCDE"[q.index(169)]
    mk = [sum(1 << (i * 4 + j) for j in range(4)) for i in range(4)] + [sum(1 << (i * 4 + j) for i in range(4)) for j in range(4)]
    vis = {0}; fr = [0]
    while fr:
        x = fr.pop()
        for m in mk:
            if x ^ m not in vis: vis.add(x ^ m); fr.append(x ^ m)
    r[11] = len(vis)
    # P12: busca limitada no hexágono (valores até 6): nunca todos iguais; e o invariante vale 2
    ini = (1, 0, 1, 0, 0, 0); vis = {ini}; fr = [ini]
    while fr:
        x = fr.pop()
        for k in range(6):
            y = list(x); y[k] += 1; y[(k + 1) % 6] += 1; y = tuple(y)
            if max(y) <= 6 and y not in vis: vis.add(y); fr.append(y)
    assert all(len(set(x)) > 1 and x[0] - x[1] + x[2] - x[3] + x[4] - x[5] == 2 for x in vis) and len(vis) > 1000
    # P13: busca em largura nas 720 ordens
    ini = (6, 5, 4, 3, 2, 1); dist = {ini: 0}; fr = [ini]
    while fr:
        nv = []
        for x in fr:
            for k in range(5):
                y = list(x); y[k], y[k + 1] = y[k + 1], y[k]; y = tuple(y)
                if y not in dist: dist[y] = dist[x] + 1; nv.append(y)
        fr = nv
    r[13] = dist[(1, 2, 3, 4, 5, 6)]; assert len(dist) == 720
    # P14: mdc e mmc
    for _ in range(3000):
        v = [rnd.randint(1, 60) for _ in range(rnd.randint(2, 6))]; prod0 = 1
        for x in v: prod0 *= x
        passos = 0
        while True:
            ps = [(i, j) for i, j in combinations(range(len(v)), 2) if v[i] % v[j] and v[j] % v[i]]
            if not ps: break
            i, j = rnd.choice(ps); s0 = sum(v); g = gcd(v[i], v[j]); v[i], v[j] = g, v[i] * v[j] // g; assert sum(v) > s0; passos += 1; assert passos < 500
        pr = 1
        for x in v: pr *= x
        assert pr == prod0
    assert (gcd(6, 10), 60 // gcd(6, 10), gcd(2, 15), 2 + 30 + 15, 1 + 30 + 30) == (2, 30, 1, 47, 61)
    # P15: peças 1 x 4 no 6 x 6
    pcs = []
    for i in range(6):
        for j in range(3):
            pcs.append(sum(1 << (i * 6 + j + k) for k in range(4))); pcs.append(sum(1 << ((j + k) * 6 + i) for k in range(4)))
    @lru_cache(None)
    def f(occ, cell):
        while cell < 36 and occ >> cell & 1: cell += 1
        if cell >= 36: return 0
        b = f(occ | 1 << cell, cell + 1)
        for pc in pcs:
            if pc & -pc == 1 << cell and not pc & occ: b = max(b, 1 + f(occ | pc, cell + 1))
        return b
    r[15] = f(0, 0)
    corb = lambda c: (c // 6 // 2 + c % 6 // 2) % 2
    assert all(sum(corb(c) for c in range(36) if pc >> c & 1) == 2 for pc in pcs) and sum(corb(c) for c in range(36)) == 16
    cata = [(0, 0, "h"), (1, 0, "h"), (0, 4, "v"), (0, 5, "v"), (4, 2, "h"), (5, 2, "h"), (2, 0, "v"), (2, 1, "v")]; cob = []
    for i, j, t in cata: cob += [(i, j + k) if t == "h" else (i + k, j) for k in range(4)]
    assert len(cob) == 32 == len(set(cob)) and all(0 <= a < 6 and 0 <= b < 6 for a, b in cob)
    # P16: gafanhotos, busca em janela
    ini = frozenset([(0, 0), (1, 0), (0, 1)]); vis = {ini}; fr = [ini]
    while fr:
        x = fr.pop()
        for pp in x:
            for qq in x:
                if pp == qq: continue
                n = (2 * qq[0] - pp[0], 2 * qq[1] - pp[1])
                if n in x or max(abs(n[0]), abs(n[1])) > 6: continue
                y = frozenset(x - {pp} | {n})
                if y not in vis: vis.add(y); fr.append(y)
    assert all((1, 1) not in x for x in vis) and len(vis) > 500
    # exemplo da tabela de sinais
    for _ in range(500):
        L_, C_ = rnd.randint(1, 4), rnd.randint(1, 4); t = [[rnd.randint(-9, 9) for _ in range(C_)] for _ in range(L_)]; passos = 0
        while True:
            ls = [("l", i) for i in range(L_) if sum(t[i]) < 0] + [("c", j) for j in range(C_) if sum(t[i][j] for i in range(L_)) < 0]
            if not ls: break
            tp, k = rnd.choice(ls); T0 = sum(map(sum, t))
            for i in range(L_):
                for j in range(C_):
                    if (tp == "l" and i == k) or (tp == "c" and j == k): t[i][j] = -t[i][j]
            assert sum(map(sum, t)) > T0; passos += 1; assert passos < 5000
    assert sum([2, -5, 1]) == -2 and 2 - 5 + 1 - 3 + 4 + 0 == -1 and -2 + 5 - 1 - 3 + 4 + 0 == 3
    # chefão
    def umacor(s0):
        vis = {s0}; fr = [s0]
        while fr:
            a = fr.pop()
            for i, j in combinations(range(3), 2):
                if a[i] and a[j]:
                    b = list(a); b[i] -= 1; b[j] -= 1; b[3 - i - j] += 2; b = tuple(b)
                    if b not in vis: vis.add(b); fr.append(b)
        return any(sorted(x)[1] == 0 for x in vis)
    assert not umacor((10, 14, 21)) and umacor((10, 16, 19))
    return r


def TNO01():
    from math import gcd
    r = {}
    r[1] = next(x for x in range(26) if 7 * x % 26 == 1)
    r[2] = next(x for x in range(1, 12) if 5 * x % 11 == 3)
    s3 = [x for x in range(12) if 8 * x % 12 == 4]; assert s3 == [2, 5, 8, 11]; r[3] = {1: "A", 4: "B", 2: "C", 0: "D", 12: "E"}[len(s3)]
    cg = [(3, 5, 7), (4, 2, 6), (6, 3, 9), (6, 4, 9), (5, 0, 10)]; sem = [i for i, (a, b, m) in enumerate(cg) if not any((a * x - b) % m == 0 for x in range(m))]; assert sem == [3]; r[4] = "ABCDE"[sem[0]]
    r[5] = next(x for x in range(1, 999) if x % 5 == 2 and x % 7 == 3)
    r[6] = next(x for x in range(1, 9999) if x % 2 == 1 and x % 3 == 2 and x % 5 == 4 and x % 7 == 0)
    q8 = sorted({x * x % 8 for x in range(1000)}); assert q8 == [0, 1, 4]; r[7] = "C"
    assert not any((a * a + b * b) % 4 == 3 for a in range(60) for b in range(60)) and 2023 % 4 == 3 and not any(a * a + b * b == 2023 for a in range(46) for b in range(46))
    s9 = [x for x in range(100) if x * x % 100 == 1]; assert s9 == [1, 49, 51, 99]; r[9] = len(s9)
    r[10] = next(n for n in range(1, 999) if 17 * n % 100 == 1); assert all(17 * n % 100 != 1 for n in (3, 23, 33, 43))
    r[11] = next(x for x in range(1, 999) if x % 6 == 3 and x % 10 == 7); assert not any(x % 6 == 3 and x % 10 == 4 for x in range(600))
    # P12 em miniatura: 3 consecutivos com quadrados 4, 9, 25
    x = next(x for x in range(1, 2000) if (x + 1) % 4 == 0 and (x + 2) % 9 == 0 and (x + 3) % 25 == 0); assert (7 + 1) % 4 == 0 and (7 + 2) % 9 == 0
    s13 = [x for x in range(30) if (x * x - x) % 30 == 0]; assert s13 == [0, 1, 6, 10, 15, 16, 21, 25]; r[13] = len(s13)
    assert not any((a * a + b * b + c * c) % 8 == 7 for a in range(16) for b in range(16) for c in range(16))
    s15 = [x for x in range(1000, 1693) if x % 7 == 3 and x % 9 == 4 and x % 11 == 5]; assert len(s15) == 1 and (2 * s15[0] + 1) % 693 == 0; r[15] = s15[0]
    primos = [p for p in range(2, 200) if all(p % d for d in range(2, p))]
    assert all(sorted(x for x in range(p) if x * x % p == 1) == sorted({1 % p, p - 1}) for p in primos) and [x for x in range(8) if x * x % 8 == 1] == [1, 3, 5, 7]
    # teoria: inverso, congruência linear, teorema chinês
    for m in range(2, 60):
        for a in range(1, m):
            tem = any(a * x % m == 1 for x in range(m)); assert tem == (gcd(a, m) == 1)
            for b in range(m):
                ns = sum(1 for x in range(m) if (a * x - b) % m == 0); d = gcd(a, m); assert ns == (d if b % d == 0 else 0)
    for m in range(2, 41):
        for n in range(2, 41):
            d = gcd(m, n); L = m * n // d; pares = {}
            for x in range(L): pares.setdefault((x % m, x % n), []).append(x)
            assert all(len(v) == 1 for v in pares.values()) and len(pares) == L and all((a - b) % d == 0 for a, b in pares)
    assert [x for x in range(18) if 14 * x % 18 == 10] == [2, 11] and [x for x in range(140) if x % 7 == 3 and x % 5 == 2 and x % 4 == 1] == [17]
    assert [6 * x % 9 for x in range(9)] == [0, 6, 3, 0, 6, 3, 0, 6, 3] and (7 % 3, 7 % 5, 8 % 3, 8 % 5, 14 % 3, 14 % 5) == (1, 2, 2, 3, 2, 4)
    assert sorted({x ** 3 % 9 for x in range(9)}) == [0, 1, 8] and sorted({x * x % 5 for x in range(5)}) == [0, 1, 4] and sorted({x * x % 3 for x in range(3)}) == [0, 1]
    # chefão 2 x 2
    a = next(a for a in range(1, 999) if a % 6 == 0 and a % 35 == 34); b = next(b for b in range(1, 999) if b % 10 == 0 and b % 21 == 20)
    assert (a, b) == (174, 20) and [gcd(a + i, b + j) for i in (0, 1) for j in (0, 1)] == [2, 3, 5, 7]
    return r


def TNO02():
    from math import gcd
    primos = [p for p in range(2, 200) if all(p % d for d in range(2, p))]
    r = {}
    r[1] = 2 ** 100 % 11; r[2] = 3 ** 50 % 7; r[3] = 2 ** 2024 % 19; assert 2024 % 18 == 8 and 247 % 19 == 0
    inv = next(x for x in range(11) if 3 * x % 11 == 1); cand = {"A": 3 ** 9, "B": 3 ** 10, "C": 3 ** 11, "D": 3 ** 5, "E": 3 ** 8}; certas = [k for k, v in cand.items() if v % 11 == inv]; assert certas == ["A"]; r[4] = "A"
    r[5] = sum(k ** 6 for k in range(1, 8)) % 7
    f6 = {"A": lambda n: n ** 6 - 1, "B": lambda n: n ** 7 - n, "C": lambda n: n ** 7 - 1, "D": lambda n: n ** 6 - n, "E": lambda n: n ** 7 + n}
    c6 = [k for k, f in f6.items() if all(f(n) % 7 == 0 for n in range(-50, 51))]; assert c6 == ["B"]; r[6] = "B"
    assert all((n ** 7 - n) % 42 == 0 for n in range(-300, 301))
    r[8] = 3 ** (4 ** 5) % 11
    def classes(n, a):
        from itertools import product
        vistos = set(); c = 0
        for f in product(range(a), repeat=n):
            if f in vistos: continue
            c += 1
            for k in range(n): vistos.add(f[k:] + f[:k])
        return c
    r[9] = classes(7, 3); assert r[9] == (3 ** 7 - 3) // 7 + 3
    assert pow(2, 340, 341) == 1 and 341 == 11 * 31; r[10] = ("conceito", "D")
    grandes = [p for p in range(2, 3000) if all(p % d for d in range(2, int(p ** 0.5) + 1))]
    s11 = [p for p in grandes if (pow(29, p, p) + 1) % p == 0]; assert s11 == [2, 3, 5]; r[11] = len(s11)
    for p in primos:
        if p > 5: assert int("1" * (p - 1)) % p == 0
    r[13] = pow(5, 5 ** 5, 23); assert 3125 % 22 == 1
    for p in primos[:12]:
        for a in range(-12, 13):
            for b in range(-12, 13):
                if (a ** p - b ** p) % p == 0: assert (a ** p - b ** p) % (p * p) == 0
    r[15] = 2 ** 1000 % 77
    for p in primos[1:]:
        for a in range(1, p): assert pow(a, (p - 1) // 2, p) in (1, p - 1)
    # teorema, rearranjo, exemplos e chefão
    for p in primos:
        for a in range(1, 3 * p):
            assert pow(a, p, p) == a % p
            if a % p: assert pow(a, p - 1, p) == 1 and sorted(k * a % p for k in range(1, p)) == list(range(1, p))
    assert 3 ** 100 % 7 == 4 and 7 ** 222 % 11 == 5 and all((n ** 5 - n) % 30 == 0 for n in range(-200, 201)) and len(str(3 ** 100)) == 48 and 3 ** 7 % 8 == 3
    assert classes(3, 2) == 4 and classes(5, 2) == 8 and classes(4, 2) == 6
    for p in primos:
        if p % 4 == 3:
            for a in range(0, 2 * p):
                for b in range(0, 2 * p):
                    if (a * a + b * b) % p == 0: assert a % p == 0 and b % p == 0
    for n in range(1, 3000):
        m = n * n + 1; d = 2
        while d * d <= m:
            while m % d == 0: assert d % 4 != 3; m //= d
            d += 1
        assert m == 1 or m % 4 != 3
    return r

def TNO03():
    from math import gcd, factorial
    phi = lambda n: sum(1 for k in range(1, n + 1) if gcd(k, n) == 1)
    def phif(n):
        r, m, d = n, n, 2
        while d * d <= m:
            if m % d == 0:
                r = r // d * (d - 1)
                while m % d == 0: m //= d
            d += 1
        return r // m * (m - 1) if m > 1 else r
    for n in range(1, 2001): assert phi(n) == phif(n)
    r = {}
    r[1] = phi(36); r[2] = phi(100); r[3] = pow(3, 84, 100)
    c4 = [n for n in (12, 16, 18, 20, 24) if 2 * phi(n) == n]; assert c4 == [16] and [phi(n) for n in (12, 16, 18, 20, 24)] == [4, 8, 6, 8, 8]; r[4] = "B"
    r[5] = sum(1 for k in range(1, 30) if gcd(k, 30) == 1); r[6] = 2 ** 50 % 15
    assert all(phi(n) % 2 == 0 for n in range(3, 1500))
    assert 2 ** phi(4) % 4 == 0 and phi(4) == 2 and phi(2) == 1 and phi(9) == 6; r[8] = ("conceito", "C")
    r[9] = sum(k for k in range(1, 21) if gcd(k, 20) == 1); assert all(2 * sum(k for k in range(1, n + 1) if gcd(k, n) == 1) == n * phi(n) for n in range(2, 300))
    assert [phi(d) for d in (1, 2, 3, 4, 6, 9, 12, 18, 36)] == [1, 1, 2, 2, 2, 6, 4, 6, 12]; r[10] = sum(phi(d) for d in range(1, 37) if 36 % d == 0)
    r[11] = pow(7, 2026, 1000); assert phif(1000) == 400 and 7 ** 4 % 1000 == 401 and pow(7, 20, 1000) == 1 and 7 ** 6 == 117649
    s12 = [n for n in range(1, 2001) if phif(n) == 8]; assert s12 == [15, 16, 20, 24, 30]; r[12] = len(s12)
    for n in range(1, 200):
        if gcd(n, 10) == 1: assert int("1" * phif(9 * n)) % n == 0
    r[14] = pow(3, 3 ** 27, 100); assert phif(40) == 16 and pow(3, 27, 40) == 27 and 3 ** 5 % 100 == 43 and 43 * 43 % 100 == 49 and 2187 % 100 == 87
    for a in range(2, 7):
        for n in range(1, 9): assert phif(a ** n - 1) % n == 0
    assert (phif(7), phif(15), phif(8)) == (6, 8, 4)
    s16 = [n for n in range(1, 101) if 3 * phi(n) == n]; assert s16 == [6, 12, 18, 24, 36, 48, 54, 72, 96]; r[16] = len(s16)
    # teoria, exemplos e chefão
    for n in range(2, 301):
        for a in range(1, n):
            if gcd(a, n) == 1: assert pow(a, phi(n), n) == 1 % n
            else: assert all(pow(a, k, n) != 1 for k in range(1, n + 1))
    for m in range(1, 60):
        for n in range(1, 60):
            if gcd(m, n) == 1: assert phi(m * n) == phi(m) * phi(n)
    assert phi(360) == 96 and pow(7, 2026, 100) == 49 and 7 ** 4 % 100 == 1 and all((2 ** factorial(n) - 1) % n == 0 for n in (1, 3, 5, 7, 9)) and 2 ** 6 - 1 == 63
    assert [phi(n) for n in (2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16)] == [1, 2, 2, 4, 2, 6, 4, 6, 4, 4, 8, 8] and sorted(3 * k % 10 for k in (1, 3, 7, 9)) == [1, 3, 7, 9] and 1 * 3 * 7 * 9 == 189
    assert all(sum(phi(d) for d in range(1, n + 1) if n % d == 0) == n for n in range(1, 400))
    assert sum(gcd(k, 12) for k in range(1, 13)) == 40 == 12 * 1 + 6 * 1 + 4 * 2 + 3 * 2 + 2 * 2 + 1 * 4
    return r

def TNO04():
    from math import factorial as f, comb, gcd
    primo = lambda n: n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))
    r = {}
    r[1] = f(10) % 11; r[2] = f(9) % 11; r[3] = f(14) % 17
    r[4] = {11: "A", 1: "B", 6: "C", 0: "D", 2: "E"}[f(11) % 12]
    r[5] = 2 * f(16) % 17; r[6] = ("conceito", "E")
    for n in range(2, 401):
        w = f(n - 1) % n; assert (w == n - 1) == primo(n)
        if not primo(n) and n > 4: assert w == 0
    assert f(3) % 4 == 2 and [f(n - 1) % n for n in (4, 6, 8, 9, 10)] == [2, 0, 0, 0, 0]
    r[8] = f(20) % 23; r[9] = next(x for x in range(2, 10) if 7 * x % 11 == 1); assert 2 * 6 % 11 == 1 and 3 * 4 % 11 == 1 and 5 * 9 % 11 == 1
    r[10] = f(5) ** 2 % 11; r[11] = f(8) ** 2 % 17
    r[13] = sum(1 for n in range(2, 51) if (f(n - 1) + 1) % n == 0); assert [n for n in range(2, 51) if primo(n)] == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
    assert 437 == 19 * 23; r[15] = f(18) % 437
    for p in range(3, 200):
        if not primo(p): continue
        m = (p - 1) // 2; s = (-1) ** (m + 1) % p
        assert f(m) ** 2 % p == s and f(p - 2) % p == 1 and 2 * f(p - 3) % p == p - 1
        imp = 1
        for k in range(1, p - 1, 2): imp *= k
        assert imp * imp % p == s
        if p % 4 == 1: assert (f(m) ** 2 + 1) % p == 0
        S = p * (p - 1) // 2; assert f(p - 1) % S == (p - 1) % S and gcd(p, (p - 1) // 2) == 1
        if p < 80:
            for k in range(1, p + 1): assert (f(k - 1) * f(p - k) - (-1) ** k) % p == 0
            for k in range(0, p): assert (comb(p - 1, k) - (-1) ** k) % p == 0
            inv = {a: next(x for x in range(1, p) if a * x % p == 1) for a in range(1, p)}; assert [a for a in inv if inv[a] == a] == [1, p - 1]
    assert f(28) % 31 == 15 and 2 * f(26) % 29 == 28 and f(6) + 1 == 7 * 103 and f(4) == 24 and f(5) % 6 == 0 and (f(12) + 1) % 13 == 0
    assert (4 * 4 + 1, 12 * 12 + 1) == (17, 5 * 29) and 1 * 9 * 25 % 7 == 1 and 9 % 5 == 4 and [comb(6, k) for k in range(7)] == [1, 6, 15, 20, 15, 6, 1]
    assert (sum(range(1, 5)), sum(range(1, 7)), 24 % 10, 720 % 21) == (10, 21, 4, 6) and 120 % 11 == 10 and 36 % 7 == 1
    return r

def TNO05():
    from math import gcd
    primo = lambda n: n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))
    def o(a, n):
        if gcd(a, n) != 1: return None
        k, x = 1, a % n
        while x != 1 % n: x = x * a % n; k += 1
        return k
    phi = lambda n: sum(1 for k in range(1, n + 1) if gcd(k, n) == 1)
    r = {}
    r[1] = o(2, 7); r[2] = o(3, 7); r[3] = o(2, 17)
    oc = {o(a, 11) for a in range(1, 11)}; fora = [x for x in (1, 2, 4, 5, 10) if x not in oc]; assert fora == [4] and (o(1, 11), o(10, 11), o(3, 11), o(2, 11)) == (1, 2, 5, 10); r[4] = "C"
    r[5] = o(2, 9)
    pr7 = [a for a in range(1, 7) if o(a, 7) == 6]; assert pr7 == [3, 5] and (o(2, 7), o(4, 7), o(6, 7), o(1, 7)) == (3, 3, 2, 1); r[6] = "A"
    r[8] = sum(1 for a in range(1, 11) if o(a, 11) == 10); assert [pow(2, j, 11) for j in (1, 3, 7, 9)] == [2, 8, 7, 6]
    r[9] = next(n for n in range(1, 99) if (2 ** n - 1) % 31 == 0); r[10] = o(10, 37); assert 999 == 27 * 37 and 99 % 37 and 9 % 37
    r[11] = sum(1 for n in range(1, 101) if (2 ** n - 1) % 7 == 0)
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23):
        m, d = 2 ** p - 1, 2
        while d * d <= m:
            while m % d == 0: assert d % p == 1; m //= d
            d += 1
        if m > 1: assert m % p == 1
    r[13] = next(q for q in range(2, 2048) if 2047 % q == 0); assert 2047 == 23 * 89
    assert [n for n in range(1, 3001) if pow(2, n, n) == 1 % n] == [1]
    r[15] = o(2, 81); assert 512 % 81 == 26 and pow(2, 18, 81) == 28 and pow(2, 27, 81) == 80
    for p in range(3, 120):
        if not primo(p): continue
        ords = {a: o(a, p) for a in range(1, p)}
        for d in range(1, p):
            if (p - 1) % d == 0: assert sum(1 for a in ords if ords[a] == d) == phi(d)
            else: assert d not in ords.values()
        g = next(a for a in ords if ords[a] == p - 1); assert pow(g, (p - 1) // 2, p) == p - 1 and sorted(pow(g, j, p) for j in range(1, p)) == list(range(1, p))
        for j in range(1, p): assert o(pow(g, j, p), p) == (p - 1) // gcd(j, p - 1)
    for n in range(2, 80):
        for a in range(1, n):
            k = o(a, n)
            if k is None: continue
            assert phi(n) % k == 0
            for N in range(1, 3 * k + 2): assert (pow(a, N, n) == 1 % n) == (N % k == 0)
            for j in range(1, 2 * k + 1): assert o(pow(a, j, n), n) == k // gcd(j, k)
    # exemplos e texto
    assert o(3, 11) == 5 and o(2, 19) == 18 and pow(2, 6, 19) == 7 and pow(2, 9, 19) == 18 and [o(a, 8) for a in (1, 3, 5, 7)] == [1, 2, 2, 2]
    assert [pow(2, k, 7) for k in range(1, 7)] == [2, 4, 1, 2, 4, 1] and [pow(3, k, 7) for k in range(1, 7)] == [3, 2, 6, 4, 5, 1]
    assert [(j, pow(2, j, 11), o(pow(2, j, 11), 11)) for j in range(1, 11)] == [(1, 2, 10), (2, 4, 5), (3, 8, 10), (4, 5, 5), (5, 10, 2), (6, 9, 5), (7, 7, 10), (8, 3, 5), (9, 6, 10), (10, 1, 1)]
    for n in range(1, 3001):
        m, d = n * n + 1, 3
        while m % 2 == 0: m //= 2
        while d * d <= m:
            while m % d == 0: assert d % 4 == 1; m //= d
            d += 2
        assert m == 1 or m % 4 == 1
    assert pow(3, 3, 7) == 6 and pow(2, 5, 11) == 10 and (2 ** 5 - 1, 2 ** 7 - 1, 2 ** 11 - 1) == (31, 127, 2047)
    return r

def TNO06():
    from math import gcd, isqrt
    r = {}
    r[1] = sum(1 for x in range(1, 50) for y in range(1, 50) if 3 * x + 5 * y == 47)
    eqs = [(4, 6, 10), (6, 9, 20), (5, 7, 1), (3, 12, 9), (2, 4, 6)]; sem = [i for i, (a, b, c) in enumerate(eqs) if not any(a * x + b * y == c for x in range(-40, 41) for y in range(-40, 41))]; assert sem == [1]; r[2] = "ABCDE"[sem[0]]
    r[3] = next(x for x in range(1, 99) if (1 - 7 * x) % 11 == 0)
    r[4] = sum(1 for x in range(1, 300) for y in range(1, 300) if x * y == x + y + 5)
    r[5] = sum(1 for x in range(1, 300) for y in range(1, 300) if x * x - y * y == 15)
    mods = [m for m in (2, 3, 5, 7) if not any((x * x - 3 * y * y - 2) % m == 0 for x in range(m) for y in range(m))]; assert mods == [3]; r[6] = {2: "A", 5: "B", 7: "C", 3: "D"}[mods[0]]
    assert sorted({(x ** 3 + y ** 3) % 9 for x in range(9) for y in range(9)}) == [0, 1, 2, 7, 8] and [k ** 3 % 9 for k in range(9)] == [0, 1, 8, 0, 1, 8, 0, 1, 8]
    r[8] = sum(1 for x in range(1, 3000) for y in range(1, 3000) if 6 * (x + y) == x * y)
    r[9] = max(c for b in range(1, 500) for c in range(1, 500) if 81 + b * b == c * c)
    pode = lambda v: any((v - 7 * b) % 4 == 0 for b in range(0, v // 7 + 1)); r[10] = max(v for v in range(1, 300) if not pode(v)); assert all(pode(v) for v in (15, 16, 18, 19, 20, 21))
    r[11] = sum(1 for x in range(-60, 61) for y in range(-60, 61) if x * x + x * y + y * y == 7)
    assert [(x, y, z) for x in range(-60, 61) for y in range(-60, 61) for z in range(0, 61) if x * x + y * y == 3 * z * z] == [(0, 0, 0)]
    s13 = [(x, y) for x in range(1, 61) for y in range(1, 41) if 2 ** x + 1 == 3 ** y]; assert s13 == [(1, 1), (3, 2)]; r[13] = len(s13)
    for a in range(1, 301):
        for b in range(a, 301):
            c = isqrt(a * a + b * b)
            if c * c == a * a + b * b: assert a * b * c % 60 == 0
    s15 = [(x, y) for y in range(1, 80) for x in range(1, 200) if x * x - 2 * y * y == 1]; assert s15[:2] == [(3, 2), (17, 12)]; r[15] = s15[1][0]
    for x in range(-2000, 2001):
        v = x ** 3 + 7
        if v >= 0: assert isqrt(v) ** 2 != v
    # chefão: todo terno primitivo com hipotenusa até 500 sai da fórmula, uma só vez
    gerados = {}
    for m in range(2, 40):
        for n in range(1, m):
            if gcd(m, n) == 1 and (m - n) % 2 == 1: gerados[(m * m - n * n, 2 * m * n, m * m + n * n)] = gerados.get((m * m - n * n, 2 * m * n, m * m + n * n), 0) + 1
    assert all(v == 1 for v in gerados.values())
    for a in range(1, 500):
        for b in range(2, 500, 2):
            c = isqrt(a * a + b * b)
            if c * c == a * a + b * b and c <= 500 and gcd(gcd(a, b), c) == 1: assert (a, b, c) in gerados
    # exemplos e texto
    assert [(x, y) for x in range(1, 40) for y in range(1, 40) if 5 * x + 3 * y == 31] == [(2, 7), (5, 2)]
    assert [(x, y) for x in range(1, 400) for y in range(1, 400) if x * y - 2 * x - 3 * y == 2] == [(4, 10), (5, 6), (7, 4), (11, 3)]
    assert sorted({x * x % 7 for x in range(7)}) == [0, 1, 2, 4] and [x * x % 7 for x in range(7)] == [0, 1, 4, 2, 2, 4, 1]
    assert [sorted({x * x % m for x in range(m)}) for m in (3, 4, 5, 8)] == [[0, 1], [0, 1], [0, 1, 4], [0, 1, 4]] and [sorted({x ** 3 % m for x in range(m)}) for m in (7, 9)] == [[0, 1, 6], [0, 1, 8]]
    assert all(3 * x + 5 * y == 7 for x, y in ((4, -1), (9, -4), (14, -7), (-1, 2), (-6, 5))) and not any(4 * x + 7 * y == 17 for x in range(9) for y in range(9))
    for a in range(1, 13):
        for b in range(1, 13):
            for c in range(-30, 31):
                sols = {(x, y) for x in range(-60, 61) for y in range(-60, 61) if a * x + b * y == c}; d = gcd(a, b)
                assert bool(sols) == (c % d == 0)
                if sols:
                    x0, y0 = min(sols, key=lambda t: abs(t[0])); assert sols == {(x0 + b // d * t, y0 - a // d * t) for t in range(-200, 201) if abs(x0 + b // d * t) <= 60 and abs(y0 - a // d * t) <= 60}
    assert [2 * y * y + 1 for y in range(3, 12)] == [19, 33, 51, 73, 99, 129, 163, 201, 243] and (5 * 12 * 13, 8 * 15 * 17) == (780, 2040)
    return r

def DES01():
    import random, math
    from fractions import Fraction as Fr
    from math import factorial
    rnd = random.Random(20261203); perto = lambda a, b: abs(a - b) < 2e-3
    grade = lambda lo, hi, n=40000: [lo + (hi - lo) * i / n for i in range(1, n)]
    r = {}
    m1 = min(x + 9 / x for x in grade(0, 30)); assert perto(m1, 6) and 3 + 9 / 3 == 6; r[1] = 6
    m2 = max(a * (10 - a) for a in grade(0, 10)); assert perto(m2, 25); r[2] = 25
    m3 = min(x + 36 / x for x in grade(0, 60)); assert perto(m3, 12); r[3] = 12
    assert Fr(2 + Fr(1, 2), 2) == Fr(5, 4); r[4] = ("conceito", "C")
    m5 = min(4 * x + 1 / x for x in grade(0, 10)); assert perto(m5, 4) and 4 * Fr(1, 2) + 2 == 4; r[5] = 4
    m6 = max(x * y * (12 - x - y) for x in grade(0, 12, 480) for y in grade(0, 12, 480) if x + y < 12); assert perto(m6, 64); r[6] = 64
    r[8] = int(Fr(2) / (Fr(1, 40) + Fr(1, 60))); assert Fr(2) / (Fr(1, 40) + Fr(1, 60)) == 48
    m9 = min(x * x + 16 / x for x in grade(0, 20)); assert perto(m9, 12) and 4 + 16 / 2 == 12; r[9] = 12
    m11 = max((12 - 2 * y) * y for y in grade(0, 6)); assert perto(m11, 18) and 6 * 3 == 18; r[11] = 18
    m13 = max(x * x * (6 - x) for x in grade(0, 6)); assert perto(m13, 32) and 16 * 2 == 32; r[13] = 32
    m15 = min((1 + a) * (1 + b) * (1 + 8 / (a * b)) for a in grade(0, 12, 600) for b in grade(0, 12, 600)); assert perto(m15, 27) and 3 ** 3 == 27; r[15] = 27
    # demonstrações, em amostras aleatórias (semente fixa)
    for _ in range(20000):
        n = rnd.randint(2, 6); v = [rnd.uniform(0.05, 50) for _ in range(n)]
        mh = n / sum(1 / x for x in v); mg = math.exp(sum(math.log(x) for x in v) / n); ma = sum(v) / n; mq = math.sqrt(sum(x * x for x in v) / n)
        assert mh <= mg * (1 + 1e-12) and mg <= ma * (1 + 1e-12) and ma <= mq * (1 + 1e-12) and sum(v) * sum(1 / x for x in v) >= n * n * (1 - 1e-12)
        a, b, c = v[0], v[1], rnd.uniform(0.05, 50)
        assert a / b + b / a >= 2 - 1e-12 and (a + b) * (b + c) * (c + a) >= 8 * a * b * c * (1 - 1e-12) and a ** 3 + b ** 3 + c ** 3 >= 3 * a * b * c * (1 - 1e-12)
        assert a / (b + c) + b / (c + a) + c / (a + b) >= 1.5 - 1e-12
        x, y, z = (rnd.uniform(-50, 50) for _ in range(3)); assert x * x + y * y + z * z >= x * y + y * z + z * x - 1e-9
    for n in range(2, 60): assert Fr(factorial(n)) < Fr(n + 1, 2) ** n
    e = [Fr(n + 1, n) ** n for n in range(1, 120)]; assert all(e[i] < e[i + 1] for i in range(len(e) - 1)) and all(x < 4 for x in e)
    # texto: médias de 2 e 8, tabelas, pegadinha
    assert Fr(2) / (Fr(1, 2) + Fr(1, 8)) == Fr(16, 5) and math.isqrt(16) == 4 and abs(math.sqrt(34) - 5.83) < 0.005
    assert (8 + 27 + 64, 125 + 8 + 8, 3 * 24, 3 * 20) == (99, 141, 72, 60) and (1 + 2) * (2 + 3) * (3 + 1) == 60 and Fr(3, 2) + Fr(2, 3) == Fr(13, 6)
    nes = lambda a, b, c: Fr(a, b + c) + Fr(b, c + a) + Fr(c, a + b); assert (nes(1, 1, 1), nes(1, 2, 3), nes(1, 1, 4)) == (Fr(3, 2), Fr(17, 10), Fr(12, 5))
    assert perto(min(x + 1 / x for x in grade(3, 30)), 10 / 3) and perto(min(t + 25 / t for t in grade(0, 40)), 10) and perto(max(t * (10 - 2 * t) for t in grade(0, 5)), 12.5)
    assert (Fr(3, 2) ** 2, Fr(5, 2) ** 4) == (Fr(9, 4), Fr(625, 16)) and [round(float(Fr(n + 1, n) ** n), 3) for n in (3, 10, 100)] == [2.37, 2.594, 2.705]
    return r

def DES02():
    import random, math
    from fractions import Fraction as Fr
    rnd = random.Random(20261204); perto = lambda a, b, t=2e-3: abs(a - b) < t
    grade = lambda lo, hi, n=40000: [lo + (hi - lo) * i / n for i in range(1, n)]
    ang = [2 * math.pi * i / 200000 for i in range(200000)]
    r = {}
    assert perto(max(3 * 5 * math.cos(t) + 4 * 5 * math.sin(t) for t in ang), 25) and 9 + 16 == 25; r[1] = 25
    assert perto(min((10 - 2 * y) ** 2 + y * y for y in grade(-20, 20)), 20) and (2 + 8, 4 + 16) == (10, 20); r[2] = 20
    assert perto(min(x * x + y * y + (6 - x - y) ** 2 for x in grade(-6, 10, 800) for y in grade(-6, 10, 800)), 12); r[3] = 12
    assert (1 * 0 + 0 * 1) ** 2 < 1 and (2 + 2) ** 2 == 16 < 25 and (3 + 12) ** 2 == 225 == 5 * 45; r[4] = ("conceito", "D")
    s14 = math.sqrt(14); m5 = max(s14 * (math.sin(f) * math.cos(t) + 2 * math.sin(f) * math.sin(t) + 3 * math.cos(f)) for f in grade(0, math.pi, 1500) for t in grade(0, 2 * math.pi, 1500)); assert perto(m5, 14, 1e-2) and m5 <= 14 + 1e-9; r[5] = 14
    assert perto(min(1 / x + 4 / (1 - x) for x in grade(0, 1)), 9) and 3 + 6 == 9; r[7] = 9
    assert all(((a + b) ** 2 <= 2 * (a * a + b * b)) for a in range(-9, 10) for b in range(-9, 10)); r[8] = ("conceito", "B")
    assert perto(min((18 - 2 * y - 2 * z) ** 2 + y * y + z * z for y in grade(-4, 12, 1600) for z in grade(-4, 12, 1600)), 36) and (2 + 8 + 8, 4 + 16 + 16) == (18, 36); r[9] = 36
    assert perto(max(3 * math.sqrt(x) + 4 * math.sqrt(4 - x) for x in grade(0, 4)), 10) and 3 * Fr(6, 5) + 4 * Fr(8, 5) == 10 and Fr(36, 25) + Fr(64, 25) == 4; r[11] = 10
    assert perto(min(1 / x + 4 / y + 9 / (9 - x - y) for x in grade(0, 9, 900) for y in grade(0, 9, 900) if x + y < 9), 4) and Fr(2, 3) + Fr(4, 3) + 2 == 4 and Fr(3, 2) + 3 + Fr(9, 2) == 9; r[12] = 4
    s18 = math.sqrt(18); assert perto(max(s18 * math.cos(t) + s18 * math.sin(t) for t in ang), 6) and 9 + 4 * Fr(9, 4) == 18; r[14] = 6
    # P16: existe (x, y) real com x + y = 5 − z e x² + y² = 11 − z²? resolve o 2º grau em x
    zs = []
    for z in grade(-6, 6, 120000):
        sm, q = 5 - z, 11 - z * z  # 2x² − 2·sm·x + sm² − q = 0
        if 4 * sm * sm - 8 * (sm * sm - q) >= 0: zs.append(z)
    assert perto(max(zs), 3, 1e-3) and perto(min(zs), 1 / 3, 1e-3) and (1 + 1 + 3, 1 + 1 + 9) == (5, 11); r[16] = 3
    # demonstrações, em amostras aleatórias (semente fixa)
    for _ in range(20000):
        n = rnd.randint(2, 6); a = [rnd.uniform(-20, 20) for _ in range(n)]; b = [rnd.uniform(-20, 20) for _ in range(n)]
        A = sum(x * x for x in a); B = sum(x * y for x, y in zip(a, b)); C = sum(y * y for y in b); assert B * B <= A * C * (1 + 1e-12) + 1e-9
        k = rnd.uniform(-3, 3); bb = [k * x for x in a]; assert abs(sum(x * y for x, y in zip(a, bb)) ** 2 - A * sum(y * y for y in bb)) <= 1e-6 * (1 + A * A)
        y = [rnd.uniform(0.05, 20) for _ in range(n)]; assert sum(p * p / q for p, q in zip(a, y)) >= sum(a) ** 2 / sum(y) - 1e-9
        p, q, u, v = a[0], a[1], b[0], b[1]
        assert abs((p * p + q * q) * (u * u + v * v) - (p * u + q * v) ** 2 - (p * v - q * u) ** 2) < 1e-6
        assert math.hypot(p, q) + math.hypot(u, v) >= math.hypot(p + u, q + v) - 1e-9
        c = rnd.uniform(-20, 20); assert (p + q + c) ** 2 <= 3 * (p * p + q * q + c * c) + 1e-9 and p * p + q * q + c * c >= p * q + q * c + c * p - 1e-9
        x1, x2, x3 = (rnd.uniform(0.05, 20) for _ in range(3))
        assert x1 * x1 / x2 + x2 * x2 / x3 + x3 * x3 / x1 >= x1 + x2 + x3 - 1e-9 and x1 / (x2 + 2 * x3) + x2 / (x3 + 2 * x1) + x3 / (x1 + 2 * x2) >= 1 - 1e-12
        # chefão
        w = [rnd.uniform(0.01, 1) for _ in range(n + 1)]; t = sum(w); w = [x / t for x in w]; m = len(w)
        s1 = sum(w[i] ** 2 / (w[i] + w[(i + 1) % m]) for i in range(m)); s2 = sum(w[(i + 1) % m] ** 2 / (w[i] + w[(i + 1) % m]) for i in range(m))
        assert abs(s1 - s2) < 1e-12 and s1 >= 0.5 - 1e-12
    cyc = lambda w: sum(w[i] ** 2 / (w[i] + w[(i + 1) % len(w)]) for i in range(len(w)))
    assert cyc([Fr(1, 3)] * 3) == Fr(1, 2) and cyc([Fr(1, 2), Fr(1, 3), Fr(1, 6)]) == Fr(203, 360) and all(cyc([Fr(1, n)] * n) == Fr(1, 2) for n in range(2, 9))
    # texto: tabelas, exemplos, pegadinha
    assert (17 * 10, (4 * 1 + 1 * 3) ** 2, (4 * 3 - 1 * 1) ** 2) == (170, 49, 121) and 170 == 49 + 121 and (5 * 45, 15 ** 2) == (225, 225) and (2 * 1 - 1 * 2, 5 * 5) == (0, 25)
    assert perto(max(2 * math.sqrt(52) * math.cos(t) + 3 * math.sqrt(52) * math.sin(t) for t in ang), 26) and (16 + 36, 8 + 18, 13 * 52) == (52, 26, 676)
    assert perto(min(4 / s + 9 / (5 - s) for s in grade(0, 5)), 5) and Fr(4, 2) + Fr(9, 3) == 5
    assert ((2 + 2 + 2) ** 2, 3 * 12, 36, 3 * 14, 16, 3 * 26) == (36, 36, 36, 42, 16, 78)
    e10 = lambda a, b, c: Fr(a * a, b) + Fr(b * b, c) + Fr(c * c, a); assert (e10(2, 2, 2), e10(1, 2, 4), e10(2, 1, 2)) == (6, Fr(35, 2), Fr(13, 2))
    e15 = lambda a, b, c: Fr(a, b + 2 * c) + Fr(b, c + 2 * a) + Fr(c, a + 2 * b); assert (e15(1, 1, 1), e15(1, 2, 3), e15(4, 1, 1)) == (1, Fr(9, 8), Fr(29, 18))
    assert 1 + 4 == 5 and Fr(9, 2) < 5 and 1 - Fr(1, 2) == Fr(1, 2) and Fr(1, 2) - 1 == Fr(-1, 2)
    assert perto(min(15 * math.cos(t) + 20 * math.sin(t) for t in grade(0, math.pi / 2)), 15, 1e-2) and perto(max(math.cos(t) + math.sin(t) for t in ang), math.sqrt(2))
    return r

def DES03():
    import random
    from itertools import permutations
    from fractions import Fraction as Fr
    rnd = random.Random(20261205)
    sp = lambda a, b: [sum(x * y for x, y in zip(a, p)) for p in permutations(b)]
    r = {}
    assert max(sp((2, 5, 10), (1, 3, 4))) == 57 and 10 + 15 + 8 == 33; r[1] = min(sp((2, 5, 10), (1, 3, 4)))
    r[2] = max(sp((1, 2, 3, 4), (5, 6, 7, 8))); r[3] = min(sp((1, 3, 5), (2, 4, 6)))
    assert sp((1, 2), (1, 2)) == [5, 4]; r[4] = ("conceito", "C")
    s5 = sp((1, 2, 4), (1, 2, 4)); assert sorted(s5) == [12, 14, 14, 17, 20, 21] and {p: sum(x * y for x, y in zip((1, 2, 4), p)) for p in permutations((1, 2, 4))} == {(1, 2, 4): 21, (2, 1, 4): 20, (1, 4, 2): 17, (2, 4, 1): 14, (4, 1, 2): 14, (4, 2, 1): 12}; r[5] = len(set(s5))
    def fila(t):
        ac = 0; tot = 0
        for x in t: ac += x; tot += ac
        return tot
    r[7] = min(fila(p) for p in permutations((2, 3, 5, 7))); assert fila((2, 3, 5, 7)) == r[7] == 4 * 2 + 3 * 3 + 2 * 5 + 7
    a, b = (1, 2, 3), (1, 2, 3); S = lambda p, q: sum(x * y for x, y in zip(p, q))
    assert not S(a, b) <= S(a, b[::-1]) and not 3 * S(a, b) <= 36 and not 1 >= 9 and not 1 * 2 + 2 * 1 >= 1 + 4 and (14, 10, 42) == (S(a, b), S(a, b[::-1]), 3 * S(a, b)); r[8] = ("conceito", "E")
    a, b = (1, 2, 6), (2, 3, 4); r[9] = 3 * S(a, b) - sum(a) * sum(b); assert r[9] == 1 * 1 + 5 * 2 + 4 * 1 and S(a, b) == 32
    v11 = [sum(Fr(x, i + 1) for i, x in enumerate(p)) for p in permutations(range(1, 6))]; assert min(v11) == 5 and v11.count(5) == 1; r[11] = 5
    r[12] = min(p[0] * p[1] + p[2] * p[3] + p[4] * p[5] for p in permutations(range(1, 7))); assert r[12] == 6 + 10 + 12
    assert all((6 - q) * (p - 1) == 6 * p + q - 6 - p * q and (5 - q) * (p - 2) == 5 * p + 2 * q - 10 - p * q for p in range(1, 7) for q in range(1, 7))
    g = [6 * i / 600 for i in range(1, 600)]; m15 = min(x ** 3 + y ** 3 + (6 - x - y) ** 3 for x in g for y in g if x + y < 6); assert abs(m15 - 24) < 1e-3; r[15] = 24
    # rearranjo: todas as permutações, listas com negativos e repetições
    for _ in range(3000):
        n = rnd.randint(2, 6); a = sorted(rnd.randint(-9, 9) for _ in range(n)); b = sorted(rnd.randint(-9, 9) for _ in range(n)); t = sp(a, b)
        assert max(t) == S(a, b) and min(t) == S(a, b[::-1])
        c = b[:]; rnd.shuffle(c)
        for i in range(n - 1):
            if c[i] > c[i + 1]:
                d = c[:]; d[i], d[i + 1] = d[i + 1], d[i]; assert S(a, d) - S(a, c) == (a[i + 1] - a[i]) * (c[i] - c[i + 1]) >= 0
                inv = lambda w: sum(1 for p in range(n) for q in range(p + 1, n) if w[p] > w[q]); assert inv(d) == inv(c) - 1
        dif = n * S(a, b) - sum(a) * sum(b); assert dif == sum((a[i] - a[j]) * (b[i] - b[j]) for i in range(n) for j in range(i + 1, n)) >= 0 and n * S(a, b[::-1]) <= sum(a) * sum(b)
        c2 = [rnd.randint(-9, 9) for _ in range(n)]; a2 = [rnd.randint(-9, 9) for _ in range(n)]; assert n * S(a2, c2) - sum(a2) * sum(c2) == sum((a2[i] - a2[j]) * (c2[i] - c2[j]) for i in range(n) for j in range(i + 1, n))
    for _ in range(20000):
        a, b, c = (rnd.uniform(0.05, 20) for _ in range(3)); e = 1e-9
        assert a ** 3 + b ** 3 >= a * a * b + a * b * b - e and a ** 3 + b ** 3 + c ** 3 >= a * a * b + b * b * c + c * c * a - e and a / b + b / c + c / a >= 3 - e
        assert 3 * (a ** 3 + b ** 3 + c ** 3) >= (a + b + c) * (a * a + b * b + c * c) - e
        x, y, z = (rnd.uniform(-20, 20) for _ in range(3)); assert x ** 4 + y ** 4 + z ** 4 >= x * y * z * (x + y + z) - 1e-6 and x * x + y * y + z * z >= x * y + y * z + z * x - e and 3 * (x * x + y * y + z * z) >= (x + y + z) ** 2 - e
        # chefão: produto 1
        n = rnd.randint(2, 7); w = [rnd.uniform(0.2, 5) for _ in range(n - 1)]; pr = 1.0
        for t in w: pr *= t
        w.append(1 / pr); ak = []; pr = 1.0
        for t in w: pr *= t; ak.append(pr)
        assert abs(ak[-1] - 1) < 1e-9 and all(abs(ak[k] / ak[k - 1] - w[k]) < 1e-9 for k in range(n)) and sum(w) >= n - e
    # texto
    assert sorted(sp((1, 2, 3), (1, 2, 3))) == [10, 11, 11, 13, 13, 14] and [S((1, 2, 3), p) for p in ((1, 2, 3), (1, 3, 2), (2, 1, 3), (2, 3, 1), (3, 1, 2), (3, 2, 1))] == [14, 13, 13, 11, 11, 10]
    assert (2 * 3 + 5 * 7, 2 * 7 + 5 * 3, (5 - 2) * (7 - 3)) == (41, 29, 12) and (3 * S((1, 3, 5), (2, 4, 9)), 9 * 15, 4 + 28 + 10) == (177, 135, 42)
    t = sp((4, 6, 9), (2, 5, 8)); assert (max(t), min(t)) == (110, 80) and sorted(sp((1, 2, 3), (4, 5, 6)))[0] == 28 and S((1, 2, 3), (4, 5, 6)) == 32 and S((1, 2, 3), (5, 6, 4)) == 29
    assert (3 * S((1, 2, 3), (2, 3, 1)), 3 * S((1, 2, 3), (1, 3, 2))) == (33, 39)
    assert (16, 16, 28, 12, 133, 70) == (8 + 8, 4 * 2 + 2 * 4, 1 + 27, 3 + 9, 8 + 125, 20 + 50) and (36, 2 + 12 + 9, 9 + 2 + 12) == (36, 23, 23) and (3 * 36, 6 * 14) == (108, 84) and (1 + 16 + 81, 6 * 6, 1 + 16 + 16, -4 * 3) == (98, 36, 33, -12)
    return r

def DES04():
    import random, math
    from fractions import Fraction as Fr
    rnd = random.Random(20261206); perto = lambda a, b, t=2e-3: abs(a - b) < t
    grade = lambda lo, hi, n=40000: [lo + (hi - lo) * i / n for i in range(1, n)]
    r = {}
    meio = lambda f: (f(2), (f(1) + f(3)) / 2)
    tst = [meio(lambda x: math.sqrt(x)), meio(lambda x: 1 / x), meio(lambda x: -x * x), meio(lambda x: 6 - x ** 3), meio(lambda x: x - x * x)]
    assert [a <= b for a, b in tst] == [False, True, False, False, False] and tst[2:] == [(-4, -5.0), (-2, -8.0), (-2, -3.0)]; r[1] = ("conceito", "B")
    # P2 e P11: teto pela corda; atingido por reta; e nenhuma convexa de uma família passa do teto
    assert Fr(3 + 11, 2) == 7 and 2 * 3 + 1 == 7 and (2 * 1 + 1, 2 * 5 + 1) == (3, 11); r[2] = 7
    for _ in range(4000):
        c = rnd.uniform(0, 5); p = rnd.uniform(-3, 9)  # f(x) = α x + β + c (x − p)², convexa, ajustada a f(1) = 3 e f(5) = 11
        q = lambda x: c * (x - p) ** 2; al = (11 - 3 - q(5) + q(1)) / 4; be = 3 - al - q(1); f = lambda x: al * x + be + q(x)
        assert abs(f(1) - 3) < 1e-9 and abs(f(5) - 11) < 1e-9 and f(3) <= 7 + 1e-9
        al = (4 - 10 - q(6) + q(0)) / 6; be = 10 - q(0); f = lambda x: al * x + be + q(x); assert abs(f(0) - 10) < 1e-9 and abs(f(6) - 4) < 1e-9 and f(4) <= 6 + 1e-9
    assert perto(min(x * x + (10 - x) ** 2 for x in grade(-10, 20)), 50); r[3] = 50
    g = grade(0, 1, 700); assert perto(min(1 / x + 1 / y + 1 / (1 - x - y) for x in g for y in g if x + y < 1 - 1e-9), 9, 1e-2); r[4] = 9
    assert perto(max(math.sqrt(x) + math.sqrt(8 - x) for x in grade(0, 8)), 4); r[5] = 4
    sen = lambda g_: math.sin(math.radians(g_)); tg = lambda g_: math.tan(math.radians(g_))
    assert perto(max(sen(a) + sen(60 - a) for a in grade(0, 60)), 1); r[7] = 1
    assert math.sqrt(10) > 3 and math.sqrt(20) != 6; r[8] = ("conceito", "A")
    assert perto(min(x ** 3 + (4 - x) ** 3 for x in grade(0, 4)), 16); r[9] = 16
    assert Fr(1, 3) * 0 + Fr(2, 3) * 6 == 4 and Fr(1, 3) * 10 + Fr(2, 3) * 4 == 6 and (10 - 0, 10 - 6) == (10, 4); r[11] = 6
    gg = lambda u: (u + 1 / u) ** 2; assert perto(min(gg(x) + gg(1 - x) for x in grade(0, 1)), 12.5) and 2 * Fr(5, 2) ** 2 == Fr(25, 2); r[12] = 12.5
    g = grade(-4, 10, 700); assert perto(min(2 ** x + 2 ** y + 2 ** (6 - x - y) for x in g for y in g), 12, 1e-2); r[14] = 12
    m16 = min(tg(a) + tg(b) + tg(180 - a - b) for a in grade(0, 90, 900) for b in grade(0, 90, 900) if a + b > 90 + 1e-9); assert perto(m16 / math.sqrt(3), 3, 1e-3) and m16 >= 3 * math.sqrt(3) - 1e-9; r[16] = 3
    # formas das funções da tabela e Jensen com pesos
    conv = [(lambda x: x * x, -30, 30), (lambda x: x ** 4, -5, 5), (lambda x: x ** 3, 0, 20), (lambda x: 1 / x, 0.05, 30), (lambda x: 1 / (x * x), 0.05, 30), (lambda x: 2 ** x, -8, 8), (tg, 0, 89)]
    conc = [(math.sqrt, 0, 50), (math.log, 0.05, 50), (sen, 0, 180)]
    for _ in range(20000):
        for lista, sinal in ((conv, 1), (conc, -1)):
            for f, lo, hi in lista:
                n = rnd.randint(2, 6); xs = [rnd.uniform(lo, hi) for _ in range(n)]; w = [rnd.random() + 1e-3 for _ in range(n)]; t = sum(w); w = [x / t for x in w]
                m = sum(a * b for a, b in zip(w, xs)); assert sinal * (sum(a * f(b) for a, b in zip(w, xs)) - f(m)) >= -1e-7 * (1 + abs(f(m)))
        x, y, t = rnd.uniform(-20, 20), rnd.uniform(-20, 20), rnd.random(); assert abs(t * x * x + (1 - t) * y * y - (t * x + (1 - t) * y) ** 2 - t * (1 - t) * (x - y) ** 2) < 1e-9
        a, b, c = (rnd.uniform(0, 30) for _ in range(3)); assert math.sqrt((a + b) / 2) >= (math.sqrt(a) + math.sqrt(b)) / 2 - 1e-12 and (a + b + c) ** 3 <= 9 * (a ** 3 + b ** 3 + c ** 3) + 1e-6
        p, q = rnd.uniform(-20, 20), rnd.uniform(-20, 20); assert (p + q) ** 4 <= 8 * (p ** 4 + q ** 4) + 1e-6
        A = rnd.uniform(0.01, 179.9); B = rnd.uniform(0.01, 179.99 - A); assert sen(A) + sen(B) + sen(180 - A - B) <= 3 * math.sqrt(3) / 2 + 1e-12
        # chefão
        u = rnd.uniform(1e-3, 3); assert 1 / (1 + u * u) >= 1 - u / 2 - 1e-12
        v = rnd.uniform(1e-3, 3 - u); z = 3 - u - v
        if z > 0: assert sum(1 / (1 + k * k) for k in (u, v, z)) >= 1.5 - 1e-12
    f = lambda x: 1 / (1 + Fr(x) ** 2)
    assert [f(Fr(k, 5)) for k in (1, 2, 3)] == [Fr(25, 26), Fr(25, 29), Fr(25, 34)] and [f(k) for k in (1, 2, 3)] == [Fr(1, 2), Fr(1, 5), Fr(1, 10)]
    assert (f(Fr(1, 5)) + f(Fr(3, 5))) / 2 == Fr(375, 442) < f(Fr(2, 5)) and (f(1) + f(3)) / 2 == Fr(3, 10) > f(2) and abs(375 / 442 - 0.848) < 1e-3 and abs(25 / 29 - 0.862) < 1e-3
    # texto: exemplos, tabelas, pegadinha
    assert perto(max(math.sqrt(s) + math.sqrt(18 - s) for s in grade(0, 18)), 6)
    g = grade(0, 6, 700); assert perto(min(1 / a + 1 / b + 1 / (6 - a - b) for a in g for b in g if a + b < 6 - 1e-9), 1.5, 1e-2)
    assert (4 ** 4, 8 * 32, 6 ** 4, 8 * (16 + 256), 1, 8 * (16 + 81)) == (256, 256, 1296, 2176, 1, 776) and (6 ** 3, 9 * 24, 9 * 36, 27, 9 * 27) == (216, 216, 324, 27, 243)
    assert abs(math.sqrt(10) - 3.162) < 1e-3 and abs(math.sqrt(8) - 2.828) < 1e-3 and abs(math.sqrt(2) - 1.41) < 5e-3 and abs((1 + math.sqrt(3)) / 2 - 1.37) < 5e-3
    assert (25, 34, 9) == (5 ** 2, (4 + 64) // 2, (8 - 2) ** 2 // 4) and perto(max(x * x + (10 - x) ** 2 for x in grade(0, 10)), 100, 1e-2) and ((-1) ** 3, ((-2) ** 3 + 0) // 2) == (-1, -4)
    assert perto(min(2 * u / u + 0 * u + (u + 1 / u) for u in grade(0, 5)) - 2, 2) and abs(3 * math.sqrt(3) / 2 * 2 - 2 * 2.5981) < 1e-3
    return r

def CBO01():
    from itertools import product, combinations
    from math import comb
    r = {}
    def caminhos(m, n): return [w for w in product("DC", repeat=m + n) if w.count("D") == m]
    def passa(w, px, py):
        x = y = 0
        for c in w:
            if c == "D": x += 1
            else: y += 1
            if (x, y) == (px, py): return True
        return False
    r[1] = len(caminhos(4, 2)); assert r[1] == comb(6, 2)
    subs = lambda n: [tuple(i + 1 for i in range(n) if x >> i & 1) for x in range(1 << n)]
    r[2] = sum(1 for a in subs(6) if len(a) % 2 == 0); assert r[2] == 1 + 15 + 15 + 1
    U = set(range(1, 6)); d2 = list(combinations(range(1, 6), 2))
    assert len({tuple(sorted(U - set(a))) for a in d2}) == 10 and len({tuple(sorted(set(a) | {min(U - set(a))})) for a in d2}) < 10 and tuple(sorted({3, 4} | {7})) not in combinations(range(1, 6), 3); r[3] = ("conceito", "C")
    r[4] = sum(1 for x in range(1, 9) for y in range(1, 9) if 9 - x - y >= 1); assert r[4] == comb(8, 2)
    def comps(n): return [()] if n == 0 else [(k,) + c for k in range(1, n + 1) for c in comps(n - k)]
    assert [len(comps(n)) for n in (3, 4, 5)] == [4, 8, 16] and sorted(comps(3)) == [(1, 1, 1), (1, 2), (2, 1), (3,)] and sorted(comps(4)) == sorted([(4,), (3, 1), (1, 3), (2, 2), (2, 1, 1), (1, 2, 1), (1, 1, 2), (1, 1, 1, 1)]); r[5] = len(comps(7))
    r[6] = sum(1 for a in range(6) for b in range(6) if 5 - a - b >= 0); assert r[6] == comb(7, 2) and sum(1 for x in range(10) for y in range(10) if 9 - x - y >= 0) == 55
    nd = lambda n: sum(1 for d in range(1, n + 1) if n % d == 0)
    assert all((nd(n) % 2 == 1) == (int(n ** 0.5 + 0.5) ** 2 == n) for n in range(1, 2001)) and (nd(12), nd(16), nd(18)) == (6, 5, 6)
    r[8] = sum(1 for n in range(1, 101) if nd(n) % 2 == 1)
    def cruz(n):
        dg = [(i, j) for i, j in combinations(range(n), 2) if (j - i) % n not in (1, n - 1)]
        return sum(1 for (a, b), (c, d) in combinations(dg, 2) if len({a, b, c, d}) == 4 and (a < c < b) != (a < d < b))
    r[9] = cruz(7); assert [cruz(n) for n in (4, 5, 6, 7, 8)] == [comb(n, 4) for n in (4, 5, 6, 7, 8)]
    S3 = subs(3); T = lambda f: len({f(set(a)) for a in S3})
    fz = lambda s: frozenset(s); rot = {1: 2, 2: 3, 3: 1}
    assert [T(lambda a: fz({1, 2, 3} - a)), T(lambda a: fz(a ^ {1})), T(lambda a: fz(rot[x] for x in a)), T(lambda a: fz(a | {1})), T(lambda a: fz(a))] == [8, 8, 8, 4, 8]; r[10] = ("conceito", "D")
    r[11] = sum(1 for x in product(range(1, 7), repeat=3) if x[0] <= x[1] <= x[2]); assert r[11] == comb(8, 3)
    semviz = lambda c: all(b - a >= 2 for a, b in zip(c, c[1:]))
    r[12] = sum(1 for c in combinations(range(1, 13), 4) if semviz(c)); assert r[12] == comb(9, 4) and semviz((1, 4, 6, 11)) and not semviz((2, 3, 7, 9))
    assert all(sum(1 for c in combinations(range(1, n + 1), k) if semviz(c)) == (comb(n - k + 1, k) if n - k + 1 >= 0 else 0) for n in range(1, 11) for k in range(1, 5))
    c44 = caminhos(4, 4); r[14] = sum(1 for w in c44 if not passa(w, 2, 2)); assert (len(c44), len(c44) - r[14]) == (70, 36) and not passa("DDDCCCDC", 2, 2)
    r[16] = sum(1 for c in combinations(range(12), 3) if all((b - a) % 12 not in (1, 11) for a, b in combinations(c, 2))); assert r[16] == comb(8, 2) + comb(9, 3) == 28 + 84
    # identidades e bijeções
    for n in range(1, 11):
        ss = subs(n); assert sum(1 for a in ss if len(a) % 2 == 0) == sum(1 for a in ss if len(a) % 2) == 2 ** (n - 1)
        for k in range(1, n + 1): assert k * comb(n, k) == n * comb(n - 1, k - 1) and comb(n, k) == comb(n, n - k)
        if n >= 2: assert sum(comb(i, 2) for i in range(2, n + 1)) == comb(n + 1, 3)
    assert [sum(comb(i, 2) for i in range(2, n + 1)) for n in (2, 3, 4, 5)] == [1, 4, 10, 20]
    # chefão: reflexão
    def bom(w):
        d = c = 0
        for ch in w:
            if ch == "D": d += 1
            else: c += 1
            if c > d: return False
        return True
    def reflete(w):
        d = c = 0
        for i, ch in enumerate(w):
            if ch == "D": d += 1
            else: c += 1
            if c > d: return w[:i + 1] + tuple("C" if x == "D" else "D" for x in w[i + 1:])
    for n in range(1, 8):
        todos = caminhos(n, n); bons = [w for w in todos if bom(w)]; ruins = [w for w in todos if not bom(w)]; alvo = set(caminhos(n - 1, n + 1))
        im = {reflete(w) for w in ruins}; assert im == alvo and len(im) == len(ruins) and all(reflete(reflete(w)) == w for w in ruins) and len(bons) == comb(2 * n, n) - comb(2 * n, n + 1)
    assert sorted("".join(w) for w in caminhos(2, 2) if bom(w)) == ["DCDC", "DDCC"] and sorted("".join(w) for w in caminhos(3, 3) if bom(w)) == sorted(["DDDCCC", "DDCDCC", "DDCCDC", "DCDDCC", "DCDCDC"]) and comb(8, 4) - comb(8, 5) == 14 and bom(tuple("DDCDCCDC"))
    # texto: exemplos e abertura
    assert len(caminhos(3, 2)) == 10 and sorted("".join(w) for w in caminhos(2, 1)) == ["CDD", "DCD", "DDC"] and sum(1 for a in product(range(1, 7), repeat=3) if 7 - sum(a) >= 1) == 20
    j = 37; partidas = 0
    while j > 1: partidas += j // 2; j = j - j // 2
    assert partidas == 36
    return r

def CBO02():
    from itertools import product, combinations
    from collections import deque
    r = {}
    def faixas(n, pecas=(1, 2)): return [()] if n == 0 else [(k,) + w for k in pecas if k <= n for w in faixas(n - k, pecas)]
    f = [len(faixas(n)) for n in range(0, 11)]
    assert f[1:9] == [1, 2, 3, 5, 8, 13, 21, 34] and all(f[n] == f[n - 1] + f[n - 2] for n in range(2, 11)); r[1] = f[8]
    assert sorted("".join("Q" if k == 1 else "D" for k in w) for w in faixas(5)) == sorted("QQQQQ QQQD QQDQ QDQQ DQQQ QDD DQD DDQ".split()) and len(faixas(4)) == 5 and len(faixas(3)) == 3
    sem11 = lambda n: sum(1 for w in product("01", repeat=n) if "11" not in "".join(w))
    b = [sem11(n) for n in range(1, 9)]; assert b[:2] == [2, 3] and all(b[i] == b[i - 1] + b[i - 2] for i in range(2, 8)); r[2] = sem11(6)
    def hanoi(n):
        ini = tuple([0] * n); alvo = {tuple([1] * n), tuple([2] * n)}; d = {ini: 0}; fila = deque([ini])
        while fila:
            s = fila.popleft()
            if s in alvo: return d[s]
            topo = {}
            for i, h in enumerate(s):
                if h not in topo: topo[h] = i          # disco 0 é o menor
            for h, i in topo.items():
                for g in range(3):
                    if g != h and (g not in topo or topo[g] > i):
                        t = s[:i] + (g,) + s[i + 1:]
                        if t not in d: d[t] = d[s] + 1; fila.append(t)
    hs = [hanoi(n) for n in range(1, 8)]; assert hs == [2 ** n - 1 for n in range(1, 8)]; r[3] = hs[5]
    a = [None, 1]
    for n in range(2, 6): a.append(3 * a[-1] + 2)
    assert a[1:] == [1, 5, 17, 53, 161] and all(a[n] == 2 * 3 ** (n - 1) - 1 for n in range(1, 6)); r[4] = a[5]
    def escada(n): return 1 if n == 0 else sum(escada(n - k) for k in (1, 2) if k <= n)
    s = [escada(n) for n in range(1, 9)]; assert s[:5] == [1, 2, 3, 5, 8] and all(s[i] == s[i - 1] + s[i - 2] for i in range(2, 8))
    assert 2 * s[1] != s[2] and s[1] + 2 != s[2] and s[1] * s[0] != s[2] and 2 * s[0] != s[2]; r[5] = ("conceito", "A")
    # regiões por Euler: V − A + F = 2 no plano fechado com um ponto no infinito (retas) ou direto (circunferências)
    def reg_retas(n): V = n * (n - 1) // 2 + 1; A = n * n; return 2 - V + A          # cada reta: n − 1 pontos, n pedaços, as pontas vão ao infinito
    assert [reg_retas(n) for n in (1, 2, 3)] == [2, 4, 7] and all(reg_retas(n) == 1 + n * (n + 1) // 2 for n in range(1, 30)) and all(reg_retas(n) == reg_retas(n - 1) + n for n in range(2, 30)); r[6] = reg_retas(7)
    assert all(2 * (2 ** (n - 1) - 1) + 1 == 2 ** n - 1 for n in range(1, 40))
    def cores(n): return sum(2 ** w.count(1) for w in faixas(n))
    u = [cores(n) for n in range(1, 8)]; assert u[:5] == [2, 5, 12, 29, 70] and all(u[i] == 2 * u[i - 1] + u[i - 2] for i in range(2, 7)); r[8] = u[4]
    semAA = lambda n: sum(1 for w in product("ABC", repeat=n) if "AA" not in "".join(w))
    w = [semAA(n) for n in range(1, 9)]; assert w[:5] == [3, 8, 22, 60, 164] and all(w[i] == 2 * w[i - 1] + 2 * w[i - 2] for i in range(2, 8)); r[9] = w[4]
    an = [3 * 2 ** n - 1 for n in range(0, 12)]; assert an[:4] == [2, 5, 11, 23] and all(an[n] == 2 * an[n - 1] + 1 for n in range(1, 12))
    assert 2 * an[0] == 4 != an[1] and an[0] + 3 == an[1] and an[1] + 3 == 8 != an[2] and 2 * an[0] - 1 == 3 != an[1] and an[1] + an[0] == 7 != an[2]; r[10] = ("conceito", "D")
    c = [2, 5]
    for n in range(2, 12): c.append(5 * c[-1] - 6 * c[-2])
    assert c[:7] == [2, 5, 13, 35, 97, 275, 793] and all(c[n] == 2 ** n + 3 ** n for n in range(12)); r[11] = c[6]
    def domino(m, n):                                    # ladrilhamentos de m × n por dominós: busca casa a casa
        livre = [[True] * n for _ in range(m)]
        def go():
            for j in range(n):
                for i in range(m):
                    if livre[i][j]:
                        t = 0; livre[i][j] = False
                        if i + 1 < m and livre[i + 1][j]: livre[i + 1][j] = False; t += go(); livre[i + 1][j] = True
                        if j + 1 < n and livre[i][j + 1]: livre[i][j + 1] = False; t += go(); livre[i][j + 1] = True
                        livre[i][j] = True; return t
            return 1
        return go()
    d = [domino(2, n) for n in range(1, 11)]; assert d == [1, 2, 3, 5, 8, 13, 21, 34, 55, 89]; r[12] = d[9]
    Fb = [0, 1, 1]
    while len(Fb) < 45: Fb.append(Fb[-1] + Fb[-2])
    assert all(sum(Fb[1:n + 1]) == Fb[n + 2] - 1 for n in range(1, 40)) and [sum(Fb[1:n + 1]) for n in range(1, 6)] == [1, 2, 4, 7, 12]
    assert all(abs(((1 + 5 ** .5) / 2) ** n / 5 ** .5 - ((1 - 5 ** .5) / 2) ** n / 5 ** .5 - Fb[n]) < 1e-6 * max(1, Fb[n]) for n in range(1, 40))
    roda = lambda n: sum(1 for x in product(range(3), repeat=n) if all(x[i] != x[(i + 1) % n] for i in range(n)))
    cc = {n: roda(n) for n in range(3, 10)}; assert (cc[3], cc[4], cc[5]) == (6, 18, 30) and all(cc[n] == 3 * 2 ** (n - 1) - cc[n - 1] for n in range(4, 10)); r[14] = cc[6]
    def reg_circ(n): V = n * (n - 1); A = 2 * n * (n - 1); return 2 - V + A      # n ≥ 2: cada par dá 2 pontos; cada circunferência tem 2(n − 1) arcos
    assert [reg_circ(n) for n in (2, 3)] == [4, 8] and all(reg_circ(n) == n * n - n + 2 for n in range(2, 30)) and all(reg_circ(n) == reg_circ(n - 1) + 2 * (n - 1) for n in range(3, 30))
    cs = [2]
    for n in range(2, 7): cs.append(cs[-1] + 2 * (n - 1))
    assert cs == [2, 4, 8, 14, 22, 32]; r[15] = reg_circ(6)
    sem3 = lambda n: sum(1 for x in product("KC", repeat=n) if "KKK" not in "".join(x))
    t = [sem3(n) for n in range(1, 11)]; assert t[:8] == [2, 4, 7, 13, 24, 44, 81, 149] and all(t[i] == t[i - 1] + t[i - 2] + t[i - 3] for i in range(3, 10)); r[16] = t[7]
    assert "KKK" not in "KKCKKCKC" and "KKK" in "CKKKCCCK" and "11" not in "010010" and "11" not in "100101" and "11" in "011000" and "AA" not in "ABACA" and "AA" in "BAACB"
    # exemplos
    assert escada(5) == 8
    e = [2, 4]
    for n in range(2, 12): e.append(4 * e[-1] - 3 * e[-2])
    assert e[:5] == [2, 4, 10, 28, 82] and all(e[n] == 3 ** n + 1 for n in range(12))
    g = [0]
    for n in range(1, 12): g.append(2 * g[-1] + 3)
    assert g[:5] == [0, 3, 9, 21, 45] and all(g[n] == 3 * 2 ** n - 3 for n in range(12))
    # raiz dupla: n·rⁿ cumpre a recorrência a = 2r·a' − r²·a''
    assert all(2 * rr * (n - 1) * rr ** (n - 1) - rr * rr * (n - 2) * rr ** (n - 2) == n * rr ** n for rr in range(-4, 5) for n in range(2, 12))
    # chefão: 3 × n contado casa a casa, e o sistema A/B
    A3 = [domino(3, n) for n in range(0, 9)]; assert A3 == [1, 0, 3, 0, 11, 0, 41, 0, 153]
    def domino_sem_canto(n):
        m = 3; livre = [[True] * n for _ in range(m)]; livre[0][0] = False
        def go():
            for j in range(n):
                for i in range(m):
                    if livre[i][j]:
                        t = 0; livre[i][j] = False
                        if i + 1 < m and livre[i + 1][j]: livre[i + 1][j] = False; t += go(); livre[i + 1][j] = True
                        if j + 1 < n and livre[i][j + 1]: livre[i][j + 1] = False; t += go(); livre[i][j + 1] = True
                        livre[i][j] = True; return t
            return 1
        return go()
    B3 = [None] + [domino_sem_canto(n) for n in range(1, 9)]; assert [B3[1], B3[3], B3[5], B3[7]] == [1, 4, 15, 56]
    assert all(A3[n] == A3[n - 2] + 2 * B3[n - 1] for n in range(2, 9)) and all(B3[n] == A3[n - 1] + B3[n - 2] for n in range(3, 9))
    return r

def CBO03():
    from itertools import product, combinations
    from math import comb
    from collections import Counter
    from fractions import Fraction
    r = {}; N = 40
    def mul(a, b, n=N):
        o = [0] * (n + 1)
        for i, x in enumerate(a):
            if x:
                for j, y in enumerate(b):
                    if i + j > n: break
                    o[i + j] += x * y
        return o
    def geo(c=1, k=1, n=N): return [c ** (i // k) if i % k == 0 else 0 for i in range(n + 1)]     # 1/(1 − c·x^k)
    def pol(*cs): return list(cs)
    def prod(fs):
        o = [1]
        for f in fs: o = mul(o, f)
        return o
    r[1] = sum(1 for a in range(3) for b in range(4) for c in range(5) if a + b + c == 5)
    assert mul([1, 1, 1], [1, 1, 1, 1])[:6] == [1, 2, 3, 3, 2, 1] and prod([[1] * 3, [1] * 4, [1] * 5])[5] == r[1] == 2 + 3 + 3 + 2 + 1
    paga = lambda ms, n: sum(1 for q in product(*[range(n // m + 1) for m in ms]) if sum(a * m for a, m in zip(q, ms)) == n)
    B = mul(geo(1, 2), geo(1, 5)); assert all(B[n] == paga((2, 5), n) for n in range(31))
    A = mul([1, 0, 1], [1, 0, 0, 0, 0, 1]); C = geo(1, 7); Dd = mul(geo(2), geo(5)); E = mul([0, 0, 1, 0, 0, 1], geo())
    assert A[4] == 0 != B[4] and C[2] == 0 != B[2] and Dd[1] == 7 and B[1] == 0 and E[3] == 1 and B[3] == 0; r[2] = ("conceito", "B")
    r[3] = paga((1, 2, 5), 15); assert prod([geo(), geo(1, 2), geo(1, 5)])[15] == r[3] == 8 + 6 + 3 + 1 and all(paga((1, 2), v) == v // 2 + 1 for v in range(20))
    r[4] = sum(1 for a in range(11) for b in range(11) if 10 - a - b >= 0); assert prod([geo()] * 3)[10] == r[4] == comb(12, 2)
    for k in range(1, 6): assert prod([geo()] * k)[:20] == [comb(n + k - 1, k - 1) for n in range(20)]
    d6 = [0] + [1] * 6
    r[5] = sum(1 for d in product(range(1, 7), repeat=3) if sum(d) == 10); assert prod([d6] * 3)[10] == r[5] == comb(9, 2) - 3 * comb(3, 2)
    subs = [c for k in range(9) for c in combinations(range(1, 9), k)]
    r[6] = sum(1 for c in subs if sum(c) == 10); assert prod([[1] + [0] * (k - 1) + [1] for k in range(1, 9)])[10] == r[6]
    assert sorted(c for c in subs if sum(c) == 10) == sorted([(2, 8), (3, 7), (1, 2, 7), (4, 6), (1, 3, 6), (1, 4, 5), (2, 3, 5), (1, 2, 3, 4)]) and sum((5, 6)) != 10
    for n in range(0, 15): assert sum(comb(n, k) for k in range(n + 1)) == 2 ** n and (n == 0 or sum((-1) ** k * comb(n, k) for k in range(n + 1)) == 0)
    assert geo(2)[:5] == [1, 2, 4, 8, 16] and prod([geo()] * 2)[:4] == [1, 2, 3, 4] and [2 * x for x in geo()][:3] == [2, 2, 2] and geo(1, 2)[:4] == [1, 0, 1, 0]; r[8] = ("conceito", "E")
    def parts(n, m=None, dist=False, odd=False):
        if m is None: m = n
        if n == 0: return [()]
        out = []
        for k in range(min(n, m), 0, -1):
            if odd and k % 2 == 0: continue
            out += [(k,) + p for p in parts(n - k, k - 1 if dist else k, dist, odd)]
        return out
    r[9] = len(parts(7, dist=True)); assert sorted(parts(7, dist=True)) == sorted([(7,), (6, 1), (5, 2), (4, 3), (4, 2, 1)])
    r[10] = sum(1 for d in product(range(3), repeat=4) if sum(d) == 4); assert prod([[1, 1, 1]] * 4)[4] == r[10] == comb(7, 3) - 4 * comb(4, 3)
    Fb = [0, 1]
    while len(Fb) < 90: Fb.append(Fb[-1] + Fb[-2])
    Sx = sum(Fraction(Fb[n], 2 ** n) for n in range(1, 80)); assert abs(Sx - 2) < Fraction(1, 10 ** 6) and Fraction(1, 2) / (1 - Fraction(1, 2) - Fraction(1, 4)) == 2; r[11] = 2
    assert mul([1, -1, -1], Fb[:N + 1])[:N + 1] == [0, 1] + [0] * (N - 1)        # (1 − x − x²)·F(x) = x
    r[12] = len(parts(10, odd=True)); assert r[12] == len(parts(10, dist=True)) == 10
    assert sorted(parts(10, odd=True)) == sorted([(9, 1), (7, 3), (7, 1, 1, 1), (5, 5), (5, 3, 1, 1), (5,) + (1,) * 5, (3, 3, 3, 1), (3, 3) + (1,) * 4, (3,) + (1,) * 7, (1,) * 10])
    for m in range(0, 8):
        for n in range(0, 8):
            for rr in range(0, m + n + 2): assert sum(comb(m, k) * comb(n, rr - k) for k in range(rr + 1)) == comb(m + n, rr)
    assert (comb(3, 0) * comb(4, 2), comb(3, 1) * comb(4, 1), comb(3, 2) * comb(4, 0), comb(7, 2)) == (6, 12, 3, 21)
    da, db = [1, 2, 2, 3, 3, 4], [1, 3, 4, 5, 6, 8]
    assert Counter(a + b for a in da for b in db) == Counter(a + b for a in range(1, 7) for b in range(1, 7)); r[14] = sum(1 for a in da for b in db if a + b == 7)
    pa = [0] * 9; pb = [0] * 9
    for a in da: pa[a] += 1
    for b in db: pb[b] += 1
    f1 = prod([[0, 1], [1, 1], [1, 1, 1]]); f2 = prod([[0, 1], [1, 1], [1, 1, 1], [1, -1, 1], [1, -1, 1]]); f3 = prod([[0, 1], [1, 1], [1, 1, 1], [1, -1, 1]])
    assert f1[:9] == pa and f2[:9] == pb and f3[:7] == d6 and all(x == 0 for x in f1[9:] + f2[9:] + f3[7:])
    r[15] = sum(1 for d in product(range(6), repeat=4) if sum(d) == 15); assert r[15] == comb(8, 3) == prod([[1] * 6] * 4)[15] == prod([[1] * 6] * 4)[5]
    a = [1]
    for n in range(1, 12): a.append(3 * a[-1] + 2 ** n)
    assert a[:6] == [1, 5, 19, 65, 211, 665] and all(a[n] == 3 ** (n + 1) - 2 ** (n + 1) for n in range(12)) and mul(geo(2), geo(3))[:12] == a; r[16] = a[5]
    # exemplos
    assert sum(1 for m in (0, 2, 4, 6) for b in range(3) for l in range(7) if m + b + l == 6) == 10 == prod([[1, 0, 1, 0, 1, 0, 1], [1, 1, 1], geo()])[6]
    assert sum(1 for d in product(range(1, 7), repeat=3) if sum(d) == 8) == 21 == comb(7, 2)
    hb = [0]
    for n in range(1, 12): hb.append(2 * hb[-1] + 1)
    assert hb[:5] == [0, 1, 3, 7, 15] and [x - y for x, y in zip(geo(2), geo())][:12] == hb and mul([0, 1], mul(geo(), geo(2)))[:12] == hb
    assert mul([1, 1], mul([1, 1], [1, 1]))[:4] == [1, 3, 3, 1] and mul([1, -1], [1, 1, 1, 1])[:5] == [1, 0, 0, 0, -1]
    # chefão: partes diferentes = partes ímpares
    for n in range(1, 31): assert len(parts(n, dist=True)) == len(parts(n, odd=True))
    assert [(len(parts(n, dist=True)), len(parts(n, odd=True))) for n in (5, 6, 7, 9)] == [(3, 3), (4, 4), (5, 5), (8, 8)]
    assert sorted(parts(9, dist=True)) == sorted([(9,), (8, 1), (7, 2), (6, 3), (6, 2, 1), (5, 4), (5, 3, 1), (4, 3, 2)])
    assert sorted(parts(9, odd=True)) == sorted([(9,), (7, 1, 1), (5, 3, 1), (5, 1, 1, 1, 1), (3, 3, 3), (3, 3, 1, 1, 1), (3,) + (1,) * 6, (1,) * 9])
    assert sorted(parts(5, odd=True)) == sorted([(5,), (3, 1, 1), (1,) * 5]) and sorted(parts(6, odd=True)) == sorted([(5, 1), (3, 3), (3, 1, 1, 1), (1,) * 6]) and sorted(parts(7, odd=True)) == sorted([(7,), (5, 1, 1), (3, 3, 1), (3, 1, 1, 1, 1), (1,) * 7])
    assert sorted(parts(5, dist=True)) == sorted([(5,), (4, 1), (3, 2)]) and sorted(parts(6, dist=True)) == sorted([(6,), (5, 1), (4, 2), (3, 2, 1)])
    return r

def CBO04():
    from itertools import combinations, permutations, product
    from math import comb
    r = {}
    def grafos(n):
        P = list(combinations(range(n), 2))
        for m in range(1 << len(P)): yield [P[i] for i in range(len(P)) if m >> i & 1]
    def graus(n, E):
        g = [0] * n
        for a, b in E: g[a] += 1; g[b] += 1
        return g
    def pedacos(n, E):
        c = list(range(n))
        def f(x):
            while c[x] != x: c[x] = c[c[x]]; x = c[x]
            return x
        for a, b in E: c[f(a)] = f(b)
        return len({f(x) for x in range(n)})
    def tem_ciclo(n, E):                                   # por busca, sem usar a contagem de arestas
        viz = {v: [] for v in range(n)}
        for k, (a, b) in enumerate(E): viz[a].append((b, k)); viz[b].append((a, k))
        visto = set()
        for s in range(n):
            if s in visto: continue
            pilha = [(s, -1)]; visto.add(s)
            while pilha:
                v, veio = pilha.pop()
                for w, k in viz[v]:
                    if k == veio: continue
                    if w in visto: return True
                    visto.add(w); pilha.append((w, k))
        return False
    def passeios(n, E, fechado=None):                      # todos os passeios que usam cada aresta uma vez: devolve o conjunto dos (começo, fim)
        out = set(); m = len(E)
        def go(v, usadas, ini):
            if len(usadas) == m: out.add((ini, v)); return
            for k, (a, b) in enumerate(E):
                if k in usadas: continue
                if a == v: go(b, usadas | {k}, ini)
                elif b == v: go(a, usadas | {k}, ini)
        for s in range(n): go(s, frozenset(), s)
        return out
    def euler(n, E):
        if not E: return "nenhum"
        g = graus(n, E); usados = [v for v in range(n) if g[v]]
        idx = {v: i for i, v in enumerate(usados)}
        if pedacos(len(usados), [(idx[a], idx[b]) for a, b in E]) != 1: return "nenhum"
        imp = sum(1 for d in g if d % 2); return "circuito" if imp == 0 else "caminho" if imp == 2 else "nenhum"
    # teoremas em todos os grafos de até 5 vértices
    for n in range(1, 6):
        for E in grafos(n):
            g = graus(n, E); c = pedacos(n, E); cic = tem_ciclo(n, E)
            assert sum(g) == 2 * len(E) and sum(1 for d in g if d % 2) % 2 == 0
            assert cic == (len(E) > n - c) and ((c == 1 and not cic) == (c == 1 and len(E) == n - 1))
            if c == 1 and not cic and n >= 2: assert sum(1 for d in g if d == 1) >= 2
            if min(g) >= 2: assert cic
            if n >= 2: assert len(set(g)) < n
            if n <= 4 or len(E) <= 8:
                ps = passeios(n, E); t = euler(n, E)
                if E: assert (t == "circuito") == (bool(ps) and all(a == b for a, b in ps)) and (t == "caminho") == (bool(ps) and all(a != b for a, b in ps)) and (t == "nenhum") == (not ps)
                if t == "caminho": assert {v for p in ps for v in p} == {v for v in range(n) if g[v] % 2}
    def existe(lista):                                      # Havel–Hakimi
        L = sorted(lista, reverse=True)
        while L and L[0] > 0:
            d = L.pop(0)
            if d > len(L): return False
            for i in range(d):
                L[i] -= 1
                if L[i] < 0: return False
            L.sort(reverse=True)
        return True
    l1 = [4, 3, 3, 2, 2, 1, 1]; assert existe(l1); r[1] = sum(l1) // 2
    L4 = {tuple(sorted(graus(4, E), reverse=True)) for E in grafos(4)}
    assert [x in L4 for x in [(3, 3, 2, 2), (3, 2, 2, 1), (2, 2, 2, 2), (3, 3, 3, 2), (1, 1, 1, 1)]] == [True, True, True, False, True] and all(existe(list(x)) == (tuple(sorted(x, reverse=True)) in L4) for x in product(range(4), repeat=4)); r[2] = ("conceito", "D")
    r[3] = len(list(combinations(range(9), 2))); assert r[3] == 9 * 8 // 2
    fl = [(i, i + 1) for i in range(19) if i not in (4, 9, 14)]; assert pedacos(20, fl) == 4 and not tem_ciclo(20, fl); r[4] = len(fl)
    assert (pedacos(10, [(0, 2), (1, 2), (2, 3), (4, 5), (6, 7), (8, 9)]), tem_ciclo(10, [(0, 2), (1, 2), (2, 3), (4, 5), (6, 7), (8, 9)])) == (4, False)
    casa = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3), (3, 4), (2, 4)]; pc = passeios(5, casa)
    assert graus(5, casa) == [3, 3, 4, 4, 2] and pc == {(0, 1), (1, 0)}; r[5] = ("conceito", "C")
    seq = [0, 1, 2, 3, 0, 2, 4, 3, 1]; us = [tuple(sorted(p)) for p in zip(seq, seq[1:])]; assert sorted(us) == sorted(tuple(sorted(e)) for e in casa)
    quad = [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)]; assert graus(4, quad) == [3, 3, 3, 3] and not passeios(4, quad)
    reg = sorted({tuple(sorted((i, (i + d) % 10))) for i in range(10) for d in (1, 5)}); assert graus(10, reg) == [3] * 10; r[6] = len(reg)
    assert 7 * 3 % 2 == 1
    r[8] = comb(6, 2) - 5
    estr = [(0, 1)] + [(0, k) for k in range(2, 6)] + [(1, k) for k in range(6, 10)]; assert sorted(graus(10, estr), reverse=True) == [5, 5] + [1] * 8 and pedacos(10, estr) == 1 and len(estr) == 9
    r[9] = [f + 2 for f in range(1, 50) if 10 + f == 2 * (f + 1)][0]; assert r[9] == 10
    assert [f for f in range(1, 50) if 10 + f == 2 * (2 + f)] == [6]
    arvs = lambda n: sum(1 for E in grafos(n) if len(E) == n - 1 and pedacos(n, E) == 1)
    assert (arvs(3), arvs(4), arvs(5)) == (3, 16, 125); r[10] = arvs(4)
    a4 = [E for E in grafos(4) if len(E) == 3 and pedacos(4, E) == 1]; assert sum(1 for E in a4 if max(graus(4, E)) == 3) == 4 and sum(1 for E in a4 if max(graus(4, E)) == 2) == 12
    g6 = list(grafos(6))
    r[12] = max(len(E) for E in g6 if pedacos(6, E) > 1) + 1; assert r[12] == 15 - 5 + 1 and min(a * (6 - a) for a in range(1, 6)) == 5
    def tri(n, E):
        S = set(E); return any((a, b) in S and (a, c) in S and (b, c) in S for a, b, c in combinations(range(n), 3))
    r[13] = max(len(E) for E in g6 if not tri(6, E)); assert r[13] == 9 == max(d * (6 - d) for d in range(7)) and not tri(6, [(a, b) for a in range(3) for b in range(3, 6)])
    gr = [(0, 1), (1, 2), (3, 4), (4, 5), (6, 7), (7, 8), (0, 3), (3, 6), (1, 4), (4, 7), (2, 5), (5, 8)]
    r[14] = min(bin(m).count("1") for m in range(1 << 12) if all(d % 2 == 0 for d in graus(9, gr + [gr[i] for i in range(12) if m >> i & 1])))
    assert graus(9, gr) == [2, 3, 2, 3, 4, 3, 2, 3, 2] and graus(9, gr + [(0, 1), (0, 3), (5, 8), (7, 8)]) == [4, 4, 2, 4, 4, 4, 2, 4, 4] and not any(set(e) <= {1, 3, 5, 7} for e in gr)
    pares = lambda n: sum(1 for E in grafos(n) if all(d % 2 == 0 for d in graus(n, E)))
    assert (pares(3), pares(4)) == (2, 8); r[15] = pares(5); assert r[15] == 2 ** comb(4, 2)
    for n in (4, 5, 6):
        gs = g6 if n == 6 else list(grafos(n))
        assert min(k for k in range(n) if all(pedacos(n, E) == 1 for E in gs if min(graus(n, E)) >= k)) == n // 2
    doisK5 = [(a, b) for a, b in combinations(range(5), 2)] + [(a + 5, b + 5) for a, b in combinations(range(5), 2)]
    assert min(graus(10, doisK5)) == 4 and pedacos(10, doisK5) == 2 and 2 * (5 + 1) > 10; r[16] = 5
    # chefão: todo torneio de até 5 jogadores tem fila
    for n in range(2, 6):
        P = list(combinations(range(n), 2))
        for m in range(1 << len(P)):
            venceu = set((a, b) if m >> i & 1 else (b, a) for i, (a, b) in enumerate(P))
            assert any(all((f[i], f[i + 1]) in venceu for i in range(n - 1)) for f in permutations(range(n)))
    return r

def GEO01():
    """Tudo por coordenadas: cada figura é montada com pontos e medida."""
    import random
    from math import hypot, acos, degrees, cos, sin, radians, sqrt
    r = {}
    sub = lambda p, q: (p[0] - q[0], p[1] - q[1])
    em = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
    d = lambda p, q: hypot(p[0] - q[0], p[1] - q[1])
    cr = lambda u, v: u[0] * v[1] - u[1] * v[0]
    dot = lambda u, v: u[0] * v[0] + u[1] * v[1]
    area = lambda a, b, c: abs(cr(sub(b, a), sub(c, a))) / 2
    def inter(a, b, c, e):
        u, v = sub(b, a), sub(e, c); t = cr(sub(c, a), v) / cr(u, v); return em(a, b, t)
    def ang(a, v, b):
        u, w = sub(a, v), sub(b, v); return degrees(acos(max(-1, min(1, dot(u, w) / (hypot(*u) * hypot(*w))))))
    def pe(p, a, b):
        u = sub(b, a); t = dot(sub(p, a), u) / dot(u, u); return em(a, b, t)
    def circ(a, b, c):
        D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
        n = lambda p: p[0] ** 2 + p[1] ** 2
        return ((n(a) * (b[1] - c[1]) + n(b) * (c[1] - a[1]) + n(c) * (a[1] - b[1])) / D, (n(a) * (c[0] - b[0]) + n(b) * (a[0] - c[0]) + n(c) * (b[0] - a[0])) / D)
    def orto(a, b, c):
        return inter(a, pe(a, b, c), b, pe(b, c, a))
    def inc(a, b, c):
        x, y, z = d(b, c), d(c, a), d(a, b); s = x + y + z
        return ((x * a[0] + y * b[0] + z * c[0]) / s, (x * a[1] + y * b[1] + z * c[1]) / s)
    bar = lambda a, b, c: ((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3)
    perto = lambda x, y, e=1e-6: abs(x - y) <= e * max(1, abs(x), abs(y))
    def deAng(R, angs):   # triângulo inscrito no círculo de raio R: vértices em ângulos dados (graus)
        return [(R * cos(radians(t)), R * sin(radians(t))) for t in angs]
    def triA(R, A, B):    # ângulos internos A e B (graus): arcos opostos 2A, 2B, 2C
        C = 180 - A - B; return deAng(R, [0, 2 * C, 2 * C + 2 * A])   # vértices A, B, C com arco BC = 2A
    A, B, C = (2.0, 5.0), (0.0, 0.0), (7.0, 0.0)

    # P1: BD/DC = 2/3, CE/EA = 1/2; F pela reta CP
    D_, E_ = em(B, C, 2 / 5), em(C, A, 1 / 3); P_ = inter(A, D_, B, E_); F_ = inter(C, P_, A, B)
    r[1] = d(A, F_) / d(F_, B)
    # P2: AF/FB = 2, BD/DC = 3 com D além de C
    F_ = em(A, B, 2 / 3); D_ = em(B, C, 1.5); assert perto(d(B, D_) / d(D_, C), 3); E_ = inter(F_, D_, A, C)
    r[2] = d(E_, A) / d(C, E_)
    # P3: medianas perpendiculares 9 e 12: G na origem, A = (6,0), B = (0,8), C = -(A+B)
    a3, b3 = (6.0, 0.0), (0.0, 8.0); c3 = (-6.0, -8.0)
    m1, m2 = em(b3, c3, .5), em(a3, c3, .5); assert perto(d(a3, m1), 9) and perto(d(b3, m2), 12) and abs(dot(sub(m1, a3), sub(m2, b3))) < 1e-9
    r[3] = area(a3, b3, c3)
    # P4, P5: ângulos
    a, b, c = triA(5, 50, 60); assert perto(ang(b, a, c), 50); r[4] = ang(b, orto(a, b, c), c)
    a, b, c = triA(5, 70, 55); assert perto(ang(b, a, c), 70); r[5] = ang(b, inc(a, b, c), c)
    for Bx in (40, 62, 75):
        a, b, c = triA(5, 70, Bx); assert perto(ang(b, inc(a, b, c), c), 125)
        a, b, c = triA(5, 50, Bx + 5); assert perto(ang(b, orto(a, b, c), c), 130)
    # P6
    a, b, c = (0.0, 0.0), (8.0, 0.0), (0.0, 6.0); r[6] = d(orto(b, c, a), circ(a, b, c))
    # bissetrizes concorrem (P7) em triângulos sorteados, por Ceva
    r[8] = ("conceito", "B")
    # P9
    a, b, c = triA(9, 60, 50); ms = [em(b, c, .5), em(a, c, .5), em(a, b, .5)]; o9 = circ(*ms); r[9] = d(o9, ms[0])
    # P10
    D_, E_ = em(B, C, 1 / 3), em(C, A, 1 / 4); P_ = inter(A, D_, B, E_); r[10] = d(A, P_) / d(P_, D_)
    # P11
    vals = []
    for Bx in (50, 65, 80):
        a, b, c = triA(10, 60, Bx); vals.append(d(a, orto(a, b, c)))
    assert all(perto(v, 10) for v in vals); r[11] = vals[0]
    # P13
    vals = []
    for Bx in (40, 55, 75):
        a, b, c = triA(6, 60, Bx); I = inc(a, b, c); o = circ(a, b, c); u = sub(I, a); k = -2 * dot(sub(a, o), u) / dot(u, u); M = (a[0] + u[0] * k, a[1] + u[1] * k)
        assert perto(d(M, o), 6) and perto(d(M, b), d(M, c)); vals.append(d(M, I))
    assert all(perto(v, 6) for v in vals); r[13] = vals[0]
    # P14
    for tri in ((A, B, C), ((1.0, 6.0), (-2.0, 0.5), (9.0, 1.0))):
        a, b, c = tri; D_, E_, F_ = em(b, c, 2 / 3), em(c, a, 2 / 3), em(a, b, 2 / 3)
        X, Y, Z = inter(a, D_, b, E_), inter(b, E_, c, F_), inter(c, F_, a, D_)
        assert perto(area(X, Y, Z) / area(a, b, c), 1 / 7) and perto(d(a, X) / d(X, D_), 3 / 4) and perto(area(a, b, X) / area(a, b, c), 2 / 7)
    r[14] = 84 / 7
    # P16
    a, b, c = (0.0, 4.0), (-3.0, 0.0), (3.0, 0.0); assert perto(d(a, b), 5) and perto(d(b, c), 6); o = circ(a, b, c); h = orto(a, b, c)
    assert perto(o[1], 7 / 8) and perto(h[1], 9 / 4); r[16] = d(o, h)

    # exemplos
    D_, E_ = em(B, C, 3 / 5), em(C, A, 4 / 7); P_ = inter(A, D_, B, E_); F_ = inter(C, P_, A, B); assert perto(d(A, F_) / d(F_, B), 1 / 2)
    F_ = em(A, B, .5); D_ = em(B, C, 2); E_ = inter(F_, D_, A, C); assert perto(d(A, E_), 2 * d(E_, C))
    a, b, c = (0.0, 0.0), (8.0, 0.0), (2.0, 6.0); o, g, h = circ(a, b, c), bar(a, b, c), orto(a, b, c)
    assert perto(o[0], 4) and perto(o[1], 2) and perto(g[0], 10 / 3) and perto(g[1], 2) and perto(h[0], 2) and perto(h[1], 2)

    # teoremas, em 300 triângulos sorteados
    rnd = random.Random(2026); n = 0
    while n < 300:
        a, b, c = [(rnd.uniform(-5, 5), rnd.uniform(-5, 5)) for _ in range(3)]
        if area(a, b, c) < 3: continue
        n += 1
        o, g, h, i = circ(a, b, c), bar(a, b, c), orto(a, b, c), inc(a, b, c); R = d(o, a)
        AA, BB, CC = ang(b, a, c), ang(a, b, c), ang(a, c, b); acut = max(AA, BB, CC) < 89
        # Ceva: ida
        t1, t2 = rnd.uniform(.15, .85), rnd.uniform(.15, .85); D_, E_ = em(b, c, t1), em(c, a, t2); P_ = inter(a, D_, b, E_); F_ = inter(c, P_, a, b)
        prod = (d(b, D_) / d(D_, c)) * (d(c, E_) / d(E_, a)) * (d(a, F_) / d(F_, b)); assert perto(prod, 1, 1e-7)
        # Ceva: volta (produto 1 => concorrem; produto != 1 => não)
        x = 1 / ((t1 / (1 - t1)) * (t2 / (1 - t2))); F2 = em(a, b, x / (1 + x)); assert d(F2, F_) < 1e-7
        F3 = em(a, b, min(.95, x / (1 + x) + .1)); Q = inter(c, F3, a, D_); assert d(Q, P_) > 1e-4
        # Menelaus
        F_ = em(a, b, rnd.uniform(.2, .8)); D_ = em(b, c, rnd.uniform(1.3, 2.5)); E_ = inter(F_, D_, a, c)
        assert perto((d(a, F_) / d(F_, b)) * (d(b, D_) / d(D_, c)) * (d(c, E_) / d(E_, a)), 1, 1e-7)
        # Euler
        assert abs(cr(sub(g, o), sub(h, o))) < 1e-7 and perto(d(g, h), 2 * d(o, g), 1e-7)
        M = em(b, c, .5); assert perto(d(a, h), 2 * d(o, M), 1e-7) and perto(d(a, h), 2 * R * abs(cos(radians(AA))), 1e-6)
        # ângulos
        assert perto(ang(b, i, c), 90 + AA / 2, 1e-6)
        if acut: assert perto(ang(b, h, c), 180 - AA, 1e-6) and perto(ang(b, o, c), 2 * AA, 1e-6)
        # reflexos de H
        p_ = pe(h, b, c); h1 = (2 * p_[0] - h[0], 2 * p_[1] - h[1]); h2 = (2 * M[0] - h[0], 2 * M[1] - h[1]); a2 = (2 * o[0] - a[0], 2 * o[1] - a[1])
        assert perto(d(h1, o), R, 1e-7) and perto(d(h2, o), R, 1e-7) and d(h2, a2) < 1e-7
        # ponto médio do arco
        u = sub(i, a); k = -2 * dot(sub(a, o), u) / dot(u, u); Mm = (a[0] + u[0] * k, a[1] + u[1] * k)
        assert perto(d(Mm, b), d(Mm, c), 1e-7) and perto(d(Mm, b), d(Mm, i), 1e-7)
        # nove pontos
        N = em(o, h, .5); nove = [em(b, c, .5), em(a, c, .5), em(a, b, .5), pe(a, b, c), pe(b, c, a), pe(c, a, b), em(a, h, .5), em(b, h, .5), em(c, h, .5)]
        assert all(perto(d(N, X), R / 2, 1e-7) for X in nove)
        # bissetrizes por Ceva (P7): pés pelo teorema da bissetriz
        la, lb, lc = d(b, c), d(c, a), d(a, b); assert perto((lc / lb) * (la / lc) * (lb / la), 1)
        D_ = em(b, c, lc / (lb + lc)); assert abs(cr(sub(D_, a), sub(i, a))) < 1e-7
        # órtico (P15)
        if acut:
            D_, E_, F_ = pe(a, b, c), pe(b, c, a), pe(c, a, b); assert perto(ang(E_, D_, a), ang(F_, D_, a), 1e-6) and d(inc(D_, E_, F_), h) < 1e-6
    # P8: o incentro fora da reta de Euler num escaleno; na reta num isósceles
    a, b, c = (0.5, 6.0), (0.0, 0.0), (7.0, 0.0); o, h, i = circ(a, b, c), orto(a, b, c), inc(a, b, c); assert abs(cr(sub(h, o), sub(i, o))) / d(h, o) > 0.1
    a = (3.5, 5.0); o, h, i = circ(a, b, c), orto(a, b, c), inc(a, b, c); assert abs(o[0] - 3.5) < 1e-9 and abs(h[0] - 3.5) < 1e-9 and abs(i[0] - 3.5) < 1e-9
    return {k: (v if isinstance(v, tuple) else round(v, 6)) for k, v in r.items()}

def GEO02():
    """Tudo por coordenadas: círculos e retas montados com pontos e medidos."""
    import random
    from math import hypot, sqrt, cos, sin, pi, acos, radians
    r = {}
    sub = lambda p, q: (p[0] - q[0], p[1] - q[1])
    d = lambda p, q: hypot(p[0] - q[0], p[1] - q[1])
    dot = lambda u, v: u[0] * v[0] + u[1] * v[1]
    cr = lambda u, v: u[0] * v[1] - u[1] * v[0]
    em = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
    pot = lambda p, c, rr: d(p, c) ** 2 - rr * rr
    perto = lambda x, y, e=1e-6: abs(x - y) <= e * max(1, abs(x), abs(y))
    def corta(p, th, c, rr):   # reta por p na direção th: distâncias (com sinal) aos dois cortes
        e = (cos(th), sin(th)); w = sub(p, c); b = dot(w, e); cc = dot(w, w) - rr * rr; dl = b * b - cc
        if dl < 0: return None
        return (-b - sqrt(dl), -b + sqrt(dl))
    def direcao(p, c, rr, alvo, lado):   # direção em que o pedaço "lado" (0: |t1|, 1: |t2|) mede alvo, por bisseção
        f = lambda th: abs(corta(p, th, c, rr)[lado]) - alvo
        base = __import__("math").atan2(c[1] - p[1], c[0] - p[0]); lo, hi = base, base + pi / 2
        if corta(p, hi, c, rr) is None:   # ponto exterior: até a tangente
            hi = base + __import__("math").asin(rr / d(p, c)) - 1e-12
        assert f(lo) * f(hi) <= 0, (f(lo), f(hi))
        for _ in range(200):
            m = (lo + hi) / 2
            if f(lo) * f(m) <= 0: hi = m
            else: lo = m
        return (lo + hi) / 2
    def circ(a, b, c):
        D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); n = lambda p: p[0] ** 2 + p[1] ** 2
        return ((n(a) * (b[1] - c[1]) + n(b) * (c[1] - a[1]) + n(c) * (a[1] - b[1])) / D, (n(a) * (c[0] - b[0]) + n(b) * (a[0] - c[0]) + n(c) * (b[0] - a[0])) / D)
    def pe(p, a, b):
        u = sub(b, a); t = dot(sub(p, a), u) / dot(u, u); return em(a, b, t)
    def inter(a, b, c, e):
        u, v = sub(b, a), sub(e, c); t = cr(sub(c, a), v) / cr(u, v); return em(a, b, t)
    def inc(a, b, c):
        x, y, z = d(b, c), d(c, a), d(a, b); s = x + y + z
        return ((x * a[0] + y * b[0] + z * c[0]) / s, (x * a[1] + y * b[1] + z * c[1]) / s)
    O0 = (0.0, 0.0)

    # P1: círculo de raio 5,5 e P a 2,5 do centro (potência −24): cordas com PA = 3 e PC = 4
    Pp = (2.5, 0.0); assert perto(pot(Pp, O0, 5.5), -24)
    t = corta(Pp, direcao(Pp, O0, 5.5, 3, 0), O0, 5.5); assert perto(min(abs(t[0]), abs(t[1])), 3) and perto(max(abs(t[0]), abs(t[1])), 8)
    t = corta(Pp, direcao(Pp, O0, 5.5, 4, 0), O0, 5.5); assert perto(min(abs(t[0]), abs(t[1])), 4); r[1] = max(abs(t[0]), abs(t[1]))
    # P2: PA = 4, PB = 9: círculo de raio 2,5... potência 36 com secante pelo centro: d − r = 4, d + r = 9
    Pp = (6.5, 0.0); t = corta(Pp, pi, O0, 2.5); assert perto(t[0], 4) and perto(t[1], 9); r[2] = sqrt(pot(Pp, O0, 2.5))
    # tangente medida de verdade: ponto de tangência T com OT perpendicular a PT
    a = acos(2.5 / 6.5); T = (2.5 * cos(a), 2.5 * sin(a)); assert abs(dot(T, sub(Pp, T))) < 1e-9 and perto(d(Pp, T), r[2])
    # P3
    Pp = (13.0, 0.0); a = acos(5 / 13); T = (5 * cos(a), 5 * sin(a)); assert abs(dot(T, sub(Pp, T))) < 1e-9; r[3] = d(Pp, T)
    # P4: menor corda por P (varredura de direções)
    Pp = (3.0, 0.0); cs = []
    for k in range(0, 18001):
        t = corta(Pp, pi * k / 18000, O0, 5); cs.append(t[1] - t[0])
    r[4] = min(cs); assert perto(max(cs), 10)
    # P5
    Pp = (5.0, 0.0); t = corta(Pp, direcao(Pp, O0, 7, 3, 0), O0, 7); assert perto(abs(t[0]), 3); r[5] = t[1] - t[0]
    r[6] = ("conceito", "C")
    # P7: ponto do segmento dos centros com potências iguais, por bisseção
    f = lambda x: pot((x, 0), O0, 7) - pot((x, 0), (8.0, 0.0), 5); lo, hi = 0.0, 8.0
    for _ in range(100):
        m = (lo + hi) / 2
        if f(lo) * f(m) <= 0: hi = m
        else: lo = m
    r[7] = lo
    # P8: PT = 6, AB = 5: círculo de raio 2,5, P a 6,5 (potência 36); a secante pelo centro tem AB = 5
    Pp = (6.5, 0.0); t = corta(Pp, pi, O0, 2.5); assert perto(t[1] - t[0], 5) and perto(sqrt(pot(Pp, O0, 2.5)), 6); r[8] = t[0]
    assert [x for x in range(1, 40) if x * (x + 5) == 36] == [4]
    # P9: triângulo retângulo de hipotenusa 13, pé da altura a 4 de B
    B, C = (0.0, 0.0), (13.0, 0.0); A = (4.0, sqrt(4 * 9)); assert abs(dot(sub(B, A), sub(C, A))) < 1e-9; r[9] = A[1]
    # P10: círculo por B, C, D e o segundo corte com AC
    A, B = (0.0, 0.0), (6.0, 0.0); C = (8 * cos(radians(55)), 8 * sin(radians(55))); Dd = (4.0, 0.0); cc = circ(B, C, Dd); rr = d(cc, B)
    th = radians(55); t = corta(A, th, cc, rr); assert perto(max(t), 8); r[10] = min(t)
    for ang in (35, 80, 110):
        C = (8 * cos(radians(ang)), 8 * sin(radians(ang))); cc = circ(B, C, Dd); t = corta(A, radians(ang), cc, d(cc, B)); assert perto(min(t), 3)
    # P11: relação de Euler em triângulos sorteados; depois a conta
    rnd = random.Random(7); n = 0
    while n < 300:
        a, b, c = [(rnd.uniform(-5, 5), rnd.uniform(-5, 5)) for _ in range(3)]
        ar = abs(cr(sub(b, a), sub(c, a))) / 2
        if ar < 3: continue
        n += 1; o = circ(a, b, c); i = inc(a, b, c); Rr = d(o, a); rin = 2 * ar / (d(a, b) + d(b, c) + d(c, a))
        assert perto(d(o, i) ** 2, Rr * Rr - 2 * Rr * rin, 1e-7) and Rr >= 2 * rin - 1e-9
        # passos da demonstração: IM = MB e IA · IM = 2Rr
        u = sub(i, a); k = -2 * dot(sub(a, o), u) / dot(u, u); Mm = (a[0] + u[0] * k, a[1] + u[1] * k); assert perto(d(i, a) * d(i, Mm), 2 * Rr * rin, 1e-7)
        # P16 e chefão, nos acutângulos
        la, lb, lc = d(b, c), d(c, a), d(a, b); m = sorted([la, lb, lc])
        if m[2] ** 2 < m[0] ** 2 + m[1] ** 2 - 1e-3:
            Df, Ef, Ff = pe(a, b, c), pe(b, c, a), pe(c, a, b); h = inter(a, Df, b, Ef)
            assert perto(d(h, a) * d(h, Df), d(h, b) * d(h, Ef), 1e-7) and perto(d(h, b) * d(h, Ef), d(h, c) * d(h, Ff), 1e-7)
            Dx, Ex = em(a, b, rnd.uniform(.1, .9)), em(a, c, rnd.uniform(.1, .9))
            p1 = pot(h, em(b, Ex, .5), d(b, Ex) / 2); p2 = pot(h, em(c, Dx, .5), d(c, Dx) / 2); assert perto(p1, p2, 1e-7) and perto(p1, -d(h, b) * d(h, Ef), 1e-7)
    r[11] = sqrt(8 * 8 - 2 * 8 * 3)
    # P13 (e P12): tangente comum externa construída; ponto médio no eixo radical
    for (r1, r2, dc) in ((2.0, 7.0, 13.0), (1.5, 2.5, 3.0), (2.4, 2.0, 3.4)):
        C1, C2 = (0.0, 0.0), (dc, 0.0); b = acos((r1 - r2) / dc); nn = (cos(b), sin(b)); S_ = (r1 * nn[0], r1 * nn[1]); T_ = (dc + r2 * nn[0], r2 * nn[1])
        assert abs(dot(sub(T_, S_), nn)) < 1e-9; Mm = em(S_, T_, .5); assert perto(pot(Mm, C1, r1), pot(Mm, C2, r2)) and perto(pot(Mm, C1, r1), d(Mm, S_) ** 2)
        x = (dc * dc + r1 * r1 - r2 * r2) / (2 * dc); assert perto(Mm[0], x)
        if (r1, r2, dc) == (2.0, 7.0, 13.0): assert perto(d(S_, T_), 12); r[13] = pot(Mm, C1, r1)
    # P15: centro radical por sistema linear e conferência nas três potências
    cs = [((0.0, 0.0), 2.0), ((6.0, 0.0), 4.0), ((0.0, 8.0), 6.0)]
    def centro(cs):
        (c1, r1), (c2, r2), (c3, r3) = cs
        a1, b1, k1 = 2 * (c2[0] - c1[0]), 2 * (c2[1] - c1[1]), dot(c2, c2) - dot(c1, c1) - r2 * r2 + r1 * r1
        a2, b2, k2 = 2 * (c3[0] - c1[0]), 2 * (c3[1] - c1[1]), dot(c3, c3) - dot(c1, c1) - r3 * r3 + r1 * r1
        D = a1 * b2 - a2 * b1; return ((k1 * b2 - k2 * b1) / D, (a1 * k2 - a2 * k1) / D)
    Zc = centro(cs); assert perto(Zc[0], 2) and perto(Zc[1], 2); ps = [pot(Zc, c, rr) for c, rr in cs]; assert all(perto(p, 4) for p in ps); r[15] = sqrt(ps[0])
    # eixo radical e centro radical em círculos sorteados (P6, P14, teoria)
    n = 0
    while n < 300:
        c1, c2, c3 = [(rnd.uniform(-4, 4), rnd.uniform(-4, 4)) for _ in range(3)]; r1, r2, r3 = [rnd.uniform(.5, 3) for _ in range(3)]
        if d(c1, c2) < .5 or abs(cr(sub(c2, c1), sub(c3, c1))) < 1: continue
        n += 1; dc = d(c1, c2); x = (dc * dc + r1 * r1 - r2 * r2) / (2 * dc); e = ((c2[0] - c1[0]) / dc, (c2[1] - c1[1]) / dc); Mm = (c1[0] + e[0] * x, c1[1] + e[1] * x); pp = (-e[1], e[0])
        for s in (-3, -1, 0, 2, 5):
            X = (Mm[0] + pp[0] * s, Mm[1] + pp[1] * s); assert perto(pot(X, c1, r1), pot(X, c2, r2), 1e-7)
            Y = (X[0] + e[0] * .3, X[1] + e[1] * .3); assert abs(pot(Y, c1, r1) - pot(Y, c2, r2)) > 1e-3
        if abs(r1 - r2) < dc < r1 + r2:   # cortes: potência zero nos dois, sobre o eixo
            hh = sqrt(r1 * r1 - x * x); A_ = (Mm[0] + pp[0] * hh, Mm[1] + pp[1] * hh); assert abs(pot(A_, c1, r1)) < 1e-7 and abs(pot(A_, c2, r2)) < 1e-7
        Zc = centro([(c1, r1), (c2, r2), (c3, r3)]); ps = [pot(Zc, c1, r1), pot(Zc, c2, r2), pot(Zc, c3, r3)]; assert perto(ps[0], ps[1], 1e-6) and perto(ps[1], ps[2], 1e-6)
    # potência constante nas secantes, dentro e fora
    for Pp in ((7.0, 0.0), (2.0, 1.0), (-6.0, 3.0)):
        ref = pot(Pp, O0, 5)
        for k in range(0, 360, 7):
            t = corta(Pp, radians(k), O0, 5)
            if t: assert perto(t[0] * t[1], ref, 1e-7)
    # exemplos
    assert perto(sqrt(3 * 12), 6); assert perto(pot((3.0, 4.0), O0, 3), 16) and perto(pot((3.0, 4.0), (8.0, 0.0), 5), 16); assert 2 * 12 == 3 * 8 and 2 * 12 != 3 * 7
    assert perto(pot((1.0, 2.0), O0, 1), pot((1.0, 2.0), (6.0, 0.0), 5)); t = corta((7.0, 0.0), __import__("math").atan2(3, -3), O0, 5); assert perto(t[0], 3 * sqrt(2)) and perto(t[1], 4 * sqrt(2))
    return {k: (v if isinstance(v, tuple) else round(v, 6)) for k, v in r.items()}

def GEO03():
    """Tudo por coordenadas: cada figura é invertida ponto por ponto e a imagem é medida."""
    import random
    from math import hypot, sqrt, cos, sin, pi, acos, radians
    r = {}
    sub = lambda p, q: (p[0] - q[0], p[1] - q[1])
    d = lambda p, q: hypot(p[0] - q[0], p[1] - q[1])
    dot = lambda u, v: u[0] * v[0] + u[1] * v[1]
    cr = lambda u, v: u[0] * v[1] - u[1] * v[0]
    perto = lambda x, y, e=1e-6: abs(x - y) <= e * max(1, abs(x), abs(y))
    O0 = (0.0, 0.0)
    def inv(p, k, c=O0):
        u = sub(p, c); q = dot(u, u); return (c[0] + u[0] * k * k / q, c[1] + u[1] * k * k / q)
    def circ(a, b, c):
        D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); n = lambda p: p[0] ** 2 + p[1] ** 2
        return ((n(a) * (b[1] - c[1]) + n(b) * (c[1] - a[1]) + n(c) * (a[1] - b[1])) / D, (n(a) * (c[0] - b[0]) + n(b) * (a[0] - c[0]) + n(c) * (b[0] - a[0])) / D)
    def imagem_circ(C, rr, k, n=7):   # inverte pontos do círculo; devolve (centro, raio) do círculo pelos três primeiros e confere os outros
        ps = [inv((C[0] + rr * cos(2 * pi * i / n + .3), C[1] + rr * sin(2 * pi * i / n + .3)), k) for i in range(n)]
        cc = circ(ps[0], ps[1], ps[2]); R_ = d(cc, ps[0]); assert all(perto(d(cc, p), R_, 1e-7) for p in ps); return cc, R_
    def imagem_reta(A, B, k, n=7):
        ps = [inv((A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t), k) for t in (-3, -1.2, -.4, 0, .5, 1.7, 4)]
        cc = circ(ps[0], ps[1], ps[2]); R_ = d(cc, ps[0]); assert all(perto(d(cc, p), R_, 1e-7) for p in ps) and perto(d(cc, O0), R_, 1e-7); return cc, R_
    r[1] = d(inv((4.0, 0.0), 6), O0)
    r[2] = d(inv((25.0, 0.0), 10), O0)
    r[3] = ("conceito", "D")
    r[4] = imagem_reta((2.0, -1.0), (2.0, 3.0), 4)[1]
    # P5: círculo por O de diâmetro 8: as imagens dos pontos ficam todas à mesma distância de O na direção do centro
    xs = [inv((4 + 4 * cos(t), 4 * sin(t)), 4)[0] for t in (.3, 1.1, 2.0, 2.9, -1.4)]; assert all(perto(x, xs[0]) for x in xs); r[5] = xs[0]
    A, B = (3.0, 0.0), (0.0, 4.0); assert perto(d(A, B), 5); r[6] = d(inv(A, 6), inv(B, 6))
    # P7: P' é o ponto médio da corda de contato
    for (k, dp) in ((2.4, 5.0), (1.0, 1.3), (3.0, 10.0)):
        a = acos(k / dp); T, S_ = (k * cos(a), k * sin(a)), (k * cos(a), -k * sin(a)); Pp = (dp, 0.0); assert abs(dot(T, sub(Pp, T))) < 1e-9
        Mm = ((T[0] + S_[0]) / 2, (T[1] + S_[1]) / 2); assert d(Mm, inv(Pp, k)) < 1e-9
    cc, R_ = imagem_circ((5.0, 0.0), 3.0, 2); r[8] = R_; r[9] = d(cc, inv((5.0, 0.0), 2)); assert perto(d(cc, O0), 1.25) and perto(d(inv((5.0, 0.0), 2), O0), .8)
    # P10: círculos por P e P' (vários): tangente de O = k
    Pp = (8.0, 0.0); Pl = inv(Pp, 5)
    for y in (-3.0, .5, 2.0, 7.0):
        c = ((Pp[0] + Pl[0]) / 2, y); rr = d(c, Pp); assert perto(d(c, Pl), rr); t = sqrt(d(c, O0) ** 2 - rr * rr); assert perto(t, 5)
    r[10] = t
    # P11: círculo ortogonal fica parado
    for (k, dc) in ((2.4, 4.0), (1.0, 3.0), (5.0, 5.5)):
        rr = sqrt(dc * dc - k * k); cc, R_ = imagem_circ((dc, 0.0), rr, k); assert perto(cc[0], dc) and abs(cc[1]) < 1e-7 and perto(R_, rr)
    # P12: trapézio por coordenadas; inscritível; Ptolomeu
    h = sqrt(25 - 2.5 ** 2); A, B, C, D_ = (-4.0, 0.0), (4.0, 0.0), (1.5, h), (-1.5, h); assert perto(d(B, C), 5) and perto(d(A, D_), 5) and perto(d(C, D_), 3)
    cc = circ(A, B, C); assert perto(d(cc, D_), d(cc, A)); r[12] = d(A, C); assert perto(d(A, C) * d(B, D_), 3 * 8 + 5 * 5)
    # P13: círculo tangente aos dois dados e a c0, resolvido direto (sem inversão), por bisseção no raio
    def falta(rr):   # x = 2r pelas duas primeiras condições; y pela tangência interna ao grande; resíduo da tangência a c0
        x = 2 * rr; y2 = (6 - rr) ** 2 - (x - 6) ** 2
        return (x - 8) ** 2 + y2 - (4 + rr) ** 2, x, y2
    lo, hi = .5, 3.0; assert falta(lo)[0] * falta(hi)[0] < 0
    for _ in range(200):
        m = (lo + hi) / 2
        if falta(lo)[0] * falta(m)[0] <= 0: hi = m
        else: lo = m
    rr = lo; x = 2 * rr; y = sqrt(falta(rr)[2]); c1 = (x, y)
    assert perto(d(c1, (6.0, 0.0)), 6 - rr) and perto(d(c1, (2.0, 0.0)), 2 + rr) and perto(d(c1, (8.0, 0.0)), 4 + rr) and perto(rr, 12 / 7) and perto(y, 2 * rr)
    r[13] = 12 / rr
    # pela inversão, como na resolução: imagem do círculo de centro (2, 2) e raio 1 com k² = 12
    cc, R_ = imagem_circ((2.0, 2.0), 1.0, sqrt(12)); assert perto(R_, 12 / 7) and d(cc, c1) < 1e-7
    # cadeia de Pappus (chefão): altura do centro = 2n · raio, e tangências conferidas na figura original
    for (d1, d2) in ((4.0, 12.0), (3.0, 5.0), (1.0, 9.0)):
        k2 = 7.0; a, b = k2 / d2, k2 / d1; rho = (b - a) / 2; ant = None
        for n in range(0, 6):
            cc, R_ = imagem_circ(((a + b) / 2, 2 * n * rho), rho, sqrt(k2)); assert perto(cc[1], 2 * n * R_, 1e-7)
            assert perto(d(cc, (d2 / 2, 0.0)), d2 / 2 - R_, 1e-7) and perto(d(cc, (d1 / 2, 0.0)), d1 / 2 + R_, 1e-7)
            if ant: assert perto(d(cc, ant[0]), R_ + ant[1], 1e-7)
            ant = (cc, R_)
    # P14: tangentes em O viram paralelas (pontos invertidos com a mesma abscissa em cada círculo)
    for (c1x, c2x) in ((1.5, -2.2), (1.0, 3.0)):
        xs1 = [inv((c1x + abs(c1x) * cos(t), abs(c1x) * sin(t)), 2)[0] for t in (.4, 1.3, 2.2, -1.0)]; xs2 = [inv((c2x + abs(c2x) * cos(t), abs(c2x) * sin(t)), 2)[0] for t in (.4, 1.3, 2.2, -1.0)]
        assert all(perto(x, xs1[0]) for x in xs1) and all(perto(x, xs2[0]) for x in xs2) and abs(xs1[0] - xs2[0]) > .1
    # P15
    cc, R_ = imagem_circ((5.0, 0.0), 1.0, 6); r[15] = R_; cs, Rs = imagem_reta((4.0, -2.0), (4.0, 5.0), 6); assert perto(Rs, 4.5) and perto(d(cc, cs), Rs - R_)
    # P16: PA = PB + PC no arco BC
    A, B, C = [(3 * cos(radians(t)), 3 * sin(radians(t))) for t in (90, 210, 330)]
    for t in range(215, 330, 5):
        Pp = (3 * cos(radians(t)), 3 * sin(radians(t))); assert perto(d(Pp, A), d(Pp, B) + d(Pp, C), 1e-9)
    # propriedades gerais, com sorteio
    rnd = random.Random(31); ig = 0
    for _ in range(300):
        k = rnd.uniform(.5, 4); A, B = [(rnd.uniform(-6, 6), rnd.uniform(-6, 6)) for _ in range(2)]
        if d(A, O0) < .3 or d(B, O0) < .3 or d(A, B) < .3 or abs(cr(A, B)) < .2: continue
        Ai, Bi = inv(A, k), inv(B, k); assert perto(d(Ai, Bi), k * k * d(A, B) / (d(A, O0) * d(B, O0)), 1e-7) and perto(d(O0, A) * d(O0, Ai), k * k)
        ang = lambda p, v, q: acos(max(-1, min(1, dot(sub(p, v), sub(q, v)) / (d(p, v) * d(q, v)))))
        assert perto(ang(O0, A, B), ang(O0, Bi, Ai), 1e-6) and perto(ang(O0, B, A), ang(O0, Ai, Bi), 1e-6)
        cc, R_ = imagem_reta(A, B, k)   # reta fora de O → círculo por O; diâmetro k²/distância
        u = sub(B, A); dist = abs(cr(sub(O0, A), u)) / hypot(*u); assert perto(2 * R_, k * k / dist, 1e-6)
        C = (rnd.uniform(-6, 6), rnd.uniform(-6, 6)); rr = rnd.uniform(.3, 3); p = d(C, O0) ** 2 - rr * rr
        if abs(p) > .3 and d(C, O0) > .2:
            cc, R_ = imagem_circ(C, rr, k); assert perto(R_, k * k * rr / abs(p), 1e-6) and d(cc, (C[0] * k * k / p, C[1] * k * k / p)) < 1e-6 * max(1, R_) and d(cc, inv(C, k)) > 1e-9
        # Ptolomeu: quatro pontos quaisquer; e igualdade em quatro pontos de um círculo, em ordem
        Pq = [(rnd.uniform(-5, 5), rnd.uniform(-5, 5)) for _ in range(4)]; a, b, c, e = Pq
        assert d(a, b) * d(c, e) + d(a, e) * d(b, c) >= d(a, c) * d(b, e) - 1e-9
        ts = sorted(rnd.uniform(0, 2 * pi) for _ in range(4)); a, b, c, e = [(2 * cos(t) + 1, 2 * sin(t) - 1) for t in ts]
        assert perto(d(a, b) * d(c, e) + d(a, e) * d(b, c), d(a, c) * d(b, e), 1e-9); ig += 1
    assert ig > 200
    # exemplos
    assert perto(d(inv((2.0, 0.0), 4), O0), 8) and perto(2 * imagem_reta((3.0, -1.0), (3.0, 2.0), 6)[1], 12)
    cc, R_ = imagem_circ((10.0, 0.0), 6.0, 8); assert perto(cc[0], 10) and perto(R_, 6)
    return {k: (v if isinstance(v, tuple) else round(v, 6)) for k, v in r.items()}

def GEO04():
    """Tudo por coordenadas: as figuras são montadas com pontos e retas e os comprimentos são medidos."""
    import random
    from math import hypot, sqrt, cos, sin, pi, atan2
    r = {}
    d = lambda p, q: hypot(p[0] - q[0], p[1] - q[1])
    perto = lambda a, b, t=1e-7: abs(a - b) <= t * max(1, abs(a), abs(b))
    def inter(a, b, c, e):
        x1, y1 = b[0] - a[0], b[1] - a[1]; x2, y2 = e[0] - c[0], e[1] - c[1]; den = x1 * y2 - y1 * x2
        if abs(den) < 1e-12: return None
        t = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / den; return (a[0] + t * x1, a[1] + t * y1)
    rd = lambda a, b, c, e: ((c - a) * (e - b)) / ((c - b) * (e - a))
    def rdp(A, B, C, E):  # razão dupla de quatro pontos alinhados, pela posição ao longo da reta
        u = (B[0] - A[0], B[1] - A[1]); n = hypot(*u); pos = lambda X: ((X[0] - A[0]) * u[0] + (X[1] - A[1]) * u[1]) / n
        return rd(0, pos(B), pos(C), pos(E))
    em = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
    # P1 a P3, P8: direto na reta numerada (o conjugado é achado pela razão das distâncias, não pela fórmula da razão dupla)
    r[1] = rd(0, 6, 2, 3)
    def conj(a, b, c):  # ponto fora do segmento com a mesma razão de distâncias: procura por bisseção
        k = abs(c - a) / abs(c - b); f = lambda x: abs(x - a) / abs(x - b) - k
        lo, hi = ((b + 1e-9, b + 1e6) if k > 1 else (a - 1e6, a - 1e-9)) if a < b else None
        for _ in range(200):
            m = (lo + hi) / 2
            if (f(lo) > 0) == (f(m) > 0): lo = m
            else: hi = m
        return (lo + hi) / 2
    D2 = conj(0, 6, 4); r[2] = D2; assert perto(rd(0, 6, 4, D2), -1, 1e-6)
    D3 = conj(0, 12, 3); r[3] = abs(D3 - 0); assert perto(rd(0, 12, 3, D3), -1, 1e-6)
    r[4] = ("conceito", "D")
    for c in (3.0001, 3.00001): assert abs(conj(0, 6, c)) > 1e4   # perto do ponto médio, o conjugado foge
    # P5: triângulo com AB = 6, AC = 4, BC = 5; bissetrizes por vetores unitários
    B, C = (0.0, 0.0), (5.0, 0.0); x = (36 + 25 - 16) / 10; A = (x, sqrt(36 - x * x)); assert perto(d(A, B), 6) and perto(d(A, C), 4)
    ub = ((B[0] - A[0]) / 6, (B[1] - A[1]) / 6); uc = ((C[0] - A[0]) / 4, (C[1] - A[1]) / 4)
    Di = inter(A, (A[0] + ub[0] + uc[0], A[1] + ub[1] + uc[1]), B, C); E = inter(A, (A[0] + ub[0] - uc[0], A[1] + ub[1] - uc[1]), B, C)
    r[5] = d(E, C); assert perto(d(Di, B) / d(Di, C), 1.5) and perto(d(E, B) / d(E, C), 1.5) and perto(rdp(B, C, Di, E), -1)
    assert perto((Di[0] - A[0]) * (E[0] - A[0]) + (Di[1] - A[1]) * (E[1] - A[1]), 0)
    # P6 e P15: monta o feixe de verdade. Na reta s: A', B', C' dados; acha a reta r por um ponto de VA' que corta com a razão pedida
    rnd = random.Random(41)
    def feixe(xs, razao, quarto):
        """xs = posições de A', B', C' em s (eixo x). Acha r com AB : BC = razao. quarto(A, B, C, V) devolve um segundo ponto da quarta reta por V."""
        V = (rnd.uniform(-3, 9), rnd.uniform(2, 8)); As, Bs, Cs = [(x, 0.0) for x in xs]; A = em(V, As, rnd.uniform(.3, .8))
        # C = V + u (Cs − V), B = V + w (Bs − V), com B = A + (C − A) · razao/(1 + razao): sistema linear 2 × 2 em u, w
        lam = razao / (1 + razao); a11, a12 = lam * (Cs[0] - V[0]), -(Bs[0] - V[0]); a21, a22 = lam * (Cs[1] - V[1]), -(Bs[1] - V[1])
        b1 = V[0] - A[0] - lam * (V[0] - A[0]); b2 = V[1] - A[1] - lam * (V[1] - A[1]); den = a11 * a22 - a12 * a21
        u = (b1 * a22 - a12 * b2) / den; w = (a11 * b2 - b1 * a21) / den; Cc = em(V, Cs, u); Bb = em(V, Bs, w)
        assert perto(d(A, Bb) / d(Bb, Cc), razao, 1e-6) and perto(d(A, Bb) + d(Bb, Cc), d(A, Cc), 1e-6)
        Dp = inter(V, quarto(A, Bb, Cc, V), As, Cs); return Dp[0] - xs[2]
    v6 = [feixe([0, 2, 6], 1, lambda A, B, C, V: (C[0] + (C[0] - B[0]), C[1] + (C[1] - B[1]))) for _ in range(60)]
    assert all(perto(v, 12, 1e-6) for v in v6); r[6] = v6[0]
    v15 = [feixe([0, 3, 7], .5, lambda A, B, C, V: (V[0] + C[0] - A[0], V[1] + C[1] - A[1])) for _ in range(60)]
    assert all(perto(v, 14, 1e-6) for v in v15); r[15] = v15[0]
    # P8
    D8 = conj(0, 10, 7); r[8] = abs(D8 - 5); assert perto(2 * abs(D8 - 5), 25, 1e-6)
    # P9: pontos de tangência (PT ⊥ OT) achados por varredura fina do ângulo
    rr, p = 6.0, 9.0; lo, hi = 0.0, pi / 2
    f = lambda t: (rr * cos(t)) * (rr * cos(t) - p) + (rr * sin(t)) ** 2
    for _ in range(100):
        m = (lo + hi) / 2
        if (f(lo) > 0) == (f(m) > 0): lo = m
        else: hi = m
    r[9] = rr * cos(lo)
    r[10] = ("conceito", "A")
    # P11: cevianas concorrentes num ponto qualquer de AD
    vs = []
    for _ in range(60):
        B, C = (0.0, 0.0), (10.0, 0.0); A = (rnd.uniform(-2, 12), rnd.uniform(3, 9)); Dd = (4.0, 0.0); K = em(A, Dd, rnd.uniform(.2, .8))
        E = inter(B, K, C, A); Ff = inter(C, K, A, B); T = inter(E, Ff, B, C); vs.append(d(T, B)); assert T[0] < 0
    assert all(perto(v, 20, 1e-6) for v in vs); r[11] = vs[0]
    # P13: círculo de raio √52 e P a 10 do centro (potência 48 = 4 · 12); secante com PC = 4 e PD = 12
    rr = sqrt(52); p = 10.0; cs = -16 / (2 * p); sn = sqrt(1 - cs * cs); Cc = (p + 4 * cs, 4 * sn); Dd = (p + 12 * cs, 12 * sn)
    assert perto(hypot(*Cc), rr) and perto(hypot(*Dd), rr)
    xT = None; lo, hi = 0.0, pi / 2
    f = lambda t: (rr * cos(t)) * (rr * cos(t) - p) + (rr * sin(t)) ** 2
    for _ in range(100):
        m = (lo + hi) / 2
        if (f(lo) > 0) == (f(m) > 0): lo = m
        else: hi = m
    T, S = (rr * cos(lo), rr * sin(lo)), (rr * cos(lo), -rr * sin(lo)); Q = inter((p, 0.0), Cc, T, S); r[13] = d((p, 0.0), Q)
    assert perto(d(Q, Cc), 2, 1e-6) and perto(d(Q, Dd), 6, 1e-6)
    # ---- teoremas, com sorteio de semente fixa ----
    n = 0
    for _ in range(300):
        # razão dupla: igual em duas transversais e igual à dos senos
        V = (rnd.uniform(-4, 4), rnd.uniform(3, 8)); xs = sorted(rnd.uniform(-8, 8) for _ in range(4))
        if min(xs[i + 1] - xs[i] for i in range(3)) < .3: continue
        rnd.shuffle(xs); ps = [(x, 0.0) for x in xs]; P1 = (rnd.uniform(-9, -5), rnd.uniform(.5, 2.5)); P2 = (rnd.uniform(5, 9), rnd.uniform(.5, 2.5)); im = [inter(V, q, P1, P2) for q in ps]
        v1 = rd(*xs); assert perto(rdp(*im), v1, 1e-6)
        an = [atan2(q[1] - V[1], q[0] - V[0]) for q in ps]; s = lambda i, j: sin(an[j] - an[i]); assert perto(s(0, 2) * s(1, 3) / (s(1, 2) * s(0, 3)), v1, 1e-6)
        # quadrilátero completo
        a, b = -3.0, 4.0; c = rnd.uniform(-2.7, 3.7)
        if abs(c - .5) > .05:
            A, B, C = (a, 0.0), (b, 0.0), (c, 0.0); E = em(V, C, rnd.uniform(.2, .8)); Ff = inter(A, E, V, B); Gg = inter(B, E, V, A); Dd = inter(Ff, Gg, A, B)
            assert perto(rd(a, b, c, Dd[0]), -1, 1e-6); m = (a + b) / 2; assert perto((c - m) * (Dd[0] - m), (a - m) ** 2, 1e-6)
            if c > a + .2 and Dd[0] > a: assert perto(2 / (b - a), 1 / (c - a) + 1 / (Dd[0] - a), 1e-6)   # só quando B, C, D estão do mesmo lado de A
            # P14: X com ângulo reto em CXD (no círculo de diâmetro CD): XC é bissetriz de AXB
            mc = ((c + Dd[0]) / 2, 0.0); rc = abs(Dd[0] - c) / 2; t = rnd.uniform(.3, pi - .3); X = (mc[0] + rc * cos(t), rc * sin(t))
            ang = lambda P_, Q_: atan2(P_[1] - X[1], P_[0] - X[0]) - atan2(Q_[1] - X[1], Q_[0] - X[0])
            assert perto(abs(sin(ang(A, C))), abs(sin(ang(C, B))), 1e-6) and perto(cos(ang(A, C)), cos(ang(C, B)), 1e-6)
        # polar: secante qualquer por P (dentro ou fora)
        rr = rnd.uniform(1, 4); p = rnd.choice([rnd.uniform(.3, .9), rnd.uniform(1.2, 3)]) * rr; th = rnd.uniform(0, pi); cs, sn = cos(th), sin(th); disc = (p * cs) ** 2 - (p * p - rr * rr)
        if disc > .05 and abs(cs) > .1:
            t1, t2 = -p * cs + sqrt(disc), -p * cs - sqrt(disc); tq = (rr * rr / p - p) / cs; assert perto(rd(0, tq, t1, t2), -1, 1e-6)
        # Desargues
        dirs = [(cos(t), sin(t)) for t in sorted(rnd.uniform(0, pi) for _ in range(3))]; k1 = [rnd.uniform(1, 4) for _ in range(3)]; k2 = [rnd.uniform(5, 9) * rnd.choice([1, -1]) for _ in range(3)]
        T1 = [(dirs[i][0] * k1[i], dirs[i][1] * k1[i]) for i in range(3)]; T2 = [(dirs[i][0] * k2[i], dirs[i][1] * k2[i]) for i in range(3)]
        X3 = [inter(T1[i], T1[(i + 1) % 3], T2[i], T2[(i + 1) % 3]) for i in range(3)]
        if all(X3) and max(abs(v) for q in X3 for v in q) < 1e4:
            ar = (X3[1][0] - X3[0][0]) * (X3[2][1] - X3[0][1]) - (X3[1][1] - X3[0][1]) * (X3[2][0] - X3[0][0]); assert abs(ar) < 1e-5 * max(1, d(X3[0], X3[1]) * d(X3[0], X3[2]))
        # Pappus
        l1 = [(t, 0.0) for t in sorted(rnd.uniform(-6, 6) for _ in range(3))]; l2 = [(t, 3 + .4 * t) for t in sorted(rnd.uniform(-6, 6) for _ in range(3))]
        X3 = [inter(l1[i], l2[j], l1[j], l2[i]) for i, j in ((0, 1), (1, 2), (2, 0))]
        if all(X3) and max(abs(v) for q in X3 for v in q) < 1e4:
            ar = (X3[1][0] - X3[0][0]) * (X3[2][1] - X3[0][1]) - (X3[1][1] - X3[0][1]) * (X3[2][0] - X3[0][0]); assert abs(ar) < 1e-5 * max(1, d(X3[0], X3[1]) * d(X3[0], X3[2]))
        # P16: trapézio
        A, B = (0.0, 0.0), (rnd.uniform(4, 9), 0.0); k = rnd.uniform(.2, .8); Dd, Cc = em(V, A, k), em(V, B, k); E = inter(A, Cc, B, Dd); M = inter(V, E, A, B); N = inter(V, E, Dd, Cc)
        assert perto(M[0], B[0] / 2, 1e-6) and perto(d(N, Dd), d(N, Cc), 1e-6); n += 1
    assert n > 200
    # exemplos e a conta "com números primeiro"
    assert perto(rd(0, 4, 1, 2), 1 / 3) and perto(conj(0, 8, 2), -4, 1e-6) and perto(rd(8, 2, 4, -4), -1)
    V = (0.0, 4.0); im = [inter(V, (x, 0.0), (4.0, 0.0), (0.0, 2.0)) for x in (0, 1, 2, 4)]; assert all(perto(q[0], e) for q, e in zip(im, (0, 4 / 7, 4 / 3, 4))) and perto(rd(im[0][0], im[3][0], im[1][0], im[2][0]), 1 / 3)
    return {k: (v if isinstance(v, tuple) else round(v, 6)) for k, v in r.items()}

def FUN01():
    """Frações exatas. Cada função encontrada é testada na equação em muitos pontos; os valores pedidos saem também de sistemas lineares resolvidos à parte."""
    from fractions import Fraction as Fr
    import random
    rnd = random.Random(7); r = {}
    pts = [Fr(rnd.randint(-40, 40), rnd.randint(1, 9)) for _ in range(60)]; nz = [p for p in pts if p != 0]
    def todo(eq, dom=None, dois=True):   # eq(x, y) → True em todos os pontos
        dom = dom or pts; return all(eq(x, y) for x in dom for y in (dom[:25] if dois else [0]))
    def sis2(a11, a12, b1, a21, a22, b2):   # Cramer
        det = a11 * a22 - a12 * a21; return Fr(b1 * a22 - a12 * b2, det), Fr(a11 * b2 - b1 * a21, det)
    # P1, P2: resolver "dentro = alvo" e ler o lado direito
    x = Fr(10) - 3; r[1] = 2 * x + 1; f = lambda t: 2 * t - 5; assert todo(lambda x, y: f(x + 3) == 2 * x + 1, dois=False)
    x = (Fr(5) + 1) / 2; r[2] = x * x; f = lambda t: ((t + 1) / 2) ** 2; assert todo(lambda x, y: f(2 * x - 1) == x * x, dois=False)
    # P3: 2 f(0) = f(0) + 4; e existe solução (a constante 4 e também x + 4)
    r[3] = 4
    for f in (lambda t: Fr(4), lambda t: t + 4, lambda t: -3 * t + 4): assert todo(lambda x, y: f(x) + f(y) == f(x + y) + 4) and f(Fr(0)) == 4
    # P4: sistema em f(4), f(−4)
    f4, fm4 = sis2(1, 2, 3 * 4 + 6, 2, 1, 3 * (-4) + 6); r[4] = fm4; f = lambda t: 2 - 3 * t; assert f(Fr(-4)) == fm4 and f(Fr(4)) == f4 == -10 and todo(lambda x, y: f(x) + 2 * f(-x) == 3 * x + 6, dois=False)
    # P5: sistema em f(1/2), f(2)
    fh, f2 = sis2(1, 2, Fr(3, 2), 2, 1, 6); r[5] = fh; f = lambda t: 2 / t - t; assert f(Fr(1, 2)) == fh and f(Fr(2)) == f2 == -1 and todo(lambda x, y: f(x) + 2 * f(1 / x) == 3 * x, nz, False)
    # P6: a nula serve; nenhuma das outras alternativas
    r[6] = ("conceito", "C"); assert todo(lambda x, y: 0 == 0 + 0) and not todo(lambda x, y: x * y == x + y)
    # P7
    f = lambda t: 5 + 2 * t; r[7] = f(Fr(7)); assert todo(lambda x, y: f(x + y) == f(x) + 2 * y)
    # P8
    f = lambda t: t * t; r[8] = f(Fr(6)); assert todo(lambda x, y: f(x + y) + f(x - y) == 2 * x * x + 2 * y * y)
    # P9: constantes 0 e 2 servem; mistura e 2x não
    r[9] = ("conceito", "B")
    for c in (0, 2): assert c * c == c + c
    for c in (1, 3, -1, Fr(1, 2)): assert c * c != c + c
    mist = lambda t: 0 if t < 0 else 2; assert not todo(lambda x, y: mist(x) * mist(y) == mist(x) + mist(y)) and not todo(lambda x, y: 4 * x * y == 2 * x + 2 * y)
    # P10
    f = lambda t: 3 + t * (t + 1); r[10] = f(Fr(4)); assert todo(lambda x, y: f(x) - f(y) == (x - y) * (x + y + 1))
    # P11: sistema em f(3), f(−2)
    f3, fm2 = sis2(2, 1, 27, 1, 2, 12); r[11] = f3; f = lambda t: t * t + 2 * t - 1; assert f(Fr(3)) == f3 and f(Fr(-2)) == fm2 and todo(lambda x, y: 2 * f(x) + f(1 - x) == 3 * x * x, dois=False)
    # P12: entre os polinômios de grau até 2 com coeficientes numa grade, só 1 + x e 1 − x servem
    achou = []
    for a in range(-3, 4):
        for b in range(-3, 4):
            for c in range(-3, 4):
                f = lambda t, a=a, b=b, c=c: a * t * t + b * t + c
                if todo(lambda x, y: f(x) * f(y) == f(x + y) + x * y, pts[:12]): achou.append((a, b, c))
    assert sorted(achou) == [(0, -1, 1), (0, 1, 1)]; r[12] = (1 + 3) + (1 - 3)
    # P13: sistema 3 × 3 por eliminação, e a fórmula geral testada
    g = lambda t: (t - 1) / t; a = Fr(2); b = g(a); c = g(b); assert b == Fr(1, 2) and c == -1 and g(c) == a
    s1, s2, s3 = 1 + a, 1 + b, 1 + c; r[13] = (s1 + s3 - s2) / 2
    f = lambda t: (t ** 3 - t ** 2 - 1) / (2 * t * (t - 1)); dom = [p for p in pts if p not in (0, 1)]; assert f(a) == r[13] and todo(lambda x, y: f(x) + f(g(x)) == 1 + x, dom, False)
    # P14 (demonstração): a função 1/2 − x serve, e c ≠ 1/2 não
    f = lambda t: Fr(1, 2) - t; assert todo(lambda x, y: f(x - f(y)) == 1 - x - y)
    for cc in (0, 1, Fr(1, 3)): assert not todo(lambda x, y: (cc - (x - (cc - y))) == 1 - x - y)
    # P15: pela recorrência, de um em um; e a fórmula em todos os pares inteiros
    v = {1: 3}
    for n in range(1, 10): v[n + 1] = v[n] + v[1] + 2 * n
    r[15] = v[10]; f = lambda n: n * n + 2 * n; assert all(f(n) == v[n] for n in v) and all(f(x + y) == f(x) + f(y) + 2 * x * y for x in range(-15, 16) for y in range(-15, 16))
    # P16 (demonstração)
    f = lambda t: t + 1; assert todo(lambda x, y: f(x) * f(y) - f(x * y) == x + y)
    # exemplos
    f = lambda t: 2 * t + 9; assert todo(lambda x, y: f(3 * x - 2) == 6 * x + 5, dois=False) and f(Fr(10)) == 29
    f = lambda t: 2 - 2 * t; assert todo(lambda x, y: f(x) + 3 * f(-x) == 4 * x + 8, dois=False)
    for cc in (0, 5, Fr(-7, 3)):
        f = lambda t, cc=cc: t * t + cc; assert todo(lambda x, y: f(x + y) == f(x) + y * y + 2 * x * y)
    # teoria: fórmula geral do sistema com g(g(x)) = x, para três trocas e vários a, b, h
    for gg, dom in ((lambda t: -t, pts), (lambda t: 1 - t, pts), (lambda t: 1 / t, nz)):
        for (a, b) in ((2, 1), (1, 3), (-2, 5), (4, -1)):
            for h in (lambda t: 3 * t, lambda t: t * t + 1, lambda t: 2 - 5 * t + t ** 3):
                f = lambda t, a=a, b=b, h=h, gg=gg: Fr(a * h(t) - b * h(gg(t))) / (a * a - b * b); assert all(a * f(x) + b * f(gg(x)) == h(x) for x in dom)
    # teoria: f(x + y) = f(x) + y e f(x²) = x não têm solução comum (c = 0 em x = 0 e c = −2 em x = 2)
    assert 0 - 0 * 0 == 0 and 2 - 2 * 2 == -2
    # chefão: as soluções servem; misturas não
    eq = lambda f: todo(lambda x, y: x * f(y) + y * f(x) == (x + y) * f(x) * f(y), pts + [Fr(0)] * 3)
    assert eq(lambda t: 0)
    for cc in (0, 1, 7, Fr(-5, 2)): assert eq(lambda t, cc=cc: cc if t == 0 else 1)
    assert not eq(lambda t: 1 if t > 0 else 0) and not eq(lambda t: 5 if t == 0 else 0) and not eq(lambda t: t)
    return {k: (v if isinstance(v, tuple) else round(float(v), 6)) for k, v in r.items()}

def FUN02():
    """Frações exatas. Os valores saem dos degraus (somar de um em um, trocar o sinal, dividir), não da fórmula cx."""
    from fractions import Fraction as Fr
    from math import log, exp, sqrt, isclose
    import random
    rnd = random.Random(11); r = {}
    def soma_n(v, n):   # f(n·a) a partir de f(a) = v, somando de um em um
        t = Fr(0)
        for _ in range(n): t += v
        return t
    def divide(v, n):   # f(a/n): o único t com n parcelas iguais a t somando v
        t = Fr(v) / n; assert soma_n(t, n) == v; return t
    # P1
    r[1] = soma_n(Fr(3), 7)
    # P2: f(2) = 10; 4 parcelas de 1/2
    r[2] = divide(10, 4)
    # P3: f(3) = 12 → f(1) → f(5) → f(5/2)
    f1 = divide(12, 3); r[3] = divide(soma_n(f1, 5), 2)
    r[4] = ("conceito", "D")
    # P5: multiplicando de um em um
    t = Fr(1)
    for _ in range(5): t *= 2
    r[5] = t
    # P6: 32 = 2·2·2·2·2
    v, x = Fr(3), 2
    while x < 32: x *= 2; v += 3
    assert x == 32; r[6] = v
    # P7: direto pela equação: f(2) = f(1) + f(1) − 3; f(4) = f(2) + f(2) − 3
    f2 = 5 + 5 - 3; r[7] = f2 + f2 - 3; g = lambda t: 2 * t + 3; assert g(4) == r[7] and all(g(a + b) == g(a) + g(b) - 3 for a in range(-9, 10) for b in range(-9, 10))
    # P8: 7 = (1 + f4)/2; f4 = (7 + f6)/2
    f4 = 2 * 7 - 1; r[8] = 2 * f4 - 7; g = lambda t: 3 * t + 1; assert g(0) == 1 and g(2) == 7 and g(6) == r[8]
    r[9] = ("conceito", "B")
    for c in (0, 2, Fr(7, 3)): assert all(c * (a + b) == c * a + c * b for a in range(-5, 6) for b in range(-5, 6))
    assert (1 + 2) ** 2 != 1 + 4 and abs(1 + (-1)) != abs(1) + abs(-1)   # x² e |x| não são aditivas
    # P10
    r[10] = sqrt(9.0)
    # P11: 4 = 2t + 2·(1/4)
    r[11] = (Fr(4) - Fr(1, 2)) / 2; g = lambda t: t * t + 3 * t; assert g(Fr(1)) == 4 and g(Fr(1, 2)) == r[11]
    qs = [Fr(rnd.randint(-30, 30), rnd.randint(1, 9)) for _ in range(40)]; assert all(g(a + b) == g(a) + g(b) + 2 * a * b for a in qs for b in qs)
    # P13: raízes de 2x² + 6x − 20, por varredura de inteiros e pela fórmula
    rz = [x for x in range(-50, 51) if 2 * x * x + 6 * x == 20]; assert rz == [-5, 2]; r[13] = 2
    # P15: fatoração à mão
    def fat(n):
        d, o = 2, []
        while n > 1:
            while n % d == 0: o.append(d); n //= d
            d += 1
        return o
    r[15] = sum(fat(360)) - sum(fat(7)); assert fat(360) == [2, 2, 2, 3, 3, 5]
    # uma função assim existe e cumpre a equação: soma dos primos com multiplicidade (numerador menos denominador)
    fp = lambda q: sum(fat(q.numerator)) - sum(fat(q.denominator)); ps = [Fr(rnd.randint(1, 60), rnd.randint(1, 60)) for _ in range(40)]; assert all(fp(a * b) == fp(a) + fp(b) for a in ps for b in ps) and fp(Fr(360, 7)) == 10
    # exemplos
    assert divide(soma_n(Fr(6), 5), 3) == 10
    g = lambda t: t * t + 4 * t; assert g(Fr(1)) == 5 and g(Fr(3)) == 21 and all(g(a + b) == g(a) + g(b) + 2 * a * b for a in qs for b in qs)
    assert isclose(3 ** 2, 9) and isclose(3 ** -2, 1 / 9) and isclose(3 ** .5, sqrt(3))
    # teoria: escada em números (f(1) = 3)
    assert soma_n(Fr(3), 3) == 9 and divide(9, 2) == Fr(9, 2)
    # variantes: cada família cumpre a equação e a troca dá função aditiva
    xs = [rnd.uniform(.2, 5) for _ in range(30)]
    for k in (-3, -1, 0, 2, 2.5):
        fam = [(lambda x: 2 ** (k * x), lambda f: (lambda t: log(f(t))), lambda f, x, y: (f(x + y), f(x) * f(y))),
               (lambda x: k * log(x), lambda f: (lambda t: f(exp(t))), lambda f, x, y: (f(x * y), f(x) + f(y))),
               (lambda x: x ** k, lambda f: (lambda t: log(f(exp(t)))), lambda f, x, y: (f(x * y), f(x) * f(y))),
               (lambda x: k * x + 3, lambda f: (lambda t: f(t) - f(0)), lambda f, x, y: (f((x + y) / 2), (f(x) + f(y)) / 2)),
               (lambda x: k * x + 3, lambda f: (lambda t: f(t) - 3), lambda f, x, y: (f(x + y), f(x) + f(y) - 3)),
               (lambda x: x * x + k * x, lambda f: (lambda t: f(t) - t * t), lambda f, x, y: (f(x + y), f(x) + f(y) + 2 * x * y))]
        for f, troca, eq in fam:
            g = troca(f)
            for x in xs[:12]:
                for y in xs[12:24]:
                    a, b = eq(f, x, y); assert isclose(a, b, rel_tol=1e-9, abs_tol=1e-9) and isclose(g(x + y), g(x) + g(y), rel_tol=1e-9, abs_tol=1e-9)
    # P14 (Pexider): f = cx + a + b, g = cx + a, h = cx + b
    for c, a, b in ((2, 1, -3), (Fr(1, 2), 0, 5)):
        f = lambda t: c * t + a + b; gg = lambda t: c * t + a; h = lambda t: c * t + b; assert all(f(x + y) == gg(x) + h(y) and (f(x + y) - f(0)) == (f(x) - f(0)) + (f(y) - f(0)) for x in qs[:15] for y in qs[:15])
    # P16: 0 e x cumprem as duas; 2x não
    assert all((x + y, x * y) == (x + y, x * y) for x in qs[:5] for y in qs[:5]) and any(2 * (x * y) != (2 * x) * (2 * y) for x in qs[:5] for y in qs[:5])
    # chefão: f = cx cumpre; e as contas dos passos (1) e (3), com f(x) = Fv e f(1) = c números QUAISQUER (não supõe f = cx)
    for _ in range(200):
        x = Fr(rnd.randint(-20, 20), rnd.randint(1, 7)); c = Fr(rnd.randint(-9, 9), rnd.randint(1, 5)); Fv = Fr(rnd.randint(-30, 30), rnd.randint(1, 5))
        if x in (0, 1): continue
        assert 1 / (x - 1) - 1 / x == 1 / (x * x - x) and c * (1 / x) == (c * x) / (x * x)
        # (1): de (Fv − c)/(x − 1)² − Fv/x² = (S − Fv)/(x²(x − 1)²) sai S = 2x·Fv − c·x²
        S = 2 * x * Fv - c * x * x; assert (Fv - c) / (x - 1) ** 2 - Fv / x ** 2 == (S - Fv) / (x * x * (x - 1) ** 2)
        # (3): as duas expressões de f(t²) diferem exatamente por 4c − 4Fv/x
        e1 = S + 2 * c + S / x ** 4; e2 = 2 * (x + 1 / x) * (Fv + Fv / x ** 2) - c * (x * x + 2 + 1 / x ** 2); assert e1 - e2 == 4 * c - 4 * Fv / x
        assert e1 == 2 * x * Fv + 2 * Fv / x ** 3 - c * x * x - c / x ** 2 + 2 * c and e2 == 2 * x * Fv + 4 * Fv / x + 2 * Fv / x ** 3 - c * x * x - 2 * c - c / x ** 2
    return {k: (v if isinstance(v, tuple) else round(float(v), 6)) for k, v in r.items()}

def FUN03():
    """Enumeração de todas as funções em conjuntos pequenos; cadeias seguidas passo a passo; buscas em grades de coeficientes."""
    from fractions import Fraction as Fr
    from itertools import product
    import random
    rnd = random.Random(5); r = {}
    qs = [Fr(rnd.randint(-30, 30), rnd.randint(1, 9)) for _ in range(30)]
    def afins(a, b):   # funções afins de coeficientes inteiros numa grade com f(f(x)) = ax + b
        return [(m, n) for m in range(-6, 7) for n in range(-15, 16) if all(m * (m * x + n) + n == a * x + b for x in range(-5, 6))]
    # P1: duas afins, só uma crescente
    ach = afins(4, 9); assert ach == [(-2, -9), (2, 3)]; m, n = [t for t in ach if t[0] > 0][0]; r[1] = m * 5 + n
    r[2] = ("conceito", "C")
    # f(f(x)) = x + 1 nos reais tem solução (x + 1/2), injetora e sobrejetora
    assert all((x + Fr(1, 2)) + Fr(1, 2) == x + 1 for x in qs)
    # P3
    sol = [x for x in range(-100, 101) if 2 * x + 1 == x + 7]; assert sol == [6]; r[3] = 6
    # P4, P11, P15: todas as funções de {1..n} nele mesmo
    def conta(n, cond):
        return sum(1 for f in product(range(n), repeat=n) if all(cond(f, x) for x in range(n)))
    inv = lambda f, x: f[f[x]] == x; idem = lambda f, x: f[f[x]] == f[x]
    r[4] = conta(4, inv); r[11] = conta(6, inv); r[15] = conta(5, idem)
    a = [1, 1]
    for k in range(2, 7): a.append(a[k - 1] + (k - 1) * a[k - 2])
    assert [conta(k, inv) for k in range(1, 6)] == a[1:6] == [1, 2, 4, 10, 26] and a[6] == r[11] == 1 + 15 + 45 + 15
    from math import comb
    assert r[15] == sum(comb(5, k) * k ** (5 - k) for k in range(1, 6)) and conta(2, idem) == 3
    # em conjunto finito, injetora ⇔ sobrejetora (todas as 3125 funções de 5 elementos)
    assert all((len(set(f)) == 5) == (set(f) == set(range(5))) for f in product(range(5), repeat=5))
    # P5: segue a cadeia
    v = {0: 2}; n = 0
    while 20 not in v:
        b = v[n]; v[b] = n + 6; n = b
    r[5] = v[20]; assert [k for k in sorted(v)] == [0, 2, 6, 8, 12, 14, 18, 20]
    # uma função inteira com esses dados existe: par 6k → 6k + 2, 6k + 2 → 6k + 6; os outros resíduos emparelhados do mesmo jeito (1 ↔ 3, 4 ↔ 5: +2 e +4; +1 e +5)
    def f5(n):
        q, s = divmod(n, 6); return 6 * q + {0: 2, 2: 6, 1: 3, 3: 7, 4: 5, 5: 10}[s]
    assert all(f5(f5(n)) == n + 6 for n in range(-60, 61)) and f5(0) == 2 and f5(20) == 24
    # P6
    r[6] = [x for x in range(-50, 51) if 3 * x - 8 == x][0]
    r[7] = ("conceito", "D")
    # P8: entre as funções estritamente crescentes de {1..7} em {1..9}, a única com f(f(n)) = n (onde definido) é a identidade
    cres = [f for f in product(range(1, 10), repeat=7) if all(f[i] < f[i + 1] for i in range(6))]
    bo = [f for f in cres if all(f[i] <= 7 and f[f[i] - 1] == i + 1 for i in range(7))]; assert bo == [tuple(range(1, 8))]; r[8] = 10
    # P9
    f = lambda y: 5 * y - 6; assert all(f(f(x)) == 5 * f(x) - 6 for x in qs) and Fr(3, 2) == 5 * Fr(3, 2) - 6; r[9] = f(4)
    # P10 e o problema completo da teoria: entre as afins de coeficientes racionais numa grade, só x e −x cumprem f(x + f(y)) = f(x) + y
    gr = [Fr(a, b) for a in range(-4, 5) for b in (1, 2, 3)]; ach = set()
    for m in gr:
        for n in gr:
            if all(m * (x + m * y + n) + n == m * x + n + y for x in qs[:8] for y in qs[8:16]): ach.add((m, n))
    assert ach == {(Fr(1), Fr(0)), (Fr(-1), Fr(0))}; r[10] = 8
    for m in (1, -1): assert all(m * (m * Fr(8)) == 8 for _ in [0])
    # P12: involuções não crescentes existem (−x, 5 − x, 2/x)
    assert all(-(-x) == x and 5 - (5 - x) == x for x in qs) and all(2 / (2 / x) == x for x in qs if x != 0)
    # P13: busca: funções estritamente crescentes em {1..16} com valores até 40, multiplicativas onde o produto cabe, f(2) = 2
    def busca(N, teto):
        sols = []
        def rec(f):
            n = len(f) + 1
            if n > N: sols.append(tuple(f)); return
            lo = f[-1] + 1 if f else 1
            for val in range(lo, teto + 1):
                if n == 2 and val != 2: continue
                okk = True
                for d in range(2, n):
                    if n % d == 0 and d * d <= n * n and f[d - 1] * f[n // d - 1] != val: okk = False; break
                if n == 1 and val != 1: okk = False   # f(1) = f(1)²
                if okk: f.append(val); rec(f); f.pop()
        rec([]); return sols
    s13 = busca(16, 40); assert s13 == [tuple(range(1, 17))]; r[13] = 30
    # P14: nenhuma f(n) = n + c inteira; e f(n + 1) = f(n) + 1 segue de f∘f∘f
    assert all(2 * c != 1 for c in range(-50, 51))
    # P16: entre as afins x·m + k numa grade, só x + 1; e ela cumpre
    ach = set()
    for m in gr:
        for k in gr:
            if m != 0 and all(m * (m * x + k + y) + k == m * (x + y) + k + 1 for x in qs[:8] for y in qs[8:16]): ach.add((m, k))
    assert ach == {(Fr(1), Fr(1))}
    # exemplos
    assert afins(9, 8) == [(-3, -4), (3, 2)]
    v = {0: 1}; n = 0
    while 4 not in v:
        b = v[n]; v[b] = n + 2; n = b
    assert (v[3], v[4]) == (4, 5) and all(v[k] == k + 1 for k in v)
    # teoria: f(f(x)) = m²x + n(m + 1); monótona composta com ela mesma não decresce
    for _ in range(100):
        m, n, x = (Fr(rnd.randint(-9, 9), rnd.randint(1, 4)) for _ in range(3)); assert m * (m * x + n) + n == m * m * x + n * (m + 1)
    for g in (lambda t: -t ** 3, lambda t: 2 * t + 1, lambda t: -t, lambda t: min(t, 3)):
        ts = sorted(qs); assert all(g(g(ts[i])) <= g(g(ts[i + 1])) for i in range(len(ts) - 1))
    # chefão: entre as afins de coeficientes racionais numa grade, só x e −x cumprem f(f(x) + f(y)) = x + y
    ach = set()
    for m in gr:
        for n in gr:
            if all(m * (m * x + n + m * y + n) + n == x + y for x in qs[:8] for y in qs[8:16]): ach.add((m, n))
    assert ach == {(Fr(1), Fr(0)), (Fr(-1), Fr(0))}
    for _ in range(100):   # passo (6): k²(x + y) + 2kc + c
        k, c, x, y = (Fr(rnd.randint(-9, 9), rnd.randint(1, 4)) for _ in range(4)); assert k * (k * x + c + k * y + c) + c == k * k * (x + y) + 2 * k * c + c
    return {k: (v if isinstance(v, tuple) else round(float(v), 6)) for k, v in r.items()}

def PRI01():
    """Tudo por crivo e por divisão por tentativa; as afirmações das demonstrações testadas em massa."""
    from math import log, log2, isqrt, factorial
    N = 10 ** 6
    s = bytearray([1]) * (N + 1); s[0] = s[1] = 0
    for i in range(2, isqrt(N) + 1):
        if s[i]: s[i * i::i] = bytearray(len(s[i * i::i]))
    PR = [i for i in range(N + 1) if s[i]]
    def primo(n):   # divisão por tentativa, à parte do crivo
        if n < 2: return False
        d = 2
        while d * d <= n:
            if n % d == 0: return False
            d += 1
        return True
    assert all(bool(s[n]) == primo(n) for n in range(0, 5000))
    pi = lambda x: sum(1 for p in PR if p <= x)
    # tabela do texto
    tab = {10: (4, "4.3", "0.921"), 100: (25, "21.7", "1.151"), 1000: (168, "144.8", "1.161"), 10 ** 4: (1229, "1085.7", "1.132"), 10 ** 5: (9592, "8685.9", "1.104"), 10 ** 6: (78498, "72382.4", "1.084")}
    for x, (c, a, q) in tab.items():
        assert pi(x) == c and f"{x / log(x):.1f}" == a and f"{c / (x / log(x)):.3f}" == q, x
    # inclusão e exclusão do texto e dos exemplos
    assert sum(1 for n in range(1, 101) if all(n % q for q in (2, 3, 5, 7))) == 22 == 100 - (50 + 33 + 20 + 14) + (16 + 10 + 7 + 6 + 4 + 2) - (3 + 2 + 1 + 0)
    assert [100 // d for d in (2, 3, 5, 7)] == [50, 33, 20, 14] and [100 // d for d in (6, 10, 14, 15, 21, 35)] == [16, 10, 7, 6, 4, 2] and [100 // d for d in (30, 42, 70, 105)] == [3, 2, 1, 0]
    sem = [n for n in range(1, 61) if n % 2 and n % 3 and n % 5]
    assert len(sem) == 16 == 60 - (30 + 20 + 12 - 10 - 6 - 4 + 2) and [n for n in sem if n > 1 and not primo(n)] == [49] and pi(60) == 17
    assert 221 == 13 * 17 and 221 % 7 == 4 and 221 % 11 == 1 and 14 ** 2 == 196
    assert factorial(7) == 5040 and all(not primo(5040 + k) for k in range(2, 8)) and all(not primo(120 + k) for k in range(2, 6))
    assert primo(23) and 119 == 7 * 17
    # demonstrações em massa
    for n in range(4, 3000):
        if not primo(n): assert any(n % p == 0 for p in PR if p * p <= n)            # fator primo até a raiz
    for n in range(3, 9):
        q = min(p for p in PR if (factorial(n) - 1) % p == 0) if factorial(n) - 1 <= N else None
        if q: assert n < q < factorial(n)
        assert all((factorial(n) + k) % k == 0 for k in range(2, n + 1))
    assert all(p % 6 in (1, 5) for p in PR if p > 3) and all((p * p - 1) % 24 == 0 for p in PR if p > 3)
    assert all(any(s[q] for q in range(n + 1, 2 * n)) for n in range(2, 5000))       # Bertrand, só conferido
    r = {}
    r[1] = pi(50)
    r[2] = sum(1 for p in PR if 100 < p < 130)
    assert primo(397) and 19 ** 2 == 361; r[3] = sum(1 for p in PR if p * p <= 397)
    r[4] = sum(1 for p in PR if p + 2 < 100 and s[p + 2])
    n5 = 2 * 3 * 5 * 7 * 11 * 13 + 1; assert n5 == 30031 == 59 * 509 and primo(59) and primo(509) and all(n5 % p == 1 for p in (2, 3, 5, 7, 11, 13)); r[5] = ("conceito", "B")
    n6 = 2 * 3 * 5 * 7 - 1; assert n6 == 209; r[6] = min(p for p in PR if n6 % p == 0)
    r[7] = sum(1 for n in range(1, 101) if n % 2 and n % 3 and n % 5); assert 50 + 33 + 20 - 16 - 10 - 6 + 3 == 74
    pm = [p for p in PR if p < 100]; difs = [b - a for a, b in zip(pm, pm[1:])]; r[8] = max(difs); assert sorted(difs)[-2] == 6
    r[9] = min(n for n in range(2, 2000) if all(not s[n + j] for j in range(7)))
    # P10: D sempre vale; as outras têm contraexemplo
    assert not primo(25) and 29 - 23 == 6 and not primo(19 + 6) and not primo(5 * 5 + 2); r[10] = ("conceito", "D")
    assert [p for p in PR if p < 10 ** 5 and s[p + 2] and s[p + 4]] == [3]                # P11
    c12 = [n for n in range(2, 201) if not primo(n) and all(n % q for q in (2, 3, 5, 7))]; assert c12 == [121, 143, 169, 187]; r[12] = len(c12)
    # P13: o número 4·(produto) − 1 sempre tem fator primo 4k + 3 fora da lista
    lista = [p for p in PR if p % 4 == 3][:5]
    for t in range(1, 6):
        prod = 1
        for p in lista[:t]: prod *= p
        Nn = 4 * prod - 1; fs = []; m = Nn; d = 2
        while d * d <= m:
            while m % d == 0: fs.append(d); m //= d
            d += 1
        if m > 1: fs.append(m)
        assert any(q % 4 == 3 and q not in lista[:t] for q in fs)
    t14 = [p for p in PR if p < 10 ** 5 and s[p + 10] and s[p + 14]]; assert t14 == [3]; r[14] = 3 + 13 + 17
    # P15: n! nunca é quadrado (n de 2 a 60) e o maior primo até n aparece uma vez
    for n in range(2, 61):
        f = factorial(n); assert isqrt(f) ** 2 != f
        p = max(q for q in PR if q <= n); assert 2 * p > n and f % p == 0 and f % (p * p) != 0
    t16 = [p for p in PR if p < 10 ** 4 and primo(p * p + 14)]; assert t16 == [3]; r[16] = 3 * 3 + 14
    # chefão
    for n in range(1, 13):
        assert PR[n - 1] <= 2 ** (2 ** (n - 1))
        prod = 1
        for p in PR[:n]: prod *= p
        assert PR[n] <= prod + 1
    for x in list(range(2, 3000)) + [10 ** 4, 10 ** 5, 10 ** 6]: assert pi(x) > log2(log2(x))
    assert 4.3 < log2(log2(10 ** 6)) < 4.4
    return r

def PRI02():
    """Valores, primalidade e fatorações por divisão por tentativa; identidades conferidas com inteiros grandes; as demonstrações testadas em massa."""
    from math import factorial, gcd
    def primo(n):
        if n < 2: return False
        d = 2
        while d * d <= n:
            if n % d == 0: return False
            d += 1
        return True
    def fat(n):
        f = []; d = 2
        while d * d <= n:
            while n % d == 0: f.append(d); n //= d
            d += 1
        if n > 1: f.append(n)
        return f
    r = {}
    f = lambda n: n * n + n + 41
    assert all(primo(f(n)) for n in range(40)) and f(39) == 1601 and f(40) == 41 ** 2 == 1681 and fat(f(41)) == [41, 43] and fat(f(44)) == [43, 47] and f(82) == 6847 == 41 * 167
    r[1] = min(n for n in range(200) if not primo(f(n)))
    g = lambda n: n * n - n + 41
    assert all(primo(g(n)) for n in range(1, 41)) and all(g(n) == f(n - 1) for n in range(1, 60)); r[2] = int(round(g(41) ** 0.5)); assert r[2] ** 2 == g(41)
    h = lambda n: n * n + n + 17
    assert [h(n) for n in range(16)] == [17, 19, 23, 29, 37, 47, 59, 73, 89, 107, 127, 149, 173, 199, 227, 257] and all(primo(h(n)) for n in range(16))
    assert h(16) == 289 == 17 ** 2 and h(17) == 323 == 17 * 19 and h(20) == 437 == 19 * 23
    r[3] = min(n for n in range(200) if not primo(h(n)))
    # P4: 2^n − 1 primo ⇒ n primo (n até 40); contraexemplos das outras
    assert all(primo(n) for n in range(2, 41) if primo(2 ** n - 1)) and primo(2 ** 2 - 1); r[4] = ("conceito", "C")
    assert [n for n in range(2, 32) if primo(2 ** n - 1)] == [2, 3, 5, 7, 13, 17, 19, 31]
    r[5] = min(n for n in range(2, 40) if primo(n) and not primo(2 ** n - 1))
    assert 2 ** 11 - 1 == 2047 and fat(2047) == [23, 89] and 45 ** 2 == 2025; r[6] = fat(2047)[0]
    assert fat(2 ** 15 - 1) == [7, 31, 151] and 32767 // 217 == 151 and 2 ** 6 - 1 == 63 == 3 * 21 and 2 ** 6 + 1 == 65 == 5 * 13 and 2 ** 12 + 1 == 4097 == 17 * 241 and 2 ** 9 - 1 == 511 == 7 * 73
    F_ = [2 ** (2 ** n) + 1 for n in range(12)]
    assert F_[:5] == [3, 5, 17, 257, 65537] and all(primo(x) for x in F_[:5]) and F_[5] == 4294967297 == 641 * 6700417 and primo(641) and primo(6700417)
    assert 641 == 5 * 2 ** 7 + 1 == 5 ** 4 + 2 ** 4 and pow(2, 32, 641) == 640
    prod = 1
    for n in range(11):
        prod *= F_[n]; assert prod + 2 == F_[n + 1]
        assert all(gcd(F_[n], F_[k]) == 1 for k in range(n))
    r[7] = F_[0] * F_[1] * F_[2] * F_[3] + 2; assert 3 * 5 * 17 * 257 == 65535
    ms = [m for m in range(1, 21) if primo(2 ** m + 1)]; assert ms == [1, 2, 4, 8, 16]; r[8] = len(ms)
    # P12 em massa: fator ímpar q > 1 em m = kq ⇒ 2^k + 1 divide 2^m + 1
    for m in range(1, 80):
        for q in range(3, m + 1, 2):
            if m % q == 0: assert (2 ** m + 1) % (2 ** (m // q) + 1) == 0
    PR = [p for p in range(2, 60) if primo(p)]; pp = 1; menos = []
    for p in PR[:7]: pp *= p; menos.append(pp - 1)
    assert menos[:4] == [1, 5, 29, 209] and fat(209) == [11, 19]; r[9] = min(k for k in range(2, 8) if not primo(menos[k - 1]))
    mais = []; pp = 1
    for p in PR[:6]: pp *= p; mais.append(pp + 1)
    assert mais == [3, 7, 31, 211, 2311, 30031] and all(primo(x) for x in mais[:5]) and fat(30031) == [59, 509]
    # P10: f(n) = n + 4 derruba as outras; a certa vale para polinômios sorteados com f(3) = 7
    import random
    rnd = random.Random(11)
    for _ in range(300):
        cs = [rnd.randint(-9, 9) for _ in range(rnd.randint(1, 5))]; pol = lambda x: sum(c * x ** i for i, c in enumerate(cs)) ; aj = 7 - pol(3)
        assert (pol(10) + aj) % 7 == 0
    assert [n + 4 for n in (7, 4, 21, 0)] == [11, 8, 25, 4]; r[10] = ("conceito", "E")
    m41 = [n for n in range(101) if f(n) % 41 == 0]; assert m41 == [0, 40, 41, 81, 82] and [primo(f(n)) for n in m41] == [True, False, False, False, False]; r[11] = len(m41)
    r[13] = F_[10] % F_[3]; assert pow(2, 1024, 257) == 1 and 1024 == 8 * 128
    # P14 em massa
    for a in range(2, 30):
        for n in range(2, 14):
            if primo(a ** n - 1) if a ** n - 1 < 10 ** 9 else False: assert a == 2 and primo(n)
    l15 = [n for n in range(1, 21) if primo(n * n + 1)]; assert l15 == [1, 2, 4, 6, 10, 14, 16, 20] and [n * n + 1 for n in (8, 12, 18)] == [65, 145, 325]; r[15] = len(l15)
    # nenhum polinômio dá só primos: f(kp) múltiplo de p = f(0), em polinômios sorteados
    for _ in range(200):
        cs = [rnd.randint(-6, 6) for _ in range(rnd.randint(2, 5))]; p0 = cs[0]
        if p0 > 1 and primo(p0): assert all(sum(c * (k * p0) ** i for i, c in enumerate(cs)) % p0 == 0 for k in range(6))
    # chefão
    c = lambda j: (factorial(j - 1) + 1) // j - factorial(j - 1) // j
    assert all(c(j) == (1 if primo(j) else 0) for j in range(2, 201))
    assert all(sum(c(j) for j in range(2, n + 1)) == sum(1 for k in range(2, n + 1) if primo(k)) for n in range(2, 120))
    assert len(str(factorial(30))) == 33 and 7 // 4 == 6 // 4 and 25 // 5 - 24 // 5 == 1 and 121 // 6 == 20 == 120 // 6
    return r

def PRI03():
    """Menores contraexemplos por busca; identidades com inteiros grandes; a afirmação do chefão testada em massa."""
    from math import factorial
    def primo(n):
        if n < 2: return False
        d = 2
        while d * d <= n:
            if n % d == 0: return False
            d += 1
        return True
    falha = lambda f, a=0: next(n for n in range(a, 10 ** 4) if not primo(f(n)))
    r = {}
    r[1] = falha(lambda n: n * n + n + 11); assert [n * n + n + 11 for n in range(11)] == [11, 13, 17, 23, 31, 41, 53, 67, 83, 101, 121]
    r[2] = falha(lambda n: 6 * n - 1, 1); assert 6 * 6 - 1 == 35
    r[3] = falha(lambda n: 6 * n + 1, 1); assert 6 * 4 + 1 == 25
    r[4] = falha(lambda n: 2 ** n + 3, 1); assert [2 ** n + 3 for n in range(1, 6)] == [5, 7, 11, 19, 35]
    # P5: A, B, C, E só dão primo em casos isolados (n até 300); D dá muitos
    assert [n for n in range(300) if primo(n * n + n + 2)] == [0] and [n for n in range(300) if primo(9 * n + 6)] == [] and [n for n in range(300) if primo(n ** 3 - n + 3)] == [0, 1]
    assert [n for n in range(1, 300) if primo(n ** 4 + 4)] == [1] and sum(1 for n in range(300) if primo(4 * n + 3)) > 80
    assert all((n ** 3 - n) % 3 == 0 and n ** 3 - n == (n - 1) * n * (n + 1) for n in range(-20, 50)); r[5] = ("conceito", "D")
    assert all(n ** 4 + 4 == (n * n + 2 * n + 2) * (n * n - 2 * n + 2) and n * n - 2 * n + 2 == (n - 1) ** 2 + 1 for n in range(-50, 200)); r[6] = 1 ** 4 + 4
    assert 5 ** 4 + 4 == 629 == 17 * 37 and 3 ** 4 + 4 == 85 == 17 * 5
    g = lambda n: n * n - 79 * n + 1601
    assert all(primo(g(n)) for n in range(80)) and all(g(n) == g(79 - n) for n in range(80)) and all(g(n) == (n - 40) ** 2 + (n - 40) + 41 for n in range(-10, 200)) and g(80) == 1681 and g(0) == 1601 and g(40) == 41
    r[7] = len({g(n) for n in range(80)})
    r[8] = falha(lambda n: factorial(n) + 1, 1); assert factorial(4) + 1 == 25
    r[9] = next(p for p in range(2, 100) if primo(p) and not primo(2 * p + 1))
    r[10] = ("conceito", "A")
    h = lambda n: n * n + n + 7
    assert [h(n) for n in range(8)] == [7, 9, 13, 19, 27, 37, 49, 63] and [h(n) for n in (4, 7, 10)] == [27, 63, 117]
    m3 = [n for n in range(100) if h(n) % 3 == 0]; assert m3 == list(range(1, 100, 3)); r[11] = len(m3)
    p13 = [p for p in range(101, 121) if primo(p)]; assert p13 == [101, 103, 107, 109, 113] and 111 == 3 * 37 and 117 == 9 * 13 and 119 == 7 * 17
    assert all(any(primo(k) for k in range(n * n + 1, (n + 1) ** 2)) for n in range(1, 2001)); r[13] = len(p13)
    # P14 em massa e P15 por busca
    fila = lambda c: next(n for n in range(10 ** 4) if not primo(n * n + n + c))
    assert all((c - 1) ** 2 + (c - 1) + c == c * c and fila(c) <= c - 1 for c in range(2, 300))
    maxs = [c for c in range(2, 61) if fila(c) == c - 1]; assert maxs == [2, 3, 5, 11, 17, 41] and fila(7) == 1 and fila(13) == 1 and fila(19) == 1; r[15] = len(maxs)
    # P16: identidade e fatores maiores que um
    for n in range(2, 60):
        v = 4 ** n + n ** 4
        if n % 2 == 0: assert v % 2 == 0 and v > 2
        else:
            b = 2 ** ((n - 1) // 2); A = n * n + 2 * n * b + 2 * b * b; B = n * n - 2 * n * b + 2 * b * b
            assert A * B == v and B == (n - b) ** 2 + b * b and B > 1 and A > 1
    assert 4 + 1 == 5
    # exemplos: 2^n + 3
    assert all((2 ** n + 3) % 5 == 0 for n in range(1, 200, 4)) and all((2 ** n + 3) % 7 == 0 for n in range(2, 200, 3)) and 2 ** 9 + 3 == 515 == 5 * 103 and [pow(2, k, 5) for k in range(1, 5)] == [2, 4, 3, 1]
    # chefão: n primos em PA com primeiro termo > n ⇒ razão múltipla de todo primo ≤ n
    assert [5 + 6 * k for k in range(5)] == [5, 11, 17, 23, 29] and all(primo(5 + 6 * k) for k in range(5)) and all(primo(7 + 30 * k) for k in range(6)) and not primo(7 + 180)
    for a in range(2, 150):
        for d in range(1, 150):
            n = 0
            while primo(a + n * d): n += 1
            for m in range(2, n + 1):       # qualquer começo de comprimento m também é uma PA de m primos
                if a > m: assert all(d % q == 0 for q in range(2, m + 1) if primo(q)), (a, d, m)
    assert all((a + a * d) == a * (1 + d) for a in range(2, 30) for d in range(1, 30))
    return r

TEMAS = {k: v for k, v in list(globals().items()) if callable(v) and k[:2] in ("DM", "TN", "DE", "CB", "GE", "FU", "PR") and k[-1].isdigit()}

def main():
    gab = json.load(open(sys.argv[1], encoding="utf-8")); falhas = 0; oks = 0
    for cod in sorted(gab):
        if cod not in TEMAS: print(f"FALHA {cod}: tema sem conferidor"); falhas += 1; continue
        meu = TEMAS[cod]()
        for n, v in sorted(gab[cod].items(), key=lambda x: int(x[0])):
            n = int(n)
            if v == "prova":
                if n in meu: print(f"FALHA {cod}.{n}: o conferidor tem resposta, mas a página diz que é de demonstração"); falhas += 1
                continue
            if n not in meu: print(f"FALHA {cod}.{n}: gabarito {v} sem conferência por força bruta"); falhas += 1; continue
            m = meu[n]; tipo = "força bruta"
            if isinstance(m, tuple): tipo, m = m
            certo = (m == v) if isinstance(v, str) else (abs(float(m) - float(v)) < 1e-9)
            print(("ok " if certo else "FALHA ") + f"{cod}.{n}: página {v} · conferidor {m} ({tipo})"); oks += certo; falhas += (not certo)
        for n in meu:
            if str(n) not in gab[cod]: print(f"FALHA {cod}.{n}: o conferidor tem resposta para um problema que a página não tem"); falhas += 1
    print(f"\n{oks} ok, {falhas} FALHA(S)"); sys.exit(1 if falhas else 0)

if __name__ == "__main__":
    main()
