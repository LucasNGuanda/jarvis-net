#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Monta tools/japones/dadosJA.json a partir do texto bruto (wikitexto) de artigos da Wikipedia em inglês.
Uso: python3 -I tools/japones/monta-dados.py <pasta com os .txt da Wikipedia> [pasta com os verbetes brutos do Wiktionary]
Cada valor guardado vem com o TRECHO literal da fonte de onde saiu. Nada aqui é escrito de memória.
Baixar: https://en.wikipedia.org/w/index.php?title=<Artigo>&action=raw (um pedido a cada ~10 s)."""
import json, os, re, sys

PASTA = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__))
URL = "https://en.wikipedia.org/wiki/"
LIC = "CC BY-SA 4.0"

def le(nome):
    with open(os.path.join(PASTA, nome + ".txt"), encoding="utf-8") as f:
        return f.read()

def secao(txt, ini, fim):
    a = txt.index(ini); b = txt.index(fim, a + len(ini))
    return txt[a:b]

erros = []
sai = {"fontes": [], "kana": {}, "notas": {}}

# ---------------------------------------------------------------- 1. tabela de romanização (hiragana, katakana, Hepburn)
hep = le("Hepburn_romanization")
sai["fontes"].append({"nome": "Wikipedia (en), Hepburn romanization", "url": URL + "Hepburn_romanization", "lic": LIC})
tab = secao(hep, "== Romanization charts ==", "=== Extended katakana ===")
assert "Each entry contains [[hiragana]], [[katakana]], and Hepburn romanization, in that order." in tab
CEL = re.compile(r"(?:\{\{(red|blue)\|)?(\S+?) (\S+?) \{\{transliteration\|ja\|hepburn\|([^}|]+)\}\}")
linhas = []
bloco = 0  # 0 = sem marca; 1 = com dakuten / handakuten (depois da linha vazia do meio da tabela)
viu = False
for pedaco in tab.split("\n|-")[1:]:
    ls = [x for x in pedaco.split("\n")[1:] if x.strip()]
    if not ls:
        continue
    if ls[0].strip() == '|colspan="8"|':
        if viu and linhas:
            bloco = 1 if any(x["mono"] for x in linhas) and len(linhas) > 5 else bloco
        continue
    if not CEL.search(pedaco):
        continue
    viu = True
    prim = ls[0]
    cels = prim.lstrip("|").split("||")
    mono = []
    col = 0
    for c in cels:
        m = CEL.search(c)
        span = re.search(r'colspan="(\d+)"', c)
        if m:
            mono.append({"col": col, "h": m.group(2), "k": m.group(3), "r": m.group(4), "marca": {"red": "antiga", "blue": "rara"}.get(m.group(1)), "trecho": c.strip()})
            col += 1
        else:
            col += int(span.group(1)) if span else 1
    comb = []
    for x in ls[1:]:
        m = CEL.search(x.split("|")[-1] if "transliteration" in x.split("|")[-1] else x[x.rfind("|", 0, x.find("{{transliteration")) + 1:])
        if m:
            comb.append({"col": len(comb), "h": m.group(2), "k": m.group(3), "r": m.group(4), "trecho": x.strip()})
    linhas.append({"bloco": bloco, "mono": mono, "comb": comb})
sai["kana"]["linhas"] = linhas
sai["kana"]["legenda"] = [x.strip() for x in tab.split("\n") if x.startswith("* ")]
sai["kana"]["legenda"] = [re.sub(r"<ref.*?(</ref>|/>)", "", x) for x in sai["kana"]["legenda"]]

