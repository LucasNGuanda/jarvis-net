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
    cabd = [re.sub(r"\s+", " ", _txt(h)) for h in re.findall(r'<span class="headword-line">(.*?)</p>', msec.group(0), re.S)] if msec else []
    if tabelas: declin[w] = {"cabeca": cabd[:6], "tabelas": tabelas, "definicoes": defs[:14], "fonte": "Wiktionary (en): " + w + " (tabela de declinação)", "url": "https://en.wiktionary.org/wiki/" + w}
# ---- conjugações: Wiktionary (en), verbete renderizado de cada verbo (pasta verb/), tabelas "inflection-table-sa" da seção Sanskrit.
# Cada forma traz, na classe, a pessoa, o número, o tempo, a voz e o modo ("3|s|pres|act|ind") e a leitura.
conj = {}
for f in sorted(glob.glob(os.path.join(P, "verb", "*.html"))):
    w = os.path.basename(f)[:-5]; pagina = open(f, encoding="utf-8").read()
    msec = re.search(r'<h2 id="Sanskrit">.*?(?=<h2 id="|\Z)', pagina, re.S)
    if not msec: continue
    sec = msec.group(0); tabelas = []
    cab = [re.sub(r"\s+", " ", _txt(h)) for h in re.findall(r'<span class="headword-line">(.*?)</p>', sec, re.S)]
    mtipo = re.search(r'type <abbr title="([^"]+)">(\w+)</abbr>', sec); mraiz = re.search(r'<i>root</i> <b class="Deva" lang="sa">(.*?)</b>', sec, re.S); mcl = re.search(r"<i>class (\d+),", sec)
    for mt in re.finditer(r'<table class="inflection-table inflection-table-sa">(.*?)</table>(?=(.{0,1500}))', sec, re.S):
        corpo, depois = mt.group(1), mt.group(2)
        cap = re.search(r'<caption class="inflection-table-title">(.*?)</caption>', corpo, re.S)
        if not cap: continue
        titulo = re.sub(r"\s+", " ", _txt(cap.group(1)))
        if "declension" in titulo: continue
        nota = re.search(r'<div class="inflection-table-notes">(.*?)</div>', depois, re.S)
        formas = []
        for mf in re.finditer(r'<span class="Deva form-of lang-sa ([^"]*?)-form-of transliteration-(\S+) origin-[^"]*" lang="sa">(.*?)</span>(<sup[^>]*>(\d+)</sup>)?', corpo, re.S):
            formas.append({"dev": _txt(mf.group(3)), "leitura": _html.unescape(mf.group(2)), "marcas": _html.unescape(mf.group(1)), "nota": mf.group(5)})
        rot = []
        for x in re.findall(r"<th[^>]*>(.*?)</th>", corpo, re.S):
            x = re.sub(r"\s+", " ", _txt(x))
            if x and x not in rot: rot.append(x)
        tabelas.append({"titulo": titulo, "formas": formas, "rotulos": rot, "notas": re.sub(r"\s+", " ", _txt(nota.group(1))) if nota else None})
    defs = []
    for ol in re.findall(r"<ol>(.*?)</ol>", sec, re.S):
        for li in re.findall(r"<li>(.*?)(?=<li>|\Z)", ol, re.S):
            t = re.sub(r"\s+", " ", _txt(re.split(r"<dl>|<ul>|<ol>", li)[0]))
            if t: defs.append(t[:220])
    if tabelas: conj[w] = {"cab_txt": re.sub(r"\s+", " ", _txt(re.search(r"third-singular indicative</span> \((.*?)\)</span>", sec, re.S).group(1))) if re.search(r"third-singular indicative</span> \((.*?)\)</span>", sec, re.S) else None, "classe": int(mcl.group(1)) if mcl else None, "tipo": {"sigla": mtipo.group(2), "titulo": mtipo.group(1)} if mtipo else None, "raiz": _txt(mraiz.group(1)) if mraiz else None, "cabeca": cab[:3], "tabelas": tabelas, "definicoes": defs[:14], "fonte": "Wiktionary (en): " + w + " (tabela de conjugação)", "url": "https://en.wiktionary.org/wiki/" + w}
