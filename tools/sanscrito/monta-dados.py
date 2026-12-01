#!/usr/bin/env python3
"""Monta tools/sanscrito/dadosS.json a partir das páginas baixadas (pasta dada como argumento).
Uso: python3 tools/sanscrito/monta-dados.py <pasta>   (a pasta tem html/wp_*.txt, texto extraído das páginas com as células separadas por | e repetidas conforme o colspan, e wikt/<palavra>.txt, wikitexto cru)
Regra: todo "valor" é fatia literal do texto da página; "trecho" é a linha de onde saiu. Nada é escrito de memória aqui.
Páginas: Wikipedia (en) "Devanagari" e "Help:IPA/Sanskrit"; Wiktionary (en), um verbete por palavra (action=raw)."""
import json, os, re, sys, glob, datetime
P = sys.argv[1]
R = os.path.dirname(os.path.abspath(__file__))
dev = open(os.path.join(P, "html", "wp_Devanagari.txt"), encoding="utf-8").read().split("\n")
ipa = open(os.path.join(P, "html", "wp_Help_IPA_Sanskrit.txt"), encoding="utf-8").read().split("\n")
U_DEV, U_IPA = "https://en.wikipedia.org/wiki/Devanagari", "https://en.wikipedia.org/wiki/Help:IPA/Sanskrit"
def cel(l): return [c.strip() for c in l.split("|")]
def acha(linhas, comeco):
    r = [l for l in linhas if l.strip().startswith(comeco)]
    if len(r) != 1: sys.exit(f"linha não encontrada (ou repetida {len(r)}x): {comeco}")
    return r[0].strip()
erros = []
letras = []
# ---- vogais: tabela "The vowels and their arrangement are" ----
i0 = next(i for i, l in enumerate(dev) if l.startswith("The vowels and their arrangement are"))
cab_v = dev[i0 + 1].strip()
for l in dev[i0 + 2:i0 + 10]:
    c = cel(l)[1:]
    lugar = c[0]
    resto = [x for x in c[1:] if x]
    # cada metade: forma independente, IAST, [ISO], IPA, com प.  A coluna ISO só aparece quando difere do IAST.
    idx = [k for k, x in enumerate(resto) if re.match(r"^\[", x)]
    if len(idx) != 2: erros.append("vogais: linha sem dois IPA: " + l); continue
    metades = [resto[:idx[0] + 2], resto[idx[0] + 2:idx[1] + 2]]
    for k, m in enumerate(metades):
        letras.append({"tipo": "vogal" if lugar else "sinal", "dev": m[0], "iast": m[1], "ipa_devanagari": m[-2], "com_pa": m[-1], "lugar_fonte": lugar, "duracao": ["primeira coluna", "segunda coluna"][k],
                       "fonte": "Wikipedia (en): Devanagari, tabela de vogais", "url": U_DEV, "trecho": l.strip()})
# ---- consoantes ----
j0 = next(i for i, l in enumerate(dev) if l.strip().startswith("| Phonetics →"))
cab_c = [dev[j0 + k].strip() for k in range(3)]
COLS = [("sparśa(Occlusive)", "aghoṣa", "alpaprāṇa"), ("sparśa(Occlusive)", "aghoṣa", "mahāprāṇa"), ("sparśa(Occlusive)", "saghoṣa", "alpaprāṇa"), ("sparśa(Occlusive)", "saghoṣa", "mahāprāṇa"), ("anunāsika(Nasal)", "saghoṣa", "alpaprāṇa"), ("antastha(Approximant)", "saghoṣa", "alpaprāṇa"), ("ūṣman/saṃgharṣī(Fricative)", "aghoṣa", "mahāprāṇa"), ("ūṣman/saṃgharṣī(Fricative)", "saghoṣa", "mahāprāṇa")]
for t in ("sparśa(Occlusive)", "anunāsika(Nasal)", "antastha(Approximant)", "ūṣman/saṃgharṣī(Fricative)"):
    if t not in cab_c[0]: erros.append("cabeçalho das consoantes sem " + t)
