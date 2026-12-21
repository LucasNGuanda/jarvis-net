#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Monta tools/japones/dadosJA.json a partir do texto bruto (wikitexto) de artigos da Wikipedia em inglês.
Uso: python3 -I tools/japones/monta-dados.py <pasta com os .txt da Wikipedia> <pasta com os verbetes brutos do Wiktionary> <pasta com as respostas do Tatoeba>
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
def origens(ln):
    """Origens escritas numa linha de etimologia, na ordem: [tipo, língua, palavra]. tipo = "bor" (emprestada: bor, bor+, lbor),
    "der" (derivada: der, inh) ou "clip" (encurtamento: clip of / etymon :clip, língua "ja"). Parâmetros com nome (sort=...) são ignorados."""
    sai_ = []
    for m in re.finditer(r"\{\{(bor\+?|lbor|der|inh|clip of|clipping of)\|([^{}]*)\}\}", ln):
        a = [x.strip() for x in m.group(2).split("|") if "=" not in x]
        if not a or a[0] != "ja": continue
        if m.group(1) in ("clip of", "clipping of"):
            if len(a) > 1 and a[1]: sai_.append(["clip", "ja", a[1]])
            continue
        if len(a) > 2 and a[2]: sai_.append(["bor" if m.group(1).startswith(("bor", "lbor")) else "der", a[1], a[2]])
    for m in re.finditer(r"\{\{etymon\|ja\|:clip\|([^|{}]+)", ln): sai_.append(["clip", "ja", m.group(1).strip()])
    return sai_
if WT:
    sai["fontes"].append({"nome": "Wiktionary (en), verbetes dos kanji", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})
    for x in kanji:
        cam = os.path.join(WT, x["k"] + ".txt")
        if not os.path.exists(cam): continue
        bruto = open(cam, encoding="utf-8").read()
        if "<!DOCTYPE html>" in bruto[:200]: continue  # página de erro do servidor: baixar de novo
        t = sec_ja(bruto)
        if not t: erros.append("verbete de %s sem seção Japanese" % x["k"]); continue
        ms = list(re.finditer(r"\{\{ja-readings(.*?)\n\}\}", t, re.S)) or list(re.finditer(r"\{\{ja-readings(.*?)\}\}", t, re.S))
        if not ms: erros.append("verbete de %s sem {{ja-readings}}" % x["k"]); continue
        m = ms[-1]   # um verbete pode trazer mais de um bloco (糸: o primeiro é do caractere antigo de mesma forma); as leituras de todos são guardadas
        lei = {}
        for campo, val in re.findall(r"\|\s*(goon|kanon|toon|kanyoon|soon|on|kun|nanori)\s*=\s*([^|\n}]*)", "\n".join(x_.group(1) for x_ in ms)):
            itens = []
            for it in val.split(","):
                it = it.strip()
                if not it: continue
                moderno = it.split("<")[0].strip()
                itens.append({"bruto": it, "kana": re.sub(r"[-.\s]", "", moderno), "corte": moderno})
            lei[campo] = lei.get(campo, []) + itens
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
        ors = [o for o in origens(t) if o[0] != "clip"]   # a primeira origem do verbete (parâmetros com nome, como sort=, ficam fora)
        bloco1 = re.split(r"\n=+\s*(?:Noun|Verb|Proper noun|Adjective|Etymology 2)\s*=+", t)[0]   # a etimologia de cima da primeira classe
        outras = [[o[1], o[2]] for o in origens(bloco1) if o[0] == "bor"][1:]   # outras emprestadas citadas na mesma etimologia ("possibly via")
        em = re.search(re.escape("{{") + r"[^{}]*" + re.escape(ors[0][2]), t) if ors else None
        em_l = ors[0][1] if ors else None; em_or = ors[0][2] if ors else None
        cl = re.search(r"\{\{ja-(noun|pos\|proper|pos\|[a-z]+|verb|adj)", t)
        if not defs: continue
        kwt[w] = {"defs": defs[:4], "lingua": em_l, "origem": em_or, "clip": next((o[2] for o in origens(t) if o[0] == "clip"), None), "outras": outras, "classe": cl.group(1) if cl else None, "trecho": (em.group(0) + " … " if em else "") + "# " + defs[0]}
sai["kata_wt"] = kwt

# ---------------------------------------------------------------- 7. kanji: leituras on e kun, okurigana, furigana e as palavras que a fonte escreve com a leitura
def pre7(s):
    s = re.sub(r"</?nowiki>", "", s); s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = re.sub(r"\{\{translit\|ja\|([^{}|\[\]]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{lang\|ja\|\[\[(?:[^\]|]*\|)?([^\]]*)\]\]\}\}", r"\1", s)
    s = re.sub(r"\{\{ruby-ja\|([^|}]*)\|([^|}]*)\}\}", r"\1 (\2)", s)
    s = re.sub(r"\{\{(?:abbr)\|([^|}]*)\|[^}]*\}\}", r"\1", s)
    s = re.sub(r"\{\{(?:em|lit|gloss)\|([^{}|]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{[Nn]ihongo2\|(?:\[\[(?:[^\]|]*\|)?)?([^{}|\]]+)(?:\]\])?\}\}", r"\1", s)
    s = re.sub(r"\{\{translit\|ja\|\[\[(?:[^\]|]*\|)?([^\]]*)\]\]\}\}", r"\1", s)
    def nih(m):
        p = [x.strip() for x in m.group(1).split("|") if not x.startswith("lead=")]
        p += [""] * (3 - len(p)); en, ja, ro = p[0], p[1], p[2]; extra = p[3] if len(p) > 3 else ""
        cab = en or ro; den = ", ".join(x for x in [ja, ro if en else "", extra] if x)
        return cab + (" (" + den + ")" if den else "")
    for _ in range(2): s = re.sub(r"\{\{[Nn]ihongo\|((?:[^{}]|\{\{[^{}]*\}\})*)\}\}", nih, s)
    return s
def nota7(chave, pagina, txt, comeco, fim):
    a = txt.find(comeco)
    if a < 0: erros.append("nota sem trecho: " + chave); return
    b = txt.find(fim, a)
    if b < 0: erros.append("nota sem fim: " + chave); return
    bruto = txt[a:b + len(fim)]; en = limpa(pre7(bruto))
    if "{{" in en or "}}" in en or "<" in en: erros.append("nota com resto de modelo: %s → %s" % (chave, en[:200]))
    sai["notas"][chave] = {"en": en, "pagina": pagina, "trecho": bruto[:400]}
kj = le("Kanji"); onp = le("On'yomi"); kup = le("Kun'yomi"); okp = le("Okurigana"); fup = le("Furigana")
for nome in ["Kanji", "On'yomi", "Kun'yomi", "Okurigana", "Furigana"]:
    sai["fontes"].append({"nome": "Wikipedia (en), " + nome, "url": URL + nome.replace(" ", "_"), "lic": LIC})
T = "{{translit|ja|"
for c, a, b in [
    ("kj_def", "are [[logographic]] [[Chinese characters]]", "[[Japanese language|Japanese]]."),
    ("kj_com_kana", "They comprised a major part", "{{translit|ja|[[katakana]]}}."),
    ("kj_duas", "Most ''Kanji'' characters have two [[pronunciation]]s", "[[written Chinese]]."),
    ("kj_leituras", "Individual kanji may be used to write one or more different words", "\"readings.\""),
    ("kj_categ", "Readings are categorized as either", "borrowed from Chinese."),
    ("kj_ambas", "Most kanji have at least a single reading of each category", T + "kun'yomi}} readings."),
    ("kj_sei", "Some common kanji have ten or more possible readings", "counted as distinct."),
    ("kj_kyo", "For example, {{lang|ja|今日}} is mostly read", "\"nowadays\"."),
    ("kj_oku_sempre", "A single kanji followed by " + T + "okurigana}}", "indicates " + T + "kun'yomi}}."),
    ("kj_taberu", T + "Okurigana}} can indicate which", "both meaning \"(to) open\"."),
    ("kj_comp", "Kanji compounds (" + T + "jukuji}})", T + "kan-on}}."),
    ("kj_niku", "{{Nihongo2|牛肉}} (" + T + "gyū-niku}}; beef)", T + "kun-on}} readings."),
    ("kj_kunkomp", "Examples of fully ''kun'yomi'' compounds include", "divine wind)."),
    ("kj_sozinho", "Kanji in isolation are typically read", "mark, dot)."),
    ("kj_kin", "For kanji with multiple common isolated readings", "intended reading."),
    ("kj_norte", "Alone, {{Nihongo2|北}} (north)", T + "hokutō}}."),
    ("kj_sensei", "Inconsistencies also occur between compounds", "(both ''on'yomi'')."),
    ("kj_jozu", "One example is {{Nihongo2|上手}}", T + "umai}} (skilled)."),
    ("kj_ashita", "More subtly, {{Nihongo2|明日}}", "(formal)."),
    ("kj_kyoiku", "The {{Nihongo||教育漢字|kyōiku kanji", "sixth grade."),
    ("kj_joyo", "The {{Nihongo||常用漢字|jōyō kanji|regular-use kanji}} are 2,136", "high school."),
    ("kj_furi", "Because of the ambiguities involved", "foreign learners.")]: nota7(c, "Kanji", kj, a, b)
for c, a, b in [
    ("on_varias", "A single ''kanji'' might have multiple ''on'yomi'' pronunciations", "periods or regions."),
    ("on_uso", "Generally, ''on'yomi'' pronunciations are used for technical", "simpler words."),
    ("on_jukugo", "''On'yomi'' primarily occur in", "native words."),
    ("on_forma", "Thus most ''on'yomi'' are composed of two", "Middle Chinese.")]: nota7(c, "On'yomi", onp, a, b)
for c, a, b in [
    ("kun_def", "is the way of reading [[kanji]] characters using", "when it was introduced."),
    ("kun_uso", "Generally, ''kun'yomi'' readings are used for simple", "technical words."),
    ("kun_tam", "Most noun or adjective ''kun'yomi'' are two to three syllables long", "called ''[[okurigana]]''."),
    ("kun_oku", "''Okurigana'' are not considered to be part", "of the word."),
    ("kun_sem", "As with ''[[on'yomi]]'', there can be multiple", "at all."),
    ("kun_leste", "For instance, the character for [[east]]", "as ''kun'yomi''.")]: nota7(c, "Kun'yomi", kup, a, b)
for c, a, b in [
    ("oku_def", "are [[kana]] suffixes following [[kanji]] stems", "written words."),
    ("oku_dois", "They serve two purposes", "read a certain way."),
    ("oku_ex", "For example, the plain verb form", "[[hiragana]] script."),
    ("oku_hira", "In modern usage, okurigana are almost invariably written", "in the past.")]: nota7(c, "Okurigana", okp, a, b)
for c, a, b in [
    ("fu_def", "is a [[Japanese language|Japanese]] reading aid", "some cases meaning."),
    ("fu_uso", "it is usually used in children's", "[[kanji readings]]."),
    ("fu_hira", "Furigana is most often written in [[hiragana]]", "[[katakana]]."),
    ("fu_onde", "In vertical text,", "above the text"),
    ("fu_ex", "In the example above,", "the pronunciation."),
    ("fu_tam", "Furigana are generally sized so that", "1 kanji.")]: nota7(c, "Furigana", fup, a, b)
# palavras que as fontes escrevem com a leitura: [palavra, leitura como a fonte escreve, sentido em inglês da fonte, pedaço literal que tem de estar na página]
PALF = [
 ("赤い", "akai", "red", "Kanji", "赤い (''akai''; red)"), ("見る", "miru", "to see", "Kanji", "見る (''miru''; to see)"),
 ("見た", "mita", "saw", "Okurigana", "(''mita'', \"saw\")"),
 ("食べる", "ta-beru", "(to) eat", "Kanji", "{{Nihongo2|食べる}} (" + T + "ta-beru}})"), ("食う", "ku-u", "(to) eat", "Kanji", "{{Nihongo2|食う}} (" + T + "ku-u}})"),
 ("開く", "a-ku", "(to) open", "Kanji", T + "a-ku}} or " + T + "hira-ku}}"), ("開く", "hira-ku", "(to) open", "Kanji", T + "a-ku}} or " + T + "hira-ku}}"),
 ("牛肉", "gyū-niku", "beef", "Kanji", "{{Nihongo2|牛肉}} (" + T + "gyū-niku}}; beef)"), ("羊肉", "yō-niku", "mutton", "Kanji", "{{Nihongo2|羊肉}} (" + T + "yō-niku}}; mutton)"),
 ("豚肉", "buta-niku", "pork", "Kanji", "{{Nihongo2|豚肉}} (" + T + "buta-niku}}; pork)"), ("鶏肉", "tori-niku", "poultry", "Kanji", "{{Nihongo2|鶏肉}} (" + T + "tori-niku}}; poultry)"),
 ("手紙", "tegami", "letter", "Kanji", "{{Nihongo2|手紙}} (" + T + "tegami}}; letter)"), ("日傘", "higasa", "parasol", "Kanji", "{{Nihongo2|日傘}} (" + T + "higasa}}; parasol)"),
 ("神風", "kamikaze", "divine wind", "Kanji", "{{Nihongo2|神風}} (" + T + "[[kamikaze]]}}; divine wind)"),
 ("愛", "ai", "love", "Kanji", "{{Nihongo2|愛}} (" + T + "ai}}; love)"), ("点", "ten", "mark, dot", "Kanji", "{{Nihongo2|点}} (" + T + "ten}}; mark, dot)"),
 ("金", "kin", "gold", "Kanji", T + "kin}} (gold)"), ("金", "kane", "money, metal", "Kanji", T + "kane}} (money, metal)"),
 ("北", "kita", "north", "Kanji", "{{Nihongo2|北}} (north)"), ("東", "higashi", "east", "Kanji", "{{Nihongo2|東}} (east)"), ("北東", "hokutō", "northeast", "Kanji", "{{Nihongo2|北東}} (northeast)"),
 ("先生", "sensei", "teacher", "Kanji", "{{Nihongo2|先生}} (" + T + "sensei}}; teacher)"), ("一生", "isshō", "one's whole life", "Kanji", "{{Nihongo2|一生}} (" + T + "isshō}}; one's whole life)"),
 ("上手", "jōzu", "skilled", "Kanji", T + "jōzu}} (skilled)"), ("上手", "uwate", "upper part", "Kanji", T + "uwate}} (upper part)"),
 ("明日", "ashita", "tomorrow (casual)", "Kanji", T + "ashita}} (casual)"), ("明日", "asu", "tomorrow (polite)", "Kanji", T + "asu}} (polite)"), ("明日", "myōnichi", "tomorrow (formal)", "Kanji", T + "myōnichi}} (formal)"),
 ("今日", "kyō", "today", "Kanji", "mostly read " + T + "kyō}}, meaning \"today\""), ("今日", "konnichi", "nowadays", "Kanji", "it is read " + T + "konnichi}}, meaning \"nowadays\"")]
pgs = {"Kanji": kj, "Okurigana": okp}; kpal = []
for w, r, en, pg, ped in PALF:
    t = pgs[pg]; i = t.find(ped)
    if i < 0 or w not in t or r not in t: erros.append("palavra de kanji sem trecho na fonte: %s %s" % (w, r)); continue
    ini = max(t.rfind(". ", 0, i), t.rfind("\n", 0, i)) + 1; fim = t.find(". ", i + len(ped)); fim = len(t) if fim < 0 else fim + 1
    kpal.append({"w": w, "r": r, "en": en, "pagina": pg, "trecho": limpa(pre7(t[ini:fim]))[:420]})
m = re.search(r"\{\{lang\|ja\|(日本語)\}\} are the kanji and (にほんご) is the furigana", fup)
if not m: erros.append("exemplo de furigana (日本語) não achado")
else: sai["furi_ex"] = {"w": m.group(1), "kana": m.group(2), "trecho": limpa(m.group(0))}
sai["kanji_pal"] = kpal

# ---------------------------------------------------------------- 8. frases com transliteração (e glosa palavra a palavra, quando a fonte dá): modelo {{fs interlinear}}
def inter_blocos(s, ini="{{fs interlinear"):
    i = 0
    while True:
        a = s.find(ini, i)
        if a < 0: return
        n = 0; j = a
        while j < len(s):
            if s.startswith("{{", j): n += 1; j += 2; continue
            if s.startswith("}}", j):
                n -= 1; j += 2
                if n == 0: break
                continue
            j += 1
        yield a, s[a:j]; i = j
def inter_partes(b):
    b = b[2:-2]; out = []; n = 0; cur = ""; k = 0
    while k < len(b):
        if b.startswith("{{", k) or b.startswith("[[", k): n += 1; cur += b[k:k + 2]; k += 2; continue
        if b.startswith("}}", k) or b.startswith("]]", k): n -= 1; cur += b[k:k + 2]; k += 2; continue
        if b[k] == "|" and n == 0: out.append(cur); cur = ""; k += 1; continue
        cur += b[k]; k += 1
    out.append(cur); return [x.strip() for x in out]
def inter_limpa(t):
    t = re.sub(r"\{\{no gloss\|([^{}]*)\}\}", r"\1", t); t = re.sub(r"\{\{(?:transliteration|translit)\|ja\|([^{}|]*)\}\}", r"\1", t)
    t = re.sub(r"\{\{lang\|ja\|([^{}|]*)\}\}", r"\1", t); t = re.sub(r"\{\{gcl\|([^{}|]*)(?:\|[^{}]*)?\}\}", r"\1", t); t = re.sub(r"\{\{[Ee]fn\|[^{}]*\}\}", "", t)
    t = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", t); t = re.sub(r"<[^>]+>", "", t)
    return re.sub(r"\s+", " ", t.replace("'''", "").replace("''", "")).strip()
inter = []; plistas = []
for nome in ["Japanese grammar", "Japanese particles"]:
    try: s8 = le(nome.replace(" ", "_"))
    except Exception: erros.append("página sem arquivo: " + nome); continue
    sai["fontes"].append({"nome": "Wikipedia (en), " + nome, "url": URL + nome.replace(" ", "_"), "lic": LIC})
    s8 = re.sub(r"<ref[^>]*?/>", "", s8); s8 = re.sub(r"<ref.*?</ref>", "", s8, flags=re.S)
    heads = [(m.start(), inter_limpa(m.group(1))) for m in re.finditer(r"^==+\s*(.*?)\s*==+\s*$", s8, flags=re.M)]
    for a, b in inter_blocos(s8):
        pos = [x for x in inter_partes(b)[1:] if not re.match(r"^[a-z0-9 ]+=", x)]
        if len(pos) < 3: continue
        corta = lambda t: [x.strip("{} ") for x in re.findall(r"\{[^{}]*\}|\S+", t)]
        jp, ro = corta(inter_limpa(pos[0])), corta(inter_limpa(pos[1])); t3 = inter_limpa(pos[2]); t4 = inter_limpa(pos[3]) if len(pos) > 3 else ""
        if jp and "," in jp[0] and len(jp) == len(ro):                      # as listas de partículas da página "Japanese particles": tipo → partículas com a leitura
            sec = [h for p_, h in heads if p_ < a]
            plistas.append({"secao": sec[-1] if sec else "", "itens": [[j.strip(","), r.strip(",")] for j, r in zip(jp, ro)], "trecho": re.sub(r"\s+", " ", b)[:300]}); continue
        if len(jp) != len(ro) or not jp: continue          # blocos desalinhados ficam fora
        gl = corta(t3) if len(corta(t3)) == len(jp) and (t4 or len(pos) > 3) else None
        en = (t4 if gl else t3).strip().strip('"')
        marca = [i for i, w in enumerate(re.sub(r"\{\{[^{}]*\}\}", "x", pos[0]).split()) if w.startswith("'''")]
        sec = [h for p_, h in heads if p_ < a]
        inter.append({"id": "%s%03d" % ("g" if nome.endswith("grammar") else "p", len(inter) + 1), "pagina": nome, "secao": sec[-1] if sec else "", "jp": jp, "ro": ro, "gl": gl, "en": en, "negrito": marca, "trecho": re.sub(r"\s+", " ", b)[:500]})