# ---- verbos: Wikipedia (en), "Sanskrit verbs" (frases de regra, tabela das dez classes, terminações, conjugação-modelo de bhū e de kṛ) ----
U_VB = "https://en.wikipedia.org/wiki/Sanskrit_verbs"
verbos_wp = {"frases": {}, "classes": [], "terminacoes": [], "modelos": {}}
arq_vb = os.path.join(P, "html", "wp_Sanskrit_verbs.txt")
if os.path.exists(arq_vb):
    vb = [l.strip() for l in open(arq_vb, encoding="utf-8").read().split("\n")]
    FR_VB = (("basico", "Verb conjugation in Sanskrit involves the interplay of five"), ("var_num", "| 1 | 3 numbers"), ("var_pes", "| 2 | 3 persons"), ("var_voz", "| 3 | 3 voices"), ("var_modo", "| 4 | 4 moods"), ("var_tempo", "| 5 | 6 tenses"),
        ("raiz", "The starting point for the morphological analysis of the Sanskrit verb is the root"), ("raizes_n", "There are about 2000 roots enumerated"), ("tema", "Before the final endings"), ("sem_trat", "The personal endings are directly affixed to the root"),
        ("vogal_tem", "A theme vowel is suffixed before any personal endings"), ("sufixos", "Sanskrit also inherits other suffixes"), ("infixo", "Another treatment also from Proto-Indo-European is inserting an exponent"), ("acento_regra", "The general rule for variable-accent verbs"),
        ("redup", "The root might be subject to reduplication"), ("aumento", "Roots are prefixed with an á-"), ("voz", "Sanskrit has in the present inherited two sets of personal endings"), ("voz_sentido", "Originally the active voice suggested action carried out for someone else"),
        ("term_intro", "Conjugational endings in Sanskrit convey person, number, and voice"), ("term_uso", "Primary endings are used with present indicative and future forms"), ("classes", "Based on the treatment they undergo to form the stem"), ("classes_ordem", "No discoverable grammatical principle"),
        ("sistema_pres", "The present system includes the present tense"), ("tematicas", "All thematic classes have invariant stems"), ("pres_term", "The present indicative takes primary endings"), ("impf", "The imperfect takes the augment and secondary endings"),
        ("opt_tem", "The present optative takes the suffix -e"), ("imp", "The imperative has its own set of special endings"), ("atem_pres", "The present indicative used the strong stem in the singular"), ("atem_impf", "The imperfect uses the two stems in the same way"),
        ("atem_opt", "The optative takes the suffix -yā́- in the active"), ("atem_imp", "The imperative uses the strong stem in all of the 1st person forms"), ("atem_imp2", "The 2nd person active may have no ending"), ("partes", "It is difficult to generalize how many principal parts"), ("parasmai", "↑ parasmaipada"), ("atmane", "↑ atmanepada"), ("aor_inj", "The aorist system includes aorist proper"), ("perf", "The perfect system includes only the perfect"), ("perf_forte", "This system also produces separate"), ("aor_tipos", "The aorist system stem actually has three different formations"), ("aor_raiz", "This aorist is formed by directly adding the athematic secondary endings"),
        ("aor_a", "This class is formed with a thematized zero-grade root"), ("aor_s", "This is the most productive aorist class for regular aniṭ verbs"), ("aor_is", "This aorist form contains the suffix -iṣ-"), ("fut", "The simple future stem is formed with the suffix"), ("fut_peri", "The periphrastic future is formed by first deriving"), ("cond", "There is also a conditional, formed from the future stem"), ("perdas", "Some of the features of the verbal system, however, have been lost"))
    for chave, comeco in FR_VB:
        try: verbos_wp["frases"][chave] = {"valor": acha(vb, comeco)[:900], "url": U_VB}
        except Exception: pass
    for l in vb:
        if re.match(r"^\| √[^|]+\| \|", l): verbos_wp["classes"].append({"valor": l, "url": U_VB})
        if re.match(r"^\| (Primary|Secondary|Perfect|Imperative) \| 3 \|", l) or re.match(r"^\| [12] \| -", l): verbos_wp["terminacoes"].append({"valor": l, "url": U_VB})
    # padrões de reduplicação: as linhas "| √budh- | bu·budh- | standard" da tabela "Reduplication patterns"
    i_r = next((i for i, l in enumerate(vb) if l.startswith("Reduplication patterns")), None)
    if i_r is not None:
        obs = ""; verbos_wp["redup"] = []
        for l in vb[i_r + 2:i_r + 14]:
            c = [y.strip() for y in l.strip("|").split("|")]
            if not l.startswith("| √") or len(c) < 2: break
            if len(c) > 2 and c[2]: obs = c[2]
            verbos_wp["redup"].append({"raiz": c[0], "redup": c[1], "obs": obs, "valor": l, "url": U_VB})
    for chave, comeco in (("aum_ex1", "icch·á·ti ->"), ("aum_ex2", "urṇó·ti ->"), ("aum_ex3", "ṛdh·nó·ti ->"), ("peri_medio", "The medio-passive forms are hardly ever found"), ("pp_part", "| Past participle |"), ("pp_perf", "| Perfect | babhū"), ("pp_aor", "| Aorist | á·bhū"), ("pp_inf", "| Infinitive |"), ("set", "Sanskrit roots may also be classified, independent of their gaṇa")):
        try: verbos_wp["frases"][chave] = {"valor": acha(vb, comeco)[:300], "url": U_VB}
        except Exception: pass
    # particípios e outras formas não finitas (SG12): frases de regra, frases de exemplo com a tradução da fonte e listas de formas
    FR_PART = (("part_def", "Participles are verbal adjectives"), ("part_vozes", "In Sanskrit, participles exist in all three voices"), ("pp_formacao", "Past participles are formed directly from verbal roots"), ("ppp_sufixo", "In Sanskrit thus the past passive participle is formed by adding"),
        ("ppp_trad", "The past passive participle can usually be translated"), ("ex_likh", "likh·i·táḥ śabdaḥ"), ("ex_krtam", "kṛ·táṃ kāryam"), ("ppp_trans", "When used with transitive"), ("ex_rak", "rākṣaso rāmeṇa hataḥ"), ("ex_rak_nota", "Note that rākṣasa is the direct object"),
        ("ppp_intr", "When made from an intransitive"), ("ex_rama", "rāmo vane sthitaḥ"), ("ppa", "The past participle could be extended by adding the possessive suffix"), ("ppa_uso", "Later on this formation"), ("ex_drs", "na mām kaścid"),
        ("ptp", "Unlike the past participles, the present participle is formed from the present stem"), ("ptp_at", "In theory, the present active participle is the addition of -ant"), ("ptp_ex1", "bháv·anti -> bháv·ant-"), ("ptp_ex2", "kur·v·ánti -> kur·v·ánt-"), ("ptp_fraco", "The weak form is -at-"),
        ("ptp_fem", "The feminine is formed as -antī́"), ("ptp_med", "This participle is formed by adding -māna- to a thematic stem"), ("futp", "Formed from the future stem just as the present participle"), ("futp_at", "Just as in the present, it can be formed by simply dropping"), ("futp_med", "Similarly, the middle form is obtained by adding -māna-"),
        ("gdv", "The gerundive is a future passive prescriptive participle"), ("gdv_form", "This is made by affixing -ya-"), ("perfp", "The perfect participle is a past active participle"), ("aorp", "The aorist participle used rarely"), ("inf", "The infinitive originates as the accusative form"),
        ("ger", "There exists a non-finite form in Sanskrit termed gerund"), ("ger_form", "It is formed using -tvā́ or -ya"), ("ger_t", "The -tvā́ formation is similar"), ("passiva", "The passive is very similar in formation to the dív-class"))
    for chave, comeco in FR_PART:
        try: verbos_wp["frases"][chave] = {"valor": acha(vb, comeco)[:700], "url": U_VB}
        except Exception: pass
    def _depois(comeco, padrao, n=12):
        i0 = next((i for i, l in enumerate(vb) if l.startswith(comeco)), None); out = []
        if i0 is None: return out
        for l in vb[i0 + 1:i0 + 1 + n]:
            if re.match(padrao, l): out.append(l)
            elif out: break
        return out
    verbos_wp["listas"] = {"gdv": _depois("This is made by affixing -ya-", r"^[^ |]+-$"), "inf": _depois("The infinitive originates as the accusative form", r"^√"), "ger": _depois("The -tvā́ formation is similar", r"^√"),
        "ppp": _depois("Examples", r"^\| √", 8), "futp_at": _depois("Just as in the present, it can be formed by simply dropping", r"^\S+ -> "), "futp_med": _depois("Similarly, the middle form is obtained", r"^\S+-$"), "ptp_med": _depois("This participle is formed by adding -māna-", r"^\S+-$"),
        "perfp": _depois("This is formed by adding -vā́ṅs in the active", r"^√"), "tab_ni": _depois("The different possible forms for a couple of representative verbs", r"^\| (Present|Perfect|Future):", 10), "url": U_VB}
    # as tabelas-modelo: as três linhas (3rd, 2nd, 1st) depois de cada frase de regra
    for chave, comeco in (("pres_tem", "The present indicative takes primary endings"), ("impf_tem", "The imperfect takes the augment and secondary endings"), ("opt_tem", "The present optative takes the suffix -e"), ("imp_tem", "The imperative has its own set of special endings"),
                          ("pres_atem", "The alternate forms for class 3"), ("impf_atem", "The imperfect uses the two stems in the same way"), ("opt_atem", "The optative takes the suffix -yā́- in the active"), ("imp_atem", "The 2nd person active may have no ending"),
                          ("perf_kr", "Most verbs ending in consonants behave as seṭ in the perfect"), ("aor_gam", "From √gam- and √dā-"), ("fut_kr", "The simple future stem is formed with the suffix"), ("fut_peri_da", "The periphrastic future is formed by first deriving"), ("cond_kr", "There is also a conditional, formed from the future stem")):
        i0 = next((i for i, l in enumerate(vb) if l.startswith(comeco)), None)
        if i0 is None: continue
        linhas = [l for l in vb[i0 + 1:i0 + 8] if re.match(r"^\| (3rd|2nd|1st) \|", l)]
        verbos_wp["modelos"][chave] = {"valor": linhas, "url": U_VB}