cheio = lambda l: [x for x in cel(l)[2:] if x]
# voz: surda (2 colunas), sonora (4), surda (1), sonora (1); aspiração: 2 + 2 + 2 + 2 células e depois 4 + 4 (larguras conferidas pelas células repetidas)
if cab_c[1].count("|") != 17 or cab_c[2].count("|") != 17 or cel(cab_c[1])[2:].index("aghoṣa") != 3 or cel(cab_c[1])[2:].index("saghoṣa") != 11: erros.append("larguras do cabeçalho mudaram: " + cab_c[1])
if cheio(cab_c[1]) != ["aghoṣa", "saghoṣa", "aghoṣa", "saghoṣa"] or cheio(cab_c[2]) != ["alpaprāṇa", "mahāprāṇa", "alpaprāṇa", "mahāprāṇa", "alpaprāṇa", "mahāprāṇa"]: erros.append("cabeçalho de voz/aspiração diferente do esperado: " + " // ".join(cab_c))
for l in dev[j0 + 3:j0 + 8]:
    c = cel(l)[1:]
    lugar = c[0]; pares = c[1:]
    # pares (letra, "iast[ipa]") nas 5 primeiras colunas; depois semivogal, sibilante surda, ह: uma célula vazia marca coluna sem letra
    col = 0; k = 0
    while k < len(pares) and col < 8:
        if pares[k] == "":  # célula vazia: duas células (letra e leitura) valem uma coluna; o texto extraído repete a célula conforme o colspan
            if k + 1 < len(pares) and pares[k + 1] == "": col += 1; k += 2
            else: k += 1
            continue
        m = re.match(r"^(\S+?)\[(.+)\]$", pares[k + 1]) if k + 1 < len(pares) else None
        if not m: erros.append(f"consoantes: célula estranha em {lugar}: {pares[k:k+2]}"); break
        letras.append({"tipo": "consoante", "dev": pares[k], "iast": m.group(1), "ipa_devanagari": "[" + m.group(2) + "]", "lugar_fonte": lugar, "modo_fonte": COLS[col][0], "voz_fonte": COLS[col][1], "aspiracao_fonte": COLS[col][2], "coluna": col,
                       "fonte": "Wikipedia (en): Devanagari, tabela de consoantes (o IPA dessa tabela é o do híndi, como a página diz)", "url": U_DEV, "trecho": l.strip()})
        col += 1; k += 2
# ---- pronúncia do sânscrito: Help:IPA/Sanskrit ----
pron = {}
for l in ipa:
    c = cel(l)
    if len(c) >= 5 and c[1] and c[2] and c[3] and c[4] and c[1] not in ("IPA",):
        nag = c[2].split(",")[0].strip()
        pron[nag] = {"ipa": c[1], "iast": c[3], "aprox_en": c[4], "fonte": "Wikipedia (en): Help:IPA/Sanskrit", "url": U_IPA, "trecho": l.strip()}
for L in letras:
    p = pron.get(L["dev"].split("/")[-1].strip()) or pron.get(L["dev"])
    L["pronuncia"] = p
