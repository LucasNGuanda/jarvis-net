#!/usr/bin/env python3
"""Troca o campo "usos" dos 118 elementos em assets/tabela-dados.js pelas frases de tools/tabela/usos_wp.json.
As frases são do site, escritas em português a partir do artigo de cada elemento na Wikipedia em inglês (CC BY-SA 4.0);
cada frase traz as palavras do artigo que a sustentam, com o trecho. Decisão do autor (03/12/2026): tirar a Royal Society of Chemistry.
Só grava se os 118 elementos tiverem frase e apoio. Uso: python3 tools/tabela/aplica-usos.py"""
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); ALVO = os.path.join(AQUI, '..', '..', 'assets', 'tabela-dados.js')
U = json.load(open(os.path.join(AQUI, 'usos_wp.json'), encoding='utf-8')); E = U['elementos']
erros = [f'falta o elemento {z}' for z in range(1, 119) if str(z) not in E]
erros += [f'{z}: frase sem apoio' for z, x in E.items() if not x.get('usos') or not x.get('apoio')]
erros += [f'{z}: aspas ou barra na frase' for z, x in E.items() if '"' in x.get('usos', '') or '\\' in x.get('usos', '')]
if erros: print('\n'.join(erros)); sys.exit('NADA GRAVADO')
t = open(ALVO, encoding='utf-8').read(); n = 0
def troca(m):
    global n; n += 1
    return f'{m.group(1)}usos:"{E[m.group(2)]["usos"]}"'
t = re.sub(r'(\{ z:(\d+), [^\n]*?)usos:"[^"]*"', troca, t)
velha = re.search(r'    "Royal Society of Chemistry[^\n]*\n', t)
nova = f'    "Wikipedia (inglês), artigo de cada elemento, https://en.wikipedia.org/wiki/<nome do elemento>, acesso em {U["acesso"]}: usos (frases do site, em português, escritas a partir do artigo; as palavras de apoio de cada frase estão em tools/tabela/usos_wp.json). Texto da Wikipedia sob CC BY-SA 4.0.",\n'
if velha: t = t.replace(velha.group(0), nova)
elif 'artigo de cada elemento' not in t: sys.exit('linha de fonte dos usos não encontrada: NADA GRAVADO')
if n != 118: sys.exit(f'{n} elementos trocados, esperava 118: NADA GRAVADO')
open(ALVO, 'w', encoding='utf-8').write(t); print('usos trocados:', n)
