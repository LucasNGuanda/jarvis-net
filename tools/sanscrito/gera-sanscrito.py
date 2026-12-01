#!/usr/bin/env python3
"""Gera assets/sims/sanscrito/dados.js (SIM.SA) a partir de tools/sanscrito/dadosS.json.

Regra: nada de memória. Letra, transliteração (IAST), pronúncia (IPA), som aproximado, lugar e modo de articulação, sinal de vogal,
classe e gênero das palavras e as frases vêm do JSON (Wikipedia e Wiktionary em inglês, com trecho). O que é escrito à mão aqui é só:
  (1) os nomes em português das classes da tabela (tradução dos rótulos da fonte, que ficam guardados ao lado);
  (2) a escolha da palavra de exemplo de cada letra e a tradução dela (cada tradução exige uma palavra em inglês que tem de estar na definição da fonte);
  (3) a escolha da frase e a tradução dela para o português, que é MINHA, feita a partir da tradução inglesa da fonte (a tela diz isso);
  (4) o transliterador devanágari → IAST, que é uma regra e por isso é MEDIDO: tem de reproduzir todas as transliterações que a fonte traz.
Com qualquer erro, não grava. Uso: python3 tools/sanscrito/gera-sanscrito.py"""
import json, os, re, sys, unicodedata
R = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(R, "dadosS.json"), encoding="utf-8"))
erros = []

