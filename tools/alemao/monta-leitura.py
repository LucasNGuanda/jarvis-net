#!/usr/bin/env python3
"""Alemão, aba Leitura: junta as fontes baixadas em tools/alemao/dadosDL.json (valor literal + de onde veio).
uso: python3 -I tools/alemao/monta-leitura.py <pasta com os arquivos baixados>
A pasta tem:
  tat/*.json        respostas da API do Tatoeba (api_v0/search, de alemão para inglês); cada frase traz a própria licença e o autor
  ff_*.html         Wiktionary em inglês, "Appendix:False friends between English and German"
  brei_de.html      Wikisource em alemão, "Der süße Brei (1857)" (irmãos Grimm, 7ª edição, 1857; grafia do original)
  brei_en.html      Wikisource em inglês, "Grimm's Household Tales, Volume 2/Sweet Porridge" (tradução de Margaret Hunt, 1884)
  ein_de.html       Wikisource em alemão, "Zur Elektrodynamik bewegter Körper" (A. Einstein, Annalen der Physik, 1905; grafia do original)
  ein_en.html       Wikisource em inglês, "On the Electrodynamics of Moving Bodies (1920 edition)" (tradução de Meghnad Saha, 1920)
Os verbetes do Wiktionary (vocabulário, palavrinhas) continuam entrando pelo monta-dados.py, em dadosD.json.
Nada aqui é escolhido nem traduzido: a escolha das frases, o nível e a tradução para o português ficam no gerador (gera-alemao.py)."""
import json, os, re, sys, glob, html, datetime
P = sys.argv[1]
def texto(arq):
    s = open(os.path.join(P, arq), encoding="utf8").read()
    t = s[s.find("mw-content-text"):]
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", t, flags=re.S)
    return s, t

# ---------- Tatoeba ----------
frases = {}
for f in sorted(glob.glob(os.path.join(P, "tat", "*.json"))):
    try: d = json.load(open(f, encoding="utf8"))
    except Exception: continue
    for r in d.get("results", []):
        if r.get("lang") != "deu": continue
        lic = r.get("license") or ""
        if lic not in ("CC BY 2.0 FR", "CC0 1.0"): continue
        tr = [t for grupo in r.get("translations", [])[:1] for t in grupo if t.get("lang") == "eng" and t.get("isDirect")]
        if not tr: continue
        autor = (r.get("user") or {}).get("username")
        if not autor: continue
        frases[r["id"]] = {"id": r["id"], "de": r["text"], "en": tr[0]["text"], "en_id": tr[0]["id"], "lic": lic, "autor": autor}
tatoeba = {"fonte": "Tatoeba (tatoeba.org), API api_v0/search, de alemão para inglês",
           "url": "https://tatoeba.org/en/sentences/show/<id>", "obs": "cada item é a cópia literal da resposta (id, texto, licença, autor; primeira tradução direta em inglês e o id dela); cada frase traz a licença e o autor no próprio item (campos license e user.username da resposta); a tradução é a primeira tradução DIRETA em inglês; a resposta não traz autor nem licença da tradução",
           "frases": sorted(frases.values(), key=lambda x: x["id"])}

# ---------- falsos amigos (apêndice do Wiktionary) ----------
falsos = {"linhas": []}
ff = [a for a in os.listdir(P) if a.startswith("ff_") and "between_English_and_German" in a]
if ff:
    s, t = texto(ff[0])
    falsos["url"] = "https://en.wiktionary.org/wiki/Appendix:False_friends_between_English_and_German"
    falsos["fonte"] = "Wiktionary (en), Appendix:False friends between English and German"
    m = re.search(r"This is a list of English-German false friends[^<]*", t)
    falsos["abertura"] = html.unescape(m.group(0)).strip() if m else ""
    for r in re.findall(r"<tr[^>]*>(.*?)</tr>", t, flags=re.S):
        c = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", x))).strip() for x in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", r, flags=re.S)]
        if len(c) == 4 and c[0] != "German word":
            falsos["linhas"].append({"de": c[0], "en_de": c[1], "en": c[2], "de_en": c[3], "trecho": " | ".join(c)})
        elif len(c) == 4: falsos["cab"] = c

