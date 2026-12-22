#!/usr/bin/env python3
"""Gera assets/sims/alemao/conversa-dados.js (SIM.DEC, GERADO: não editar) para a aba Conversação do alemão.

Três cenas (na padaria, a caminho da estação de trem, um colega novo), no molde do russo (tools/russo/gera-conversa.py).
Em cada passo o personagem fala (frases do Tatoeba, literais) e embaixo aparece uma ORDEM em alemão, que o aluno tem de
cumprir respondendo em alemão. Partes sorteadas a cada vez (o pão, a bebida, o açúcar, o pagamento, a direção, a
plataforma, a matéria) fazem a ordem mudar.

O que é escrito à mão aqui, e o que o gerador confere antes de gravar (com qualquer erro, não grava nada):
  - as falas e as respostas-modelo são NÚMEROS de frases do Tatoeba (tools/alemao/dadosDC.json, licença CC BY 2.0 FR ou
    CC0); cada uma exige a palavra inglesa de EN_CHAVE na tradução inglesa da fonte;
  - as ORDENS em alemão são frases montadas pelo site (dito na tela): toda palavra delas tem de existir, nessa forma, nas
    fontes ALEMÃS do site (as frases alemãs do Tatoeba de dadosDC.json e dadosDL.json, os verbetes de dadosD.json e as
    formas das tabelas deles). O inglês das definições não conta: "bar" ou "name" em inglês não sustentariam uma ordem;
  - as palavras-chave de cada ordem: mesma conferência (com * no fim, como começo de uma palavra; algarismos valem por si);
  - a resposta-modelo (botão "dica") tem de cumprir a própria ordem, pela mesma leitura do site;
  - a tradução para o português (do site, dita na tela) de cada frase usada; frase sem tradução e tradução sem frase
    impedem a gravação;
  - cada pergunta de compreensão: a resposta certa tem de estar na tradução inglesa da fonte da fala sorteada, e a
    opção errada não.

Normalização das respostas (a mesma no site, em assets/sims/alemao/conversa.js; o gerador grava exemplos em normTeste e
o teste confere que o site dá o mesmo): minúsculas; ß → ss; ä, ö, ü → a, o, u; e também ae, oe, ue → a, o, u, para
aceitar resposta digitada sem trema ("Broetchen", "Brotchen" e "Brötchen" dão o mesmo). É regra do site, não da língua.
"""
import itertools, json, os, re, sys, unicodedata

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DE = os.path.join(R, "tools", "alemao")
erros = []

# ------------------------------------------------------------------ fontes
TAT = json.load(open(os.path.join(DE, "dadosDC.json"), encoding="utf-8"))["tatoeba"]["frases"]
DL = json.load(open(os.path.join(DE, "dadosDL.json"), encoding="utf-8"))
DD = json.load(open(os.path.join(DE, "dadosD.json"), encoding="utf-8"))["palavras"]
alemao = [f["texto"] for f in TAT.values()] + [f["de"] for f in DL["tatoeba"]["frases"]] + list(DD)
TAB = ("conj", "det", "adj", "decl", "numbox")


def junta(x, sai):
    if isinstance(x, str):
        sai.append(x)
    elif isinstance(x, list):
        for y in x:
            junta(y, sai)
    elif isinstance(x, dict):
        for k, y in x.items():
            if k not in ("titulo", "trecho", "url", "fonte"):
                junta(y, sai)


for w, v in DD.items():
    for e in v.get("entradas", []):
        for k in TAB:
            if k in e:
                junta(e[k], alemao)
        for k in ("genitivo", "plural"):
            junta(e.get(k, []), alemao)


def norm(s):
    s = unicodedata.normalize("NFC", str(s)).lower().replace("ß", "ss").replace("ẞ", "ss")
    s = s.replace("ä", "a").replace("ö", "o").replace("ü", "u")
    s = s.replace("ae", "a").replace("oe", "o").replace("ue", "u")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