frases_fonte = {
    "consoantes_ipa_hindi": acha(dev, "The table below shows the consonant letters"),
    "varnamala": acha(dev, "The letter order of Devanāgarī"),
    "anusvara_visarga": acha(dev, "Arranged with the vowels are two consonantal diacritics")[:900],
    "virama": acha(dev, "The virāma or halanta diacritic"),
    "l_longo": acha(dev, "ḹ is not an actual phoneme of Sanskrit"),
    "silabicas": acha(dev, "The syllabic consonants ॠ ṝ, ऌ ḷ, and ॡ ḹ are specific to Sanskrit"),
    "vogal_inerente": acha(dev, "A vowel combines with a consonant in their diacritic form.")[:600],
    "abugida": acha(dev, "Devanagari (/")[:520],
    "shirorekha": acha(dev, "The orthography of this script reflects the pronunciation")[:420],
    "conj_meia_forma": acha(dev, "24 out of the 36 consonants contain a vertical right stroke"),
    "conj_ra": acha(dev, "र ra as a first member takes the form"),
    "conj_embaixo": acha(dev, "As first members, remaining characters lacking vertical strokes"),
    "conj_ksa_jna": acha(dev, "The conjuncts for kṣa and jña are not clearly derived"),
    "danda": acha(dev, "The end of a sentence or half-verse may be marked")[:330],
    "avagraha": acha(dev, "The avagraha (")[:330],
    "acento_vedico": acha(dev, "The pitch accent of Vedic Sanskrit is written"),
    "whitney_213_m_final": " ".join(l.strip() for l in open(os.path.join(P, "html", "ws_Whitney3.txt"), encoding="utf-8").read().split("\n") if re.match(r"^(213\. Final|a\. It remains unchanged only before a vowel or a labial mute|c\. Before a mute of any other class than labial|e\. Before r, a sibilant, or h, it becomes anus)", l.strip())),
    "whitney_180_s": acha([l.strip().lstrip("\u200b").strip() for l in open(os.path.join(P, "html", "ws_Whitney3.txt"), encoding="utf-8").read().split("\n")], "180. The dental sibilant"),
    "whitney_189_n": acha([l.strip().lstrip("\u200b").strip() for l in open(os.path.join(P, "html", "ws_Whitney3.txt"), encoding="utf-8").read().split("\n")], "189. The dental nasal"),
    "ipa_chave": acha(ipa, "| | This is the pronunciation key for IPA transcriptions of Sanskrit")[:300],
}
# ---- conjuntos: os exemplos que a fonte escreve (devanágari seguido da leitura), tirados das frases de regra ----
conjuntos = []
vistos = set()
for chave in ("conj_meia_forma", "conj_ra", "conj_embaixo"):
    l = frases_fonte[chave]
    # devanágari seguido da leitura; ficam de fora: formas com ZWJ/ZWNJ (grafias "abertas" e as do marata), com nukta (híndi) e leituras cortadas por hífen
    for m in re.finditer(r"([\u0900-\u097F\u200c\u200d]+) ([a-zāīūṛṝḷṅñṭḍṇśṣ]+)(?![a-zāīūṛṝḷṅñṭḍṇśṣ-])", l):
        d, t = m.group(1), m.group(2)
        if "\u094d" not in d or "\u200c" in d or "\u200d" in d or "\u093c" in d or d in vistos: continue
        vistos.add(d)
        conjuntos.append({"dev": d, "leitura_fonte": t, "regra": chave, "fonte": "Wikipedia (en): Devanagari, seção Conjunct consonants", "url": U_DEV, "trecho": l[max(0, m.start() - 60):m.end() + 20]})
