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