PAL = set()
for t in alemao:
    PAL.update(norm(t).split())
print("palavras alemãs distintas nas fontes:", len(PAL))


def atestada(w, prefixo=False):
    if w.isdigit():
        return True
    return any(p.startswith(w) for p in PAL) if prefixo else w in PAL


def casa(n, w):
    pre = w.strip().endswith("*")
    t = norm(w.replace("*", ""))
    if not t:
        return False
    return re.search(r"(^| )" + re.escape(t) + ("" if pre else r"( |$)"), n) is not None


def grupos(n, gs):
    return bool(gs) and all(any(casa(n, w) for w in g) for g in gs)


def avalia(o, txt):
    n = norm(txt)
    if not n:
        return "nada"
    if grupos(n, o["aceita"]) and not any(casa(n, w) for w in o["nao"]):
        return "ok"
    if any(grupos(n, [g]) for g in o["contra"]):
        return "contra"
    return "nada"

# ------------------------------------------------------------------ frases do Tatoeba usadas: tradução do site + palavra inglesa exigida
PT = {
    "382123": "Bom dia!", "5523411": "O que vai ser? (O que deseja?)",
    "1080150": "Café ou chá?", "13796284": "Cartão ou dinheiro?",
    "3550269": "O café está quente.", "465298": "O café está frio.", "782019": "O chá está quente.", "8320531": "O chá está frio.",
    "352999": "Hoje está frio.", "352998": "Hoje está calor.",
    "409153": "Até mais!",
    "12511889": "Eu quero um pretzel.", "2287668": "Eu tomo chá sem açúcar.", "406342": "No cartão, por favor.", "1048918": "Pago em dinheiro.",
    "397489": "Obrigado!",
    "676082": "Boa tarde!", "544538": "Onde fica a estação de trem?",
    "4659672": "Vire à direita!", "8598389": "Para a esquerda!", "843676": "Vá em frente.",
    "910445": "A estação não fica longe daqui.", "5581328": "É longe daqui.",
    "9207486": "Em que plataforma é?",
    "8060493": "O seu trem sai da plataforma 3.", "3420886": "O trem chega na plataforma 5.", "3865615": "O seu trem sai da plataforma dez.",
    "2161786": "De nada!",
    "380701": "Oi!", "451378": "Como você se chama?", "14109564": "Eu me chamo Lily.",
    "4943003": "Muito prazer.", "378034": "De onde você é?", "511873": "Eu sou do Brasil.",
    "10032171": "Eu sou de Berlim.", "6626057": "Você vai à escola?", "708626": "Eu vou à escola.",
    "1847971": "O que você gosta de fazer?", "2232522": "Eu gosto de matemática.",
    "596596": "Eu gosto de ouvir música, principalmente jazz.", "594899": "Eu gosto de jogar futebol.", "6644214": "Eu gosto de ler livros.",
    "647453": "Tchau!",
    "403056": "Como? (Pode repetir?)", "455404": "Não entendo.",
}
EN_CHAVE = {
    "382123": "morning", "5523411": "like", "1080150": "tea", "13796284": "card",
    "3550269": "coffee", "465298": "coffee", "782019": "tea", "8320531": "tea", "352999": "today", "352998": "today",
    "409153": "See you", "12511889": "pretzel", "2287668": "without sugar", "406342": "Charge", "1048918": "cash",
    "397489": "Thank", "676082": "Good", "544538": "station", "4659672": "right", "8598389": "left", "843676": "straight",
    "910445": "station", "5581328": "far", "9207486": "platform", "8060493": "Platform 3", "3420886": "platform number 5",
    "3865615": "Platform 10", "2161786": "welcome", "380701": "Hello", "451378": "name", "14109564": "name",
    "4943003": "Nice", "378034": "Where", "511873": "Brazil", "10032171": "Berlin", "6626057": "school", "708626": "school",
    "1847971": "like", "2232522": "maths", "596596": "music", "594899": "soccer", "6644214": "read", "647453": "Goodbye",
    "403056": "pardon", "455404": "understand",
}