l = frases_fonte["conj_ksa_jna"]
m = re.search(r"The conjunct for (kṣa) is (\S+) \((\S+) \+ (\S+)\) and for jña it is (\S+) \((\S+) \+ (\S+)\)", l)
if not m: sys.exit("frase de kṣa e jña mudou")
m2 = re.search(r"conjuncts for kṣa and (jña)", l)
conjuntos.append({"dev": m.group(2), "leitura_fonte": m.group(1), "partes": [m.group(3), m.group(4)], "regra": "conj_ksa_jna", "fonte": "Wikipedia (en): Devanagari, seção Conjunct consonants", "url": U_DEV, "trecho": l})
conjuntos.append({"dev": m.group(5), "leitura_fonte": m2.group(1), "partes": [m.group(6), m.group(7)], "regra": "conj_ksa_jna", "fonte": "Wikipedia (en): Devanagari, seção Conjunct consonants", "url": U_DEV, "trecho": l})
# ---- sandhi de vogais: W. D. Whitney, Sanskrit Grammar (2ª ed., 1889; domínio público), cap. III, §125 a §138, no Wikisource ----
U_WH = "https://en.wikisource.org/wiki/Sanskrit_Grammar_(Whitney)/Chapter_III"
sandhi_v = {"regras": {}, "exemplos": []}
arq_wh = os.path.join(P, "html", "ws_Whitney3.txt")
if os.path.exists(arq_wh):
    wh = open(arq_wh, encoding="utf-8").read().split("\n")
    par = None
    for l in wh:
        t = l.strip().lstrip("\u200b").strip()
        m = re.match(r"^(\d{3})\. ", t)
        if m: par = int(m.group(1))
        if par is None or par < 125 or par > 138: continue
        if m and par in (125, 126, 127, 129, 131, 132, 133, 135, 138): sandhi_v["regras"][str(par)] = {"valor": t[:700], "fonte": "Whitney, Sanskrit Grammar, §" + str(par), "url": U_WH}
        if par == 134 and t.startswith("b. The"): sandhi_v["regras"]["134b"] = {"valor": t, "fonte": "Whitney, Sanskrit Grammar, §134 b", "url": U_WH}
        if par not in (126, 127, 129, 131, 133, 134, 135): continue
        for peda in t.split(";"):
            e = re.match(r"^\s*([\u0900-\u097F][\u0900-\u097F ]*) ([^()]+?) \(([^()]+)\)\.?$", peda.strip())
            if e: sandhi_v["exemplos"].append({"par": par, "dev": e.group(1).strip(), "leitura_whitney": e.group(2).strip(), "partes_whitney": e.group(3).strip(), "fonte": "Whitney, Sanskrit Grammar, §" + str(par), "url": U_WH, "trecho": t[:300]})
# ---- sandhi de consoantes finais: Wiktionary (en), Appendix:Sanskrit sandhi (tabelas "Sandhi forms of ...") ----
U_AP = "https://en.wiktionary.org/wiki/Appendix:Sanskrit_sandhi"
sandhi_c = {"tabelas": [], "regra_s_r": None, "notas": []}
arq_ap = os.path.join(P, "html", "wk_sandhi.txt")
if os.path.exists(arq_ap):
    ap = [l.rstrip() for l in open(arq_ap, encoding="utf-8").read().split("\n")]
    secao = desc = None; atual = None
    for l in ap:
        t = l.strip()
        if t.startswith("Words on ") or t.startswith("Rules for final"): secao = t; continue
        if t.startswith("Final स् (s) and र् (r) become:"): sandhi_c["regra_s_r"] = {"valor": t, "fonte": "Wiktionary (en): Appendix:Sanskrit sandhi, Rules for final s and r", "url": U_AP}; continue
        if t.startswith("For ") and t.endswith(":"): desc = t; continue
        if t.startswith("^ "): sandhi_c["notas"].append({"valor": t, "url": U_AP}); continue
        c = cel(l)
        if len(c) >= 3 and c[1] == "" and c[2].startswith("Sandhi forms of "):
            m = re.match(r"Sandhi forms of (\S+) \((\S+)\)", c[2])
            atual = {"secao": secao, "descricao": desc, "base": m.group(1), "base_leitura": m.group(2), "linhas": [], "fonte": "Wiktionary (en): Appendix:Sanskrit sandhi, " + str(secao), "url": U_AP}; sandhi_c["tabelas"].append(atual); continue
        if atual is not None and len(c) >= 3 and (c[1].startswith("Before") or c[1] == "Elsewhere"):
            formas = [{"dev": d, "leitura": tr, "nota": (nota or "").strip() or None} for d, tr, nota in re.findall(r"([\u0900-\u097F]+) \(([^()]+)\)((?: \([^()]*\))?)", c[2])]
            atual["linhas"].append({"contexto": c[1], "formas_literal": c[2], "formas": formas, "trecho": t})
        elif atual is not None and not t.startswith("|"): atual = None if t and not t.startswith("For ") else atual