# ---------- texto em domínio público: Grimm, "Der süße Brei" (1857), e a tradução de Margaret Hunt (1884) ----------
textos = {}
if os.path.exists(os.path.join(P, "brei_de.html")) and os.path.exists(os.path.join(P, "brei_en.html")):
    s, t = texto("brei_de.html"); t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", t)))
    m = re.search(r"103\. Der süße Brei\. (Es war einmal .*?der mußte sich durchessen\.)", t)
    de = m.group(1).strip()
    de = re.sub(r"\s*\[\d+\]\s*", " ", de)
    s2, t2 = texto("brei_en.html"); t2 = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", t2)))
    m2 = re.search(r"SWEET PORRIDGE\. (There was a poor .*?eat his way back\.)", t2)
    textos["brei"] = {"titulo": "Der süße Brei", "titulo_en": "Sweet Porridge", "de": de, "en": m2.group(1).strip(),
                      "fonte_de": "Wikisource (de): Der süße Brei (1857), irmãos Grimm, Kinder- und Haus-Märchen, vol. 2, 7ª edição, Göttingen, 1857, p. 90",
                      "url_de": "https://de.wikisource.org/wiki/Der_s%C3%BC%C3%9Fe_Brei_(1857)",
                      "grafia": re.search(r"Die Schreibweise folgt dem Originaltext\.", t).group(0),
                      "fonte_en": "Wikisource (en): Grimm's Household Tales, Volume 2, 103. Sweet Porridge, tradução de Margaret Raine Hunt (1884)",
                      "url_en": "https://en.wikisource.org/wiki/Grimm%27s_Household_Tales,_Volume_2/Sweet_Porridge"}

# ---------- texto científico em domínio público: Einstein, 1905 (introdução e começo do § 1), e a tradução de M. Saha (1920) ----------
def limpo(arq):
    s = open(os.path.join(P, arq), encoding="utf8").read(); m = re.search(r'<div[^>]*class="mw-content-ltr mw-parser-output"', s); t = s[m.start():]
    t = re.sub(r"(?s)<(script|style|math|annotation)[^>]*>.*?</\1>", " ¤ ", t)          # ¤ = fórmula tirada
    t = re.sub(r"<(p|div|br|h\d|li|tr)[^>]*>", "\n", t); t = html.unescape(re.sub(r"<[^>]+>", "", t))
    t = "\n".join(l for l in t.split("\n") if '"template"' not in l)
    return re.sub(r"\s+", " ", t)
if os.path.exists(os.path.join(P, "ein_de.html")) and os.path.exists(os.path.join(P, "ein_en.html")):
    td, te = limpo("ein_de.html"), limpo("ein_en.html")
    m = re.search(r"(Daß die Elektrodynamik Maxwells .*?sind gleichzeitige Ereignisse\.“)", td); m2 = re.search(r"(It is well known that .*?are synchronous events\.)", te)
    pd = re.findall(r"This work is in the public domain in the United States because it was published before January 1, 1931\.|The longest-living author of this work died in 19\d\d, so this work is in the public domain in countries and areas where the copyright term is the author's life plus \d+ years or less\.", te)
    textos["einstein"] = {"titulo": "Zur Elektrodynamik bewegter Körper", "titulo_en": "On the Electrodynamics of Moving Bodies", "de": m.group(1).strip(), "en": m2.group(1).strip(),
                          "fonte_de": "Wikisource (de): Zur Elektrodynamik bewegter Körper, Albert Einstein, Annalen der Physik (ser. 4), 17, p. 891–921, Leipzig, 1905",
                          "url_de": "https://de.wikisource.org/wiki/Zur_Elektrodynamik_bewegter_K%C3%B6rper",
                          "grafia": re.search(r"Die Schreibweise folgt dem Originaltext\.", td).group(0),
                          "fonte_en": "Wikisource (en): On the Electrodynamics of Moving Bodies (1920 edition), tradução de Meghnad Saha (1920)",
                          "url_en": "https://en.wikisource.org/wiki/On_the_Electrodynamics_of_Moving_Bodies_(1920_edition)",
                          "nota_en": re.search(r"Saha's translation of Einstein's paper is mostly complete and literal\. However, some passages were shortened, slightly changed and/or omitted\.", te).group(0),
                          "dominio": pd}

sai = {"gerado": datetime.date.today().isoformat(), "tatoeba": tatoeba, "falsos_amigos": falsos, "textos": textos}
json.dump(sai, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dadosDL.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
print("dadosDL.json: %d frases do Tatoeba, %d linhas de falsos amigos, %d textos" % (len(tatoeba["frases"]), len(falsos["linhas"]), len(textos)))
if "einstein" in textos: print("einstein:", len(textos["einstein"]["de"].split()), "palavras em alemão,", len(textos["einstein"]["en"].split()), "em inglês;", len(textos["einstein"]["dominio"]), "frases de domínio público")
if textos: print(textos["brei"]["de"][:120], "...", textos["brei"]["de"][-90:]); print(len(textos["brei"]["de"].split()), "palavras")
