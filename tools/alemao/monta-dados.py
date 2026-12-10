#!/usr/bin/env python3
"""Monta tools/alemao/dadosD.json a partir das páginas baixadas (pasta dada como argumento).
Uso: python3 -I tools/alemao/monta-dados.py <pasta>
  <pasta>/wp/<Página>.html   páginas da Wikipedia em inglês (HTML como o site entrega)
  <pasta>/wt/<palavra>.html  verbetes do Wiktionary em inglês (um por palavra)
Regra: todo "valor" é fatia literal do texto da página; "trecho" é a linha de onde saiu. Nada é escrito de memória aqui.
O que não for encontrado como o coletor espera vira erro e o arquivo não é gravado.
Licença das fontes (lida nas próprias páginas): CC BY-SA 4.0 e GFDL."""
import json, os, re, sys, glob, html, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from html2txt import converte
P = sys.argv[1]
R = os.path.dirname(os.path.abspath(__file__))
WP = "https://en.wikipedia.org/wiki/"; WT = "https://en.wiktionary.org/wiki/"
erros = []
def pagina(nome):
    return converte(open(os.path.join(P, "wp", nome + ".html"), encoding="utf-8").read()).split("\n")
def secao(linhas, titulo, ate=None):
    """linhas entre '== titulo ==' e o próximo título (ou o título 'ate')"""
    i = [k for k, l in enumerate(linhas) if l == "== %s ==" % titulo]
    if len(i) != 1: erros.append("seção não encontrada (ou repetida): " + titulo); return []
    j = i[0] + 1
    while j < len(linhas) and not (linhas[j] == "== %s ==" % ate if ate else linhas[j].startswith("== ")): j += 1
    return linhas[i[0] + 1:j]
cel = lambda l: [c.strip() for c in l.lstrip("| ").split(" | ")] if l.startswith("|") else []

# ================= ortografia (Wikipedia: German orthography) =================
ort = pagina("German_orthography"); U_ORT = WP + "German_orthography"
alfabeto = []
for sec, esp in (("Basic alphabet", False), ("Special letters", True)):
    for l in secao(ort, sec):
        c = cel(l)
        if len(c) == 5 and len(c[0]) == 1 and len(c[1]) == 1 and c[0].lower() in (c[1], "ß" if c[0] == "ẞ" else c[1]):
            alfabeto.append({"M": c[0], "m": c[1], "nome": c[2], "ipa_nome": c[3], "soletrar": c[4], "especial": esp, "fonte": "Wikipedia (en): German orthography, tabela '%s'" % sec, "url": U_ORT, "trecho": l})
if len(alfabeto) != 30: erros.append("alfabeto: esperava 30 letras, achei %d" % len(alfabeto))

consoantes = []; graf = None
for l in secao(ort, "Consonants"):
    c = cel(l)
    if not c or c[0] == "Grapheme(s)": continue
    if len(c) >= 3 and re.search(r"\[|silent|same as", c[2]): graf = c[0]; ctx, som, nota = c[1], c[2], (c[3] if len(c) > 3 else "")
    elif len(c) >= 2 and re.search(r"\[|silent|same as", c[1]): ctx, som, nota = c[0], c[1], (c[2] if len(c) > 2 else "")
    else: erros.append("consoantes: linha estranha: " + l); continue
    consoantes.append({"grafema": graf, "contexto": "" if ctx == graf else ctx, "som": som, "nota": nota, "fonte": "Wikipedia (en): German orthography, tabela de consoantes", "url": U_ORT, "trecho": l})
if len(consoantes) < 55: erros.append("consoantes: poucas linhas (%d)" % len(consoantes))

def lista_vogais(sec, tipo):
    r = []
    for l in secao(ort, sec):
        m = re.match(r"^⟨([^⟩]+)⟩:? \[([^\]]+)\](?: or \[([^\]]+)\])?(?: \(([^)]*)\))? as in (\S+) ['‘]([^'’]+)['’]", l)
        if m: r.append({"tipo": tipo, "grafemas": [x.strip() for x in m.group(1).split(",")], "som": "[" + m.group(2) + "]", "som2": "[" + m.group(3) + "]" if m.group(3) else "", "obs": m.group(4) or "", "palavra": m.group(5), "en": m.group(6), "fonte": "Wikipedia (en): German orthography, seção '%s'" % sec, "url": U_ORT, "trecho": l})
    return r
vogais = lista_vogais("Short vowels", "curta") + lista_vogais("Long vowels", "longa") + lista_vogais("Diphthongs", "ditongo")
if [sum(1 for v in vogais if v["tipo"] == t) for t in ("curta", "longa", "ditongo")] != [9, 10, 3]: erros.append("vogais: contagem inesperada " + str([(v["tipo"], v["grafemas"]) for v in vogais]))

# frases de regra: cada chave leva o começo da frase; a frase inteira (até o ponto final) tem de aparecer uma vez só na página
def frase(linhas, comeco, fim=None, nome=""):
    ach = [l for l in linhas if comeco in l]
    if len(ach) != 1: erros.append("frase não encontrada (ou repetida %dx): %s" % (len(ach), comeco)); return None
    l = ach[0]; i = l.index(comeco)
    if fim:
        j = l.find(fim, i)
        if j < 0: erros.append("fim da frase não encontrado: " + comeco); return None
        v = l[i:j + len(fim)]
    else:
        m = re.search(r"\.(?= [A-Z⟨]|$)", l[i:]); v = l[i:i + m.end()] if m else l[i:]
    return {"valor": v, "trecho": l[:600]}
notas = {}
def nota(chave, linhas, url, comeco, fim=None):
    f = frase(linhas, comeco, fim)
    if f: f["url"] = url; notas[chave] = f
nota("alf_26_4", ort, U_ORT, "The modern German alphabet consists of")
nota("alf_especiais", ort, U_ORT, "German has four special letters;", "scharfes S \"sharp s\").")
nota("alf_contagem", ort, U_ORT, "While the Council for German Orthography considers", "(counting all special letters separately).")
nota("eszett_maiusculo", ort, U_ORT, "Capital ẞ was declared an official letter")
nota("umlaut_o_que", ort, U_ORT, "The accented letters ⟨ä, ö, ü⟩ are used to indicate the presence of umlauts", "(fronting of back vowels).")
nota("umlaut_ae", ort, U_ORT, "When it is not possible to use the umlauts", "postvocalic-⟨e⟩ convention;")
nota("umlaut_neue", ort, U_ORT, "Consider, for example, das neue Buch", "das neü Buch,")
nota("eszett_uso", ort, U_ORT, "Eszett or scharfes S (⟨ß⟩) represents the \"s\" sound.")
nota("eszett_longa", ort, U_ORT, "In the current orthography, the letter is used only after long vowels and diphthongs.")
nota("eszett_suica", ort, U_ORT, "It is not used in Switzerland and Liechtenstein.")
nota("eszett_ss", ort, U_ORT, "The proper transcription when it cannot be used is ⟨ss⟩", "⟨ss⟩")
nota("eszett_massen", ort, U_ORT, "one such case is in Maßen", "\"in large amounts\".")
nota("eszett_vogal", ort, U_ORT, "⟨ß⟩ indicates that the preceding vowel is long, e.g. Straße", "'host'/'lot'.")
nota("maiuscula", ort, U_ORT, "A typical feature of German spelling is the general capitalization of nouns")
nota("compostos", ort, U_ORT, "Compound words, including nouns, are usually written together", "'table lamp')")
nota("longa_nao_regular", ort, U_ORT, "Even though vowel length is phonemic in German, it is not consistently represented.")
nota("longa_aberta", ort, U_ORT, "A vowel in an open syllable (a free vowel) is long", "sa-gen ('to say').")
nota("longa_ie", ort, U_ORT, "Mostly, the long vowel /iː/ is represented in writing by the digraph ⟨ie⟩", "hier ('here').")
nota("longa_h", ort, U_ORT, "A silent ⟨h⟩ indicates the vowel length in certain cases.")
nota("longa_dobrada", ort, U_ORT, "The letters ⟨a, e, o⟩ are doubled in a few words that have long vowels", "Moor ('moor').")
nota("curta_dupla", ort, U_ORT, "A doubled consonant after a vowel indicates that the vowel is short", "/kaːm/.")
nota("curta_ck_tz", ort, U_ORT, "Two consonants are not doubled: ⟨k⟩, which is replaced by ⟨ck⟩", "replaced by ⟨tz⟩.")
nota("dupla_som", ort, U_ORT, "Double consonants are pronounced as single consonants, except in compound words.")
nota("t_ei", ort, U_ORT, "⟨ei⟩: This digraph represents the diphthong /aɪ̯/.")
nota("t_eu", ort, U_ORT, "⟨eu⟩: This digraph represents the diphthong [ɔʏ̯]", "it is spelled ⟨äu⟩.")
nota("t_st_sp", ort, U_ORT, "⟨st, sp⟩: At the beginning of a word or syllable, these digraphs are pronounced [ʃt, ʃp].")
nota("t_v", ort, U_ORT, "⟨v⟩: The letter ⟨v⟩ occurs only in a few native words, and then it represents /f/.")
nota("t_w", ort, U_ORT, "⟨w⟩: The letter ⟨w⟩ represents the sound /v/.")
nota("t_z", ort, U_ORT, "⟨z⟩: The letter ⟨z⟩ represents the sound /t͡s/.")
nota("t_qu", ort, U_ORT, "The letter ⟨q⟩ in German appears only in the sequence ⟨qu⟩ (/kv/)", "(/kv/)")
nota("t_c", ort, U_ORT, "Except for the common sequences sch (/ʃ/), ch ([x] or [ç]) and ck (/k/), the letter ⟨c⟩ appears only in loanwords or in proper nouns.")
nota("t_ph_y", ort, U_ORT, "For technical terms, the foreign spelling is often retained such as ⟨ph⟩ /f/ or ⟨y⟩ /yː/ in the word Physik", "of Greek origin.")
nota("ordem_dic", ort, U_ORT, "Treat them like their base characters, as if the umlaut were not present", "(Fuß \"foot\").")
nota("ordem_eszett", ort, U_ORT, "Eszett is sorted as though it were ⟨ss⟩.")
nota("e_final", ort, U_ORT, "⟨e⟩: [ə] as in Ochse 'ox'", "'ox'")
nota("er_final", ort, U_ORT, "⟨er⟩ [ɐ] or [ɛɐ̯], as in Wasser 'water'", "'water'")
nota("artigo_longo", ort, U_ORT, "The German definite article is pronounced with long vowels in the forms der, dem, den, die, but with short vowels in the forms das and des.")
nota("monossilabo", ort, U_ORT, "Most one-syllable words that end in a single consonant are pronounced with long vowels, but there are some exceptions such as an, das, es, in, mit, and von.")

nota("passaporte", ort, U_ORT, "German names containing umlauts (⟨ä, ö, ü⟩) and/or ⟨ß⟩ are spelled in the correct way", "⟨Weiß⟩ becomes ⟨WEISS⟩")
fon = pagina("Standard_German_phonology"); U_FON = WP + "Standard_German_phonology"
nota("ich_ach", fon, U_FON, "Ich-Laut is the voiceless palatal fricative [ç]", "'alas').")
nota("ich_ach_dist", fon, U_FON, "In German, these two sounds are allophones occurring in complementary distribution.")
nota("ich_ach_onde", fon, U_FON, "The allophone [x] occurs after back vowels and /a aː/", "(for instance in Furcht [fʊʁçt] 'fear'")
nota("chen", fon, U_FON, "The diminutive suffix -chen is always pronounced with an ich-Laut [-çən].")
nota("final_sul", fon, U_FON, "However, in Southern Standard German, in Swiss Standard German and Austrian Standard German, final-obstruent devoicing does not occur", "does not occur")

# ================= gênero e plural (Wikipedia: Grammatical gender in German; German nouns) =================
gg = pagina("Grammatical_gender_in_German"); U_GG = WP + "Grammatical_gender_in_German"
G3 = (("Masculine", "m"), ("Feminine", "f"), ("Neuter", "n"))
genero = {"sufixos": {}, "indicacoes": {}, "sentidos": [], "fonte": "Wikipedia (en): Grammatical gender in German", "url": U_GG}
for nome, g in G3:
    i = [k for k, l in enumerate(gg) if l.startswith("| %s endings | %s gender indications" % (nome, nome))]
    if len(i) != 1: erros.append("gênero: cabeçalho das terminações não encontrado: " + nome); continue
    c = cel(gg[i[0] + 1])
    if len(c) != 2 or not c[0].startswith("-"): erros.append("gênero: linha das terminações fora do formato: " + gg[i[0] + 1][:80]); continue
    genero["sufixos"][g] = {"valores": [x.strip() for x in c[0].split(",")], "trecho": gg[i[0] + 1][:300]}
    ind = [c[1]]; k = i[0] + 2
    while k < len(gg) and gg[k].startswith("| ") and " endings | " not in gg[k] and len(cel(gg[k])) == 1: ind.append(cel(gg[k])[0]); k += 1
    genero["indicacoes"][g] = ind
i = [k for k, l in enumerate(gg) if l.startswith("| Masculine (der) | ")]
if len(i) != 1: erros.append("gênero: tabela dos sentidos não encontrada")
else:
    k = i[0]; g = None
    while k < len(gg) and gg[k].startswith("| "):
        c = cel(gg[k]); m = re.match(r"^(Masculine|Feminine|Neuter) \((der|die|das)\)$", c[0])
        if m: g = dict(G3)[m.group(1)]; c = c[1:]
        if c and c[0]: genero["sentidos"].append({"g": g, "en": c[0], "mas": c[1] if len(c) > 1 else "", "trecho": gg[k][:300]})
        k += 1
    if len(genero["sentidos"]) < 20: erros.append("gênero: poucas linhas de sentido (%d)" % len(genero["sentidos"]))
