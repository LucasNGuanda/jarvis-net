#!/usr/bin/env python3
"""Gera assets/sims/alemao/dados.js (SIM.DE) a partir de tools/alemao/dadosD.json. Só grava se não houver erro.
Uso: python3 tools/alemao/gera-alemao.py
À mão ficam só: a tradução para o português (cada uma exige uma palavra em inglês que tem de estar numa definição da fonte),
a classe da entrada usada, os nomes em português dos contextos da tabela de consoantes e a escolha das palavras.
Todo o resto (letras, nomes, sons, pronúncia, gênero, genitivo, plural, exemplos) é copiado do JSON, que guarda o trecho da fonte."""
import json, os, re, sys
R = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(R))
D = json.load(open(os.path.join(R, "dadosD.json"), encoding="utf-8"))
erros = []
CL_PT = {"Noun": "substantivo", "Proper noun": "substantivo", "Verb": "verbo", "Adjective": "adjetivo", "Adverb": "advérbio", "Pronoun": "pronome", "Preposition": "preposição", "Numeral": "numeral", "Article": "artigo", "Conjunction": "conjunção", "Determiner": "determinante", "Interjection": "interjeição", "Particle": "partícula"}
G_PT = {"masculine gender": "m", "feminine gender": "f", "neuter gender": "n"}