if len(inter) < 60: erros.append("esperava pelo menos 60 frases com transliteração, li %d" % len(inter))
sai["inter"] = inter
sai["part_listas"] = plistas
if len(plistas) < 6: erros.append("esperava as listas de partículas por tipo, li %d" % len(plistas))

# ---------------------------------------------------------------- 9. a frase japonesa (JG05): ordem, tópico, sujeito omitido, cópula
gr = le("Japanese_grammar")
TR = "{{transliteration|ja|"
def pre9(s): return pre7(re.sub(r"\{\{transliteration\|ja\|([^{}|]*)\}\}", r"\1", s))
def nota9(chave, txt, comeco, fim):
    a = txt.find(comeco)
    if a < 0: erros.append("nota sem trecho: " + chave); return
    b = txt.find(fim, a)
    if b < 0: erros.append("nota sem fim: " + chave); return
    bruto = txt[a:b + len(fim)]; en = limpa(pre9(bruto))
    if "{{" in en or "}}" in en or "<" in en: erros.append("nota com resto de modelo: %s → %s" % (chave, en[:200]))
    sai["notas"][chave] = {"en": en, "pagina": "Japanese grammar", "trecho": bruto[:400]}
for c, a, b in [
    ("go_final", "By contrast, the Japanese language is consistently", "head-final"),
    ("go_verbo", "The reason for this is that in Japanese, sentences", TR + "yo}}."),
    ("go_ka", "The particle " + TR + "ka}} turns a statement into a question", "the statement."),
    ("go_artigo", "Note that Japanese has no articles", "''who''."),
    ("go_topico", "In [[discourse]] [[pragmatics]], the term ''topic'' refers", "is about."),
    ("go_duas", "Starting with [[Early Middle Japanese|Middle Japanese]]", "change form)."),
    ("go_ga_wa", "Once a [[referent]] has been established", TR + "wa}}."),
    ("go_cao", "To better explain the difference, the first sentence can be translated", "it's eating a sandwich\""),
    ("go_cao2", "The first sentence answers the question", "doing?\""),
    ("go_omite", "The grammatical [[Subject (grammar)|subject]] is", "in Japanese"),
    ("go_omite2", "Subjects are mentioned when a topic is introduced", "their omission."),
    ("go_omite3", "The preceding example sentence would most likely", "(or written)."),
    ("go_espaco", "Like [[Chinese language|Chinese]] and classical", "in [[English language|English]]."),
    ("go_frase", "Phrases have a ''single'' meaning-bearing word", "grammatical role."),
    ("go_copula", "The [[Copula (linguistics)|copula]] " + TR + "da}} behaves", "conjugation."),
    ("go_cop_sem", "Note that there are no potential", "adjectives."),
    ("go_ja", "In continuative conjugations, {{nihongo||では|de wa}} is often contracted", "only possibility.")]: nota9(c, gr, a, b)
# tabela "Conjugations of the copula": tempo × nível → formas (kana, leitura). "cont. +" = forma continuativa (で) + o que segue, como a fonte escreve.
ta = gr.find("|+ Conjugations of the copula"); tb = gr.find("|}", ta); cop = []
if ta < 0: erros.append("tabela da cópula não achada")
else:
    tempo = None
    for linha in re.sub(r"\{\{transliteration\|ja\|([^{}|]*)\}\}", r"\1", gr[ta:tb]).split("|-")[1:]:
        cels = [c.strip() for c in re.split(r"\n[!|]", "\n" + linha.strip()) if c.strip()]
        if not cels: continue
        if cels[0].startswith("rowspan"): tempo = cels[0].split("|", 1)[1].strip(); cels = cels[1:]
        if not cels: continue
        nivel = cels[0]; formas = []
        for c in cels[1:]:
            c = re.sub(r"^rowspan=\"\d+\"\|\s*", "", c)
            for parte in c.split("{{pb}}"):
                m = re.search(r"\{\{nihongo\|\|([^|}]*)\|\|?([^|}]*)\}\}", parte); pref = parte[:m.start()].strip() if m else parte.strip()
                formas.append({"pre": pref, "kana": m.group(1) if m else None, "r": m.group(2) if m else None})
        cop.append({"tempo": tempo, "nivel": nivel, "formas": formas})
    if len(cop) < 15: erros.append("tabela da cópula: esperava 15 linhas ou mais, li %d" % len(cop))
sai["copula"] = {"linhas": cop, "trecho": re.sub(r"\s+", " ", gr[ta:ta + 600])}
tr = gr.find("|+ Stem forms of the copula"); trf = gr.find("|}", tr)
sai["copula"]["radicais"] = [{"en": m.group(1), "ja": m.group(2), "nome": m.group(3), "formas": [{"kana": f.group(1), "r": f.group(2), "nivel": f.group(3) or ""} for f in re.finditer(r"\{\{nihongo\|\|([^|}]*)\|([^|}]*)\|?([^|}]*)\}\}", m.group(4))]} for m in re.finditer(r"! \{\{nihongo\|([^|}]*)\|([^|}]*)\|([^|}]*)\}\}\n\| (.*)", gr[tr:trf])]
# exemplos em {{blockquote}}: frase, transliteração, tradução
bq = []
for m in re.finditer(r"\{\{blockquote\|\{\{lang\|ja\|([^{}]*)\}\}\s*\n\{\{transliteration\|ja\|([^{}]*)\}\}\s*\n\"?(.*?)\"?\}\}", gr, flags=re.S):
    bq.append({"jp": m.group(1).replace("'''", ""), "ro": m.group(2).replace("'''", ""), "en": limpa(m.group(3)).strip('"'), "negrito": re.findall(r"'''(.*?)'''", m.group(1)), "trecho": re.sub(r"\s+", " ", m.group(0))[:300]})
if len(bq) < 2: erros.append("exemplos da cópula (blockquote) não achados")
sai["copula"]["ex"] = bq

# ---------------------------------------------------------------- 10. partículas (JG06, JG07): frases de regra, tabela de usos e contrastes
def nota10(chave, txt, pagina, comeco, fim):
    a = txt.find(comeco)
    if a < 0: erros.append("nota sem trecho: " + chave); return
    b = txt.find(fim, a)
    if b < 0: erros.append("nota sem fim: " + chave); return
    bruto = txt[a:b + len(fim)]; en = limpa(pre9(re.sub(r"<ref.*?</ref>|<ref[^>]*/>|\{\{explain[^{}]*\}\}|\{\{rp\|[^{}]*\}\}", "", bruto.replace("{{nihongo3|", "{{nihongo|"), flags=re.S))).replace("'''", "")
    if "{{" in en or "}}" in en or "<" in en: erros.append("nota com resto de modelo: %s → %s" % (chave, en[:200]))
    sai["notas"][chave] = {"en": en, "pagina": pagina, "trecho": bruto[:400]}
NH = "{{nihongo||"
for c, a, b in [
    ("pa_pos", "Particles in Japanese are postpositional", "modified component."),
    ("pa_leit", "Both the pronunciation and spelling differs", "rather than spelling."),
    ("pa_elef", "The clause " + NH + "象は鼻が長い", "its nose is long\""),
    ("pa_foco", "As an abstract and rough approximation", "subject of the action."),
    ("pa_novo", "The topic marker, " + TR + "wa}}, is used to declare", "asking for new information."),
    ("pa_falando", "In these sorts of sentences, the steadfast translation", "\"on the topic of X\""),
    ("pa_enguia", "A common linguistic joke shows", "no intended humour."),
    ("pa_enguia2", "This is because the sentence should be literally read", "not its subject."),
    ("pa_contr", "Related to the role of " + TR + "wa}} in introducing themes", "\"as for X, …\"."),
    ("pa_indef", "Because of its contrastive nature", "undefined."),
    ("pa_exaust", "Unlike " + TR + "wa}}, the subject particle", "satisfier of the predicate."),
    ("pa_pergunta", "The distinction between each example sentence may be made easier", "could answer."),
    ("pa_objga", "For certain verbs, " + TR + "ga}} is typically used", "direct object in English"),
    ("pa_objga2", "These same ideas are expressed in Japanese using adjectives", "|kirai da}}."),
    ("pa_wakaru", "As an example, the Japanese verb", "\"to be understandable\"."),
    ("pa_o", "The direct object of transitive verbs is indicated", "|o}}."),
    ("pa_o2", "This particle can also mean \"through\"", "motion verbs"),
    ("pa_mo", "The additive particle " + NH + "も|mo}}", "clauses."),
    ("pa_de", "The general instrumental particle is", "\"by\""),
    ("pa_ni", "The general locative particle is", "|ni}}."),
    ("pa_e", "In this function it is interchangeable with", "|e}}."),
    ("pa_ni2", "However, " + TR + "ni}} has additional uses", "\"at (prolonged)\""),
    ("pa_ni3", "\"In (some year)\"", "point in time)\""),
    ("pa_de2", "This particle also has other uses: \"at\"", "(temporary location)"),
    ("pa_de3", "\"With\" or \"in (the span of)\"", "span of)\""),
    ("pa_to", "To conjoin nouns, ", "is used."),
    ("pa_ya", "For an incomplete list of conjuncts", "is used."),
    ("pa_kara", "Quantities are listed between", "|made}}."),
    ("pa_kara2", "Because " + TR + "kara}} indicates starting point", "as \"because\""),
    ("pa_yori", TR + "Yori}} is also used", "\"than\"."),
    ("pa_cita", "The particle " + NH + "と|to}} is used to set off", "quotations.")]: nota10(c, gr, "Japanese grammar", a, b)
jp_ = le("Japanese_particles")
for c, a, b in [
    ("pc_nide", "''Ni'' and ''de'' can both be used to show", "mutually exclusive."),
    ("pc_ni", "''Ni'', when used to show location, is used only", "\"to live, inhabit.\""),
    ("pc_de", "''De'' is used with [[Dynamic verb|action verbs]]", "location of being."),
    ("pc_nie", "As long as ''ni'' is used directionally", "replaced by ''e''"),
    ("pc_dia", "It must be used with days of the week", "movement (京都)."),
    ("pc_gao", "In some cases, ''ga'' and ''o'' are seemingly", "either of the following"),
    ("pc_amigo", "where {{lang|ja|友達}} ''tomodachi''", "not a destination."),
    ("pc_comprar", "where {{lang|ja|買いに}} ''kai ni''", "not destination."),
    ("pc_neru", "''Gakkō-ni neru.''", "not usually used."),
    ("pc_pref", "Indicating direction, using ''e'' instead of ''ni'' is preferred", "in proximity"),
    ("pc_yato", "''Ya'' is used for incomplete lists, whereas", "complete ones.")]: nota10(c, jp_, "Japanese particles", a, b)
# o par do elefante, como a nota o escreve
m = re.search(r"\{\{nihongo\|\|象は鼻が長い\|([^{}|]*)\}\}", gr); m2 = re.search(r"\{\{nihongo\|\|象'''の'''鼻'''は'''長い\|([^{}]*)\}\}", gr)
if not (m and m2): erros.append("par do elefante não achado")
else: sai["elefante"] = [{"jp": "象は鼻が長い", "ro": m.group(1)}, {"jp": "象の鼻は長い", "ro": m2.group(1).replace("'''", "")}]
# tabela "Meaning and usage": uma cabeça por partícula (leitura, escrita, descrição) e as linhas de uso (elemento, exemplo, leitura, tradução)
ua = jp_.find("===Meaning and usage==="); ub = jp_.find("==Contrast==")
if ua < 0 or ub < 0: erros.append("tabela de usos das partículas não achada")
def _blocos(t):
    i = 0; out = []
    while True:
        a = t.find("{{Japanese particle", i)
        if a < 0: break
        n = 0; j = a
        while j < len(t):
            if t.startswith("{{", j): n += 1; j += 2
            elif t.startswith("}}", j):
                n -= 1; j += 2
                if n == 0: break
            else: j += 1
        out.append(t[a:j]); i = j
    return out
def _campos(b):
    d = {}; cur = None
    for l in b[2:-2].split("\n"):
        mm = re.match(r"\|\s*([a-z0-9-]+)\s*=\s?(.*)", l)
        if mm: cur = mm.group(1); d[cur] = mm.group(2)
        elif cur: d[cur] += "\n" + l
    return d
def _neg(s): return [x.strip("' ") for x in re.findall(r"'''(.*?)'''", s) if x.strip("' ")]
def _sem(s): return re.sub(r"\s+", " ", s.replace("'", "")).strip()
def _txt(s):
    s = re.sub(r"<ref.*?</ref>|<ref[^>]*/>|\{\{sfnp[^{}]*\}\}|\{\{Anchor[^{}]*\}\}", "", s, flags=re.S); s = re.sub(r"<br\s*/?>", " ", s)
    s = limpa(pre9(s)).replace("'''", "").replace("''", ""); return re.sub(r"\s+", " ", s).strip()
pus = []
for b in _blocos(jp_[ua:ub]):
    d = _campos(b)
    if b.startswith("{{Japanese particle|head"):
        info = _txt(d.get("info", ""))
        if "{{" in info: info = info[:info.find("{{")].strip()
        pus.append({"r": d.get("particle", "").strip(), "k": d.get("joshi", "").strip(), "info": info, "usos": [], "trecho": re.sub(r"\s+", " ", b)[:300]})
    elif "element" in d and pus:
        for suf in ("", "2", "3"):
            if ("rei" + suf) not in d or ("example" + suf) not in d: continue
            rei = d["rei" + suf].strip(); exr = d["example" + suf].strip(); tr = d.get("translation" + suf, "").strip()
            pus[-1]["usos"].append({"el": _txt(d["element"]), "jp": _sem(rei), "ro": _sem(exr), "en": _txt(tr), "negJ": _neg(rei), "negR": _neg(exr.replace("'''''", "'''")), "n": suf or "1", "trecho": re.sub(r"\s+", " ", b)[:400]})
if len(pus) < 50 or sum(len(p["usos"]) for p in pus) < 100: erros.append("tabela de usos: esperava 50 partículas e 100 exemplos, li %d e %d" % (len(pus), sum(len(p["usos"]) for p in pus)))
sai["part_usos"] = pus
# exemplos da seção "Contrast": frase japonesa, (leitura "tradução")
ca = jp_.find("==Contrast=="); cb = jp_.find("=== Historical particles ===")
sai["part_contr"] = [{"jp": m.group(1), "ro": m.group(2), "en": m.group(3), "trecho": m.group(0)[:300]} for m in re.finditer(r"\{\{lang\|ja\|([^{}]*)\}\} \(''([^']*)'' \"([^\"]*)\"\)", jp_[ca:cb])]
if len(sai["part_contr"]) < 8: erros.append("exemplos de contraste: li %d" % len(sai["part_contr"]))

# ---------------------------------------------------------------- 11. substantivos, pronomes e demonstrativos (JG08)
na = gr.find("==Nouns=="); nb = gr.find("==Conjugable words==")
if na < 0 or nb < 0: erros.append("seção Nouns não achada")
nn = gr[na:nb]
for c, a, b in [
    ("nn_sem", "Japanese has no [[grammatical gender]]", "translatable as \"the\"."),
    ("nn_neko", "Thus, linguists agree that Japanese", "depending on context."),
    ("nn_pref", "Nouns take politeness prefixes", "Sino-Japanese nouns."),
    ("nn_massa", "Lacking grammatical number", "[[mass noun]]s."),
    ("nn_redup", "A small number of nouns have", "|hitobito}}."),
    ("nn_colet", "Words in Japanese referring to more than one", "\"two people\"."),
    ("nn_grupo", "A limited number of nouns have collective forms", "|bokura}}."),
    ("nn_tachi", "The suffixes {{nihongo3||達|-tachi}}", "collectivizing suffixes."),
    ("nn_taro", "These are, again, not pluralizing suffixes", "as the representative."),
    ("nn_caso", "[[Grammatical case]]s in Japanese are marked", "after the nouns."),
    ("pn_sem", "Although many grammars and textbooks mention", "lacks true pronouns."),
    ("pn_mod", "Strictly speaking, pronouns cannot take adjectives", "is grammatical in Japanese."),
    ("pn_aberta", "Also, unlike true pronouns, Japanese", "over time"),
    ("pn_trad", "A large number of ", "most common uses."),
    ("pn_raro", "Like other [[subject (grammar)|subject]]s, personal", "in a translation"),
    ("pn_ordem", "The possible referents of ", "order of occurrence."),
    ("dm_series", "[[Demonstrative]]s occur in the", "interrogative form."),
    ("dm_antes", "Demonstratives limit, and therefore precede, nouns", "\"that/your book\"."),
    ("dm_anaf", "When demonstratives are used to refer to things not visible", "the listener."),
    ("dm_soko", "would imply that B does not share", "the sentence."),
    ("dm_medial", "The anaphoric medials are used", "speaker and listener.")]: nota10(c, nn, "Japanese grammar", a, b)
def _tab(t, titulo):
    a = t.find("|+ " + titulo); b = t.find("|}", a)
    if a < 0 or b < 0: erros.append("tabela não achada: " + titulo); return ""
    return t[a:b]
NIH = r"\{\{nihongo3?\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}"
resp = []
for l in _tab(nn, "Respectful forms of nouns").split("\n"):
    c = [x.strip() for x in l.lstrip("| ").split(" || ")]
    if len(c) == 3 and re.search(NIH, c[1]): resp.append({"en": c[0], "simples": [[m.group(2), m.group(3)] for m in re.finditer(NIH, c[1])], "resp": [[m.group(2), m.group(3)] for m in re.finditer(NIH, c[2])]})
if len(resp) != 4: erros.append("formas respeitosas: li %d" % len(resp))
tp = _tab(nn, "Common pronouns"); pron = []; niveis = [x.strip() for x in re.sub(r"^!", "", [l for l in tp.split("\n") if "very informal" in l][0]).split("!!")]
pessoa = None; col = 0
for l in tp.split("\n"):
    m = re.match(r"! (first|second|third)\s*$", l)
    if m: pessoa = m.group(1); col = 0; continue
    if pessoa and l.startswith("|") and not l.startswith("|-"):
        for m in re.finditer(NIH, l): pron.append({"pessoa": pessoa, "nivel": niveis[col], "nota": m.group(1).strip(), "k": m.group(2), "r": m.group(3)})
        col += 1
if len(pron) < 15 or len(niveis) != 3: erros.append("pronomes: li %d em %d níveis" % (len(pron), len(niveis)))
td = re.sub(r"\{\{transliteration\|ja\|([^{}]*)\}\}", r"\1", _tab(nn, "Demonstratives")); dem = []; atual = None
for l in td.split("\n"):
    m = re.match(r"! (-\w+)\s*(?:<sup>(\d)</sup>)?\s*$", l)
    if m: atual = {"suf": m.group(1), "nota": m.group(2), "itens": []}; dem.append(atual); continue
    m = re.match(r"\| ([^{<|]+?)\s*(?:<sup>(\d)</sup>)?\{\{pb\}\}(.*)$", l)
    if m and atual is not None: atual["itens"].append({"r": m.group(1).strip(), "nota": m.group(2), "en": m.group(3).strip()})
if len(dem) != 7 or any(len(x["itens"]) != 4 for x in dem): erros.append("demonstrativos: li %s" % [(x["suf"], len(x["itens"])) for x in dem])
dr = gr.find("|}", gr.find("|+ Demonstratives")); rod = [re.sub(r"\{\{transliteration\|ja\|([^{}]*)\}\}", r"\1", x) for x in re.findall(r"^# (.*)$", gr[dr:dr + 300], flags=re.M)]
if len(rod) != 3: erros.append("rodapé dos demonstrativos: li %d" % len(rod))
pal = []; visto = set()
for m in re.finditer(NIH, nn):
    k = m.group(2).replace("'''", "")
    if k and k not in visto: visto.add(k); pal.append({"en": limpa(pre9(m.group(1))).strip("'\" "), "k": k, "r": m.group(3).replace("'''", "")})
