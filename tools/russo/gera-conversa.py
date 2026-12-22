#!/usr/bin/env python3
"""Gera assets/sims/russo/conversa-dados.js (SIM.RUC, GERADO: não editar) para a aba Conversação do russo.

Três cenas (café, na rua, um colega novo). Em cada passo o personagem fala (frases do Tatoeba, literais) e embaixo
aparece uma ORDEM em russo, que o aluno tem de cumprir respondendo em russo. Partes sorteadas a cada vez (bebida, açúcar,
pagamento, direção, matéria) fazem a ordem mudar: não dá para decorar.

O que é escrito à mão aqui, e o que o gerador confere antes de gravar (com qualquer erro, não grava nada):
  - as falas do personagem e as respostas-modelo são NÚMEROS de frases do Tatoeba (tools/russo/dadosRC.json, licença
    CC BY 2.0 FR ou CC0); cada uma exige a palavra inglesa de EN_CHAVE na tradução inglesa da fonte;
  - as ORDENS em russo são frases montadas pelo site (dito na tela): toda palavra delas tem de existir, nessa forma,
    nas fontes do russo do site (dadosR*.json, dadosRL.json, dadosRC.json);
  - as palavras-chave de cada ordem: toda palavra tem de existir nas fontes (com * no fim, como começo de uma palavra);
  - a tradução para o português (do site, dita na tela) de cada frase usada; frase sem tradução e tradução sem frase
    impedem a gravação.
"""
import itertools, json, os, re, sys, unicodedata

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RU = os.path.join(R, "tools", "russo")
erros = []

# ------------------------------------------------------------------ fontes
TAT = json.load(open(os.path.join(RU, "dadosRC.json"), encoding="utf-8"))["tatoeba"]["frases"]
texto_fontes = ""
for n in ("dadosR.json", "dadosR3.json", "dadosR4.json", "dadosR5.json", "dadosR6.json", "dadosRL.json", "dadosRC.json"):
    texto_fontes += open(os.path.join(RU, n), encoding="utf-8").read()


def norm(s):
    s = unicodedata.normalize("NFD", str(s).lower()).replace("\u0301", "").replace("\u0300", "")
    s = unicodedata.normalize("NFC", s).replace("ё", "е")
    return s


PAL = set(re.findall(r"[а-я]+", norm(texto_fontes)))
print("palavras russas distintas nas fontes:", len(PAL))


def palavras(frase):
    return re.findall(r"[а-я]+", norm(frase))


def atestada(w, prefixo=False):
    return any(p.startswith(w) for p in PAL) if prefixo else w in PAL

# ------------------------------------------------------------------ frases do Tatoeba usadas: tradução do site + palavra inglesa exigida
PT = {
    "483499": "Bom dia! (Olá!)",
    "4997527": "O senhor quer chá ou café?",
    "14134211": "Com açúcar ou sem?",
    "13796289": "Dinheiro ou cartão?",
    "374869": "Obrigado!",
    "396420": "Até logo!",
    "1307184": "Não entendi.",
    "338488": "Não entendo.",
    "11723478": "A estação fica à direita.",
    "2780777": "É à esquerda.",
    "10575628": "É em frente.",
    "379409": "De nada.",
    "1995471": "Oi, como você se chama?",
    "426019": "Muito prazer.",
    "1407167": "De onde você é?",
    "805830": "Você estuda?",
    "2836256": "Do que você gosta?",
    "1387568": "Tchau!",
    "1436432": "Eu quero café.",
    "567181": "Eu quero chá.",
    "13481079": "Eu quero café sem açúcar.",
    "13183803": "Vou pagar em dinheiro.",
    "4936590": "Com licença, onde fica o metrô?",
    "1501816": "Eu sou do Brasil.",
    "4648275": "Estudo.",
    "396707": "Eu amo matemática.",
    "14140499": "Meu nome é André.",
}
EN_CHAVE = {
    "483499": "Hello", "4997527": "tea", "14134211": "sugar", "13796289": "card", "374869": "Thank", "396420": "bye",
    "1307184": "understand", "338488": "get it", "11723478": "right", "2780777": "left", "10575628": "straight",
    "379409": "nothing", "1995471": "name", "426019": "pleased", "1407167": "Where", "805830": "studying",
    "2836256": "like", "1387568": "Bye", "1436432": "coffee", "567181": "tea", "13481079": "without sugar",
    "13183803": "cash", "4936590": "metro", "1501816": "Brazil", "4648275": "studying", "396707": "math",
    "14140499": "name",
}

# ------------------------------------------------------------------ ordens (montadas pelo site) e tradução
def ordem(ru, pt, aceita, nao=None, contra=None, dica=None):
    return {"ru": ru, "pt": pt, "aceita": aceita, "nao": nao or [], "contra": contra or [], "dica": dica}