# ------------------------------------------------------------------ ordens (montadas pelo site) e tradução
def ordem(de, pt, aceita, nao=None, contra=None, dica=None):
    return {"de": de, "pt": pt, "aceita": aceita, "nao": nao or [], "contra": contra or [], "dica": dica}


def V(vars_, **v):
    return {"vars": vars_, "v": {k.replace("__", "|"): n for k, n in v.items()}}


BEB = {"kaffee": ("Kaffee", "café"), "tee": ("Tee", "chá")}


def bebida(b, z):
    nome, pt = BEB[b]
    outra = "tee" if b == "kaffee" else "kaffee"
    dica = "2287668" if (b, z) == ("tee", "ohne") else None
    return ordem("Sagen Sie, dass Sie %s %s Zucker möchten." % (nome, z), "Diga que você quer %s %s açúcar." % (pt, "com" if z == "mit" else "sem"),
                 [[b], [z]], [outra, "ohne" if z == "mit" else "mit"], [[outra], ["ohne" if z == "mit" else "mit"]], dica)


def direcao(d):
    todas = ["rechts", "links", "geradeaus"]
    outras = [x for x in todas if x != d]
    return ordem("Sagen Sie, wohin Sie gehen müssen.", "Diga para onde você tem de ir.", [[d]], outras, [outras])