# [palavra, classe (como no dicionário), palavra em inglês que tem de estar numa definição, tradução]
PAL_PT = [
 ["Haus", "Noun", "house", "casa"], ["Maus", "Noun", "mouse", "rato, camundongo"], ["Buch", "Noun", "book", "livro"], ["Tür", "Noun", "door", "porta"], ["Mädchen", "Noun", "girl", "menina"],
 ["Straße", "Noun", "street", "rua"], ["Fuß", "Noun", "foot", "pé"], ["Größe", "Noun", "size", "tamanho; grandeza"], ["Käse", "Noun", "cheese", "queijo"], ["Öl", "Noun", "oil", "óleo"],
 ["über", "Preposition", "above", "sobre, acima de"], ["schön", "Adjective", "beautiful", "bonito"], ["Schule", "Noun", "school", "escola"], ["Stein", "Noun", "stone", "pedra"], ["Spiel", "Noun", "game", "jogo"],
 ["ich", "Pronoun", "I", "eu"], ["auch", "Adverb", "also", "também"], ["Bach", "Noun", "brook", "riacho"], ["Milch", "Noun", "milk", "leite"], ["Kuchen", "Noun", "cake", "bolo"],
 ["Wasser", "Noun", "water", "água"], ["Vater", "Noun", "father", "pai"], ["Vogel", "Noun", "bird", "pássaro"], ["Zeit", "Noun", "time", "tempo"], ["Zug", "Noun", "train", "trem"],
 ["Quelle", "Noun", "source", "fonte, nascente"], ["Jahr", "Noun", "year", "ano"], ["Pferd", "Noun", "horse", "cavalo"], ["Apfel", "Noun", "apple", "maçã"], ["Deutsch", "Proper noun", "German", "alemão (a língua)"],
 ["Freund", "Noun", "friend", "amigo"], ["heute", "Adverb", "today", "hoje"], ["neu", "Adjective", "new", "novo"], ["Eis", "Noun", "ice", "gelo; sorvete"], ["Liebe", "Noun", "love", "amor"],
 ["Bier", "Noun", "beer", "cerveja"], ["sehen", "Verb", "see", "ver"], ["gehen", "Verb", "go", "ir, andar"], ["Tag", "Noun", "day", "dia"], ["Nacht", "Noun", "night", "noite"],
 ["Hund", "Noun", "dog", "cachorro"], ["Katze", "Noun", "cat", "gato"], ["Kind", "Noun", "child", "criança"], ["Mann", "Noun", "man", "homem"], ["Frau", "Noun", "woman", "mulher"],
 ["Stadt", "Noun", "city", "cidade"], ["Land", "Noun", "country", "país; campo"], ["Berg", "Noun", "mountain", "montanha"], ["Fluss", "Noun", "river", "rio"], ["See", "Noun", "lake", "lago"],
 ["Meer", "Noun", "sea", "mar"], ["Sonne", "Noun", "sun", "sol"], ["Mond", "Noun", "moon", "lua"], ["Stern", "Noun", "star", "estrela"], ["Baum", "Noun", "tree", "árvore"],
 ["Blume", "Noun", "flower", "flor"], ["Tisch", "Noun", "table", "mesa"], ["Stuhl", "Noun", "chair", "cadeira"], ["Fenster", "Noun", "window", "janela"], ["Auto", "Noun", "car", "carro"],
 ["Zimmer", "Noun", "room", "quarto, sala"], ["Küche", "Noun", "kitchen", "cozinha"], ["Brot", "Noun", "bread", "pão"], ["Wein", "Noun", "wine", "vinho"], ["Hand", "Noun", "hand", "mão"],
 ["Kopf", "Noun", "head", "cabeça"], ["Auge", "Noun", "eye", "olho"], ["Ohr", "Noun", "ear", "orelha, ouvido"], ["Herz", "Noun", "heart", "coração"], ["Lehrer", "Noun", "teacher", "professor"],
 ["Schüler", "Noun", "pupil", "aluno"], ["Student", "Noun", "student", "estudante universitário"], ["Arbeit", "Noun", "work", "trabalho"], ["Frage", "Noun", "question", "pergunta"], ["Antwort", "Noun", "answer", "resposta"],
 ["Wort", "Noun", "word", "palavra"], ["Sprache", "Noun", "language", "língua, idioma"], ["Name", "Noun", "name", "nome"], ["Zahl", "Noun", "number", "número"], ["Uhr", "Noun", "clock", "relógio; hora"],
 ["Woche", "Noun", "week", "semana"], ["Monat", "Noun", "month", "mês"], ["Morgen", "Noun", "morning", "manhã"], ["Abend", "Noun", "evening", "noite (começo da noite)"], ["Bruder", "Noun", "brother", "irmão"],
 ["Schwester", "Noun", "sister", "irmã"], ["Mutter", "Noun", "mother", "mãe"], ["Tochter", "Noun", "daughter", "filha"], ["Sohn", "Noun", "son", "filho"], ["Mensch", "Noun", "human", "ser humano, pessoa"],
 ["Leute", "Noun", "people", "pessoas, gente"], ["Geld", "Noun", "money", "dinheiro"], ["Weg", "Noun", "way", "caminho"], ["Welt", "Noun", "world", "mundo"], ["Leben", "Noun", "life", "vida"],
 ["Physik", "Noun", "physics", "física"], ["Mathematik", "Noun", "mathematics", "matemática"], ["Energie", "Noun", "energy", "energia"], ["Kraft", "Noun", "force", "força"], ["Geschwindigkeit", "Noun", "speed", "velocidade"],
 ["Masse", "Noun", "mass", "massa"], ["Licht", "Noun", "light", "luz"], ["Wärme", "Noun", "heat", "calor"], ["Gleichung", "Noun", "equation", "equação"], ["Lösung", "Noun", "solution", "solução"],
 ["Aufgabe", "Noun", "task", "tarefa, problema"], ["Zeitung", "Noun", "newspaper", "jornal"], ["Freiheit", "Noun", "freedom", "liberdade"], ["Wissenschaft", "Noun", "science", "ciência"], ["Universität", "Noun", "university", "universidade"],
 ["Zentrum", "Noun", "centre", "centro"], ["Museum", "Noun", "museum", "museu"], ["Thema", "Noun", "topic", "tema, assunto"], ["Chef", "Noun", "boss", "chefe"], ["Garage", "Noun", "garage", "garagem"],
 ["Computer", "Noun", "computer", "computador"], ["Löffel", "Noun", "spoon", "colher"], ["Gabel", "Noun", "fork", "garfo"], ["Messer", "Noun", "knife", "faca"], ["Junge", "Noun", "boy", "menino"],
 ["Bäcker", "Noun", "bakes", "padeiro"], ["Lehrerin", "Noun", "teacher", "professora"], ["Freundin", "Noun", "Freund", "amiga"], ["Gesundheit", "Noun", "health", "saúde"], ["Möglichkeit", "Noun", "possibility", "possibilidade"],
 ["Landschaft", "Noun", "landscape", "paisagem"], ["Eigentum", "Noun", "property", "propriedade"], ["Büchlein", "Noun", "Buch", "livrinho"], ["Übung", "Noun", "exercise", "exercício"],
]
# formas flexionadas baixadas à parte (plural de outra palavra): entram só como forma, sem tradução própria
FORMAS = {"Väter": "Vater", "Hände": "Hand", "Bücher": "Buch", "Häuser": "Haus"}

def palavra_en(defs, chave):
    return any(re.search(r"(?<![A-Za-z])%s(?![A-Za-z])" % re.escape(chave), d) for d in defs)