sai["nomes"] = {"resp": resp, "pron": pron, "niveis": niveis, "dem": dem, "rodape": rod, "pal": pal, "trecho": re.sub(r"\s+", " ", td)[:400]}

# ---------------------------------------------------------------- 12. verbos (JG09 em diante): grupos, formas-radical, tabela de conjugação, mudanças de som
# Fontes: "Japanese grammar" (seções Stem forms, Verbs e Euphonic changes), "Japanese godan and ichidan verbs" e "Japanese conjugation" (seção Verb groups).
va = gr.find("===Stem forms==="); vb_ = gr.find("===Adjectival verbs and nouns==="); oa = gr.find("====Verb conjugations===="); ob = gr.find("====Polite forms of adjectives====")
if min(va, vb_, oa, ob) < 0: erros.append("seções de verbos não achadas")
vv = gr[va:vb_]; on = gr[oa:ob]
def _inv(s):
    s = re.sub(r"\{\{#invoke:Nihongo\|nihongo(?:_krt|3)?\|", "{{nihongo|", s); s = re.sub(r"\{\{#invoke:lang\|lang\|ja\|([^{}]*)\}\}", r"\1", s)
    return re.sub(r"\{\{[Nn]ihongo krt\|", "{{nihongo|", s)
gi = _inv(le("Japanese_godan_and_ichidan_verbs")); cj = _inv(le("Japanese_conjugation"))
sai["fontes"].append({"nome": "Wikipedia (en), Japanese godan and ichidan verbs", "url": URL + "Japanese_godan_and_ichidan_verbs", "lic": LIC})
sai["fontes"].append({"nome": "Wikipedia (en), Japanese conjugation", "url": URL + "Japanese_conjugation", "lic": LIC})
for c, t, pag, a, b in [
    ("vb_fim", vv, "Japanese grammar", "{{nihongo|Verbs|動詞|dōshi}} in Japanese are rigidly", "end of a sentence."),
    ("vb_tempos", vv, "Japanese grammar", "Verbs have two tenses indicated by conjugation", "present or future."),
    ("vb_grupos", vv, "Japanese grammar", "Lexically, nearly every verb in Japanese", "''conjugation groups''"),
    ("vb_2a", vv, "Japanese grammar", "{{nihongo|Group 2a|", "|kiru}}."),
    ("vb_2b", vv, "Japanese grammar", "{{nihongo|Group 2b|", "not {{transliteration|ja|-e}}.)"),
    ("vb_1", vv, "Japanese grammar", "{{nihongo|Group 1|五段", "|kaeru}}."),
    ("vb_sa", vv, "Japanese grammar", "{{transliteration|ja|sa}}-group: which has only one member", "|suru}}."),
    ("vb_ka", vv, "Japanese grammar", "{{transliteration|ja|ka}}-group: which also has one member", "|kuru}}."),
    ("vb_masu", vv, "Japanese grammar", "The polite ending {{transliteration|ja|-masu}} conjugates", "respectively"),
    ("vb_radicais", vv, "Japanese grammar", "The above are only the stem forms of the verbs", "fully conjugated verb."),
    ("st_irr", vv, "Japanese grammar", "{{nihongo|''Irrealis form''|未然形|mizenkei}}", "(predicate) form."),
    ("st_cont", vv, "Japanese grammar", "{{nihongo|''Continuative form''|連用形|ren'yōkei}}", "{{transliteration|ja|-te}} ending."),
    ("st_term", vv, "Japanese grammar", "{{nihongo|''Terminal form''|終止形|shūshikei}}", "in a dictionary."),
    ("on_regra", on, "Japanese grammar", "Conjugations of some verbs and adjectives differ", "themselves regular."),
    ("on_iku", on, "Japanese grammar", "There is one other irregular change:", "|itta}}, etc."),
    ("gi_exc", gi, "Japanese godan and ichidan verbs", "This classification system works for all Japanese verbs", "[[Japanese irregular verbs|irregular verbs]]."),
    ("gi_ingenua", gi, "Japanese godan and ichidan verbs", "A caveat of accurately classifying verb groups", "plain form first."),
    ("gi_erro", gi, "Japanese godan and ichidan verbs", "Naive strategies, such as this one, tend to misidentify", "in a dictionary."),
    ("gi_mais", gi, "Japanese godan and ichidan verbs", "There are far more quinquegrade verbs", "than unigrade verbs."),
    ("gi_nao", gi, "Japanese godan and ichidan verbs", "Verbs that do '''not''' rhyme with", "'''quinquegrade verbs'''."),
    ("gi_iru", gi, "Japanese godan and ichidan verbs", "70 of the 112", "are unigrade verbs."),
    ("gi_eru", gi, "Japanese godan and ichidan verbs", "485 of the 514", "are unigrade verbs."),
    ("gi_2sil", gi, "Japanese godan and ichidan verbs", "Kanji verbs with 2 syllables are", "respectively)"),
    ("gi_homo", gi, "Japanese godan and ichidan verbs", "However there are many verbs that, despite having the same spelling", "different verb groups."),
    ("gi_amb", gi, "Japanese godan and ichidan verbs", "However, ambiguity is usually removed", "varying pronunciations."),
    ("cj_grupo", cj, "Japanese conjugation", "For Japanese verbs, the verb stem remains invariant", "conjugating Japanese verbs."),
    ("cj_dic", cj, "Japanese conjugation", "Verbs are conjugated from their", "changed in some way."),
    ("cj_ichi", cj, "Japanese conjugation", "Ichidan verbs are simpler to conjugate:", "[[inflectional suffix]]."),
    ("gi_hira", gi, "Japanese godan and ichidan verbs", "Verbs written entirely in hiragana are", "are quinquegrade verbs."),
    ("gi_1oku", gi, "Japanese godan and ichidan verbs", "Kanji verbs with 1 okurigana and 3+ syllables are", "are quinquegrade verbs."),
    ("gi_2oku", gi, "Japanese godan and ichidan verbs", "Kanji verbs with 2 okurigana are usually", "are unigrade verbs."),
    ("cj_yomu", cj, "Japanese conjugation", "As can be seen above, the godan verb", "in all conjugations.")]: nota10(c, t, pag, a, b)
NIH3 = r"\{\{nihongo3?\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}"
def _pares(s): return [[m.group(2), m.group(3)] for m in re.finditer(NIH3, s)]
def _linhas_tab(t):
    """linhas de uma tabela wiki: cada linha = lista de (é cabeçalho?, texto da célula, colspan)"""
    L = []; at = None
    for l in t.split("\n"):
        if l.startswith("|-"): at = []; L.append(at); continue
        if at is None or not l or l[0] not in "!|" or l.startswith("|}") or l.startswith("|+"): continue
        cab = l[0] == "!"; corpo = l[1:]
        for cel in (re.split(r"\s+!!\s+", corpo) if cab else re.split(r"\s+\|\|\s+", corpo)):  # com espaços: "||" colado é de dentro de {{nihongo||…}}
            m = re.match(r"\s*((?:(?:rowspan|colspan|style)\s*=\s*\"?[^|\"]*\"?\s*)+)\|(.*)$", cel, flags=re.S); cs = 1
            if m:
                c2 = re.search(r"colspan\s*=\s*\"?(\d+)", m.group(1)); cs = int(c2.group(1)) if c2 else 1; cel = m.group(2)
            at.append((cab, cel.strip(), cs))
    return [x for x in L if x]
# 12a. formas-radical (6 linhas × 6 colunas)
ta = vv.find("!Group"); tb = vv.find("|}", ta); radic = []; COLS_R = ["1w", "1", "2a", "2b", "sa", "ka"]
for lin in _linhas_tab("|-\n" + vv[ta:tb]):
    cab = [c for c in lin if c[0]]; cel = [c for c in lin if not c[0]]
    m = re.search(r"(Irrealis|Continuative|Terminal|Hypothetical|Imperative) form", cab[0][1]) if cab else None
    if m and len(cel) == 6: radic.append({"nome": m.group(1), "ja": _pares(cab[0][1].replace("<sup>1</sup>{{pb}}", "").replace("{{pb}}", ""))[0] if _pares(cab[0][1].replace("<sup>1</sup>{{pb}}", "").replace("{{pb}}", "")) else None, "cols": {COLS_R[i]: _pares(cel[i][1]) for i in range(6)}})
if len(radic) != 5: erros.append("formas-radical: li %d linhas" % len(radic))
# 12b. tabela de conjugação (kaku, miru, taberu, suru, kuru)
ca = vv.find('! rowspan="2"| &nbsp;'); cb = vv.find("|}", ca); conj = []; COLS_C = ["1", "2a", "2b", "sa", "ka"]; nome = None
def _nome(s): return re.sub(r"\s+", " ", limpa(pre9(s.replace("{{pb}}", " ")))).strip()
for lin in _linhas_tab("|-\n" + vv[ca:cb])[2:]:
    cab = [c for c in lin if c[0]]; cel = []
    for c in lin:
        if not c[0]: cel += [c[1]] + [""] * (c[2] - 1)
    if cab: nome = _nome(cab[0][1])
    if len(cel) != 6: erros.append("conjugação: linha %s com %d células" % (nome, len(cel))); continue
    regra = _nome(re.sub(NIH3, lambda m: "%s (%s)" % (m.group(2), m.group(3)), cel[0]))
    for i in range(5):
        p = _pares(cel[i + 1])
        if p: conj.append({"forma": nome, "regra": regra, "col": COLS_C[i], "k": p[0][0], "r": p[0][1], "nota": (re.search(r"<sup>(\d)</sup>", cel[i + 1]) or [None, None])[1]})
if len(conj) < 45: erros.append("conjugação: li só %d formas" % len(conj))
cab_c = [_pares(c[1])[0] for c in _linhas_tab("|-\n" + vv[ca:cb])[1] if _pares(c[1])]
if [x[1] for x in cab_c] != ["kaku", "miru", "taberu", "suru", "kuru"]: erros.append("conjugação: cabeçalho %s" % cab_c)
rod_c = [limpa(pre9(x)) for x in re.findall(r"^# (.*)$", vv[cb:cb + 700], flags=re.M)]
# 12c. mudanças de som (onbin)
oa2 = on.find("! Continuative ending"); ob2 = on.find("|}", oa2); onb = []
for lin in _linhas_tab("|-\n" + on[oa2:ob2]):
    cel = [c[1] for c in lin if not c[0]]
    if len(cel) != 3: continue
    exs = []
    for e in cel[2].split("{{pb}}"):
        p = _pares(e)
        if len(p) == 2: exs.append({"antes": [p[0][0].lstrip("＊"), p[0][1].lstrip("*")], "k": p[1][0], "r": p[1][1]})
    onb.append({"fins": _pares(cel[0]), "vira": limpa(pre9(cel[1])), "voz": "voiced" in cel[1], "ex": exs})
if len(onb) != 4 or sum(len(x["ex"]) for x in onb) != 8: erros.append("onbin: li %s" % [(len(x["fins"]), len(x["ex"])) for x in onb])
iku = _pares(on[on.find("There is one other irregular change:"):on.find("|itta}}, etc.") + 10])
# 12d. classificação pelo negativo, estratégia ingênua, pares de mesma leitura, comparação kiru / kaeru
NIH2 = r"\{\{nihongo\|([^|{}]*)\|([^|{}]*)\}\}"
tcl = gi[gi.find("! Negative verb"):]; tcl = tcl[:tcl.find("|}")]; cls = []
for l in tcl.split("\n"):
    c = [x.strip() for x in l.lstrip("| ").split(" || ")]
    if len(c) == 4 and ("Quinquegrade" in c[3] or "Unigrade" in c[3]):
        m = re.search(NIH3, c[0]); u = re.search(NIH3, c[1])
        cls.append({"en": m.group(1), "k": m.group(2).replace("'''", ""), "r": m.group(3).replace("'''", ""), "ult": [u.group(2), u.group(3)], "grupo": "godan" if "Quinquegrade" in c[3] else "ichidan"})
if len(cls) != 4: erros.append("classificação pelo negativo: li %d" % len(cls))
li = gi[gi.find("Is the verb one of the most common exceptions?"):]; li = li[:li.find("\n|", 60)]; exc = [{"en": m.group(1), "k": m.group(2), "r": m.group(3)} for m in re.finditer(NIH3, li)]
if len(exc) != 7: erros.append("exceções comuns: li %d" % len(exc))
tp_ = gi[gi.find("! Quinquegrade verbs\n! Transcription"):]; tp_ = tp_[:tp_.find("|}")]; pares = []
for bl in tp_.split("|-")[1:]:
    a2 = re.findall(NIH2, bl); r2 = re.search(r"''([a-z]+)''", bl)
    if len(a2) == 2 and r2: pares.append({"r": r2.group(1), "godan": {"en": a2[0][0], "k": a2[0][1]}, "ichidan": {"en": a2[1][0], "k": a2[1][1]}})
if len(pares) != 4: erros.append("pares de mesma leitura: li %d" % len(pares))
tk = gi[gi.find("! rowspan=\"2\" | Verb <br /> conjugation"):]; tk = tk[:tk.find("|}")]; comp = []; VK = [["切る", "kiru", "godan"], ["着る", "kiru", "ichidan"], ["帰る", "kaeru", "godan"], ["変える", "kaeru", "ichidan"]]
for bl in tk.split("|-")[2:]:
    h = re.search(r"^! (Negative|Polite form|Potential form|Volitional form)\s*$", bl, flags=re.M); ks = re.findall(r"\{\{nihongo2\|([^{}]*)\}\}", bl); rs = re.findall(r"\{\{nihongo\|\|\|([^{}]*)\}\}", bl)
    if h and len(ks) == 4 and len(rs) == 4:
        for i in range(4): comp.append({"forma": h.group(1), "verbo": VK[i][0], "vr": VK[i][1], "grupo": VK[i][2], "k": ks[i].replace("'''", ""), "r": rs[i].replace("'''", "")})
if len(comp) != 16: erros.append("comparação kiru/kaeru: li %d" % len(comp))
# 12e. tabela "Verb groups" da página de conjugação (yomu, miru, tomeru)
tg = cj[cj.find("== Verb groups =="):cj.find("== Verb bases ==")]; tg = tg[tg.find("{| class"):tg.find("\n|}")]; grp = []; VG = [["読む", "yomu", "godan"], ["見る", "miru", "ichidan"], ["止める", "tomeru", "ichidan"]]
for bl in tg.split("|-")[1:]:
    h = re.search(r"^! (Negative|Polite|Dictionary|Potential|Hortative)", bl, flags=re.M); fs = re.findall(r"\| (?:style=text-align:center \| )?([^{}|<\n]+?)(?:<span[^\n]*?</span>)?<br/>\{\{nihongo\|\|\|([^{}]*)\}\}", bl)
    if h and len(fs) == 3:
        for i in range(3): grp.append({"forma": h.group(1), "verbo": VG[i][0], "vr": VG[i][1], "grupo": VG[i][2], "k": fs[i][0].replace("'''", "").strip(), "r": fs[i][1].replace("'''", "")})
if len(grp) != 15: erros.append("tabela Verb groups: li %d" % len(grp))
# 12f. glosas em inglês que as três páginas dão a cada verbo (modelos nihongo com sentido, escrita e leitura)
glosas = {}
def _gl(en, k, r):
    k = k.replace("'''", "").strip(); r = re.sub(r"['.\-·]", "", r).strip().lower(); en = re.sub(r"\s+", " ", re.sub(r"['\"]", "", en)).strip()
    if en and k and re.fullmatch(r"[a-zāīūēō]+", r or "") and re.search(r"[うくぐすつぬぶむる]$", k): glosas.setdefault(k + "|" + r, [])
    if en and k + "|" + r in glosas and en not in glosas[k + "|" + r]: glosas[k + "|" + r].append(en)
for pagina_ in (gr, gi, cj):
    for m in re.finditer(r"\{\{[Nn]ihongo3?\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)(?:\|([^|{}]*))?\}\}", re.sub(r"\{\{[Nn]ihongo krt\|", "{{nihongo|", pagina_)):
        _gl(m.group(1), m.group(2), m.group(3))
        if m.group(4) and not m.group(1): _gl(m.group(4), m.group(2), m.group(3))
for x in pares:
    for g_ in ("godan", "ichidan"): glosas.setdefault(x[g_]["k"] + "|" + x["r"], []); glosas[x[g_]["k"] + "|" + x["r"]] += [x[g_]["en"]] if x[g_]["en"] not in glosas[x[g_]["k"] + "|" + x["r"]] else []
tgc = cj[cj.find("== Verb groups =="):cj.find("== Verb bases ==")]
for m in re.finditer(r"\{\{nihongo\|'''([^'|{}]*)'''\|'''([^'|{}]*)'''\|?\}\}", tgc):
    for v_ in VG:
        if v_[0] == m.group(2): glosas.setdefault(v_[0] + "|" + v_[1], []); glosas[v_[0] + "|" + v_[1]] += [m.group(1)] if m.group(1) not in glosas[v_[0] + "|" + v_[1]] else []
sai["verbos"] = {"glosas": glosas, "radicais": radic, "conj": conj, "conj_cab": cab_c, "conj_rodape": rod_c, "onbin": onb, "iku": iku, "classe": cls, "excecoes": exc, "pares": pares, "comp": comp, "grupos": grp}

# ---------------------------------------------------------------- 13. passado e negativo (JG10): tabelas do perfectivo e do negativo, frases, formas polidas
# Fontes: "Japanese conjugation (ren'yōkei base)" (seção Perfective), "Japanese negative form conjugation (mizenkei base)" e "Japanese conjugation" (seção Politeness stylization).
def _tira_chaves(s, ini):
    """tira modelos {{ini…}} inteiros, contando as chaves de dentro"""
    while True:
        a = s.find(ini)
        if a < 0: return s
        n = 0; i = a
        while i < len(s):
            if s.startswith("{{", i): n += 1; i += 2; continue
            if s.startswith("}}", i):
                n -= 1; i += 2
                if n == 0: break
                continue
            i += 1
        s = s[:a] + s[i:]
def _limpa13(s):
    s = re.sub(r"<ref[^>]*/>", "", s); s = re.sub(r"<ref[^>]*>.*?</ref>", "", s, flags=re.S)
    s = _tira_chaves(s, "{{efn"); s = _tira_chaves(s, "{{sfnp"); s = _tira_chaves(s, "{{sfn")
    s = re.sub(r"\{\{ruby-ja\|([^|{}]*)\|[^{}]*\}\}", r"\1", s)
    return s
def _ruby(s): return re.sub(r"<rp>.*?</rp>|<rt>.*?</rt>|</?ruby>", "", s)
KRT = r"\{\{#invoke:nihongo\|nihongo_krt\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}"
def _tab_conj(txt, ini, nome):
    a = txt.find(ini); b = txt.find("\n|}", a)
    if a < 0 or b < 0: erros.append("tabela %s não achada" % nome); return []
    t = _limpa13(txt[a:b]); L = []; grupo = None
    for bl in re.split(r"\n\|-", t):
        h = re.search(r"^! (?:colspan=5 style=text-align:left|style=text-align:left colspan=5) \| (.+)$", bl, flags=re.M)
        if h: grupo = re.sub(r"''", "", h.group(1)).replace("\u2011", "-").strip()
        corpo = bl[h.end():] if h else bl
        ms = list(re.finditer(KRT, corpo))
        if not ms: continue
        cont = re.match(r"\s*\n?\| style=text-align:right;border-right:none", corpo) is not None
        fs = [{"en": m.group(1).strip(), "k": _ruby(m.group(2)).replace("'''", "").strip(), "r": m.group(3).replace("'''", "").strip()} for m in ms]
        if cont and L: L[-1]["formas"] += fs; L[-1]["trecho"] += " " + re.sub(r"\s+", " ", corpo.strip())[:300]; continue
        L.append({"grupo": grupo, "dic": fs[0], "formas": fs[1:], "trecho": re.sub(r"\s+", " ", corpo.strip())[:400]})
    return L