CENAS = [
    {
        "id": "baeckerei", "n": 1, "nome": "Na padaria", "papel": "a pessoa do balcão", "fundo": "backerei",
        "intro": "História 1: na padaria. Eu sou a pessoa do balcão. Vou te perguntar, em alemão, o que você quer. Embaixo da tela aparece uma ordem, também em alemão: obedeça a ordem respondendo em alemão, falando ou digitando. Preste atenção no que eu comentar, porque no fim eu faço umas perguntas para ver se você entendeu.",
        "sorteio": {"pao": ["brezel", "broetchen"], "bebida": ["kaffee", "tee"], "zucker": ["mit", "ohne"], "pag": ["karte", "bar"], "temp": ["quente", "frio"], "dia": ["frio", "calor"]},
        "passos": [
            {"fala": ["382123", "5523411"],
             "ordem": {"vars": ["pao"], "v": {
                 "brezel": ordem("Sagen Sie, dass Sie eine Brezel möchten.", "Diga que você quer um pretzel.", [["brezel*"]], ["brötchen*"], [["brötchen*"]], "12511889"),
                 "broetchen": ordem("Sagen Sie, dass Sie ein Brötchen möchten.", "Diga que você quer um pãozinho.", [["brötchen*"]], ["brezel*"], [["brezel*"]])}}},
            {"fala": ["1080150"],
             "ordem": {"vars": ["bebida", "zucker"], "v": {b + "|" + z: bebida(b, z) for b in BEB for z in ("mit", "ohne")}}},
            {"fala": ["13796284"],
             "ordem": {"vars": ["pag"], "v": {
                 "karte": ordem("Sagen Sie, dass Sie mit Karte bezahlen.", "Diga que você vai pagar com cartão.", [["karte*"]], ["bar", "bares"], [["bar", "bares"]], "406342"),
                 "bar": ordem("Sagen Sie, dass Sie bar bezahlen.", "Diga que você vai pagar em dinheiro.", [["bar", "bares"]], ["karte*"], [["karte*"]], "1048918")}}},
            {"fala": [V(["bebida", "temp"], kaffee__quente="3550269", kaffee__frio="465298", tee__quente="782019", tee__frio="8320531"),
                      V(["dia"], frio="352999", calor="352998")],
             "ordem": ordem("Sagen Sie „danke“.", "Diga “obrigado”.", [["danke", "dank"]], dica="397489")},
        ],
        "fim": ["409153"],
        "perguntas": [
            {"q": "A bebida que te deram estava quente ou fria?", "var": "temp", "ops": [["quente", "Quente", "hot"], ["frio", "Fria", "cold"]]},
            {"q": "Segundo a pessoa do balcão, hoje está frio ou calor?", "var": "dia", "ops": [["frio", "Frio", "cold"], ["calor", "Calor", "hot"]]},
        ],
    },
    {
        "id": "bahnhof", "n": 2, "nome": "A caminho da estação", "papel": "uma pessoa que passa", "fundo": "bahnhof",
        "intro": "História 2: a caminho da estação de trem. Eu sou uma pessoa que está passando. Você precisa achar a estação e depois saber de que plataforma sai o seu trem. Preste atenção no caminho e no número que eu disser: no fim eu faço perguntas sobre isso.",
        "sorteio": {"dir": ["rechts", "links", "geradeaus"], "dist": ["perto", "longe"], "gleis": ["3", "5", "10"]},
        "passos": [
            {"fala": ["676082"],
             "ordem": ordem("Fragen Sie, wo der Bahnhof ist.", "Pergunte onde fica a estação de trem.", [["bahnhof"], ["wo"]], dica="544538")},
            {"fala": [V(["dir"], rechts="4659672", links="8598389", geradeaus="843676"), V(["dist"], perto="910445", longe="5581328")],
             "ordem": {"vars": ["dir"], "v": {d: direcao(d) for d in ("rechts", "links", "geradeaus")}}},
            {"fala": [],
             "ordem": ordem("Fragen Sie, an welchem Gleis der Zug ist.", "Pergunte em que plataforma está o trem.", [["gleis"], ["welch*", "wo"]], dica="9207486")},
            {"fala": [V(["gleis"], **{"3": "8060493", "5": "3420886", "10": "3865615"})],
             "ordem": ordem("Sagen Sie „danke“.", "Diga “obrigado”.", [["danke", "dank"]], dica="397489")},
        ],
        "fim": ["2161786"],
        "perguntas": [
            {"q": "A estação fica perto ou longe?", "var": "dist", "ops": [["perto", "Perto", "not far"], ["longe", "Longe", "It's far"]]},
            {"q": "De que plataforma é o trem?", "var": "gleis", "ops": [["3", "Plataforma 3", "3"], ["5", "Plataforma 5", "5"], ["10", "Plataforma 10", "10"]]},
        ],
    },
    {
        "id": "kollege", "n": 3, "nome": "Um colega novo", "papel": "um estudante que acabou de te conhecer", "fundo": "schule",
        "intro": "História 3: um colega novo. Eu sou um estudante alemão que acabou de te conhecer. Vou fazer perguntas sobre você e contar um pouco de mim. A ordem embaixo diz o que responder: ela fala com você, e a resposta é sobre você mesmo. No fim eu pergunto o que você entendeu de mim.",
        "sorteio": {"materia": ["physik", "mathe"], "gosto": ["musica", "futebol", "ler"]},
        "passos": [
            {"fala": ["380701", "451378"],
             "ordem": ordem("Sagen Sie, wie Sie heißen.", "Diga como você se chama.", [["heisse", "heiße", "ich bin", "name"]], dica="14109564")},
            {"fala": ["4943003", "378034"],
             "ordem": ordem("Sagen Sie, dass Sie aus Brasilien kommen.", "Diga que você é do Brasil.", [["brasilien"]], dica="511873")},
            {"fala": ["10032171", "6626057"],
             "ordem": ordem("Sagen Sie, dass Sie zur Schule gehen.", "Diga que você vai à escola.", [["schule", "schüler*", "ja"]], ["nicht", "nein"], [["nicht", "nein"]], "708626")},
            {"fala": ["1847971"],
             "ordem": {"vars": ["materia"], "v": {
                 "physik": ordem("Sagen Sie, dass Sie Physik mögen.", "Diga que você gosta de física.", [["physik"]], ["mathe*"], [["mathe*"]]),
                 "mathe": ordem("Sagen Sie, dass Sie Mathematik mögen.", "Diga que você gosta de matemática.", [["mathe*"]], ["physik"], [["physik"]], "2232522")}}},
            {"fala": [V(["gosto"], musica="596596", futebol="594899", ler="6644214")],
             "ordem": ordem("Sagen Sie „tschüss“.", "Diga “tchau”.", [["tschüss", "auf wiedersehen"]], dica="647453")},
        ],
        "fim": ["647453"],
        "perguntas": [
            {"q": "De onde o colega é?", "var": None, "certa": "berlim", "ops": [["berlim", "De Berlim", "Berlin"], ["brasil", "Do Brasil", None], ["viena", "De Viena", None]]},
            {"q": "Do que o colega gosta?", "var": "gosto", "ops": [["musica", "De música", "music"], ["futebol", "De futebol", "soccer"], ["ler", "De ler", "read"]]},
        ],
    },
]
NAO_ENTENDI = ["403056", "455404"]

