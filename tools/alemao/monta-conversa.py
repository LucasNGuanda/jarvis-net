#!/usr/bin/env python3
"""Monta tools/alemao/dadosDC.json (aba Conversação do alemão) a partir das respostas baixadas da API do Tatoeba.

Uso: python3 -I tools/alemao/monta-conversa.py <pasta com as respostas>
  A pasta tem um par de arquivos por consulta: <x>.json (resposta literal de
  https://tatoeba.org/en/api_v0/search?from=deu&to=eng&query="<consulta>"&orphans=no&unapproved=no&sort=words&word_count_max=9)
  e <x>.q (a consulta, em texto).

Cada frase guardada é a cópia literal da resposta: id, texto, licença e autor (campos license e user.username) e a
primeira tradução DIRETA em inglês (com o id dela). Só entram frases com licença CC BY 2.0 FR ou CC0 1.0.
Nada é escrito à mão aqui: as escolhas (que frase vai em que cena) e as traduções para o português ficam no gerador,
tools/alemao/gera-conversa.py.
"""
import json, os, sys, glob

if len(sys.argv) < 2:
    sys.exit(__doc__)
PASTA = sys.argv[1]
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LIC = ("CC BY 2.0 FR", "CC0 1.0")
frases, consultas, erros = {}, {}, []
for arq in sorted(glob.glob(os.path.join(PASTA, "*.json"))):
    q = arq[:-5] + ".q"
    if not os.path.exists(q):
        continue
    consulta = open(q, encoding="utf-8").read().strip()
    try:
        d = json.load(open(arq, encoding="utf-8"))
    except Exception:
        erros.append("resposta ilegível: " + os.path.basename(arq)); continue
    ids = []
    for s in d.get("results", []):
        if s.get("lang") != "deu" or s.get("license") not in LIC:
            continue
        tr = None
        for grupo in (s.get("translations") or [])[:1]:  # o primeiro grupo da resposta = traduções diretas
            for t in grupo:
                if t.get("lang") == "eng":
                    tr = t; break
        if not tr:
            continue
        sid = str(s["id"])
        ids.append(sid)
        frases[sid] = {"id": s["id"], "texto": s["text"], "licenca": s["license"],
                       "autor": (s.get("user") or {}).get("username") or "",
                       "en": tr["text"], "en_id": tr["id"]}
    consultas[consulta] = ids

if erros:
    sys.exit("\n".join(erros))
sai = {
    "tatoeba": {
        "fonte": "Tatoeba (tatoeba.org), API api_v0/search, de alemão para inglês",
        "url": "https://tatoeba.org/en/sentences/show/<id>",
        "obs": "cada item é a cópia literal da resposta (id, texto, licença, autor; primeira tradução DIRETA em inglês e o id dela); só frases com licença CC BY 2.0 FR ou CC0 1.0; a resposta não traz autor nem licença da tradução",
        "consultas": consultas,
        "frases": frases,
    }
}
destino = os.path.join(R, "tools", "alemao", "dadosDC.json")
json.dump(sai, open(destino, "w", encoding="utf-8"), ensure_ascii=False, indent=1, sort_keys=True)
print("dadosDC.json:", len(frases), "frases de", len(consultas), "consultas")