nota("gen_tres", gg, U_GG, "All German nouns are included in one of three genders: masculine, feminine or neuter.")
nota("gen_artigo", gg, U_GG, "In German, it is useful to memorize nouns with their accompanying definite article in order to remember their gender.")
nota("gen_80", gg, U_GG, "However, for about 80% of nouns, the grammatical gender can be deduced from their singular and plural forms and their meaning.")
nota("gen_sufixos", gg, U_GG, "Derivational suffixes in particular, together with most noun endings, consistently relate with specific genders", "(as reflected in the first column).")
nota("gen_nao_regra", gg, U_GG, "Nevertheless, the details in the second column are not solid rules, and their irregularities should be noted.")
nota("gen_sentido", gg, U_GG, "The gender of many nouns can be seen by their meaning.")
nota("gen_sentido_perde", gg, U_GG, "However, in almost all circumstances, the rules in the paragraph above override those given here.")
nota("gen_composto", gg, U_GG, "Compound words usually carry the gender of their last element.")
nota("gen_ung", gg, U_GG, "When -ung is used as a suffix to create a noun from a verb, the result is always feminine, e.g. die Bildung (from bilden).")
nota("gen_ung_exc", gg, U_GG, "A few exceptions exist where -ung derives from the verb's stem, such as der Sprung (from springen) and der Schwung (from schwingen)", "(from schwingen)")
nota("gen_in_quimica", gg, U_GG, "Chemical terms which end in -in (pronounced [iːn]) are neuter (das Benzin, das Protein).")
nota("gen_e_neutros", gg, U_GG, "A few neuter nouns, the most common of which are: das Auge, das Ende", "das Regime.")
nota("gen_e_masc", gg, U_GG, "Nine exceptional masculines: der Buchstabe, der Friede", "der Wille")
nota("gen_e_fracos", gg, U_GG, "The weak masculines which are names of male persons and animals: der Affe, der Bote, der Hase, der Junge, der Löwe", "der Löwe")
nota("gen_us_exc", gg, U_GG, "Except das Genus (gender), das Korpus", "das Tor (gate).")
nota("gen_ma_exc", gg, U_GG, "Excluding die Firma, die Insel", "der Zement.")
nota("gen_a_exc", gg, U_GG, "Apart from das Sofa, das Genie", "das Purpur.")
nota("gen_dois", gg, U_GG, "There are a number of words with two meanings distinguished by gender.")
nota("gen_mono", gg, U_GG, "Monosyllabic nouns from verbs are often masculine", "mainly masculine.")
gn = pagina("German_nouns"); U_GN = WP + "German_nouns"
nota("nom_propriedades", gn, U_GN, "As in many related Indo-European languages, German nouns possess a grammatical gender; the three genders are masculine, feminine, and neuter.")
nota("nom_objetos", gn, U_GN, "Words for objects without obvious masculine or feminine characteristics like 'bridge' or 'rock' can be masculine, feminine, or neuter.")
nota("nom_maiuscula", gn, U_GN, "German is unusual among languages using the Latin alphabet in that all nouns are always capitalized", "\"das Buch\").")
nota("nom_compostos", gn, U_GN, "Noun compounds are written together with no spacing", "\"Spionagesatellit\").")
# DL06: compostos (seção "Compounds" da mesma página)
nota("cp_ilimitado", gn, U_GN, "As in other Germanic languages, German nouns can be compound in effectively unlimited numbers")
nota("cp_junto", gn, U_GN, "Unlike English compounds, German compound nouns are usually written together as a single word", "Rinderwahn.")
nota("cp_genero", gn, U_GN, "Compound nouns take the gender of the last component noun (the head).")
nota("cp_hifen", gn, U_GN, "In special cases, German compounds are hyphenated", "(\"100 percent\").")
nota("cp_fugen", gn, U_GN, "In addition, there is the grammatical feature of the Fugen-", "genitive case of the first noun")
nota("cp_fugen_regra", gn, U_GN, "In many instances, the compound is acceptable both with and without the", "cannot be deduced from grammatical rules")
nota("cp_fugen_suf", gn, U_GN, "Occurrence of the Fugen-", "but there are exceptions.")
nota("cp_elipse", gn, U_GN, "To reduce length or to highlight distinctions, a first or final part of a compound is sometimes mentioned only once but applies to more than one compound noun.")
nota("pl_formas", gn, U_GN, "Plurals are normally formed by adding -e, -en, -er (or nothing) to the noun, and sometimes a vowel is also changed (the umlaut).")
nota("pl_s", gn, U_GN, "Moreover, recent loanwords from French and English often keep the -s plural ending.")
nota("pl_dativo", gn, U_GN, "I: In the dative case, all nouns which do not already have an -n or -s ending add -n.")
nota("nom_tres_formas", gn, U_GN, "Given the nominative singular, genitive singular, and nominative plural of a noun, it is possible to determine its declension.")
classes_decl = []
i = [k for k, l in enumerate(gn) if l.startswith("| Class / Case | Nominative")]
if len(i) != 1: erros.append("German nouns: tabela das classes de declinação não encontrada")
else:
    k = i[0] + 2
    while k < len(gn) and gn[k].startswith("| "):
        c = cel(gn[k])
        if len(c) == 8: classes_decl.append({"classe": c[0], "nom": c[1], "acc": c[2], "dat": c[3], "gen": c[4], "pl": c[5], "plDat": c[6], "exemplo": c[7], "url": U_GN, "trecho": gn[k][:300]})
        k += 1
    if len(classes_decl) != 13: erros.append("German nouns: esperava 12+1 classes de declinação, achei %d" % len(classes_decl))

# ================= sons e exemplos (Wikipedia: Help:IPA/Standard German) =================
U_IPA = WP + "Help:IPA/Standard_German"; sons = []
for l in pagina("Help_IPA_Standard_German"):
    c = cel(l)
    if len(c) == 5 and c[0] and c[0] == c[1] == c[2] and c[3] != c[0] and "{" not in l and "\"" not in l and "[" not in c[3]:
        sons.append({"ipa": c[0], "exemplos": c[3], "ingles": c[4], "fonte": "Wikipedia (en): Help:IPA/Standard German", "url": U_IPA, "trecho": l})
if len(sons) < 30: erros.append("Help:IPA: poucas linhas limpas (%d)" % len(sons))

# ================= artigos (Wikipedia: German declension, German articles) =================
gd = pagina("German_declension"); U_GD = WP + "German_declension"; ga = pagina("German_articles"); U_GA = WP + "German_articles"
CASO4 = {"Nominative": "nom", "Accusative": "acc", "Dative": "dat", "Genitive": "gen"}
def tabelas4(linhas, url):
    """todas as tabelas de quatro linhas (nominativo, acusativo, dativo, genitivo) e quatro colunas (m, f, n, plural), na ordem da página"""
    sai = []; k = 0
    while k < len(linhas):
        c = cel(linhas[k])
        if c and c[0] == "Nominative" and len(c) == 5:
            t = {"url": url, "trecho": " / ".join(linhas[k:k + 4])[:400]}; bom = True
            for j, nome in enumerate(("Nominative", "Accusative", "Dative", "Genitive")):
                cj = cel(linhas[k + j]) if k + j < len(linhas) else []
                if len(cj) != 5 or cj[0] != nome: bom = False; break
                t[CASO4[nome]] = cj[1:]
            if bom: sai.append(t); k += 4; continue
        k += 1
    return sai
i_art = [k for k, l in enumerate(gd) if l == "== Articles =="]; i_nou = [k for k, l in enumerate(gd) if l == "== Nouns =="]
artigos = {"fonte": "Wikipedia (en): German declension", "url": U_GD}
if len(i_art) != 1 or len(i_nou) != 1: erros.append("German declension: seções Articles / Nouns não encontradas")
else:
    tg = tabelas4(gd[i_art[0]:i_nou[0]], U_GD); por = {t["nom"][0]: t for t in tg}
    for chave, nom in (("def", "der"), ("indef", "ein"), ("termDer", "-er"), ("dieser", "dieser"), ("jeder", "jeder"), ("termEin", "–"), ("kein", "kein"), ("dein", "dein"), ("ihr", "ihr"), ("euer", "euer")):
        if nom not in por: erros.append("German declension: tabela que começa em %s não encontrada" % nom)
        else: artigos[chave] = por[nom]
    if len(tg) != 10: erros.append("German declension: esperava 10 tabelas de artigos e determinantes, achei %d" % len(tg))
ta = tabelas4(ga, U_GA); artigos["outra"] = {t["nom"][0]: t for t in ta}
if sorted(artigos["outra"]) != ["-er", "der", "ein"]: erros.append("German articles: esperava as tabelas de ein, der e das terminações, achei %s" % sorted(artigos["outra"]))
nota("art_formas", gd, U_GD, "German declension is the paradigm that German uses to define all the ways articles, adjectives and sometimes nouns can change their form to reflect their role in the sentence: subject, object, etc.")
nota("art_quatro_casos", gd, U_GD, "Modern High German distinguishes between four cases", "feminine, masculine, and neuter.")
nota("art_plural_quarto", gd, U_GD, "Nouns may also be either singular or plural; in the plural, one declension is used regardless of gender", "for the purposes of declining articles and adjectives.")
nota("art_def_the", gd, U_GD, "The definite articles (der, die, etc.) correspond to the English \"the\".")
nota("art_indef_a", gd, U_GD, "The indefinite articles (ein, eine, etc.) correspond to English \"a\", \"an\".")
nota("art_ein_numeral", gd, U_GD, "Note: ein is also a numeral which corresponds to English \"one\" (i.e. 1).")
nota("art_ein_sem_plural", gd, U_GD, "Ein has no plural; as in English, the plural indefinite article is null", "which follows the plural paradigm.")
nota("art_der_palavras", gd, U_GD, "Certain adjectival pronouns also decline like der: all-, dies-, jed-, jen-, manch-, solch-, welch-.")
nota("art_ein_palavras", gd, U_GD, "Adjectival possessive pronouns (or possessive determiners) and kein decline similarly to the article ein.")
nota("art_euer", gd, U_GD, "Euer is slightly irregular: when it has an ending, its stem may be reduced to eur-", "(also euerem).")
nota("art_usados", ga, U_GA, "German articles are used similarly to the English articles, a and the.")
nota("art_dependem", ga, U_GA, "The inflected forms depend on the number, the case and the gender of the corresponding noun.")
nota("art_plural_igual", ga, U_GA, "German articles – like adjectives and pronouns – have the same plural forms for all three genders.")
nota("art_einige", ga, U_GA, "Like its English equivalent (though unlike Spanish), it has no direct form for a plural; in this situation a range of alternatives such as einige (some; several) or manche (some) would be used.")
nota("art_possessivos", ga, U_GA, "The same endings are used for the negative indefinite article-like word (kein-), and the adjectival possessive pronouns", "euer/eur- (your (plural))")
nota("art_quase_igual", ga, U_GA, "This is essentially the same as the indefinite article table, but with the masculine nominative -er, and the neuter nominative and accusative -es.")
gram = pagina("German_grammar"); nota("art_contracao", gram, WP + "German_grammar", "In addition, some prepositions combine with some of the articles", "Im).")

# ================= casos: nominativo e acusativo (Wikipedia: Nominative case, Accusative case, Grammatical case, German nouns, German pronouns) =================
nc = pagina("Nominative_case"); U_NC = WP + "Nominative_case"; ac = pagina("Accusative_case"); U_AC = WP + "Accusative_case"
gc = pagina("Grammatical_case"); U_GC = WP + "Grammatical_case"; gn = pagina("German_nouns"); U_GN = WP + "German_nouns"; gp = pagina("German_pronouns"); U_GP = WP + "German_pronouns"
nota("cs_nom_sujeito", nc, U_NC, "The nominative case marks the subject of a verb.")
nota("cs_nom_agente", nc, U_NC, "When the verb is active, the nominative is the person or thing doing the action (agent)", "receiving the action.")
nota("cs_nom_copula", nc, U_NC, "In copular sentences, the nominative is used for both subject and predicate.")
nota("cs_nom_dicionario", nc, U_NC, "Generally, the noun \"that is doing something\" is in the nominative, and the nominative is often the form listed in dictionaries.")
ac_de = secao(ac, "German")
nota("cs_acc_objeto", ac_de, U_AC, "The accusative case is used for the direct object in a sentence.")
nota("cs_acc_en", ac_de, U_AC, "The masculine forms for German articles", "they always end in -en.")
nota("cs_acc_nao_muda", ac_de, U_AC, "The feminine, neutral and plural forms do not change.")
nota("cs_acc_hund", ac_de, U_AC, "For example, Hund (dog) is a masculine (der) word, so the article changes when used in the accusative case:")
nota("cs_acc_hund2", ac_de, U_AC, "Ich habe einen Hund.", "(the object) of the sentence.")
nota("cs_acc_pron", ac_de, U_AC, "Some German pronouns also change in the accusative case.")
nota("cs_acc_prep", ac_de, U_AC, "The accusative case is also used after particular German prepositions.")
nota("cs_acc_prep_lista", ac_de, U_AC, "These include bis, durch, für, gegen, ohne, um, after which the accusative case is always used", "the accusative or the dative.")
nota("cs_acc_tempo", ac_de, U_AC, "In German, the accusative case is also used for some adverbial expressions", "although not a direct object.")
gc_de = secao(gc, "German")
nota("cs_de_artigos", gc_de, U_GC, "In German, grammatical case is largely preserved in the articles and adjectives, but nouns have lost many of their original endings.")
nota("cs_ordem", gd, U_GD, "Declension allows speakers to mark a difference between subjects, direct objects, indirect objects and possessives", "(e.g. English, Spanish, French).")
nota("cs_ordem_livre", gd, U_GD, "As a result, German can take a much more fluid approach to word order without the meaning being obscured.")
nota("cs_apfel", gd, U_GD, "(ex. Ein Mann isst einen Apfel", "with little or no change in meaning.")
nota("cs_pron_hund", gp, U_GP, "\"Ich rufe den Hund\" – \"Ich rufe ihn.\"", "I am calling him.)")
nota("cs_pron_genero", gp, U_GP, "In the above examples, both birthday and dog are masculine", "\"ihn\" in accusative.")
nota("cs_den_sehe", gd, U_GD, "These may be used in place of personal pronouns to provide emphasis, as in the sentence \"Den sehe ich\" (\"I see that\").")
nota("cs_objeto_frente", gd, U_GD, "Placing the object at the beginning of the sentence places emphasis on it.")
gn_sg = secao(gn, "For singular nouns"); gn_pl = secao(gn, "For plural nouns")
nota("cs_nn_fem", gn_sg, U_GN, "I: Feminine nouns usually have the same form in all four cases.")
nota("cs_nn_s", gn_sg, U_GN, "II: Personal names, all neuter and most masculine nouns have genitive case -(e)s endings", "but this is now often ignored.")
nota("cs_nn_n", gn_sg, U_GN, "III: Masculine n-nouns take -(e)n for genitive, dative and accusative", "(mostly animate nouns).")
nota("cs_nn_ns", gn_sg, U_GN, "IV: A few masculine nouns take -(e)n for accusative and dative, and -(e)ns for genitive.")
nota("cs_nn_pl", gn_pl, U_GN, "I: In the dative case, all nouns which do not already have an -n or -s ending add -n.")
nota("cs_nn_def", gn, U_GN, "A masculine or neuter noun with genitive singular and nominative plural ending in -(e)n is called an n-noun or weak noun")
# exemplos de declinação que a página "German nouns" escreve por extenso: "a) nom. der Mann, acc. den Mann, dat. dem Mann(e), gen. des Mann(e)s"
casos_nomes = []
for l in gn_sg + gn_pl:
    m = re.match(r"^[ab]\) (.+?)\.?$", l)
    if not m or "nom." not in l: continue
    d = {"trecho": l, "url": U_GN, "pl": l in gn_pl}
    for parte in re.findall(r"((?:(?:nom|acc|dat|gen)\., )*(?:nom|acc|dat|gen)\.) (\S+) ([^,]+)", m.group(1)):
        for k in re.findall(r"nom|acc|dat|gen", parte[0]): d[k] = [parte[1], parte[2].strip()]
    if all(k in d for k in ("nom", "acc", "dat", "gen")): casos_nomes.append(d)