# ------------------------------------------------------------------ conferências
usadas = set(NAO_ENTENDI)


def ids_parte(pt):
    return [pt] if isinstance(pt, str) else list(pt["v"].values())


def ordens_de(o):
    return list(o["v"].values()) if "vars" in o else [o]


def confere_chave(w, onde):
    pre = w.strip().endswith("*")
    toks = norm(w.replace("*", "")).split()
    if not toks:
        erros.append("palavra-chave vazia em " + onde)
    for i, t in enumerate(toks):
        if not atestada(t, pre and i == len(toks) - 1):
            erros.append("palavra-chave sem apoio nas fontes alemãs: %r (%s)" % (t, onde))


def combina(vals, vars_, onde, bloco):
    esperadas = {"|".join(t) for t in itertools.product(*[vals[v] for v in vars_])}
    if set(bloco["v"]) != esperadas:
        erros.append("%s: combinações %s ≠ sorteio %s" % (onde, sorted(bloco["v"]), sorted(esperadas)))


for c in CENAS:
    vals = c["sorteio"]
    todas_partes = []
    for p_i, p in enumerate(c["passos"]):
        onde = "%s passo %d" % (c["id"], p_i + 1)
        for pt in p["fala"]:
            usadas.update(ids_parte(pt)); todas_partes.append(pt)
            if isinstance(pt, dict):
                combina(vals, pt["vars"], onde, pt)
        if "vars" in p["ordem"]:
            combina(vals, p["ordem"]["vars"], onde, p["ordem"])
        for o in ordens_de(p["ordem"]):
            for w in norm(o["de"]).split():
                if not atestada(w):
                    erros.append("palavra da ordem sem apoio nas fontes alemãs: %r em %r (%s)" % (w, o["de"], onde))
            for g in o["aceita"] + o["contra"]:
                for w in g:
                    confere_chave(w, onde)
            for w in o["nao"]:
                confere_chave(w, onde)
            if o["dica"]:
                usadas.add(o["dica"])
                t = (TAT.get(o["dica"]) or {}).get("texto", "")
                if avalia(o, t) != "ok":
                    erros.append("%s: a resposta-modelo %s (%r) não cumpre a ordem %r" % (onde, o["dica"], t, o["de"]))
    for pt in c["fim"]:
        usadas.update(ids_parte(pt)); todas_partes.append(pt)
    for q in c["perguntas"]:
        onde = "%s pergunta %r" % (c["id"], q["q"])
        if q["var"]:
            if [o[0] for o in q["ops"]] != vals.get(q["var"]):
                erros.append(onde + ": as opções não são os valores do sorteio")
            ligadas = [pt for pt in todas_partes if isinstance(pt, dict) and q["var"] in pt["vars"]]
            if not ligadas:
                erros.append(onde + ": nenhuma fala depende do sorteio desta pergunta")
            for pt in ligadas:
                for combo, n in pt["v"].items():
                    val = combo.split("|")[pt["vars"].index(q["var"])]
                    kw = next(o[2] for o in q["ops"] if o[0] == val)
                    en = (TAT.get(n) or {}).get("en", "")
                    if not re.search(r"\b" + re.escape(kw.lower()) + r"\b", en.lower()):
                        erros.append("%s: a fala %s (%r) não diz %r" % (onde, n, en, kw))
                    for o in q["ops"]:
                        if o[0] != val and o[2] and re.search(r"\b" + re.escape(o[2].lower()) + r"\b", en.lower()):
                            erros.append("%s: a fala %s diz também a opção errada %r" % (onde, n, o[2]))
        else:
            certa = next((o for o in q["ops"] if o[0] == q.get("certa")), None)
            fixas = [pt for pt in todas_partes if isinstance(pt, str)]
            if not certa or not any(certa[2].lower() in (TAT.get(n) or {}).get("en", "").lower() for n in fixas):
                erros.append(onde + ": a resposta certa não aparece em nenhuma fala fixa do personagem")
            for o in q["ops"]:
                if o is not certa and o[2]:
                    erros.append(onde + ": opção errada com palavra exigida")

