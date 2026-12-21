#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Recorta a fonte japonesa do site (Noto Sans JP, OFL 1.1) para SÓ os caracteres japoneses que o site usa.
A fonte inteira tem mais de 1 MB por peso; a recortada, algumas dezenas de kB.
Uso: python3 tools/japones/recorta-fonte.py <pasta com noto-sans-jp-japanese-400-normal.woff2 e -700->
  (os dois arquivos vêm do pacote npm @fontsource/noto-sans-jp: `npm pack @fontsource/noto-sans-jp`, pasta package/files)
Sem pasta: só confere se algum caractere japonês do site ficou fora da fonte recortada (código de saída 1 se ficou).
RODAR DE NOVO sempre que um texto novo em japonês entrar no site. Precisa de: pip install fonttools brotli."""
import glob, os, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FAIXAS = [(0x2E80, 0x2FDF), (0x3000, 0x30FF), (0x31F0, 0x31FF), (0x3400, 0x4DBF), (0x4E00, 0x9FFF), (0xFF00, 0xFFEF), (0x20000, 0x3FFFF)]
jp = lambda c: any(a <= ord(c) <= b for a, b in FAIXAS)
usados = set()
arqs = [os.path.join(RAIZ, "index.html")] + glob.glob(os.path.join(RAIZ, "assets", "**", "*.js"), recursive=True) + glob.glob(os.path.join(RAIZ, "temas", "**", "*.js"), recursive=True)
for a in arqs:
    with open(a, encoding="utf-8") as f:
        usados.update(c for c in f.read() if jp(c))
usados = sorted(usados)
from fontTools.ttLib import TTFont
DEST = os.path.join(RAIZ, "assets", "fonts")
if len(sys.argv) > 1:
    from fontTools import subset
    for peso in ("400", "700"):
        op = subset.Options(); op.flavor = "woff2"; op.layout_features = ["*"]; op.name_IDs = ["*"]; op.notdef_outline = True
        fo = TTFont(os.path.join(sys.argv[1], "noto-sans-jp-japanese-%s-normal.woff2" % peso))
        falta = [c for c in usados if ord(c) not in fo.getBestCmap()]
        if falta: print("a fonte inteira não tem:", "".join(falta))
        s = subset.Subsetter(op); s.populate(unicodes=[ord(c) for c in usados]); s.subset(fo)
        d = os.path.join(DEST, "noto-sans-jp-jarvis-%s-normal.woff2" % peso); fo.save(d)
        print("gravado", os.path.relpath(d, RAIZ), os.path.getsize(d), "bytes")
ruim = 0
for peso in ("400", "700"):
    cm = TTFont(os.path.join(DEST, "noto-sans-jp-jarvis-%s-normal.woff2" % peso)).getBestCmap()
    fora = [c for c in usados if ord(c) not in cm]
    print("peso %s: %d caracteres japoneses no site, %d fora da fonte recortada %s" % (peso, len(usados), len(fora), "".join(fora)))
    ruim += len(fora)
sys.exit(1 if ruim else 0)