ACUCAR_SIM = ([["с сахар*", "да"]], ["без"], [["без", "нет"]])
ACUCAR_NAO = ([["без", "нет"]], ["с сахар*"], [["с сахар*", "да"]])


def acucar(bebida_ru, bebida_pt, com):
    a, n, c = ACUCAR_SIM if com else ACUCAR_NAO
    return ordem("Скажите, что вы хотите %s %s." % (bebida_ru, "с сахаром" if com else "без сахара"),
                 "Diga que você quer %s %s açúcar." % (bebida_pt, "com" if com else "sem"), a, n, c,
                 "13481079" if (bebida_ru == "кофе" and not com) else None)


CENAS = [
    {
        "id": "cafe", "n": 1, "nome": "No café", "papel": "o atendente", "fundo": "cafe",
        "intro": "História 1: no café. Eu sou o atendente. Vou te perguntar, em russo, o que você quer. Embaixo da tela aparece uma ordem, também em russo: obedeça a ordem respondendo em russo, falando ou digitando. Se eu não entender, eu peço de novo.",
        "sorteio": {"bebida": ["kofe", "chai"], "acucar": ["com", "sem"], "pag": ["cartao", "dinheiro"]},
        "passos": [
            {"fala": ["483499", "4997527"],
             "ordem": {"vars": ["bebida"], "v": {
                 "kofe": ordem("Скажите, что вы хотите кофе.", "Diga que você quer café.", [["кофе"]], ["чай*"], [["чай*"]], "1436432"),
                 "chai": ordem("Скажите, что вы хотите чай.", "Diga que você quer chá.", [["чай*"]], ["кофе"], [["кофе"]], "567181")}}},
            {"fala": ["14134211"],
             "ordem": {"vars": ["bebida", "acucar"], "v": {
                 "kofe|com": acucar("кофе", "café", True), "kofe|sem": acucar("кофе", "café", False),
                 "chai|com": acucar("чай", "chá", True), "chai|sem": acucar("чай", "chá", False)}}},
            {"fala": ["13796289"],
             "ordem": {"vars": ["pag"], "v": {
                 "cartao": ordem("Скажите, что вы заплатите картой.", "Diga que você vai pagar com cartão.", [["карт*"]], ["налич*"], [["налич*"]]),
                 "dinheiro": ordem("Скажите, что вы заплатите наличными.", "Diga que você vai pagar em dinheiro.", [["налич*"]], ["карт*"], [["карт*"]], "13183803")}}},
            {"fala": ["374869"],
             "ordem": ordem("Скажите «до свидания».", "Diga “até logo”.", [["до свидания", "пока"]], dica="396420")},
        ],
        "fim": ["396420"],
    },
    {
        "id": "rua", "n": 2, "nome": "Na rua", "papel": "uma pessoa que passa", "fundo": "rua",
        "intro": "História 2: na rua. Eu sou uma pessoa que está passando. Você está perdido e precisa achar o metrô. Primeiro você me pergunta; depois preste atenção no caminho que eu disser, porque a ordem vai pedir que você repita para onde tem de ir.",
        "sorteio": {"dir": ["direita", "esquerda", "frente"]},
        "passos": [
            {"fala": [],
             "ordem": ordem("Спросите, где метро.", "Pergunte onde fica o metrô.", [["метро", "станци*"], ["где", "куда"]], dica="4936590")},
            {"fala": {"vars": ["dir"], "v": {"direita": ["11723478"], "esquerda": ["2780777"], "frente": ["10575628"]}},
             "ordem": {"vars": ["dir"], "v": {
                 "direita": ordem("Скажите, куда вам идти.", "Diga para onde você tem de ir.", [["направо"]], ["налево", "прямо"], [["налево", "прямо"]]),
                 "esquerda": ordem("Скажите, куда вам идти.", "Diga para onde você tem de ir.", [["налево"]], ["направо", "прямо"], [["направо", "прямо"]]),
                 "frente": ordem("Скажите, куда вам идти.", "Diga para onde você tem de ir.", [["прямо"]], ["направо", "налево"], [["направо", "налево"]])}}},
            {"fala": [],
             "ordem": ordem("Скажите «спасибо».", "Diga “obrigado”.", [["спасибо"]], dica="374869")},
        ],
        "fim": ["379409"],
    },
    {
        "id": "colega", "n": 3, "nome": "Um colega novo", "papel": "um estudante que acabou de te conhecer", "fundo": "escola",
        "intro": "História 3: um colega novo. Eu sou um estudante russo que acabou de te conhecer. Vou fazer perguntas sobre você. A ordem embaixo diz o que responder; preste atenção, porque ela fala com você e a resposta é sobre você mesmo.",
        "sorteio": {"materia": ["fisica", "matematica"]},
        "passos": [
            {"fala": ["1995471"],
             "ordem": ordem("Скажите, как вас зовут.", "Diga como você se chama.", [["зовут", "я"]], dica="14140499")},
            {"fala": ["426019", "1407167"],
             "ordem": ordem("Скажите, что вы из Бразилии.", "Diga que você é do Brasil.", [["бразили*"]], dica="1501816")},
            {"fala": ["805830"],
             "ordem": ordem("Скажите, что вы учитесь.", "Diga que você estuda.", [["учусь", "да"]], ["не", "нет"], [["не", "нет"]], "4648275")},
            {"fala": ["2836256"],
             "ordem": {"vars": ["materia"], "v": {
                 "fisica": ordem("Скажите, что вы любите физику.", "Diga que você gosta de física.", [["физик*"]], ["математик*"], [["математик*"]]),
                 "matematica": ordem("Скажите, что вы любите математику.", "Diga que você gosta de matemática.", [["математик*"]], ["физик*"], [["физик*"]], "396707")}}},
            {"fala": ["1387568"],
             "ordem": ordem("Скажите «пока».", "Diga “tchau”.", [["пока", "до свидания"]], dica="1387568")},
        ],
        "fim": [],
    },
]
NAO_ENTENDI = ["1307184", "338488"]