# ---- compostos (SG13): Wikipedia (en), "Sanskrit compound": frases de regra e as tabelas de exemplos de cada tipo ----
U_CP = "https://en.wikipedia.org/wiki/Sanskrit_compound"
compostos = {"frases": {}, "tipos": [], "bv_pares": [], "url": U_CP}
arq_cp = os.path.join(P, "html", "wp_Sanskrit_compound.txt")
if os.path.exists(arq_cp):
    cp = [l.strip() for l in open(arq_cp, encoding="utf-8").read().split("\n")]
    FR_CP = (("intro", "Sanskrit inherits from its parent"), ("intro2", "However, Sanskrit, especially in the later stages"), ("def", "In Sanskrit, as in Proto-Indo-European, a compound is formed by taking the stem-form"), ("rec", "In the later language, this process can be repeated recursively"),
        ("vigraha", "The process of 'resolving' the compound"), ("classes", "Broadly, compounds can be divided into two classes"), ("endo", "An endocentric compound, usually called determinative"), ("exo", "An exocentric compound refers to something outside"), ("bahu_ex", "'bahu·vrīhi' →"),
        ("trad", "In traditional Sanskrit grammar, compounds are divided"), ("heranca", "The first two of these, tatpuruṣa and bahuvrīhi"), ("tp", "A tatpuruṣa is an endocentric compound composed of two elements"), ("tp_var", "Based on the grammatical nature of the attributive member"), ("tp_prop", "The first member here is an attributive in an oblique relationship"),
        ("kd", "In a karmadhāraya-tatpuruṣa compound"), ("dg", "In essence dvigu can refer"), ("nn", "In a nañ-tatpuruṣa compound"), ("up", "These are composed of a second member that occurs only in a compound"), ("al", "In an aluk-tatpuruṣa compound"), ("dv", "These consist of two or more noun stems connected"),
        ("itar", "The result of itaretara-dvandva"), ("sama", "Words may be organised in a compound to form a metonym"), ("eka", "Some Sanskrit grammarians identify a third kind"), ("amre", "Āmreḍita compounds are used to express"), ("bv", "Bahuvrīhi is an exocentric compound"), ("bv_trad", "A bahuvrīhi compound can often be translated"),
        ("bv_acento", "The second element could essentially have been a noun"), ("db", "When the first element of a bahuvrīhi is a numeral"), ("av", "Avyayībhāvas ('indeclinable') are adverbial compounds"), ("nota_tp", "↑ The word tatpuruṣa"), ("nota_dvigu", "↑ The word dvi·gu itself"), ("coulson", '↑ "In Vedic, noun compounds are hardly more frequent'), ("nota_bahu", "↑ 'much-riced'"))
    for chave, comeco in FR_CP:
        try: compostos["frases"][chave] = {"valor": acha(cp, comeco)[:900], "url": U_CP}
        except Exception: pass
    SEC = (("Tatpuruṣa proper", "tp"), ("Karmadhāraya-tatpuruṣa", "kd"), ("Dvigu-tatpuruṣa", "dg"), ("Nañ-tatpuruṣa", "nn"), ("Upapada-tatpuruṣa", "up"), ("Aluk-tatpuruṣa", "al"), ("Itaretara-dvandva", "dv"), ("Samāhāra-dvandva", "sd"), ("Ekaśeṣa-dvandva", "es"), ("Bahuvrīhi (possessive)", "bv"), ("Dvigu-bahuvrīhi", "db"), ("Avyayībhāva (adverbial)", "av"))
    i0 = next((i for i, l in enumerate(cp) if l.startswith("The following sections give an outline")), 0); atual = None
    for l in cp[i0:]:
        if l.startswith("See also"): break
        sec = [t for nome, t in SEC if l.startswith(nome)]
        if sec: atual = {"id": sec[0], "titulo": l.replace("[edit]", "").strip(), "exemplos": []}; compostos["tipos"].append(atual); continue
        if atual and l.startswith("| ") and not re.match(r"^\| (Word|First Element|Compound) ", l):
            c = [y.strip() for y in l.strip("|").split("|")]
            if len(c) >= 2: atual["exemplos"].append({"valor": l, "colunas": c})
        m = re.match(r"^(\S+), '(.+?)' ⇒ (\S+), '(.+?)'$", l)
        if m: compostos["bv_pares"].append({"valor": l, "de": m.group(1), "de_en": m.group(2), "para": m.group(3), "para_en": m.group(4)})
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
# ---- numerais (SG14): Wikipedia (en), "Sanskrit nominals", seção Numerals; indeclináveis: Wikipedia (en), "Sanskrit grammar", seção Indeclinables ----
numerais = {"frases": {}, "url": U_NOM}
if os.path.exists(arq_nom):
    def _lin_depois(comeco, k=1):
        i0 = next((i for i, l in enumerate(nm) if l.startswith(comeco)), None)
        return nm[i0 + k] if i0 is not None else ""
    for chave, comeco in (("conc", "All numbers in Sanskrit can be declined in all the cases"), ("eka", "Éka is declined like a pronominal adjective"), ("comp", "All the numerals may be compounded attributively"), ("um_dez", "The numbers from one to ten, along with cognates")):
        try: numerais["frases"][chave] = {"valor": acha(nm, comeco)[:600], "url": U_NOM}
        except Exception: pass
    i1 = next((i for i, l in enumerate(nm) if l.startswith("| Sanskrit | Latin | Proto-Indo-European")), None)
    numerais["um_dez"] = [nm[i1 + k] for k in range(1, 11)] if i1 is not None else []
    i2 = next((i for i, l in enumerate(nm) if l.startswith("| Masculine | Neuter | Feminine | Masculine | Neuter | Feminine")), None)
    numerais["tri_catur"] = [nm[i2 + k] for k in range(1, 8)] if i2 is not None else []
    numerais["onze"] = _lin_depois("The numbers from 11 to 19 are:"); numerais["dezenas"] = _lin_depois("The tens from 20 to 90 are:"); numerais["juntos"] = _lin_depois("The joint numbers:"); numerais["centenas"] = _lin_depois("The hundreds are:")
    numerais["grandes"] = [l for l in nm if re.match(r"^\| [\d,]{4,} \| \S+$", l)]
    i3 = next((i for i, l in enumerate(nm) if l.startswith("| Compound | Meaning")), None)
    numerais["comp"] = [l for l in nm[(i3 or 0) + 1:(i3 or 0) + 6] if l.startswith("| ") and i3 is not None]
    i4 = next((i for i, l in enumerate(nm) if l.startswith("The ordinal numbers from one to ten are:")), None)
    numerais["ord"] = [nm[i4 + k] for k in range(1, 11)] if i4 is not None else []
    numerais["ord_outros"] = _lin_depois("Other numbers:")
