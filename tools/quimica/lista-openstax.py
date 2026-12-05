#!/usr/bin/env python3
"""Lista os dados dos módulos F a J da Química que vêm da OpenStax e da LibreTexts (licença CC BY-NC-SA 4.0).
Lê tools/quimica/dadosF.json a dadosJ.json e grava docs/DADOS_OPENSTAX_LIBRETEXTS.md. Rodar de novo depois de mexer nos dados.
Uso: python3 tools/quimica/lista-openstax.py"""
import json, os, re, collections
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.join(AQUI, '..', '..')
MODS = [('F', 'Físico-química'), ('G', 'Eletroquímica'), ('H', 'Química orgânica'), ('I', 'Bioquímica e ambiental'), ('J', 'Analítica e coordenação')]
DOMS = {'openstax.org': 'OpenStax', 'chem.libretexts.org': 'LibreTexts'}

def dono(o):
    u = o.get('url') or o.get('endereco') or ''
    if not isinstance(u, str): return None
    for d, n in DOMS.items():
        if d in u: return n
    return None

def anda(o, cam, saida):
    if isinstance(o, dict):
        n = dono(o)
        if n: saida.append((cam, n, o))
        for k, v in o.items(): anda(v, cam + [str(k)], saida)
    elif isinstance(o, list):
        for i, v in enumerate(o): anda(v, cam + [str(i)], saida)

def curto(v, n=70):
    s = v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
    s = re.sub(r'\s+', ' ', s).replace('|', '/')
    return s if len(s) <= n else s[:n - 1] + '…'

linhas = ['# Dados dos módulos F a J da Química que vêm da OpenStax e da LibreTexts', '',
          '*(Gerado por `python3 tools/quimica/lista-openstax.py`; não editar à mão.)*', '',
          'Os livros da OpenStax e as páginas da Chemistry LibreTexts usados aqui estão sob a licença **CC BY-NC-SA 4.0**. Os livros da OpenStax trazem ainda o aviso: "This book may not be used in the training of large language models or otherwise be ingested into large language models or generative AI offerings without OpenStax\'s prior written permission." O autor do site vai pedir essa permissão; enquanto ela não chega, este arquivo declara o uso feito.', '',
          '**Uso feito:** valores de tabela (entalpias, energias de ligação, constantes de equilíbrio, potenciais padrão, pKa, Kps, constantes de formação), nomes e classificações, e exemplos refeitos com outros números. Cada valor fica em `tools/quimica/dados<módulo>.json` com o endereço da página e um trecho curto que o comprova; os temas do site não copiam o texto dos livros. Acesso gratuito aos livros em https://openstax.org.', '']
tot = collections.Counter(); corpo = []
for letra, nome in MODS:
    d = json.load(open(os.path.join(AQUI, f'dados{letra}.json'), encoding='utf-8')); s = []; anda(d, [], s)
    c = collections.Counter(n for _, n, _ in s); tot.update(c)
    pags = collections.Counter((n, o.get('fonte', ''), o.get('url') or o.get('endereco')) for _, n, o in s)
    corpo += [f'## Módulo {letra}: {nome} (`tools/quimica/dados{letra}.json`)', '', 'Entradas: ' + ', '.join(f'{n} {q}' for n, q in sorted(c.items())) + '.', '',
              '### Páginas usadas', '', '| Origem | Fonte (como está no arquivo de dados) | Entradas |', '|---|---|---|']
    corpo += [f'| {n} | [{curto(f, 90)}](<{u}>) | {q} |' for (n, f, u), q in sorted(pags.items(), key=lambda x: (x[0][0], -x[1], x[0][1]))]
    corpo += ['', '### Entradas', '', '| Chave no arquivo | Valor | Origem |', '|---|---|---|']
    corpo += [f'| `{"/".join(cam)}` | {curto(o.get("valor_texto", o.get("valor", "")))} | {n} |' for cam, n, o in s]
    corpo.append('')
linhas += ['**Totais:** ' + ', '.join(f'{n} {q} entradas' for n, q in sorted(tot.items())) + '.', ''] + corpo
open(os.path.join(RAIZ, 'docs', 'DADOS_OPENSTAX_LIBRETEXTS.md'), 'w', encoding='utf-8').write('\n'.join(linhas))
print('gravado: docs/DADOS_OPENSTAX_LIBRETEXTS.md;', dict(tot), 'linhas', len(linhas))
