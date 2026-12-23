#!/usr/bin/env python3
"""Gerador dos dados do capítulo dos números do sânscrito (aba Números, 23/12/2026).

Lê tools/sanscrito/dadosSN.json (montado por monta-numeros.py a partir do "Module:number list/data/sa" do Wiktionary)
e grava assets/sims/sanscrito/numeros-dados.js (window.SIM.SAN, GERADO: não editar).
Só grava sem erro. Confere:
  - que existe cada número de 1 a 100, com pelo menos uma forma cardinal;
  - que o algarismo devanágari da fonte é o próprio número (०–९ lidos como 0–9);
  - que toda forma cardinal está só em devanágari (sem letra latina, sem espaço);
  - que nenhuma forma aparece em dois números diferentes.
As formas ficam na ordem da fonte; a primeira é a que a tela mostra, as outras aparecem como "a fonte dá também".
"""
import json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
d = json.load(open(os.path.join(RAIZ, "tools/sanscrito/dadosSN.json"), encoding="utf-8"))
erros = []
por = {x["n"]: x for x in d["numeros"]}
DIG = {chr(0x0966 + i): str(i) for i in range(10)}
DEVA = re.compile(r"^[\u0900-\u097F]+$")
visto = {}
saida = []
for n in range(1, 101):
    x = por.get(n)
    if not x:
        erros.append(f"falta o número {n}"); continue
    if not x["cardinal"]:
        erros.append(f"{n}: sem forma cardinal"); continue
    alg = "".join(DIG.get(c, "?") for c in (x["numeral"] or ""))
    if alg != str(n):
        erros.append(f"{n}: o algarismo da fonte ({x['numeral']}) não é {n}")
    for c in x["cardinal"]:
        if not DEVA.match(c):
            erros.append(f"{n}: forma fora do devanágari: {c!r}")
        if c in visto and visto[c] != n:
            erros.append(f"a forma {c} aparece em {visto[c]} e em {n}")
        visto[c] = n
    saida.append({"n": n, "alg": x["numeral"], "f": x["cardinal"]})

if erros:
    print("NÃO GRAVADO:"); [print(" -", e) for e in erros]; sys.exit(1)
obj = {"fonte": d["fonte"], "url": d["url"], "licenca": d["licenca"], "nums": saida}
dst = os.path.join(RAIZ, "assets/sims/sanscrito/numeros-dados.js")
with open(dst, "w", encoding="utf-8") as f:
    f.write("/* GERADO por tools/sanscrito/gera-numeros.py a partir de tools/sanscrito/dadosSN.json: não editar à mão. */\n")
    f.write("window.SIM = window.SIM || {};\nSIM.SAN = " + json.dumps(obj, ensure_ascii=False) + ";\n")
print(f"gravado: {len(saida)} números, {sum(len(x['f']) for x in saida)} formas → {dst}")
