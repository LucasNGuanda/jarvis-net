#!/usr/bin/env python3
"""Converte uma página HTML baixada (Wikipedia ou Wiktionary em inglês) em texto simples.
Uso: python3 -I tools/alemao/html2txt.py <arquivo.html> [id da seção de língua, ex.: German]
Cada linha de tabela vira uma linha de texto com as células separadas por " | " (célula repetida conforme o colspan);
títulos viram linhas "== título ==". Nada é reescrito: só as marcas HTML saem."""
import re, sys, html
def converte(t, secao=None):
    if secao:
        i = t.find('id="%s"' % secao)
        if i < 0: return ""
        i = t.rfind("<", 0, i); j = t.find("<h2", i + 5)
        m = re.search(r'<div class="mw-heading mw-heading2"', t[i + 5:])
        j = i + 5 + m.start() if m else len(t)
        t = t[i:j]
    else:
        i = t.find('id="mw-content-text"'); t = t[i:] if i >= 0 else t
        j = t.find('id="catlinks"'); t = t[:j] if j >= 0 else t
    t = re.sub(r"<(style|script)\b.*?</\1>", "", t, flags=re.S)
    t = re.sub(r'<sup[^>]*class="[^"]*reference[^"]*".*?</sup>', "", t, flags=re.S)
    t = re.sub(r'<span class="mw-editsection.*?</span>\s*</span>', "", t, flags=re.S)
    def cel(m):
        n = re.search(r'colspan="?(\d+)', m.group(1)); n = int(n.group(1)) if n else 1
        return " | " * 0 + "\x01" * n
    t = re.sub(r"<t[dh]\b([^>]*)>", lambda m: "\x02" + cel(m), t)
    t = re.sub(r"<tr\b[^>]*>", "\n\x03", t); t = re.sub(r"</tr>", "\x04\n", t)
    t = re.sub(r"<h([1-6])\b[^>]*>(.*?)</h\1>", lambda m: "\n== " + re.sub(r"<[^>]+>", "", m.group(2)) + " ==\n", t, flags=re.S)
    t = re.sub(r"<(br|/p|/li|/dd|/dt|/div|/table|/ul|/ol|p|li|dd|dt)\b[^>]*>", "\n", t)
    t = re.sub(r"<[^>]+>", "", t); t = html.unescape(t).replace("\xa0", " ")
    t = re.sub(r"\x03([^\x03\x04]*)\x04", lambda m: "\x03" + m.group(1).replace("\n", " "), t)  # uma linha de tabela = uma linha de texto
    sai = []
    for l in t.split("\n"):
        if "\x03" in l or "\x02" in l:
            # junta as células da linha: \x02 abre célula, \x01 repetido = colspan
            partes = l.replace("\x03", "").split("\x02")[1:]
            cs = []
            for p in partes:
                n = len(p) - len(p.lstrip("\x01")); v = re.sub(r"\s+", " ", p.replace("\x01", "")).strip()
                cs += [v] * max(n, 1)
            sai.append("| " + " | ".join(cs))
        else:
            l = re.sub(r"[ \t]+", " ", l).strip()
            if l: sai.append(l)
    return "\n".join(sai)
if __name__ == "__main__":
    print(converte(open(sys.argv[1], encoding="utf-8").read(), sys.argv[2] if len(sys.argv) > 2 else None))