# letreiros dos cenários (desenho do site): toda palavra tem de existir nas fontes alemãs
PLACAS = {"baeckerei": "BÄCKEREI", "kaffee": "KAFFEE", "bahnhof": "BAHNHOF", "gleis": "GLEIS", "schule": "SCHULE"}
for k, t in PLACAS.items():
    for w in norm(t).split():
        if not atestada(w):
            erros.append("letreiro sem apoio nas fontes alemãs: %r (%s)" % (w, k))

frases = {}
for i in sorted(usadas, key=int):
    f = TAT.get(i)
    if not f:
        erros.append("frase %s não está em dadosDC.json" % i); continue
    if f["licenca"] not in ("CC BY 2.0 FR", "CC0 1.0"):
        erros.append("frase %s com licença %s" % (i, f["licenca"]))
    if i not in PT:
        erros.append("frase %s sem tradução do site" % i)
    if i not in EN_CHAVE or EN_CHAVE[i].lower() not in f["en"].lower():
        erros.append("frase %s: a palavra inglesa exigida (%r) não está na tradução da fonte (%r)" % (i, EN_CHAVE.get(i), f["en"]))
    frases[i] = {"de": f["texto"], "en": f["en"], "pt": PT.get(i, ""), "autor": f["autor"], "lic": f["licenca"]}
for i in PT:
    if i not in usadas:
        erros.append("tradução sem frase usada: " + i)

NORM_TESTE = {t: norm(t) for t in ["Brötchen", "Broetchen", "Brotchen", "Tschüß!", "Ich heiße Lucas.", "Straße", "MIT KARTE, bitte", "Gleis 10"]}

if erros:
    print("\n".join("ERRO " + e for e in erros))
    sys.exit("não gravado: %d erro(s)" % len(erros))

saida = {"cenas": CENAS, "frases": frases, "placas": PLACAS, "naoEntendi": NAO_ENTENDI, "normTeste": NORM_TESTE,
         "medida": {"palavrasFontes": len(PAL), "frases": len(frases)}}
js = ("/* GERADO por tools/alemao/gera-conversa.py a partir de tools/alemao/dadosDC.json (Tatoeba): NÃO EDITAR À MÃO.\n"
      "   Aba Conversação do alemão: cenas, falas (frases do Tatoeba, literais), ordens (montadas pelo site, cada palavra\n"
      "   conferida nas fontes alemãs), palavras-chave e traduções do site. */\n"
      "window.SIM = window.SIM || {};\nSIM.DEC = " + json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(R, "assets", "sims", "alemao", "conversa-dados.js"), "w", encoding="utf-8").write(js)
print("gravado: %d cenas, %d frases do Tatoeba" % (len(CENAS), len(frases)))