U_GR = "https://en.wikipedia.org/wiki/Sanskrit_grammar"
indecl = {"frases": {}, "url": U_GR}
arq_gr = os.path.join(P, "html", "wp_Sanskrit_grammar.txt")
if os.path.exists(arq_gr):
    gr = [l.strip() for l in open(arq_gr, encoding="utf-8").read().split("\n")]
    for chave, comeco in (("def", "Words that change no form across cases"), ("prep", "In Sanskrit, a preposition is an indeclinable"), ("adv", "In Sanskrit, adverbs are either inherited"), ("adv2", "The typical way of forming an adverb"), ("part", "Particles are used either as expletives or intensives"), ("misc", "A few nouns have only one inflection")):
        try: indecl["frases"][chave] = {"valor": acha(gr, comeco)[:600], "url": U_GR}
        except Exception: pass
    def _bloco(comeco, padrao, n=14):
        i0 = next((i for i, l in enumerate(gr) if l.startswith(comeco)), None); out = []
        if i0 is None: return out
        for l in gr[i0 + 1:i0 + 1 + n]:
            if re.match(padrao, l): out.append(l)
            elif out or l.startswith("[edit]"): break
        return out
    indecl["classes"] = _bloco("Indeclinables can be classified as follows:", r"^[A-Z][a-z]+$")
    indecl["part"] = _bloco("The most common ones are:", r"^\S.* – ")
    indecl["conj"] = _bloco("The following is an enumeration of the main types", r"^\S.* – ")
    indecl["interj"] = _bloco("The main ones in Sanskrit expressing", r"^[A-Z].*: ")
    indecl["misc"] = _bloco("A few nouns have only one inflection", r"^[a-zāīūṛṃḥśṣṇñṅ]+$", 20)