# ---------- (4) transliterador devanágari → IAST ----------
VOG = {"अ": "a", "आ": "ā", "इ": "i", "ई": "ī", "उ": "u", "ऊ": "ū", "ऋ": "ṛ", "ॠ": "ṝ", "ऌ": "ḷ", "ॡ": "ḹ", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au"}
MAT = {"ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "ṛ", "ॄ": "ṝ", "ॢ": "ḷ", "ॣ": "ḹ", "े": "e", "ै": "ai", "ो": "o", "ौ": "au"}
CON = {"क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "ṅ", "च": "c", "छ": "ch", "ज": "j", "झ": "jh", "ञ": "ñ", "ट": "ṭ", "ठ": "ṭh", "ड": "ḍ", "ढ": "ḍh", "ण": "ṇ",
       "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n", "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "व": "v", "श": "ś", "ष": "ṣ", "स": "s", "ह": "h", "ळ": "ḷ"}  # ळ (védico): as duas fontes escrevem ḷ (Wikipedia: "ळ ḷa"; apêndice do Wiktionary: rā́ḷ), igual à vogal ऌ
OUT = {"ं": "ṃ", "ः": "ḥ", "ँ": "m̐", "ऽ": "'", "।": "|", "॥": "||"}
ACENTOS = "॒॑᳚‌‍"
def iast(s):
    s = "".join(ch for ch in s if ch not in ACENTOS)
    out = []; i = 0
    while i < len(s):
        ch = s[i]
        if ch in CON:
            out.append(CON[ch]); nx = s[i + 1] if i + 1 < len(s) else ""
            if nx == "्": i += 2; continue
            if nx in MAT: out.append(MAT[nx]); i += 2; continue
            out.append("a"); i += 1; continue
        if ch in VOG: out.append(VOG[ch])
        elif ch in OUT: out.append(OUT[ch])
        elif "०" <= ch <= "९": pass
        else: out.append(ch)
        i += 1
    return "".join(out)
def sem_acento(t):
    """tira o acento tônico védico (agudo ou grave) da leitura da fonte; o agudo de ś faz parte da letra e fica"""
    out, base = "", ""
    for c in unicodedata.normalize("NFD", t):
        if not unicodedata.combining(c): base = c
        if c in "\u0301\u0300" and base not in "sS": continue
        out += c
    return unicodedata.normalize("NFC", out)

# medida do transliterador: letras da tabela e todo "tr=" dos verbetes
med_ok, med_tot, med_ruins = 0, 0, []
for L in D["letras"]:
    d = L["dev"].split("/")[0].strip()
    if L["tipo"] == "sinal": continue
    med_tot += 1
    if iast(d) == L["iast"]: med_ok += 1
    else: med_ruins.append(f"{d}: regra {iast(d)}, fonte {L['iast']}")
for w, p in D["palavras"].items():
    for e in p["entradas"]:
        m = re.search(r"\btr=([^|}]+)", e["cabeca"])
        if not m: continue
        for t in m.group(1).split(","):
            med_tot += 1
            if unicodedata.normalize('NFC', iast(w)) == sem_acento(t.strip()): med_ok += 1
            else: med_ruins.append(f"{w}: regra {iast(w)}, fonte {t}")
CONJ = []
for c in D["conjuntos"]:
    med_tot += 1
    if iast(c["dev"]) == c["leitura_fonte"]: med_ok += 1
    else: med_ruins.append(f"{c['dev']}: regra {iast(c['dev'])}, fonte {c['leitura_fonte']}")
    partes = [x for x in re.split("(?<=\u094d)", c["dev"]) if x]
    CONJ.append({"d": c["dev"], "iast": c["leitura_fonte"], "partes": partes, "regra": {"conj_meia_forma": "meia", "conj_ra": "ra", "conj_embaixo": "embaixo", "conj_ksa_jna": "especial"}[c["regra"]]})
# uma leitura da fonte pode ser de variante acentuada do mesmo verbete; qualquer diferença é listada e reprova
if med_ruins: erros.append("transliterador difere da fonte: " + "; ".join(med_ruins))

# ---------- (1) nomes em português dos rótulos da fonte ----------
LUGAR = {"kaṇṭhya(Velar)": ("gutural", "kaṇṭhya", "velar"), "tālavya(Palatal)": ("palatal", "tālavya", "palatal"), "mūrdhanya(Retroflex)": ("cerebral", "mūrdhanya", "retroflexa"),
         "dantya(Dental)": ("dental", "dantya", "dental"), "oṣṭhya(Labial)": ("labial", "oṣṭhya", "labial"),
         "kaṇṭhatālavya(Palatovelar)": ("palatal", "kaṇṭhatālavya", "gutural e palatal ao mesmo tempo"), "kaṇṭhoṣṭhya(Labiovelar)": ("labial", "kaṇṭhoṣṭhya", "gutural e labial ao mesmo tempo")}
MODO = {"sparśa(Occlusive)": ("muda (oclusiva)", "sparśa"), "anunāsika(Nasal)": ("nasal", "anunāsika"), "antastha(Approximant)": ("semivogal", "antastha"), "ūṣman/saṃgharṣī(Fricative)": ("sibilante ou aspirada (fricativa)", "ūṣman")}
VOZ = {"aghoṣa": "surda", "saghoṣa": "sonora"}
ASP = {"alpaprāṇa": "não aspirada", "mahāprāṇa": "aspirada"}
LINHAS = ["gutural", "palatal", "cerebral", "dental", "labial"]
LONGAS = {"आ", "ई", "ऊ", "ॠ", "ॡ"}

# ---------- (2) palavra de exemplo de cada letra: [letra, palavra, classe no verbete, palavra em inglês da definição, tradução, referência da frase ou None] ----------
PAL = [
 ("अ", "अश्व", "noun", "horse", "cavalo", "RV|4.57.1"), ("आ", "आत्मन्", "noun", "breath", "sopro vital; o si mesmo", None), ("इ", "इन्द्र", "propn", "Indra", "Indra (o deus)", None),
 ("ई", "ईश्वर", "adj", "capable", "capaz (como substantivo: senhor)", "BhP|11.23.2"), ("उ", "उदक", "noun", "water", "água", "RV|10.166.5"), ("ऊ", "ऊर्मि", "noun", "wave", "onda", "RV|6.17.12"),
 ("ऋ", "ऋषि", "noun", "sage", "sábio vidente (rishi)", "RV|1.31.1"), ("ऌ", "कॢप्त", "adj", "arranged", "arrumado, preparado", None),
 ("ए", "एक", "num", "one", "um", None), ("ऐ", "ऐश्वर्य", "noun", "sovereignty", "soberania, poder", None), ("ओ", "ओषधि", "noun", "herb", "erva, planta medicinal", "RV|5.83.5"), ("औ", "औषध", "noun", "medicine", "remédio", None),
 ("अं / ं", "संस्कृत", "adj", "perfected", "bem formado, aperfeiçoado (é a palavra \"sânscrito\")", "R|5.30.17"), ("अः / ः", "दुःख", "noun", "sorrow", "sofrimento, dor", None),
 ("क", "कर्मन्", "noun", "action", "ação, ato (karma)", "Bhag|Chapter II.47"), ("ख", "ख", "noun", "cavity", "buraco, cavidade", None), ("ग", "गुरु", "adj", "heavy", "pesado (como substantivo: mestre, guru)", "RV|4.5.6"),
 ("घ", "घृत", "noun", "ghee", "manteiga clarificada (ghee)", "RV|5.86.6"), ("ङ", "अङ्ग", "noun", "limb", "membro do corpo", None),
 ("च", "चक्र", "noun", "wheel", "roda", "RV|10.10.7"), ("छ", "छाया", "noun", "shade", "sombra", "RV|6.16.38"), ("ज", "जल", "noun", "water", "água", None), ("झ", "झष", "noun", "fish", "peixe", None), ("ञ", "ज्ञान", "noun", "knowledge", "conhecimento", None),
 ("ट", "टीका", "noun", "commentary", "comentário (de um texto)", None), ("ठ", "कण्ठ", "noun", "throat", "garganta", None), ("ड", "डमरु", "noun", "drum", "tambor ritual", None), ("ढ", "दृढ", "adj", "firm", "firme", None), ("ण", "गुण", "noun", "strand", "fio, cordão (e, daí, qualidade)", None),
 ("त", "तपस्", "noun", "heat", "calor; ascese", "MBh|15.44.30-31"), ("थ", "रथ", "noun", "chariot", "carro de guerra", "RV|8.20.12"), ("द", "देव", "noun", "god", "deus", "RV|10.90.7"), ("ध", "धर्म", "noun", "law", "lei, dever, virtude (dharma)", "Bhag|IV.8"), ("न", "नमस्", "noun", "homage", "reverência, saudação", "RV|1.27.13"),
 ("प", "पुत्र", "noun", "son", "filho", "RV|8.18.5"), ("फ", "फल", "noun", "fruit", "fruto", None), ("ब", "बल", "noun", "strength", "força", None), ("भ", "भक्ति", "noun", "partition", "partilha (e, daí, devoção)", None), ("म", "मनस्", "noun", "mind", "mente", "RV|5.61.6-7"),
 ("य", "योग", "noun", "yoga", "junção, atrelagem (ioga)", "RV|10.39.12"), ("र", "राजन्", "noun", "king", "rei", "RV|6.36.4"), ("ल", "लोक", "noun", "space", "espaço aberto, mundo", "RV|6.47.8.1"), ("व", "वेद", "noun", "knowledge", "conhecimento sagrado (Veda)", "RV|8.19.5"),
 ("श", "शान्ति", "noun", "cessation", "cessação, paz", None), ("ष", "षष्", "num", "six", "seis", None), ("स", "सत्य", "adj", "true", "verdadeiro", "RV|6.22.1"), ("ह", "हस्त", "noun", "hand", "mão", "RV|2.33.7"),
]
# ---------- (3) tradução das frases para o português (minha, a partir da tradução inglesa da fonte) ----------
FR_PT = {
 "RV|4.57.1": "Com o senhor do campo, nosso amigo, nós vencemos; que ele nos dê gado, <b>cavalos</b> e sustento, pois com tais dádivas ele nos faz felizes.",
 "BhP|11.23.2": "Ó discípulo de Bṛhaspati, não há homem neste mundo <b>capaz</b> de recompor a sua mente depois de ela ter sido perturbada pelas palavras ofensivas de uma pessoa má.",
 "RV|10.166.5": "Que eu seja o mais alto [entre vocês, rivais], tendo tomado os seus bens seguros; meus pés pisaram as suas cabeças. Falem comigo de debaixo dos meus pés, como rãs coaxam <b>de dentro da água</b>; como rãs coaxam <b>de dentro da água</b>.",
 "RV|6.17.12": "Libertaste a <b>onda</b> impetuosa das águas, a grande cheia dos rios, que estava cercada e detida. Dirigiste para baixo, ó Indra, o curso delas pelas encostas, correndo para o oceano.",
 "RV|1.31.1": "Tu, Agni, foste o primeiro <b>rishi</b> Aṅgiras, uma divindade; foste o amigo auspicioso dos deuses. No teu rito nasceram os Maruts, sábios, que tudo discernem, de armas brilhantes.",
 "RV|5.83.5": "Tu, Parjanya, por cuja função a terra se curva, por cuja função o gado de casco prospera, por cuja função as <b>plantas</b> tomam todas as formas, concede-nos grande felicidade.",
 "R|5.30.17": "Sou bem pequeno e, acima de tudo, sou um macaco; e, mesmo assim, falarei aqui a fala <b>aperfeiçoada</b> dos humanos.",
 "Bhag|Chapter II.47": "[E o Senhor disse:] \"Só tens direito sobre as tuas <b>ações</b>, e os resultados dessas ações não estão sob o teu controle. Nunca te consideres a causa dos resultados das tuas <b>atividades</b>, nem te apegues à inação\".",
 "RV|4.5.6": "Purificador, Agni, concede a mim, que não descuido do teu culto, esta riqueza vasta e bem-vinda, como uma carga <b>pesada</b> a um carregador fraco, junto com alimento revigorante; riqueza segura, abundante, tangível, feita dos sete elementos.",
 "RV|5.86.6": "Assim foi paga a Indra e Agni a oferenda que dá força, como <b>manteiga</b> purificada pelas pedras. Deem aos nossos príncipes alto renome, deem riqueza aos que cantam o seu louvor, deem alimento aos que cantam o seu louvor.",
 "RV|10.10.7": "Eu, Yamī, estou tomada de amor por Yama, para repousar no mesmo leito ao lado dele. Como esposa eu me entregaria ao meu marido. Como <b>rodas</b> de um carro, corramos ao encontro um do outro.",
 "RV|6.16.38": "A ti viemos em busca de abrigo, como à <b>sombra</b> contra o calor ardente.",
 "MBh|15.44.30-31": "Também eu já não me importo com a realeza como antes, ó rainha; é a <b>ascese</b> que agora atrai por inteiro a minha mente. Esta terra toda parece vazia agora, bela senhora, e não me dá prazer.",
 "RV|8.20.12": "Ferozes, vigorosos, de braços fortes, eles não precisam empenhar (a energia de) sua gente; arcos e flechas estão prontos nos seus <b>carros</b>; a glória (da conquista) sobre os exércitos (hostis) é de vocês.",
 "RV|10.90.7": "Imolaram como vítima, sobre a relva sagrada, Puruṣa, nascido antes da criação; com ele sacrificaram as <b>divindades</b> que eram Sādhyas e os que eram rishis.",
 "Bhag|IV.8": "[E o Senhor disse:] Para salvar os piedosos e destruir o mal, e para restabelecer a <b>virtude</b>, eu apareço era após era.",
 "RV|1.27.13": "<b>Reverência</b> aos poderosos e <b>reverência</b> aos menores [deuses]; <b>reverência</b> aos mais jovens e <b>reverência</b> aos mais velhos [deuses]! Prestemos culto aos deuses, se tivermos poder: não reconheçam, ó deuses, prece melhor do que esta.",
 "RV|8.18.5": "Pois bem sabem estes <b>filhos</b> de Aditi manter longe as inimizades; sem rival, dando amplo espaço, eles salvam da aflição.",
 "RV|5.61.6-7": "Sim, muita mulher é mais firme e melhor do que o homem que se afasta dos deuses e não presta culto. Aquela que distingue o fraco e cansado e o homem que tem sede e passa necessidade põe a sua <b>mente</b> nos deuses.",
 "RV|10.39.12": "Venham nesse carro que os Ṛbhus fizeram para vocês, o carro, Aśvins, mais veloz que o pensamento, em cuja <b>atrelagem</b> a filha do céu nasce e de Vivasvat vêm a noite e o dia auspiciosos.",
 "RV|6.36.4": "Louvado por nós, faz correr a fonte, ó Indra, de riquezas excelentes e brilhantes. Pois tu és senhor dos homens, sem igual: de todo o mundo tu és o único <b>rei</b>.",
 "RV|6.47.8.1": "Conduze-nos ao <b>espaço amplo</b>, ó tu que sabes, à felicidade, à segurança e à luz do sol.",
 "RV|8.19.5": "O mortal que serviu a Agni com <b>oblação, lenha, saber ritual</b> e reverência, hábil no sacrifício.",
 "RV|6.22.1": "Com estes meus hinos glorifico aquele Indra, o único a ser invocado pelos mortais; o Senhor, o Poderoso, de vigor viril, vitorioso, herói, <b>verdadeiro</b> e cheio de sabedoria.",
 "RV|2.33.7": "Onde está aquela tua <b>mão</b> benigna, ó Rudra, que dá saúde e traz conforto, ó tu que removes a aflição que os deuses nos mandaram? Ó Forte, olha para mim com compaixão.",
}
OBRAS = {"RV": "Rigveda", "Bhag": "Bhagavad Gita", "MBh": "Mahabharata", "R": "Ramayana", "BhP": "Bhagavata Purana"}

def limpa_wiki(t):
    t = re.sub(r"\{\{(?:lb|c|cln|q|sa-a|\+obj|taxlink)\|[^}]*\}\}\s*", "", t)
    t = re.sub(r"\{\{m\|sa\|([^|}]*)[^}]*\}\}", r"\1", t)
    t = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", t)
    return re.sub(r"\s+", " ", t).strip()
def negrito(t):
    partes = t.split("'''"); out = ""
    for i, x in enumerate(partes): out += ("<b>" if i % 2 else "") + x + ("</b>" if i % 2 else "")
    return out
def linhas(t):
    return [negrito(re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", x).strip()) for x in re.split(r"<br\s*/?>", t) if x.strip()]

usadas = {}
LET = []
porletra = {p[0]: p for p in PAL}
for L in D["letras"]:
    dv = L["dev"]; glifo = dv.split("/")[0].strip(); sinal = dv.split("/")[-1].strip() if "/" in dv else None
    o = {"d": glifo, "iast": L["iast"], "tipo": L["tipo"], "ipaDev": L["ipa_devanagari"]}
    if sinal: o["sinal"] = sinal
    pr = L.get("pronuncia")
    if pr:
        if pr["iast"] != (L["iast"][:-1] if L["tipo"] == "consoante" else L["iast"]): erros.append(f"{glifo}: IAST da tabela de pronúncia ({pr['iast']}) difere do da tabela de letras ({L['iast']})")
        o["ipa"] = pr["ipa"]; o["aprox"] = pr["aprox_en"]
    else: o["ipa"] = None; o["aprox"] = None
    if L["tipo"] == "vogal":
        lg = LUGAR.get(L["lugar_fonte"])
        if not lg: erros.append(f"{glifo}: lugar desconhecido {L['lugar_fonte']!r}"); continue
        o.update({"linha": LINHAS.index(lg[0]), "lugar": lg[0], "lugarSa": lg[1], "lugarObs": lg[2], "matra": L["com_pa"], "longa": glifo in LONGAS or L["iast"] in ("e", "ai", "o", "au"),
                  "col": {"primeira coluna": 0, "segunda coluna": 1}[L["duracao"]]})
        if lg[1] in ("kaṇṭhatālavya", "kaṇṭhoṣṭhya"): o["col"] = 2 + {"primeira coluna": 0, "segunda coluna": 1}[L["duracao"]]; o["composta"] = True
        if (glifo in LONGAS) != (L["duracao"] == "segunda coluna") and "composta" not in o: erros.append(f"{glifo}: breve/longa não bate com a coluna da fonte")
    elif L["tipo"] == "consoante":
        lg, md = LUGAR.get(L["lugar_fonte"]), MODO.get(L["modo_fonte"])
        if not lg or not md: erros.append(f"{glifo}: rótulo desconhecido"); continue
        o.update({"linha": LINHAS.index(lg[0]), "lugar": lg[0], "lugarSa": lg[1], "lugarObs": lg[2], "modo": md[0], "modoSa": md[1], "voz": VOZ[L["voz_fonte"]], "vozSa": L["voz_fonte"], "asp": ASP[L["aspiracao_fonte"]], "aspSa": L["aspiracao_fonte"], "col": L["coluna"]})
    else:
        o.update({"linha": None, "col": 0 if "ṃ" in L["iast"] else 1})
    # palavra de exemplo
    pp = porletra.get(dv)
    if pp:
        _, w, classe, chave, pt, ref = pp
        ver = D["palavras"].get(w)
        if not ver: erros.append(f"{glifo}: palavra {w} sem verbete baixado"); continue
        como_sinal = False
        if sinal:
            if sinal not in w: erros.append(f"{glifo}: a palavra {w} não tem o sinal {sinal}")
        elif glifo not in w:
            # vogal que só aparece depois de consoante, na forma de sinal (a fonte dá o sinal na coluna "com प")
            if L["tipo"] == "vogal" and L["com_pa"][1:] and L["com_pa"][1:] in w: como_sinal = True
            else: erros.append(f"{glifo}: a palavra {w} não tem a letra")
        ent = [e for e in ver["entradas"] if (classe is None or e["classe"] == classe) and any(re.search(r"\b" + re.escape(chave) + r"\b", limpa_wiki(d["texto"])) for d in e["defs"])]
        if classe is None and not ent:
            bruto = open(os.path.join(R, "dadosS.json"), encoding="utf-8").read()
            erros.append(f"{glifo}: {w} sem entrada com cabeçalho; ver verbete")
        if not ent and classe is not None: erros.append(f"{glifo}: {w} não tem entrada {classe} com '{chave}' na definição"); continue
        if ent:
            e = ent[0]; df = next(d for d in e["defs"] if re.search(r"\b" + re.escape(chave) + r"\b", limpa_wiki(d["texto"])))
            gen = re.search(r"\{\{sa-\w+\|([mfn,]+)[|}]", e["cabeca"]); trf = re.search(r"\btr=([^|}]+)", e["cabeca"])
            o["pal"] = {"d": w, "iast": iast(w), "classe": {"noun": "substantivo", "adj": "adjetivo", "num": "numeral", "propn": "nome próprio"}[e["classe"]], "gen": gen.group(1) if gen else None, "pt": pt, "en": limpa_wiki(df["texto"])[:160], "acento": trf.group(1).split(",")[0] if trf else None, "url": ver["url"]}
            if como_sinal: o["pal"]["comoSinal"] = True
            if ref:
                cit = [c for en in ver["entradas"] for d in en["defs"] for c in d["citacoes"] if ref in c["referencia"]]
                if not cit: erros.append(f"{glifo}: {w} sem citação {ref}")
                elif ref not in FR_PT: erros.append(f"{glifo}: falta a tradução da frase {ref}")
                else:
                    c = cit[0]; obra, lugar = ref.split("|", 1)
                    if "'''" not in c["passagem"]: erros.append(f"{glifo}: a frase {ref} não marca a palavra")
                    o["frase"] = {"ref": f"{OBRAS[obra]} {lugar.replace('Chapter ', '')}", "sa": linhas(c["passagem"]), "iast": [negrito(iast(re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', x)).strip()) for x in re.split(r"<br\s*/?>", c["passagem"]) if x.strip()], "en": " ".join(linhas(c["traducao_en"])), "pt": FR_PT[ref]}
                    usadas[ref] = o["frase"]
    LET.append(o)
# frase em que a letra aparece, para as letras cuja palavra não tem frase na fonte (a tela diz que é outra frase, não a da palavra)
for o in LET:
    if "frase" in o: continue
    alvo = o.get("sinal") or o["d"]
    for ref, f in usadas.items():
        texto = "".join(re.sub(r"</?b>", "", x) for x in f["sa"])
        # vogal independente e consoante: o próprio caractere tem de estar na frase
        if alvo in texto: o["fraseDe"] = ref; break
FRASES = {ref: f for ref, f in usadas.items()}
# conferências de forma
if len(LET) != 49: erros.append(f"esperava 49 letras, vieram {len(LET)}")
cons = [o for o in LET if o["tipo"] == "consoante"]
if len(cons) != 33: erros.append(f"esperava 33 consoantes, vieram {len(cons)}")
for i in range(5):
    linha = sorted([o for o in cons if o["linha"] == i and o["col"] < 5], key=lambda x: x["col"])
    if [o["col"] for o in linha] != [0, 1, 2, 3, 4]: erros.append(f"linha {LINHAS[i]}: as cinco mudas e nasal não estão completas")
    # aspirada = a não aspirada + h, na leitura da fonte
    if linha and not (linha[1]["iast"] == linha[0]["iast"][:-1] + "ha" and linha[3]["iast"] == linha[2]["iast"][:-1] + "ha"): erros.append(f"linha {LINHAS[i]}: aspiradas não batem com as não aspiradas")
for o in LET:
    if o["tipo"] == "vogal" and o["matra"] != "प" + {v: k for k, v in MAT.items()}.get(o["iast"], "") and o["iast"] != "a": erros.append(f"{o['d']}: sinal de vogal da fonte ({o['matra']}) difere do esperado")
# ---------- sandhi de vogais (SG02): exemplos de Whitney, §126 a §135, e a regra, MEDIDA contra eles ----------
def whitney(t):
    """transliteração de Whitney → IAST: ç = ś, āi = ai, āu = au, ṁ e ṅ antes de s = ṃ; sem acentos; sem os apóstrofos de vogal fundida"""
    t = sem_acento(unicodedata.normalize("NFC", t)).replace("ç", "ś").replace("āi", "ai").replace("āu", "au").replace("ṁ", "ṃ").replace("ṅs", "ṃs")
    return re.sub(r"[’”‘“`]", "", t)
VOGS = ["ai", "au", "a", "ā", "i", "ī", "u", "ū", "ṛ", "ṝ", "e", "o"]
CLASSE = {"a": "A", "ā": "A", "i": "I", "ī": "I", "u": "U", "ū": "U", "ṛ": "R", "ṝ": "R"}
LONGA = {"A": "ā", "I": "ī", "U": "ū", "R": "ṝ"}
SEMI = {"I": "y", "U": "v", "R": "r"}
def fim_vogal(w):
    for v in VOGS:
        if w.endswith(v): return v
    return None
def ini_vogal(w):
    for v in VOGS:
        if w.startswith(v): return v
    return None
def sandhi_v(a, b, modo):
    """a termina em vogal, b começa por vogal. modo: 'palavras', 'composto' (as mesmas regras) ou 'interno'. Devolve (resultado, parágrafo de Whitney, nome) ou None."""
    f, i = fim_vogal(a), ini_vogal(b)
    if f is None or i is None: return None
    A, B = a[:len(a) - len(f)], b[len(i):]
    cf, ci = CLASSE.get(f), CLASSE.get(i)
    if cf and cf == ci: return (A + LONGA[cf] + B, "126", "fusão em vogal longa")
    if cf == "A":
        if ci == "I": return (A + "e" + B, "127", "guṇa")
        if ci == "U": return (A + "o" + B, "127", "guṇa")
        if ci == "R": return (A + "ar" + B, "127", "guṇa")
        if i in ("e", "ai"): return (A + "ai" + B, "127", "vṛddhi")
        if i in ("o", "au"): return (A + "au" + B, "127", "vṛddhi")
    if cf in SEMI: return (A + SEMI[cf] + b, "129", "vogal vira semivogal")
    if modo == "interno": return (A + {"e": "ay", "o": "av", "ai": "āy", "au": "āv"}[f] + b, "131", "ditongo se abre em vogal + semivogal")
    if f in ("e", "o") and i == "a": return (a + " '" + B, "135", "o a inicial some")
    if f == "e": return (A + "a " + b, "133", "o e perde o fim e fica o hiato")
    if f == "ai": return (A + "ā " + b, "133", "o ai perde o fim e fica o hiato")
    if f == "au": return (A + "āv" + b, "134b", "o au vira āv")
    return None
junta = lambda t: re.sub(r"[\s']", "", t)
SANDHI = []; sv_ok = sv_tot = 0
for x in D["sandhi_vogal"]["exemplos"]:
    pw = x["partes_whitney"]; par = x["par"]
    m = re.match(r"^(\S+) \+ (\S+)$", pw) or re.match(r"^(\S+?)[-—](\S+)$", pw) or (re.match(r"^(\S+) (\S+)$", pw) if par == 135 else None)
    if not m:
        if par == 135: continue   # três palavras: envolve também o visarga (tema SG03)
        erros.append(f"sandhi: não li as partes de {x['dev']}: {pw}"); continue
    a, b = whitney(m.group(1)), whitney(m.group(2))
    modo = "interno" if par == 131 else "palavras" if (" + " in pw or par == 135) else "composto"
    lido = whitney(x["leitura_whitney"])
    med_tot += 1
    if junta(iast(x["dev"])) == junta(lido): med_ok += 1
    else: med_ruins.append(f"{x['dev']}: regra {iast(x['dev'])}, Whitney {lido}")
    if fim_vogal(a) is None or ini_vogal(b) is None: continue   # final em ḥ (sáḥ abravīt): visarga, fica para o SG03
    r = sandhi_v(a, b, modo); sv_tot += 1
    if r and junta(lido).endswith(junta(r[0])) and r[1] == (str(par) if par != 134 else "134b"): sv_ok += 1
    else: erros.append(f"regra de sandhi difere de Whitney em {a} + {b} ({modo}): regra {r}, Whitney {lido} (§{par})")
    SANDHI.append({"par": r[1] if r else str(par), "d": x["dev"], "a": a, "b": b, "modo": modo, "res": r[0] if r else None, "lido": lido, "nome": r[2] if r else None})
if med_ruins: erros.append("transliterador difere de Whitney: " + "; ".join(med_ruins))
# ---------- sandhi de consoantes finais (SG03): as tabelas do apêndice do Wiktionary, lidas e conferidas ----------
# universo dos sons seguintes: pausa, as 11 vogais e as consoantes (leitura sem o a)
CONS_ = [o for o in LET if o["tipo"] == "consoante"]
c_ = lambda o: o["iast"][:-1]
VOG_S = ["a", "ā", "i", "ī", "u", "ū", "ṛ", "e", "ai", "o", "au"]
CLS = {"vowels": VOG_S, "voiced consonants": [c_(o) for o in CONS_ if o["voz"] == "sonora"], "voiceless consonants": [c_(o) for o in CONS_ if o["voz"] == "surda"],
       "consonants": [c_(o) for o in CONS_], "nasals": [c_(o) for o in CONS_ if o["col"] == 4], "sibilants": [c_(o) for o in CONS_ if o["col"] == 6],
       # "labials" = as mudas e a nasal dos lábios: Whitney, §213 a ("unchanged only before a vowel or a labial mute")
       "labials": [c_(o) for o in CONS_ if o["linha"] == 4 and o["col"] <= 4],
       "velar and labial stops": [c_(o) for o in CONS_ if o["linha"] in (0, 4) and o["col"] < 4], "pause": ["pausa"]}
CLS_PT = {"vowels": "vogal", "voiced consonants": "consoante sonora", "voiceless consonants": "consoante surda", "consonants": "consoante", "nasals": "nasal", "sibilants": "sibilante", "labials": "labial (p, ph, b, bh, m)", "velar and labial stops": "muda gutural ou labial", "pause": "pausa"}
EXC_PT = {"vowels": "menos a", "voiced consonants": None, "consonants": "menos as sibilantes"}
NOTA_PT = {"(Vedic, see text)": "védico", "(Vedic)": "védico", "(Rigvedic)": "no Rigveda", "(in Vedic often combined with a following vowel)": "no védico, muitas vezes combinado com a vogal seguinte"}
def le_contexto(ctx):
    """lê o contexto da fonte ("Before ...") e devolve (sons, descrição em português, mudanças na palavra seguinte)"""
    t = ctx; muda = {}; sons = []; pt = []
    m = re.search(r"\s*\(with अ \(a\) disappearing\)", t)
    if m: muda["a"] = "'"; t = t.replace(m.group(0), "")
    for m in re.finditer(r",? (?:with |and )?(\S+) \((ś|h)\),? \(?becoming \S+ \((\w+)\)\)?", t): muda[m.group(2)] = m.group(3)
    t = re.sub(r", with \S+ \(h\) becoming \S+ \(\w+\)", "", t); t = re.sub(r" \(becoming \S+ \(\w+\)\)", "", t)
    t = t.replace("Before ", "")
    exc = {}
    for m in re.finditer(r"(vowels|voiced consonants|consonants) \(except ([^()]*(?:\([^()]*\))?[^()]*)\)", t):
        alvo = m.group(2); exc[m.group(1)] = re.findall(r"\((\w+)\)", alvo) or CLS[alvo]
    t = re.sub(r" \(except [^()]*(?:\([^()]*\))?[^()]*\)", "", t)
    for tok in [x.strip().replace("velar_e_labial", "velar and labial stops") for x in re.split(r",| and ", t.replace("velar and labial stops", "velar_e_labial")) if x.strip()]:
        e = re.match(r"^\S+ \((\w+)\)$", tok)
        if e: sons.append(e.group(1)); pt.append(e.group(1)); continue
        if tok not in CLS: erros.append(f"sandhi: contexto que não sei ler: {tok!r} em {ctx!r}"); continue
        fora = exc.get(tok, [])
        sons += [x for x in CLS[tok] if x not in fora]
        pt.append(CLS_PT[tok] + (f" (menos {', '.join(fora) if len(fora) < 4 else ('as nasais' if fora == CLS['nasals'] else 'as sibilantes')})" if fora else ""))
    return sons, " · ".join(pt), muda
TABC = []; cobertura = []
UNIV = ["pausa"] + VOG_S + [c_(o) for o in CONS_]
for T in D["sandhi_consoante"]["tabelas"]:
    base = T["base"]; bl = sem_acento(T["base_leitura"])
    med_tot += 1
    if iast(base) == bl: med_ok += 1
    else: erros.append(f"sandhi: {base}: regra {iast(base)}, fonte {bl}")
    linhas = []; visto = {}
    for Lh in T["linhas"]:
        if Lh["contexto"] == "Elsewhere": sons, pt, muda = None, "nos outros casos", {}
        else: sons, pt, muda = le_contexto(Lh["contexto"])
        formas = []
        for f in Lh["formas"]:
            med_tot += 1
            if iast(f["dev"]) == sem_acento(f["leitura"]): med_ok += 1
            else: erros.append(f"sandhi: {f['dev']}: regra {iast(f['dev'])}, fonte {f['leitura']}")
            if f["nota"] and f["nota"] not in NOTA_PT: erros.append(f"sandhi: nota sem tradução: {f['nota']}")
            formas.append({"d": f["dev"], "iast": iast(f["dev"]), "nota": NOTA_PT.get(f["nota"]) if f["nota"] else None})
        if not formas: erros.append(f"sandhi: linha sem forma em {base}: {Lh['contexto']}")
        linhas.append({"sons": sons, "pt": pt, "formas": formas, "muda": muda, "en": Lh["contexto"]})
    usados = [x for l in linhas if l["sons"] is not None for x in l["sons"]]
    for l in linhas:
        if l["sons"] is None: l["sons"] = [x for x in UNIV if x not in usados]
    todos = [x for l in linhas for x in l["sons"]]
    rep = sorted({x for x in todos if todos.count(x) > 1}); falta = [x for x in UNIV if x not in todos]
    if rep: erros.append(f"sandhi: em {base}, som em mais de uma linha: {rep}")
    cobertura.append((bl, falta))
    # o pedaço final que muda: o que sobra da base depois do maior começo comum a todas as formas
    todas = [bl] + [f["iast"] for l in linhas for f in l["formas"]]
    k = 0
    while all(len(x) > k for x in todas) and len({x[k] for x in todas}) == 1: k += 1
    TABC.append({"id": bl, "sec": T["secao"].replace("Words on ", ""), "desc": T["descricao"], "base": {"d": base, "iast": bl}, "raiz": bl[:k], "fim": bl[k:], "linhas": linhas, "falta": falta})
REGRA_SR = D["sandhi_consoante"]["regra_s_r"]["valor"]
# conferência cruzada com outra fonte: os exemplos de Whitney com -aḥ + a (§135) têm de sair da tabela de -as do apêndice
def aplica_final(palavra, som):
    """forma de uma palavra antes de um som, pela tabela cujo final ela tem (o final mais comprido primeiro)"""
    for T in sorted(TABC, key=lambda t: -len(t["fim"])):
        if T["id"] in ("sas",): continue
        if palavra.endswith(T["fim"]):
            for l in T["linhas"]:
                if som in l["sons"]: return palavra[:len(palavra) - len(T["fim"])] + l["formas"][0]["iast"][len(T["raiz"]):], l["muda"], T["id"]
    return None
cz_ok = cz_tot = 0
for x in D["sandhi_vogal"]["exemplos"]:
    if x["par"] != 135: continue
    ws = whitney(x["partes_whitney"]).split(" ")
    if len(ws) < 2 or not ws[-2].endswith("ḥ"): continue
    a, b = ws[-2][:-1] + "s", ws[-1]; lido = whitney(x["leitura_whitney"]).split(" ")
    r = aplica_final(a, b[0]); cz_tot += 1
    if r and r[0] == lido[-2] and r[1].get("a") == "'" and lido[-1] == b[1:]: cz_ok += 1
    else: erros.append(f"sandhi: Whitney §135 {a} + {b} dá {lido[-2:]}, a tabela do apêndice dá {r}")
# ---------- os oito casos e as declinações (SG04 em diante) ----------
CASO_ID = {"nominative": "nom", "accusative": "acc", "instrumental": "ins", "dative": "dat", "ablative": "abl", "genitive": "gen", "locative": "loc", "vocative": "voc"}
# tradução minha de cada frase de função da fonte (a frase em inglês fica guardada ao lado, e a tela mostra as duas)
CASO_PT = {"nom": ("nominativo", "marca o sujeito do verbo"), "acc": ("acusativo", "usado para o objeto direto de um verbo transitivo"), "ins": ("instrumental", "marca o meio pelo qual o sujeito realiza a ação, física ou abstratamente"),
           "dat": ("dativo", "usado para indicar o objeto indireto de um verbo transitivo"), "abl": ("ablativo", "usado para expressar movimento para longe de algo"), "gen": ("genitivo", "marca um substantivo como modificador de outro substantivo"),
           "loc": ("locativo", "corresponde vagamente às preposições \"em\", \"sobre\", \"junto a\""), "voc": ("vocativo", "usado para a palavra que identifica a quem se fala")}
KAR = {"Kartā": "nom", "Karman": "acc", "Karaṇa": "ins", "Sampradāna": "dat", "Apādāna": "abl", "Adhikaraṇa": "loc"}
KAR_CHAVE = {"nom": "nominative", "acc": "accusative", "ins": "instrumental", "dat": "dative", "abl": "ablative", "loc": "locative"}
CASOS = []
ordem = [x["caso"] for x in D["casos"]["funcoes"]]
if ordem != list(CASO_ID): erros.append(f"casos: a ordem da fonte mudou: {ordem}")
for x in D["casos"]["funcoes"]:
    cid = CASO_ID[x["caso"]]; kar = [k for k in D["casos"]["karakas"] if KAR.get(k["nome"]) == cid]
    if kar and KAR_CHAVE[cid] not in kar[0]["valor"]: erros.append(f"casos: o kāraka {kar[0]['nome']} não fala de {KAR_CHAVE[cid]} na fonte")
    CASOS.append({"id": cid, "pt": CASO_PT[cid][0], "en": x["caso"], "func": CASO_PT[cid][1], "funcEn": x["valor"], "karaka": kar[0]["nome"].lower() if kar else None})
# palavras com declinação: [palavra, começo do título da tabela na fonte, palavra em inglês que tem de estar numa definição, tradução]
DC_PT = [
 ("देव", "Masculine a-stem", "god", "deus"), ("धर्म", "Masculine a-stem", "law", "lei, dever, virtude (dharma)"), ("पुत्र", "Masculine a-stem", "son", "filho"), ("लोक", "Masculine a-stem", "world", "mundo"),
 ("योग", "Masculine a-stem", "yoga", "junção, atrelagem (ioga)"), ("वेद", "Masculine a-stem", "knowledge", "conhecimento sagrado (Veda)"), ("हस्त", "Masculine a-stem", "hand", "mão"), ("रथ", "Masculine a-stem", "chariot", "carro de guerra"),
 ("अश्व", "Masculine a-stem", "horse", "cavalo"), ("गुण", "Masculine a-stem", "string", "fio, cordão"),
 ("फल", "Neuter a-stem", "fruit", "fruto"), ("जल", "Neuter a-stem", "water", "água"), ("बल", "Neuter a-stem", "strength", "força"),
 ("सेना", "Feminine ā-stem", "army", "exército"), ("कन्या", "Feminine ā-stem", "maiden", "moça"), ("छाया", "Feminine ā-stem", "shadow", "sombra"), ("टीका", "Feminine ā-stem", "commentary", "comentário (de um texto)"),
 ("नदी", "Feminine ī-stem", "river", "rio"), ("देवी", "Feminine ī-stem", "goddess", "deusa"),
 ("अग्नि", "Masculine i-stem", "fire", "fogo (e o deus Agni)"), ("ऋषि", "Masculine i-stem", "sage", "sábio vidente (rishi)"),
 ("मति", "Feminine i-stem", "thought", "pensamento, intenção"), ("भक्ति", "Feminine i-stem", "partition", "partilha"), ("शान्ति", "Feminine i-stem", "peace", "paz"), ("ओषधि", "Feminine i-stem", "herb", "erva, planta medicinal"),
 ("वारि", "Neuter i-stem", "water", "água"),
 ("गुरु", "Masculine u-stem", "heavy", "pesado (como substantivo: mestre)"), ("धेनु", "Feminine u-stem", "cow", "vaca"), ("मधु", "Neuter u-stem", "honey", "mel"),
 ("पितृ", "Masculine ṛ-stem", "father", "pai"), ("मातृ", "Feminine ṛ-stem", "mother", "mãe"),
 ("राजन्", "Masculine an-stem", "king", "rei"), ("आत्मन्", "Masculine an-stem", "soul", "alma, o si mesmo"), ("कर्मन्", "Neuter an-stem", "action", "ação, ato (karma)"), ("नामन्", "Neuter an-stem", "name", "nome"),
 ("मनस्", "Neuter as-stem", "mind", "mente"), ("तपस्", "Neuter as-stem", "heat", "calor; ascese"), ("नमस्", "Neuter as-stem", "homage", "reverência, saudação"),
 ("वाच्", "Feminine root-stem", "speech", "fala, voz"), ("भगवत्", "Masculine vat-stem", "venerable", "venerável, afortunado"),
]
# marcas de variante das tabelas do dicionário (o índice ao lado da forma) → rótulo em português
MARCA_PT = {"Vedic": "védico", "Brāhmaṇas": "nos Brāhmaṇas", "Rigvedic": "no Rigveda", "Rare": "raro", "Epic": "épico", "Taittiriya Samhita": "na Taittirīya Saṃhitā"}
def le_notas(t):
    out = {}
    for m in re.finditer(r"(\d)([^0-9]+)", t or ""):
        chave = m.group(2).strip().rstrip(".").split(".")[0].strip()
        out[m.group(1)] = MARCA_PT.get(chave, "variante")
    return out
GEN = {"Masculine": "m", "Feminine": "f", "Neuter": "n"}
VED = "॒॑᳚"
DECL = []
# Palavras só da aba Leitura: mesmo formato e mesmas conferências, mas num banco À PARTE (DECL2), para não mexer nas contas medidas dos temas SG04 a SG07.
DC2_PT = [
 ("इन्द्रिय", "Neuter a-stem", "power", "poder; faculdade dos sentidos"), ("काम", "Masculine a-stem", "desire", "desejo"), ("कुल", "Neuter a-stem", "family", "família"), ("ज्ञान", "Neuter a-stem", "knowledge", "conhecimento"),
 ("दुःख", "Neuter a-stem", "sorrow", "dor, sofrimento"), ("देह", "Masculine a-stem", "body", "corpo"), ("नर", "Masculine a-stem", "man", "homem, pessoa"), ("पाप", "Neuter a-stem", "evil", "mau; o mal"),
 ("पार्थ", "Masculine a-stem", "Arjuna", "Pārtha (Arjuna, filho de Pṛthā)"), ("पुरुष", "Masculine a-stem", "man", "homem, pessoa"), ("प्रज्ञा", "Feminine ā-stem", "wisdom", "sabedoria"), ("बुद्धि", "Feminine i-stem", "intelligence", "inteligência, entendimento"),
 ("भारत", "Masculine a-stem", "descended", "Bhārata (descendente de Bharata)"), ("मृत्यु", "Masculine u-stem", "death", "morte"), ("मोह", "Masculine a-stem", "bewilderment", "confusão, perplexidade"), ("युद्ध", "Neuter a-stem", "battle", "batalha, guerra"),
 ("राज्य", "Neuter a-stem", "kingdom", "reino"), ("शरीर", "Neuter a-stem", "body", "corpo"), ("शोक", "Masculine a-stem", "sorrow", "tristeza, aflição"), ("सुख", "Neuter a-stem", "pleasant", "agradável, confortável, feliz"), ("स्वर्ग", "Masculine a-stem", "heaven", "céu, paraíso"),
 ("अर्जुन", "Masculine a-stem", "Arjuna", "Arjuna (nome próprio)"), ("अर्थ", "Masculine a-stem", "aim", "objetivo, sentido; proveito"), ("आचार्य", "Masculine a-stem", "teacher", "mestre"), ("कर्तृ", "Masculine ṛ-stem", "doer", "aquele que faz, agente"),
 ("कार्य", "Neuter a-stem", "done", "o que deve ser feito; ato"), ("कृष्ण", "Masculine a-stem", "Krishna", "Kṛṣṇa (nome próprio); negro, escuro"), ("केशव", "Masculine a-stem", "Krishna", "Keśava (epíteto de Viṣṇu e de Kṛṣṇa)"), ("क्रोध", "Masculine a-stem", "anger", "ira"),
 ("गात्र", "Neuter a-stem", "limb", "membro (do corpo)"), ("चाप", "Masculine a-stem", "bow", "arco"), ("चित्त", "Neuter a-stem", "thinking", "pensamento, mente"), ("जन्मन्", "Neuter an-stem", "birth", "nascimento"), ("त्वच्", "Feminine root-stem", "skin", "pele"),
 ("दोष", "Masculine a-stem", "fault", "falta, defeito"), ("धन", "Neuter a-stem", "prize", "prêmio (de uma disputa)"), ("धीर", "Masculine a-stem", "wise", "sábio; firme"), ("नित्य", "Masculine a-stem", "eternal", "eterno, constante"), ("निशा", "Feminine ā-stem", "night", "noite"),
 ("पण्डित", "Masculine a-stem", "learned", "instruído, sábio"), ("पाण्डव", "Masculine a-stem", "Pandava", "Pāṇḍava (filho de Pāṇḍu)"), ("पावक", "Masculine a-stem", "fire", "puro, brilhante; fogo"), ("प्राण", "Masculine a-stem", "breath", "sopro, respiração, vida"),
 ("बन्धु", "Masculine u-stem", "kinsman", "parente; laço"), ("ब्रह्मन्", "Neuter an-stem", "Brahman", "Brahman"), ("भय", "Neuter a-stem", "fear", "medo"), ("भाव", "Masculine a-stem", "being", "o tornar-se, o ser; estado"), ("मारुत", "Masculine a-stem", "wind", "relativo ao vento; vento"),
 ("मार्ग", "Masculine a-stem", "path", "caminho"), ("मित्र", "Masculine a-stem", "friend", "amigo"), ("मुख", "Neuter a-stem", "mouth", "boca; rosto"), ("मुनि", "Masculine i-stem", "sage", "sábio (asceta)"), ("राक्षस", "Masculine a-stem", "demon", "demônio (rākṣasa)"),
 ("राम", "Masculine a-stem", "Rāma", "Rāma (nome próprio)"), ("रूप", "Neuter a-stem", "form", "forma, aparência"), ("वन", "Neuter a-stem", "forest", "floresta"), ("विषय", "Masculine a-stem", "matter", "assunto; esfera"), ("शत्रु", "Masculine u-stem", "enemy", "inimigo"),
 ("शब्द", "Masculine a-stem", "word", "som; palavra"), ("शर", "Masculine a-stem", "arrow", "flecha"), ("शस्त्र", "Neuter a-stem", "sword", "arma cortante (faca, espada)"), ("सङ्ग", "Masculine a-stem", "contact", "contato, apego"), ("समत्व", "Neuter a-stem", "equanimity", "igualdade; equanimidade"),
 ("सिद्धि", "Feminine i-stem", "success", "êxito, realização"), ("हेतु", "Masculine u-stem", "motive", "motivo, causa"),
]
dc2_faltam = [w for w, *_ in DC2_PT if w not in D["declinacoes"]]
for w, tit, chave, pt in DC_PT + DC2_PT:
    dd = D["declinacoes"].get(w)
    if not dd: avisos_decl = True; continue   # verbete ainda não baixado: fica de fora (o tema só usa o que está aqui)
    tb = [t for t in dd["tabelas"] if t["titulo"].startswith(tit + " declension of")]
    if not tb: erros.append(f"declinação: {w} não tem tabela '{tit}'"); continue
    if not any(re.search(r"\b" + re.escape(chave) + r"\b", d) for d in dd["definicoes"]): erros.append(f"declinação: {w}: '{chave}' não está nas definições da fonte")
    t = tb[0]
    if t["colunas"] != ["singular", "dual", "plural"]: erros.append(f"declinação: {w}: colunas inesperadas {t['colunas']}")
    marcas = le_notas(t["notas"])
    casos = {}
    for cid in CASO_ID.values():
        linha = t["casos"].get(cid)
        if not linha or len(linha) != 3: erros.append(f"declinação: {w}: caso {cid} incompleto"); continue
        cols = []
        for col in linha:
            fs = []
            for f in col:
                d = "".join(ch for ch in f["dev"] if ch not in VED); lido = sem_acento(f["leitura"])
                med_tot += 1
                if iast(d) == lido: med_ok += 1
                else: erros.append(f"declinação: {w} {cid}: regra {iast(d)}, fonte {lido}")
                if f["nota"] and f["nota"] not in marcas: erros.append(f"declinação: {w} {cid}: forma com índice {f['nota']} sem nota na tabela")
                fs.append({"d": d, "iast": lido, "ved": True, "nota": marcas.get(f["nota"], "variante")} if f["nota"] else {"d": d, "iast": lido})
            if not [x for x in fs if not x.get("ved")]:
                # casa em que o dicionário só dá formas marcadas: ficam todas como comuns, com a nota
                for x in fs: x.pop("ved", None)
            cols.append(fs)
        casos[cid] = cols
    m = re.match(r"^(Masculine|Feminine|Neuter) (.+?)-stem", tit)
    DECL.append({"d": w, "iast": iast(w), "gen": GEN[m.group(1)], "tema": m.group(2), "pt": pt, "def": "; ".join(dd["definicoes"][:4])[:280], "casos": casos})
_d2 = {w for w, *_ in DC2_PT}; DECL2 = [x for x in DECL if x["d"] in _d2]; DECL = [x for x in DECL if x["d"] not in _d2]
# ---- pronomes (SG08): tabelas dos verbetes do Wiktionary. [página, nome (IAST), tipo, palavra em inglês que tem de estar numa definição ou no título da tabela, tradução, {gênero: começo do título}]
PR_PT = [
 ("अहम्", "aham", "pessoal", "I", "eu", {"x": "First-person pronoun"}), ("त्वम्", "tvam", "pessoal", "Second-person", "tu, você", {"x": "Second-person pronoun"}),
 ("तद्", "tad", "demonstrativo", "that", "aquele, esse; ele, ela", {"m": "Masculine pronominal a-stem", "f": "Feminine pronominal ā-stem", "n": "Neuter pronominal a-stem"}),
 ("एतद्", "etad", "demonstrativo", "this", "este (aqui)", {"m": "Masculine pronominal a-stem", "f": "Feminine pronominal ā-stem", "n": "Neuter pronominal a-stem"}),
 ("इदम्", "idam", "demonstrativo", "this", "este", {"m": "Masculine demonstrative pronoun", "f": "Feminine demonstrative pronoun", "n": "Neuter demonstrative pronoun"}),
 ("किम्", "kim", "interrogativo", "who", "quem? o quê?", {"m": "Masculine pronominal a-stem", "f": "Feminine pronominal ā-stem", "n": "Neuter pronominal a-stem"}),
 ("यद्", "yad", "relativo", "who", "que, o qual", {"m": "Masculine pronominal a-stem", "f": "Feminine pronominal ā-stem", "n": "Neuter pronominal a-stem"}),
 ("सर्व", "sarva", "adjetivo pronominal", "all", "todo, inteiro", {"m": "Masculine pronominal a-stem", "f": "Feminine pronominal ā-stem", "n": "Neuter pronominal a-stem"}),
]
def le_tabela(w, t, com_voc=False, extras=()):
    """uma tabela de declinação do dicionário → {caso: [sing, dual, plural]}; confere a leitura de cada forma"""
    global med_tot, med_ok
    if t["colunas"] != ["singular", "dual", "plural"]: erros.append(f"pronome: {w}: colunas inesperadas {t['colunas']}")
    marcas = le_notas(t["notas"]); casos = {}
    for cid in list(CASO_ID.values()) + list(extras):
        linha = t["casos"].get(cid)
        if not linha:
            if cid != "voc": erros.append(f"pronome: {w}: falta o caso {cid}")
            continue
        if len(linha) != 3: erros.append(f"pronome: {w}: caso {cid} incompleto"); continue
        cols = []
        for col in linha:
            fs = []
            for f in col:
                d = "".join(ch for ch in f["dev"] if ch not in VED); lido = sem_acento(f["leitura"]); med_tot += 1
                if iast(d) == lido: med_ok += 1
                else: erros.append(f"pronome: {w} {cid}: regra {iast(d)}, fonte {lido}")
                if f["nota"] and f["nota"] not in marcas: erros.append(f"pronome: {w} {cid}: forma com índice {f['nota']} sem nota na tabela")
                fs.append({"d": d, "iast": lido, "ved": True, "nota": marcas.get(f["nota"], "variante")} if f["nota"] else {"d": d, "iast": lido})
            if fs and not [x for x in fs if not x.get("ved")]:
                for x in fs: x.pop("ved", None)
            cols.append(fs)
        casos[cid] = cols
    return casos
PRON = []
for w, nome, tipo, chave, pt, gens in PR_PT:
    dd = D["declinacoes"].get(w)
    if not dd: erros.append(f"pronome: {w} sem verbete baixado"); continue
    if not any(re.search(r"\b" + re.escape(chave) + r"\b", d) for d in dd["definicoes"] + [t["titulo"] for t in dd["tabelas"]]): erros.append(f"pronome: {w}: '{chave}' não está nas definições nem nos títulos da fonte")
    if iast(w) != nome: erros.append(f"pronome: {w}: nome {nome} × leitura {iast(w)}")
    o = {"id": nome, "d": w, "iast": nome, "tipo": tipo, "pt": pt, "gens": {}}
    for g, tit in gens.items():
        tb = [t for t in dd["tabelas"] if t["titulo"].startswith(tit + " declension of")]
        if len(tb) != 1: erros.append(f"pronome: {w}: esperava uma tabela '{tit}', achei {len(tb)}"); continue
        c = le_tabela(w, tb[0], extras=("encacc", "encdat") if g == "x" else ())
        if g == "x": o["encl"] = {"acc": c.pop("encacc", None), "dat": c.pop("encdat", None)}
        o["gens"][g] = c
    PRON.append(o)
# cruzamento com a Wikipedia ("Sanskrit nominals"): as formas enclíticas que a tabela da Wikipedia dá entre parênteses têm de ser as do dicionário (nas = naḥ, vas = vaḥ antes de pausa)
_wp = D["casos"]["frases"]
if "pron_encl" not in _wp or "enclitic" not in _wp["pron_encl"]["valor"]: erros.append("pronomes: a frase da Wikipedia sobre as formas enclíticas não foi achada")
for _k in ("pron_3", "pron_sa", "pron_etad", "pron_idam", "pron_kim", "pron_sarva"):
    if _k not in _wp: erros.append(f"pronomes: falta a frase {_k} da Wikipedia")
# ---- verbos (SG09 em diante): tabelas de conjugação dos verbetes do Wiktionary. [página (3ª do singular do presente), palavra em inglês que tem de estar numa definição, tradução]
VB_PT = [
 ("भवति", "become", "tornar-se, ser"), ("गच्छति", "go", "ir"), ("पश्यति", "see", "ver"), ("वदति", "speak", "falar, dizer"), ("तिष्ठति", "stand", "ficar de pé, permanecer"), ("पिबति", "drink", "beber"), ("नयति", "lead", "conduzir, levar"), ("वसति", "dwell", "morar"),
 ("भाषते", "speak", "falar"), ("लभते", "obtain", "obter"), ("मन्यते", "think", "pensar, julgar"),
 ("दीव्यति", "play", "jogar (dados)"), ("तुदति", "strike", "bater, golpear"), ("चोरयति", "steal", "roubar"),
 ("अत्ति", "eat", "comer"), ("अस्ति", "be", "ser, estar, existir"), ("जुहोति", "sacrifice", "oferecer em sacrifício"), ("ददाति", "give", "dar"), ("सुनोति", "press", "espremer (o soma)"), ("शृणोति", "hear", "ouvir"),
 ("रुणद्धि", "obstruct", "obstruir, deter"), ("तनोति", "extend", "estender"), ("करोति", "do", "fazer"), ("क्रीणाति", "buy", "comprar"), ("जानाति", "know", "saber, conhecer"),
]
TEMPO_M = {("pres", "ind"): "pres", ("pres", "imp"): "imp", ("pres", "opt"): "opt", ("impf", "ind"): "impf"}
TIPO_OK = {"P": "active", "A": "middle", "U": "both"}
VERB = []; verbos_faltam = []
# Verbos só da aba Leitura (banco à parte, VERB2: não entram nas medidas dos temas SG09 a SG12)
VB2_PT = [("अर्हति", "deserve", "merecer; dever"), ("आप्नोति", "obtain", "alcançar, obter"), ("इच्छति", "desire", "desejar"), ("चरति", "move", "mover-se, andar"), ("चिन्तयति", "think", "pensar"), ("जायते", "born", "nascer"), ("जीवति", "live", "viver"),
 ("त्यजति", "abandon", "abandonar, deixar"), ("पतति", "fall", "cair; voar"), ("ब्रवीति", "say", "dizer"), ("युध्यते", "fight", "lutar"), ("वक्ति", "say", "dizer"), ("विन्दति", "find", "achar, obter"), ("शोचति", "grieve", "afligir-se; brilhar"), ("स्मरति", "remember", "lembrar"), ("हन्ति", "kill", "golpear, matar"), ("हरति", "take", "levar, tomar")]
for w, chave, pt in VB_PT + VB2_PT:
    dd = D.get("conjugacoes", {}).get(w)
    if not dd: verbos_faltam.append(w); continue   # verbete ainda não baixado: fica de fora
    if not any(re.search(r"\b" + re.escape(chave) + r"\b", d) for d in dd["definicoes"]): erros.append(f"verbo: {w}: '{chave}' não está nas definições da fonte"); continue
    if not dd["classe"] or not dd["tipo"] or not dd["raiz"]: erros.append(f"verbo: {w}: falta classe, tipo ou raiz no cabeçalho ({dd['cabeca'][:1]})"); continue
    if dd["tipo"]["sigla"] not in TIPO_OK: erros.append(f"verbo: {w}: tipo desconhecido {dd['tipo']}"); continue
    o = {"d": w, "iast": iast(w), "raiz": {"d": dd["raiz"], "iast": iast("".join(ch for ch in dd["raiz"] if ch not in VED))}, "classe": dd["classe"], "tipo": dd["tipo"]["sigla"], "tipoEn": dd["tipo"]["titulo"], "pt": pt, "t": {}, "part": {}}
    for t in dd["tabelas"]:
        marcas = le_notas(t["notas"])
        for f in t["formas"]:
            m = f["marcas"].split("|"); d = "".join(ch for ch in f["dev"] if ch not in VED); lido = sem_acento(f["leitura"]); med_tot += 1
            if iast(d) == lido: med_ok += 1
            else: erros.append(f"verbo: {w} {f['marcas']}: regra {iast(d)}, fonte {lido}")
            if len(m) == 3 and m[2] == "part": o["part"].setdefault(m[1], []).append({"d": d, "iast": lido}); continue
            if len(m) != 5 or (m[2], m[4]) not in TEMPO_M: continue   # subjuntivo e injuntivo (védicos) ficam de fora
            if m[3] == "pass":   # da passiva guarda-se só a 3ª do singular do presente (o resto fica na fonte, para não pesar o site)
                if m[0] == "3" and m[1] == "s" and (m[2], m[4]) == ("pres", "ind") and not f["nota"]: o["pass3"] = {"d": d, "iast": lido}
                continue
            if f["nota"] and f["nota"] not in marcas: erros.append(f"verbo: {w} {f['marcas']}: forma com índice {f['nota']} sem nota na tabela")
            cel = o["t"].setdefault(TEMPO_M[(m[2], m[4])], {}).setdefault(m[3], {}).setdefault(m[0], [[], [], []])["sdp".index(m[1])]
            if any(x["iast"] == lido for x in cel): continue   # forma repetida na mesma casa da tabela da fonte: entra uma vez
            cel.append({"d": d, "iast": lido, "ved": True, "nota": marcas.get(f["nota"], "variante")} if f["nota"] else {"d": d, "iast": lido})
    for tk, vz in o["t"].items():
        for v, ps in vz.items():
            for pe in "321":
                if pe not in ps or any(not c for c in ps[pe]): erros.append(f"verbo: {w}: {tk} {v} pessoa {pe} incompleta")
                else:
                    for c in ps[pe]:
                        if not [x for x in c if not x.get("ved")]:
                            for x in c: x.pop("ved", None)
    if "pres" not in o["t"]: erros.append(f"verbo: {w}: sem tabela do presente"); continue
    voz0 = "mid" if o["tipo"] == "A" else "act"
    if o["t"]["pres"].get(voz0, {}).get("3", [[{}]])[0][0].get("iast") != o["iast"]: erros.append(f"verbo: {w}: a 3ª do singular da tabela não é a forma de citação")
    VERB.append(o)
_v2 = {w for w, *_ in VB2_PT}; VERB2 = [x for x in VERB if x["d"] in _v2]; VERB = [x for x in VERB if x["d"] not in _v2]; verbos_faltam = [w for w in verbos_faltam if w not in _v2]
# ---- outros tempos (SG10): páginas do futuro, do perfeito e do aoristo de cada raiz; as tabelas entram no verbo do banco que tem a MESMA raiz no cabeçalho
EXTRA_PG = ["भविष्यति", "गमिष्यति", "पास्यति", "वत्स्यति", "करिष्यति", "ज्ञास्यति", "श्रोष्यति", "लप्स्यते", "बभूव", "चकार", "जगाम", "आस", "अभूत्", "अकार्षीत्", "अगमत्"]
TEMPO_X = {("fut", "ind"): "fut", ("cond", "ind"): "cond", ("perf", "ind"): "perf", ("aor", "ind"): "aor"}
extra_faltam = []; extra_ok = []
for w in EXTRA_PG:
    dd = D.get("conjugacoes", {}).get(w)
    if not dd: extra_faltam.append(w); continue
    rz = "".join(ch for ch in (dd["raiz"] or "") if ch not in VED); alvo = [o for o in VERB if o["raiz"]["d"] == rz]
    if len(alvo) != 1: erros.append(f"tempos: {w}: a raiz do cabeçalho ({dd['raiz']}) não é a de um verbo do banco"); continue
    o = alvo[0]; novos = {}
    for t in dd["tabelas"]:
        marcas = le_notas(t["notas"])
        for f in t["formas"]:
            m = f["marcas"].split("|")
            if len(m) == 3 and m[2] == "part" and m[0] in ("fut", "perf") and m[1] in ("act", "mid") and not f["nota"]:
                dp = "".join(ch for ch in f["dev"] if ch not in VED); lp = sem_acento(f["leitura"])
                if iast(dp) != lp: erros.append(f"tempos: {w} particípio: regra {iast(dp)}, fonte {lp}")
                lst = o.setdefault("partx", {}).setdefault(m[0], {}).setdefault(m[1], [])
                if not any(x["iast"] == lp for x in lst): lst.append({"d": dp, "iast": lp})
                continue
            if len(m) != 5 or (m[2], m[4]) not in TEMPO_X or m[3] not in ("act", "mid"): continue
            d = "".join(ch for ch in f["dev"] if ch not in VED); lido = sem_acento(f["leitura"]); med_tot += 1
            if iast(d) == lido: med_ok += 1
            else: erros.append(f"tempos: {w} {f['marcas']}: regra {iast(d)}, fonte {lido}")
            if f["nota"] and f["nota"] not in marcas: erros.append(f"tempos: {w} {f['marcas']}: forma com índice {f['nota']} sem nota na tabela")
            cel = novos.setdefault(TEMPO_X[(m[2], m[4])], {}).setdefault(m[3], {}).setdefault(m[0], [[], [], []])["sdp".index(m[1])]
            if any(x["iast"] == lido for x in cel): continue   # a mesma forma em duas tabelas da página (आस tem duas): entra uma vez
            cel.append({"d": d, "iast": lido, "ved": True, "nota": marcas.get(f["nota"], "variante")} if f["nota"] else {"d": d, "iast": lido})
    for tk, vz in novos.items():
        for v in list(vz):
            ps = vz[v]
            if any(pe not in ps or any(not c for c in ps[pe]) for pe in "321"): del vz[v]; continue   # voz incompleta na fonte: fica de fora
            for pe in "321":
                for c in ps[pe]:
                    if not [x for x in c if not x.get("ved")]:
                        for x in c: x.pop("ved", None)
        if not vz: continue
        if tk in o["t"]: erros.append(f"tempos: {w}: {o['iast']} já tinha o tempo {tk}"); continue
        o["t"][tk] = vz; o.setdefault("cit", {})[tk] = {"d": w, "iast": iast(w)}; extra_ok.append(f"{o['iast']}:{tk}({'+'.join(vz)})")
    if not novos: erros.append(f"tempos: {w}: nenhuma tabela aproveitada")
# o futuro e o condicional de kṛ da Wikipedia têm de ser os do dicionário
def cruza_wp(chave, verbo, tk):
    linhas = D.get("verbos", {}).get("modelos", {}).get(chave, {}).get("valor", []); v = [o for o in VERB if o["iast"] == verbo]; okc = tot = 0; dif = []; mod = {"act": {}, "mid": {}}
    if len(linhas) != 3 or not v or tk not in v[0]["t"]: return {"ok": 0, "total": 0, "dif": ["sem dados"]}, None
    for l in linhas:
        c = [y.strip() for y in l.strip("|").split("|")]; pe = c[0][0]
        for vz, cols in (("act", c[1:4]), ("mid", c[4:7])):
            mod[vz][pe] = [wp_forma(x) for x in cols]
            for k, t in enumerate(cols):
                if vz not in v[0]["t"][tk]: continue
                tot += 1; dic = [x["iast"] for x in v[0]["t"][tk][vz][pe][k]]
                if wp_forma(t) in dic: okc += 1
                else: dif.append(f"{tk} {vz} {pe}{'sdp'[k]}: Wikipedia {wp_forma(t)}, dicionário {'/'.join(dic)}")
    return {"ok": okc, "total": tot, "dif": dif}, mod
# a tabela das dez classes da Wikipedia tem de bater com a classe que o dicionário dá aos verbos-modelo
ORD = {"First": 1, "Second": 2, "Third": 3, "Fourth": 4, "Fifth": 5, "Sixth": 6, "Seventh": 7, "Eighth": 8, "Ninth": 9, "Tenth": 10}
CLASSES = []
for x in D.get("verbos", {}).get("classes", []):
    c = [y.strip() for y in x["valor"].strip("|").split("|")]
    if len(c) < 6 or c[4] not in ORD: erros.append(f"classes: linha inesperada {x['valor'][:60]}"); continue
    amostra = sem_acento(c[5].split(" ")[0].replace("·", ""))
    CLASSES.append({"n": ORD[c[4]], "raiz": sem_acento(c[0].replace("√", "").rstrip("-")), "trat": c[2], "tema": c[3], "amostra": c[5], "obs": c[6] if len(c) > 6 else "", "tematica": ORD[c[4]] in (1, 4, 6, 10)})
    v = [o for o in VERB if o["iast"] == amostra]
    if v and v[0]["classe"] != ORD[c[4]]: erros.append(f"classes: {amostra} é classe {ORD[c[4]]} na Wikipedia e {v[0]['classe']} no dicionário")
if len(CLASSES) != 10 or sorted(c["n"] for c in CLASSES) != list(range(1, 11)): erros.append(f"classes: esperava as dez classes, achei {sorted(c['n'] for c in CLASSES)}")
CLASSES.sort(key=lambda c: c["n"])
# a conjugação-modelo de bhū da Wikipedia (bháv·a·ti ...) tem de ser a do dicionário (s final = ḥ antes de pausa)
def wp_forma(t): return re.sub(r"s$", "ḥ", sem_acento(t.replace("·", "").replace(".", "")))
MODELO_WP = {}; MODELO_RAW = {}
for chave, tk in (("pres_tem", "pres"), ("impf_tem", "impf"), ("opt_tem", "opt"), ("imp_tem", "imp")):
    linhas = D.get("verbos", {}).get("modelos", {}).get(chave, {}).get("valor", [])
    if len(linhas) != 3: erros.append(f"verbos: modelo {chave} da Wikipedia incompleto"); continue
    MODELO_WP[tk] = {"act": {}, "mid": {}}
    for l in linhas:
        c = [y.strip() for y in l.strip("|").split("|")]; pe = c[0][0]
        MODELO_WP[tk]["act"][pe] = [wp_forma(x).replace("ē", "e") for x in (c[1], c[2], c[3])]; MODELO_WP[tk]["mid"][pe] = [wp_forma(x).replace("ē", "e") for x in (c[4], c[5], c[6])]
        MODELO_RAW.setdefault(tk, {"act": {}, "mid": {}}); MODELO_RAW[tk]["act"][pe] = [c[1], c[2], c[3]]; MODELO_RAW[tk]["mid"][pe] = [c[4], c[5], c[6]]
bh = [o for o in VERB if o["iast"] == "bhavati"]; mw_ok = mw_tot = 0; mw_dif = []
if bh:
    for tk, vz in MODELO_WP.items():
        for v, ps in vz.items():
            for pe, cols in ps.items():
                for k, t in enumerate(cols):
                    mw_tot += 1; dic = [x["iast"] for x in bh[0]["t"][tk][v][pe][k]]
                    if t in dic: mw_ok += 1
                    else: mw_dif.append(f"{tk} {v} {pe}{'sdp'[k]}: Wikipedia {t}, dicionário {'/'.join(dic)}")
CRUZ_X = {}; MODELO_X = {}
for _ch, _vb, _tk in (("fut_kr", "karoti", "fut"), ("cond_kr", "karoti", "cond"), ("perf_kr", "karoti", "perf")):
    CRUZ_X[_tk], MODELO_X[_tk] = cruza_wp(_ch, _vb, _tk)
WP_TAB = {k: v["valor"] for k, v in D.get("verbos", {}).get("modelos", {}).items()}
REDUP = [{"raiz": x["raiz"], "redup": x["redup"], "obs": x["obs"]} for x in D.get("verbos", {}).get("redup", [])]
_impf = [t for t in D.get("conjugacoes", {}).get("भवति", {}).get("tabelas", []) if t["titulo"].startswith("Imperfect")]
if _impf and _impf[0]["notas"]: VB_NOTAS_DIC = {"vb_dic_impf": _impf[0]["notas"]}
else: VB_NOTAS_DIC = {}
VB_NOTAS = {"vb_" + k: v["valor"] for k, v in D.get("verbos", {}).get("frases", {}).items()}
# os rótulos da tabela "Present" do dicionário (o site cita "optative/potential")
ROT_VB = (D.get("conjugacoes", {}).get("भवति", {}).get("tabelas") or [{}])[0].get("rotulos", [])
for _r in ("indicative", "imperative", "optative/potential", "active", "middle"):
    if _r not in ROT_VB: erros.append(f"verbos: a tabela do presente de bhavati não tem o rótulo '{_r}' ({ROT_VB})")
TERM_WP = [x["valor"] for x in D.get("verbos", {}).get("terminacoes", [])]
# ---- particípios passados (SG12): verbetes do Wiktionary com a definição "past (passive) participle of <raiz>" e as três tabelas (m, f, n).
# [página, raiz, palavra em inglês que tem de estar numa definição, tradução]
PP_PT = [("भूत", "भू", "been", "sido, tornado"), ("कृत", "कृ", "done", "feito"), ("गत", "गम्", "gone", "ido"), ("उक्त", "वच्", "spoken", "dito, falado"), ("दृष्ट", "दृश्", "seen", "visto"), ("श्रुत", "श्रु", "heard", "ouvido"),
         ("दत्त", "दा", "given", "dado"), ("स्थित", "स्था", "standing", "que está de pé, parado"), ("ज्ञात", "ज्ञा", "known", "conhecido, sabido"), ("हत", "हन्", "killed", "morto, golpeado"), ("लिखित", "लिख्", "written", "escrito"), ("नीत", "नी", "led", "conduzido, levado")]
PP = []; pp_faltam = []; pp_sem = []
for w, rz, chave, pt in PP_PT:
    dd = D["declinacoes"].get(w)
    if not dd: pp_faltam.append(w); continue
    defp = [d for d in dd["definicoes"] if re.search(r"past (passive )?participle of " + re.escape(rz) + r"\b", d) or re.search(r"past (passive )?participle of " + re.escape(rz) + r" ", d)]
    cabp = [c for c in dd.get("cabeca", []) if re.search(r"past (passive )?participle \(root " + re.escape(rz) + r"\)", c)]
    if not defp and not cabp:
        # segunda fonte: a Wikipedia liga a forma à raiz na tabela de exemplos de particípio passado, ou numa frase de exemplo com "(from √raiz"
        _lp = D.get("verbos", {}).get("listas", {}).get("ppp", []); _fr = D.get("verbos", {}).get("frases", {})
        wp1 = [x for x in _lp if sem_acento(x.replace("·", "")).split("|")[1].strip().strip("√-") == iast(rz) and sem_acento(x.replace("·", "")).split("|")[3].strip().rstrip("-") == iast(w)]
        wp2 = [v["valor"] for k, v in _fr.items() if k.startswith("ex_") and iast(w) in sem_acento(v["valor"].replace("·", "")) and "from √" + iast(rz) in sem_acento(v["valor"])]
        if wp1 or wp2: cabp = ["Wikipedia (Sanskrit verbs): " + (wp1 or wp2)[0]]
    if not defp and not cabp: pp_sem.append(f"{w} ({'; '.join(dd.get('cabeca', [])[:2])})"); continue   # o verbete não liga a palavra à raiz como particípio: fica de fora
    defp = defp or cabp
    if not any(re.search(r"\b" + re.escape(chave) + r"\b", d) for d in dd["definicoes"]): erros.append(f"particípio: {w}: '{chave}' não está nas definições da fonte"); continue
    o = {"id": iast(w), "d": w, "iast": iast(w), "tipo": "particípio passado", "pt": pt, "raiz": {"d": rz, "iast": iast(rz)}, "def": defp[0], "gens": {}}
    for g, tit in (("m", "Masculine a-stem"), ("f", "Feminine ā-stem"), ("n", "Neuter a-stem")):
        tb = [t for t in dd["tabelas"] if t["titulo"].startswith(tit + " declension of")]
        if not tb: erros.append(f"particípio: {w}: sem tabela '{tit}'"); continue
        o["gens"][g] = le_tabela(w, tb[0])
    if len(o["gens"]) == 3: PP.append(o)
# frases de exemplo da Wikipedia com particípio: [chave da frase, forma do particípio na frase, particípio do banco (ou None), tradução do site]
FRP_PT = [("ex_likh", "likhitaḥ", "likhita", "a palavra escrita"), ("ex_krtam", "kṛtaṃ", "kṛta", "um ato feito"), ("ex_rak", "hataḥ", "hata", "O rākṣasa (demônio) foi morto por Rāma."), ("ex_rama", "sthitaḥ", "sthita", "Rāma ficou na floresta."), ("ex_drs", "dṛṣṭavān", None, "Ninguém me viu.")]
FR_PART = []
_vf = D.get("verbos", {}).get("frases", {})
for ch, forma, ppid, pt in FRP_PT:
    if ch not in _vf: erros.append(f"particípios: falta a frase {ch} da Wikipedia"); continue
    bruto = _vf[ch]["valor"]; m = re.match(r"^(.*?)\s*[–-]\s*'(.*)$", bruto)
    if not m: erros.append(f"particípios: não consegui separar a frase {ch}: {bruto}"); continue
    sa = sem_acento(m.group(1).replace("·", "")).strip(); en = re.split(r"'\s*(\(|->)", "'" + m.group(2))[0].strip("' .")
    en_fim = re.findall(r"'([^']+)'", "'" + m.group(2)); en = en_fim[-1] if ch == "ex_drs" and en_fim else (en_fim[0] if en_fim else en)
    if forma not in sa.split(" "): erros.append(f"particípios: {forma} não está na frase {sa}"); continue
    o = {"k": ch, "sa": sa, "en": en, "pt": pt, "forma": forma}
    if ppid:
        alvo = [x for x in PP if x["id"] == ppid]
        if alvo:
            base = forma.replace("ṃ", "m"); casas = [(g, c, k) for g, cs in alvo[0]["gens"].items() for c, cols in cs.items() for k, col in enumerate(cols) if any(f["iast"] == base for f in col)]
            if not casas: erros.append(f"particípios: {forma} não está na tabela de {ppid}")
            o["pp"] = ppid; o["base"] = base
    FR_PART.append(o)
def _limpa(t): return sem_acento(t.replace("·", "")).strip()
_L = D.get("verbos", {}).get("listas", {})
NAOFIN = {"gdv": [_limpa(x) for x in _L.get("gdv", [])], "inf": [], "ger": [], "ppp": [], "futp": [], "futpm": [_limpa(x) for x in _L.get("futp_med", [])], "ptpm": [_limpa(x) for x in _L.get("ptp_med", [])], "perfp": [], "tab_ni": [[_limpa(y) for y in x.strip("|").split("|")] for x in _L.get("tab_ni", [])]}
for x in _L.get("inf", []):
    a, b = x.split(" -> "); NAOFIN["inf"].append({"raiz": _limpa(a).strip("√-"), "forma": _limpa(b)})
for x in _L.get("ger", []):
    a, b = x.split(" -> "); t1, t2 = b.split(" and "); NAOFIN["ger"].append({"raiz": _limpa(a).strip("√-"), "tva": _limpa(t1), "ya": _limpa(t2)})
for x in _L.get("ppp", []):
    c = [y.strip() for y in x.strip("|").split("|")]; NAOFIN["ppp"].append({"raiz": _limpa(c[0]).strip("√-"), "forma": _limpa(c[2]).rstrip("-"), "en": c[3], "obs": c[4] if len(c) > 4 else ""})
for x in _L.get("futp_at", []):
    a, b = x.split(" -> "); NAOFIN["futp"].append({"de": _limpa(a), "forma": _limpa(b)})
for x in _L.get("perfp", []):
    a, b = x.split(" -> "); NAOFIN["perfp"].append({"raiz": _limpa(a).strip("√-"), "formas": [_limpa(y) for y in b.split(",")]})
if len(NAOFIN["gdv"]) != 6 or len(NAOFIN["inf"]) != 3 or len(NAOFIN["ger"]) != 3 or len(NAOFIN["ppp"]) != 5: erros.append(f"formas não finitas: listas da Wikipedia incompletas ({ {k: len(v) for k, v in NAOFIN.items()} })")
# cruzamentos: os particípios que a Wikipedia dá têm de ser os do dicionário
cz_part = []
for x in NAOFIN["ppp"]:
    alvo = [y for y in PP if y["raiz"]["iast"] == x["raiz"]]
    if alvo: cz_part.append((x["forma"], alvo[0]["iast"]))
_bh = [o for o in VERB if o["iast"] == "bhavati"]; _kr = [o for o in VERB if o["iast"] == "karoti"]
if _bh and NAOFIN["ptpm"]: cz_part.append((NAOFIN["ptpm"][0].rstrip("-"), _bh[0]["part"]["mid"][0]["iast"]))
if _kr and len(NAOFIN["ptpm"]) > 1: cz_part.append((NAOFIN["ptpm"][1].rstrip("-"), _kr[0]["part"]["mid"][0]["iast"]))
for a_, b_ in cz_part:
    if a_ != b_: erros.append(f"particípios: Wikipedia {a_} × dicionário {b_}")
# ---- compostos (SG13): tabelas de exemplos da Wikipedia "Sanskrit compound". A tradução de cada exemplo para o português é do site (feita do inglês da fonte).
CP_TIPO = {"tp": ("tatpuruṣa", "tatpuruṣa dependente"), "kd": ("tatpuruṣa", "karmadhāraya (descritivo)"), "dg": ("tatpuruṣa", "dvigu (numeral)"), "nn": ("tatpuruṣa", "nañ-tatpuruṣa (negativo)"), "up": ("tatpuruṣa", "upapada-tatpuruṣa"), "al": ("tatpuruṣa", "aluk-tatpuruṣa"),
           "dv": ("dvandva", "itaretara-dvandva (enumerativo)"), "sd": ("dvandva", "samāhāra-dvandva (coletivo)"), "es": ("dvandva", "ekaśeṣa-dvandva"), "bv": ("bahuvrīhi", "bahuvrīhi (possessivo)"), "db": ("bahuvrīhi", "dvigu-bahuvrīhi"), "av": ("avyayībhāva", "avyayībhāva (adverbial)")}
CP_PT = {"jayaprepsu": "que busca a vitória", "devadatta": "dado pelos deuses", "viṣṇubali": "oferenda a Viṣṇu", "svargapatita": "caído do céu", "vyāghrabuddhi": "pensamento de tigre: a ideia de que é um tigre", "yajurveda": "conhecimento do sacrifício", "gṛhajāta": "nascido na casa",
 "nīlotpala": "lótus azul", "sarvaguṇa": "toda boa qualidade", "priyasakha": "amigo querido", "maharṣi": "grande sábio", "rajatapātra": "taça de prata",
 "dvirāja": "(a batalha de) dois reis", "tribhuvana": "três mundos: o universo", "triyuga": "três eras", "tridiva": "o céu triplo", "daśāṅgula": "largura de dez dedos", "ṣaḍaha": "tempo de seis dias", "sahasrāhṇya": "jornada de mil dias",
 "abrāhmaṇa": "não brâmane", "anaśva": "não cavalo: que não é cavalo", "apati": "não senhor: que não é senhor", "avidyā": "não conhecimento: ignorância", "akumāra": "não jovem: velho", "aśraddhā": "descrença",
 "sayuj": "que se junta", "sukṛt": "que faz bem; boa ação", "kumbhakāra": "fazedor de potes", "svarāj": "que governa a si mesmo: soberano", "manuja": "nascido de Manu: homem", "svayambhū": "que existe por si", "ekaja": "único nascido", "jalada": "que dá água: nuvem", "sarvajña": "que sabe tudo: onisciente",
 "ojasākṛta": "feito com força", "ātmanepada": "\"palavra para si\": a voz reflexiva", "divaspati": "\"senhor do céu\": um nome de Indra", "yudhiṣṭhira": "\"firme na batalha\": um nome próprio",
 "mitrāvaruṇau": "Mitra e Varuṇa", "dyāvāpṛthivī": "céu e terra", "vrīhiyavau": "arroz e cevada", "candrādityau": "lua e sol", "devāsurās": "os deuses e os demônios", "hastyaśvās": "elefantes e cavalos", "rogaśokaparītāpabandhanavyasanāni": "doença, dor, aflição, prisão e adversidade",
 "pāṇipādam": "\"mãos e pés\": os membros", "āhāranidrābhayam": "\"comida, sono e medo\": as vicissitudes da vida", "pitarau": "\"mãe e pai\": os pais", "mṛgāḥ": "\"corças e cervos\": os cervos", "putrāḥ": "\"filhos e filhas\": os filhos",
 "mayūraroman": "de plumas de pavão", "ugrabāhu": "de ombros fortes", "jīvitavatsa": "que tem filhos vivos", "madhujihva": "de língua de mel: que fala com doçura", "patrahasta": "que tem um vaso na mão", "kharamukha": "de cara de burro",
 "ekacakra": "de uma roda", "ekapad": "de um pé", "caturaṅga": "de quatro membros", "saptajihva": "de sete línguas", "aṣṭaputra": "que tem oito filhos", "navadvāra": "de nove portas", "śatadant": "de cem dentes", "sahasranāman": "que tem mil nomes",
 "adhyātmam": "a respeito do si mesmo", "anuratham": "atrás dos carros", "uparājam": "perto do rei", "pratyagni": "em direção ao fogo", "pratiniśam": "toda noite", "yathāśakti": "conforme a capacidade de cada um", "sacakram": "junto com a roda", "antarjalam": "dentro da água"}
CP_PAR_PT = {"indraśatru": ("matador de Indra", "que tem Indra por matador"), "bṛhadratha": ("um grande carro", "que tem grandes carros"), "sūryatejas": ("o brilho do sol", "que tem o brilho do sol")}
REL_ID = {"Accusative": "acc", "Instrumental": "ins", "Dative": "dat", "Ablative": "abl", "Genitive": "gen", "Locative": "loc"}
def cp_limpa(t): return sem_acento(t).replace("ô", "o").replace("â", "ā").replace("-", "·" if "khara-mukha" in sem_acento(t) else "").rstrip("·").strip()
COMP = {"tipos": [], "pares": []}; cp_usadas = set()
for t in D.get("compostos", {}).get("tipos", []):
    if t["id"] not in CP_TIPO: erros.append(f"compostos: tipo desconhecido {t['id']}"); continue
    o = {"id": t["id"], "fam": CP_TIPO[t["id"]][0], "nome": CP_TIPO[t["id"]][1], "titulo": t["titulo"], "exemplos": []}
    for e in t["exemplos"]:
        c = e["colunas"]; bruto = c[0]; base = None; res = None; rel = None
        if t["id"] == "al":
            base, bruto = [x.strip() for x in bruto.split("→")]; rel = REL_ID.get(c[2])
            if not rel: erros.append(f"compostos: relação desconhecida em {e['valor']}")
        if t["id"] == "tp":
            rel = REL_ID.get(c[2])
            if not rel: erros.append(f"compostos: relação desconhecida em {e['valor']}")
        en = c[1]
        if t["id"] == "es": res = c[1]; en = c[2]
        w = cp_limpa(bruto); chave = w.replace("·", "")
        if chave not in CP_PT: erros.append(f"compostos: falta a tradução de {chave} ({en})"); continue
        cp_usadas.add(chave)
        x = {"w": w, "junto": chave, "partes": w.split("·"), "en": en, "pt": CP_PT[chave], "bruto": bruto}
        if rel: x["rel"] = rel
        if base: x["base"] = sem_acento(base)
        if res: x["res"] = res
        o["exemplos"].append(x)
    COMP["tipos"].append(o)
for k in CP_PT:
    if k not in cp_usadas: erros.append(f"compostos: a tradução de {k} não corresponde a nenhum exemplo da fonte")
if [t["id"] for t in COMP["tipos"]] != list(CP_TIPO): erros.append(f"compostos: tipos fora da ordem esperada: {[t['id'] for t in COMP['tipos']]}")
for x in D.get("compostos", {}).get("bv_pares", []):
    k = cp_limpa(x["de"]).replace("·", "")
    if k not in CP_PAR_PT: erros.append(f"compostos: falta a tradução do par {k}"); continue
    COMP["pares"].append({"w": cp_limpa(x["de"]), "bruto": [x["de"], x["para"]], "en": [x["de_en"], x["para_en"]], "pt": list(CP_PAR_PT[k])})
# conferência com o banco: no aluk-tatpuruṣa, o primeiro membro tem de ser a forma do caso que a fonte diz, quando a palavra de base está no banco
cp_conf = []
for t in COMP["tipos"]:
    if t["id"] != "al": continue
    for x in t["exemplos"]:
        L = [d for d in DECL if d["iast"] == x.get("base")]
        if L:
            formas = [f["iast"] for col in L[0]["casos"][x["rel"]] for f in col]
            if x["partes"][0] not in formas: erros.append(f"compostos: {x['partes'][0]} não é {x['rel']} de {x['base']} na tabela do dicionário")
            else: x["conf"] = True; cp_conf.append(x["w"])
CP_NOTAS = {"cp_" + k: v["valor"] for k, v in D.get("compostos", {}).get("frases", {}).items()}
# ---- numerais (SG14): Wikipedia "Sanskrit nominals" (lista, concordância, tabela de tri e catur, 11 a 19, dezenas, ordinais) + tabelas do dicionário
_N = D.get("numerais", {}); NUM = {"card": [], "tc": {}, "onze": [], "dezenas": [], "juntos": [], "grandes": [], "ord": [], "ordOutros": [], "comp": [], "centenas": _N.get("centenas", ""), "dic": []}
def _nl(t): return wp_forma(t.strip().rstrip(".").rstrip("-"))
for k, l in enumerate(_N.get("um_dez", [])):
    c = [y.strip() for y in l.strip("|").split("|")]; NUM["card"].append({"n": k + 1, "temas": [sem_acento(x.strip().rstrip("-")) for x in c[0].split(",")], "bruto": c[0], "latim": c[1]})
if len(NUM["card"]) != 10: erros.append("numerais: a lista de 1 a 10 da Wikipedia não tem 10 linhas")
CASO_EN = {"Nominative": "nom", "Accusative": "acc", "Instrumental": "ins", "Dative": "dat", "Ablative": "abl", "Genitive": "gen", "Locative": "loc"}
NUM["tc"] = {"tri": {"m": {}, "n": {}, "f": {}}, "catur": {"m": {}, "n": {}, "f": {}}}
for l in _N.get("tri_catur", []):
    c = [y.strip() for y in l.strip().lstrip("|").split("|")]
    if len(c) != 7 or c[0] not in CASO_EN: erros.append(f"numerais: linha inesperada na tabela de tri e catur: {l}"); continue
    cid = CASO_EN[c[0]]
    for nome, (im, ineu, ife) in (("tri", (1, 2, 3)), ("catur", (4, 5, 6))):
        # célula do masculino vazia = célula mesclada com o neutro na fonte (uma forma só para os dois)
        NUM["tc"][nome]["m"][cid] = _nl(c[im] or c[ineu]); NUM["tc"][nome]["n"][cid] = _nl(c[ineu]); NUM["tc"][nome]["f"][cid] = _nl(c[ife])
for k, x in enumerate([y for y in _N.get("onze", "").rstrip(".").split(",") if y.strip()]): NUM["onze"].append({"n": 11 + k, "forma": sem_acento(x.strip()), "bruto": x.strip()})
for k, x in enumerate([y for y in _N.get("dezenas", "").rstrip(".").split(",") if y.strip()]): NUM["dezenas"].append({"n": 20 + 10 * k, "forma": sem_acento(x.strip().replace("(d)", "")), "bruto": x.strip()})
for m in re.finditer(r"(\d+) – (\S+?)[,.]", _N.get("juntos", "")): NUM["juntos"].append({"n": int(m.group(1)), "forma": sem_acento(m.group(2)), "bruto": m.group(2)})
for l in _N.get("grandes", []):
    c = [y.strip() for y in l.strip("|").split("|")]; NUM["grandes"].append({"n": int(c[0].replace(",", "")), "forma": sem_acento(c[1]), "bruto": c[1]})
for k, l in enumerate(_N.get("ord", [])):
    a_, b_ = [y.strip() for y in l.split(",")]; m_ = sem_acento(a_); fs = sem_acento(b_).lstrip("-")
    if not m_.endswith("as"): erros.append(f"numerais: ordinal inesperado {l}"); continue
    NUM["ord"].append({"n": k + 1, "m": m_[:-1] + "ḥ", "f": m_[:-2] + fs, "tema": m_[:-1], "bruto": l})
for m in re.finditer(r"(\d+)\. – (\S+?)(?: \((\S+?)\))?[,.](?= |$)", _N.get("ord_outros", "")): NUM["ordOutros"].append({"n": int(m.group(1)), "forma": wp_forma(m.group(2)), "alt": wp_forma(m.group(3)) if m.group(3) else None})
NC_PT = {"dvipāda": "de dois pés", "śatamukha": "de cem bocas", "daśakumāracarita": "a história dos dez príncipes"}
for l in _N.get("comp", []):
    c = [y.strip() for y in l.strip("|").split("|")]; w = sem_acento(c[0]).rstrip("-"); k = w.replace("-", "")
    if k not in NC_PT: erros.append(f"numerais: falta a tradução do composto {k}"); continue
    NUM["comp"].append({"w": w.replace("-", "·"), "junto": k, "partes": w.split("-"), "en": c[1], "pt": NC_PT[k]})
if [len(NUM[k]) for k in ("onze", "dezenas", "grandes", "ord", "comp")] != [9, 8, 5, 10, 3] or len(NUM["juntos"]) < 6 or len(NUM["ordOutros"]) < 10: erros.append(f"numerais: listas incompletas { {k: len(v) for k, v in NUM.items() if isinstance(v, list)} }")
# tabelas do dicionário dos numerais que as têm. [página, número, palavra em inglês de uma definição]
NM_PT = [("एक", 1, "one"), ("द्वि", 2, "two"), ("त्रि", 3, "three"), ("चतुर्", 4, "four"), ("पञ्चन्", 5, "five"), ("षष्", 6, "six"), ("सप्तन्", 7, "seven"), ("अष्टन्", 8, "eight"), ("नवन्", 9, "nine"), ("दशन्", 10, "ten")]
num_sem = []
for w, n_, chave in NM_PT:
    dd = D["declinacoes"].get(w)
    if not dd: num_sem.append(w); continue
    if not any(re.search(r"\b" + re.escape(chave) + r"\b", d) for d in dd["definicoes"]): erros.append(f"numerais: {w}: '{chave}' não está nas definições da fonte"); continue
    o = {"n": n_, "d": w, "iast": iast(w), "gens": {}, "cols": None}
    for t in dd["tabelas"]:
        m = re.match(r"^(Masculine|Feminine|Neuter|Gender-neutral)? ?(numeral|pronominal a-stem|pronominal ā-stem) declension of", t["titulo"])
        if not m: continue
        g = GEN.get(m.group(1), "x")
        if g in o["gens"]: continue
        marcas = le_notas(t["notas"]); casos = {}
        for cid in CASO_ID.values():
            linha = t["casos"].get(cid)
            if not linha: continue
            cols = []
            for col in linha:
                fs = []
                for f in col:
                    d_ = "".join(ch for ch in f["dev"] if ch not in VED); lido = sem_acento(f["leitura"]); med_tot += 1
                    if iast(d_) == lido: med_ok += 1
                    else: erros.append(f"numerais: {w} {cid}: regra {iast(d_)}, fonte {lido}")
                    if any(x["iast"] == lido for x in fs): continue
                    fs.append({"d": d_, "iast": lido, "ved": True, "nota": marcas.get(f["nota"], "variante")} if f["nota"] else {"d": d_, "iast": lido})
                if fs and not [x for x in fs if not x.get("ved")]:
                    for x in fs: x.pop("ved", None)
                cols.append(fs)
            casos[cid] = cols
        o["gens"][g] = casos; o["cols"] = o["cols"] or t["colunas"]
    if o["gens"]: NUM["dic"].append(o)
    else: num_sem.append(w + " (sem tabela de numeral)")
# cruzamento: a tabela de tri e catur da Wikipedia contra as tabelas do dicionário
tc_ok = tc_tot = 0; tc_dif = []
for nome, pag in (("tri", "त्रि"), ("catur", "चतुर्")):
    o = [x for x in NUM["dic"] if x["d"] == pag]
    if not o: continue
    for g in "mnf":
        for cid, f in NUM["tc"][nome][g].items():
            dic = [x["iast"] for x in (o[0]["gens"].get(g, {}).get(cid) or [[]])[-1]]
            if not dic: continue
            tc_tot += 1
            if f in dic: tc_ok += 1
            else: tc_dif.append(f"{nome} {g} {cid}: Wikipedia {f}, dicionário {'/'.join(dic)}")
NUM["cruz"] = {"ok": tc_ok, "total": tc_tot, "dif": tc_dif}
# ---- indeclináveis (SG14): Wikipedia "Sanskrit grammar", seção Indeclinables. As traduções dos rótulos são do site.
_I = D.get("indeclinaveis", {})
CL_PT = {"Prepositions": "preposições", "Adverbs": "advérbios", "Particles": "partículas", "Conjunctions": "conjunções", "Interjections": "interjeições", "Miscellaneous": "diversos"}
PART_PT = {"a-, an-": "em geral o mesmo sentido de negação do \"in-\", \"des-\" e \"a-\", com alguns sentidos a mais", "sma": "usada com o presente de um verbo, dá sentido de passado", "kā-, ku-": "prefixo de sentido negativo, insuficiente ou pejorativo"}
CONJ_PT = {"atha": "marca o começo de uma obra", "Copulative": "copulativas (somam)", "Disjunctive": "disjuntivas (alternativa)", "Adversative": "adversativas (oposição)", "Conditional": "condicionais", "Causal": "causais", "Interrogative": "interrogativas", "Affirmative and negative": "de afirmação e de negação", "Conjunctions of time": "de tempo", "iti": "marca o fim de uma obra"}
INT_PT = {"Wonder, grief, regret, etc": "espanto, dor, pesar", "Contempt": "desprezo", "Sorrow, dejection, grief": "tristeza, abatimento, dor", "Joy": "alegria", "Respectfully calling attention": "chamar a atenção com respeito", "Disrespectfully calling attention": "chamar a atenção sem respeito"}
INDECL = {"classes": [], "part": [], "conj": [], "interj": [], "misc": list(_I.get("misc", []))}
for c in _I.get("classes", []):
    if c in CL_PT and not any(x["en"] == c for x in INDECL["classes"]): INDECL["classes"].append({"en": c, "pt": CL_PT[c]})
for l in _I.get("part", []):
    a_, b_ = [y.strip() for y in l.split(" – ", 1)]
    if a_ not in PART_PT: erros.append(f"indeclináveis: falta a tradução da partícula {a_}"); continue
    INDECL["part"].append({"w": a_, "en": b_, "pt": PART_PT[a_]})
for l in _I.get("conj", []):
    a_, b_ = [y.strip() for y in l.split(" – ", 1)]
    if a_ not in CONJ_PT: erros.append(f"indeclináveis: falta a tradução de {a_}"); continue
    if a_[0].isupper(): INDECL["conj"].append({"tipo": a_, "pt": CONJ_PT[a_], "palavras": [x.strip() for x in b_.replace(", etc", "").split(",") if x.strip() and x.strip() != "etc"]})
    else: INDECL["conj"].append({"tipo": None, "pt": CONJ_PT[a_], "en": b_, "palavras": [a_]})
for l in _I.get("interj", []):
    a_, b_ = [y.strip() for y in l.split(":", 1)]
    if a_ not in INT_PT: erros.append(f"indeclináveis: falta a tradução de {a_}"); continue
    INDECL["interj"].append({"en": a_, "pt": INT_PT[a_], "palavras": [x.strip() for x in b_.replace(" etc", "").split(",") if x.strip() and x.strip() != "etc"]})
if [len(INDECL[k]) for k in ("classes", "part", "conj", "interj", "misc")] != [6, 3, 10, 6, 10]: erros.append(f"indeclináveis: listas inesperadas { {k: len(v) for k, v in INDECL.items()} }")
NI_NOTAS = {**{"num_" + k: v["valor"] for k, v in _N.get("frases", {}).items()}, **{"ind_" + k: v["valor"] for k, v in _I.get("frases", {}).items()}}
# ---- métrica (SG15): Wikipedia "Shloka" e "Sanskrit prosody". O escansor (regra da fonte: leve só se a vogal é breve e vem no máximo uma consoante antes
# da vogal seguinte; anusvāra e visarga pesam; vogal longa pesa) é MEDIDO contra a escansão que a fonte marca nos dois versos de exemplo.
_M = D.get("metrica", {})
MV_LONGAS = ["ai", "au", "ā", "ī", "ū", "ṝ", "e", "o"]; MV_BREVES = ["a", "i", "u", "ṛ", "ḷ"]; MC2 = ["kh", "gh", "ch", "jh", "ṭh", "ḍh", "th", "dh", "ph", "bh"]
def m_sons(t):
    t = sem_acento(t).lower(); out = []; i = 0
    while i < len(t):
        x = next((v for v in MV_LONGAS + MC2 if t.startswith(v, i)), None) or t[i]; i += len(x)
        if x.isalpha(): out.append(x)
    return out
def m_vogal(x): return x in MV_LONGAS or x in MV_BREVES
def m_escande(texto, seguinte=""):
    s = m_sons(texto); n0 = len(s); s2 = s + m_sons(seguinte); out = []
    for i in range(n0):
        if not m_vogal(s[i]): continue
        j = i + 1; cons = []
        while j < len(s2) and not m_vogal(s2[j]): cons.append(s2[j]); j += 1
        tem_prox = j < len(s2)
        if s[i] in MV_LONGAS: out.append("H")
        elif cons and cons[0] in ("ṃ", "ḥ"): out.append("H")
        elif tem_prox and len(cons) >= 2: out.append("H")
        else: out.append("L")
    return out
def m_padas(linha):
    """parte uma linha de 16 sílabas em dois pādas de 8, sem cortar no meio de uma palavra escrita (o corte cai num espaço ou num hífen)"""
    limpo = re.sub(r"[/|]+", "", linha).strip(); peds = re.split(r"(?<=[ -])", limpo); a = ""
    for k, ped in enumerate(peds):
        if len(m_escande(a + ped)) > 8: break
        a += ped
        if len(m_escande(a)) == 8: return [a.strip(), "".join(peds[k + 1:]).strip()]
    return [limpo]
VS_PT = {"Bhagavad Gita I.1": "(Dhṛtarāṣṭra disse:) No lugar da retidão, em Kurukṣetra, reunidos e desejosos de batalha, os meus filhos e os filhos de Pāṇḍu, que fizeram eles, Sañjaya?",
         "Bāṇabhaṭṭa, Harṣacarita (abertura)": "Louvor a Śambhu, embelezado pela lua que, como um leque de cauda de iaque, toca a sua cabeça elevada; ele que é como o pilar de fundação de uma cidade que é o universo."}
METRO = {"versos": [], "ganas": [], "metros": [], "gita": [k for k, v in FRASES.items() if "Bhagavad" in (v.get("ref") or "")] if isinstance(FRASES, dict) else []}
mt_ok = mt_tot = 0; mt_dif = []
for v in _M.get("versos", []):
    padas = []
    for l in v["texto"]:
        l2 = sem_acento(l)
        padas += m_padas(l2) if len(m_escande(l2)) > 8 else [re.sub(r"[/|]+", "", l2).strip()]
    marcas = [("H" if ch == "–" else "L") for l in v["marcas"] for ch in l if ch in "–u"]
    if len(padas) != 4 or len(marcas) != 32: erros.append(f"métrica: {v['ref']}: esperava 4 pādas e 32 marcas, achei {len(padas)} e {len(marcas)}"); continue
    if v["ref"] not in VS_PT: erros.append(f"métrica: falta a tradução de {v['ref']}"); continue
    for k in range(4):
        esc = m_escande(padas[k], padas[k + 1] if k % 2 == 0 else "")
        if len(esc) != 8: erros.append(f"métrica: {v['ref']}: o pāda {k + 1} ({padas[k]}) tem {len(esc)} sílabas pelo escansor")
        for i_, (a_, b_) in enumerate(zip(esc, marcas[8 * k:8 * k + 8])):
            mt_tot += 1
            if a_ == b_: mt_ok += 1
            else: mt_dif.append(f"{v['ref']} pāda {k + 1}, sílaba {i_ + 1}: escansor {a_}, fonte {b_}")
    METRO["versos"].append({"ref": v["ref"], "padas": padas, "marcas": ["".join(marcas[8 * k:8 * k + 8]) for k in range(4)], "en": " ".join(x.strip('"') for x in v["en"]), "pt": VS_PT[v["ref"]]})
METRO["medida"] = {"ok": mt_ok, "total": mt_tot, "dif": mt_dif}
for x in _M.get("ganas", []):
    m = re.match(r"^(\S+)-gaṇa: (\S+) = ([LH])-([LH])-([LH])$", x["valor"]); sil = m.group(2).split("-")
    if "".join(m_escande(" ".join(s_ + "k" if False else s_ for s_ in sil) + " ka")[:3]) != m.group(3) + m.group(4) + m.group(5): erros.append(f"métrica: o gaṇa {m.group(1)} não escande como a fonte diz")
    METRO["ganas"].append({"nome": m.group(1), "sil": sil, "padrao": m.group(3) + m.group(4) + m.group(5)})
if len(METRO["ganas"]) != 8 or len(set(g["padrao"] for g in METRO["ganas"])) != 8: erros.append("métrica: esperava os 8 gaṇas, todos diferentes")
for x in _M.get("metros", []):
    c = [y.strip() for y in x["valor"].strip("|").split("|")]; m = re.match(r"^(\d+) syllables;(.*)$", c[1])
    est = m.group(2).replace("syllables", "sílabas").replace("verses", "versos").replace("verse", "verso").replace(" of ", " de ").replace(";", "; ")
    METRO["metros"].append({"nome": c[0], "total": int(m.group(1)), "est": est, "estEn": c[1], "grade": c[2]})
if len(METRO["metros"]) != 7: erros.append("métrica: esperava 7 metros na tabela da fonte")
MT_NOTAS = {"mt_" + k: v["valor"] for k, v in _M.get("frases", {}).items()}
# ---- indeclináveis do dicionário (Leitura). [página, classe em inglês que o verbete tem de trazer, palavras em inglês (uma delas tem de estar numa definição dessa classe), classe em português, tradução]
IND_PT = [("न", "Particle|Adverb", "not|no", "partícula de negação", "não"), ("एव", "Adverb|Particle", "indeed|only|just|exactly|truly", "partícula de ênfase", "mesmo, só, de fato"), ("अपि", "Adverb|Particle|Conjunction", "also|even|too", "partícula", "também, até"),
 ("इव", "Adverb|Particle|Conjunction|Postposition", "like|as", "partícula de comparação", "como"), ("च", "Conjunction|Particle", "and", "conjunção", "e"), ("तु", "Conjunction|Particle|Adverb", "but", "conjunção", "mas"), ("हि", "Conjunction|Particle|Adverb", "for|because|indeed|surely", "partícula", "pois, de fato"),
 ("वा", "Conjunction|Particle", "or", "conjunção", "ou"), ("इति", "Adverb|Particle|Conjunction", "thus|so", "partícula", "assim"), ("अथ", "Adverb|Particle|Conjunction", "now|then", "partícula", "então, agora"), ("यदि", "Conjunction|Adverb|Particle", "if", "conjunção", "se"),
 ("तथा", "Adverb|Conjunction|Particle", "so|thus|also", "advérbio", "assim, do mesmo modo"), ("यथा", "Adverb|Conjunction|Particle", "as|like", "advérbio", "como, assim como"), ("तदा", "Adverb", "then", "advérbio", "então"), ("यदा", "Adverb|Conjunction", "when", "advérbio", "quando"),
 ("अत्र", "Adverb", "here", "advérbio", "aqui"), ("तत्र", "Adverb", "there", "advérbio", "lá, ali"), ("एवम्", "Adverb|Particle", "thus|so", "advérbio", "assim"), ("मा", "Particle|Adverb", "not|don't|lest", "partícula de proibição", "não (em proibições)"),
 ("सह", "Adverb|Preposition|Postposition|Particle", "with|together", "advérbio", "com, junto"), ("पुनर्", "Adverb", "again", "advérbio", "de novo"), ("इह", "Adverb", "here", "advérbio", "aqui"), ("कथम्", "Adverb", "how", "advérbio", "como?"),
 ("ततस्", "Adverb", "then|thence|from that", "advérbio", "então, dali"), ("अतस्", "Adverb", "hence|from this|therefore", "advérbio", "daí, por isso"), ("यतस्", "Adverb|Conjunction", "whence|from which|because", "advérbio", "de onde, porque"),
 ("नु", "Particle|Adverb", "now|indeed|surely", "partícula", "agora, então"), ("खलु", "Particle|Adverb", "indeed|verily|certainly", "partícula", "de fato"), ("सदा", "Adverb", "always", "advérbio", "sempre"), ("कदाचन", "Adverb", "ever|some time|sometimes|never", "advérbio", "alguma vez"),
 ("तावत्", "Adverb|Adjective|Determiner", "so much|so long|so many", "advérbio", "tanto, por tanto tempo"), ("यावत्", "Adverb|Adjective|Determiner|Conjunction", "as much|as long|as many|until", "advérbio", "quanto, enquanto"), ("चेद्", "Conjunction|Particle", "if", "conjunção", "se")]
IND = []; ind_faltam = []; ind_sem = []
for w, poss, chaves, cl, pt in IND_PT:
    dd = D.get("indic", {}).get(w)
    if not dd: ind_faltam.append(w); continue
    ents = [e for e in dd["entradas"] if e["pos"] in poss.split("|")]; achou = None
    for e in ents:
        for d in e["defs"]:
            for ch in chaves.split("|"):
                if re.search(r"\b" + re.escape(ch) + r"\b", d) and not achou: achou = (e["pos"], ch, d)
    if not achou: ind_sem.append(f"{w} ({[(e['pos'], e['defs'][:2]) for e in dd['entradas']]})"); continue
    IND.append({"d": w, "iast": iast(w), "classe": cl, "pt": pt, "posEn": achou[0], "def": achou[2][:140]})
# ---- Bhagavad Gita (Leitura): texto do Wikisource em sânscrito; tradução inglesa de Annie Besant (1922); cruzamento do texto sânscrito das duas fontes.
# A tradução para o português (GT_PT) é do site, feita da de Besant, e só existe para os versos escolhidos.
GT_PT = {
 "1.1": "No campo sagrado, no campo de Kuru, reunidos e ávidos de batalha, que fizeram, ó Sañjaya, os meus e os Pāṇḍavas?",
 "1.2": "Tendo visto disposto em ordem o exército dos Pāṇḍavas, o príncipe Duryodhana aproximou-se de seu mestre e disse estas palavras:",
 "1.21": "E disse esta palavra a Hṛṣīkeśa, ó senhor da terra: no meio, entre os dois exércitos, para o meu carro, ó Acyuta,",
 "1.28": "Tomado de profunda compaixão, assim falou, com tristeza: vendo estes meus parentes, ó Kṛṣṇa, dispostos, ávidos de lutar,",
 "1.29": "meus membros fraquejam e minha boca seca, meu corpo treme e meus pelos se arrepiam,",
 "1.30": "Gāṇḍīva escorrega da minha mão e minha pele arde toda; não consigo ficar de pé, minha mente rodopia,",
 "1.31": "e vejo presságios adversos, ó Keśava. E não prevejo vantagem nenhuma em matar parentes na batalha.",
 "1.32": "Pois não desejo a vitória, ó Kṛṣṇa, nem o reino, nem os prazeres; que é o reino para nós, ó Govinda, que é o gozo, ou mesmo a vida?",
 "1.47": "Tendo assim falado no campo de batalha, Arjuna deixou-se cair no assento do carro, largando o arco e a flecha, a mente vencida pela dor.",
 "2.3": "Não cedas à impotência, ó Pārtha! Ela não te convém. Sacode esse desânimo mesquinho! Levanta-te, Parantapa!",
 "2.11": "Tu te afliges por aqueles por quem não se deve afligir, e no entanto dizes palavras de sabedoria. Os sábios não se afligem nem pelos vivos nem pelos mortos.",
 "2.12": "Em tempo algum, em verdade, eu deixei de existir, nem tu, nem estes príncipes dos homens; e, em verdade, nenhum de nós deixará jamais de existir daqui em diante.",
 "2.13": "Assim como o que habita o corpo passa, no corpo, pela infância, pela juventude e pela velhice, assim também passa a outro corpo; o firme não se aflige com isso.",
 "2.19": "Aquele que o considera matador e aquele que pensa que ele é morto, ambos são ignorantes. Ele não mata nem é morto.",
 "2.20": "Ele não nasce nem morre; nem, tendo existido, deixa mais de existir; não nascido, perpétuo, eterno e antigo, ele não é morto quando o corpo é morto.",
 "2.22": "Assim como um homem, largando as roupas gastas, toma outras novas, assim o que habita o corpo, largando os corpos gastos, entra em outros que são novos.",
 "2.23": "As armas não o cortam, o fogo não o queima, as águas não o molham, o vento não o seca.",
 "2.30": "Este que habita o corpo de cada um é sempre invulnerável, ó Bhārata; por isso não deves afligir-te por criatura alguma.",
 "2.33": "Mas se não travares esta guerra justa, então, lançando fora o teu próprio dever e a tua honra, incorrerás em pecado.",
 "2.37": "Morto, alcançarás o céu; vitorioso, desfrutarás a terra; por isso levanta-te, ó filho de Kuntī, decidido a lutar.",
 "2.38": "Tomando por iguais o prazer e a dor, o ganho e a perda, a vitória e a derrota, prepara-te para a batalha; assim não incorrerás em pecado.",
 "2.47": "Teu assunto é só com a ação, nunca com os frutos dela; que o fruto da ação não seja o teu motivo, nem te apegues à inação.",
 "2.48": "Realiza a ação, ó Dhanañjaya, permanecendo em união com o divino, renunciando aos apegos e igual no êxito e no fracasso: o equilíbrio é chamado yoga.",
 "2.69": "Aquilo que é noite para todos os seres é, para o homem disciplinado, o tempo da vigília; quando os outros seres estão acordados, então é noite para o sábio que vê.",
}
GT_FALA = {"धृतराष्ट्र उवाच": "Dhṛtarāṣṭra disse", "सञ्जय उवाच": "Sañjaya disse", "संजय उवाच": "Sañjaya disse", "अर्जुन उवाच": "Arjuna disse", "श्रीभगवानुवाच": "O Senhor Bem-aventurado disse", "श्री भगवानुवाच": "O Senhor Bem-aventurado disse"}
GT_FALA_EN = {"Dhritarâshtra said:": "Dhṛtarāṣṭra disse", "Sanjaya said:": "Sañjaya disse", "Arjuna said:": "Arjuna disse", "The Blessed Lord said:": "O Senhor Bem-aventurado disse"}
def g_norm(t):
    t = iast("".join(ch for ch in t if ch not in VED)).replace("'", "").replace(" ", "").replace("-", "")
    t = re.sub(r"[ṅñṇnm](?=[kgcjṭḍtdpbmśṣsyrlvh])", "ṃ", t.replace(":", "ḥ"))
    return t
GITA = {"caps": {}, "cruz": {}, "fontes": D.get("gita", {}).get("fontes", {})}
_G = D.get("gita", {})
for cap, cd in _G.get("capitulos", {}).items():
    bes = {v["n"]: v for v in _G.get("besant", {}).get("discursos", {}).get(cap, {}).get("versos", [])}
    vs = []; iguais = dif = semcomp = 0; difs = []
    for v in cd["versos"]:
        linhas = [l for l in v["linhas"] if not re.match(r"^(ॐ|श्रीपरमात्मने नमः|अथ श्रीमद्भगवद्गीता)$", l)]
        ia = [iast("".join(ch for ch in l if ch not in VED)) for l in linhas]; b = bes.get(v["n"])
        o = {"n": v["n"], "sa": linhas, "iast": ia}
        if v.get("fala"):
            o["fala"] = v["fala"]
            if v["fala"] in GT_FALA: o["falaPt"] = GT_FALA[v["fala"]]
        if b:
            en_ = b["en"]; bsa = b["sa"]
            if "}}" in en_:   # verso que abre uma fala: a página de Besant traz antes o molde da fala (e às vezes o próprio texto sânscrito)
                antes_, en_ = en_.rsplit("}}", 1); bsa = [x.strip() for x in re.sub(r"॥[^॥]*॥", "", antes_).split("।") if re.search(r"[\u0900-\u097f]", x)]
            elif bsa and bsa[0].startswith("{{"): bsa = []
            en_ = re.sub(r"([a-z])- ([a-z])", r"\1\2", re.sub(r"\s+", " ", en_)).strip()
            o["en"] = en_
            if b.get("fala"):
                o["falaEn"] = b["fala"]
                if "falaPt" not in o and b["fala"] in GT_FALA_EN: o["falaPt"] = GT_FALA_EN[b["fala"]]   # o Wikisource sânscrito escreve "श्रीभगवानुवाच" junto, e o coletor não o pega: vale a marca de Besant
            if bsa and len(bsa) != len(linhas): bsa = []   # a página de Besant cortou o texto no meio (verso que abre fala): sem comparação
            if bsa:
                if g_norm("".join(bsa)) == g_norm("".join(linhas)): iguais += 1
                else: dif += 1; difs.append(v["n"]); o["besantSa"] = [iast(x) for x in bsa]
            else: semcomp += 1
        k = cap + "." + str(v["n"])
        if k in GT_PT:
            if not b: erros.append(f"Gita: {k} tem tradução do site mas não tem a de Besant")
            o["pt"] = GT_PT[k]
        vs.append(o)
    GITA["caps"][cap] = {"versos": vs, "url": cd["url"], "urlEn": _G.get("besant", {}).get("discursos", {}).get(cap, {}).get("url")}
    GITA["cruz"][cap] = {"iguais": iguais, "dif": dif, "difs": difs, "semComp": semcomp, "semBesant": len([v for v in vs if "en" not in v])}

# ---- Leitura: ordem das letras, subhāṣitas e os trechos de Arnold (o corte dos trechos de Arnold é do site: ele não numera os versos)
_O = D.get("ordem", {}); GITA["ordem"] = {"vogais": [v for v in _O.get("vogais", []) if v not in ("am̐",)], "cons": [c for c in _O.get("consoantes", []) if c != "ḻ"], "frase": _O.get("frase", ""), "url": _O.get("url", "")}
SB_PT = ["Nesta terra há três joias: a água, o alimento e o subhāṣita. Mas o tolo chama de joia pedaços de pedra.",
         "Pela benevolência a árvore dá fruto; pela benevolência o rio corre com água; pela benevolência a vaca dá leite; pela benevolência há um espírito no corpo humano."]
_L = D.get("leitura", {}); GITA["subh"] = []
for i_, s_ in enumerate(_L.get("subh", [])):
    sa_ = [re.sub(r"[।॥]", "", l).strip() for l in s_["sa"]]; en_ = " ".join(l.split("<ref")[0].strip() for l in s_["en"])
    if i_ >= len(SB_PT): erros.append("subhāṣita sem tradução do site"); continue
    GITA["subh"].append({"ref": "Subhāṣita " + str(i_ + 1), "sa": sa_, "iast": [iast(l) for l in sa_], "en": en_, "pt": SB_PT[i_], "obra": s_["obra"] or s_["antes"].split(",")[0], "antes": s_["antes"], "url": s_["url"]})
GITA["subhNotas"] = {"def": re.sub(r"\{\{langx\|sa\|([^|}]*)[^}]*\}\}", r"\1", _L.get("subh_def", "")).replace("''", ""), "frases": [f.replace("''", "") for f in _L.get("subh_frases", [])]}
AR_PT = {"1.1": ("Dhritirashtra. Ranged thus for battle on the sacred plain", "What wrought my people, and the Pandavas?"), "2.11": ("Thou grievest where no grief should be!", "Mourn not for those that live, nor those that die."),
         "2.12": ("Nor I, nor thou, nor any one of these,", "For ever and for ever afterwards."), "2.20": ("Never the spirit was born;", "seems!"), "2.22": ("Nay, but as when one layeth", "A residence afresh."),
         "2.23": ("I say to thee weapons reach not the Life;", "Nor dry winds wither it."), "2.47": ("But thou, want not! ask not!", "And live in action!")}
GITA["arnold"] = {}
for k_, (a_, b_) in AR_PT.items():
    c_ = k_.split(".")[0]; tx_ = re.sub(r"\[\[[^|\]]*\|([^\]]*)\]\]", r"\1", _L.get("arnold", {}).get(c_, {}).get("texto", ""))
    i_ = tx_.find(a_); j_ = tx_.find(b_, i_) if i_ >= 0 else -1
    if i_ < 0 or j_ < 0 or j_ - i_ > 700: erros.append(f"Arnold {k_}: trecho não achado na fonte"); continue
    GITA["arnold"][k_] = {"en": [l.strip() for l in tx_[i_:j_ + len(b_)].split("\n") if l.strip()], "url": _L["arnold"][c_]["url"], "fonte": _L["arnold"][c_]["fonte"]}
for k in GT_PT:
    c_, n_ = k.split(".")
    if not any(v["n"] == int(n_) for v in GITA["caps"].get(c_, {}).get("versos", [])): erros.append(f"Gita: a tradução do site de {k} não corresponde a verso da fonte")
# só agora, com TUDO conferido (letras, palavras, frases, sandhi de vogais e de consoantes), decide-se se grava
if erros:
    print("ERROS (nada foi gravado):"); [print(" -", e) for e in erros]; sys.exit(1)
PALS = [o["pal"] for o in LET if "pal" in o]
saida = {"CASOS": CASOS, "DECL": DECL, "DECL2": DECL2, "VERB2": VERB2, "PRON": PRON, "VERB": VERB, "CLASSES": CLASSES, "MODELO_WP": MODELO_WP, "MODELO_RAW": MODELO_RAW, "MODELO_WP_CRUZ": {"ok": mw_ok, "total": mw_tot, "dif": mw_dif}, "TERM_WP": TERM_WP, "ROT_VB": ROT_VB, "CRUZ_X": CRUZ_X, "MODELO_X": MODELO_X, "REDUP": REDUP, "PP": PP, "COMP": COMP, "NUM": NUM, "INDECL": INDECL, "IND": IND, "METRO": METRO, "FR_PART": FR_PART, "NAOFIN": NAOFIN, "PART_CRUZ": len(cz_part), "WP_TAB": {k: WP_TAB[k] for k in ("perf_kr", "aor_gam", "fut_kr", "fut_peri_da", "cond_kr") if k in WP_TAB}, "LETRAS": LET, "CONJ": CONJ, "PALAVRAS": PALS, "SANDHI_C": TABC, "SANDHI_C_CRUZ": {"ok": cz_ok, "total": cz_tot}, "SANDHI": SANDHI, "SANDHI_MEDIDA": {"ok": sv_ok, "total": sv_tot}, "FRASES": FRASES, "LINHAS": LINHAS, "MEDIDA": {"ok": med_ok, "total": med_tot},
         "NOTAS": {**{k: v["valor"] for k, v in D["frases_fonte"].items()}, **{"nom_" + k: v["valor"] for k, v in D["casos"]["frases"].items()}, **VB_NOTAS, **VB_NOTAS_DIC, **CP_NOTAS, **NI_NOTAS, **MT_NOTAS},
         "FONTES": [["Wikipedia (em inglês): Devanagari", "https://en.wikipedia.org/wiki/Devanagari", "tabelas de vogais e de consoantes, sinais de vogal"], ["Wikipedia (em inglês): Help:IPA/Sanskrit", "https://en.wikipedia.org/wiki/Help:IPA/Sanskrit", "pronúncia do sânscrito e som aproximado"], ["Wiktionary (em inglês)", "https://en.wiktionary.org/wiki/Category:Sanskrit_language", "palavras de exemplo, sentidos e frases com a tradução inglesa"]]}
js = "/* GERADO por tools/sanscrito/gera-sanscrito.py a partir de tools/sanscrito/dadosS.json. NÃO EDITAR À MÃO: corrigir no gerador e rodar de novo.\n   Fontes: Wikipedia e Wiktionary em inglês (CC BY-SA 4.0). A tradução das frases para o português é do site, feita a partir da tradução inglesa da fonte. */\n(function () { const SIM = (window.SIM = window.SIM || {}); SIM.SA = " + json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + "; })();\n"
jsg = "/* GERADO por tools/sanscrito/gera-sanscrito.py a partir de tools/sanscrito/dadosS.json. NÃO EDITAR À MÃO.\n   Bhagavad Gita, capítulos 1 e 2. Texto sânscrito: Wikisource em sânscrito. Tradução inglesa: Annie Besant, 4ª edição, 1922 (domínio público), Wikisource em inglês.\n   A leitura em letras latinas é do transliterador do site. A tradução para o português, onde existe, é do site, feita da de Besant. */\n(function () { const SIM = (window.SIM = window.SIM || {}); SIM.GITA = " + json.dumps(GITA, ensure_ascii=False, separators=(",", ":")) + "; })();\n"
open(os.path.join(R, "..", "..", "assets", "sims", "sanscrito", "gita.js"), "w", encoding="utf-8").write(jsg)
dest = os.path.join(R, "..", "..", "assets", "sims", "sanscrito", "dados.js")
open(dest, "w", encoding="utf-8").write(js)
sem = [o["d"] for o in LET if "pal" not in o]; semfr = [o["d"] for o in LET if "frase" not in o and "fraseDe" not in o]
print(f"gravado: {len(LET)} letras, {sum('pal' in o for o in LET)} com palavra, {sum('frase' in o for o in LET)} com frase da própria palavra, {sum('fraseDe' in o for o in LET)} com frase em que a letra aparece")
print("sem palavra:", " ".join(sem) or "nenhuma", "| sem frase nenhuma:", " ".join(semfr) or "nenhuma")
print(f"transliterador: {med_ok} de {med_tot} leituras da fonte reproduzidas")
print(f"verbos: {len(VERB)} ({', '.join(x['iast'] + ' ' + str(x['classe']) + x['tipo'] for x in VERB)}); ainda não baixados: {' '.join(verbos_faltam) or 'nenhum'}")
print("outros tempos:", ", ".join(extra_ok), "| páginas ainda não baixadas:", " ".join(extra_faltam) or "nenhuma")
print("Wikipedia (kṛ) contra o dicionário:", {k: f"{v['ok']} de {v['total']}" for k, v in CRUZ_X.items()}, [v["dif"][:4] for v in CRUZ_X.values() if v["dif"]])
print(f"modelo de bhū da Wikipedia contra o dicionário: {mw_ok} de {mw_tot}", mw_dif[:6])
print(f"particípios passados: {len(PP)} ({', '.join(x['iast'] + ' < ' + x['raiz']['iast'] for x in PP)}); ainda não baixados: {' '.join(pp_faltam) or 'nenhum'}; sem ligação com a raiz na fonte: {pp_sem}; cruzamentos com a Wikipedia: {len(cz_part)}; frases: {[(x['forma'], x.get('pp')) for x in FR_PART]}")
print(f"compostos: {sum(len(t['exemplos']) for t in COMP['tipos'])} exemplos em {len(COMP['tipos'])} tipos; pares de acento: {len(COMP['pares'])}; aluk conferido no banco: {cp_conf}")
print(f"numerais: dicionário {[(x['iast'], list(x['gens']), x['cols']) for x in NUM['dic']]}; sem tabela: {num_sem}; tri e catur, Wikipedia contra o dicionário: {tc_ok} de {tc_tot} {tc_dif[:6]}")
print(f"métrica: {len(METRO['versos'])} versos com escansão da fonte; escansor contra a fonte: {mt_ok} de {mt_tot} sílabas {mt_dif[:6]}; gaṇas {len(METRO['ganas'])}; metros {len(METRO['metros'])}; versos da Gita no banco: {METRO['gita']}")
print(f"indeclináveis do dicionário: {len(IND)} ({' '.join(x['iast'] for x in IND)}); não baixados: {' '.join(ind_faltam) or 'nenhum'}; sem definição que sirva: {ind_sem[:4]}")
print("verbos só da Leitura (VERB2):", len(VERB2), " ".join(x["iast"] for x in VERB2))
print("banco só da Leitura (DECL2):", len(DECL2), "palavras:", " ".join(x["iast"] for x in DECL2), "| não baixadas:", " ".join(dc2_faltam) or "nenhuma")
print("Gita:", {c: len(v["versos"]) for c, v in GITA["caps"].items()}, "versos; texto das duas fontes:", GITA["cruz"], "; traduções do site:", len(GT_PT))
print(f"pronomes: {len(PRON)} ({', '.join(x['iast'] for x in PRON)})")
print(f"declinações: {len(DECL)} palavras ({", ".join(x["iast"] for x in DECL)})")
print(f"sandhi de consoantes: {len(TABC)} tabelas; cruzamento com Whitney §135: {cz_ok} de {cz_tot}")
for bl, falta in cobertura: print("   ", bl, "| sem linha para:", " ".join(falta) or "nada")
print(f"regra de sandhi de vogais: {sv_ok} de {sv_tot} exemplos de Whitney reproduzidos")