PAL = {}
for w, cl, en, pt in PAL_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("palavra sem verbete baixado: " + w); continue
    es = [e for e in p["entradas"] if e["classe"] == cl and palavra_en(e["defs"], en)]
    if not es: erros.append("%s: nenhuma entrada '%s' com '%s' na definição (%s)" % (w, cl, en, [(e["classe"], e["defs"][:2]) for e in p["entradas"]][:3])); continue
    e = es[0]
    if not p["pronuncia"]: erros.append(w + ": sem pronúncia"); continue
    um = lambda v: (re.match(r"^(/[^/]+/|\[[^\]]+\])", v) or re.match(r"^(.*)$", v)).group(1)   # um valor pode trazer duas transcrições coladas: fica a primeira
    ipas = [um(v) for v in p["pronuncia"][0]["valores"]]
    x = {"ipa": ipas[0], "cl": CL_PT[cl], "en": next(d for d in e["defs"] if palavra_en([d], en))[:80], "pt": pt}
    if len(ipas) > 1 or len(p["pronuncia"]) > 1: x["ipas"] = [v for pr in p["pronuncia"][:3] for v in pr["valores"][:2]][:4]
    if cl in ("Noun", "Proper noun"):
        gs = [G_PT[g] for g in e["generos"] if g in G_PT]
        if not gs and "plural-only" not in e["cabeca"] and "plural only" not in e["cabeca"] and "plural gender" not in " ".join(e["generos"]): erros.append(w + ": substantivo sem gênero: " + e["cabeca"][:80])
        x["g"] = gs[0] if gs else "pl"
        if len(set(gs)) > 1: x["gs"] = sorted(set(gs))
        if e["genitivo"]: x["gen"] = e["genitivo"]
        if e["plural"]: x["pl"] = e["plural"]
        if e.get("decl"):
            dc = {}
            for caso, k in (("nominative", "nom"), ("accusative", "acc"), ("dative", "dat"), ("genitive", "gen")):
                c = e["decl"][caso]
                if "bruto" in c: dc = None; break
                dc[k] = [c.get("sg", ""), c.get("pl", "")]
            if dc: x["decl"] = dc
            if e.get("decl_notas"): x["declNotas"] = e["decl_notas"]
    if cl == "Verb": x["v"] = e["verbo"]
    if cl == "Adjective" and e.get("adj"): x["adj"] = e["adj"]
    if e["exemplos"]: x["ex"] = e["exemplos"][:2]
    PAL[w] = x
for w, base in FORMAS.items():
    p = D["palavras"].get(w)
    if not p: erros.append("forma sem verbete baixado: " + w); continue
    if base in PAL and w not in PAL[base].get("pl", []): erros.append("%s não é o plural de %s na fonte" % (w, base))
    if p["pronuncia"] and base in PAL: PAL[base]["plIpa"] = p["pronuncia"][0]["valores"][0]

# ---- alfabeto ----
ALF = [{"M": a["M"], "m": a["m"], "nome": a["nome"], "ipa": a["ipa_nome"], "sol": a["soletrar"], "esp": a["especial"]} for a in D["alfabeto"]]
if [a["m"] for a in ALF] != list("abcdefghijklmnopqrstuvwxyzäöüß"): erros.append("alfabeto fora da ordem esperada")

# ---- consoantes: só as linhas escolhidas, com o contexto traduzido (o contexto em inglês segue junto) ----
CONS_PT = [
 ("b", "otherwise", "nos outros casos"), ("b", "syllable final", "no fim da sílaba"),
 ("ch", "after ⟨a, o, u⟩", "depois de a, o, u"), ("ch", "after other vowels or consonants", "depois das outras vogais ou de consoante"), ("ch", "the suffix -chen", "no sufixo -chen"),
 ("chs", "within a morpheme (e.g. Dachs [daks] \"badger\")", "dentro de um morfema"), ("ck", "", ""),
 ("d", "otherwise", "nos outros casos"), ("d", "syllable final", "no fim da sílaba"), ("dt", "", ""), ("f", "", ""),
 ("g", "otherwise", "nos outros casos"), ("g", "syllable final", "no fim da sílaba"), ("g", "when part of word-final -⟨ig⟩", "no -ig do fim da palavra"),
 ("h", "before a vowel", "antes de vogal"), ("h", "when lengthening a vowel", "quando alonga uma vogal"), ("j", "", ""), ("k", "", ""), ("l", "", ""), ("m", "", ""), ("n", "", ""),
 ("ng", "usually", "em geral"), ("nk", "", ""), ("p", "", ""), ("pf", "", ""), ("ph", "", ""), ("qu", "", ""),
 ("r", "Standard German", "no alemão padrão"),
 ("s", "before vowel (except after obstruents)", "antes de vogal (menos depois de obstruinte)"), ("s", "before consonants, after obstruents, or when final", "antes de consoante, depois de obstruinte ou no fim"), ("s", "before ⟨p, t⟩ at the beginning of a word or syllable", "antes de p, t no começo da palavra ou da sílaba"),
 ("sch", "otherwise", "em geral"), ("ss", "", ""), ("ß", "", ""), ("t", "", ""), ("th", "", ""), ("tsch", "", ""), ("tz", "", ""),
 ("v", "otherwise", "em geral"), ("v", "in foreign borrowings not at the end of a word", "em palavras estrangeiras, fora do fim da palavra"), ("w", "", ""), ("x", "", ""), ("z", "", ""),
]
CONS = []
for g, ctx, pt in CONS_PT:
    l = [c for c in D["consoantes"] if c["grafema"] == g and c["contexto"] == ctx]
    if len(l) != 1: erros.append("consoantes: linha não encontrada (%s, %s); a fonte tem %s" % (g, ctx, [c["contexto"] for c in D["consoantes"] if c["grafema"] == g])); continue
    CONS.append({"g": g, "ctx": pt, "en": ctx, "som": l[0]["som"], "nota": l[0]["nota"][:160]})