# ---------------------------------------------------------------- 2. tabela do hiragana com a pronúncia (IPA)
hi = le("Hiragana")
sai["fontes"].append({"nome": "Wikipedia (en), Hiragana", "url": URL + "Hiragana", "lic": LIC})
th = secao(hi, "==Table of hiragana==", "=== Spelling–phonology correspondence ===")
IPA = re.compile(r"\{\{big\|(?:\[\[)?([^\]}|<]+?)(?:\]\])?(?:<ref[^>]*/>)?\}\}<br ?/?>\s*([^{<]*?)\s*(?:\{\{efn\|.*?\.\}\})?\s*(?:<br ?/>)?\s*\{\{IPA\|ja\|([^|}]*)\|")
ipa = {}
for m in IPA.finditer(th):
    k = m.group(1).strip()
    if k in ipa:
        erros.append("IPA repetido: " + k)
    ipa[k] = {"rom": m.group(2).replace("'", "").strip(), "ipa": m.group(3).strip(), "trecho": m.group(0)}
sai["kana"]["ipa"] = ipa

# ---------------------------------------------------------------- 3. frases de regra (notas), guardadas ao pé da letra
def limpa(s):
    s = re.sub(r"<ref[^>]*?/>", "", s); s = re.sub(r"<ref.*?</ref>", "", s, flags=re.S)
    s = re.sub(r"\{\{(?:lang|nihongo2)\|(?:ja\|)?(?:\{\{nowrap\|)?([^{}|]+)\}*", r"\1", s)
    s = re.sub(r"\{\{IPA\|ja\|([^|}]*)\|?\}\}", r"[\1]", s); s = re.sub(r"\{\{IPA\|([^|}]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{(?:translit|[Tt]ransliteration)\|ja\|(?:hepburn\|)?([^|}]*)(?:\|[^}]*)?\}\}", r"\1", s)
    s = re.sub(r"\{\{nowrap\|([^{}]*)\}\}", r"\1", s); s = s.replace("{{nowrap|", "")
    s = re.sub(r"\{\{(?:red|blue)\|([^{}]*)\}\}", r"\1", s); s = re.sub(r"^\* ", "", s)
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = s.replace("&nbsp;", " ").replace("'''", "").replace("''", "")
    return re.sub(r"\s+", " ", s).strip()

def nota(chave, pagina, txt, comeco, fim=None):
    """guarda a frase da fonte que começa em `comeco` (até o ponto final seguinte, ou até `fim`)"""
    a = txt.find(comeco)
    if a < 0:
        erros.append("nota sem trecho: " + chave); return
    b = txt.index(fim, a) + len(fim) if fim else txt.index(". ", a) + 1
    bruto = txt[a:b]
    sai["notas"][chave] = {"en": limpa(bruto), "pagina": pagina, "trecho": bruto[:400]}

nota("mora", "Hiragana", hi, "With few exceptions, each [[mora (linguistics)|mora]]", "in each system.")
nota("dakuten", "Hiragana", hi, "By adding a ''[[dakuten]]'' marker", "(also [[U (kana)|''u'']]→''v(u)'').")
nota("handakuten", "Hiragana", hi, "Hiragana beginning with an ''h'' (or ''f'') sound can also add", "to a ''p''.")
nota("yoon", "Hiragana", hi, "A small version of the hiragana for ''ya'', ''yu'', or ''yo''", "to hiragana ending in ''i''.")
nota("yoon2", "Hiragana", hi, "This changes the ''i'' vowel sound to a glide", "to ''a'', ''u'' or ''o''.")
nota("sokuon", "Hiragana", hi, "A small ''tsu'' {{lang|ja|っ}}, called a ''[[sokuon]]''", "(doubled).")
nota("sokuon_n", "Hiragana", hi, "However, it cannot be used to double an ''n''", "\"all\").")
nota("ha", "Hiragana", hi, "* {{lang|ja|[[は]]}} is pronounced", "{{IPA|ja|ha|}}).")
nota("he", "Hiragana", hi, "* {{lang|ja|[[へ]]}} is pronounced", "{{IPA|ja|he|}}).")
nota("wo", "Hiragana", hi, "{{lang|ja|を}} is transliterated as", "[[Nippon-shiki]].")
nota("grade", "Hiragana", hi, "These are conceived as a 5×10 grid", "\"Fifty Sounds\")")
ka = le("Katakana")
sai["fontes"].append({"nome": "Wikipedia (en), Katakana", "url": URL + "Katakana", "lic": LIC})
nota("kata_parecidas", "Katakana", ka, "Characters {{translit|ja|shi}} {{lang|ja|シ}}", "the slant and stroke shape.")
nota("hep_wo", "Hepburn romanization", hep, "* ‡ — The characters in {{blue|blue}} are rarely used", "in modern Japanese,")
nota("hep_antigas", "Hepburn romanization", hep, "* † — The characters in {{red|red}} are historical characters", "in modern Japanese.")
sai["notas_brutas"] = {"katakana_uso": [limpa(x) for x in secao(ka, "====Usage====", "=== Ainu ===").split("\n") if len(x) > 80][:14],
                       "hiragana_uso": [limpa(x) for x in secao(hi, "==Writing system==", "==Table of hiragana==").split("\n") if len(x) > 80][:14]}

