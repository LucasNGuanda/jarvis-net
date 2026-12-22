#!/usr/bin/env python3
"""Gera assets/sims/sanscrito/conversa-dados.js (SIM.SAC, GERADO: não editar) para a aba Conversação do sânscrito.

Três cenas (na beira do rio, na escola do mestre, um amigo novo), no molde do russo (tools/russo/gera-conversa.py).
Ninguém conversa em sânscrito no dia a dia, e o Tatoeba tem só 46 frases em sânscrito com tradução inglesa direta
(tools/sanscrito/dadosSC.json): as cenas foram montadas em volta dessas frases.

O que é escrito à mão aqui, e o que o gerador confere antes de gravar (com qualquer erro, não grava nada):
  - as falas são NÚMEROS de frases do Tatoeba (licença CC BY 2.0 FR ou CC0); cada uma exige a palavra inglesa de EN_CHAVE
    na tradução inglesa da fonte;
  - as ORDENS em sânscrito são frases montadas pelo site (dito na tela), em devanágari, com as palavras separadas e sem
    juntar o sandhi: toda palavra delas tem de existir, igual, nas fontes do sânscrito do site (as tabelas de
    assets/sims/sanscrito/dados.js, o texto da Gita de gita.js e as frases do Tatoeba de dadosSC.json);
  - as palavras-chave de cada ordem: cada uma, depois da normalização (abaixo), tem de aparecer dentro de alguma palavra
    dessas fontes;
  - a resposta-modelo (botão "dica"), quando há, tem de cumprir a própria ordem;
  - a tradução para o português (do site, dita na tela) de cada frase usada;
  - cada pergunta de compreensão: a resposta certa tem de estar na tradução inglesa da fonte de uma fala do personagem.

Normalização das respostas (a mesma no site, em assets/sims/sanscrito/conversa.js; o gerador grava exemplos em normTeste
e o teste confere que o site dá o mesmo): devanágari vira letras latinas por uma tabela simples (a vogal inerente entra,
o virama a tira, anusvāra vira m, visarga vira h, avagraha sai); o IAST perde os sinais (ā → a, ś ṣ → s, ṃ → m…);
minúsculas; "sh" → "s"; saem os espaços e tudo o que não é letra. Assim "जलम्", "jalam", "jalaṃ" e "JALAM" dão o mesmo
texto, e a palavra-chave é procurada como trecho (o sandhi junta as palavras). É regra do site, não da língua.
"""
import itertools, json, os, re, sys, unicodedata

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SA = os.path.join(R, "tools", "sanscrito")
erros = []

TAT = json.load(open(os.path.join(SA, "dadosSC.json"), encoding="utf-8"))["tatoeba"]["frases"]
texto = open(os.path.join(R, "assets", "sims", "sanscrito", "dados.js"), encoding="utf-8").read()
texto += open(os.path.join(R, "assets", "sims", "sanscrito", "gita.js"), encoding="utf-8").read()
texto += " ".join(f["texto"] for f in TAT.values())
DEVA = re.compile(r"[\u0900-\u0963\u0966-\u097f]+")
PALS = set(DEVA.findall(texto))

# ------------------------------------------------------------------ normalização (igual à do site)
CONS = dict(zip("कखगघङचछजझञटठडढणतथदधनपफबभमयरलळवशषसह",
                "k kh g gh n c ch j jh n t th d dh n t th d dh n p ph b bh m y r l l v s s s h".split()))