if len(casos_nomes) != 9: erros.append("German nouns: esperava 9 exemplos de declinação por extenso, achei %d" % len(casos_nomes))
# as doze linhas de exemplo da seção German de "Grammatical case": forma, caso, tradução, papel e uma frase
casos_ex = []
for l in gc_de:
    m = re.match(r'^(\S+) (\S+) \((nominative|genitive|dative|accusative)\) "([^"]+)"(?: or "[^"]+")? \[as an? ([^\]]+)\] \(e\.g\. (.+?) [–-] (.+?)\)$', l) or re.match(r'^(\S+) (\S+) \((genitive)\) "([^"]+)" or "[^"]+"() \(e\.g\. (.+?) [–-] (.+?)\)$', l)
    if m: casos_ex.append({"art": m.group(1), "nome": m.group(2), "caso": CASO4[m.group(3).capitalize()], "en": m.group(4), "papel": m.group(5), "frase": m.group(6), "frase_en": m.group(7), "url": U_GC, "trecho": l})
if len(casos_ex) != 12: erros.append("Grammatical case: esperava 12 linhas de exemplo em alemão, achei %d" % len(casos_ex))
# o que cada caso indica e a pergunta (tabela dos casos indo-europeus da página "Grammatical case")
papeis = {}
for l in gc:
    c = cel(l)
    if len(c) >= 5 and c[0] in CASO4 and CASO4[c[0]] not in papeis: papeis[CASO4[c[0]]] = {"indica": c[1], "pergunta": c[4], "url": U_GC, "trecho": l[:400]}
if sorted(papeis) != ["acc", "dat", "gen", "nom"]: erros.append("Grammatical case: tabela dos casos incompleta: %s" % sorted(papeis))
# linha do nominativo e do acusativo da tabela de pronomes pessoais da Wikipedia (células mescladas: serve só para cruzar)
pron_wp = {}
for l in secao(gp, "Personal pronouns"):
    c = cel(l)
    if c and c[0].startswith("Nominative"): pron_wp["nom"] = {"formas": c[1:], "trecho": l, "url": U_GP}
    if c and c[0].startswith("Accusative"): pron_wp["acc"] = {"formas": c[1:], "trecho": l, "url": U_GP}
if sorted(pron_wp) != ["acc", "nom"]: erros.append("German pronouns: linhas do nominativo e do acusativo não encontradas")
# ---- dativo (Wikipedia: Dative case, seção German) ----
dc = pagina("Dative_case"); U_DC = WP + "Dative_case"; dc_de = secao(dc, "German")
nota("cs_dat_ind", dc_de, U_DC, "In general, the dative (German: Dativ) is used to mark the indirect object of a German sentence.")
nota("cs_dat_ordem", dc_de, U_DC, "The normal word order in German is to put the dative in front of the accusative", "(as in the example above).")
nota("cs_dat_depois", dc_de, U_DC, "However, since the German dative is marked in form, it can also be put after the accusative", "Ich schickte das Buch dem Mann(e).")
nota("cs_dat_e", dc_de, U_DC, "The (e) after Mann and Kind signifies a now largely archaic -e ending for certain nouns in the dative.")
nota("cs_dat_e2", dc_de, U_DC, "It survives today almost exclusively in set phrases such as zu Hause", "song lyrics.")
nota("cs_dat_fracos", dc_de, U_DC, "Some masculine nouns (and one neuter noun, Herz [heart])", "in the dative singular and plural.")
nota("cs_dat_fracos2", dc_de, U_DC, "Many are masculine nouns ending in -e in the nominative", "follow this rule.")
nota("cs_dat_prep", dc_de, U_DC, "Certain German prepositions require the dative:", "and zu (at, in, to).")
nota("cs_dat_duas", dc_de, U_DC, "Some other prepositions (an [at]", "(indicating direction toward something).")
nota("cs_dat_tisch", dc_de, U_DC, "Das Buch liegt auf dem Tisch(e)", "onto the table).")
nota("cs_dat_coloq", dc_de, U_DC, "In addition the four prepositions", "colloquial German.")
nota("cs_dat_prepfunc", dc_de, U_DC, "In this case, the noun's or pronoun's case is determined by the preposition, not by its function in the sentence.")
nota("cs_dat_zum", dc_de, U_DC, "Here, the subject, Ich, is in the nominative case", "zu + dem).")
nota("cs_dat_an", dc_de, U_DC, "In this sentence, Freund is the indirect object", "not the dative.")
nota("cs_dat_artigos", dc_de, U_DC, "All of the articles change in the dative case.")
nota("cs_dat_verbos", dc_de, U_DC, "Some German verbs require the dative for their direct objects.")
nota("cs_dat_verbos_lista", dc_de, U_DC, "Common examples are antworten", "and raten (to advise).")
nota("cs_dat_verbos2", dc_de, U_DC, "In each case, the direct object of the verb is rendered in the dative.")
nota("cs_dat_helfen", dc_de, U_DC, "Meine Freunde helfen mir.", "(My friends help me.)")
nota("cs_dat_refl", dc_de, U_DC, "The dative case is also used with reflexive (sich) verbs when specifying what part of the self the verb is being done to:")
nota("cs_dat_wasche1", dc_de, U_DC, "Ich wasche mich.", "(I wash myself.)")
nota("cs_dat_wasche2", dc_de, U_DC, "Ich wasche mir die Hände.", "the hands\")")
dat_art = {}
for l in dc_de:
    c = cel(l)
    if len(c) == 5 and c[0] in ("Definite article", "Indefinite article", "Negative articles") and c[0] not in dat_art: dat_art[c[0]] = {"formas": c[1:], "trecho": l, "url": U_DC}
if len(dat_art) != 3: erros.append("Dative case: tabela dos artigos no dativo incompleta: %s" % sorted(dat_art))
for l in secao(gp, "Personal pronouns"):
    c = cel(l)
    if c and c[0].startswith("Dative"): pron_wp["dat"] = {"formas": c[1:], "trecho": l, "url": U_GP}
if "dat" not in pron_wp: erros.append("German pronouns: linha do dativo não encontrada")
# ---- genitivo (Wikipedia: Genitive case, do título German até Greek; German nouns; German declension; German pronouns; Dative case) ----
gcx = pagina("Genitive_case"); U_GE = WP + "Genitive_case"
try: ge_de = gcx[gcx.index("== German =="):gcx.index("== Greek ==")]
except ValueError: ge_de = []; erros.append("Genitive case: trecho do alemão não encontrado")
nota("cs_gen_nomes", ge_de, U_GE, "The genitive is one of the four cases found in German.")
nota("cs_gen_artigos", ge_de, U_GE, "The genitive forms of the definite article are des", "all-gender plural).")
nota("cs_gen_s", ge_de, U_GE, "German uses -s/-es for masculine and neutral nouns to label genitive case.")
nota("cs_gen_fem", ge_de, U_GE, "For feminine, the noun itself does not change.")
nota("cs_gen_fracos", ge_de, U_GE, "Singular masculine nouns (and one neuter noun) of the weak declension are marked with", "in the genitive case:")
nota("cs_gen_pron", ge_de, U_GE, "The genitive personal pronouns are quite rare and either very formal, literary or outdated.")
nota("cs_gen_rel", ge_de, U_GE, "Unlike the personal ones, the genitive relative pronouns are in regular use")
nota("cs_gen_es_s", gn_sg, U_GN, "normally -es if one syllable long, -s if more.")
nota("cs_gen_proprios", gn_sg, U_GN, "Proper nouns which have two genitive forms like Brunhilds Speer", "(“the spear of Brunhild”).")
nota("cs_gen_bild", gd, U_GD, "The genitive case of other nouns of masculine or neuter gender is formed by adding either -s or -es, e.g. das Bild, des Bildes.")
nota("cs_gen_name", gd, U_GD, "A handful of masculine \"mixed\" nouns, the most common of which is der Name (the name), gain an -ns at the end in the singular genitive", "exactly like weak nouns.")
nota("cs_gen_pron_arcaico", gd, U_GD, "The genitive case for personal pronouns is currently considered archaic", "('I need him').")
nota("cs_gen_pron_poss", gd, U_GD, "This is not to be confused with possessive adjectives.")
nota("cs_gen_mein_buch", gp, U_GP, "For example, my book translates to \"mein Buch\"", "\"das Buch meiner\".")
nota("cs_gen_dativ_tod", gp, U_GP, "There is a well-known German saying \"Der Dativ ist dem Genitiv sein Tod\"", "instead of \"statt meiner\").")
nota("cs_gen_objeto", gp, U_GP, "There are also genitive direct objects.")
nota("cs_gen_objeto2", gp, U_GP, "But the genitive object, other than accusative or dative objects, is somewhat outdated:")
nota("cs_gen_prep", dc_de, U_DC, "In addition the four prepositions [an]statt (in place of)", "colloquial German.")
nota("cs_gen_wetter", dc_de, U_DC, "For example, \"because of the weather\" is expressed as wegen dem Wetter instead of the formally correct wegen des Wetters.")
nota("cs_gen_von", dc_de, U_DC, "Other prepositions requiring the genitive in formal language, are combined with von", "(\"outside the garden\").")
# exemplos de forma da página do genitivo: "des Beitrags (of the contribution) – masculine"
gen_ex = []
for l in ge_de:
    m = re.match(r"^(des|der) (\S+) \(([^)]+)\) [–-] (masculine|feminine|neuter|plural)$", l)
    if m: gen_ex.append({"art": m.group(1), "forma": m.group(2), "en": m.group(3), "g": m.group(4), "url": U_GE, "trecho": l})
if len(gen_ex) != 6: erros.append("Genitive case: esperava 6 exemplos de forma, achei %d" % len(gen_ex))
gen_pron = []
for l in ge_de:
    c = cel(l)
    if len(c) == 2 and re.match(r"^\w+ \(", c[0]) and c[1] != "Genitive": gen_pron.append({"nom": c[0], "gen": c[1], "trecho": l, "url": U_GE})
if len(gen_pron) < 6: erros.append("Genitive case: tabela dos pronomes pessoais incompleta (%d linhas)" % len(gen_pron))
casos = {"exemplos": casos_ex, "nomes": casos_nomes, "papeis": papeis, "pron_wp": pron_wp, "paginas": {"Nominative_case": nc, "Accusative_case": ac_de, "Grammatical_case": gc_de, "German_declension": [l for l in gd if "Ein Mann isst" in l or "Den sehe ich" in l], "German_pronouns": secao(gp, "Personal pronouns"), "Dative_case": dc_de, "Genitive_case": ge_de}, "dat_art": dat_art, "gen_ex": gen_ex, "gen_pron": gen_pron}

# ================= adjetivos (Wikipedia: German adjectives) =================
gj = pagina("German_adjectives"); U_GJ = WP + "German_adjectives"
nota("adj_antes", gj, U_GJ, "German adjectives come before the noun, as in English, and are usually not capitalized.")
nota("adj_flexao", gj, U_GJ, "However, as in French and other Indo-European languages, they are inflected when they come before a noun.")
nota("adj_informacao", gj, U_GJ, "Essentially, the adjectives must provide case, gender and number information if the articles do not.")
nota("adj_tabela_ordem", gj, U_GJ, "This table lists the various endings, in order masculine, feminine, neuter, plural, for the different inflection cases.")
nota("adj_forte_quando", gj, U_GJ, "The strong inflection is used when there is no article at all,", "(\"a little, some, a lot of/much\").")
nota("adj_forte_outro", gj, U_GJ, "It is also used when the adjective is preceded merely by another regular (i.e. non-article) adjective.")
nota("adj_forte_fins", gj, U_GJ, "The adjective endings are similar to the definite article endings, apart from the adjectival ending", "genitive singular.")
nota("adj_mista_quando", gj, U_GJ, "The mixed inflection is used when the adjective is preceded by an indefinite article (ein-, kein-) or a possessive determiner.")
nota("adj_mista_fins", gj, U_GJ, "Nominative and accusative singular endings are the same as in the strong inflection; all other forms end with", "\"-en\".")
nota("adj_fraca_quando", gj, U_GJ, "The weak inflection is used when there is a definite word in place", "solch- and welch-).")
nota("adj_fraca_porque", gj, U_GJ, "The definite word has provided most of the necessary information, so the adjective endings are simpler.")
nota("adj_fraca_graus", gj, U_GJ, "The endings are applicable to every degree of comparison (positive, comparative, and superlative).")
nota("adj_fraca_fins", gj, U_GJ, "Five endings in the nominative and accusative cases end with -e, all others with -en.")
nota("adj_positivo", gj, U_GJ, "The basic form of the adjective is the positive form: the adjective stem with the appropriate ending.")
nota("adj_comparativo", gj, U_GJ, "The basic comparative form consists of the stem and the suffix -er.")
nota("adj_comparativo_flex", gj, U_GJ, "Inflected, the corresponding adjective ending is attached.")
nota("adj_superlativo", gj, U_GJ, "A predicate form of the superlative is actually a prepositional phrase.")
nota("adj_superlativo_am", gj, U_GJ, "One attaches the suffixes -st and the adjective ending -en to the root, and the word am is put before it.")
nota("adj_superlativo_atr", gj, U_GJ, "The attributive superlative form adds the \"st\" to the comparative root and then the conventional adjective ending.")
nota("adj_nota_rodape", gj, U_GJ, "If there is a definite article, one uses the weak inflection, as in", "Männer\".")
# tabela das terminações: cinco linhas, quatro casos, quatro letras por casa (m, f, n, plural)
adj_fins = {}
for l in secao(gj, "Adjective inflection"):
    c = cel(l)
    if len(c) == 5 and re.match(r"^(Strong|Mixed|Weak|Indefinite|Definite)", c[0]):
        k = {"Strong": "forte", "Mixed": "mista", "Weak": "fraca", "Indefinite": "ein", "Definite": "der"}[c[0].split()[0]]
        if not all(re.match(r"^[a-zX]( [a-zX]){3}$", x) for x in c[1:]): erros.append("German adjectives: linha de terminações estranha: " + l); continue
        adj_fins[k] = {"rotulo": c[0], "nom": c[1].split(), "acc": c[2].split(), "dat": c[3].split(), "gen": c[4].split(), "trecho": l, "url": U_GJ}
if len(adj_fins) != 5: erros.append("German adjectives: esperava 5 linhas na tabela de terminações, achei %d" % len(adj_fins))
# as três tabelas de neu (forte, mista, fraca), na ordem das seções
adj_tabs = {}
for sec, k in (("Strong inflection", "forte"), ("Mixed inflection", "mista"), ("Weak inflection", "fraca")):
    t = tabelas4(secao(gj, sec), U_GJ)
    if len(t) != 1: erros.append("German adjectives: tabela de neu não encontrada em " + sec)
    else: adj_tabs[k] = t[0]