# ------------------------------------------------------------------ conferências
usadas = set(NAO_ENTENDI)


def ids_de(x):
    if isinstance(x, list):
        return x
    if isinstance(x, dict):
        return [i for v in x["v"].values() for i in v]
    return []


def ordens_de(o):
    return list(o["v"].values()) if "vars" in o else [o]


def confere_chave(w, onde):
    w = norm(w)
    pre = w.endswith("*")
    toks = re.findall(r"[а-я]+", w)
    if not toks:
        erros.append("palavra-chave vazia em " + onde)
    for i, t in enumerate(toks):
        if not atestada(t, pre and i == len(toks) - 1):
            erros.append("palavra-chave sem apoio nas fontes: %r (%s)" % (t, onde))


for c in CENAS:
    vals = c["sorteio"]
    for p_i, p in enumerate(c["passos"]):
        onde = "%s passo %d" % (c["id"], p_i + 1)
        usadas.update(ids_de(p["fala"]))
        for bloco in (p["fala"], p["ordem"]):
            if isinstance(bloco, dict) and "vars" in bloco:
                esperadas = {"|".join(t) for t in itertools.product(*[vals[v] for v in bloco["vars"]])}
                if set(bloco["v"]) != esperadas:
                    erros.append("%s: combinações %s ≠ sorteio %s" % (onde, sorted(bloco["v"]), sorted(esperadas)))
        for o in ordens_de(p["ordem"]):
            for w in palavras(o["ru"]):
                if not atestada(w):
                    erros.append("palavra da ordem sem apoio nas fontes: %r em %r (%s)" % (w, o["ru"], onde))
            for g in o["aceita"] + o["contra"]:
                for w in g:
                    confere_chave(w, onde)
            for w in o["nao"]:
                confere_chave(w, onde)
            if o["dica"]:
                usadas.add(o["dica"])
    usadas.update(c["fim"])

frases = {}
for i in sorted(usadas, key=int):
    f = TAT.get(i)
    if not f:
        erros.append("frase %s não está em dadosRC.json" % i); continue
    if f["licenca"] not in ("CC BY 2.0 FR", "CC0 1.0"):
        erros.append("frase %s com licença %s" % (i, f["licenca"]))
    if i not in PT:
        erros.append("frase %s sem tradução do site" % i)
    if i not in EN_CHAVE or EN_CHAVE[i].lower() not in f["en"].lower():
        erros.append("frase %s: a palavra inglesa exigida (%r) não está na tradução da fonte (%r)" % (i, EN_CHAVE.get(i), f["en"]))
    frases[i] = {"ru": f["texto"], "en": f["en"], "pt": PT.get(i, ""), "autor": f["autor"], "lic": f["licenca"]}
for i in PT:
    if i not in usadas:
        erros.append("tradução sem frase usada: " + i)

if erros:
    print("\n".join("ERRO " + e for e in erros))
    sys.exit("não gravado: %d erro(s)" % len(erros))

saida = {"cenas": CENAS, "frases": frases, "naoEntendi": NAO_ENTENDI,
         "medida": {"palavrasFontes": len(PAL), "frases": len(frases)}}
js = ("/* GERADO por tools/russo/gera-conversa.py a partir de tools/russo/dadosRC.json (Tatoeba): NÃO EDITAR À MÃO.\n"
      "   Aba Conversação do russo: cenas, falas (frases do Tatoeba, literais), ordens (montadas pelo site, cada palavra\n"
      "   conferida nas fontes), palavras-chave e traduções do site. */\n"
      "window.SIM = window.SIM || {};\nSIM.RUC = " + json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(R, "assets", "sims", "russo", "conversa-dados.js"), "w", encoding="utf-8").write(js)
print("gravado: %d cenas, %d frases do Tatoeba" % (len(CENAS), len(frases)))