VOG = {"अ": "a", "आ": "a", "इ": "i", "ई": "i", "उ": "u", "ऊ": "u", "ऋ": "r", "ॠ": "r", "ऌ": "l", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au"}
SIN = {"ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "ृ": "r", "ॄ": "r", "ॢ": "l", "े": "e", "ै": "ai", "ो": "o", "ौ": "au"}


def deva_lat(t):
    out, i = [], 0
    while i < len(t):
        c = t[i]
        if c in CONS:
            nx = t[i + 1] if i + 1 < len(t) else ""
            if nx == "\u093c":  # nukta
                i += 1; nx = t[i + 1] if i + 1 < len(t) else ""
            if nx in SIN:
                out.append(CONS[c] + SIN[nx]); i += 2; continue
            if nx == "\u094d":
                out.append(CONS[c]); i += 2; continue
            out.append(CONS[c] + "a"); i += 1; continue
        if c in VOG:
            out.append(VOG[c])
        elif c in ("\u0902", "\u0901"):
            out.append("m")
        elif c == "\u0903":
            out.append("h")
        else:
            out.append(c)
        i += 1
    return "".join(out)


def norm(s):
    s = deva_lat(unicodedata.normalize("NFC", str(s)))
    s = "".join(ch for ch in unicodedata.normalize("NFD", s) if not unicodedata.combining(ch)).lower()
    s = s.replace("sh", "s")
    return re.sub(r"[^a-z]+", "", s)


NPALS = {norm(w) for w in PALS}
print("palavras em devanágari nas fontes:", len(PALS))


def atestada_chave(k):
    return any(k in w for w in NPALS)


def grupos(n, gs):
    return bool(gs) and all(any(norm(w) and norm(w) in n for w in g) for g in gs)


def avalia(o, txt):
    n = norm(txt)
    if not n:
        return "nada"
    if grupos(n, o["aceita"]) and not any(norm(w) in n for w in o["nao"]):
        return "ok"
    if any(grupos(n, [g]) for g in o["contra"]):
        return "contra"
    return "nada"

# ------------------------------------------------------------------ frases do Tatoeba usadas
PT = {
    "4156175": "Vamos nos sentar (nós dois).", "4149087": "Os elefantes bebem água.", "4159671": "O homem leva os cavalos até a água.",
    "4171202": "Isto é muito bonito.", "4156312": "Vamos!",
    "3631973": "Sentem-se aqui.", "4159453": "O mestre está vendo você.", "4162859": "Vocês são estudantes?",
    "4163483": "Estou lendo um livro.", "3291522": "O conhecimento é o poder supremo.", "2657538": "Só a verdade vence.",
    "3291514": "O conhecimento é a meta suprema.", "4156148": "Agora nós entendemos.",
    "8922460": "Você é meu amigo.", "11809300": "Eu gosto muito dos trens japoneses.", "4156233": "Hoje eu não vou.",
    "4156324": "O que ele está dizendo?",
}
EN_CHAVE = {
    "4156175": "sit", "4149087": "Elephants", "4159671": "horses", "4171202": "beautiful", "4156312": "go",
    "3631973": "Sit", "4159453": "teacher", "4162859": "students", "4163483": "reading", "3291522": "power",
    "2657538": "Truth", "3291514": "goal", "4156148": "understand", "8922460": "friend", "11809300": "trains",
    "4156233": "not coming", "4156324": "saying",
}


def ordem(sa, pt, aceita, nao=None, contra=None, dica=None):
    return {"sa": sa, "pt": pt, "aceita": aceita, "nao": nao or [], "contra": contra or [], "dica": dica}


def V(vars_, **v):
    return {"vars": vars_, "v": {k.replace("__", "|"): n for k, n in v.items()}}


COMIDA = {"jala": ("जलम्", "água"), "phala": ("फलम्", "uma fruta"), "madhu": ("मधु", "mel")}


def comida(k):
    w, pt = COMIDA[k]
    outras = [x for x in COMIDA if x != k]
    return ordem("वद यत् त्वम् %s इच्छसि।" % w, "Diga que você quer %s." % pt, [[k]], outras, [outras])


DEST = {"vana": ("वनम्", "à floresta"), "nadi": ("नदीम्", "ao rio")}


def destino(k):
    w, pt = DEST[k]
    outra = [x for x in DEST if x != k]
    return ordem("वद यत् त्वम् %s गच्छसि।" % w, "Diga que você vai %s." % pt, [[k]], outra, [outra])


CENAS = [
    {
        "id": "nadi", "n": 1, "nome": "Na beira do rio", "papel": "um viajante que você encontra", "fundo": "nadi",
        "intro": "História 1: na beira do rio. Eu sou um viajante que você encontra no caminho. Vou falar em sânscrito, e embaixo da tela aparece uma ordem, também em sânscrito: obedeça a ordem respondendo em sânscrito, digitando em devanágari ou em letras latinas (ou falando, se o seu navegador reconhecer sânscrito). Preste atenção no que eu disser: no fim eu faço umas perguntas.",
        "sorteio": {"comida": ["jala", "phala", "madhu"], "dest": ["vana", "nadi"]},
        "passos": [
            {"fala": ["4156175"], "ordem": {"vars": ["comida"], "v": {k: comida(k) for k in COMIDA}}},
            {"fala": ["4149087", "4159671"],
             "ordem": ordem("वद यत् त्वम् अश्वान् पश्यसि।", "Diga que você está vendo os cavalos.", [["asva"], ["pasy"]])},
            {"fala": ["4171202", "4156312"], "ordem": {"vars": ["dest"], "v": {k: destino(k) for k in DEST}}},
        ],
        "fim": [],
        "perguntas": [
            {"q": "O que os elefantes bebem?", "var": None, "certa": "agua", "ops": [["agua", "Água", "water"], ["leite", "Leite", None], ["mel", "Mel", None]]},
            {"q": "O que o homem leva até a água?", "var": None, "certa": "cavalos", "ops": [["cavalos", "Os cavalos", "horses"], ["elefantes", "Os elefantes", None], ["vacas", "As vacas", None]]},
        ],
    },
    {
        "id": "asrama", "n": 2, "nome": "Na escola do mestre", "papel": "o mestre", "fundo": "asrama",
        "intro": "História 2: na escola do mestre. Eu sou o mestre, e você acabou de chegar. A ordem embaixo diz o que responder; numa delas você vai responder com as palavras de Arjuna na Bhagavad Gita (II.7). No fim eu pergunto o que você entendeu.",
        "sorteio": {"maxima": ["poder", "meta", "verdade"]},
        "passos": [
            {"fala": ["3631973"],
             "ordem": ordem("वद यत् त्वम् आचार्यम् पश्यसि।", "Diga que você está vendo o mestre.", [["acary", "guru"], ["pasy"]])},
            {"fala": ["4159453", "4162859"],
             "ordem": ordem("«शिष्यस्तेऽहं» इति वद।", "Diga “sou teu discípulo” (Gita II.7).", [["sisy"]])},
            {"fala": ["4163483", V(["maxima"], poder="3291522", meta="3291514", verdade="2657538")],
             "ordem": ordem("वद यत् त्वम् ज्ञानम् इच्छसि।", "Diga que você quer conhecimento.", [["jnan"]])},
        ],
        "fim": ["4156148"],
        "perguntas": [
            {"q": "O que o mestre estava fazendo?", "var": None, "certa": "lendo", "ops": [["lendo", "Lendo um livro", "reading a book"], ["escrevendo", "Escrevendo uma carta", None], ["dormindo", "Dormindo", None]]},
            {"q": "Que frase o mestre disse?", "var": "maxima", "ops": [["poder", "O conhecimento é o poder supremo", "power"], ["meta", "O conhecimento é a meta suprema", "goal"], ["verdade", "Só a verdade vence", "Truth"]]},
        ],
    },
    {
        "id": "mitra", "n": 3, "nome": "Um amigo novo", "papel": "um colega que acabou de te conhecer", "fundo": "mitra",
        "intro": "História 3: um amigo novo. Eu sou um colega que acabou de te conhecer. A ordem embaixo diz o que responder: ela fala com você, e a resposta é sobre você mesmo. No fim eu pergunto o que você entendeu de mim.",
        "sorteio": {"dest": ["vana", "nadi"]},
        "passos": [
            {"fala": [],
             "ordem": ordem("वद किं तव नाम।", "Diga qual é o seu nome.", [["nama", "asmi"]])},
            {"fala": ["8922460"],
             "ordem": ordem("वद यत् सः अपि तव मित्रम्।", "Diga que ele também é seu amigo.", [["mitr"]])},
            {"fala": ["11809300"], "ordem": {"vars": ["dest"], "v": {k: destino(k) for k in DEST}}},
        ],
        "fim": ["4156233"],
        "perguntas": [
            {"q": "Do que o amigo gosta muito?", "var": None, "certa": "trens", "ops": [["trens", "Dos trens japoneses", "Japanese trains"], ["livros", "Dos livros", None], ["rios", "Dos rios", None]]},
            {"q": "O amigo vai junto com você hoje?", "var": None, "certa": "nao", "ops": [["nao", "Não", "not coming"], ["sim", "Sim", None]]},
        ],
    },
]
NAO_ENTENDI = ["4156324"]

# ------------------------------------------------------------------ conferências
usadas = set(NAO_ENTENDI)
ids_parte = lambda pt: [pt] if isinstance(pt, str) else list(pt["v"].values())
ordens_de = lambda o: list(o["v"].values()) if "vars" in o else [o]


def combina(vals, vars_, onde, bloco):
    esperadas = {"|".join(t) for t in itertools.product(*[vals[v] for v in vars_])}
    if set(bloco["v"]) != esperadas:
        erros.append("%s: combinações %s ≠ sorteio %s" % (onde, sorted(bloco["v"]), sorted(esperadas)))


for c in CENAS:
    vals, todas = c["sorteio"], []
    for p_i, p in enumerate(c["passos"]):
        onde = "%s passo %d" % (c["id"], p_i + 1)
        for pt in p["fala"]:
            usadas.update(ids_parte(pt)); todas.append(pt)
            if isinstance(pt, dict):
                combina(vals, pt["vars"], onde, pt)
        if "vars" in p["ordem"]:
            combina(vals, p["ordem"]["vars"], onde, p["ordem"])
        for o in ordens_de(p["ordem"]):
            for w in DEVA.findall(o["sa"]):
                if w not in PALS:
                    erros.append("palavra da ordem sem apoio nas fontes: %r em %r (%s)" % (w, o["sa"], onde))
            if re.search(r"[a-zA-Z]", o["sa"]):
                erros.append("ordem com letra latina: %r" % o["sa"])
            for g in o["aceita"] + o["contra"] + [o["nao"]]:
                for w in g:
                    if not norm(w) or norm(w) != w or not atestada_chave(w):
                        erros.append("palavra-chave sem apoio nas fontes (ou fora da forma normalizada): %r (%s)" % (w, onde))
            if o["dica"]:
                usadas.add(o["dica"])
                if avalia(o, TAT[o["dica"]]["texto"]) != "ok":
                    erros.append("%s: a resposta-modelo não cumpre a ordem" % onde)
    for pt in c["fim"]:
        usadas.update(ids_parte(pt)); todas.append(pt)
    for q in c["perguntas"]:
        onde = "%s pergunta %r" % (c["id"], q["q"])
        if q["var"]:
            if [o[0] for o in q["ops"]] != vals.get(q["var"]):
                erros.append(onde + ": as opções não são os valores do sorteio")
            ligadas = [pt for pt in todas if isinstance(pt, dict) and q["var"] in pt["vars"]]
            if not ligadas:
                erros.append(onde + ": nenhuma fala depende do sorteio desta pergunta")
            for pt in ligadas:
                for combo, n in pt["v"].items():
                    val = combo.split("|")[pt["vars"].index(q["var"])]
                    kw = next(o[2] for o in q["ops"] if o[0] == val)
                    en = TAT[n]["en"].lower()
                    if not re.search(r"\b" + re.escape(kw.lower()) + r"\b", en):
                        erros.append("%s: a fala %s não diz %r" % (onde, n, kw))
                    for o in q["ops"]:
                        if o[0] != val and o[2] and re.search(r"\b" + re.escape(o[2].lower()) + r"\b", en):
                            erros.append("%s: a fala %s diz também a opção errada %r" % (onde, n, o[2]))
        else:
            certa = next((o for o in q["ops"] if o[0] == q.get("certa")), None)
            fixas = [pt for pt in todas if isinstance(pt, str)]
            if not certa or not any(certa[2].lower() in TAT[n]["en"].lower() for n in fixas):
                erros.append(onde + ": a resposta certa não aparece em nenhuma fala fixa do personagem")
            for o in q["ops"]:
                if o is not certa and o[2]:
                    erros.append(onde + ": opção errada com palavra exigida")

PLACAS = {"om": "ॐ"}
for k, t in PLACAS.items():
    for w in DEVA.findall(t):
        if w not in PALS:
            erros.append("letreiro sem apoio nas fontes: %r" % w)

frases = {}
for i in sorted(usadas, key=int):
    f = TAT.get(i)
    if not f:
        erros.append("frase %s não está em dadosSC.json" % i); continue
    if f["licenca"] not in ("CC BY 2.0 FR", "CC0 1.0"):
        erros.append("frase %s com licença %s" % (i, f["licenca"]))
    if i not in PT:
        erros.append("frase %s sem tradução do site" % i)
    if i not in EN_CHAVE or EN_CHAVE[i].lower() not in f["en"].lower():
        erros.append("frase %s: a palavra inglesa exigida (%r) não está na tradução da fonte (%r)" % (i, EN_CHAVE.get(i), f["en"]))
    frases[i] = {"sa": f["texto"], "en": f["en"], "pt": PT.get(i, ""), "autor": f["autor"], "lic": f["licenca"]}
for i in PT:
    if i not in usadas:
        erros.append("tradução sem frase usada: " + i)

NORM_TESTE = [[t, norm(t)] for t in ["जलम्", "jalam", "jalaṃ", "JALAM", "अहं जलम् इच्छामि", "aham jalam icchāmi", "शिष्यस्तेऽहं", "śiṣyas te 'ham", "shishya", "ज्ञानम्", "jñānam", "अश्वान् पश्यामि", "नदीं गच्छामि", "मधु", "मम नाम लुकस्"]]

if erros:
    print("\n".join("ERRO " + e for e in erros))
    sys.exit("não gravado: %d erro(s)" % len(erros))

saida = {"cenas": CENAS, "frases": frases, "placas": PLACAS, "naoEntendi": NAO_ENTENDI, "normTeste": NORM_TESTE,
         "medida": {"palavrasFontes": len(PALS), "frases": len(frases), "tatoeba": len(TAT)}}
js = ("/* GERADO por tools/sanscrito/gera-conversa.py a partir de tools/sanscrito/dadosSC.json (Tatoeba): NÃO EDITAR À MÃO.\n"
      "   Aba Conversação do sânscrito: cenas, falas (frases do Tatoeba, literais), ordens (montadas pelo site, cada palavra\n"
      "   conferida nas fontes do sânscrito do site), palavras-chave e traduções do site. */\n"
      "window.SIM = window.SIM || {};\nSIM.SAC = " + json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(R, "assets", "sims", "sanscrito", "conversa-dados.js"), "w", encoding="utf-8").write(js)
print("gravado: %d cenas, %d frases do Tatoeba" % (len(CENAS), len(frases)))
for a, n in NORM_TESTE: print("  ", a, "→", n)