# os quatro exemplos por extenso (rótulo, frase alemã, tradução inglesa da fonte)
adj_ex = []
sa = secao(gj, "Adjective inflection")
for k, l in enumerate(sa):
    m = re.match(r"^(Strong inflection|Mixed inflected|Weak inflection|No inflection), since (.*):$", l)
    if m and k + 2 < len(sa): adj_ex.append({"tipo": {"Strong inflection": "forte", "Mixed inflected": "mista", "Weak inflection": "fraca", "No inflection": "pred"}[m.group(1)], "porque": m.group(2), "f": sa[k + 1], "en": sa[k + 2], "trecho": " / ".join(sa[k:k + 3]), "url": U_GJ})
if [e["tipo"] for e in adj_ex] != ["forte", "mista", "fraca", "pred"]: erros.append("German adjectives: os quatro exemplos por extenso não foram achados")
# listas "usa-se depois de": linhas literais da página
def linhas_entre(sec, de, ate):
    L = secao(gj, sec); a = [k for k, l in enumerate(L) if l.startswith(de)]; b = [k for k, l in enumerate(L) if l.startswith(ate)]
    if len(a) != 1 or len(b) != 1 or b[0] <= a[0]: erros.append("German adjectives: lista não delimitada em " + sec); return []
    return [{"valor": l, "trecho": l, "url": U_GJ} for l in L[a[0] + 1:b[0]]]
Ls = secao(gj, "Strong inflection"); a = [k for k, l in enumerate(Ls) if l.startswith("The strong inflection is used when")]; b = [k for k, l in enumerate(Ls) if l.startswith("The adjective endings are similar")]
adj_listas = {"forte": [{"valor": l, "trecho": l, "url": U_GJ} for l in Ls[a[0] + 1:b[0]]] if len(a) == 1 and len(b) == 1 else [],
              "mista": linhas_entre("Mixed inflection", "Mixed inflection is used after:", "Nominative and accusative singular endings"),
              "fraca": linhas_entre("Weak inflection", "Weak inflection is used after:", "Five endings in the nominative"),
              "sem": [{"valor": l, "trecho": l, "url": U_GJ} for l in secao(gj, "No inflection")]}
if [len(adj_listas[k]) for k in ("forte", "mista", "fraca", "sem")] != [6, 2, 6, 3]: erros.append("German adjectives: listas de uso com tamanho inesperado " + str({k: len(v) for k, v in adj_listas.items()}))
# exemplos da comparação (linhas literais)
adj_comp = [{"valor": l, "trecho": l, "url": U_GJ} for sec in ("Positive form", "Comparative form", "Superlative form") for l in secao(gj, sec) if re.match(r"^(schön|das schön|am schön|Ich finde|Dieses Haus)", l)]
if len(adj_comp) != 8: erros.append("German adjectives: exemplos da comparação: esperava 8, achei %d" % len(adj_comp))
adjetivos = {"fins": adj_fins, "tabs": adj_tabs, "ex": adj_ex, "listas": adj_listas, "comp": adj_comp}

# ================= pronomes (Wikipedia: German pronouns) — DG08 =================
for ch, com, fim in [
    ("pr_def", "German pronouns are German words that function as pronouns.", None),
    ("pr_uso", "As with pronouns in other languages, they are frequently employed", None),
    ("pr_concorda", "With few exceptions, German pronouns must always have the same gender", None),
    ("pr_sie_formal", "The verbs following the formal form of \"you\"", "third-person plurals."),
    ("pr_sie_ex", "For example, \"Sie sprechen Deutsch.\"", "to determine which one it is."),
    ("pr_genero_it", "The first of these is an example of gender-based pronoun usage", "by the pronoun \"it.\""),
    ("pr_geburtstag", "\"Wann ist dein Geburtstag?\" – \"Er ist morgen.\"", "He is tomorrow.)"),
    ("pr_poss_forma", "Possessive pronouns are formed by adding endings to the genitive case of the personal pronoun", None),
    ("pr_poss_ein", "The endings are identical to those of the indefinite article ein.", None),
    ("pr_euer", "Note: when euer gets a suffix", "eure, eurem etc."),
    ("pr_refl", "There are also reflexive pronouns for the dative case and the accusative case", "following after them)."),
    ("pr_refl_12", "In the first and second person, they are the same as the normal pronouns", "third person singular and plural."),
    ("pr_refl_sich", "The third person reflexive pronoun for both plural and singular is:", "\"sich\":"),
    ("pr_art_dif", "Although the pronoun form and the define article form are the same in most cases", None),
    ("pr_derer", "Derer is to be used only for remarking an antecedent it follows.", None),
    ("pr_dem", "Demonstrative pronouns are used to refer to something already defined.", None),
    ("pr_int", "In German, there are the interrogative pronouns.", "English equivalent:"),
    ("pr_welch", "\"Welch\" (which) is declined by gender and case.", None),
    ("pr_rel", "A relative clause contains a relative pronoun.", None),
    ("pr_selbst", "The two noun and pronoun emphasizers selber and selbst", None)]:
    nota(ch, gp, U_GP, com, fim)
_cl = secao(gp, "Classification and usage")
pr_grupos = [{"valor": l, "trecho": l, "url": U_GP} for l in _cl if re.match(r"^\w+ pronouns\b", l) and not l.startswith("Germanic")]
if len(pr_grupos) != 8: erros.append("pronomes: esperava 8 grupos na lista, achei %d" % len(pr_grupos))
def _tab4(linhas, titulo_antes):
    """tabela de quatro casos com as colunas Masculine, Neuter, Feminine, Plural(s) que vem depois da linha que contém titulo_antes"""
    i = next((k for k, l in enumerate(linhas) if titulo_antes in l), None)
    if i is None: erros.append("pronomes: não achei a linha '%s'" % titulo_antes); return None
    d = {}; cab = None
    for l in linhas[i + 1:i + 8]:
        c = cel(l)
        if c and len(c) == 4 and c[0].startswith("Masc"): cab = c
        if c and c[0] in ("Nominative", "Accusative", "Dative", "Genitive") and len(c) == 5: d[c[0][:3].lower()] = {"celulas": c[1:], "trecho": l, "url": U_GP}
    if len(d) != 4 or not cab or [x[:4] for x in cab] != ["Masc", "Neut", "Femi", "Plur"]: erros.append("pronomes: tabela depois de '%s' fora do formato (%s)" % (titulo_antes, cab)); return None
    return d
pr_rel = _tab4(secao(gp, "Relative pronouns"), "The relative pronouns are as follows:")
_cp = secao(gp, "Comparison to the definite article")
pr_art = _tab4(_cp, "The German definite article:"); pr_dem = _tab4(_cp, "The German indicative pronouns derived from the definite articles:")
_ps = secao(gp, "Possessive pronouns")
pr_mein = _tab4(_ps, "Example: mein (my)")
pr_poss = {}
for l in _ps:
    c = cel(l)
    if c and c[0] in ("1st person", "2nd person", "3rd person") and len(c) == 5: pr_poss[c[0][0]] = {"celulas": c[1:], "trecho": l, "url": U_GP}
if len(pr_poss) != 3: erros.append("pronomes: tabela 'Uninflected forms' fora do formato")
pr_pes = {}
for l in secao(gp, "Personal pronouns"):
    c = cel(l)
    if c and c[0].split(" ")[0] in ("Nominative", "Accusative", "Dative", "Genitive"): pr_pes[c[0][:3].lower()] = {"celulas": c[1:], "trecho": l, "url": U_GP}
    if c and c[0] == "(English nominative)": pr_pes["en"] = {"celulas": c[1:], "trecho": l, "url": U_GP}
_dm = secao(gp, "Demonstrative pronouns")
pr_dem_lista = [{"valor": l, "trecho": l, "url": U_GP} for l in _dm if re.match(r"^(jener|dieser|ersterer|letzterer|derjenige|derselbe)\b", l)]
pr_int_lista = [{"valor": l, "trecho": l, "url": U_GP} for l in secao(gp, "Interrogative pronouns") if re.match(r'^"(Wer|Was)\?"', l)]
_i0 = next(k for k, l in enumerate(gp) if l == "== Classification and usage =="); _i1 = next(k for k, l in enumerate(gp) if l == "== References ==")
pronomes = {"grupos": pr_grupos, "pes": pr_pes, "poss": pr_poss, "mein": pr_mein, "rel": pr_rel, "art": pr_art, "dem": pr_dem, "dem_lista": pr_dem_lista, "int_lista": pr_int_lista, "linhas": gp[_i0:_i1]}

# ================= verbos (Wikipedia: German conjugation) — DG09 em diante =================
gv = pagina("German_conjugation"); U_GV = WP + "German_conjugation"
for ch, com, fim in [
    ("vb_def", "German verbs are conjugated depending on their usage as in English.", None),
    ("vb_pessoa", "Verbs in German are modified depending on the persons (identity) and number of the subject", None),
    ("vb_citacao", "The citation form of German verbs is the infinitive form", None),
    ("vb_troca", "To conjugate regular verbs, this is removed and replaced with alternative endings", "alternative endings"),
    ("vb_irregular", "In general, irregular forms of German verbs exist to make for easier and clearer pronunciation", None),
    ("vb_sujeito", "The subject does not have to be one of these pronouns", None),
    ("vb_ball", "For example, in the sentences Der Ball ist rund.", "third-person singular."),
    ("vb_iguais", "In German, the first-person and third-person plural and second-person plural-polite forms are identical", None),
    ("vb_presente_uso", "The German present tense matches both the English present", "no direct equivalent."),
    ("vb_presente_forma", "It is formed similarly to the English present tense, by directly conjugating", None),
    ("vb_futuro_coloquial", "A colloquial method to express future actions is to use present tense", None),
    ("vb_e_ich", "The ending -e in the first-person singular of the present is always kept in normal written style", "(ich lieb', ich sag')."),
    ("vb_sibilante", "For verbs whose roots end in a sibilant sound (s, ß, z, ss, x), the -st ending is changed to -t.", None),
    ("vb_el_er", "When a verb stem ends in -el or -er, the ending -en is dropped in favor of -n.", None),
    ("vb_t", "When a verb stem ends in -t, an intermediate -e- is added before most endings", None),
    ("vb_vogal", "Certain verbs change their stem vowel for the second-person and third-person singular forms.", None),
    ("vb_tres", "These usually follow one of three patterns:", "three patterns:"),
    ("vb_modal", "In modal verbs, the stem vowel will change for all conjugations of the singular simple present.", None),
    ("vb_modal_fim", "In addition, the ending will be missing for the first and third person conjugations", None)]:
    nota(ch, gv, U_GV, com, fim)
vb_padroes = [{"valor": l, "trecho": l, "url": U_GV} for l in gv if re.match(r"^[ae] → (ie|i|ä)$", l)]
if len(vb_padroes) != 3: erros.append("verbos: os três padrões de troca de vogal não foram achados (%d)" % len(vb_padroes))
vb_pessoas = [{"valor": l, "trecho": l, "url": U_GV} for l in secao(gv, "German tenses and moods") if re.match(r"^(First-person|Second-person|Third person|Third-person)", l)]
vb_ex = [{"valor": l, "trecho": l, "url": U_GV} for l in gv[:40] if re.match(r"^(To do|I do|He does|I did|He did|To know|I know|I knew|To sing|I sing|I sang|I buy the book|I will buy the book|She will buy the book|I have bought the book|She has bought the book); ", l)]
vb_modelos = {}
for k, l in enumerate(gv):
    m = re.match(r"^== (.*) ==$", l)
    if not m: continue
    j = k + 1; linhas_m = {}; ind = False; bloco_m = None
    while j < len(gv) and not gv[j].startswith("== "):
        c = cel(gv[j])
        if c and c[0] in ("Indikativ", "Konditional", "Konjunktiv", "Imperativ"): bloco_m = c[0]; cab = c[1:]
        elif c and bloco_m == "Indikativ" and c[0] in ("Präsens", "Present") and len(c) == 7: linhas_m["pres"] = {"celulas": c[1:], "trecho": gv[j], "url": U_GV}
        elif c and bloco_m == "Indikativ" and c[0].startswith("Präteritum") and len(c) == 7: linhas_m["pret"] = {"celulas": c[1:], "trecho": gv[j], "url": U_GV}
        elif c and bloco_m == "Konjunktiv" and c[0] in ("Konjunktiv I", "Konjunktiv II") and len(c) == 7: linhas_m["sub1" if c[0].endswith(" I") else "sub2"] = {"celulas": c[1:], "trecho": gv[j], "url": U_GV}
        elif bloco_m == "Imperativ" and gv[j].startswith("|") and "imp" not in linhas_m:
            c2 = [x.strip() for x in gv[j].split("|")[1:]]
            if len(c2) >= 6: linhas_m["imp"] = {"celulas": c2, "trecho": gv[j], "url": U_GV, "cab": cab}
        j += 1
    if "pres" in linhas_m:
        mv = re.search(r"\(([a-zäöüß]+), ", m.group(1)) or re.search(r"(?:verbs )?([a-zäöüß]+) \(to ", m.group(1)) or re.search(r"^([a-zäöüß]+) \(", m.group(1))
        if not mv: erros.append("verbos: seção-modelo sem verbo reconhecido: " + m.group(1)); continue
        vb_modelos[mv.group(1)] = {"titulo": m.group(1), "linhas": linhas_m}
if sorted(vb_modelos) != sorted(["lieben", "handeln", "arbeiten", "fahren", "geben", "gehen", "dürfen", "werden", "sein", "haben", "tun"]): erros.append("verbos: modelos da Wikipedia diferentes do esperado: %s" % sorted(vb_modelos))
_v0 = next(k for k, l in enumerate(gv) if l.startswith("German verbs are conjugated")); _v1 = next(k for k, l in enumerate(gv) if l == "== Notes ==")
verbos_wp = {"padroes": vb_padroes, "pessoas": vb_pessoas, "ex": vb_ex, "modelos": vb_modelos, "linhas": [l for l in gv[_v0:_v1] if not l.startswith("|")]}

