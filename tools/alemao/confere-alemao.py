#!/usr/bin/env python3
"""Confere que toda palavra alemã escrita à mão nos temas e nos laboratórios do alemão existe, letra por letra, nos dados baixados
(tools/alemao/dadosD.json). Uso: python3 tools/alemao/confere-alemao.py
O que conta como "palavra alemã escrita à mão":
  (a) o argumento literal de de("…") (o ajudante que marca texto em alemão nos temas);
  (b) toda palavra com ä, ö, ü ou ß (o português não usa essas letras);
  (c) toda cadeia entre aspas formada só por uma palavra com inicial maiúscula (listas de palavras dos laboratórios e dos exercícios),
      menos as da lista PT (palavras do português que aparecem assim no código).
Pedaços de palavra (grupos de letras como "ei", "sch", "-ig") valem se aparecem dentro de alguma palavra dos dados."""
import json, re, sys, glob, os
R = os.path.join(os.path.dirname(__file__), "..", "..")
d = json.load(open(os.path.join(R, "tools/alemao/dadosD.json"), encoding="utf-8"))
texto = json.dumps(d, ensure_ascii=False)
# a aba Leitura tem dados próprios (frases do Tatoeba, conto, apêndice de falsos amigos)
_dl = os.path.join(R, "tools/alemao/dadosDL.json")
if os.path.exists(_dl): texto += json.dumps(json.load(open(_dl, encoding="utf-8")), ensure_ascii=False)
palavras = set(re.findall(r"[A-Za-zÄÖÜäöüßẞ]+", texto))
PT = set("Resumo Alfabeto Substantivos Artigos Nominativo Acusativo Dativo Genitivo Adjetivo Pronomes Presente Prefixos Igual Passado Pergunta Certo Ainda Pronto Dica Resposta Enunciado Alemão Pense Pegadinha Wikipedia Wiktionary Escolha Voz Ouvir Natural Online Neural Google Tab Enter Backspace Escape Frase Trecho Imperativo Infinitivo".split())
arqs = sorted(glob.glob(os.path.join(R, "temas/alemao/*.js")) + [a for a in glob.glob(os.path.join(R, "assets/sims/alemao/*.js")) if not a.endswith("dados.js")])
falhas = 0; n = 0
def existe(w):
    if w in palavras: return True
    if len(w) <= 4 or w.startswith("-") or w.endswith("-"): 
        p = w.strip("-"); return any(p in x or p in x.lower() for x in palavras)
    return False
for a in arqs:
    src = open(a, encoding="utf-8").read(); nome = os.path.relpath(a, R); achados = {}
    for m in re.finditer(r'\bde\("([^"]+)"', src):
        for w in re.findall(r"-?[A-Za-zÄÖÜäöüßẞ]+-?", m.group(1)): achados[w] = "de()"
    for w in re.findall(r"[A-Za-zÄÖÜäöüßẞ]*[ÄÖÜäöüßẞ][A-Za-zÄÖÜäöüßẞ]*", src): achados.setdefault(w, "letra especial")
    for w in re.findall(r'"([A-ZÄÖÜ][a-zäöüß]{2,})"', src):
        if w not in PT: achados.setdefault(w, "lista")
    for w, de_onde in sorted(achados.items()):
        if re.fullmatch(r"[aeiouyäöüÄÖÜßẞ]+", w) and len(w) > 4 or w in ("äöü",): continue  # conjunto de letras, não palavra
        n += 1
        if not existe(w): falhas += 1; print(f"FALHA {nome}: \"{w}\" ({de_onde}) não está nos dados baixados")
print(f"{n} palavras e pedaços conferidos em {len(arqs)} arquivos; {falhas} falha(s)")
sys.exit(1 if falhas else 0)