ry = le("Japanese_conjugation_(ren'yōkei_base)"); ng = le("Japanese_negative_form_conjugation_(mizenkei_base)")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese conjugation (ren'yōkei base)", "url": URL + "Japanese_conjugation_(ren%27y%C5%8Dkei_base)", "lic": LIC})
sai["fontes"].append({"nome": "Wikipedia (en), Japanese negative form conjugation (mizenkei base)", "url": URL + "Japanese_negative_form_conjugation_(mizenkei_base)", "lic": LIC})
perf = _tab_conj(ry, "=== Perfective: Conjugation table ===", "do perfectivo")
neg = _tab_conj(ng, "== Negative: Conjugation table ==", "do negativo")
cjp = le("Japanese_conjugation")
# frases de exemplo das duas páginas (só as linhas que trazem a leitura em letras latinas)
def _tab_ex(txt, ini, nome):
    a = txt.find(ini); b = txt.find("\n|}", a)
    if a < 0 or b < 0: erros.append("tabela de exemplos %s não achada" % nome); return []
    t = _limpa13(txt[a:b]).replace("''''", "'''"); L = []; func = None
    for bl in re.split(r"\n\|-", t)[1:]:
        ls = [x[2:].strip() for x in bl.strip().split("\n") if x.startswith("| ")]
        if len(ls) < 2: continue
        if len(ls) >= 3: func = re.sub(r"^rowspan=\d+ \| ", "", ls[2])
        m = re.fullmatch(r"\{\{#invoke:Nihongo\|nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}", ls[1])
        if not m: continue
        jp, ro = m.group(1), m.group(2)
        en = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", ls[0]).replace("'''", "").replace("''", "")
        fn = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", func or "").replace("''", "")
        fn = re.sub(r";.*$", "", fn).replace("\u2011", "-").strip()
        L.append({"en": en.replace("<br>", " / "), "jp": jp.replace("'''", "").replace("<br>", " / "), "ro": ro.replace("'''", "").replace("<br>", " / "),
                  "bjp": re.findall(r"'''(.+?)'''", jp), "bro": re.findall(r"'''(.+?)'''", ro), "func": fn, "trecho": ls[1][:300]})
    return L
fex_p = _tab_ex(ry, "|+ style=text-align:left | Perfective form example sentences", "do perfectivo")
fex_n = _tab_ex(ng, "|+ style=text-align:left | Negative form example sentences", "do negativo")
# pares da seção "Politeness stylization" da página de conjugação: forma simples → forma polida, com a glosa
pol = []; a_ = cjp.find("==Politeness stylization=="); b_ = cjp.find("\n==", a_ + 5); cat = None
for ln in cjp[a_:b_].split("\n"):
    if ln.startswith("*") and not ln.startswith("**"): cat = re.sub(r"''", "", re.split(r"\. ", _limpa13(ln[1:]))[0]).replace("\u2011", "-").strip()
    m = re.fullmatch(r"\*\*''([^']+)'' → ''([^']+)'' \(\"([^\"]+)\"\)", ln.strip())
    if m and cat: pol.append({"cat": cat, "de": m.group(1), "para": m.group(2), "en": m.group(3)})
if len(pol) < 20: erros.append("pares de polidez: li %d" % len(pol))
def _pre13(s): return re.sub(r"\{\{#invoke:[Nn]ihongo\|nihongo\|", "{{nihongo|", s)
for c, txt, pag, a, b in [
    ("pf_tempo", ry, "Japanese conjugation (ren'yōkei base)", "''‑ta'' form''' generally conveys a past time", "past or not."),
    ("pf_regra", ry, "Japanese conjugation (ren'yōkei base)", "The perfective form is created by using the", "suffix"),
    ("pf_nakatta", ry, "Japanese conjugation (ren'yōkei base)", "The past form of the eastern negative auxiliary", "atta'')."),
    ("pf_tokyo", ry, "Japanese conjugation (ren'yōkei base)", "Of the above, only ''‑masen deshita''", "Tokyo Japanese."),
    ("ng_regra", ng, "Japanese negative form conjugation (mizenkei base)", "The negative form is created by using the", "suffix."),
    ("ng_aru", ng, "Japanese negative form conjugation (mizenkei base)", "The regular negative of ''aru''", "very rarely used"),
    ("ng_masu", ng, "Japanese negative form conjugation (mizenkei base)", "The current negative of ''‑masu''", "''‑masen''."),
    ("ng_kuru", ng, "Japanese negative form conjugation (mizenkei base)", "The negatives of {{#invoke:nihongo|nihongo||来る|kuru}}", "alternatives."),
    ("po_geral", cjp, "Japanese conjugation", "In general, the more verbose forms", "more polite."),
    ("po_desu", cjp, "Japanese conjugation", "It is common to attach ''desu'' to adjectives", "''kakimasu''"),
    ("po_masu", cjp, "Japanese conjugation", "''‑Masu'' makes nonpast affirmative verbs more polite.", "affirmativity:"),
    ("po_masen", cjp, "Japanese conjugation", "''‑Masen'' makes nonpast negative verbs more polite.", "negativity:"),
    ("po_masendeshita", cjp, "Japanese conjugation", "''‑Masen deshita'' makes past negative verbs more polite.", "expresses tense:"),
    ("po_mashita", cjp, "Japanese conjugation", "''‑Mashita'' makes past affirmative verbs more polite.", "affirmativity:")]:
    nota10(c, _limpa13(_pre13(txt)), pag, _pre13(a), b)
sai["passado"] = {"perf": perf, "neg": neg, "fex_p": fex_p, "fex_n": fex_n, "pol": pol}

# ---------------------------------------------------------------- 14. adjetivos (JG11): tabelas de flexão, advérbios, frases de regra
# Fontes: "Japanese adjectives" (a página traz no topo avisos de fontes fracas: guardados em adj_aviso e mostrados no tema) e
# "Japanese grammar" (seção Adjectival verbs and nouns: tabela das formas-radical e tabela das conjugações comuns de 安い e 静か).
adp = le("Japanese_adjectives"); gr14 = le("Japanese_grammar")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese adjectives", "url": URL + "Japanese_adjectives", "lic": LIC})
def _pre14(s): return re.sub(r"\{\{nihongo krt\|", "{{nihongo|", _pre13(s))
KRT14 = r"\{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)(?:\|([^|{}]*))?\}\}"
def _f14(m): return {"k": m.group(1).replace("'''", "").strip(), "r": re.sub(r"\s+", " ", m.group(2).replace("'''", "")).strip(), "en": (m.group(3) or "").strip().strip('"')}
def _tab14(txt, ini, nome, ncol):
    a = txt.find(ini); b = txt.find("\n|}", a)
    if a < 0 or b < 0: erros.append("tabela %s não achada" % nome); return []
    t = _tira_chaves(_tira_chaves(txt[a:b], "{{efn-lr"), "{{efn"); L = []
    for bl in re.split(r"\n\|-", t)[1:]:
        h = re.search(r"^! (.+)$", bl, flags=re.M); cs = [x[2:] for x in bl.strip().split("\n") if x.startswith("| ")]
        if len(cs) != ncol: continue
        L.append({"lin": re.sub(r"''", "", h.group(1)).strip() if h else "", "cels": [[_f14(m) for m in re.finditer(KRT14, c)] for c in cs], "trecho": re.sub(r"\s+", " ", bl.strip())[:300]})
    return L
adj_i = _tab14(adp, "===''i''-adjective===", "do adjetivo em -i", 4)
adj_na = _tab14(adp, "===''na''-adjective===", "do adjetivo em -na", 4)
adj_adv = _tab14(adp, "===Adverb forms===", "dos advérbios", 1)
if len(adj_i) != 2 or len(adj_na) != 2 or len(adj_adv) != 3: erros.append("tabelas de adjetivos: %d %d %d" % (len(adj_i), len(adj_na), len(adj_adv)))
# conjugações comuns (Japanese grammar): por linha, a regra e a forma de 安い e de 静か
a_ = gr14.find("Common conjugations of adjectives are enumerated below."); a_ = gr14.find("{|", a_); b_ = gr14.find("\n|}", a_); com = []; lab = None
N3 = r"\{\{nihongo3\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}|\{\{nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}"
def _fn3(c):
    m = re.search(N3, c)
    if not m: return None
    if m.group(2) is not None: return {"k": m.group(2).strip(), "r": m.group(3).strip(), "en": m.group(1).strip().strip('"')}
    return {"k": m.group(4).strip(), "r": m.group(5).strip(), "en": ""}
for bl in re.split(r"\n\|-", gr14[a_:b_])[1:]:
    ls = bl.strip().split("\n"); h = [x for x in ls if x.startswith("!")]; cs = []
    if h: lab = re.sub(r"^!(?:rowspan=\"2\"\|)?\s*", "", h[0]).strip()
    for x in ls:
        if x.startswith("| "): cs.append(x[2:])
        elif x.startswith("/") and cs: cs[-1] += " " + x
    if len(cs) != 4: continue
    rg = lambda c: re.sub(r"\s+", " ", limpa(pre9(_pre14(c.replace("{{pb}}", " "))))).replace("¹", "").replace("²", "").strip()
    com.append({"lin": limpa(pre9(lab)).replace("&nbsp;", "").strip(), "i": {"regra": rg(cs[0]), "f": _fn3(cs[1])}, "na": {"regra": rg(cs[2]), "f": _fn3(cs[3])}, "trecho": re.sub(r"\s+", " ", bl.strip())[:300]})
if len(com) != 15: erros.append("conjugações comuns: li %d linhas" % len(com))
# frases curtas da página de adjetivos (exemplos com tradução)
fr14 = []
for m in re.finditer(r"^::(\S+?) ?\(\{\{lang\|ja-Latn\|([^{}]*)\}\}\.?\) \(\"([^\"]*)\"\)", adp, flags=re.M): fr14.append({"jp": m.group(1), "ro": m.group(2), "en": m.group(3)})
for m in re.finditer(r"^:\{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)\|\"([^\"]*)\"\}\}", adp, flags=re.M): fr14.append({"jp": m.group(1), "ro": m.group(2), "en": m.group(3)})
if len(fr14) != 8: erros.append("frases de adjetivos: %d" % len(fr14))
# aviso da própria página
av = re.search(r"\{\{Unreliable sources\|reason=([^|{}]*)\|", adp)
if not av or "{{More citations needed" not in adp: erros.append("aviso de fontes da página de adjetivos mudou")
else: sai["notas"]["adj_aviso"] = {"en": "This article has multiple issues: more citations needed; unreliable sources (" + av.group(1) + ").", "pagina": "Japanese adjectives", "trecho": adp[:400]}
_adp = _limpa13(_pre14(adp)); _gr = _limpa13(_pre14(gr14))
for c, txt, pag, a, b in [
    ("adj_i_fim", _adp, "Japanese adjectives", "''i''-adjectives end with い", "in base form."),
    ("adj_i_pred", _adp, "Japanese adjectives", "They may [[predicate (grammar)|predicate]] sentences", "past, negative, etc."),
    ("adj_i_flex", _adp, "Japanese adjectives", "''i''-adjectives have a basic inflection created by dropping", "appropriate ending."),
    ("adj_desu", _adp, "Japanese adjectives", "です is added directly after the inflected plain form", "more polite"),
    ("adj_ii", _adp, "Japanese adjectives", "{{nihongo||いい|ii|\"good\"}} is a special case", "supplete its forms instead."),
    ("adj_kakko", _adp, "Japanese adjectives", "{{nihongo||かっこいい|kakkoii|\"cool\"}} also fits the same category", "{{nihongo||いい|ii}}."),
    ("adj_shii", _adp, "Japanese adjectives", "These are overwhelmingly words for feelings", "happy}}."),
    ("adj_na_cop", _adp, "Japanese adjectives", "''na''-adjectives always occur with a form of the", "''na''-adjective itself."),
    ("adj_na_no", _adp, "Japanese adjectives", "The only syntactical difference between nouns and ''na''-adjective", "adjectives take な ''(na)''."),
    ("adj_na_sujeito", _adp, "Japanese adjectives", "Notably, ''na''-adjectives are distinct from regular nouns", "topic, subject, or object."),
    ("adj_na_flex", _adp, "Japanese adjectives", "''na''-adjectives have a basic inflection created by dropping", "the copula."),
    ("adj_na_desu", _adp, "Japanese adjectives", "です is used in its role as the polite form of the copula", "plain form of these adjectives."),
    ("adj_adv", _adp, "Japanese adjectives", "Both ''i''-adjectives and ''na''-adjectives can form", "''na''-adjectives can form [[adverb]]s."),
    ("adj_attr", _adp, "Japanese adjectives", "Attributives are few in number", "never predicate sentences."),
    ("adj_comp", _gr, "Japanese grammar", "Japanese adjectives do not have comparative or superlative inflections", "ichiban}}."),
    ("adj_ii_gr", _gr, "Japanese grammar", "All {{transliteration|ja|i}}-adjectives except for", "For all other forms it reverts to {{transliteration|ja|yoi}}."),
]: nota10(c, txt, pag, a, b)
dw = re.search(r"\{\{efn-lr\|The \{\{nihongo krt\|\|では\|de wa\}\} in the conjugation of the copula is often contracted in speech to \{\{nihongo krt\|\|じゃ\|ja\}\}\.\}\}", adp)
if not dw: erros.append("nota do じゃ não achada")
else: sai["notas"]["adj_ja"] = {"en": "The では (de wa) in the conjugation of the copula is often contracted in speech to じゃ (ja).", "pagina": "Japanese adjectives", "trecho": dw.group(0)[:400]}
sai["adjetivos"] = {"i": adj_i, "na": adj_na, "adv": adj_adv, "comum": com, "frases": fr14}
# glosas: palavra, leitura e sentido em inglês como as duas páginas os escrevem (modelos nihongo e o padrão ''leitura'' (escrita) "sentido")
_sec = gr14[gr14.find("===Adjectival verbs and nouns==="):gr14.find("===Copula (")]; glos14 = []
for t_ in (adp, _sec):
    for m in re.finditer(r"\{\{[Nn]ihongo(?: krt)?\|\|([^|{}]*)\|([^|{}]*)\|([^|{}=]*)[|}]", t_): glos14.append({"k": m.group(1).strip(), "r": m.group(2).strip(), "en": m.group(3).strip().strip('"')})
    for m in re.finditer(r"\{\{nihongo3\|([^|{}]*)\|(?:\[\[wikt:[^|\]]*\|)?([^|{}\]]*)(?:\]\])?\|([^|{}]*)\}\}", t_): glos14.append({"k": m.group(2).strip(), "r": m.group(3).strip(), "en": m.group(1).strip().strip("\"'")})
    for m in re.finditer(r"''\{\{lang\|ja-Latn\|([^{}]*)\}\}'' \(([^()]*)\) \"([^\"]*)\"", t_): glos14.append({"k": m.group(2).strip(), "r": m.group(1).strip(), "en": m.group(3).strip()})
sai["adjetivos"]["glosas"] = glos14