# ---------------------------------------------------------------- 4. palavras de exemplo da página de romanização (kana, leitura, sentido)
def chaves(txt, ini):
    """conteúdo de {{...}} que começa em `ini` (conta as chaves aninhadas)"""
    n = 0; i = ini
    while i < len(txt):
        if txt.startswith("{{", i): n += 1; i += 2; continue
        if txt.startswith("}}", i):
            n -= 1; i += 2
            if n == 0: return txt[ini + 2:i - 2]
            continue
        i += 1
    return ""
def kana_de(c):
    """de '{{Ruby|数|すう}}{{Ruby|学|がく}}' ou '案内（あんない）' tira a escrita em kana e a escrita com kanji"""
    c = c.split("|", 1)[1] if c.startswith("nihongo2|") else c
    m = re.search(r"（(.+?)）", c)
    if m: return m.group(1), c[:m.start()]
    return re.sub(r"\{\{Ruby\|[^|{}]*\|([^{}]*)\}\}", r"\1", c), re.sub(r"\{\{Ruby\|([^|{}]*)\|[^{}]*\}\}", r"\1", c)
TR = re.compile(r"\{\{transliteration\|ja\|hepburn\|([^}|]+)\}\}")
ASPA = chr(39)
def sem_modelos(t):
    for _ in range(4): t = re.sub(r"\{\{[^{}]*\}\}", "", t)
    return re.sub(r"<ref.*?(</ref>|/>)", "", t).replace(ASPA * 3, "").replace(ASPA * 2, "")