def tabela_conj(sec_html):
    """tabela "Conjugation of …" do verbete de um verbo: cada casa traz na classe a etiqueta (1|s|pres, 2|p|sub:I, s|imp, past|part…).
    Devolve {"titulo", "formas": {etiqueta: [formas, na ordem da casa]}, "marcas": {etiqueta: [índices das formas com nota]}, "notas"}."""
    res = None
    for m in re.finditer(r'<table[^>]*inflection-table-de[^>]*>(?:(?!</table>).)*</table>', sec_html, flags=re.S):
        t = m.group(0); cap = re.search(r"<caption[^>]*>(.*?)</caption>", t, flags=re.S); cap = limpa(cap.group(1)) if cap else ""
        if cap.startswith("Subordinate-clause forms of") and res is not None:
            dep = {}
            for td in re.finditer(r"<td[^>]*>(.*?)</td>", t, flags=re.S):
                c = td.group(1); tags = sorted(set(html.unescape(x) for x in re.findall(r'lang-de ([^" ]+)-form-of', c)))
                if len(tags) != 1: continue
                for ped in re.split(r"<br\s*/?>", c):
                    f = limpa(re.sub(r"<sup.*?</sup>", "", ped, flags=re.S))
                    if f: dep.setdefault(tags[0], []).append(f)
            res["dep"] = dep; continue
        if not cap.startswith("Conjugation of") or res is not None: continue
        d = {}; marcas = {}
        for td in re.finditer(r"<td[^>]*>(.*?)</td>", t, flags=re.S):
            c = td.group(1); tags = sorted(set(html.unescape(x) for x in re.findall(r'lang-de ([^" ]+)-form-of', c)))
            if len(tags) != 1: continue
            for k, ped in enumerate(re.split(r"<br\s*/?>", c)):
                tem = bool(re.search(r"<sup", ped)); f = limpa(re.sub(r"<sup.*?</sup>", "", ped, flags=re.S))
                if not f: continue
                d.setdefault(tags[0], []).append(f)
                if tem: marcas.setdefault(tags[0], []).append(len(d[tags[0]]) - 1)
        aux = re.search(r"auxiliary</span>\s*</th>\s*<td[^>]*>(.*?)</td>", t, flags=re.S)
        resto = sec_html[m.end():m.end() + 1500]
        notas = re.findall(r"(?m)^(\d)([A-Z][^\n|]{3,160})$", converte('<div id="mw-content-text">' + t + resto[:600]))
        res = {"titulo": cap, "formas": d, "marcas": marcas, "notas": {a: b for a, b in notas}, "aux": limpa(aux.group(1)) if aux else ""}
    return res

# ================= verbos separáveis e inseparáveis (Wikipedia: German verbs, Separable verb) — DG10 =================
gvb = pagina("German_verbs"); U_GVB = WP + "German_verbs"; sv = pagina("Separable_verb"); U_SV = WP + "Separable_verb"
for ch, lin, url, com, fim in [
    ("sp_def", sv, U_SV, "A separable verb is a verb that is composed of a lexical core and a separable particle.", None),
    ("sp_posicoes", sv, U_SV, "In some sentence positions, the core verb and the particle appear as one word", None),
    ("sp_nome", sv, U_SV, "The particle is traditionally referred to as a", "\"separable prefix\"."),
    ("sp_simples", sv, U_SV, "In matrix declarative clauses that lack auxiliary verbs", "clause-final position."),
    ("sp_complexos", sv, U_SV, "The second two examples, sentences c and d, contain the so-called", None),
    ("sp_dois_sentidos", sv, U_SV, "In German, among other languages, some verbs can exist as separable and inseparable forms with different meanings.", None),
    ("sp_umfahren", sv, U_SV, "For the verb umfahren (particle um-) one even gets opposite meanings:", "opposite meanings:"),
    ("sp_escrita", sv, U_SV, "The infinitive forms of these two verbs umfahren are only identical in written form.", None),
    ("sp_ingles", sv, U_SV, "English has many phrasal or compound verb forms that are somewhat analogous to separable verbs.", None),
    ("ins_def", gvb, U_GVB, "There are some verbs which have a permanent prefix at their beginning.", None),
    ("ins_atono", gvb, U_GVB, "These prefixes are never stressed.", None),
    ("ins_lista", gvb, U_GVB, "The most common permanent prefixes found in German are", "and zer-."),
    ("ins_sentido", gvb, U_GVB, "The meaning of the permanent prefixes does not have a real system", "subtle or drastic."),
    ("ins_be", gvb, U_GVB, "be- often makes a transitive verb from an intransitive verb.", None),
    ("sep_def", gvb, U_GVB, "Many verbs have a separable prefix that changes the meaning of the root verb", None),
    ("sep_tonico", gvb, U_GVB, "When attached, these prefixes are always stressed.", None),
    ("sep_posicao", gvb, U_GVB, "German sentence structure normally places verbs in second position or final position.", None),
    ("sep_final", gvb, U_GVB, "For separable prefix verbs, the prefix always appears in final position.", None),
    ("sep_junto", gvb, U_GVB, "If a particular sentence's structure places the entire verb in final position then the prefix and root verb appear together.", None),
    ("sep_separado", gvb, U_GVB, "If a sentence places the verb in second position", None),
    ("sep_duas", gvb, U_GVB, "A small number of verbs have a prefix that is separable in some uses and inseparable in others.", None),
    ("sep_figurado", gvb, U_GVB, "If one of the two meanings is figurative, the inseparable version stands for this figurative meaning:", "figurative meaning:"),
    ("sep_zu", gvb, U_GVB, "One simply puts the preposition zu before the bare infinitive, before the permanent prefix, but after the separable prefix.", None),
    ("sep_part_ge", gvb, U_GVB, "Verbs with non-initial stress", "do not have ge- added to the verb."),
    ("sep_part_fica", gvb, U_GVB, "The separable prefix remains in place.", None)]:
    nota(ch, lin, url, com, fim)
_si = secao(gvb, "Inseparable prefixes"); _ss = secao(gvb, "Separable prefixes")
sp_ins_pares = [{"valor": l, "trecho": l, "url": U_GVB} for l in _si if " – " in l and re.match(r"^[a-zäöüß-]+, \"", l)]
sp_sep_linhas = [{"valor": l, "trecho": l, "url": U_GVB} for l in _ss[1:] if l.strip()]
sp_ank = []
for k, l in enumerate(sv):
    if re.match(r"^Sie \w+ sofort \w+\.$", l) and k + 2 < len(sv) and sv[k + 2].startswith("'"): sp_ank.append({"valor": l, "glosa": sv[k + 1], "en": sv[k + 2].strip("'"), "trecho": l + " | " + sv[k + 1] + " | " + sv[k + 2], "url": U_SV})
sp_umf = [{"valor": l, "trecho": l, "url": U_SV} for l in sv if re.match(r"^(inseparable|separable|either – ambiguous): ", l)]
sp_zu = [{"valor": l, "trecho": l, "url": U_GVB} for l in secao(gvb, "The zu-infinitive")[:12] if re.match(r"^(zu \w+|\w+zu\w+|Ich \w+ .*zu).* '", l)]
sp_part = [{"valor": l, "trecho": l, "url": U_GVB} for l in gvb if re.match(r"^Note: Ich habe den Baum um", l) or l in ("weggetragen", "umverteilt")]
sp_legen = []
for tit in ("Aspect prefixes", "Directional / Motion Prefixes", "Transformative prefixes"):
    for l in secao(gvb, tit):
        c = cel(l)
        if len(c) >= 3 and c[0] not in ("Prefix",) and c[1] in ("legen", "legt"): sp_legen.append({"grupo": tit, "celulas": c, "trecho": l, "url": U_GVB})
if len(sp_ins_pares) < 5: erros.append("separáveis: pares de prefixo inseparável não achados (%d)" % len(sp_ins_pares))
if len(sp_ank) != 4: erros.append("separáveis: as quatro frases de ankommen não foram achadas (%d)" % len(sp_ank))
if len(sp_umf) != 3: erros.append("separáveis: as três linhas de umfahren não foram achadas (%d)" % len(sp_umf))
if len(sp_legen) < 20: erros.append("separáveis: tabela de prefixos com legen incompleta (%d)" % len(sp_legen))
if len(sp_zu) < 4: erros.append("separáveis: exemplos do infinitivo com zu não achados (%d)" % len(sp_zu))

# ================= passado: Perfekt e Präteritum (Wikipedia: German verbs, German conjugation) — DG11 =================
gcj = pagina("German_conjugation"); U_GCJ = WP + "German_conjugation"
for ch, lin, url, com, fim in [
    ("pa_fraco_forte", gvb, U_GVB, "German verbs may be classified as either weak", "(ablaut)."),
    ("pa_so_sein", gvb, U_GVB, "The only completely irregular verb in the language is sein (to be).", None),
    ("pa_categorias", gvb, U_GVB, "There are two categories of verbs in German: weak and strong.", None),
    ("pa_mistos", gvb, U_GVB, "Some grammars use the term mixed verbs to refer to weak verbs with irregularities.", None),
    ("pa_modais", gvb, U_GVB, "In the past tense, they use the preterite endings of the weak verbs.", None),
    ("pa_part_fraco", gvb, U_GVB, "Weak verbs form their past participles with ge- plus the third person singular form of the verb.", None),
    ("pa_part_irreg", gvb, U_GVB, "For irregular verbs, the infinitive ending -en remains.", None),
    ("pa_part_modal", gvb, U_GVB, "The past participles of modal and auxiliary verbs have the same form as their infinitives.", "they have a regular participle."),
    ("pa_aux_sentido", gvb, U_GVB, "The use of haben and sein may depend on a sentence's meaning.", "is identical."),
    ("pa_pret_uso", gvb, U_GVB, "This past tense is mainly used in written German and formal speech", "ich kam)."),
    ("pa_pret_resto", gvb, U_GVB, "Otherwise, the perfect is much preferred in colloquial language", "more frequently used."),
    ("pa_perf_uso", gvb, U_GVB, "This tense has (widely) the same meaning as the preterite and very often replaces the latter in colloquial German.", None),
    ("pa_perf_presente", gvb, U_GVB, "An English perfect tense is often expressed by the present in German.", "in Deutschland."),
    ("pa_plus", gvb, U_GVB, "Pluperfect / past perfect (Plusquamperfekt)", "at a certain point in the past."),
    ("pa_travado", gcj, U_GCJ, "For many German tenses, the verb itself is locked", "that is conjugated."),
    ("pa_fim", gcj, U_GCJ, "This is similar to English grammar, though the primary verb is normally placed at the end of the clause.", None),
    ("pa_perf_forma", gcj, U_GCJ, "The perfect (I have gone to work;", "placed at the end of the clause."),
    ("pa_sein", gcj, U_GCJ, "Some intransitive verbs involving motion or change take", "meaning of the sentence."),
    ("pa_pret_fala", gcj, U_GCJ, "The preterite (I closed the door; usually avoided when speaking) is formed from the verb, as in English.", None),
    ("pa_plus_forma", gcj, U_GCJ, "The pluperfect (I had read the book, when...)", "present tense form."),
    ("pa_vogal", gcj, U_GCJ, "Certain verbs change their stem vowels for the preterite indicative and subjunctive.", "unique for each verb."),
    ("pa_sep", gcj, U_GCJ, "Separable verbs detach their prefixes in the present, preterite and imperative.", None),
    ("pa_sep_part", gcj, U_GCJ, "The past participle is the prefix attached to the normal past participle.", None),
    ("pa_ins_part", gcj, U_GCJ, "The past participle has the prefix in place of ge- but keeps any irregularities of the root verb's past participle.", None)]:
    nota(ch, lin, url, com, fim)
def _apos(linhas, comeco, n):
    k = [i for i, l in enumerate(linhas) if l.startswith(comeco)]
    if len(k) != 1: erros.append("passado: linha não encontrada (ou repetida): " + comeco); return []
    return linhas[k[0] + 1:k[0] + 1 + n]
pa_kaufsing = [{"celulas": cel(l), "trecho": l, "url": U_GVB} for l in _apos(gvb, "|  | Weak verbs | Weak verbs | Strong verbs | Strong verbs", 6)[1:]]
pa_modais = [{"celulas": cel(l), "trecho": l, "url": U_GVB} for l in _apos(gvb, "|  | müssen | müssen | sollen", 6)]
pa_e_lista = [{"valor": l, "trecho": "The (e)s are inserted when the stem of the verb ends in: | " + l, "url": U_GVB} for l in _apos(gvb, "The (e)s are inserted when the stem of the verb ends in:", 1)]
pa_sein_quando = [{"valor": l, "trecho": "sein is used as an auxiliary verb, when the verb is: | " + l, "url": U_GVB} for l in _apos(gvb, "sein is used as an auxiliary verb, when the verb is:", 3)]
pa_haben_quando = [{"valor": l, "trecho": "haben is used, when | " + l, "url": U_GVB} for l in _apos(gvb, "haben is used, when", 1)]
_pp = secao(gvb, "Past participle")
pa_part_fracos = [{"valor": l, "trecho": l, "url": U_GVB} for l in _pp if re.match(r"^\w+ \((er|es) \w+\) → \w+$", l)]
pa_part_fortes = [{"valor": l, "trecho": "For irregular verbs, the infinitive ending -en remains. | " + l, "url": U_GVB} for l in _apos(_pp, "For irregular verbs, the infinitive ending -en remains.", 4)]
pa_tres = []
for k, l in enumerate(gvb):
    m = re.match(r"^(\w+) \"([^\"]+)\": (weak|strong) (transitive )?verb$", l)
    if m:
        d = {"v": m.group(1), "en": m.group(2), "tipo": m.group(3), "trecho": l, "url": U_GVB}
        for l2 in gvb[k + 1:k + 5]:
            m2 = re.match(r"^(Past Participle|Present|Past): (.*)$", l2)
            if m2: d[m2.group(1)] = m2.group(2); d["trecho"] += " | " + l2
        pa_tres.append(d)
pa_linhas = [l for l in gvb if l.startswith("Example: ") or l.startswith("Note: Ich habe") or l.startswith("Ich habe ") or "Ich bin nach Deutschland gefahren." in l]
if len(pa_kaufsing) != 5: erros.append("passado: tabela de kaufen e singen não achada (%d)" % len(pa_kaufsing))
if len(pa_modais) != 6: erros.append("passado: tabela dos modais não achada (%d)" % len(pa_modais))
if len(pa_part_fracos) != 9: erros.append("passado: exemplos de particípio fraco não achados (%d)" % len(pa_part_fracos))
if len(pa_tres) != 3: erros.append("passado: os três verbos de exemplo (beten, bitten, lesen) não foram achados (%d)" % len(pa_tres))
if len(pa_linhas) < 6: erros.append("passado: linhas de exemplo não achadas (%d)" % len(pa_linhas))
passado = {"kaufsing": pa_kaufsing, "modais": pa_modais, "e_lista": pa_e_lista, "sein_quando": pa_sein_quando, "haben_quando": pa_haben_quando, "part_fracos": pa_part_fracos, "part_fortes": pa_part_fortes, "tres": pa_tres, "linhas": pa_linhas}