# ---- vogais: a palavra de exemplo e o sentido em inglês são da fonte; a tradução é do site ----
VOG_PT = {"Wasser": "água", "Männer": "homens", "Bett": "cama", "Mittel": "meio", "kommen": "vir", "Göttin": "deusa", "Mutter": "mãe", "Müller": "moleiro", "Dystrophie": "distrofia",
          "Bahn": "ferrovia", "regelmäßig": "regularmente", "Meer": "mar", "wir": "nós", "riesig": "enorme", "Sohn": "filho", "Österreich": "Áustria", "Kuh": "vaca", "über": "sobre, acima de", "psychisch": "psíquico",
          "laut": "alto (som)", "Deutschland": "Alemanha", "Seite": "lado, página"}
VOG = []
for v in D["vogais"]:
    if v["palavra"] not in VOG_PT: erros.append("vogais: exemplo sem tradução: " + v["palavra"]); continue
    VOG.append({"tipo": v["tipo"], "gs": v["grafemas"], "som": v["som"], "som2": v["som2"], "obs": v["obs"], "w": v["palavra"], "en": v["en"], "pt": VOG_PT[v["palavra"]]})

SONS = [{"ipa": s["ipa"], "ex": s["exemplos"], "en": s["ingles"]} for s in D["sons"]]
NOTAS = {k: v["valor"] for k, v in D["notas"].items()}

# ---- conferências cruzadas entre as fontes ----
conf = []
# (1) todo ß das palavras do banco vem depois de vogal longa ou ditongo na pronúncia do dicionário (frase "eszett_longa" da Wikipedia)
def nuc(ipa):
    s = re.sub(r"[\[\]/ˈˌ.͡‿ʔ()]", "", ipa)
    return s
for w, x in PAL.items():
    if "ß" in w:
        s = nuc(x["ipa"]); okk = re.search(r"(ː|aɪ̯?|aʊ̯?|ɔʏ̯?|ɔɪ̯?)s", s)
        conf.append(("ß depois de longa ou ditongo: " + w + " " + x["ipa"], bool(okk)))
# (2) o nome de cada letra de vogal é a própria vogal longa
for a in ALF:
    if a["m"] in "aeiouäöü": conf.append(("nome da vogal %s = vogal longa (%s)" % (a["m"], a["ipa"]), a["ipa"].endswith("ː/")))
for msg, okk in conf:
    if not okk: erros.append("conferência falhou: " + msg)

if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit("%d erros: dados.js NÃO foi gravado" % len(erros))
sai = {"ALF": ALF, "CONS": CONS, "VOG": VOG, "SONS": SONS, "NOTAS": NOTAS, "PAL": PAL, "FORMAS": FORMAS, "gerado": D["gerado"]}
dest = os.path.join(RAIZ, "assets", "sims", "alemao", "dados.js"); os.makedirs(os.path.dirname(dest), exist_ok=True)
open(dest, "w", encoding="utf-8").write("/* GERADO por tools/alemao/gera-alemao.py a partir de tools/alemao/dadosD.json. NÃO editar à mão: corrigir no gerador e rodar de novo.\n   Fontes: Wikipedia em inglês (German orthography; Help:IPA/Standard German) e Wiktionary em inglês (um verbete por palavra). CC BY-SA 4.0.\n   A tradução para o português é do site; o resto é cópia da fonte. */\n(function () { const SIM = (window.SIM = window.SIM || {}); SIM.DE = " + json.dumps(sai, ensure_ascii=False, separators=(",", ":")) + "; })();\n")
print("dados.js gravado: %d letras, %d linhas de consoantes, %d de vogais, %d sons, %d frases, %d palavras; %d conferências cruzadas sem falha" % (len(ALF), len(CONS), len(VOG), len(SONS), len(NOTAS), len(PAL), len(conf)))