exs = []
def ex(grupo, pedaco, qual):
    """qual: índice da transliteração que é a palavra inteira (-1 = a última)"""
    i = pedaco.find("{{nihongo2|")
    if i < 0: return
    k, kj = kana_de(chaves(pedaco, i))
    resto = pedaco[i:].split("<br>")[0]
    trs = TR.findall(resto)
    if not trs: return
    limpo = sem_modelos(re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", resto))
    g = re.search(ASPA + "([^" + ASPA + "]+)" + ASPA, limpo)
    en = g.group(1).strip() if g else limpo.split("\u2013")[-1].strip(" :()")
    exs.append({"grupo": grupo, "kana": k, "kanji": kj if kj != k else "", "rom": trs[qual], "en": en, "trecho": resto.strip()[:300]})
lv = secao(hep, "=== Long vowels ===", "==== Variations ====")
t1 = secao(lv, "|+ Vowels part of the same morpheme", "|}")
for linha in t1.split("\n|-")[1:]:
    cel = [c for c in linha.split("\n") if c.startswith("|")]
    if cel: ex("longa_mesmo", cel[-1], -1)
t2 = secao(lv, "|+Vowels part of separate morphemes", "|}")
for linha in t2.split("\n|-")[1:]:
    cel = [c for c in linha.split("\n") if c.startswith("|")]
    if cel: ex("longa_sep", cel[-1], 2)
for l in secao(lv, "All other vowel combinations", "==== Loanwords ====").split("\n"):
    if l.startswith("* "): ex("outras", l, 2 if l.count("{{transliteration") >= 3 else -1)
lw = secao(lv, "==== Loanwords ====", "Adjacent vowels in loanwords")
for l in lw.split("\n"):
    if l.startswith("* "): ex("emprest", l, -1)
for l in lv[lv.index("Adjacent vowels in loanwords"):].split("\n"):
    if l.startswith("* "): ex("emprest_sep", l, -1)
sn = secao(hep, "=== Syllabic " + ASPA * 2 + "n" + ASPA * 2 + " ===", "=== Long consonants ===")
for l in sn[sn.index("In " + ASPA * 3 + "modified Hepburn" + ASPA * 3):].split("\n"):
    if l.startswith("* "): ex("n", l, 0)
lc = secao(hep, "=== Long consonants ===", "== Romanization charts ==")
for l in lc.split("\n"):
    if l.startswith("* "): ex("sokuon", l, 0)
sai["hepburn_ex"] = exs
nota("hep_longa", "Hepburn romanization", hep, "In Hepburn, vowel combinations that form a long sound", "are written separately:")
nota("hep_emprest", "Hepburn romanization", hep, "In foreign [[loanword]]s, long vowels followed by", "with macrons:")
nota("hep_n", "Hepburn romanization", hep, "It is written " + ASPA * 2 + "n" + ASPA * 3 + " (with an apostrophe)", "y" + ASPA * 2 + ".")
nota("hep_sokuon", "Hepburn romanization", hep, "Elongated (or \"[[gemination|geminate]]\") consonant sounds", "tch" + ASPA * 2 + ".")
nota("hep_wa", "Hepburn romanization", hep, "* When {{nihongo2|は}} is used as a particle, it is written", "{{transliteration|ja|hepburn|wa}}.")

# ---------------------------------------------------------------- 5. kanji do primeiro ano (lista "Kyōiku kanji") e as leituras em kana do Wiktionary
# Segundo argumento (opcional): pasta com o texto bruto dos verbetes do Wiktionary em inglês, um arquivo <kanji>.txt por verbete
# (https://en.wiktionary.org/w/index.php?title=<kanji>&action=raw, um pedido a cada 30 s).
kk = le("Kyōiku_kanji")
sai["fontes"].append({"nome": "Wikipedia (en), Kyōiku kanji", "url": URL + "Ky%C5%8Diku_kanji", "lic": LIC})
g1 = secao(kk, "===First grade (80 kanji)===", "===Second grade")
tracos = {}
for m in re.finditer(r"\|\s*(\d+)\s*\|\|\s*\d+\s*\|\|\s*\{\{lang\|ja\|([^}]+)\}\}", secao(kk, "==List by number of strokes==", "|}")):
    for c in m.group(2): tracos[c] = int(m.group(1))
kanji = []
for bloco in g1.split("|-")[1:]:
    b = bloco.strip()
    m = re.match(r"\|\s*(\d+)\s*\|\|\s*\{\{lang\|ja\|\[\[wikt:(.)#Japanese\|(.)\]\](?:\|italic=no)?\}\}\s*\|\|(.*?)\|\|(.*?)\|\|(.*?)(?:\|\|\s*(\d+)\s*|\n\s*\|\s*(\d+)\s*)(?:\n\|\})?$", b, re.S)
    if not m: erros.append("linha de kanji que não sei ler: " + b[:80]); continue
    n, k, k2, sent, on, kun, t1, t2 = m.groups()
    lst = lambda x: [y.strip() for y in x.split(",") if y.strip()]
    tr = int(t1 or t2)
    if k != k2: erros.append("kanji do link diferente do mostrado: " + b[:60])
    if tracos.get(k) != tr: erros.append("traços de %s: tabela %s, lista por traços %s" % (k, tr, tracos.get(k)))
    kanji.append({"n": int(n), "k": k, "en": sent.strip(), "on": lst(on), "kun": lst(kun), "tracos": tr, "trecho": re.sub(r"\s+", " ", b)})
if len(kanji) != 80 or [x["n"] for x in kanji] != list(range(1, 81)): erros.append("esperava os 80 kanji do primeiro ano em ordem, li %d" % len(kanji))
nota("kj_lista", "Kyōiku kanji", kk, "The {{nihongo|", "sixth grade.")
sai["kanji1"] = kanji

WT = sys.argv[2] if len(sys.argv) > 2 else None
wt = {}
def sec_ja(s):
    i = s.find("==Japanese==")
    if i < 0: return None
    m = re.search(r"\n==[^=\n]+==\n", s[i + 12:])
    return s[i:i + 12 + m.start()] if m else s[i:]
if WT:
    sai["fontes"].append({"nome": "Wiktionary (en), verbetes dos kanji", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})
    for x in kanji:
        cam = os.path.join(WT, x["k"] + ".txt")
        if not os.path.exists(cam): continue
        bruto = open(cam, encoding="utf-8").read()
        if "<!DOCTYPE html>" in bruto[:200]: continue  # página de erro do servidor: baixar de novo
        t = sec_ja(bruto)
        if not t: erros.append("verbete de %s sem seção Japanese" % x["k"]); continue
        m = re.search(r"\{\{ja-readings(.*?)\n\}\}", t, re.S) or re.search(r"\{\{ja-readings(.*?)\}\}", t, re.S)
        if not m: erros.append("verbete de %s sem {{ja-readings}}" % x["k"]); continue
        lei = {}
        for campo, val in re.findall(r"\|\s*(goon|kanon|toon|kanyoon|soon|on|kun|nanori)\s*=\s*([^|\n}]*)", m.group(1)):
            itens = []
            for it in val.split(","):
                it = it.strip()
                if not it: continue
                moderno = it.split("<")[0].strip()
                itens.append({"bruto": it, "kana": re.sub(r"[-.\s]", "", moderno), "corte": moderno})
            lei[campo] = itens
        g = re.search(r"\{\{ja-kanji\|[^}]*grade=(\w+)", t)
        nomes = sorted(set(re.findall(r"\{\{ja-noun\|([ぁ-ゖー]+)[|}]", t)))
        wt[x["k"]] = {"leituras": lei, "grade": g.group(1) if g else None, "substantivos": nomes, "trecho": re.sub(r"\s+", " ", m.group(0))[:900]}
sai["kanji_wt"] = wt

# ---------------------------------------------------------------- 6. katakana: usos, extensões e palavras com a leitura
kat = le("Katakana")
uso = secao(kat, "====Usage====", "=== Ainu ===")
nota("kt_uso", "Katakana", uso, "In modern Japanese, katakana is most often used", "gairaigo''.")
nota("kt_nomes", "Katakana", uso, "Similarly, katakana is usually used for country names", "personal names.")
nota("kt_onomat", "Katakana", uso, "Katakana are also used for onomatopoeia", "represent sounds")
nota("kt_cient", "Katakana", uso, "Technical and scientific terms", "written in katakana.")
nota("kt_empresas", "Katakana", uso, "Katakana are often (but not always) used for transcription of Japanese company names.", None)
nota("kt_placas", "Katakana", uso, "Katakana are commonly used on signs", "billboards]])")
ext_txt = secao(kat, "===== Extensions =====", "====Usage====")
nota("kt_ext", "Katakana", ext_txt, "More often, they are used in katakana as", "standard katakana.")
nota("hep_ext", "Hepburn romanization", hep, "These combinations are used mainly to represent the sounds", "other languages.")
kex = []
for m in re.finditer(r"\{\{[Nn]ihongo krt\|([^|}]*)\|([ァ-ヺー]+)\|([^|}]*)[^}]*\}\}", uso):
    a = max(0, m.start() - 160)
    kex.append({"k": m.group(2), "r": m.group(3), "en": m.group(1).strip('"'), "trecho": limpa(uso[a:m.end()])[-260:], "de": "uso"})
for m in re.finditer(r"([ァ-ヺー]{3,}) ''([A-Za-zāīūēō]+)'' \(\"([^\"]+)\"\)", ext_txt):
    kex.append({"k": m.group(1), "r": m.group(2), "en": m.group(3), "trecho": m.group(0), "de": "ext"})
m = re.search(r"in (ウィキペディア) ''(Wikipedia)''", ext_txt)
if m: kex.append({"k": m.group(1), "r": m.group(2), "en": "Wikipedia", "trecho": m.group(0), "de": "ext"})
if len(kex) < 9: erros.append("esperava pelo menos 9 palavras em katakana com leitura na página Katakana, li %d" % len(kex))
sai["kata_ex"] = kex
et = secao(hep, "=== Extended katakana ===", "\n|}")
tabx = et[et.index("{|"):]
CORES = {"#fc9": "geral", "#9cf": "precisa"}
extk = []
for row in tabx.split("\n|-")[1:]:
    m = re.match(r"\s*style=\"[^\"]*background:(#\w+)", row); rc = m.group(1) if m else None
    for cel in re.findall(r"^\|(.*)$", row, re.M):
        mm = re.search(r"(?:style=\"background:(#\w+);\"[^|]*\|)?\s*([ァ-ヺー]+) \{\{transliteration\|ja\|hepburn\|([^}]+)\}\}(\S*)", cel)
        if mm: extk.append({"k": mm.group(2), "r": mm.group(3), "cor": CORES.get(mm.group(1) or rc, "outra"), "marca": mm.group(4), "trecho": cel.strip()[:160]})
if len(extk) != 64: erros.append("esperava 64 combinações estendidas, li %d" % len(extk))
sai["kata_ext"] = extk
sai["kata_ext_legenda"] = limpa(et[et.index("Digraphs with"):et.index("{|")])
# palavras em katakana do Wiktionary (terceiro uso da pasta dos verbetes brutos): leitura = a própria palavra; sentido e origem do verbete
kwt = {}
if WT:
    for nome in sorted(os.listdir(WT)):
        w = nome[:-4]
        if not nome.endswith(".txt") or not re.fullmatch(r"[ァ-ヺー]{2,}", w): continue
        bruto = open(os.path.join(WT, nome), encoding="utf-8").read()
        if "<!DOCTYPE html>" in bruto[:200]: continue
        t = sec_ja(bruto)
        if not t: continue
        defs = [limpa(re.sub(r"\{\{[^{}]*\}\}", "", d)).strip(" :;,") for d in re.findall(r"^# ([^\n]+)", t, re.M)]
        defs = [d for d in defs if d]
        em = re.search(r"\{\{(?:bor|bor\+|der|lbor)\|ja\|(\w[\w-]*)\|([^|}]+)", t)
        cl = re.search(r"\{\{ja-(noun|pos\|proper|pos\|[a-z]+|verb|adj)", t)
        if not defs: continue
        kwt[w] = {"defs": defs[:4], "lingua": em.group(1) if em else None, "origem": em.group(2) if em else None, "classe": cl.group(1) if cl else None, "trecho": (em.group(0) + " … " if em else "") + "# " + defs[0]}
sai["kata_wt"] = kwt

if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit(1)
with open(os.path.join(AQUI, "dadosJA.json"), "w", encoding="utf-8") as f:
    json.dump(sai, f, ensure_ascii=False, indent=1)
n = sum(len(x["mono"]) + len(x["comb"]) for x in linhas)
print("ok: %d linhas da tabela, %d entradas de kana, %d com pronúncia, %d notas, %d kanji (%d com verbete do Wiktionary)" % (len(linhas), n, len(ipa), len(sai["notas"]), len(kanji), len(wt)))