# ================= futuro e Konjunktiv II (Wikipedia: German conjugation, German verbs, Subjunctive mood) — DG12 =================
ksj_tudo = pagina("Konjunktiv"); U_KSJ = WP + "Subjunctive_mood"
_k0 = next((i for i, l in enumerate(ksj_tudo) if l.strip() == "== German =="), None); _k1 = next((i for i, l in enumerate(ksj_tudo) if l.strip() == "== Dutch =="), None)
if _k0 is None or _k1 is None or _k1 < _k0: erros.append("futuro: seção German da página Subjunctive mood não achada"); ksj = []
else: ksj = ksj_tudo[_k0 + 1:_k1]
for ch, lin, url, com, fim in [
    ("fk_futuro", gcj, U_GCJ, "The future tense (I will read the book or I'm going to read the book) is formed from", "the infinitive of the relevant verb."),
    ("fk_will", gcj, U_GCJ, "A classic but easily avoided mistake made by English-speakers learning German is to use", "I want to."),
    ("fk_cond", gcj, U_GCJ, "The conditional (I would do it) can be formed from würden (would)", "at the end of the clause."),
    ("fk_cond_mais", gcj, U_GCJ, "Additional forms of the conditional (known as Konjunktiv I & II", "is used with an infinitive."),
    ("fk_coloquial", gcj, U_GCJ, "A colloquial method to express future actions is to use present tense", "in the future:"),
    ("fk_sep_inf", gcj, U_GCJ, "The infinitive keeps the prefix where it is used, for example in the conditional and future tenses.", None),
    ("fk_passiva", gcj, U_GCJ, "The passive (It is done) may be formed for any tense.", "(to become)."),
    ("fk_vogal_k2", gcj, U_GCJ, "Certain verbs change their stem vowels for the preterite indicative and subjunctive.", "unique for each verb."),
    ("fk_inf_fut", gvb, U_GVB, "The future infinitive is more theoretical", "'to become'."),
    ("fk_futur1", gvb, U_GVB, "Future (Futur I)", "also correct in writing."),
    ("fk_futur2", gvb, U_GVB, "Future perfect (Futur II)", "have had an accident.\")"),
    ("fk_k2_uso", gvb, U_GVB, "The subjunctive of the present is almost never used in colloquial German", "(English: I would)."),
    ("fk_presente", gvb, U_GVB, "The Present tense is mainly used for simple present, present progressive, as well as for future.", None),
    ("fk_cond_nome", ksj, U_KSJ, "If the Konjunktiv II of the Futur I", "can be dropped."),
    ("fk_k2_cond", ksj, U_KSJ, "The KII, or past subjunctive, is used to form the conditional.", None),
    ("fk_k2_wurde", ksj, U_KSJ, "Every German verb has a past subjunctive conjugation, but in spoken German", "with an infinitive."),
    ("fk_wurde_de", ksj, U_KSJ, "Würde is the KII form of werden", "'to do')."),
    ("fk_hulfe", ksj, U_KSJ, "In the example, the Konjunktiv II form of helfen (hülfe) is very unusual.", None),
    ("fk_hatte_ware", ksj, U_KSJ, "However, using würde instead of hätte and wäre can be perceived", "(in the past subjunctive)."),
    ("fk_principal", ksj, U_KSJ, "There is a tendency to use the forms in würde rather in main clauses", "can still be heard."),
    ("fk_finden", ksj, U_KSJ, "Some verbs exist where either construction can be used", "(täte)."),
    ("fk_formal", ksj, U_KSJ, "Many dictionaries consider the past subjunctive declension of such verbs the only proper expression in formal written German.", None),
    ("fk_forma", ksj, U_KSJ, "The past subjunctive is declined from the stem of the preterite", "as appropriate."),
    ("fk_umlaut", ksj, U_KSJ, "In most cases, an umlaut is appended to the stem vowel if possible", "ich brächte."),
    ("fk_k1_fins", ksj, U_KSJ, "It is formed by adding -e, -est, -e, -en, -et, -en to the stem of the infinitive.", None),
]: nota(ch, lin, url, com, fim)
# as quatro formas que a página lista ("Konjunktiv Präsens, which is a Konjunktiv I, e.g. "er gehe"")
fk_lista = [{"valor": l, "trecho": l[:600], "url": U_KSJ} for l in ksj if l.startswith("Konjunktiv ") and "which is a Konjunktiv" in l]
if len(fk_lista) != 4: erros.append("futuro: lista das quatro formas do Konjunktiv não achada (%d)" % len(fk_lista))
# tabelas-modelo da German conjugation: a linha "Futur I" do indicativo e a linha "Präsens" do "Konditional" de cada verbo-modelo
fk_modelos = {}; _atual = None; _cond = False
for l in gcj:
    if not l.startswith("|"): continue
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if c[0] == "Infinitiv Futur I" and len(c) >= 2 and c[1].endswith(" werden"): _atual = c[1][:-7]; fk_modelos[_atual] = {}; _cond = False; continue
    if _atual is None: continue
    if c[0] == "Futur I" and "fut" not in fk_modelos[_atual] and len(c) == 7: fk_modelos[_atual]["fut"] = {"celulas": c[1:], "trecho": l[:600], "url": U_GCJ}
    elif c[0] == "Konditional": _cond = True; fk_modelos[_atual]["bloco"] = {"valor": c[0], "trecho": l[:200], "url": U_GCJ}
    elif c[0] == "Präsens" and _cond and len(c) == 7: fk_modelos[_atual]["cond"] = {"celulas": c[1:], "trecho": l[:600], "url": U_GCJ}; _cond = False
    elif c[0] in ("Konjunktiv", "Indikativ", "Imperativ"): _cond = False
if sorted(fk_modelos) != sorted(vb_modelos) or any("fut" not in v or "cond" not in v for v in fk_modelos.values()): erros.append("futuro: linhas Futur I e Konditional dos modelos não achadas: %s" % {k: sorted(v) for k, v in fk_modelos.items()})
# linhas com as frases de exemplo (para a conferência das frases do tema)
_marc = ["Ich werde das Buch lesen.", "Ich würde sie lieben.", "Wenn ich reich wäre", "Wenn ich mehr Geld hätte", "Es wäre fantastisch", "Morgen kaufe ich Lebensmittel.", "Er wird das Buch nehmen", "Es wird schnell zunehmen", "Der Rasen wird gemäht", "Der Rasen würde gemäht werden."]
fk_linhas = {"German_conjugation": [l for l in gcj if any(m in l for m in _marc)], "German_verbs": [l for l in gvb if "In zehn Jahren bin ich alt." in l or "Ich werde das Auto" in l or "Er wird einen Unfall gehabt haben." in l or "nach Italien fahren werden" in l],
             "Subjunctive_mood": [l for l in ksj if l.strip() and not l.startswith("==")]}
for k, n_ in (("German_conjugation", 8), ("German_verbs", 4), ("Subjunctive_mood", 12)):
    if len(fk_linhas[k]) < n_: erros.append("futuro: linhas de exemplo de %s não achadas (%d)" % (k, len(fk_linhas[k])))
futuro = {"lista": fk_lista, "modelos": fk_modelos, "linhas": fk_linhas}

# ================= verbos modais (Wikipedia: German verbs; as formas e os sentidos vêm dos verbetes) — DG13 =================
for ch, lin, url, com, fim in [
    ("md_def", gvb, U_GVB, "Modal verbs are verbs that modify other verbs", "or \"can\"."),
    ("md_uso", gvb, U_GVB, "Such verbs are utilized by placing the modal infinitive behind", "without changing any other word."),
    ("md_lista", gvb, U_GVB, "Some modal verbs in German are:", "lassen."),
    ("md_must", gvb, U_GVB, "A common misunderstanding among English-speakers learning German", "German müssen."),
    ("md_darf", gvb, U_GVB, "The meaning of must not is conveyed in German with the verb dürfen", "ich darf nicht."),
    ("md_irreg", gvb, U_GVB, "Modal verbs are inflected irregularly.", None),
    ("md_pres", gvb, U_GVB, "In the present tense, they use the preterite endings of the strong verbs.", None),
    ("md_vogal", gvb, U_GVB, "In addition, most modal verbs have a change of vowel in the singular.", None),
    ("md_fim", gvb, U_GVB, "When a modal verb is in use, the main verb is moved to the end of the sentence.", None),
    ("md_part", gvb, U_GVB, "The past participles of modal and auxiliary verbs have the same form as their infinitives.", "they have a regular participle."),
    ("md_composto", gvb, U_GVB, "Compound infinitives can be constructed by the usage of modal verbs or auxiliary verbs.", "instead of the old inner infinitive."),
]: nota(ch, lin, url, com, fim)
# os seis modais com a glosa da página ("dürfen "to be allowed; may"")
md_glosas = [{"valor": l, "trecho": l, "url": U_GVB} for l in secao(gvb, "Modal verbs") if re.match(r'^\w+ "[^"]+"$', l)]
if len(md_glosas) != 6: erros.append("modais: as seis linhas de glosa não achadas (%d)" % len(md_glosas))
# as linhas "Ich muss: ..." e os infinitivos compostos de exemplo
md_neg = [{"valor": l, "trecho": l, "url": U_GVB} for l in secao(gvb, "Infinitives with modal verbs") if l.startswith("Ich muss")]
if len(md_neg) != 2: erros.append("modais: linhas 'Ich muss' não achadas (%d)" % len(md_neg))
md_infs = [{"valor": l, "trecho": l, "url": U_GVB} for l in secao(gvb, "Infinitives with modal verbs") if re.match(r'^[A-Za-zäöüß ]+ \("[^"]+"\)$', l) and l.split(" (")[0].split(" ")[-1] in ("können", "lassen")]
if len(md_infs) != 2: erros.append("modais: infinitivos compostos de exemplo não achados (%d)" % len(md_infs))
_mm = ["Ich kann das Auto fahren.", "Ich soll die Karten kaufen.", "Er muss der Mutter danken.", "Ich habe den Chef besuchen dürfen", "Ich habe zum Chef gedurft", "ich darf nicht"]
md_linhas = {"German_verbs": [l for l in gvb if any(m in l for m in _mm)]}
if len(md_linhas["German_verbs"]) < 6: erros.append("modais: linhas de exemplo não achadas (%d)" % len(md_linhas["German_verbs"]))
modais = {"glosas": md_glosas, "neg": md_neg, "infs": md_infs, "linhas": md_linhas}

# ================= preposições e contrações (Wikipedia: Contraction (grammar), Accusative case) — DG14 =================
ctr = pagina("Contraction_(grammar)"); U_CTR = WP + "Contraction_(grammar)"
for ch, lin, url, com, fim in [
    ("pr_contr", ctr, U_CTR, "In informal, spoken German prepositional phrases, one can often merge the preposition and the article;", "or an das becomes ans."),
    ("pr_duas", ac, U_AC, "The latter prepositions take the accusative when motion or action is specified", "(being done in/on that space)."),
]: nota(ch, lin, url, com, fim)

# ================= DG15: verbos reflexivos (Wikipedia: German verbs, Reflexive pronoun, Reflexive verb) =================
gv15 = pagina("German_verbs"); rp15 = pagina("Reflexive_pronoun"); rv15 = pagina("Reflexive_verb")
for ch, lin, url, com, fim in [
    ("rf_req", gv15, WP + "German_verbs", "Some verbs require the use of a reflexive pronoun.", "These verbs are known as reflexive verbs."),
    ("rf_caso", rp15, WP + "Reflexive_pronoun", "In German, the reflexive case is not distinguishable from the accusative and dative cases", "except in the third person reflexive."),
    ("rf_dat", rp15, WP + "Reflexive_pronoun", "Because the accusative and dative cases are different,", "(I hurt myself.)"),
    ("rf_t_prop", rv15, WP + "Reflexive_verb", 'The "true" (literal) reflexive denotes that the agent is simultaneously the patient.', "non-reflexive meaning as well."),
    ("rf_t_rec", rv15, WP + "Reflexive_verb", '"Reciprocal" reflexive denotes that the agents perform the mutual actions among themselves', None),
    ("rf_t_auto", rv15, WP + "Reflexive_verb", '"Autocausative" reflexive denotes that', "as a patient\":"),
    ("rf_t_anti", rv15, WP + "Reflexive_verb", '"Anticausative" reflexive denotes that', "is unclear or nonexistent."),
    ("rf_t_imp", rv15, WP + "Reflexive_verb", '"Intransitive" forms (also known as', "to intransitive verbs."),
    ("rf_t_iner", rv15, WP + "Reflexive_verb", '"Inherent" or "pronominal" (inherently or essentially) reflexive verbs lack', "synchronically derived."),
]: nota(ch, lin, url, com, fim)
# as linhas do alemão nas tabelas de exemplos de cada tipo (a linha do inglês da mesma tabela vem junto)
reflexivos = {"tipos": []}
sec15 = None; en15 = None
for l in rv15:
    if l.startswith("== "): sec15 = l.strip("= ").strip(); en15 = None; continue
    c = cel(l)
    if c and c[0] == "English": en15 = c[1:]
    if c and c[0] == "German" and sec15: reflexivos["tipos"].append({"secao": sec15, "de": [x for x in c[1:] if x], "en": en15, "trecho": l, "url": WP + "Reflexive_verb", "fonte": "Wikipedia (en): Reflexive verb, seção '%s'" % sec15})
if len(reflexivos["tipos"]) < 5: erros.append("DG15: esperava as linhas do alemão em 5 tabelas da página Reflexive verb, achei %d" % len(reflexivos["tipos"]))

# ================= DG16: ordem das palavras (Wikipedia: German sentence structure) =================
# a página traz lixo de modelo antes de alguns exemplos ("…'>Der König ist…") e escreve a vírgula opcional como "[,]"
gs16 = [l.split("'>")[-1].replace("[,]", ",") for l in pagina("German_sentence_structure")]; U_GS = WP + "German_sentence_structure"
for ch, com, fim in [
    ("or_intro", "Additionally, German, like all living Germanic standard languages except English", "in independent clauses."),
    ("or_v2", "Declarative sentences use V2 (verb in the second position) word order", "(Vorfeld)."),
    ("or_conj", "Coordinating conjunctions like und", "precede both the prefield and the finite verb"),
    ("or_enfase", "The prefield is often used to convey emphasis.", None),
    ("or_fim", "Non-finite verbs as well as separable particles are placed at the end of the sentence", None),
    ("or_meio", "In the midfield (the part of the clause between", "German word order is highly variable."),
    ("or_import", "German often structures a sentence according to increasing importance of the phrase towards the conversation.", None),
    ("or_pron", "In ditransitive sentences, pronouns usually go between the verb and all other elements of the sentence", None),
    ("or_inv", "An inversion is used to emphasize", "in a sentence."),
    ("or_inv2", "The subject phrase, at the beginning of an indicative unstressed sentence", "in such indicative statements."),
    ("or_iguais", "Verb-second is retained also in the subsequent elements of equal main clauses", "denn ('because')."),
    ("or_denn", "Unlike the synonymous but (in standard German) subordinating weil/da", None),
    ("or_perg", "Questions are generally divided into yes–no questions and wh-questions.", None),
    ("or_wh", "They begin with a question word, which is followed by the conjugated verb", "the rest of the sentence."),
    ("or_sn", "In yes–no questions, the verb-initial word order (V1) is used", "there is no prefield."),
    ("or_sn2", "However, conjunctions and topicalised elements still precede the finite verb", None),
    ("or_imp", "Like questions, commands use V1 word order", None),
    ("or_imp_e", "In contemporary German, the imperative singular ending -e is usually omitted.", None),
    ("or_imp_nf", "Like in English, nouns or non-finite verb forms can sometimes be used to give commands", None),
    ("or_dep", "Dependent clauses follow the Vfinal scheme", None),
]: nota(ch, gs16, U_GS, com, fim)
i16 = [k for k, l in enumerate(gs16) if l == "== Independent clauses =="]; j16 = [k for k, l in enumerate(gs16) if l == "== Dependent clauses =="]
if len(i16) != 1 or len(j16) != 1: erros.append("DG16: seções da página German sentence structure não encontradas")
ordem = {"linhas": {"German_sentence_structure": [l for l in gs16[(i16 or [0])[0]:(j16 or [0])[0]] if l.strip()]}, "url": U_GS, "fonte": "Wikipedia (en): German sentence structure, seção 'Independent clauses'"}