# ---- declinações: Wiktionary (en), verbete renderizado de cada palavra (pasta decl/), tabelas "inflection-table-sa" ----
import html as _html
declin = {}
def _txt(h): return _html.unescape(re.sub(r"<[^>]+>", "", h)).strip()
for f in sorted(glob.glob(os.path.join(P, "decl", "*.html"))):
    w = os.path.basename(f)[:-5]; pagina = open(f, encoding="utf-8").read()
    tabelas = []
    for mt in re.finditer(r'<table class="inflection-table inflection-table-sa">(.*?)</table>(?=(.{0,1500}))', pagina, re.S):   # a nota vem logo depois; olhar sem consumir, senão a tabela vizinha some
        corpo, depois = mt.group(1), mt.group(2)
        cap = re.search(r'<caption class="inflection-table-title">(.*?)</caption>', corpo, re.S)
        if not cap: continue
        titulo = re.sub(r"\s+", " ", _txt(cap.group(1)))
        if "declension" not in titulo: continue   # as tabelas de conjugação ficam para os temas dos verbos
        nota = re.search(r'<div class="inflection-table-notes">(.*?)</div>', depois, re.S)
        casos = {}
        for mr in re.finditer(r'<tr data-case="(\w+)">(.*?)</tr>', corpo, re.S):
            cols = re.findall(r"<td[^>]*>(.*?)</td>", mr.group(2), re.S); linha = []
            for c in cols:
                formas = []
                for mf in re.finditer(r'<span class="Deva form-of lang-sa ([^"]*?)-form-of transliteration-(\S+) origin-[^"]*" lang="sa">(.*?)</span>(<sup[^>]*>(\d+)</sup>)?', c, re.S):
                    formas.append({"dev": _txt(mf.group(3)), "leitura": _html.unescape(mf.group(2)), "marcas": _html.unescape(mf.group(1)), "nota": mf.group(5)})
                linha.append(formas)
            casos[mr.group(1)] = linha
        cab = [_txt(x) for x in re.findall(r'<th class="outer">(.*?)</th>', corpo, re.S)]
        tabelas.append({"titulo": titulo, "colunas": [c for c in cab if c], "casos": casos, "notas": re.sub(r"\s+", " ", _txt(nota.group(1))) if nota else None})
    # definições da seção Sanskrit da página renderizada (para a tradução das palavras que não têm verbete cru baixado)
    msec = re.search(r'<h2 id="Sanskrit">.*?(?=<h2 id="|\Z)', pagina, re.S); defs = []
    if msec:
        for ol in re.findall(r"<ol>(.*?)</ol>", msec.group(0), re.S):
            for li in re.findall(r"<li>(.*?)(?=<li>|\Z)", ol, re.S):
                t = re.sub(r"\s+", " ", _txt(re.split(r"<dl>|<ul>|<ol>", li)[0]))
                if t: defs.append(t[:220])
    if tabelas: declin[w] = {"tabelas": tabelas, "definicoes": defs[:14], "fonte": "Wiktionary (en): " + w + " (tabela de declinação)", "url": "https://en.wiktionary.org/wiki/" + w}
