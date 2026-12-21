#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Confere, na fonte japonesa INTEIRA do site (Noto Sans JP), que caracteres japoneses dos dados coletados ela NÃO desenha
(entre eles muitos radicais de Kangxi e variantes).
Grava tools/japones/glifos-dic.json (conferidos e fora). O gerador lê esse arquivo e não põe no site o que a fonte não desenha
("se não mostra, não coloca"). Rodar de novo se a fonte mudar ou se o coletor mudar a tabela dos radicais.
Uso: python3 tools/japones/glifos-dic.py <pasta com noto-sans-jp-japanese-400-normal.woff2 e -700->"""
import json, os, sys
from fontTools.ttLib import TTFont
AQUI = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(AQUI, "dadosJA.json"), encoding="utf-8"))
FAIXAS = [(0x2E80, 0x2FDF), (0x3000, 0x30FF), (0x31F0, 0x31FF), (0x3400, 0x4DBF), (0x4E00, 0x9FFF), (0xFF00, 0xFFEF), (0x20000, 0x3FFFF)]
cs = sorted(set(c for c in open(os.path.join(AQUI, "dadosJA.json"), encoding="utf-8").read() if any(a <= ord(c) <= b for a, b in FAIXAS)))
fora = set()
for peso in ("400", "700"):
    cm = TTFont(os.path.join(sys.argv[1], "noto-sans-jp-japanese-%s-normal.woff2" % peso)).getBestCmap()
    fora.update(c for c in cs if ord(c) not in cm)
json.dump({"conferidos": "".join(cs), "fora": "".join(sorted(fora))}, open(os.path.join(AQUI, "glifos-dic.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("%d formas conferidas; a fonte não desenha %d: %s" % (len(cs), len(fora), "".join(sorted(fora))))