# ================= DG17: orações subordinadas e conectores =================
for ch, com, fim in [
    ("sb_ponte", "However, root clause V2 order occurs when omitting dass after a bridge verb", None),
    ("sb_virg", "In German, all relative clauses are marked with commas", None),
    ("sb_adv", "An adverbial clause begins with a conjunction", None),
    ("sb_outras", "Some other examples of such conjunctions", "yes–no question:"),
]: nota(ch, gs16, U_GS, com, fim)
k17 = [k for k, l in enumerate(gs16) if l == "== Relative clauses ==" or l == "== Adverbial clauses ==" or l == "== Notes =="]
if len(j16) != 1 or len(k17) != 3: erros.append("DG17: seções das orações dependentes não encontradas")
else: ordem["linhas"]["dep"] = [l for l in gs16[j16[0]:k17[0]] + gs16[k17[1]:k17[2]] if l.strip()]

# ================= DG18: orações relativas =================
for ch, com, fim in [
    ("rl_dois", "There are two varieties of relative clauses.", None),
    ("rl_der", "The more common one is based on the definite article der, die, das", None),
    ("rl_welcher", "The second, which is typically used in more literary contexts", "comparable with English which."),
    ("rl_flex", "As in most Germanic languages, including Old English, both of these varieties inflect", None),
    ("rl_concorda", "They take their gender and number from the noun which they modify", None),
    ("rl_dem", "The relative pronoun dem is neuter (otherwise masculine) singular to agree with Landhaus", None),
    ("rl_was", "However, German uses the uninflecting was", None),
    ("rl_part", "Alternatively, particularly in formal registers, participles", "adjectival phrases:"),
]: nota(ch, gs16, U_GS, com, fim)
for ch, com, fim in [
    ("rl_formal", "Instead, welcher (-e, -es) may be used, which is seen to be more formal", "more formal"),
    ("rl_nunca", "The relative pronoun is never omitted in German.", None),
    ("rl_fim", "The conjugated verb is placed at the end of German relative clauses.", None),
]: nota(ch, gp, U_GP, com, fim)
# as traduções dos exemplos com glosa trazem lixo de modelo no meio ("(literal translation</span>…'>lit."): aqui ele é tirado, para a tradução ficar inteira
_r18 = [re.sub(r"literal translation</span>.*?'>", "", l).replace("[,]", ",") for l in pagina("German_sentence_structure")]
_k18 = [k for k, l in enumerate(_r18) if l == "== Relative clauses ==" or l == "== Adverbial clauses =="]
if len(_k18) != 2: erros.append("DG18: seção das orações relativas não encontrada")
else: ordem["linhas"]["rel"] = [l for l in _r18[_k18[0]:_k18[1]] if l.strip()]

# ================= DG19: voz passiva =================
pv_gc = pagina("German_conjugation"); pv_gv = pagina("German_verbs"); pv_pa = pagina("Passive_voice"); pv_im = pagina("Impersonal_passive_voice")
U_PA = WP + "Passive_voice"; U_IM = WP + "Impersonal_passive_voice"
nota("pv_forma", pv_gc, WP + "German_conjugation", "The passive (It is done) may be formed for any tense.", "the verb werden (to become).")
nota("pv_man", pv_gc, WP + "German_conjugation", "German frequently forms a passive-equivalent construction using", None)
nota("pv_dois", pv_gv, WP + "German_verbs", "There are two types of passive forms: static passive and dynamic passive.", None)
nota("pv_aux", pv_gv, WP + "German_verbs", "The static passive uses sein, the dynamic passive is formed with werden", None)
nota("pv_part", pv_gv, WP + "German_verbs", "In both cases, the old infinitive is turned into its passive participle form.", None)
nota("pv_acus", pv_gv, WP + "German_verbs", "A complex infinitive cannot be turned into passive form, with an accusative object", "dative objects.")
nota("pv_perfsein", pv_gv, WP + "German_verbs", "Since the passive is intransitive, having no accusative object, one must use the auxiliary sein", "auxiliary sein")
nota("pv_igual", pv_gv, WP + "German_verbs", "Note that the perfect infinitive of an intransitive verb is created the same way as the static passive infinitive of a transitive verb.", None)
nota("pv_nomes", pv_pa, U_PA, "In German, the auxiliary verb sein marks static passive", "dynamic passive")
nota("pv_estat", pv_pa, U_PA, "A number of German verbs such as bedecken", "static passives.")
nota("pv_imp", pv_im, U_IM, "German has an impersonal passive voice", "impersonal passive voice")
nota("pv_es", pv_im, U_IM, "In the latter example, the subject (Die Kinder", None)
nota("pv_adv", pv_im, U_IM, "The sentence can be constructed without an overt subject by placing an adverbial in the first position", "first position")
def _entre(ls, a, b):
    i = [k for k, l in enumerate(ls) if l.startswith(a)]
    if len(i) < 1: erros.append("DG19: trecho não encontrado: " + a); return []
    j = [k for k, l in enumerate(ls) if k > i[0] and l.startswith(b)]
    if len(j) < 1: erros.append("DG19: fim do trecho não encontrado: " + a); return []
    return [l for l in ls[i[0]:j[0]] if l.strip()]
passiva = {"linhas": {
    "German_conjugation": [l for l in pv_gc if "Der Rasen" in l or "Man kann" in l or "passive-equivalent" in l],
    "German_verbs": _entre(pv_gv, "== Passive infinitive ==", "== Perfect infinitives ==") + _entre(pv_gv, "== Perfect infinitives ==", "sein is used as an auxiliary verb"),
    "Passive_voice": _entre(pv_pa, "The difference between dynamic and stative passives is more evident", "In English, the passive voice expressed with the auxiliary verb") + [l for l in pv_pa if "der Rasen ist gemäht worden" in l],
    "Impersonal_passive_voice": _entre(pv_im, "== German ==", "== Venetian =="),
}}

# ================= DG20: Konjunktiv I e discurso indireto =================
ki_is = pagina("Indirect_speech"); U_IS = WP + "Indirect_speech"
try: _i0 = ki_is.index("== German =="); _i1 = ki_is.index("== See also ==")
except ValueError: erros.append("DG20: seção German da página Indirect speech não achada"); _i0 = _i1 = 0
ki_de = [re.sub(r"^.*\"i\":0\}\}\]\}'>", "", l) for l in ki_is[_i0 + 1:_i1] if l.strip()]
for ch, lin, url, com, fim in [
    ("kj_uso", ksj, U_KSJ, "The present subjunctive occurs in certain expressions", "reported) speech."),
    ("kj_troca", ksj, U_KSJ, "Its use can frequently be replaced by the indicative mood.", None),
    ("kj_neutro", ksj, U_KSJ, "For example, Er sagte, er sei Arzt", "is true or not."),
    ("kj_k2", ksj, U_KSJ, "The past subjunctive can often be used to express the same sentiments", "Er sagte, er hätte keine Zeit."),
    ("kj_fala", ksj, U_KSJ, "However, in speech, the past subjunctive is common without any implication of doubt by the speaker.", None),
    ("kj_ind", ksj, U_KSJ, "Use of the indicative Er sagte, er ist Arzt", "is also common."),
    ("kj_escrita", ksj, U_KSJ, "This is often changed in written reports to the forms using present subjunctive.", None),
    ("kj_forma", ksj, U_KSJ, "The present subjunctive is regular for all verbs except the verb sein", "first and third person singular."),
    ("kj_formal", ksj, U_KSJ, "While the use of present subjunctive for reported speech is formal", "is in decline."),
    ("kj_tempos", ksj, U_KSJ, "It is possible to express the subjunctive in various tenses", "'he will be there')."),
    ("kj_pret", ksj, U_KSJ, "For the preterite, which forms the Konjunktiv II with a somewhat different meaning", "Er sagte, er sei da gewesen."),
    ("kj_subst", ksj, U_KSJ, "On occasion, it is also used as a replacement for the present subjunctive", "are indistinguishable."),
    ("ki_dep", ki_de, U_IS, "German indirect speech consists formally of dependent clauses", "simply implied."),
    ("ki_conj", ki_de, U_IS, "Questions take their question-word", "for the conjunction."),
    ("ki_modo", ki_de, U_IS, "Also, German indirect speech must be put into subjunctive mood.", None),
    ("ki_sem", ki_de, U_IS, "The conjunction \"dass\" can be left out.", "separated by a comma:"),
    ("ki_longo", ki_de, U_IS, "In longer segments of indirect speech", "in direct speech."),
    ("ki_ind", ki_de, U_IS, "Shorter statements of indirect speech may be presented in the indicative", "leave the \"dass\" out:"),
    ("ki_reg", ki_de, U_IS, "The German subjunctive is mostly regular", "-e, -est, -e, -en, et, -en."),
    ("ki_tempo", ki_de, U_IS, "If the direct speech is in the present, the present subjunctive is used.", "into the subjunctive."),
    ("ki_igual", ki_de, U_IS, "If the present subjunctive is the same as the present indicative", "is used."),
    ("ki_wurde", ki_de, U_IS, "If the imperfect subjunctive is the same as the preterite indicative", "(ich würde machen, etc.)."),
    ("ki_k2", ki_de, U_IS, "The second subjunctive is often used even when the first subjunctive form of a verb is unambiguous.", "a large amount of doubt."),
    ("ki_plus", ki_de, U_IS, "If the direct speech is in the pluperfect", "is accurate:"),
]: nota(ch, lin, url, com, fim)
konj1 = {"linhas": {"Subjunctive_mood": [l for l in ksj if l.strip() and not l.startswith("==")], "Indirect_speech": ki_de}}
if len(ki_de) < 15: erros.append("DG20: seção German de Indirect speech com poucas linhas: %d" % len(ki_de))

# ================= DG21: numerais, horas e datas =================
# A Wikipedia em inglês não tem página de numerais alemães: a escrita por extenso vem da caixa "German numbers" de cada verbete
# do Wiktionary (lida mais abaixo, junto com as palavras) e de uma frase da "German grammar"; data e hora vêm da seção
# "Austria, Germany, Switzerland" de "Date and time notation in Europe".
nm_dt = pagina("Date_and_time_notation_in_Germany"); U_DT = WP + "Date_and_time_notation_in_Europe"
try: _d0 = nm_dt.index("== Austria, Germany, Switzerland =="); _d1 = nm_dt.index("== See also ==", _d0)
except ValueError: erros.append("DG21: seção 'Austria, Germany, Switzerland' não achada"); _d0 = _d1 = 0
nm_de = [l for l in nm_dt[_d0 + 1:_d1] if l.strip()]
nm_gg = pagina("German_grammar"); U_GG = WP + "German_grammar"
for ch, lin, url, com, fim in [
    ("nm_unid", nm_gg, U_GG, "Numerals are similar to other Germanic languages.", "'one-and-twenty'."),
    ("nm_data", nm_de, U_DT, "The traditional all-numeric form of writing Gregorian dates in German is", "\"15.4.74\")."),
    ("nm_abrev", nm_de, U_DT, "In Germany and eastern Europe weekday names are commonly", "Dez)."),
    ("nm_24", nm_de, U_DT, "In written German, time is expressed almost exclusively in the 24-hour notation", "14:51 or 14.51."),
    ("nm_12", nm_de, U_DT, "A variant of the 12-hour clock is also used", "approximate times."),
    ("nm_radio", nm_de, U_DT, "On some radio stations, announcers regularly give the current time on both forms", "nine minutes to three\")"),
    ("nm_abs", nm_de, U_DT, "There are two variants of the 12-hour clock used in spoken German", "or 14:45."),
    ("nm_rel", nm_de, U_DT, "The other variant is relative;", "multiples of five minutes."),
    ("nm_excl", nm_de, U_DT, "The relative phrases are exclusive to the 12-hour clock", "24-hour clock."),
    ("nm_omite", nm_de, U_DT, "For hours greater than 12 and non-zero minutes", "13:30 and 19:30."),
    ("nm_ano2", nm_de, U_DT, "Years could be written with two or four digits;", "after the Millennium."),
    ("nm_iso", nm_de, U_DT, "In 1995, also in Germany, the traditional notation was replaced in the DIN 5008 standard", "since 1996-05-01."),
    ("nm_volta", nm_de, U_DT, "Since portions of the population continued to use the old format", "cannot occur."),
    ("nm_ext", nm_de, U_DT, "The expanded form of the date", "day of the month."),
    ("nm_semana", nm_de, U_DT, "Week numbers according to ISO 8601 and the convention of starting the week on Monday", "(DIN 1355)."),
    ("nm_ti", nm_de, U_DT, "The latter is beginning to become more popular", "international projects."),
    ("nm_kw", nm_de, U_DT, "Especially in business communication, written or spoken, it is common to use week numbers", "(\"calendar week\")"),
    ("nm_meia", nm_de, U_DT, "For half-hours, the absolute form as in", "is used everywhere."),
    ("nm_regiao", nm_de, U_DT, "The controversy between the \"absolute\" and \"relative\" ways of giving the time", "\"drei Viertel drei\")."),
]: nota(ch, lin, url, com, fim)
nm_horas = []
for l in nm_de:
    c = cel(l)
    if len(c) == 4 and re.match(r"^1[45]:\d\d$", c[0]): nm_horas.append({"hora": c[0], "abs": c[1], "rel": c[2], "h24": c[3], "trecho": l, "url": U_DT})
if len(nm_horas) != 13: erros.append("DG21: esperava 13 linhas na tabela das horas, achei %d" % len(nm_horas))
numerais = {"horas": nm_horas, "linhas": nm_de}
def caixa_num(s):
    """caixa 'German numbers' do verbete: rótulo → valor, como a caixa escreve"""
    for m in re.finditer(r'<table class="floatright[^>]*>.*?</table>', s, flags=re.S):
        tx = converte("<div id=\"mw-content-text\">" + m.group(0)).split("\n")
        if not any(l.strip().startswith("German numbers") for l in tx): continue
        ls = [l for l in tx if "Cardinal" in l and "Ordinal" in l]
        if not ls: continue
        c = cel(ls[0])[0]
        ROT = ["Cardinal (Germany, Austria)", "Cardinal (Switzerland, Liechtenstein)", "Ordinal (Germany, Austria)", "Ordinal (Switzerland, Liechtenstein)", "Cardinal", "Ordinal abbreviation", "Ordinal", "Sequence adverb", "Adverbial abbreviation", "Adverbial", "Multiplier abbreviation", "Multiplier", "Fractional", "Polygon abbreviation", "Polygon"]
        ps = re.split(r"((?:%s)(?: \([^)]*\))?): " % "|".join(re.escape(r) for r in ROT), c)
        d = {}
        for k in range(1, len(ps) - 1, 2):
            if ps[k] not in d: d[ps[k]] = ps[k + 1].strip()
        return {"campos": d, "trecho": c[:500]}
    return None