# ---------------------------------------------------------------- 15. forma -te (JG12): tabela do gerúndio, frases de exemplo com a função, verbos auxiliares (subsidiaries)
# Fonte: "Japanese conjugation (ren'yōkei base)", seção Gerund (já baixada no bloco 13).
ger_a = ry.find('== <span class="anchor" id="て形"></span>'); ger_b = ry.find("\n== Infinitive vs Gerund ==", ger_a)
if ger_a < 0 or ger_b < 0: erros.append("seção Gerund não achada"); ger = ""
else: ger = ry[ger_a:ger_b]
te_tab = _tab_conj(ger, "=== Gerund: Conjugation table ===", "do gerúndio")
te_ex = _tab_ex(ger, "|+ style=text-align:left | Infinitive form example sentences", "do gerúndio")
NIH2 = r"\{\{#invoke:nihongo\|nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}"
NIH3 = r"\{\{#invoke:nihongo\|nihongo\|\|([^|{}]*)\|([^|{}]*)\|\{\{gloss\|([^{}]*)\}\}\}\}"
def _tab_sub(txt):
    a = txt.find("|+ style=text-align:left | Gerund: Subsidiary example sentences"); b = txt.find("\n|}", a)
    if a < 0 or b < 0: erros.append("tabela dos auxiliares não achada"); return []
    t = _limpa13(txt[a:b]).replace("'" * 4, "'" * 3); L = []; orig = sub = None; func = None; contr = None
    for bl in re.split(r"\n\|-", t)[1:]:
        heads = [x[2:].strip() for x in bl.strip().split("\n") if x.startswith("! ")]
        cels = [x[2:].strip() for x in bl.strip().split("\n") if x.startswith("| ")]
        if len(heads) >= 2 and "nihongo" in heads[0]:
            h0 = re.sub(r"^rowspan=\d+ \| ", "", heads[0]); h1 = re.sub(r"^rowspan=\d+ \| ", "", heads[1])
            m0 = re.search(NIH3, h0); g0 = m0.group(3) if m0 else None
            if not m0: m0 = re.search(NIH2, h0)
            m1 = re.search(NIH2, h1)
            if not (m0 and m1): erros.append("cabeçalho de auxiliar ilegível: " + h0[:80]); continue
            orig = {"k": m0.group(1), "r": m0.group(2), "en": g0}
            sub = {"k": m1.group(1), "r": m1.group(2).replace("\u2011", "-")}; contr = None
        j = next((i for i, c in enumerate(cels) if re.fullmatch(r"\{\{#invoke:nihongo\|nihongo\|\|[^|{}]*\|[^|{}]*\}\}", c)), None)
        if j is None or j < 1 or not orig: continue
        m = re.fullmatch(NIH2, cels[j]); jp, ro = m.group(1), m.group(2)
        if j >= 2: contr = re.sub(r"^rowspan=\d+ \| ", "", cels[j - 2])
        if len(cels) > j + 1: func = re.sub(r"^rowspan=\d+ \| ", "", cels[j + 1])
        en = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", cels[j - 1]).replace("'''", "").replace("''", "")
        L.append({"orig": orig, "sub": sub, "en": en, "jp": jp.replace("'''", ""), "ro": ro.replace("'''", ""), "bjp": re.findall(r"'''(.+?)'''", jp), "bro": re.findall(r"'''(.+?)'''", ro),
                  "func": re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", func or "").replace("''", "").strip(), "trecho": cels[j][:300]})
    return L
te_sub = _tab_sub(ger)
if len(te_tab) < 20: erros.append("tabela do gerúndio: li %d linhas" % len(te_tab))
if len(te_ex) < 25: erros.append("frases do gerúndio: li %d" % len(te_ex))
if len(te_sub) < 80: erros.append("frases dos auxiliares: li %d" % len(te_sub))
gl = _limpa13(_pre13(ger))
for c, a, b in [
    ("te_def", "The '''gerund'''", "with some restrictions."),
    ("te_kudasai", "While the gerund often occurs as a conjunctive clause before a conclusive one", "alone"),
    ("te_regra", "The gerund is created by using the", "suffix:"),
    ("te_adj", "Adjectival gerunds end in", "infinitive ''‑ku''."),
    ("te_naide", "The auxiliary ''‑nai de''", "adjectives:"),
    ("te_soadj", "After adjectives, only the auxiliary", "is used:"),
    ("te_hira", "The current orthographic convention is to spell subsidiaries only in hiragana", "derive from."),
    ("te_cadeia", "Subsidiaries can be chained together", "etc."),
    ("te_vago", "The various meanings are not as discrete as this table suggests.", "interpretation."),
    ("te_wa", "With ''wa'' (\"as for\"", "clause"),
    ("te_miru", "means \"try reading\" with", "meaning \"see\"."),
    ("te_favor", "all of which literally mean \"give\", can be used to convey favors", "other verbs."),
    ("te_cha", "''‑Te/‑de wa'', can colloquially contract to", "(a)")]:
    nota10(c, gl, "Japanese conjugation (ren'yōkei base)", a, b)
sai["forma_te"] = {"tab": te_tab, "ex": te_ex, "sub": te_sub}


# ---------------------------------------------------------------- 16. forma de dicionário e fala informal (JG13)
# Fontes: "Japanese conjugation (imperfective form)" (frases de exemplo com a função, frases de regra), "Honorific speech in Japanese"
# (os níveis de polidez e o uso de cada um), "Japanese conjugation" (seção Politeness stylization: TODOS os pares da linha, também
# quando há dois na mesma linha) e "Japanese grammar" (tabela das contrações da fala).
imp = le("Japanese_conjugation_(imperfective_form)"); hon = le("Honorific_speech_in_Japanese")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese conjugation (imperfective form)", "url": URL + "Japanese_conjugation_(imperfective_form)", "lic": LIC})
sai["fontes"].append({"nome": "Wikipedia (en), Honorific speech in Japanese", "url": URL + "Honorific_speech_in_Japanese", "lic": LIC})
im_ex = _tab_ex(imp.replace("#invoke:nihongo|nihongo||", "#invoke:Nihongo|nihongo||"), "|+ style=text-align:left | Imperfective form example sentences", "da forma imperfectiva")
if len(im_ex) < 14: erros.append("frases da forma imperfectiva: %d" % len(im_ex))
il = re.sub(r"\{\{#invoke:lang\|lang\|ja\|([^{}|]*)\}\}", r"\1", _limpa13(_pre13(imp)))
for c, a, b in [
    ("im_def", "The '''[[imperfective aspect|imperfect(ive)]]'''", "'''dictionary form'''."),
    ("im_conc", "The imperfect, when used as a predicate (the \"conclusive\"), generally conveys", "historical present]]"),
    ("im_iu", "Among verbs ending in the vowel ''u'', the verb", "careful speech.")]:
    nota10(c, il, "Japanese conjugation (imperfective form)", a, b)
hl = re.sub(r"\{\{visible anchor\|([^{}|]*)\}\}", r"\1", _limpa13(hon))
for c, a, b in [("ho_niveis", "There are three levels of politeness", "''saikeitai'')."),
                ("ho_uso", "The informal style is used among friends", "prepared speeches.")]:
    nota10(c, hl, "Honorific speech in Japanese", a, b)
_ha = hon.find("! plain !! plain formal !! polite !! polite formal !! very polite formal"); _hb = hon.find("|}", _ha)
niv = []
if _ha < 0: erros.append("tabela dos níveis não achada")
else:
    for ln in hon[_ha:_hb].split("\n"):
        m = re.fullmatch(r"\| (.+?)<br>''(.+?)''", ln.strip())
        if m: niv.append({"jp": m.group(1), "ro": m.group(2)})
    if len(niv) != 5: erros.append("tabela dos níveis: %d casas" % len(niv))
# pares da seção Politeness stylization: todos os da linha
pol2 = []; a_ = cjp.find("==Politeness stylization=="); b_ = cjp.find("\n==", a_ + 5); cat = None
for ln in cjp[a_:b_].split("\n"):
    if ln.startswith("*") and not ln.startswith("**"): cat = re.sub(r"''", "", re.split(r"\. ", _limpa13(ln[1:]))[0]).replace("\u2011", "-").strip()
    if ln.startswith("**"):
        for m in re.finditer(r"''([^']+)'' → ''([^']+)'' \(\"([^\"]+)\"\)", ln): pol2.append({"cat": cat, "de": m.group(1), "para": m.group(2), "en": m.group(3)})
if len(pol2) < 55: erros.append("pares de polidez (todos): %d" % len(pol2))
gm = le("Japanese_grammar"); _ca = gm.find("|+ Colloquial contractions"); _cb = gm.find("\n|}", _ca)
contr = []
if _ca < 0: erros.append("tabela das contrações não achada")
else:
    for bl in re.split(r"\n\|-", gm[_ca:_cb])[2:]:
        m1 = re.search(r"^\| \{\{nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}", bl, flags=re.M)
        m2 = re.search(r"^\| \{\{nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}(?:\{\{pb\}\}(.*))?$", bl.split("\n| {{fs")[0].split("\n", 2)[-1] if False else bl, flags=re.M)
        cels = re.findall(r"^\| \{\{nihongo\|\|([^|{}]*)\|([^|{}]*)\}\}(?:\{\{pb\}\}(.*))?$", bl, flags=re.M)
        fs = re.search(r"\{\{fs interlinear\|lang=ja\n \| (.+)\n \| (.+)\n \| '(.+)'\}\}", bl)
        if len(cels) != 2 or not fs: erros.append("linha de contração ilegível: " + bl[:80]); continue
        jp_ = fs.group(1).replace("'''", ""); ro_ = fs.group(2).replace("'''", "")
        if "→" not in jp_ or "{}" not in ro_: erros.append("exemplo de contração sem seta: " + jp_); continue
        contr.append({"de": {"k": cels[0][0], "r": cels[0][1]}, "para": {"k": cels[1][0], "r": cels[1][1]}, "grupo": (cels[1][2] or "").strip() or None,
                      "ex": {"de": jp_.split("→")[0].strip(), "para": jp_.split("→")[1].strip(), "deR": ro_.split("{}")[0].strip(), "paraR": ro_.split("{}")[1].strip(), "en": fs.group(3)},
                      "bde": re.findall(r"'''(.+?)'''", fs.group(1).split("→")[0]), "bpara": re.findall(r"'''(.+?)'''", fs.group(1).split("→")[1])})
    if len(contr) != 12: erros.append("contrações: li %d" % len(contr))
gml = _limpa13(gm)
nota10("gr_contr", gml, "Japanese grammar", "In speech, common combinations of conjugation and auxiliary verbs", "regular manner.")
sai["informal"] = {"ex": im_ex, "niveis": niv, "pol": pol2, "contr": contr}

# ---------------------------------------------------------------- 17. numerais e contadores (JG14)
# Fontes: "Japanese numerals" (tabela dos números com leitura on, kun e a preferida; tabela das centenas e milhares; exemplos de
# números compostos; frases de regra) e "Japanese counter word" (números tradicionais, contadores comuns por categoria, tabela das
# mudanças de som, tabela das exceções, frases de exemplo e de regra). As células vazias da tabela de exceções ficam vazias.
nmw = le("Japanese_numerals"); cw = le("Japanese_counter_word")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese numerals", "url": URL + "Japanese_numerals", "lic": LIC})
sai["fontes"].append({"nome": "Wikipedia (en), Japanese counter word", "url": URL + "Japanese_counter_word", "lic": LIC})
def _c17(s):
    s = re.sub(r"<ref[^>]*?/>|<ref.*?</ref>", "", s, flags=re.S)
    s = re.sub(r"\{\{(?:sfnp|efn|refn|clarify|cite)[^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*\}\}", "", s)
    s = re.sub(r"\{\{[Nn]ihongo krt\|\|([^|{}]*)\|([^|{}]*)(?:\|[^{}]*)?\}\}", r"\1 (\2)", s)
    s = re.sub(r"\{\{[Nn]ihongo3\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}", r"\2 (\3, \1)", s)
    s = re.sub(r"\{\{[Nn]ihongo\|\|([^|{}]*)\|([^|{}]*)\}\}", r"\1 (\2)", s)
    s = re.sub(r"\{\{[Nn]ihongo\|([^|{}]*)\|([^|{}]*)\}\}", r"\1 (\2)", s)
    s = re.sub(r"\{\{(?:tlit|translit|lang|wikt-lang)\|(?:ja|zh)\|([^{}|]*)\}\}", r"\1", s)
    s = re.sub(r" \(see \{\{section link\|[^{}]*\}\}\)", "", s); s = re.sub(r"\{\{section link\|[^{}]*\}\}", "", s); s = re.sub(r"\{\{sup\|([^{}]*)\}\}", r"\1", s)
    return s
def nota17(chave, txt, pagina, comeco, fim):
    nota10(chave, _c17(txt), pagina, comeco, fim)
def _nh(c):
    """células com {{Nihongo||kana|r}}; devolve lista de {k, r}"""
    return [{"k": m.group(1).strip(), "r": m.group(2).strip()} for m in re.finditer(r"\{\{[Nn]ihongo\|\|([^|{}]*)\|([^|{}]*)\}\}", c)]
# tabela dos números
a_ = nmw.find('{| class="wikitable nounderlines"'); b_ = nmw.find("\n|}", a_); tnum = []
for bl in re.split(r"\n\|-", nmw[a_:b_])[1:]:
    cs = [x[1:].strip() for x in bl.strip().split("\n") if x.startswith("|")]
    if len(cs) < 5: continue
    n = int(re.sub(r"[^0-9]", "", re.sub(r"<sup>.*", "", cs[0].split("|")[-1].replace("]]", ""))) or 0) if "sup" not in cs[0] else None
    if n is None: n = 10 ** int(re.search(r"10<sup>(\d+)</sup>", cs[0]).group(1))
    ch = re.findall(r"\{\{wikt-lang\|ja\|([^{}]*)\}\}", cs[1])
    tnum.append({"n": n, "k": ch, "on": _nh(cs[2]), "onTx": [x.strip() for x in re.findall(r"\{\{tlit\|ja\|([^{}]*)\}\}", cs[2])], "kun": _nh(cs[3]), "kunTx": [x.strip() for x in re.findall(r"\{\{tlit\|ja\|([^{}]*)\}\}", cs[3])],
                 "arc": "†" in cs[3], "pref": (_nh(cs[4]) or [None])[0], "trecho": re.sub(r"\s+", " ", bl)[:300]})
if len(tnum) < 30: erros.append("tabela dos números: %d linhas" % len(tnum))
# centenas e milhares (linhas 100 e 1,000 da tabela das mudanças)
a_ = nmw.find("! × !! 1 !! 2"); b_ = nmw.find("\n|}", a_); mult = {}
for bl in re.split(r"\n\|-", nmw[a_:b_])[1:]:
    cs = [x[1:].strip() for x in bl.strip().split("\n") if x.startswith("|")]
    lin = cs[0].split("|")[-1].strip()
    if lin not in ("100", "1,000"): continue
    mult[lin.replace(",", "")] = [[y.strip() for y in re.findall(r"\{\{tlit\|ja\|([^{}]*)\}\}", c)[0].split(",")] if "tlit" in c else None for c in cs[1:10]]
if set(mult) != {"100", "1000"} or any(len(v) != 9 for v in mult.values()): erros.append("centenas e milhares: " + str(mult)[:200])
# exemplos de números compostos
a_ = nmw.find("! Number !! Character !! Reading"); b_ = nmw.find("\n|}", a_); nex = []
for bl in re.split(r"\n\|-", nmw[a_:b_])[1:]:
    ls = [x for x in bl.strip().split("\n") if x.startswith("|")]
    if len(ls) < 2: continue
    p_ = [x.strip() for x in ls[0][1:].split("||")]
    nex.append({"n": int(p_[0].split("|")[-1].strip()), "k": re.sub(r"\{\{lang\|ja\|([^{}]*)\}\}", r"\1", p_[1]), "r": [x.strip() for x in re.sub(r"\{\{tlit\|ja\|([^{}]*)\}\}", r"\1", p_[2]).split(",")], "en": ls[1][1:].strip()})
if len(nex) != 6: erros.append("exemplos de números: %d" % len(nex))
# números tradicionais (página dos contadores)
a_ = cw.find("==Table of traditional numerals=="); b_ = cw.find("\n|}", a_); trad = []
for bl in re.split(r"\n\|-", cw[a_:b_])[1:]:
    cs = [x[1:].strip() for x in bl.strip().split("\n") if x.startswith("|")]
    if len(cs) == 4: trad.append({"n": int(cs[0]), "k": _c17(cs[1]), "r": _c17(cs[2]), "kana": _c17(cs[3])})
if len(trad) != 10: erros.append("números tradicionais: %d" % len(trad))
# contadores comuns por categoria
a_ = cw.find("==Common counters by category=="); b_ = cw.find("\n|}", a_); cont = []; cat = None
for bl in re.split(r"\n\|-", cw[a_:b_])[1:]:
    t = bl.strip()
    if t.startswith("! colspan"): cat = re.sub(r"^!\s*colspan=\"3\"\s*\|\s*", "", t).strip(); continue
    cs = [x[1:].strip() for x in t.split("\n") if x.startswith("|")]
    if len(cs) < 3: continue
    kana = re.findall(r"\{\{lang\|ja\|([^{}]*)\}\}\s*\{\{translit\|ja\|([^{}]*)\}\}", cs[0])
    kj = re.findall(r"\{\{wikt-lang\|ja\|([^{}]*)\}\}", cs[1]) or re.findall(r"\{\{lang\|ja\|([^{}]*)\}\}", cs[1])
    uso = re.sub(r"\s+", " ", limpa(_c17(cs[2])).replace("frequently used word", "")).strip()
    kj = [re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", x) for x in kj]
    cont.append({"cat": cat, "kana": [x[0] for x in kana], "r": [x[1] for x in kana], "k": kj, "uso": uso, "freq": "frequently used word" in cs[2], "trecho": re.sub(r"\s+", " ", t)[:300]})
if len(cont) < 30: erros.append("contadores: %d" % len(cont))
# tabela das mudanças de som
a_ = cw.find("==Euphonic changes=="); a_ = cw.find('{| class="wikitable"', a_); b_ = cw.find("\n|}", a_); euf = []
cab = ["k", "s", "t", "h", "f", "p", "w"]
for bl in re.split(r"\n\|-", cw[a_:b_])[1:]:
    cel = re.split(r"\n\| ?", "\n" + bl.strip())[1:]
    if len(cel) < 8: continue
    nome = _c17(cel[0]).strip(); m = re.match(r"(\d+|何)\s+(\S+)", nome)
    if not m: erros.append("linha da tabela de mudanças: " + nome); continue
    cols = {}
    for c, x in zip(cab, cel[1:8]):
        cols[c] = [{"r": r.strip().rstrip("-"), "kana": k.strip()} for r, k in re.findall(r"\{\{translit\|ja\|([^{}]*)\}\}\s*\{\{lang\|ja\|([^{}]*)\}\}", x)]
    euf.append({"num": m.group(1), "r": m.group(2), "cols": cols})
if len(euf) != 10: erros.append("tabela de mudanças: %d linhas" % len(euf))
# tabela das exceções
a_ = cw.find("==Exceptions=="); a_ = cw.find('{| class="wikitable"', a_); b_ = cw.find("\n|}", a_); exc = []
hs = re.findall(r"!\s*\{\{lang\|ja\|([^{}]*)\}\}\s*\{\{translit\|ja\|([^{}]*)\}\}", cw[a_:b_].split("\n|-")[0])
if len(hs) != 11: erros.append("cabeçalho das exceções: %d" % len(hs))
for bl in cw[a_:b_].split("\n|-")[1:]:
    cel = re.split(r"\n\| ?", "\n" + bl.strip())[1:]
    if len(cel) < 12: continue
    n = _c17(cel[0]).strip().split(" ")[0]
    linha = {}
    for (hk, hr), x in zip(hs, cel[1:12]):
        rr = re.findall(r"\{\{translit\|ja\|([^{}]*)\}\}", re.sub(r"\{\{efn.*", "", x, flags=re.S))
        linha[hr] = rr[0] if rr else None
    exc.append({"num": n, "c": linha})
if len(exc) < 14: erros.append("tabela de exceções: %d" % len(exc))
# frases de exemplo (modelos de glosa) da página dos contadores
cex = []
for _, bl in inter_blocos(cw):
    pt = [x for x in inter_partes(bl)[1:] if not re.match(r"^[a-z0-9 ]+=", x)]
    if len(pt) >= 3: cex.append({"jp": inter_limpa(pt[0]).replace("'''", "").replace(" ", ""), "pal": inter_limpa(pt[0]).replace("'''", "").split(), "ro": inter_limpa(pt[1]).replace("'''", ""), "gl": inter_limpa(pt[2]), "en": re.sub(r"\{\{gloss\|(.*)\}\}", r"\1", inter_limpa(pt[3])).replace("''", "").strip('"') if len(pt) > 3 else ""})
if len(cex) < 8: erros.append("exemplos de contadores: %d" % len(cex))
for c, a, b in [
    ("nm_escrita", "There are two ways of writing the numbers in Japanese", "[[Horizontal and vertical writing in East Asian scripts|vertical writing]]."),
    ("nm_cardinal", "In modern Japanese, cardinal numbers except 4 and 7 are generally given the", "readings."),
    ("nm_yon", "As noted above, ", "(8)."),
    ("nm_ichi", "Starting at a ", "not just *man."),
    ("nm_rendaku", "There are some phonetic modifications to larger numbers", "\"six hundred\"."),
    ("nm_issen", "And, if 千 (sen) directly precedes", "1500 is read as 千五百 (sengohyaku) or 一千五百 (issengohyaku)."),
    ("nm_maior", "In numbers above 10, elements are combined from largest to smallest", "zeros are implied."),
    ("nm_zutsu", "[[Distributive numeral|Distributive numbers]] are formed regularly", "hitori-zutsu, one person at a time, one person each)."),
    ("nm_tel", "Additionally, two and five are pronounced with a long vowel in phone numbers", "gō).")]:
    nota17(c, nmw, "Japanese numerals", a, b)
for c, a, b in [
    ("ct_def", "In [[Japanese language|Japanese]], '''counter words''' or '''counters''' are", "Counters are added directly after numbers."),
    ("ct_sozinho", "Counters are not independent words; they must appear with a numeric prefix.", "\"what/how many/how much\"."),
    ("ct_pos", "Grammatically, a number–counter sequence can appear either", "that many things or people."),
    ("ct_hiki", "For example, 匹 hiki (see below) is often used for all animals, regardless of size.", "such as horses."),
    ("ct_euf", "Systematic changes occur when particular numbers precede counters", "ikkai."),
    ("ct_var", "These changes are followed fairly consistently", "more than one alternative is listed."),
    ("ct_crianca", "The traditional numbers are used by and for young children", "sai."),
    ("ct_trad", "Some counters, notably 日 nichi and 人 nin, use the traditional numerals", "shown in the table below."),
    ("ct_alt", "Nana and shichi are alternatives for 7", "are more commonly used."),
    ("ct_kai", "While 回 kai (occurrences)", "can only be read san'''k'''ai."),
    ("ct_ord", "To transform a counter word into an", "ikkaime."),
    ("ct_ord2", "This rule is inconsistent, however,", "\"third floor.\"")]:
    nota17(c, cw, "Japanese counter word", a, b)
sai["numeros"] = {"tab": tnum, "mult": mult, "ex": nex, "trad": trad, "cont": cont, "euf": euf, "exc": exc, "cex": cex}

# ---------------------------------------------------------------- 18. horas, datas e tempo (JG15)
# Fontes: "Japanese calendar" (tabela dos meses, tabela dos dias da semana, lista dos dias do mês, os três jun, frases de regra) e
# "Japanese counter word" (contadores de tempo, já em numeros.cont, colunas de tempo da tabela das exceções, frase "Periods of time").
# A seção da semana tem o aviso "unreferenced section" dos editores: guardado em cal_aviso.
cal = le("Japanese_calendar")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese calendar", "url": URL + "Japanese_calendar", "lic": LIC})
def _c18(s): return _c17(re.sub(r"\{\{nihongo krt\|([^|{}]+)\|([^|{}]*)\|([^|{}]*)\}\}", r"\2 (\3, \1)", re.sub(r"\{\{nihongo2\|([^{}]*)\}\}", r"\1", re.sub(r"\{\{lang\|ja-Latn\|(?:cat=no\|)?([^{}]*)\}\}", r"\1", s))))
a_ = cal.find("! English name !! Common Japanese name"); b_ = cal.find("\n|}", a_); meses = []
for bl in re.split(r"\n\|- valign = top>?", cal[a_:b_])[1:]:
    m = re.search(r"\|\s*([A-Z][a-z]+)\s*\|\|\s*(?:\{\{nowrap\|)?\{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)\}\}", bl)
    if m: meses.append({"en": m.group(1), "k": m.group(2), "r": m.group(3)})