# ---- métrica (SG15): Wikipedia (en), "Shloka" (o verso, as duas regras fixas, dois versos com a escansão) e "Sanskrit prosody" (sílaba leve e pesada, gaṇas, metros) ----
U_SH = "https://en.wikipedia.org/wiki/Shloka"; U_PR = "https://en.wikipedia.org/wiki/Sanskrit_prosody"
metrica = {"frases": {}, "versos": [], "ganas": [], "metros": [], "pes": []}
arq_sh = os.path.join(P, "html", "wp_Shloka.txt"); arq_pr = os.path.join(P, "html", "wp_Sanskrit_prosody.txt")
if os.path.exists(arq_sh):
    sh = [l.strip() for l in open(arq_sh, encoding="utf-8").read().split("\n")]
    for chave, comeco in (("def", "Shloka or śloka (Sanskrit"), ("forma", "In its usual form it consists of four pādas"), ("uso", "The śloka is the basis for Indian epic poetry"), ("vedico", "The anuṣṭubh is found in Vedic texts"), ("valmiki", "The traditional view is that this form of verse"), ("pathya", "Each 16-syllable hemistich"),
                          ("regras", "Two rules that always apply are"), ("regra1", "1. In both pādas"), ("regra2", "2. In the second pāda"), ("freq", "The pathyā and vipulā half-verses are arranged"), ("iambo", "Noteworthy is the avoidance of an iambic cadence"), ("recita", "When a śloka is recited"), ("ex1", "A typical śloka is the following"), ("ex2", "From the period of high classical Sanskrit literature")):
        try: metrica["frases"][chave] = {"valor": acha(sh, comeco)[:900], "url": U_SH}
        except Exception: pass
    def _verso(comeco, nt_, nm_, ne_):
        i0 = next((i for i, l in enumerate(sh) if l.startswith(comeco)), None)
        if i0 is None: return None
        return {"texto": sh[i0 + 1:i0 + 1 + nt_], "marcas": sh[i0 + 1 + nt_:i0 + 1 + nt_ + nm_], "en": sh[i0 + 1 + nt_ + nm_:i0 + 1 + nt_ + nm_ + ne_], "url": U_SH}
    for ref, comeco, a_, b_, c_ in (("Bhagavad Gita I.1", "A typical śloka is the following", 4, 4, 4), ("Bāṇabhaṭṭa, Harṣacarita (abertura)", "From the period of high classical Sanskrit literature", 2, 2, 2)):
        v = _verso(comeco, a_, b_, c_)
        if v: v["ref"] = ref; metrica["versos"].append(v)
if os.path.exists(arq_pr) and os.path.getsize(arq_pr) > 5000:
    pr = [l.strip() for l in open(arq_pr, encoding="utf-8").read().split("\n")]
    for chave, comeco in (("tipos", "The metres found in classical Sanskrit poetry are classified"), ("silabico", "Syllabic verse (akṣaravṛtta"), ("silquant", "Syllabo-quantitative verse"), ("quant", "Quantitative verse (mātrāvṛtta"), ("pada", "Most of Sanskrit poetry is composed in verses of four lines"), ("laghu", "A syllable is laghu only if its vowel is hrasva"),
                          ("anusvara", "A syllable with an anusvara"), ("guru", "All other syllables are guru"), ("breves", "The hrasva vowels are the short monophthongs"), ("longas", "All other vowels are dirgha"), ("final", "Gangadasa Pandita states"), ("matra", "For measurement by mātrā"), ("excecoes", "The Indian prosody treatises crafted exceptions"),
                          ("estrofe", "A stanza (śloka) is defined in Sanskrit prosody"), ("gana", "Gaṇa (Sanskrit, \"group\") is the technical term"), ("pingala", "Pingala's method described any metre"), ("mnemonico", "The word yamātārājabhānasalagāḥ"), ("lagā", "The mnemonic also encodes"), ("grego", "Sanskrit prosody shares similarities with Greek and Latin prosody"), ("sete", "The seven major ancient Sanskrit metres are")):
        try: metrica["frases"][chave] = {"valor": acha(pr, comeco)[:900], "url": U_PR}
        except Exception: pass
    metrica["ganas"] = [{"valor": l, "url": U_PR} for l in pr if re.match(r"^\S+-gaṇa: \S+ = [LH]-[LH]-[LH]$", l)]
    metrica["metros"] = [{"valor": l, "url": U_PR} for l in pr if re.match(r"^\| (Gayatri|Ushnih|Anushtubh|Brihati|Pankti|Tristubh|Jagati) \| \d+ syllables", l)]
    metrica["pes"] = [{"valor": l, "url": U_PR} for l in pr if re.match(r"^\| [◡–] [◡–]( [◡–])? \| ", l)]