# ---- os oito casos: Wikipedia (en), "Sanskrit nominals" (funções, kārakas, terminações básicas) ----
U_NOM = "https://en.wikipedia.org/wiki/Sanskrit_nominals"
casos_wp = {"funcoes": [], "karakas": [], "terminacoes": [], "frases": {}}
arq_nom = os.path.join(P, "html", "wp_Sanskrit_nominals.txt")
if os.path.exists(arq_nom):
    nm = [l.strip() for l in open(arq_nom, encoding="utf-8").read().split("\n")]
    for l in nm:
        m = re.match(r"^(nominative|accusative|instrumental|dative|ablative|genitive|locative|vocative): (.+)$", l)
        if m: casos_wp["funcoes"].append({"caso": m.group(1), "valor": m.group(2), "fonte": "Wikipedia (en): Sanskrit nominals, Cases", "url": U_NOM, "trecho": l})
        m = re.match(r"^(Kartā|Karman|Karaṇa|Sampradāna|Apādāna|Adhikaraṇa) ?:? (.+)$", l)
        if m: casos_wp["karakas"].append({"nome": m.group(1), "valor": m.group(2), "fonte": "Wikipedia (en): Sanskrit nominals, The kāraka classification", "url": U_NOM, "trecho": l})
    i0 = next(i for i, l in enumerate(nm) if l.startswith("| Masc./Fem | Neu. | Masc./Fem | Neu. | Masc./Fem | Neu."))
    casos_wp["terminacoes"] = [{"valor": nm[i0 + k], "url": U_NOM} for k in range(-1, 9)]
    for chave, comeco in (("basico", "Declension of a noun in Sanskrit involves the interplay"), ("variaveis_num", "| 1 | 3 numbers"), ("variaveis_gen", "| 2 | 3 genders"), ("variaveis_casos", "| 3 | 8 cases"), ("karaka_intro", "In the ancient literature, Pāṇini identified six classes as kārakas"), ("karaka_fora", "Pāṇini did not identify the genitive"), ("terminacoes_intro", "The basic scheme of suffixation is given in the table below"), ("terminacoes_sandhi", "However, according to the gender and the final consonant or vowel"), ("a_stems", "The vast majority of nouns in Sanskrit belong to this class"), ("neutros", "Neuters only differ from the masculine in the nominative, accusative and vocative"), ("a_longo", "A few forms deviate from the standard in many of which"), ("i_longo", "Again most ī- and ū-stem nouns are feminine"), ("i_stems", "Final i-stem endings are closer to the standard set"), ("i_neutro", "Neuters as always remain identical in the nominative and accusative, and also in the vocative. In the other"), ("u_stems", "i- and u-stem declensions are so similar"), ("r_stems", "ṛ-stems are predominantly agental"), ("cons_3", "Consonant stem nouns may have up to 3 different stems"), ("cons_forte", "A strong stem used for"), ("cons_media", "A medium stem used with"), ("cons_fraca", "A weak stem used everywhere else"), ("cons_reg", "One or more of these stems may be identical"), ("an_stems", "an-stem nouns and in-stem adjectives (occurring"),
        ("pron_pessoais", "Sanskrit pronouns in the first and second person are theoretically termed"), ("pron_encl", "They resemble one another in how they are declined"), ("pron_3", "Sanskrit does not have true third person pronouns"),
        ("pron_longe", "Both tad and adas are used for objects of reference that are far away"), ("pron_perto", "By contrast, idam and etad are used for nearby objects"), ("pron_sa", "The masculine singular nominative form of tad, sas exhibits irregular sandhi"),
        ("pron_etad", "etad, is declined almost identically to tad"), ("pron_idam", "The declension of idam is somewhat irregular"), ("pron_kim", "In Sanskrit, interrogative and relative pronouns are formed analogously to tat"),
        ("pron_correl", "The demonstrative tat functions as a correlative pronoun"), ("pron_ex", "For a Sanskrit example of a complex sentence using corresponding relative and correlative"), ("pron_indef", "placing one of api, cana, or cit after the interrogative pronoun"),
        ("pron_adj", "Several adjectives in Sanskrit are declined pronominally"), ("pron_anya", "anya ('other'), anyatara ('either')"), ("pron_sarva", "sarva ('every', 'all'), ubhaya ('both')"), ("pron_bhavant", "Technically a noun, bhavant means 'you'"), ("pron_refl", "There are a number of words in Sanskrit that function as reflexive pronouns")):
        casos_wp["frases"][chave] = {"valor": acha(nm, comeco)[:900 if chave.startswith("pron_") else 600], "url": U_NOM}