if len(meses) != 12: erros.append("meses: %d" % len(meses))
a_ = cal.find("! Japanese !! Romanization !! Element (planet) !! English name"); b_ = cal.find("\n|}", a_); semana = []
for ln in cal[a_:b_].split("\n"):
    m = re.match(r"\|\{\{nihongo2\|([^{}]*)\}\}\|\|\{\{tlit\|ja\|([^{}]*)\}\}\|\|(.*?)\|\|(.*)$", ln)
    if m: semana.append({"k": m.group(1), "r": m.group(2), "elem": limpa(m.group(3)), "en": m.group(4).strip()})
if len(semana) != 7: erros.append("dias da semana: %d" % len(semana))
a_ = cal.find("===Days==="); a_ = cal.find("{{div col}}", a_); b_ = cal.find("{{div col end}}", a_); dias = []
for ln in cal[a_:b_].split("\n"):
    m = re.match(r"# \{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)\}\}(.*)$", ln)
    if m: dias.append({"d": len(dias) + 1, "k": m.group(1), "r": [m.group(2)] + re.findall(r"\{\{tlit\|ja\|([^{}]*)\}\}", m.group(3))})
if len(dias) != 31: erros.append("dias do mês: %d" % len(dias))
jun = [{"k": m.group(2), "r": m.group(3), "en": m.group(1)} for m in re.finditer(r"\{\{nihongo3\|([^|{}]*)\|([^|{}]*)\|([^|{}]*)\}\}", cal[cal.find("====10-days"):cal.find("===Days===")])]
if len(jun) != 3: erros.append("jun: %d" % len(jun))
cal_aviso = "unreferenced section" in cal[cal.find("====Week===="):cal.find("====10-days")]
c18 = _c18(cal)
for c, a, b in [
    ("cal_meses", "The Japanese names for the modern", "etc.) is common."),
    ("cal_dias", "Each day of the month has a semi-systematic name.", "there are some irregularities."),
    ("cal_tsuitachi", "Tsuitachi is a worn-down form of", "\"calendar month start\"."),
    ("cal_jun", "Japanese people also use 10-day periods called", "remaining 8 to 11 days:"),
    ("cal_arab", "The list below shows dates written with traditional numerals", "almost the norm.")]:
    nota10(c, re.sub(r"''+", "", c18), "Japanese calendar", a, b)
for c, a, b in [("ct_kan", "To express a period of time one may add", "the ka already functioning to express the length.")]:
    nota17(c, re.sub(r"''+", "", cw), "Japanese counter word", a, b)
sai["calendario"] = {"meses": meses, "semana": semana, "dias": dias, "jun": jun, "avisoSemana": cal_aviso}

# ---------------------------------------------------------------- 19. existir e estar: aru e iru (JG16)
# Fontes: os verbetes ある e いる do Wiktionary (texto bruto: sentidos, rótulos, exemplos com leitura em kana e tradução inglesa,
# notas de uso, tabela de conjugação de ある), a tabela "Some helper auxiliary verbs" e a lista das classes de verbo da
# "Japanese grammar" e a linha "be (inanimate)" / "be (animate)" da tabela de verbos respeitosos da "Honorific speech in Japanese".
def _tpl(s, i):
    """Devolve o fim do modelo {{...}} que começa em i (chaves equilibradas)."""
    n = 0; j = i
    while j < len(s):
        if s.startswith("{{", j): n += 1; j += 2; continue
        if s.startswith("}}", j):
            n -= 1; j += 2
            if n == 0: return j
            continue
        j += 1
    return -1
def _args2(corpo):
    out = []; cur = ""; n = 0; m = 0; k = 0
    while k < len(corpo):
        if corpo.startswith("{{", k): n += 1; cur += "{{"; k += 2; continue
        if corpo.startswith("}}", k): n -= 1; cur += "}}"; k += 2; continue
        if corpo.startswith("[[", k): m += 1; cur += "[["; k += 2; continue
        if corpo.startswith("]]", k): m -= 1; cur += "]]"; k += 2; continue
        if corpo[k] == "|" and n == 0 and m == 0: out.append(cur); cur = ""; k += 1; continue
        cur += corpo[k]; k += 1
    out.append(cur); return out
def _inner(s):
    """Troca os modelos de dentro para fora por texto (os que importam) ou nada."""
    for _ in range(12):
        m = re.search(r"\{\{([^{}]*)\}\}", s)
        if not m: break
        a = _args2(m.group(1)); nome = a[0].strip(); pos = [x for x in a[1:] if not re.match(r"^\s*\w+=", x)]
        nom = dict(x.split("=", 1) for x in a[1:] if re.match(r"^\s*\w+=", x))
        if nome in ("ja-l", "w"): t = pos[0] if pos else ""
        elif nome == "lang": t = pos[1] if len(pos) > 1 else ""
        elif nome in ("ll", "l", "m", "ja-r", "ja-lg"): t = (nom.get("pos") or (pos[1] if len(pos) > 1 and nome in ("ll", "l", "m") else pos[0] if pos else "")) if nome == "m" else (pos[1] if nome in ("ll", "l") and len(pos) > 1 else pos[0] if pos else "")
        elif nome in ("n-g", "ng", "m-g", "gloss"): t = pos[0] if pos else ""
        elif nome == "q": t = "(" + (pos[0] if pos else "") + ")"
        elif nome == "lb": t = "(" + ", ".join(pos[1:]) + ")"
        elif nome == "ja-def": t = "[" + ", ".join(pos) + "]"
        else: t = ""
        s = s[:m.start()] + t + s[m.end():]
    return s
def _lk(s): return re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", s)
def _txt(s): return re.sub(r"\s+", " ", _lk(_inner(re.sub(r"<ref[^>]*/>|<ref[^>]*>.*?</ref>", "", s)))).replace("'''", "").replace("''", "").replace("%", "").strip()
def _jp(s):
    """Texto japonês de um exemplo: tira links, % e ^, e marca o pedaço em negrito com [ ]."""
    s = _lk(_inner(s)).replace("%", "").replace("^", "")
    return re.sub(r"'''(.*?)'''", r"[\1]", s).strip()
def _kana(s): return re.sub(r"'''(.*?)'''", r"[\1]", re.sub(r"[%^.\-]", "", _lk(_inner(s)))).strip()
def _exemplos(linha):
    out = []
    for m in re.finditer(r"\{\{(ja-x|ja-usex|ja-x-inline|ja-usex-inline)\|", linha):
        f = _tpl(linha, m.start())
        a = _args2(linha[m.start() + 2:f - 2])[1:]
        nom = dict(x.split("=", 1) for x in a if re.match(r"^(lit|rom|ref|tr)=", x))
        pos = [x for x in a if not re.match(r"^(lit|rom|ref|tr)=", x)]
        if len(pos) < 3: out.append({"sem_kana": True, "bruto": linha[m.start():f]}); continue
        out.append({"jp": _jp(pos[0]), "kana": _kana(pos[1]), "en": _txt(pos[2]), "lit": _txt(nom["lit"]) if "lit" in nom else None, "bruto": linha[m.start():f]})
    return out
def _verbete(nome, cab="====Verb===="):
    if not WT: erros.append("sem a pasta dos verbetes (segundo argumento)"); return None
    cam = os.path.join(WT, nome + ".txt")
    if not os.path.exists(cam): erros.append("verbete %s não baixado" % nome); return None
    t = sec_ja(open(cam, encoding="utf-8").read())
    if not t: erros.append("verbete %s sem seção Japanese" % nome); return None
    i = t.find("===Etymology 1==="); j = t.find("===Etymology 2===")
    e1 = t[i:j] if i >= 0 and j > i else t
    vb = e1[e1.find(cab):]
    defs = []; pilha = {}; usos = []; em_uso = False; tpl = False
    for ln in vb.split("\n"):
        if tpl: tpl = ln.strip() != "}}"; continue
        if em_uso and ln.startswith("{{") and "}}" not in ln: tpl = True; continue
        if re.match(r"^=+Usage notes=+", ln): em_uso = True; continue
        if ln.startswith("==="): em_uso = False
        if em_uso:
            if ln.startswith(":") and usos: usos[-1]["ex"] += _exemplos(ln); continue
            m = re.match(r"^(\*+)(:?)\s*(.*)$", ln)
            if not m:
                if ln.strip() and not ln.startswith(("{", "|", "}", "<")): usos.append({"nivel": 0, "en": _txt(ln), "bruto": ln, "ex": []})
                continue
            if m.group(2): 
                if usos:
                    usos[-1]["ex"] += _exemplos(ln)
                    pr = re.match(r"^\*+:\s*\{\{ja-r\|([^|{}]*)\|linkto=-\}\}\s*→\s*\{\{ja-r\|([^|{}]*)\|linkto=-\}\}", ln)
                    if pr: usos[-1].setdefault("pares", []).append({"de": pr.group(1), "para": pr.group(2)})
            else: usos.append({"nivel": len(m.group(1)), "en": _txt(m.group(3)), "bruto": m.group(3), "ex": _exemplos(ln)})
            continue
        m = re.match(r"^(#+)([:*]*)\s*(.*)$", ln)
        if not m: continue
        nv = len(m.group(1))
        if not m.group(2):
            d = {"id": len(defs), "nivel": nv, "pai": pilha.get(nv - 1), "en": _txt(m.group(3)), "bruto": m.group(3),
                 "rot": re.findall(r"\{\{lb\|ja\|([^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*)\}\}", m.group(3)),
                 "kanji": re.findall(r"\{\{ja-def\|([^{}]*)\}\}", m.group(3)), "ex": []}
            d["rot"] = [_txt(x).replace("|", ", ") for x in d["rot"]]
            defs.append(d); pilha[nv] = d["id"]
            for k in list(pilha): 
                if k > nv: del pilha[k]
        elif m.group(2).startswith(":") and not m.group(2).startswith(":*") and defs:
            if "{{syn|" in ln: continue
            alvo = pilha.get(nv)
            if alvo is not None: defs[alvo]["ex"] += _exemplos(ln)
    conj = None
    mc = re.search(r"\{\{ja-verbconj\|", vb)
    if mc:
        f = _tpl(vb, mc.start()); a = _args2(vb[mc.start() + 2:f - 2])[1:]
        if (len(a) - 1) % 3: erros.append("%s: ja-verbconj com %d argumentos" % (nome, len(a)))
        conj = {"lema": a[0], "colunas": [{"k": [_lk(x) for x in a[i_].split("<br>")], "kana": [_lk(x) for x in a[i_ + 1].split("<br>")], "r": a[i_ + 2].split("<br>")} for i_ in range(1, len(a) - 2, 3)]}
    mi = re.search(r"\{\{ja-ichi\|([^{}]*)\}\}", vb)
    tipo = re.search(r"\{\{ja-verb\|[^{}]*type=(\w+)[^{}]*tr=(\w+)", vb)
    return {"defs": defs, "usos": usos, "conj": conj, "ichi": mi.group(1) if mi else None, "tipo": tipo.group(1) if tipo else None, "tr": tipo.group(2) if tipo else None,
            "veja": [_txt(x) for x in re.findall(r"^\* (.*)$", e1[e1.find("====See also===="):] if "====See also====" in e1 else "", re.M)]}
ex_aru = _verbete("ある"); ex_iru = _verbete("いる")
if WT: sai["fontes"].append({"nome": "Wiktionary (en), verbetes ある e いる", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})
# tabela dos verbos auxiliares da "Japanese grammar": as linhas de ある e いる
a_ = gr.find("'''Some helper auxiliary verbs'''"); b_ = gr.find("\n|}", a_); aux16 = []; atual = None
for bl in gr[a_:b_].split("\n|-")[1:]:
    cel = [c.strip() for c in re.split(r"\n\|(?:rowspan=\"\d\"\|)?", "\n" + bl.strip()) if c.strip()]
    m = re.match(r"\{\{nihongo3\|'([^']*)' \[(\w+)\]\|([^|{}]*)\|([^|{}]*)\}\}", cel[0]) if cel else None
    if m: atual = {"en": m.group(1), "classe": m.group(2), "k": m.group(3), "r": m.group(4)}; cel = cel[1:]
    elif cel and cel[0].startswith("{{nihongo"): atual = None
    if not atual or atual["k"] not in ("ある", "いる"): continue
    if len(cel) < 4: continue
    ex = re.findall(r"\{\{nihongo3\|'([^']*)'\|([^|{}]*)\|([^|{}]*)\}\}", cel[3])
    aux16.append({"aux": atual["k"], "r": atual["r"], "classe": atual["classe"], "grupo": cel[0], "liga": limpa(cel[1].replace("<br />", " ").replace("{{transliteration|ja|-te}}", "-te")), "sentido": cel[2],
                  "de": {"en": ex[0][0], "k": ex[0][1], "r": ex[0][2]} if ex else None, "para": {"en": ex[1][0], "k": ex[1][1], "r": ex[1][2]} if len(ex) > 1 else None})
if len(aux16) != 3: erros.append("linhas de ある e いる na tabela dos auxiliares: %d" % len(aux16))
# classes de verbo da "Japanese grammar"
cls16 = {}
for nome, cab in (("estativo", "; Stative verbs:"), ("continuo", "; Continual verbs:"), ("pontual", "; Punctual verbs:")):
    i_ = gr.find(cab)
    if i_ < 0: erros.append("classe de verbo sem frase: " + cab); continue
    ln = gr[i_:gr.find("\n", i_)]
    cls16[nome] = {"bruto": ln, "ex": [{"en": m.group(1), "k": m.group(2), "r": m.group(3)} for m in re.finditer(r"\{\{nihongo3?\|\"([^\"]*)\"\|([^|{}]*)\|([^|{}]*)\}\}", ln)]}
for c, a, b in [
    ("ex_estat", "Stative verbs: indicate existential properties", "because they are semantically continuative already."),
    ("ex_cont", "Continual verbs: conjugate with the auxiliary", "to indicate the progressive aspect."),
    ("ex_pont", "Punctual verbs: conjugate with", "or a continuing state after some action.")]:
    nota10(c, re.sub(r"''+", "", gr), "Japanese grammar", a, b)
# linha "be (inanimate)" e "be (animate)" da tabela de verbos respeitosos
hon_ = le("Honorific_speech_in_Japanese"); hon16 = []
for cab in ("| be ''(inanimate)''<sup>1</sup>", "| be ''(animate)''<sup>1</sup>"):
    i_ = hon_.find(cab)
    if i_ < 0: erros.append("tabela de verbos respeitosos sem a linha " + cab); continue
    bl = hon_[i_:hon_.find("\n|-", i_)]
    cel = bl.split("\n")[1:]
    def _hk(c):
        m = re.search(r"\{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)\}\}", c); return {"k": m.group(1), "r": m.group(2)} if m else None
    hon16.append({"en": limpa(cab.strip("| ").replace("<sup>1</sup>", "")).replace("''", ""), "dic": _hk(cel[0]), "pol": _hk(cel[1]), "resp": _hk(cel[2]), "hum": _hk(cel[3])})
i_ = hon_.find(":<sup>1</sup> The distinction"); hon_rod = limpa(hon_[i_:hon_.find("\n", i_)].replace(":<sup>1</sup>", "")).strip()
sai["existir"] = {"aru": ex_aru, "iru": ex_iru, "aux": aux16, "classes": cls16, "hon": hon16, "honRodape": hon_rod}

# ---------------------------------------------------------------- 20. querer, poder e dever (JG17)
# Fontes: "Japanese potential form conjugation (mizenkei base)" (tabela de conjugação do potencial, exemplos do começo, frases de
# regra), "Japanese conjugation (ren'yōkei base)" (linhas たい e たがる da tabela de compatibilidade do infinitivo; frases de
# -te wa + ikenai/naranai/dame do "Gerund focus") e "Japanese conjugation" (tabela "Idiomatic provisional apodoses": só as linhas
# em que a frase japonesa não é citação de livro, isto é, sem <ref> dentro do modelo).
def _c20(s):
    s = re.sub(r"\{\{#invoke:[Nn]ihongo\|nihongo(_krt)?\|", lambda m: "{{nihongo krt|" if m.group(1) else "{{nihongo|", s)
    s = re.sub(r"<s>(.*?)</s>", r"(\1)", s); s = re.sub(r"</?u>", "", s)
    s = re.sub(r"\{\{(?:xlat|gloss|lit)\|([^{}]*)\}\}", r"\1", s)
    return _c17(pre9(s))
def _ex20(bl):
    """frases {{#invoke:Nihongo|nihongo||japonês|leitura|tradução}} de um bloco; devolve [{jp, ro, en, neg}]"""
    out = []
    for m in re.finditer(r"\{\{#invoke:[Nn]ihongo\|nihongo\|\|", bl):
        f = _tpl(bl, m.start()); a = _args2(bl[m.start() + 2:f - 2])
        if len(a) < 5: continue
        jp_, ro_ = a[3], a[4]
        if "<ref" in jp_: out.append({"ref": True}); continue
        en_ = _c20(a[5]) if len(a) > 5 else ""
        neg = re.findall(r"'''(.*?)'''", jp_)
        out.append({"jp": re.sub(r"'''", "", re.sub(r"<br\s*/?>", " ", jp_)).strip(), "ro": re.sub(r"'''|''", "", ro_).strip(), "en": en_.strip(), "neg": neg})
    return out
pp = le("Japanese_potential_form_conjugation_(mizenkei_base)")
sai["fontes"].append({"nome": "Wikipedia (en), Japanese potential form conjugation (mizenkei base)", "url": URL + "Japanese_potential_form_conjugation_(mizenkei_base)", "lic": LIC})
a_ = pp.find("! Dictionary form"); b_ = pp.find("\n|}", a_); pot20 = []; sec = None
def _rb(s): return re.sub(r"\{\{ruby-ja\|([^|]*)\|[^}]*\}\}", r"\1", s)
for bl in pp[a_:b_].split("\n|-")[1:]:
    m = re.search(r"colspan=5 style=text-align:left \| (.*)", bl)
    if m: sec = {"''Godan'' and pseudo‑''yodan'' verbs": "godan", "''Ichidan'' verbs": "ichidan", "Irregular verbs": "irreg"}.get(m.group(1).strip()); continue
    d = [(x[0], _rb(x[1]), x[2]) for x in re.findall(r"nihongo_krt\|([^|{}]*)\|((?:[^|{}]|\{\{ruby-ja\|[^{}]*\}\})*)\|([^|{}]*)\}\}", bl)]
    if not d: continue
    if d[0][0].startswith("can ") and pot20:   # linha que continua a de cima (rowspan)
        pot20[-1]["pot"] += [{"k": x[1], "r": x[2], "en": x[0]} for x in d]; continue
    pot20.append({"sec": sec, "dic": {"k": d[0][1], "r": d[0][2], "en": d[0][0]}, "pot": [{"k": x[1], "r": x[2], "en": x[0]} for x in d[1:]]})
if not pot20 or any(x["sec"] is None for x in pot20) or len(pot20) != 26: erros.append("tabela do potencial: %d linhas" % len(pot20))
i_ = pp.find("describes the possibility for an action to happen"); b_ = pp.find("== Potential ==", i_)
pot_ex = [{"jp": m.group(1), "ro": m.group(2), "en": _c20(m.group(3))} for m in re.finditer(r"\{\{#invoke:nihongo\|nihongo\|\|([^|{}]*)\|([^|{}]*)\|((?:[^{}]|\{\{[^{}]*\}\})*)\}\}", pp[i_:b_])]
if len(pot_ex) != 3: erros.append("exemplos do começo do potencial: %d" % len(pot_ex))
cp = _c20(pp)
for c, a, b in [
    ("pt_def", "Potentiality (可能, kanō) describes the possibility", "or not:"),
    ("pt_ga", "The patient of an action is customarily marked with the nominative particle", "(rather than the accusative o),"),
    ("pt_ranuki", "Such ambiguity can be resolved, at least colloquially, by a process dubbed", "for the passive."),
    ("pt_tokyo", "This process was originally dialectal", "adopted by Tokyo speakers."),
    ("pt_koto", "Apart from the dedicated potential verbs, the less ambiguous", "can be used instead of ga."),
    ("pt_suru", "Most contemporary \u2011suru verbs do not really have underlying potential verbs", "\u2011A verbs."),
    ("pt_ichi", "A potential verb is an ichidan verb", "due to semantic difficulty.")]:
    nota10(c, re.sub(r"''+", "", cp), "Japanese potential form conjugation (mizenkei base)", a, b)