# ---- Bhagavad Gita (Leitura): texto sânscrito do Wikisource em sânscrito (um capítulo por página, versos em <poem> com o número ॥१-१॥) e a tradução
# inglesa de Annie Besant (4ª edição, 1922, domínio público), do Wikisource em inglês, página a página do fac-símile ----
DIG = {ord(a_): b_ for a_, b_ in zip("०१२३४५६७८९", "0123456789")}
gita = {"capitulos": {}, "besant": {}, "fontes": {"sa": "https://sa.wikisource.org/wiki/भगवद्गीता", "besant": "https://en.wikisource.org/wiki/Bhagavad-Gita_(Besant_4th)"}}
for cap, arq in (("1", "sa1.txt"), ("2", "sa2.txt")):
    fg = os.path.join(P, "gita", arq)
    if not os.path.exists(fg): continue
    tg = open(fg, encoding="utf-8").read(); versos = []; fala = None
    for bloco in re.findall(r"<poem>(.*?)</poem>", tg, re.S):
        linhas = []
        for l in bloco.split("\n"):
            l = l.strip()
            if not l: continue
            mf = re.match(r"^'''(.+?)'''$", l)
            if mf:
                if "उवाच" in mf.group(1): fala = mf.group(1).strip()
                continue
            linhas.append(l)
            mn = re.search(r"॥\s*([०-९]+)\s*[-–.]\s*([०-९]+)\s*॥", l)
            if mn:
                c_, n_ = mn.group(1).translate(DIG), mn.group(2).translate(DIG)
                if c_ == cap:
                    texto = [re.sub(r"\s*॥.*?॥\s*$", "", x).replace("।", "").strip() for x in linhas]
                    versos.append({"n": int(n_), "linhas": [x for x in texto if x], "fala": fala, "bruto": " / ".join(linhas)}); fala = None
                linhas = []
    gita["capitulos"][cap] = {"versos": versos, "url": "https://sa.wikisource.org/wiki/भगवद्गीता/" + ("अर्जुनविषादयोगः" if cap == "1" else "साङ्ख्ययोगः")}
# Besant: junta as páginas do fac-símile, na ordem, e separa por verso pelo número entre parênteses no fim de cada um: "…Sanjaya? (1)"
pags = sorted(glob.glob(os.path.join(P, "gita", "bp*.txt")), key=lambda x: int(re.search(r"bp(\d+)", x).group(1)))
if pags:
    bruto = []
    for f in pags:
        t = open(f, encoding="utf-8").read(); t = re.sub(r"<noinclude>.*?</noinclude>", "", t, flags=re.S)
        bruto.append((int(re.search(r"bp(\d+)", f).group(1)), t))
    def _limpa_b(t):
        t = re.sub(r"<ref[^>]*>.*?</ref>", "", t, flags=re.S); t = re.sub(r"<ref[^>]*/>", "", t)
        t = re.sub(r"\{\{hws\|([^|}]*)\|[^}]*\}\}", r"\1", t); t = re.sub(r"\{\{hwe\|[^|}]*\|([^}]*)\}\}", r"\1", t)
        for _ in range(4): t = re.sub(r"\{\{(?:sc|smaller|larger|sp|uc|lang\|sa)\|([^{}]*)\}\}", r"\1", t)
        t = re.sub(r"\{\{[^{}]*\}\}", " ", t); t = re.sub(r"\{\{[^{}]*\}\}", " ", t); t = re.sub(r"<[^>]+>", " ", t); t = t.replace("''", "")
        return re.sub(r"\s+", " ", t).strip()
    gita["besant"]["discursos"] = {}
    for cap in ("1", "2"):
        fb = os.path.join(P, "gita", "besant" + cap + ".txt")
        if not os.path.exists(fb): continue
        mr = re.search(r"from=(\d+) to=(\d+)", open(fb, encoding="utf-8").read())
        if not mr: continue
        ini, fim = int(mr.group(1)), int(mr.group(2)); pgs = [t for n_, t in bruto if ini <= n_ <= fim]
        if len(pgs) != fim - ini + 1: gita["besant"]["discursos"][cap] = {"incompleto": [ini, fim, len(pgs)]}; continue
        tudo = "\n".join(pgs); versos = []; pos = 0; fala = None
        for mm in re.finditer(r"\{\{float right\|\{\{larger\|\((\d+)\)\}\}\}\}", tudo):
            trecho = tudo[pos:mm.start()]; pos = mm.end()
            sa = re.findall(r"\{\{lang block\|sa\|(.*?)\}\}", trecho, re.S); trad = re.sub(r"\{\{lang block\|sa\|.*?\}\}", " ", trecho, flags=re.S)
            mfala = re.findall(r"\{\{c\|([^{}]*? said:?)\}\}", trad); trad = re.sub(r"\{\{c\|[^{}]*\}\}", " ", trad)
            sa_l = [re.sub(r"\s*॥.*?॥\s*$", "", x).replace("।", "").strip() for x in " ".join(sa).split("\n") if x.strip()] if sa else []
            versos.append({"n": int(mm.group(1)), "en": _limpa_b(trad), "fala": mfala[-1].strip() if mfala else None, "sa": [x for x in sa_l if x], "trecho": trecho.strip()[:1200]})
        gita["besant"]["discursos"][cap] = {"versos": versos, "paginas": [ini, fim], "url": "https://en.wikisource.org/wiki/Bhagavad-Gita_(Besant_4th)/Discourse_" + cap}
