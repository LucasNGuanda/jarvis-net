#!/usr/bin/env python3
"""Coletor dos números de 1 a 100 do sânscrito (capítulo dos números, 23/12/2026).

Fonte: "Module:number list/data/sa" do Wiktionary em inglês (CC BY-SA 4.0), a tabela que monta a caixa "number box"
de cada verbete de numeral sânscrito. Baixar o texto bruto:
  https://en.wiktionary.org/w/index.php?title=Module:number_list/data/sa&action=raw
Uso: python3 -I tools/sanscrito/monta-numeros.py <arquivo .lua baixado>
Grava tools/sanscrito/dadosSN.json com, para cada número de 0 a 100: o algarismo devanágari, as formas cardinais
(na ordem da fonte) e o trecho literal do bloco. Não interpreta nada: só lê.
"""
import json, os, re, sys

if len(sys.argv) < 2:
    sys.exit("uso: monta-numeros.py <Module_number_list_data_sa.lua>")
src = open(sys.argv[1], encoding="utf-8").read()
if "export.numbers" not in src:
    sys.exit("o arquivo não é o módulo de números (página de erro do servidor?)")

def lista(v):
    v = v.strip()
    if v.startswith("{"):
        return re.findall(r'"([^"]*)"', v)
    m = re.match(r'"([^"]*)"', v)
    return [m.group(1)] if m else []

out = []
for m in re.finditer(r'export\.numbers\[(\d+)\]\s*=\s*\{(.*?)\n\}', src, re.S):
    n = int(m.group(1))
    if n > 100:
        continue
    corpo = m.group(2)
    campos = {}
    for c in re.finditer(r'(\w+)\s*=\s*(\{[^}]*\}|"[^"]*")', corpo):
        campos[c.group(1)] = lista(c.group(2))
    out.append({
        "n": n,
        "numeral": (campos.get("numeral") or [None])[0],
        "cardinal": campos.get("cardinal", []),
        "ordinal": campos.get("ordinal", []),
        "trecho": m.group(0).strip(),
    })
out.sort(key=lambda x: x["n"])
dados = {
    "fonte": "Wiktionary em inglês, Module:number list/data/sa",
    "url": "https://en.wiktionary.org/wiki/Module:number_list/data/sa",
    "licenca": "CC BY-SA 4.0 (conteúdo do Wiktionary)",
    "nota_fonte": (re.search(r'^--[^\n]*', src, re.M) or [""])[0],
    "numeros": out,
}
dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dadosSN.json")
json.dump(dados, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(out)} números (0 a 100) gravados em {dst}")