# -tai e -tagaru (tabela de compatibilidade do infinitivo)
ry = le("Japanese_conjugation_(ren'yōkei_base)"); tai20 = []
for aux, r in (("たい", "‑tai"), ("たがる", "‑tagaru")):
    i_ = ry.find("! {{#invoke:nihongo|nihongo||%s|%s}}" % (aux, r))
    if i_ < 0: erros.append("linha %s da tabela do infinitivo" % aux); continue
    bl = ry[i_:ry.find("\n|-", i_)]
    cel = [c.strip() for c in bl.split("\n|")[1:]]
    exs = _ex20(cel[1]) if len(cel) > 1 else []
    tai20.append({"aux": aux, "r": r.replace("‑", "-"), "en": cel[0], "ex": exs[0] if exs else None, "tipo": re.sub(r"''", "", cel[2]).strip(),
                  "fn": re.sub(r"^rowspan=2 \| ", "", cel[3]).strip() if len(cel) > 3 else None})
if len(tai20) == 2 and tai20[1]["fn"] is None: tai20[1]["fn"] = tai20[0]["fn"]   # rowspan=2: a função vale para as duas linhas
if [t["fn"] for t in tai20] != ["wanting to do something"] * 2: erros.append("função de たい: %r" % [t["fn"] for t in tai20])
# obrigação: tabela "Idiomatic provisional apodoses"
cj = le("Japanese_conjugation")
a_ = cj.find("|+ style=text-align:left | Idiomatic provisional apodoses"); b_ = cj.find("\n|}", a_); obr20 = []; apod = None
for bl in cj[a_:b_].split("\n|-")[1:]:
    h = re.match(r"\s*!\s*(?:rowspan=\d+ \| )?(.*)", bl.strip().split("\n")[0])
    lns20 = bl.strip().split("\n")
    if lns20[0].lstrip().startswith("!"):
        apod = [{"k": m.group(1), "r": m.group(2)} for m in re.finditer(r"\{\{#invoke:Nihongo\|nihongo\|\|([^|{}]*)\|([^|{}]*)(?:\|[^{}]*(?:\{\{[^{}]*\}\})?)?\}\}", lns20[0])]
        lns20 = lns20[1:]
    en_ = re.sub(r"\{\{efn\|.*", "", lns20[0].lstrip("| ")).strip() if lns20 else ""
    efn = re.search(r"\{\{efn\|([^{}]*)\}\}", lns20[0]) if lns20 else None
    exs = _ex20("\n".join(lns20[1:]))
    if exs and not exs[0].get("ref"): obr20.append({**exs[0], "apod": apod, "en": limpa(_c20(en_)), "lit": efn.group(1) if efn else None})
if len(obr20) < 5: erros.append("linhas da obrigação sem citação de livro: %d" % len(obr20))
i_ = cj.find("The provisional can be followed by certain idiomatic apodoses"); ob_formas = [limpa(x) for x in re.findall(r"^\* (.*)$", cj[i_:cj.find("{|", i_)], re.M)]
if len(ob_formas) != 4: erros.append("formas da obrigação: %d" % len(ob_formas))
nota10("ob_def", re.sub(r"''+", "", _c20(cj)), "Japanese conjugation", "The provisional can be followed by certain idiomatic apodoses", "must\").")
# proibição: -te wa + ikenai / naranai / dame ("Gerund focus")
i_ = ry.find("====Gerund focus===="); b_ = ry.find("With ''mo''", i_)
proib20 = [x for x in _ex20(ry[i_:b_]) if not x.get("ref") and re.search(r"(いけない|ならない|だめだ)$", x["jp"])]
if len(proib20) != 3: erros.append("frases de proibição: %d" % len(proib20))
nota10("gf_wa", re.sub(r"''+", "", _c20(ry)), "Japanese conjugation (ren'yōkei base)", "With wa (\"as for\", \"speaking of\"), the gerund can form a type of conditional clause", "(ba):")
sai["dever"] = {"pot": pot20, "potEx": pot_ex, "tai": tai20, "obr": obr20, "obFormas": ob_formas, "proib": proib20}

# verbetes do Wiktionary: たい (sentidos, notas de uso, tabela "ren'yōkei + -tai"), たがる (nota de uso), できる (sentido "be able to do")
wt_tai = _verbete("たい", "====Suffix===="); wt_tagaru = _verbete("たがる", "===Suffix==="); wt_dekiru = _verbete("できる")
demo20 = []
if WT and os.path.exists(os.path.join(WT, "たい.txt")):
    _bt = sec_ja(open(os.path.join(WT, "たい.txt"), encoding="utf-8").read()); _i = _bt.find("{{ja-infl-demo"); _g = None
    for ln in _bt[_i:_bt.find("}}", _i)].split("\\n")[1:] if False else _bt[_i:_bt.find("\n}}", _i)].split("\n")[1:]:
        ln = ln.strip()
        if ln in ("godan", "ichidan", "irregular"): _g = ln; continue
        c = ln.split(";")
        if len(c) >= 3 and _g: demo20.append({"grupo": _g, "k": c[0], "kana": re.sub(r"\d", "", c[1]), "tai": sorted(set(re.sub(r"\d", "", x) for x in c[2].split("/"))), "hist": c[3] if len(c) > 3 else None})
if len(demo20) != 13: erros.append("tabela ren'yōkei + -tai: %d linhas" % len(demo20))
sai["dever"].update({"wtTai": wt_tai, "wtTagaru": wt_tagaru, "wtDekiru": wt_dekiru, "taiDemo": demo20})
if WT: sai["fontes"].append({"nome": "Wiktionary (en), verbetes たい, たがる e できる", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})

# ---------------------------------------------------------------- 21. perguntas e palavras interrogativas (JG18)
# Fontes: "Japanese grammar" (frases de regra sobre か e sobre a série do-), "Pronouns in Japanese" (tabela dos demonstrativos e
# interrogativos com o kana e o sentido; frase sobre 何 e 誰) e os verbetes do Wiktionary das palavras interrogativas e das
# formas com か, も e でも (sentidos de primeiro nível e de segundo nível, exemplos ja-usex/ja-x/ja-uxi, notas de uso, termos
# derivados). Exemplo de duas partes (sem leitura à parte) só entra se o japonês não tiver kanji: então a leitura é o próprio texto.
POS18 = ("Pronoun", "Adverb", "Adnominal", "Adjective", "Prefix", "Interjection", "Noun", "Phrase")
def _ex18(linha):
    out = []
    for m in re.finditer(r"\{\{(ja-x|ja-usex|ja-x-inline|ja-usex-inline|ja-uxi)\|", linha):
        f = _tpl(linha, m.start()); a = _args2(linha[m.start() + 2:f - 2])[1:]
        nom = dict(x.split("=", 1) for x in a if re.match(r"^(lit|rom|ref|tr)=", x)); pos = [x for x in a if not re.match(r"^(lit|rom|ref|tr)=", x)]
        if len(pos) == 2:
            j = _jp(pos[0])
            if re.search(r"[\u4e00-\u9fff]", j): continue
            pos = [pos[0], pos[0], pos[1]]
        if len(pos) < 3: continue
        out.append({"jp": _jp(pos[0]), "kana": _kana(pos[1]), "en": _txt(pos[2]), "lit": _txt(nom["lit"]) if "lit" in nom else None})
    return out
def _int18(nome):
    if not WT: return None
    cam = os.path.join(WT, nome + ".txt")
    if not os.path.exists(cam): erros.append("verbete %s não baixado" % nome); return None
    t = sec_ja(open(cam, encoding="utf-8").read())
    if not t: erros.append("verbete %s sem seção Japanese" % nome); return None
    i = t.find("===Etymology 1==="); j = t.find("===Etymology 2===")
    e1 = t[i:j] if i >= 0 and j > i else t
    secs = []; atual = None; bloco = None
    for ln in e1.split("\n"):
        h = re.match(r"^(=+)\s*([^=]+?)\s*=+\s*$", ln)
        if h:
            nm = h.group(2)
            if nm in POS18: atual = {"pos": nm, "defs": [], "usos": [], "deriv": []}; secs.append(atual); bloco = "defs"
            elif nm == "Usage notes":
                bloco = "usos"
                if not atual: atual = {"pos": "nota", "defs": [], "usos": [], "deriv": []}; secs.append(atual)
            elif nm in ("Derived terms", "Compounds"): bloco = "deriv"
            else: bloco = None
            continue
        if not atual or not bloco: continue
        if bloco == "defs":
            m = re.match(r"^(#+)([:*]*)\s*(.*)$", ln)
            if not m: continue
            if not m.group(2):
                d = {"nivel": len(m.group(1)), "en": _txt(m.group(3)), "rot": [_txt(x).replace("|", ", ") for x in re.findall(r"\{\{lb\|ja\|([^{}]*)\}\}", m.group(3))], "ex": []}
                if d["en"]: atual["defs"].append(d)
            elif m.group(2).startswith(":") and not m.group(2).startswith(":*") and atual["defs"] and "{{syn" not in ln:
                atual["defs"][-1]["ex"] += _ex18(ln)
        elif bloco == "usos" and ln.startswith("*"):
            if "{{ja-uk}}" in ln: continue
            atual["usos"].append({"en": _txt(re.sub(r"^\*+\s*", "", ln)), "bruto": ln[:400]})
        elif bloco == "deriv":
            for mm in re.finditer(r"\{\{ja-r(?:/args)?\|([^|{}]*)(?:\|([^|{}]*))?", ln):
                k = mm.group(1).replace("%", ""); kana = (mm.group(2) or k).replace("%", "").replace(" ", "")
                if "=" in kana: kana = k
                atual["deriv"].append({"k": k, "kana": kana})
    if not secs: erros.append("verbete %s sem classe gramatical conhecida" % nome)
    return {"secs": secs}
INT18 = ["何", "誰", "どこ", "いつ", "どう", "なぜ", "どうして", "いくら", "幾つ", "どれ", "どの", "どんな", "どちら", "誰か", "誰も", "何か", "何も", "どこか", "いつか", "いつも", "何でも"]
perg = {"verb": {}}
for w in INT18:
    v = _int18(w)
    if v: perg["verb"][w] = v
if WT: sai["fontes"].append({"nome": "Wiktionary (en), verbetes das palavras interrogativas", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})
# "Pronouns in Japanese": tabela dos demonstrativos e interrogativos
pj = le("Pronouns_in_Japanese")
sai["fontes"].append({"nome": "Wikipedia (en), Pronouns in Japanese", "url": URL + "Pronouns_in_Japanese", "lic": LIC})
a_ = pj.find("==Demonstrative and interrogative pronouns=="); b_ = pj.find("\n|}", a_); tab18 = []
for bl in pj[a_:b_].split("\n|-")[1:]:
    cel = [c.strip() for c in bl.strip().split("\n|") if c.strip()]
    cel = [c.lstrip("|").strip() for c in cel]
    if len(cel) != 4 or cel[0].startswith("!"): continue
    tab18.append({"r": [x.strip() for x in re.findall(r"''([a-z]+)''", cel[0])], "kana": [x.strip() for x in cel[1].split(",")], "kanji": cel[2], "en": cel[3]})
if len(tab18) != 8: erros.append("tabela de demonstrativos de Pronouns in Japanese: %d linhas" % len(tab18))
perg["tab"] = tab18
nota10("pq_do", pj, "Pronouns_in_Japanese", "[[Interrogative word]]s, used in questions", "''do-''.")
_pj18 = re.sub(r"\{\{nihongo krt\|\|([^|{}]*)\|([^|{}]*)\|\s*'([^']*)'\}\}", r"\1 (\2, '\3')", re.sub(r"\{\{IPA\|ja\|[^{}]*\}\}\s*", "", pj))
nota10("pq_outros", _pj18, "Pronouns_in_Japanese", "Other interrogative pronouns include", "'who(m)?').")
nota10("pq_ka", gr, "Japanese_grammar", "The [[sentence-final particle]] {{nihongo||か|ka}} turns", "into a question.")
nota10("pq_entoa", gr, "Japanese_grammar", "In Japanese, questions are formed by adding the particle", "of the sentence).")
nota10("pq_dem", gr, "Japanese_grammar", "With {{transliteration|ja|do-}}, demonstratives turn", "interrogative form.")
sai["perguntas"] = perg


# ---------------------------------------------------------------- 22. juntar orações (JG19): frases de regra da "Japanese grammar"
# As frases de exemplo vêm das tabelas já lidas (inter, part_usos); aqui só as frases de regra.
nota10("jn_head", gr, "Japanese_grammar", "Head-finality in Japanese sentence structure carries over", "has the syntactic status of phrasal head.")
nota10("jn_rua", gr, "Japanese_grammar", "Translating the phrase \"the man who was walking down the street\"", "\"street down walking was man\".")
nota10("jn_gap", gr, "Japanese_grammar", "In Japanese, such \"gapping\" must proceed in the reverse order:", "\"Bob mother for some flowers and father for tie bought\".")
nota10("jn_fim", gr, "Japanese_grammar", "The reason for this is that in Japanese, sentences", "{{transliteration|ja|yo}}.")
nota10("jn_cont", gr, "Japanese_grammar", "is used in a linking role", "the {{transliteration|ja|-te}} ending.")
nota10("jn_attr", gr, "Japanese_grammar", "is prefixed to nominals and is used to define or classify the noun", "in old Japanese these forms differed.")
nota10("jn_na", gr, "Japanese_grammar", "Further, {{transliteration|ja|na}}-nominals behave differently in terminal and attributive positions", "attributive positions")
nota10("jn_conj", gr, "Japanese_grammar", "Although called \"conjunctions\", conjunctions in Japanese are", "actually a kind of adverb:")
_cj = gr.find("Examples of conjunctions:")
sai["juntar"] = {"conj_ex": re.findall(r"\{\{nihongo3\|'([^']*)'\|([^|{}]*)\|([^|{}]*)\}\}", gr[_cj:_cj + 300]) if _cj >= 0 else []}
if len(sai["juntar"]["conj_ex"]) != 2: erros.append("exemplos de conjunção: " + str(sai["juntar"]["conj_ex"]))


