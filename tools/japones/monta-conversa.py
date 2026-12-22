#!/usr/bin/env python3
"""Monta tools/japones/dadosJC.json (aba Conversação do japonês) a partir das respostas baixadas da API do Tatoeba.

Uso: python3 -I tools/japones/monta-conversa.py <pasta com as respostas>
  A pasta tem um par de arquivos por consulta: <x>.json (resposta literal de
  https://tatoeba.org/en/api_v0/search?from=jpn&to=eng&query=<consulta>&orphans=no&unapproved=no&sort=words&word_count_max=14)
  e <x>.q (a consulta, em texto).

Mesmas regras do bloco 24 de tools/japones/monta-dados.py (as frases da aba Leitura): só entra frase com licença
CC BY 2.0 FR ou CC0 1.0 (lida na própria frase), autor, tradução inglesa DIRETA e transcrição em kana (script Hrkt)
marcada como revisada (needsReview falso). A transcrição ([base|leitura]) tem de refazer a frase letra por letra.
Nada é escrito à mão aqui: as escolhas e as traduções para o português ficam no gerador, tools/japones/gera-conversa.py.
"""
import glob, json, os, re, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
PASTA = sys.argv[1]
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LIC = ("CC BY 2.0 FR", "CC0 1.0")


def furi(txt, hrkt):
    seg, pos = [], 0
    for m in re.finditer(r"\[([^\]]*)\]", hrkt):
        if m.start() > pos:
            seg.append([hrkt[pos:m.start()], None])
        p = m.group(1).split("|"); base, rs = p[0], p[1:]
        if len(rs) == 1:
            seg.append([base, rs[0]])
        elif len(rs) == len(base):
            for ch, r in zip(base, rs):
                if r == "" and seg and seg[-1][1] is not None:
                    seg[-1] = [seg[-1][0] + ch, seg[-1][1]]
                else:
                    seg.append([ch, r])
        else:
            return None
        pos = m.end()
    if pos < len(hrkt):
        seg.append([hrkt[pos:], None])
    return seg if "".join(s[0] for s in seg) == txt else None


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
    n = 0
    for r in d.get("results", []):
        if r.get("lang") != "jpn" or r.get("license") not in LIC or not (r.get("user") or {}).get("username"):
            continue
        tr = [t for grupo in (r.get("translations") or [])[:1] for t in grupo if t.get("lang") == "eng" and t.get("isDirect")]
        tc = [t for t in (r.get("transcriptions") or []) if t.get("script") == "Hrkt" and t.get("needsReview") is False]
        if not tr or not tc:
            continue
        seg = furi(r["text"], tc[0]["text"])
        if seg is None:
            continue
        i = str(r["id"])
        x = frases.setdefault(i, {"id": i, "jp": r["text"], "en": tr[0]["text"], "en_id": tr[0]["id"], "lic": r["license"],
                                  "autor": r["user"]["username"], "hrkt": tc[0]["text"], "seg": seg, "q": []})
        if consulta not in x["q"]:
            x["q"].append(consulta)
        n += 1
    consultas[consulta] = n
if erros:
    sys.exit("\n".join(erros))
sai = {"tatoeba": {"fonte": "Tatoeba (tatoeba.org), API api_v0/search, de japonês para inglês",
                   "url": "https://tatoeba.org/en/sentences/show/",
                   "obs": "cópia literal da resposta: id, texto, licença e autor da frase; a primeira tradução DIRETA em inglês e o id dela; a transcrição em kana (furigana) revisada; q = consultas que acharam a frase",
                   "consultas": consultas, "frases": frases}}
json.dump(sai, open(os.path.join(R, "tools", "japones", "dadosJC.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("dadosJC.json: %d frases de %d consultas" % (len(frases), len(consultas)))