# ---- palavras: Wiktionary ----
palavras = {}
for f in sorted(glob.glob(os.path.join(P, "wikt", "*.txt"))):
    w = os.path.basename(f)[:-4]; s = open(f, encoding="utf-8").read()
    m = re.search(r"==Sanskrit==\n(.*?)(?=\n==[^=]|\Z)", s, re.S)
    if not m: continue
    entradas = []; atual = None
    for l in m.group(1).split("\n"):
        h = re.match(r"\{\{(?:sa-(noun|adj|num|adv|pron|propn|particle|verb)|head\|sa\|(numeral))\b([^}]*)\}\}", l)
        if h: atual = {"classe": h.group(1) or "num", "cabeca": l.strip(), "defs": []}; entradas.append(atual); continue
        if re.match(r"=+[^=]+=+\s*$", l) and re.match(r"===+\s*(Etymology|Pronunciation|Alternative|Descendants|References|Declension|Conjugation|Related|Derived|See also|Further)", l): 
            if re.match(r"===\s*Etymology", l): atual = None
            continue
        if atual is None: continue
        if re.match(r"#[^*:#]", l): atual["defs"].append({"texto": l[1:].strip(), "citacoes": []})
        q = re.match(r"#+\*:? *\{\{(RQ|quote|quote-book|quote-text)\|(.*)\}\}\s*$", l)
        if q and atual["defs"]:
            corpo = q.group(2); pas = re.search(r"passage=(.*?)(?=\|t=|\|translation=|\|tr=|$)", corpo); tr = re.search(r"\|(?:t|translation)=(.*?)(?=\|[a-z]+=|$)", corpo)
            cab = corpo.split("|passage=")[0]
            if pas and tr: atual["defs"][-1]["citacoes"].append({"referencia": cab, "passagem": pas.group(1).strip(), "traducao_en": tr.group(1).strip(), "trecho": l.strip()[:1500]})
    palavras[w] = {"entradas": entradas, "fonte": "Wiktionary (en): " + w, "url": "https://en.wiktionary.org/wiki/" + w}
if erros: print("\n".join(erros)); sys.exit(1)
saida = {"_meta": {"gerado_por": "tools/sanscrito/monta-dados.py", "gerado_em": str(datetime.date.today()), "regra": "todo valor é fatia literal do texto da página baixada; trecho é a linha de onde saiu", "baixado_com": "curl -sS -A curl, um pedido por vez, com pausa; Wikipedia em HTML convertido em texto (células separadas por |); Wiktionary com action=raw", "licenca": "Wikipedia e Wiktionary: CC BY-SA 4.0"},
         "cabecalhos": {"vogais": cab_v, "consoantes": cab_c, "url": U_DEV}, "letras": letras, "conjuntos": conjuntos, "sandhi_vogal": sandhi_v, "sandhi_consoante": sandhi_c, "declinacoes": declin, "casos": casos_wp, "frases_fonte": {k: {"valor": v, "url": U_IPA if k == "ipa_chave" else U_DEV} for k, v in frases_fonte.items()}, "palavras": palavras}
json.dump(saida, open(os.path.join(R, "dadosS.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(conjuntos), "conjuntos:", " ".join(c["dev"] + "=" + c["leitura_fonte"] for c in conjuntos))
print(len(declin), "palavras com declinação:", "; ".join(w + " [" + " / ".join(t["titulo"].split(" declension")[0] for t in d["tabelas"]) + "]" for w, d in declin.items()))
print(len(sandhi_c["tabelas"]), "tabelas de sandhi de consoante:", "; ".join(t["base_leitura"] + " " + str(len(t["linhas"])) for t in sandhi_c["tabelas"]), "| regra s/r:", bool(sandhi_c["regra_s_r"]), "| notas:", len(sandhi_c["notas"]))
print(len(sandhi_v["exemplos"]), "exemplos de sandhi de vogal; regras:", " ".join(sandhi_v["regras"]))
for x in sandhi_v["exemplos"]: print("  §", x["par"], x["dev"], "|", x["leitura_whitney"], "|", x["partes_whitney"])
print(len(letras), "letras;", len(palavras), "palavras;", sum(len(d["citacoes"]) for p in palavras.values() for e in p["entradas"] for d in e["defs"]), "citações")
for L in letras: print(L["dev"], L["iast"], L["ipa_devanagari"], L["lugar_fonte"], L.get("coluna", ""), (L["pronuncia"] or {}).get("ipa"), "|", (L["pronuncia"] or {}).get("aprox_en"))
