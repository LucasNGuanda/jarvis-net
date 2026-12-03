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