# ================= palavras (Wiktionary) =================
CLASSES = ["Noun", "Proper noun", "Verb", "Adjective", "Adverb", "Pronoun", "Preposition", "Numeral", "Article", "Conjunction", "Determiner", "Interjection", "Particle", "Postposition", "Contraction", "Phrase"]
limpa = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s)).replace("\xa0", " ")).strip()
def secao_de(t):
    i = t.find('id="German"')
    if i < 0: return None
    i = t.rfind("<div", 0, i); m = re.search(r'<div class="mw-heading mw-heading2"', t[i + 5:])
    return re.sub(r"<style\b.*?</style>", "", t[i:i + 5 + m.start()] if m else t[i:], flags=re.S)
def itens_ol(h):
    """itens de primeiro nível da primeira <ol> de h: (definição sem exemplos nem subitens, [(exemplo, tradução)])"""
    i = h.find("<ol");
    if i < 0: return []
    prof = 0; itens = []; atual = None; pula = 0; pos = i
    for m in re.finditer(r"<(/?)(ol|ul|dl|li|div|span)\b([^>]*)>", h[i:]):
        a, b = i + m.start(), i + m.end(); fecha, tag, attr = m.group(1) == "/", m.group(2), m.group(3)
        if atual is not None and not pula: atual[0].append(h[pos:a])
        pos = b
        if tag == "ol":
            prof += -1 if fecha else 1
            if prof == 0: break
            if prof >= 2 and not fecha and atual is not None and not pula: pula = ("ol", prof)
            elif fecha and pula and pula == ("ol", prof + 1): pula = 0
        elif tag == "li" and prof == 1 and not pula:
            if not fecha: atual = [[], h[b:], b]; itens.append(atual)
            else: atual = None
        elif tag in ("ul", "dl") and atual is not None:
            if not fecha and not pula: pula = (tag, 0, [1])
            elif pula and pula[0] == tag:
                pula[2][0] += -1 if fecha else 1
                if pula[2][0] == 0: pula = 0
        elif tag in ("span", "div") and atual is not None and not pula and not fecha and re.search(r'class="[^"]*(nyms|citation-whole|HQToggle|h-usage-example|maintenance-line)', attr):
            pula = (tag + "x", 0, [1], tag)
        elif pula and len(pula) == 4 and tag == pula[3]:
            pula[2][0] += -1 if fecha else 1
            if pula[2][0] == 0: pula = 0
    sai = []
    for k, (partes, resto, ini) in enumerate(itens):
        d = limpa("".join(partes))
        # o trecho do item vai até o começo do item seguinte de primeiro nível (serve para ligar cada exemplo à sua definição)
        sai.append([d, h[ini:itens[k + 1][2]] if k + 1 < len(itens) else h[ini:pos]])
    # exemplos: procurados no trecho de cada item até o começo do item seguinte de primeiro nível
    return sai
def exemplos(h):
    r = []
    for m in re.finditer(r'<i class="[^"]*e-example[^"]*"[^>]*>(.*?)</i>(.{0,400}?)<span class="e-translation">(.*?)</span>', h, flags=re.S):
        if "e-example" not in m.group(2): r.append([limpa(m.group(1)), limpa(m.group(3))])
    return r
def tabela_decl(sec_html):
    """tabela de declinação de substantivo logo depois do cabeçalho de classe: {caso: {sg: [...], pl: [...]}} e as notas"""
    m = re.search(r"<table[^>]*>(?:(?!</table>).)*?nominative.*?</table>", sec_html, flags=re.S)
    if not m: return None
    txt = converte("<div id=\"mw-content-text\">" + m.group(0)).split("\n"); d = {}
    for l in txt:
        c = cel(l)
        if c and c[0] in ("nominative", "genitive", "dative", "accusative"):
            if len(c) == 6: d[c[0]] = {"sg": c[3], "pl": c[5], "art_sg": c[2], "art_pl": c[4]}
            elif len(c) == 4: d[c[0]] = {"sg": c[3], "art_sg": c[2]}   # só singular
            else: d[c[0]] = {"bruto": c[1:]}
    return d if len(d) == 4 else None
def tabela_adj(sec_html):
    """tabela "Positive forms of …" do adjetivo: predicativo e as três declinações (strong, weak, mixed), cada uma com quatro casos por m, f, n, plural"""
    m = re.search(r'<table class="inflection-table[^>]*>\s*<caption[^>]*>Positive forms of(?:(?!</table>).)*</table>', sec_html, flags=re.S)
    if not m: return None
    d = {}; sec = None
    for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", m.group(0), flags=re.S):
        ths = [limpa(x) for x in re.findall(r"<th[^>]*>(.*?)</th>", tr, flags=re.S)]; tds = [limpa(x) for x in re.findall(r"<td[^>]*>(.*?)</td>", tr, flags=re.S)]
        for t in ths:
            mm = re.match(r"^(strong|weak|mixed) declension", t)
            if mm: sec = {"strong": "forte", "weak": "fraca", "mixed": "mista"}[mm.group(1)]; d[sec] = {"rotulo": t}
        if "predicative" in ths and len(tds) == 4: d["pred"] = tds
        for t in ths:
            if t in ("nominative", "genitive", "dative", "accusative") and sec and len(tds) == 4: d[sec][t] = tds
    return d if "pred" in d and all(k in d and len(d[k]) == 5 for k in ("forte", "fraca", "mista")) else None
def tabela_det(sec_html):
    """primeira tabela de artigo ou determinante (colunas m, f, n e plural): {caso: [m, f, n, pl]}; None se não houver ou se não tiver essa forma"""
    for m in re.finditer(r"<table[^>]*>(?:(?!</table>).)*?nominative.*?</table>", sec_html, flags=re.S):
        d = {}
        for l in converte("<div id=\"mw-content-text\">" + m.group(0)).split("\n"):
            c = cel(l)
            if c and c[0] in ("nominative", "genitive", "dative", "accusative") and len(c) == 5: d[c[0]] = c[1:]
        if len(d) == 4: return d
    return None
palavras = {}; avisos = []
for f in sorted(glob.glob(os.path.join(P, "wt", "*.html"))):
    w = os.path.basename(f)[:-5]; t = open(f, encoding="utf-8").read(); s = secao_de(t)
    if not s: avisos.append("verbete sem seção German (fica fora): " + w); continue
    ipas = []
    for li in re.findall(r"<li>((?:(?!</li>).)*?IPA<sup>(?:(?!</li>).)*?)</li>", s, flags=re.S) or re.findall(r"<li>((?:(?!</li>).)*?title=\"Appendix:German pronunciation\"(?:(?!</li>).)*?)</li>", s, flags=re.S):
        tx = limpa(li); vals = [limpa(x) for x in re.findall(r'<span class="IPA[^"]*"[^>]*>(.*?)</span>', li, flags=re.S)]
        if vals: ipas.append({"valores": vals, "trecho": tx[:300]})
    entradas = []
    cab = list(re.finditer(r'<div class="mw-heading mw-heading[34]"><h[34] id="([^"]+)">([^<]+)</h[34]>', s))
    for k, m in enumerate(cab):
        if m.group(2) not in CLASSES: continue
        fim = len(s)
        for m2 in cab[k + 1:]:
            if m2.group(2) in CLASSES or m2.group(2).startswith("Etymology"): fim = m2.start(); break
        corpo = s[m.end():fim]
        hw = re.search(r'<span class="headword-line">(.*?)</p>', corpo, flags=re.S)
        if not hw: continue
        h = hw.group(1); cabeca = limpa(h)
        gen = re.search(r'<strong[^>]*headword[^>]*>.*?</strong>(?:&#160;|\s)*<span class="gender">(.*?)</span>', h, flags=re.S)
        generos = re.findall(r'<abbr title="([^"]+)"', gen.group(1)) if gen else []
        def formas(rot):
            mm = re.search(r"<i>(?:<a [^>]*>)?%s(?:</a>)?</i>((?:\s*(?:<i>or</i>|<span class=\"ib-[^>]*>[^<]*</span>)*\s*<b[^>]*>.*?</b>)+)" % rot, h, flags=re.S)
            return [limpa(x) for x in re.findall(r"<b[^>]*>(.*?)</b>", mm.group(1), flags=re.S)] if mm else []
        its = itens_ol(corpo)
        defs = [d for d, _ in its if d]
        # subsentidos (listas numeradas dentro de um sentido): entram depois dos sentidos principais
        i1 = corpo.find("<ol"); f1 = corpo.find("\n</ol>", i1) if i1 >= 0 else -1
        for mo in re.finditer(r"<ol", corpo[i1 + 3:] if i1 >= 0 else ""):
            pos = i1 + 3 + mo.start()
            defs += [d for d, _ in itens_ol(corpo[pos:]) if d and d not in defs]
            if len(defs) > 30: break
        exs = exemplos(corpo[:corpo.find("</ol>", corpo.find("<ol")) + 5] if "<ol" in corpo else "")
        e = {"classe": m.group(2), "cabeca": cabeca[:400], "generos": generos, "genitivo": formas("genitive"), "plural": formas("plural"), "defs": defs[:24], "exemplos": [x for x in exs if len(x[0]) <= 90][:6]}
        if m.group(2) in ("Verb", "Adverb", "Conjunction"):
            # exemplos presos à definição de onde vêm (DG15: reflexivos, preposição fixa, darauf e worauf)
            e["defs_ex"] = [[d, [x for x in exemplos(r) if len(x[0]) <= 110][:8]] for d, r in its if d]
        if m.group(2) == "Verb":
            e["verbo"] = {k2: formas(k2) for k2 in ("third-person singular present", "past tense", "past participle", "auxiliary")}; e["classe_verbo"] = re.findall(r"\((class [^,)]*|weak|strong|irregular[^,)]*|preterite-present)", cabeca)[:2]
            d = tabela_conj(corpo)
            if d: e["conj"] = d
        if m.group(2) == "Adjective": e["adj"] = {k2: formas(k2) for k2 in ("comparative", "superlative")}
        if m.group(2) == "Adjective":
            d = tabela_adj(corpo)
            if d: e["adj_decl"] = d
        if m.group(2) in ("Noun", "Proper noun"):
            d = tabela_decl(corpo)
            if d: e["decl"] = d; nt = re.findall(r"(?m)^(\d)([A-Z][^\n|]{3,80})$", converte("<div id=\"mw-content-text\">" + corpo)); e["decl_notas"] = {a: b for a, b in nt}
        if m.group(2) in ("Article", "Determiner", "Pronoun"):
            d = tabela_det(corpo)
            if d: e["det"] = d
        entradas.append(e)
    if not entradas: erros.append("verbete sem classe reconhecida: " + w); continue
    if not ipas: avisos.append("verbete sem pronúncia (só serve a bancos que não a exigem): " + w)
    # etimologia: o primeiro parágrafo de cada seção "Etymology" do alemão (serve para reconhecer palavra composta: "Haus + Tür")
    etim = [limpa(x)[:300] for x in re.findall(r'<h[34] id="Etymology[^"]*">[^<]*</h[34]>.*?<p>(.*?)</p>', s, flags=re.S)]
    palavras[w] = {"url": WT + w, "fonte": "Wiktionary (en): " + w, "pronuncia": ipas, "etimologia": etim, "entradas": entradas}
    _cx = caixa_num(s)
    if _cx: palavras[w]["numbox"] = _cx

# tabela "German personal pronouns" do verbete ich (Wiktionary): nove colunas (ich, du, er, sie, es, wir, ihr, sie, Sie)
t_ich = secao_de(open(os.path.join(P, "wt", "ich.html"), encoding="utf-8").read()) or ""
pron_tab = None
for m in re.finditer(r"<table[^>]*>.*?</table>", t_ich, flags=re.S):
    tx = converte("<div id=\"mw-content-text\">" + m.group(0)).split("\n")
    if not any(l.strip() == "German personal pronouns" for l in tx): continue
    d = {}
    for l in tx:
        c = cel(l)
        if c and c[0] in ("nominative", "genitive", "dative", "accusative") and len(c) == 10: d[CASO4[c[0].capitalize()]] = {"celulas": c[1:], "trecho": l}
    if len(d) == 4: pron_tab = dict(d, url=WT + "ich", fonte="Wiktionary (en): ich, tabela 'German personal pronouns'"); break
if not pron_tab: erros.append("verbete ich: tabela 'German personal pronouns' não encontrada")
casos["pron"] = pron_tab

# DG18: linhas da seção alemã dos verbetes dessen, deren e denen (notas de uso e exemplos sem tradução, que o leitor de exemplos não pega)
relativas = {"wt": {}}
for w_ in ("dessen", "deren", "denen"):
    t_ = secao_de(open(os.path.join(P, "wt", w_ + ".html"), encoding="utf-8").read()) or ""
    ls_ = [l.strip() for l in converte("<div id=\"mw-content-text\">" + t_).split("\n") if l.strip()]
    if not any("Pronoun" in l for l in ls_): erros.append("DG18: verbete %s sem a seção de pronome" % w_)
    relativas["wt"][w_] = {"linhas": [l[:400] for l in ls_[:60]], "url": WT + w_, "fonte": "Wiktionary (en): " + w_}

print("\n".join("aviso: " + a for a in avisos))
if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit("%d erros: dadosD.json NÃO foi gravado" % len(erros))
sai = {"gerado": datetime.date.today().isoformat(), "licenca": "Wikipedia e Wiktionary em inglês: CC BY-SA 4.0 e GFDL (lida nas páginas)", "alfabeto": alfabeto, "pronomes": pronomes, "relativas": relativas, "passiva": passiva, "konj1": konj1, "numerais": numerais, "verbos": verbos_wp, "passado": passado, "futuro": futuro, "modais": modais, "separaveis": {"ins_pares": sp_ins_pares, "sep_linhas": sp_sep_linhas, "ankommen": sp_ank, "umfahren": sp_umf, "zu": sp_zu, "part": sp_part, "legen": sp_legen}, "consoantes": consoantes, "vogais": vogais, "sons": sons, "genero": genero, "classes_decl": classes_decl, "artigos": artigos, "casos": casos, "adjetivos": adjetivos, "reflexivos": reflexivos, "ordem": ordem, "notas": notas, "palavras": palavras}
json.dump(sai, open(os.path.join(R, "dadosD.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
n = len(alfabeto) + len(consoantes) + len(vogais) + len(sons) + len(notas) + sum(len(p["pronuncia"]) + sum(1 + len(e["defs"]) + len(e["exemplos"]) for e in p["entradas"]) for p in palavras.values())
print("dadosD.json: %d valores com trecho (%d letras, %d linhas de consoantes, %d de vogais, %d sons, %d frases de regra, %d palavras)" % (n, len(alfabeto), len(consoantes), len(vogais), len(sons), len(notas), len(palavras)))