# ---- indeclináveis do dicionário (Leitura): Wiktionary (en), verbete renderizado (pasta ind/): classe (o título da seção) e definições ----
indic = {}
POS_OK = ("Particle", "Adverb", "Conjunction", "Preposition", "Postposition", "Interjection", "Pronoun", "Determiner", "Prefix", "Noun", "Adjective", "Verb", "Numeral")
for f in sorted(glob.glob(os.path.join(P, "ind", "*.html"))):
    w = os.path.basename(f)[:-5]; pagina = open(f, encoding="utf-8").read()
    msec = re.search(r'<h2 id="Sanskrit">.*?(?=<h2 id="|\Z)', pagina, re.S)
    if not msec: continue
    sec = msec.group(0); entradas = []
    partes = re.split(r'<h[345] id="([A-Za-z_0-9]+)"', sec)
    for k in range(1, len(partes) - 1, 2):
        pos = re.sub(r"_\d+$", "", partes[k])
        if pos not in POS_OK: continue
        mol = re.search(r"<ol>(.*?)</ol>", partes[k + 1], re.S); defs = []
        if mol:
            for li in re.findall(r"<li>(.*?)(?=<li>|\Z)", mol.group(1), re.S):
                t = re.sub(r"\s+", " ", _txt(re.split(r"<dl>|<ul>|<ol>", li)[0]))
                if t: defs.append(t[:200])
        if defs: entradas.append({"pos": pos, "defs": defs[:8]})
    if entradas: indic[w] = {"entradas": entradas, "fonte": "Wiktionary (en): " + w, "url": "https://en.wiktionary.org/wiki/" + w}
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