# ---------------------------------------------------------------- 23. keigo (JG20): "Honorific speech in Japanese" e "Japanese honorifics"
ho23 = le("Honorific_speech_in_Japanese"); hj23 = le("Japanese_honorifics")
def _rb23(t, kana=False): return re.sub(r"\{\{ruby-ja\|([^|{}]*)\|([^|{}]*)\}\}", r"\2" if kana else r"\1", t)
def _c23(t):
    t = re.sub(r"<ref[^>]*/>|<ref.*?</ref>|\{\{rp\|[^{}]*\}\}|\{\{cn\|[^{}]*\}\}|\{\{citation needed\|[^{}]*\}\}", "", t, flags=re.S)
    t = _rb23(t)
    def nh(m):
        p = [x for x in m.group(2).split("|") if "=" not in x]
        while len(p) < 3: p.append("")
        en, ja, ro = p[0].strip(), p[1].strip(), p[2].strip()
        s = ", ".join(x for x in (ja, ro) if x)
        return (en + " (" + s + ")") if en else (ja + (" (" + ro + ")" if ro else ""))
    for _ in range(3): t = re.sub(r"\{\{(Nihongo krt|nihongo krt|Nihongo|nihongo|nihongo3)\|([^{}]*)\}\}", nh, t)
    t = re.sub(r"\{\{lang\|[^|{}]*\|([^{}|]*)(?:\|[^{}]*)?\}\}", r"\1", t)
    t = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", t).replace("'''", "").replace("''", "")
    return re.sub(r"\s+", " ", t).strip()
def nota23(chave, txt, pagina, comeco, fim):
    a = txt.find(comeco)
    if a < 0: erros.append("nota sem trecho: " + chave); return
    b = txt.find(fim, a)
    if b < 0: erros.append("nota sem fim: " + chave); return
    bruto = txt[a:b + len(fim)]; en = _c23(bruto)
    if "{{" in en or "}}" in en or "<" in en: erros.append("nota com resto de modelo: %s → %s" % (chave, en[:200]))
    sai["notas"][chave] = {"en": en, "pagina": pagina, "trecho": bruto[:400]}
HS = "Honorific_speech_in_Japanese"; HJ = "Japanese_honorifics"
for c, a, b in [
    ("kg_tipos", "Honorifics in Japanese, or", "also translated as modest language."),
    ("kg_ref", "Linguistically the first is an", "used for someone being talked ''about''."),
    ("kg_suru", "For example, the standard form of the", "can coexist with addressee honorific ''-masu''."),
    ("kg_teinei", "is characterized by the use of the sentence ending", "towards neutral objects."),
    ("kg_teinei2", "Polite language can be used to refer", "those of other people."),
    ("kg_son", "is a special form or alternative word used when talking about superiors and customers.", "It is not used to talk about oneself."),
    ("kg_son_poder", "In general, respectful language is directed at those in positions of power", "a customer."),
    ("kg_son_verbo", "Verbs may also be changed to respectful forms.", "''yomareru''."),
    ("kg_kata", "The normal Japanese word for person", "rather than a ''hito''."),
    ("kg_ken", "In general, humble language is used when describing one's actions", "assist the other person."),
    ("kg_ken_verbo", "Similar to respectful language, verbs can also change their form", "''o mochi shimasu''."),
    ("kg_trem", "as in the common phrase 電車が参ります", "at rail stations."),
    ("kg_sufixo", "In humble language, name suffixes are dropped", "referring to another person."),
    ("kg_mono", "The word {{Nihongo||人|hito}}, meaning", "becomes {{Nihongo||者|mono}}."),
    ("kg_resp", "form shows respect to the subject of the sentence.", "form shows respect to the subject of the sentence."),
    ("kg_hum", "form gives respect to the (", "to humble the speaker."),
    ("kg_fim", "Since verbs come at the end of the sentence in Japanese", "at the very end of each sentence."),
    ("kg_humobj", "Thus a ''humble'' sentence is unlikely to take a third person subject.", "is unlikely to occur."),
    ("kg_pref_uso", "honorific prefixes are used when referring to or speaking with a social superior", "or those of one's in-group."),
    ("kg_chumon", "For example, when referring to one's own order at a restaurant", "someone else's family)."),
    ("kg_meio", "The honorific prefix generally does not fall in the middle.", "The honorific prefix generally does not fall in the middle."),
    ("kg_pedido_kure", "The plainest form adds ''kure''", "less forceful than \"tabero\"."),
    ("kg_pedido_kudasai", "Going up one scale in politeness, the more polite verb ''kudasai'' is added.", "For example, ''tabete kudasai''."),
    ("kg_nasai", "More polite, but still strict, is the ''nasai'' suffix", "given by a parent to a child.")]: nota23(c, ho23, HS, a, b)
nota23("kg_ogo", hj23, HJ, "''O-'' is used for words with Japanese roots", "words with Chinese roots")
for c, a, b in [("kg_san", "is the most commonplace honorific and is a title of respect", "used between equals of any age."),
                ("kg_sama", "is a more respectful version for individuals of a higher rank than oneself.", "is a more respectful version for individuals of a higher rank than oneself."),
                ("kg_kun", "is generally used by people of senior status addressing or referring to those of junior status", "among male friends."),
                ("kg_chan", "expresses that the speaker finds a person endearing.", "expresses that the speaker finds a person endearing."),
                ("kg_senpai", "is used to address or refer to one's older or more senior colleagues", "but never addressed as such."),
                ("kg_sensei", "is used to refer to or address teachers, doctors, politicians, lawyers, and other authority figures.", "other authority figures.")]: nota23(c, hj23, HJ, a, b)
kg = {}
# tabela dos verbos de forma própria
a = ho23.find("|+ Irregular respectful verb forms"); b = ho23.find("|}", a)
tab = ho23[a:b] if a >= 0 and b > a else ""
if not tab: erros.append("tabela de verbos respeitosos não achada")
def _krt23(cel):
    out = []
    for m in re.finditer(r"\{\{nihongo krt\|\|((?:[^{}|]|\{\{ruby-ja\|[^{}]*\}\})*)\|([^|{}]*)(?:\|((?:[^{}]|\[\[[^\]]*\]\])*))?\}\}(?:<sup>(\d)</sup>)?", cel):
        k = _rb23(m.group(1)); kn = _rb23(m.group(1), True)
        out.append({"k": k, "kana": kn if re.fullmatch(r"[\u3040-\u30ff]+", kn) else None, "r": m.group(2), "nota": _c23(m.group(3) or ""), "sup": m.group(4)})
    return out
linhas23 = []
for bl in tab.split("\n|-")[1:]:
    cel = [x[2:] for x in bl.strip().split("\n") if x.startswith("| ") or x == "|"]
    if not cel: continue
    if len(cel) != 5: erros.append("linha da tabela de verbos com %d casas: %s" % (len(cel), bl[:80])); continue
    linhas23.append({"en": _c23(re.sub(r"<sup>\d</sup>", "", cel[0])), "sup": re.findall(r"<sup>(\d)</sup>", cel[0]), "dic": _krt23(cel[1]), "pol": _krt23(cel[2]), "resp": _krt23(cel[3]), "hum": _krt23(cel[4]), "trecho": bl[:300]})
kg["verbos"] = linhas23
kg["rodape"] = [_c23(x) for x in re.findall(r"\n:<sup>\d</sup> ([^\n]*)", ho23[b:b + 900])]
# os três níveis com 待つ
a = ho23.find("| Plain form"); b = ho23.find("|}", a)
kg["matsu"] = [{"rot": m.group(1).strip(), "jp": m.group(2).strip(), "ro": m.group(3).strip(), "en": m.group(4).strip()} for m in re.finditer(r"\| ([^\n|]+)\n\| ([^\n]+)\n''([^']+)''\n<br>([^\n]+)", ho23[a:b])]
if len(kg["matsu"]) != 3: erros.append("exemplos de 待つ: %d" % len(kg["matsu"]))
# pedidos: a escala de よろしく
a = ho23.find("==Requests=="); b = ho23.find("When making requests", a)
kg["pedidos"] = []; _ant = a
for m in re.finditer(r"\n:([^\n']+)\n:''([^'\n]+)''", ho23[a:b]):
    kg["pedidos"].append({"jp": _rb23(m.group(1)).strip(), "ro": m.group(2).strip(), "antes": _c23(ho23[_ant:a + m.start()])[-400:]}); _ant = a + m.end()
if len(kg["pedidos"]) != 5: erros.append("escala de pedidos: %d" % len(kg["pedidos"]))
# títulos (sufixos de nome)
a = ho23.find("The most common honorifics include:"); b = ho23.find("|}", a)
kg["titulos"] = []
for bl in ho23[a:b].split("\n|-")[1:]:
    cel = [x[1:] for x in bl.strip().split("\n") if x.startswith("|")]
    if len(cel) != 3: continue
    m = re.match(r"''(?:\[\[(?:[^|\]]*\|)?)?([A-Za-zō]+)(?:\]\])?'' \(([^)]*)\)", cel[0].strip())
    if not m: erros.append("título sem forma: " + cel[0]); continue
    kg["titulos"].append({"r": m.group(1).lower(), "ja": [x.strip() for x in re.split(r"[、,]", m.group(2))], "en": _c23(cel[1]), "uso": _c23(cel[2])})
if len(kg["titulos"]) != 7: erros.append("títulos: %d" % len(kg["titulos"]))
# palavras embelezadas
a = ho23.find("===Word beautification==="); b = ho23.find("==Usage==", a)
kg["bikago"] = [{"jp": m.group(1), "ro": m.group(2), "en": m.group(3)} for m in re.finditer(r"\n: \{\{lang\|ja\|([^{}]*)\}\}\n: \{\{lang\|ja-Latn\|([^{}]*)\}\}\n: ([^\n<]*)", ho23[a:b])]
if len(kg["bikago"]) != 2: erros.append("exemplos de bikago: %d" % len(kg["bikago"]))
sai["keigo"] = kg

# ---------------------------------------------------------------- 24. Leitura: frases do Tatoeba (japonês → inglês) com a furigana revisada
# Terceiro argumento: pasta com as respostas da API do Tatoeba (api_v0/search, from=jpn, to=eng), uma por consulta e página.
# Só entra frase com: licença CC BY 2.0 FR ou CC0 1.0 (lida na própria frase), autor, tradução inglesa DIRETA e transcrição
# em kana (script Hrkt) marcada como revisada (needsReview falso), com o nome de quem a editou. A transcrição tem de refazer a frase.
TAT = sys.argv[3] if len(sys.argv) > 3 else None
def _furi24(txt, hrkt):
    seg = []; pos = 0
    for m in re.finditer(r"\[([^\]]*)\]", hrkt):
        if m.start() > pos: seg.append([hrkt[pos:m.start()], None])
        p = m.group(1).split("|"); base, rs = p[0], p[1:]
        if len(rs) == 1: seg.append([base, rs[0]])
        elif len(rs) == len(base):
            for ch, r in zip(base, rs):
                if r == "" and seg and seg[-1][1] is not None: seg[-1] = [seg[-1][0] + ch, seg[-1][1]]
                else: seg.append([ch, r])
        else: return None
        pos = m.end()
    if pos < len(hrkt): seg.append([hrkt[pos:], None])
    return seg if "".join(s[0] for s in seg) == txt else None
tat24 = {}
if not TAT: erros.append("sem a pasta das respostas do Tatoeba (terceiro argumento)")
else:
    for arq in sorted(os.listdir(TAT)):
        if not arq.endswith(".json"): continue
        try: d = json.load(open(os.path.join(TAT, arq), encoding="utf-8"))
        except Exception: erros.append("resposta do Tatoeba ilegível: " + arq); continue
        q = arq.rsplit("_", 1)[0]
        for r in d.get("results", []):
            if r.get("lang") != "jpn" or r.get("license") not in ("CC BY 2.0 FR", "CC0 1.0") or not (r.get("user") or {}).get("username"): continue
            tr = [t for grupo in (r.get("translations") or [])[:1] for t in grupo if t.get("lang") == "eng" and t.get("isDirect")]
            tc = [t for t in (r.get("transcriptions") or []) if t.get("script") == "Hrkt" and t.get("needsReview") is False]
            if not tr or not tc: continue
            seg = _furi24(r["text"], tc[0]["text"])
            if seg is None: continue
            x = tat24.setdefault(r["id"], {"id": r["id"], "jp": r["text"], "en": tr[0]["text"], "en_id": tr[0]["id"], "lic": r["license"],
                                           "autor": r["user"]["username"], "hrkt": tc[0]["text"], "seg": seg,
                                           "furiEd": (tc[0].get("user") or {}).get("username") or tc[0].get("editor"), "q": []})
            if q not in x["q"]: x["q"].append(q)
    if len(tat24) < 100: erros.append("frases do Tatoeba: só %d" % len(tat24))
sai["tatoeba"] = {"fonte": "Tatoeba (tatoeba.org), API api_v0/search, de japonês para inglês", "url": "https://tatoeba.org/en/sentences/show/",
                  "obs": "cópia literal da resposta: id, texto, licença e autor da frase; a primeira tradução DIRETA em inglês e o id dela; a transcrição em kana (furigana) revisada, com quem a editou; q = consultas que acharam a frase",
                  "frases": sorted(tat24.values(), key=lambda x: x["id"])}


# ---------------------------------------------------------------- 25. vocabulário da aba Leitura (JL04 a JL07): verbetes do Wiktionary
# Para cada verbete baixado que não é um dos 80 kanji (o gerador escolhe quais usa), guarda: as leituras da tabela de kanji
# ({{ja-kanjitab}}), cada classe gramatical com a leitura do cabeçalho ({{ja-noun|...}}, {{ja-verb|...|type=...}}, {{ja-adj|...}},
# {{ja-pos|...}}), as definições (# linhas) e a etimologia ({{ja-com}} = partes; {{bor|ja|en|...}} = palavra emprestada).
POS25 = {"Noun": "substantivo", "Verb": "verbo", "Adjective": "adjetivo", "Adverb": "advérbio", "Proper noun": "nome próprio", "Suffix": "sufixo", "Phrase": "expressão", "Interjection": "interjeição", "Counter": "contador", "Numeral": "numeral", "Pronoun": "pronome", "Prefix": "prefixo", "Conjunction": "conjunção"}
def _vocab25(nome):
    cam = os.path.join(WT, nome + ".txt")
    if not os.path.exists(cam): return None
    bruto = open(cam, encoding="utf-8").read()
    if "<!DOCTYPE html>" in bruto[:200]: return None
    t = sec_ja(bruto)
    if not t: return {"erro": "sem seção Japanese"}
    kt = []
    for m in re.finditer(r"\{\{ja-kanjitab\|([^{}]*)\}\}", t):
        a = [x for x in m.group(1).split("|") if "=" not in x]
        kt.append([x.strip() for x in a])
    etim = None
    m = re.search(r"\{\{ja-com\|([^{}]*)\}\}", t)
    if m:
        a = [x for x in m.group(1).split("|") if "=" not in x]
        etim = {"partes": [[a[i].strip(), a[i + 1].strip().replace("-", "")] for i in range(0, len(a) - 1, 2)], "bruto": m.group(0)[:300]}
    bor = None
    m = re.search(r"\{\{(?:bor|bor\+|der|lbor)\|ja\|en\|([^{}]*)\}\}", t)
    if m:   # primeiro argumento sem nome (o verbete pode trazer sort=... antes)
        livres = [x.strip() for x in m.group(1).split("|") if "=" not in x and x.strip()]
        bor = livres[0] if livres else None
    secs = []; atual = None; orig = []   # orig = origem lida na etimologia de cima da classe: [[língua, palavra], ...] na ordem do verbete
    for ln in t.split("\n"):
        h = re.match(r"^(=+)\s*([^=]+?)\s*=+\s*$", ln)
        if h:
            nm = h.group(2); atual = None
            if nm.startswith("Etymology"): orig = []
            if nm in POS25: atual = {"pos": nm, "cl": POS25[nm], "kana": [], "tipo": None, "infl": None, "defs": [], "orig": orig}; secs.append(atual)
            continue
        if not atual:
            orig.extend(origens(ln))
            continue
        if not atual["defs"] and not orig: orig.extend(o for o in origens(ln) if o[0] == "clip")   # "clip of" na própria definição
        hm = re.match(r"^\{\{ja-(noun|verb|adj|pos|verb-suru|phrase)\|([^{}]*)\}\}", ln)
        if hm and not atual["kana"]:
            a = hm.group(2).split("|"); nom = dict(x.split("=", 1) for x in a if "=" in x); pos_ = [x for x in a if "=" not in x]
            if hm.group(1) == "pos": pos_ = pos_[1:]
            atual["kana"] = [re.sub(r"[%^.\-\s]", "", x) for x in pos_ if re.match(r"^[\u3040-\u30ff%^.\-\s]+$", x)]
            # sinal de repetição do kana (ヽ, ゝ) no cabeçalho: escreve a letra de novo (ママ vem como マヽ)
            atual["kana"] = [re.sub(r"(.)[ヽゝ]", r"\1\1", x) for x in atual["kana"]]
            atual["tipo"] = nom.get("type"); atual["infl"] = nom.get("infl")
            if hm.group(1) == "verb-suru": atual["tipo"] = "suru"
            continue
        dm = re.match(r"^#\s+(.*)$", ln)
        if dm:
            # {{tcl|ja|<termo>|<glosa>|...}} (definição por tradução de outro termo, como em 日本): fica a glosa
            dd = re.sub(r"\{\{tcl\|ja\|[^|{}]*\|([^|{}=]+)(?:\|[^{}]*)?\}\}", r"\1", dm.group(1))
            d = re.sub(r"^[:\s]+", "", _txt(dd))
            if d: atual["defs"].append({"en": d, "rot": [re.sub(r",?\s*sort=[^,]*", "", _txt(x).replace("|", ", ")) for x in re.findall(r"\{\{lb\|ja\|([^{}]*)\}\}", dm.group(1))]})
    secs = [s for s in secs if s["defs"]]
    if not secs: return {"erro": "sem classe gramatical com definição"}
    for s_ in secs:
        if not s_["kana"] and re.match(r"^[\u3040-\u30ff]+$", nome): s_["kana"] = [nome]   # palavra escrita só em kana: o cabeçalho não repete a leitura
    return {"kanjitab": kt, "etim": etim, "bor": bor, "secs": secs}
K80_25 = set(x["k"] for x in kanji)
VOC25 = sorted(f[:-4] for f in os.listdir(WT) if f.endswith(".txt")) if WT else []   # todo verbete baixado (o gerador escolhe quais usa)
voc = {}; voc_sem = {}
for w in VOC25:
    v = _vocab25(w)
    if v is None: continue
    if "erro" in v: voc_sem[w] = v["erro"]; continue   # verbete que só remete a outro ({{ja-see}}): fica de fora, com o motivo
    voc[w] = v
sai["vocab"] = voc; sai["vocab_sem"] = voc_sem
if voc: sai["fontes"].append({"nome": "Wiktionary (en), verbetes do vocabulário da aba Leitura", "url": "https://en.wiktionary.org/wiki/", "lic": LIC})

# ---------------------------------------------------------------- 26. dicionário de kanji (JL08): radicais de Kangxi, radical e traços de cada kanji
# Wikipedia "Kangxi radicals" (tabela dos 214 radicais: número, forma e variantes, traços, sentido em inglês, nome japonês),
# o aviso dos editores da página, e as frases de regra da "Kanji" (Collation, Dictionaries); do Wiktionary, o modelo {{Han char}}
# (rn = número do radical, rad = radical, as = traços além do radical, sn = traços) e o {{ja-kanji|rs=...}} de cada um dos 80 kanji.
kx26 = le("Kangxi_radicals"); kj26 = le("Kanji")
TRES26 = "'" * 3
def _l26(t): return re.sub(r"\{\{(?:lang|transliteration)\|[^|{}]*\|([^{}]*)\}\}", r"\1", re.sub(r"\{\{linktext\|(?:lang=[^|{}]*\|)?([^{}]*)\}\}", r"\1", t))
rads = []
if kx26:
    a = kx26.find("==Table=="); b = kx26.find("|}", a)
    for linha in kx26[a:b].split("|----")[1:]:
        cel = [c.strip() for c in linha.strip().split("\n|")]
        cel[0] = cel[0].lstrip("|").strip()
        m = re.search(r"\[\[Radical (\d+)\|", cel[0])
        if not m or len(cel) < 12: erros.append("Kangxi: linha que não sei ler: " + linha[:120]); continue
        fo = _l26(cel[1].replace(TRES26, "").replace("<big>", "").replace("</big>", "")).replace("<br/>", " ").replace("<br />", " ")
        mf = re.match(r"^\s*(\S)\s*(?:\((.*)\))?\s*$", fo)
        if not mf: erros.append("Kangxi: forma que não sei ler: " + fo); continue
        var = [x for x in re.split(r"[、,\s]+", mf.group(2) or "") if x]
        jn = _l26(cel[7]); mj = re.match(r"^\s*([\u3040-\u30ff・]+)\s*/\s*([^\s(]+)", jn)
        rads.append({"n": int(m.group(1)), "r": mf.group(1), "var": var, "tr": int(re.sub(r"\D", "", cel[2]) or 0), "en": _l26(cel[3]).strip(),
                     "nome": mj.group(1) if mj else None, "nomeR": mj.group(2).strip().rstrip(",;") if mj else None, "nomeBruto": jn.strip()[:160], "trecho": linha.strip()[:300]})
    if [r["n"] for r in rads] != list(range(1, 215)): erros.append("Kangxi: a tabela não tem os 214 radicais em ordem (%d)" % len(rads))
    ma = re.search(r"\{\{Multiple issues\|(.*?)\n\}\}", kx26, re.S)
    sai["dic_aviso"] = {"en": "This article has multiple issues: more citations needed; it relies largely or entirely on a single source.", "trecho": ma.group(0)[:300] if ma else None}
    if not ma or "More citations needed" not in ma.group(0) or "One source" not in ma.group(0): erros.append("Kangxi: aviso dos editores não encontrado")
dk = {}
for k in [x["k"] for x in kanji]:
    cam = os.path.join(WT, k + ".txt") if WT else None
    if not cam or not os.path.exists(cam): erros.append("dicionário: verbete do kanji %s não baixado" % k); continue
    t = open(cam, encoding="utf-8").read()
    mh = re.search(r"\{\{Han char\|([^{}]*)\}\}", t); mr = re.search(r"\{\{ja-kanji\|[^{}]*rs=([^|{}]+)", t)
    if not mh: erros.append("dicionário: %s sem {{Han char}}" % k); continue
    h = dict(x.split("=", 1) for x in mh.group(1).split("|") if "=" in x)
    dk[k] = {"rn": int(h["rn"]), "rad": h["rad"], "as": int(h["as"]), "sn": int(h["sn"]), "rs": mr.group(1) if mr else None, "trecho": mh.group(0)[:200]}
    # as duas marcas do mesmo verbete podem divergir (二: rs=二01, Han char 二00): fica registrado, e o site mostra as duas
    if mr and mr.group(1) != h["rad"] + h["as"]: dk[k]["diverge"] = True
sai["dic"] = {"rad": rads, "kanji": dk}
def nota26(chave, txt, pagina, comeco, fim):
    t = re.sub(r"\{\{(?:translit\|ja|Nihongo2|nihongo2)\|([^{}|]*)\}\}", r"\1", txt)
    t = re.sub(r"\{\{zh\|c=([^{}|]*)\|p=([^{}|]*)\}\}", r"\1 (\2)", t)
    t = re.sub(r"\{\{translit\|ja\|\[\[([^\]|]*)\]\]\}\}", r"\1", t)
    nota23(chave, t, pagina, comeco, fim)
for c, a, b in [
    ("dc_ord", "Kanji, whose thousands of symbols", "within radicals."),
    ("dc_sakura", "For example, the kanji character", 'meaning "tree".'),
    ("dc_conv", "When there is no obvious radical", "which is used for collation."),
    ("dc_gojuon", "Modern general-purpose", "is normally used for this purpose."),
    ("dc_kana", "In dictionaries, both words and individual characters", "the standard writing convention also used in furigana."),
    ("dc_onkun", "By contrast, readings for individual characters", "for ''kun'' readings."),
    ("dc_sep", "Kun readings may further have a separator", "is the reading of the character itself."),
    ("dc_irreg", "Further, [[kanji dictionary|kanji dictionaries]]", "irregular readings of a kanji."),
]:
    nota26(c, kj26, "Kanji", a, b)
for c, a, b in [
    ("dc_kx", TRES26 + "''Kangxi'' radicals" + TRES26, "stroke count]]."),
    ("dc_kxpop", "They are the most popular system of radicals", "by radical and stroke count."),
]:
    nota26(c, kx26, "Kangxi radicals", a, b)
sai["fontes"].append({"nome": "Wikipedia (en), Kangxi radicals", "url": "https://en.wikipedia.org/wiki/Kangxi_radicals", "lic": LIC})

if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit(1)
with open(os.path.join(AQUI, "dadosJA.json"), "w", encoding="utf-8") as f:
    json.dump(sai, f, ensure_ascii=False, indent=1)
n = sum(len(x["mono"]) + len(x["comb"]) for x in linhas)
print("ok: %d linhas da tabela, %d entradas de kana, %d com pronúncia, %d notas, %d kanji (%d com verbete do Wiktionary)" % (len(linhas), n, len(ipa), len(sai["notas"]), len(kanji), len(wt)))