# ---- aba Leitura: ordem das letras (tabela bārākhaḍī da Wikipedia), subhāṣitas (Wikipedia) e a tradução de Edwin Arnold (Wikisource)
_dh = open(os.path.join(P, "html", "wp_Devanagari.html"), encoding="utf-8").read()
_i = _dh.find("Barakhadi table</caption>"); _j = _dh.rfind("<table", 0, _i); _tb = _dh[_j:_dh.find("</table>", _j)]
_rows = re.findall(r"<tr.*?</tr>", _tb, re.S)
def _cells(r): return [_html.unescape(re.sub(r"<[^>]+>", "", c)).strip() for c in re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", r, re.S)]
_fr = [l for l in dev if "each in alphabetical order" in l]
ordem = {"vogais": [c for c in _cells(_rows[0]) if c], "consoantes": [_cells(r)[0].rstrip("-") for r in _rows[1:] if _cells(r) and _cells(r)[0]], "frase": _fr[0].strip() if _fr else "", "fonte": "Wikipedia (en): Devanagari, tabela Barakhadi", "url": U_DEV + "#Barakhadi"}
if len(ordem["consoantes"]) < 33 or not ordem["frase"]: erros.append("ordem das letras: tabela ou frase não achada")
leit = {"subh": [], "arnold": {}}
_pl = os.path.join(P, "leit")
if os.path.exists(os.path.join(_pl, "subh.txt")):
    _s = open(os.path.join(_pl, "subh.txt"), encoding="utf-8").read()
    for m in re.finditer(r"\{\{Verse translation\|italicsoff=y\|\n(.*?)\n\|(?:attr1=([^|]*)\|)?\n(.*?)\}\}", _s, re.S):
        sa = [l.strip() for l in m.group(1).split("\n") if l.strip()]; en = re.sub(r"<ref.*?(</ref>|/>)", "", m.group(3), flags=re.S)
        ante = _s[:m.start()].rstrip().split("\n")[-1]
        leit["subh"].append({"sa": sa, "en": [l.strip() for l in en.split("\n") if l.strip()], "obra": (m.group(2) or "").strip(), "antes": re.sub("'{2,3}", "", ante).strip(), "trecho": m.group(0)[:1200], "fonte": "Wikipedia (en): Subhashita", "url": "https://en.wikipedia.org/wiki/Subhashita"})
    _def = re.search("A '{3}subhashita'{3}.*", _s); leit["subh_def"] = re.sub(r"<ref.*?(</ref>|/>)", "", _def.group(0)) if _def else ""
    leit["subh_frases"] = [re.sub(r"<ref.*?(</ref>|/>)", "", l).strip() for l in _s.split("\n") if l.startswith("Subhashitas in Sanskrit are short") or l.startswith("Subhashitas are structured") or l.startswith("The authors of most Subhashita")]
for _c in ("1", "2"):
    _f = os.path.join(_pl, f"arnold{_c}.txt")
    if os.path.exists(_f):
        _a = open(_f, encoding="utf-8").read()
        if "Wikimedia Error" in _a: continue
        _a = re.sub(r"\{\{.*?\}\}", "", _a, flags=re.S); _a = re.sub(r"</?br ?/?>|<[^>]+>", "", _a); _a = re.sub("'{2,3}", "", _a)
        leit["arnold"][_c] = {"texto": _a.strip(), "fonte": "Edwin Arnold, The Song Celestial (1885), Wikisource em inglês", "url": "https://en.wikisource.org/wiki/The_Bhagavad_Gita_(Arnold_translation)/Chapter_" + _c}
if erros: print("\n".join(erros)); sys.exit(1)
saida = {"_meta": {"gerado_por": "tools/sanscrito/monta-dados.py", "gerado_em": str(datetime.date.today()), "regra": "todo valor é fatia literal do texto da página baixada; trecho é a linha de onde saiu", "baixado_com": "curl -sS -A curl, um pedido por vez, com pausa; Wikipedia em HTML convertido em texto (células separadas por |); Wiktionary com action=raw", "licenca": "Wikipedia e Wiktionary: CC BY-SA 4.0"},
         "cabecalhos": {"vogais": cab_v, "consoantes": cab_c, "url": U_DEV}, "letras": letras, "conjuntos": conjuntos, "sandhi_vogal": sandhi_v, "sandhi_consoante": sandhi_c, "declinacoes": declin, "conjugacoes": conj, "verbos": verbos_wp, "compostos": compostos, "numerais": numerais, "indeclinaveis": indecl, "metrica": metrica, "gita": gita, "indic": indic, "casos": casos_wp, "frases_fonte": {k: {"valor": v, "url": U_IPA if k == "ipa_chave" else U_DEV} for k, v in frases_fonte.items()}, "palavras": palavras}
saida["ordem"] = ordem; saida["leitura"] = leit
json.dump(saida, open(os.path.join(R, "dadosS.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(conjuntos), "conjuntos:", " ".join(c["dev"] + "=" + c["leitura_fonte"] for c in conjuntos))
print(len(conj), "verbos com conjugação:", "; ".join(w + " [" + " / ".join(t["titulo"].split(":")[0] for t in d["tabelas"]) + "] " + (d["cabeca"][0] if d["cabeca"] else "?") for w, d in conj.items()))
print("Wikipedia, listas de formas não finitas:", {k: len(v) for k, v in verbos_wp.get("listas", {}).items() if k != "url"})
print("Wikipedia, compostos:", len(compostos["frases"]), "frases;", {t["id"]: len(t["exemplos"]) for t in compostos["tipos"]}, "; pares de acento:", len(compostos["bv_pares"]))
print("Wikipedia, numerais:", {k: (len(v) if isinstance(v, (list, dict)) else v[:40]) for k, v in numerais.items() if k != "url"})
print("Wikipedia, indeclináveis:", {k: len(v) for k, v in indecl.items() if k != "url"})
print("Wikipedia, métrica:", {k: len(v) for k, v in metrica.items()})
print("Gita:", {c: len(v["versos"]) for c, v in gita["capitulos"].items()}, "versos; tradução de Besant:", {c: (len(v["versos"]) if "versos" in v else v) for c, v in gita["besant"].get("discursos", {}).items()})
print("indeclináveis do dicionário:", len(indic), "; ".join(w + " " + "/".join(e["pos"] for e in d["entradas"]) for w, d in indic.items()))
print("Wikipedia, verbos:", len(verbos_wp["frases"]), "frases,", len(verbos_wp["classes"]), "classes,", len(verbos_wp["terminacoes"]), "linhas de terminações,", {k: len(v["valor"]) for k, v in verbos_wp["modelos"].items()})
print(len(declin), "palavras com declinação:", "; ".join(w + " [" + " / ".join(t["titulo"].split(" declension")[0] for t in d["tabelas"]) + "]" for w, d in declin.items()))
print(len(sandhi_c["tabelas"]), "tabelas de sandhi de consoante:", "; ".join(t["base_leitura"] + " " + str(len(t["linhas"])) for t in sandhi_c["tabelas"]), "| regra s/r:", bool(sandhi_c["regra_s_r"]), "| notas:", len(sandhi_c["notas"]))
print(len(sandhi_v["exemplos"]), "exemplos de sandhi de vogal; regras:", " ".join(sandhi_v["regras"]))
for x in sandhi_v["exemplos"]: print("  §", x["par"], x["dev"], "|", x["leitura_whitney"], "|", x["partes_whitney"])
print(len(letras), "letras;", len(palavras), "palavras;", sum(len(d["citacoes"]) for p in palavras.values() for e in p["entradas"] for d in e["defs"]), "citações")
for L in letras: print(L["dev"], L["iast"], L["ipa_devanagari"], L["lugar_fonte"], L.get("coluna", ""), (L["pronuncia"] or {}).get("ipa"), "|", (L["pronuncia"] or {}).get("aprox_en"))
