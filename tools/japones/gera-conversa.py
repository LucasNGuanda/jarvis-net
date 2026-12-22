#!/usr/bin/env python3
"""Gera assets/sims/japones/conversa-dados.js (SIM.JAC, GERADO: não editar) para a aba Conversação do japonês.

Três cenas (café, na estação, um colega novo na escola), no mesmo molde do russo (tools/russo/gera-conversa.py). Em cada
passo o personagem fala (frases do Tatoeba, literais, com a furigana revisada da fonte) e embaixo aparece uma ORDEM em
japonês, que o aluno tem de cumprir respondendo em japonês. Partes sorteadas a cada vez mudam a ordem.

O que é escrito à mão aqui, e o que o gerador confere antes de gravar (com qualquer erro, não grava nada):
  - as falas e as respostas-modelo são NÚMEROS de frases do Tatoeba (tools/japones/dadosJC.json e as da aba Leitura em
    dadosJA.json; licença CC BY 2.0 FR ou CC0, furigana revisada); cada uma exige a palavra inglesa de EN_CHAVE na
    tradução inglesa da fonte;
  - as ORDENS em japonês são frases montadas pelo site (dito na tela), escritas em pedaços separados por espaço, com a
    furigana no jeito do Tatoeba ([言|い]って); cada pedaço tem de aparecer, igual e com a mesma leitura, dentro de
    alguma frase das fontes;
  - as palavras-chave de cada ordem: cada uma, depois da normalização (abaixo), tem de aparecer dentro de algum texto das
    fontes (frase do Tatoeba, a mesma frase lida em kana, ou qualquer texto japonês de dadosJA.json);
  - os letreiros dos cenários: cada um tem de aparecer dentro de uma frase do Tatoeba;
  - a tradução para o português (do site, dita na tela) de cada frase usada; frase sem tradução e tradução sem frase
    impedem a gravação.

Normalização das respostas (a mesma no site, em assets/sims/japones/conversa.js; o gerador grava exemplos em
normTeste e o teste confere que o site dá o mesmo): letras latinas (rōmaji) viram hiragana pela tabela do kana do site
(SIM.JA.KANA); katakana vira hiragana; ゐ ゑ を ぢ づ viram い え お じ ず; o traço de vogal longa (ー) e a vogal que só
alonga a anterior (a mesma vogal, ou う depois de o, ou い depois de e) saem; o resto que não é kana nem kanji sai.
Assim コーヒー, こうひい, koohii, kōhī e kohi dão o mesmo texto. É uma regra do site, para aceitar resposta digitada
sem os sinais de vogal longa; ela não é regra da língua.
"""
import itertools, json, os, re, sys, unicodedata

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JA = os.path.join(R, "tools", "japones")
erros = []

# ------------------------------------------------------------------ fontes
TAT = dict(json.load(open(os.path.join(JA, "dadosJC.json"), encoding="utf-8"))["tatoeba"]["frases"])
DJA = json.load(open(os.path.join(JA, "dadosJA.json"), encoding="utf-8"))
for f in DJA["tatoeba"]["frases"]:
    TAT.setdefault(str(f["id"]), dict(f, id=str(f["id"])))
s = open(os.path.join(R, "assets", "sims", "japones", "dados.js"), encoding="utf-8").read()
KANA = json.loads(s[s.index("window.SIM.JA = ") + len("window.SIM.JA = "):s.rindex("}") + 1])["KANA"]

# ------------------------------------------------------------------ normalização (igual à do site)
HIRA = lambda c: 0x3041 <= ord(c) <= 0x3096
KANJI = lambda c: 0x4E00 <= ord(c) <= 0x9FFF or c in "々〆"
ROM = {}
for x in KANA:
    ROM.setdefault(x["r"], x["h"])
VOG = {}
for x in KANA:
    if len(x["h"]) == 1 and x["r"] and x["r"][-1] in "aiueo":
        VOG.setdefault(x["h"], x["r"][-1])
VOG.update({"ゃ": "a", "ゅ": "u", "ょ": "o"})
TROCA = {"ゐ": "い", "ゑ": "え", "を": "お", "ぢ": "じ", "づ": "ず"}
MACRON = {"ā": "aa", "ī": "ii", "ū": "uu", "ē": "ee", "ō": "ou", "â": "aa", "î": "ii", "û": "uu", "ê": "ee", "ô": "ou"}
CHAVES_ROM = sorted(ROM, key=len, reverse=True)


def romaji(t):
    """letras latinas → hiragana (tabela do kana do site); o que não casa fica de fora."""
    t = "".join(MACRON.get(c, c) for c in t)
    out, i = [], 0
    while i < len(t):
        c = t[i]
        if not ("a" <= c <= "z"):
            out.append(c); i += 1; continue
        if c == "n" and (i + 1 == len(t) or t[i + 1] == "'" or t[i + 1] not in "aiueoy"):
            out.append("ん"); i += 2 if (i + 1 < len(t) and t[i + 1] == "'") else 1; continue
        if i + 1 < len(t) and t[i + 1] == c and c not in "aiueon":
            out.append("っ"); i += 1; continue
        if c == "t" and t[i + 1:i + 3] == "ch":
            out.append("っ"); i += 1; continue
        for k in CHAVES_ROM:
            if t.startswith(k, i):
                out.append(ROM[k]); i += len(k); break
        else:
            i += 1
    return "".join(out)


def norm(t):
    t = unicodedata.normalize("NFKC", str(t or "")).lower().replace("-", "ー")
    t = romaji(t)
    t = "".join(chr(ord(c) - 0x60) if 0x30A1 <= ord(c) <= 0x30F6 else c for c in t)
    t = "".join(TROCA.get(c, c) for c in t)
    out = []
    for c in t:
        if c == "ー":
            continue
        if not (HIRA(c) or KANJI(c)):
            continue
        if c in "あいうえお" and out:
            v = VOG.get(out[-1])
            if v and (v == VOG[c] or (v == "o" and c == "う") or (v == "e" and c == "い")):
                continue
        out.append(c)
    return "".join(out)


def kana_de(f):
    return "".join(r if r else b for b, r in f["seg"])


CORPUS = set()
for f in TAT.values():
    CORPUS.add(norm(f["jp"])); CORPUS.add(norm(kana_de(f)))
def _junta(o):
    if isinstance(o, str):
        if re.search(r"[\u3040-\u30ff\u4e00-\u9fff]", o):
            CORPUS.add(norm(o))
    elif isinstance(o, dict):
        for v in o.values(): _junta(v)
    elif isinstance(o, list):
        for v in o: _junta(v)
_junta({k: v for k, v in DJA.items() if k != "tatoeba"})
CORPUS = [c for c in CORPUS if c]
print("textos japoneses nas fontes:", len(CORPUS))


def atestada(w):
    n = norm(w)
    return bool(n) and any(n in c for c in CORPUS)


# unidades de uma frase: kanji com leitura = uma unidade; kana = uma unidade por letra
def unidades(seg):
    u = []
    for b, r in seg:
        if r:
            u.append((b, r))
        else:
            u.extend((c, None) for c in b)
    return u


UNI = {i: unidades(f["seg"]) for i, f in TAT.items()}


def furi_peca(p):
    """'[言|い]ってください' → [['言', 'い'], ['ってください', None]]; '[紅茶|こう|ちゃ]' → [['紅', 'こう'], ['茶', 'ちゃ']]
    (o mesmo jeito do Tatoeba e de tools/japones/monta-conversa.py)"""
    seg, pos = [], 0
    for m in re.finditer(r"\[([^\]]*)\]", p):
        if m.start() > pos:
            seg.append([p[pos:m.start()], None])
        a = m.group(1).split("|"); base, rs = a[0], a[1:]
        if len(rs) == 1:
            seg.append([base, rs[0]])
        elif len(rs) == len(base):
            seg.extend([ch, r] for ch, r in zip(base, rs))
        else:
            erros.append("furigana mal escrita: " + p)
        pos = m.end()
    if pos < len(p):
        seg.append([p[pos:], None])
    return seg


def peca_atestada(seg):
    u = unidades(seg); n = len(u)
    for i, us in UNI.items():
        for k in range(len(us) - n + 1):
            if us[k:k + n] == u:
                return i
    return None

# ------------------------------------------------------------------ frases do Tatoeba usadas: tradução do site + palavra inglesa exigida
PT = {
    "338114": "Bem-vindo! (o que se diz ao cliente que entra)",
    "10878985": "Café? Ou chá?",
    "1401168": "Vai querer açúcar e leite?",
    "8729181": "Quer açúcar no chá?",
    "3486249": "Como vai pagar?",
    "11041816": "Está frio, né?", "8971861": "Está calor, né?",
    "12412346": "Amanhã vai fazer sol.", "125089": "A previsão do tempo diz que amanhã vai chover.",
    "76406": "Volte sempre.",
    "224884": "Um café, por favor.", "8576120": "Um chá, por favor.",
    "11224335": "Um cubinho de açúcar, por favor.", "1754451": "Não preciso.",
    "226474": "No cartão, por favor.", "13183806": "Vou pagar em dinheiro.",
    "9559301": "Obrigado.",
    "188894": "Onde fica a estação?",
    "2349244": "Vire à direita, por favor.", "13152284": "Vire à esquerda, por favor.", "195365": "Vá reto.",
    "188897": "A estação é logo ali.", "9689406": "A estação é bem longe.",
    "408295": "De nada.",
    "9699149": "Muito prazer.", "226572": "Qual é o seu nome?",
    "201303": "Muito prazer (conto com você).", "5323": "De onde você é?",
    "156833": "Eu sou de Saitama.", "13172383": "Você é estudante?",
    "83297": "De que matéria você gosta?",
    "13254283": "Eu gosto de música.", "10883885": "Eu gosto de ler.", "10194978": "Eu gosto de estudar.",
    "941192": "Então, até mais.",
    "80774": "Meu nome é Ichiro Tanaka.", "7496921": "Eu sou brasileiro.", "10756859": "Sou estudante.",
    "360557": "Até mais!",
    "143578": "Eu sou bom em matemática.",
}
EN_CHAVE = {
    "338114": "Welcome", "10878985": "Coffee or tea", "1401168": "sugar", "8729181": "sugar", "3486249": "pay",
    "11041816": "cold", "8971861": "hot", "12412346": "sunny tomorrow", "125089": "rain tomorrow", "76406": "come again",
    "224884": "coffee", "8576120": "Tea", "11224335": "sugar", "1754451": "don't need", "226474": "Charge",
    "13183806": "cash", "9559301": "Thank", "188894": "station", "2349244": "right", "13152284": "left",
    "195365": "straight", "188897": "nearby", "9689406": "far", "408295": "welcome", "9699149": "meet you",
    "226572": "name", "201303": "Pleased", "5323": "Where are you from", "156833": "Saitama", "13172383": "student",
    "83297": "subjects", "13254283": "music", "10883885": "reading", "10194978": "study", "941192": "see you",
    "80774": "name", "7496921": "Brazilian", "10756859": "student", "360557": "see you", "143578": "math",
}

# ------------------------------------------------------------------ ordens (montadas pelo site) e tradução
def ordem(ja, pt, aceita, nao=None, contra=None, dica=None):
    pecas = ja.split()
    seg = []
    for p in pecas:
        sp = furi_peca(p)
        if peca_atestada(sp) is None:
            erros.append("pedaço da ordem sem apoio nas fontes: %r em %r" % (p, ja))
        seg.extend(sp)
    return {"ja": "".join(b for b, r in seg), "seg": seg, "pt": pt, "aceita": aceita, "nao": nao or [], "contra": contra or [], "dica": dica}


def V(vars_, **v):
    return {"vars": vars_, "v": {k.replace("__", "|"): n for k, n in v.items()}}


DIZ = "と [言|い]ってください 。"
NEG_ACUCAR = ["いらない", "いりません", "なし", "無し", "抜き", "いいえ", "ブラック", "結構"]
SIM_ACUCAR = ["砂糖", "さとう", "お願い"]
DIRS = {"direita": ["右", "みぎ"], "esquerda": ["左", "ひだり"], "frente": ["まっすぐ"]}


def dir_ordem(d):
    outros = [w for k, ws in DIRS.items() if k != d for w in ws]
    return ordem("どっち に [行|い]く か [言|い]ってください 。", "Diga para onde você tem de ir.", [DIRS[d]], outros, [outros])


CENAS = [
    {
        "id": "cafe", "n": 1, "nome": "No café", "papel": "o atendente", "fundo": "kissa",
        "intro": "História 1: no café. Eu sou o atendente. Vou te perguntar, em japonês, o que você quer. Embaixo da tela aparece uma ordem, também em japonês: obedeça a ordem respondendo em japonês, falando ou digitando (pode digitar em rōmaji, que o site passa para kana). Preste atenção no que eu comentar, porque no fim eu faço umas perguntas para ver se você entendeu.",
        "sorteio": {"bebida": ["kofe", "cha"], "acucar": ["com", "sem"], "pag": ["cartao", "dinheiro"], "dia": ["frio", "calor"], "amanha": ["sol", "chuva"]},
        "passos": [
            {"fala": ["338114", "10878985"],
             "ordem": {"vars": ["bebida"], "v": {
                 "kofe": ordem("コーヒー が ほしい " + DIZ, "Diga que você quer café.", [["コーヒー"]], ["紅茶", "こうちゃ"], [["紅茶", "こうちゃ"]], "224884"),
                 "cha": ordem("[紅茶|こう|ちゃ] が ほしい " + DIZ, "Diga que você quer chá.", [["紅茶", "こうちゃ", "お茶"]], ["コーヒー"], [["コーヒー"]], "8576120")}}},
            {"fala": [V(["bebida"], kofe="1401168", cha="8729181")],
             "ordem": {"vars": ["acucar"], "v": {
                 "com": ordem("[砂糖|さ|とう] を [入|い]れて ほしい " + DIZ, "Diga que você quer açúcar.", [SIM_ACUCAR], NEG_ACUCAR, [NEG_ACUCAR], "11224335"),
                 "sem": ordem("[砂糖|さ|とう] は いらない " + DIZ, "Diga que você não quer açúcar.", [NEG_ACUCAR], [], [SIM_ACUCAR], "1754451")}}},
            {"fala": ["3486249"],
             "ordem": {"vars": ["pag"], "v": {
                 "cartao": ordem("カード で [払|はら]う " + DIZ, "Diga que você vai pagar com cartão.", [["カード"]], ["現金", "げんきん"], [["現金", "げんきん"]], "226474"),
                 "dinheiro": ordem("[現金|げん|きん] で [払|はら]う " + DIZ, "Diga que você vai pagar em dinheiro.", [["現金", "げんきん"]], ["カード"], [["カード"]], "13183806")}}},
            {"fala": [V(["dia"], frio="11041816", calor="8971861"), V(["amanha"], sol="12412346", chuva="125089")],
             "ordem": ordem("ありがとう " + DIZ, "Diga “obrigado”.", [["ありがとう", "有難う", "どうも"]], dica="9559301")},
        ],
        "fim": ["76406"],
        "perguntas": [
            {"q": "Segundo o atendente, hoje está frio ou calor?", "var": "dia", "ops": [["frio", "Frio", "cold"], ["calor", "Calor", "hot"]]},
            {"q": "E amanhã, segundo ele, vai fazer sol ou chover?", "var": "amanha", "ops": [["sol", "Sol", "sunny"], ["chuva", "Chuva", "rain"]]},
        ],
    },
    {
        "id": "estacao", "n": 2, "nome": "Na estação", "papel": "uma pessoa que passa", "fundo": "eki",
        "intro": "História 2: perto da estação. Eu sou uma pessoa que está passando. Você está perdido e precisa achar a estação de trem. Primeiro você me pergunta; depois preste atenção no caminho que eu disser, porque a ordem vai pedir que você repita para onde tem de ir. No fim, umas perguntas sobre o que eu falei.",
        "sorteio": {"dir": ["direita", "esquerda", "frente"], "dist": ["perto", "longe"]},
        "passos": [
            {"fala": [],
             "ordem": ordem("[駅|えき] は どこ か [聞|き]いてください 。", "Pergunte onde fica a estação.", [["駅", "えき"], ["どこ"]], dica="188894")},
            {"fala": [V(["dir"], direita="2349244", esquerda="13152284", frente="195365"), V(["dist"], perto="188897", longe="9689406")],
             "ordem": {"vars": ["dir"], "v": {d: dir_ordem(d) for d in DIRS}}},
            {"fala": [],
             "ordem": ordem("ありがとう " + DIZ, "Diga “obrigado”.", [["ありがとう", "有難う", "どうも"]], dica="9559301")},
        ],
        "fim": ["408295"],
        "perguntas": [
            {"q": "A estação fica perto ou longe?", "var": "dist", "ops": [["perto", "Perto", "nearby"], ["longe", "Longe", "far"]]},
        ],
    },
    {
        "id": "colega", "n": 3, "nome": "Um colega novo", "papel": "um estudante que acabou de te conhecer", "fundo": "gakko",
        "intro": "História 3: um colega novo na escola. Eu sou um estudante japonês que acabou de te conhecer no intercâmbio. Vou fazer perguntas sobre você e contar um pouco de mim. A ordem embaixo diz o que responder: ela fala com você, e a resposta é sobre você mesmo. No fim eu pergunto o que você entendeu de mim.",
        "sorteio": {"materia": ["fisica", "matematica"], "gosto": ["musica", "ler", "estudar"]},
        "passos": [
            {"fala": ["9699149", "226572"],
             "ordem": ordem("[名前|な|まえ] を [言|い]ってください 。", "Diga o seu nome.", [["です", "名前", "なまえ", "私", "わたし", "僕", "ぼく"]], dica="80774")},
            {"fala": ["201303", "5323"],
             "ordem": ordem("ブラジル から [来|き]た " + DIZ, "Diga que você veio do Brasil.", [["ブラジル"]], dica="7496921")},
            {"fala": ["156833", "13172383"],
             "ordem": ordem("[学生|がく|せい] だ " + DIZ, "Diga que você é estudante.", [["学生", "がくせい", "はい"]], ["じゃない", "ではない", "じゃありません", "ではありません", "いいえ"], [["じゃない", "ではない", "じゃありません", "ではありません", "いいえ"]], "10756859")},
            {"fala": ["83297"],
             "ordem": {"vars": ["materia"], "v": {
                 "fisica": ordem("[物理|ぶつ|り] が [好|す]き だ " + DIZ, "Diga que você gosta de física.", [["物理", "ぶつり"]], ["数学", "すうがく"], [["数学", "すうがく"]]),
                 "matematica": ordem("[数学|すう|がく] が [好|す]き だ " + DIZ, "Diga que você gosta de matemática.", [["数学", "すうがく"]], ["物理", "ぶつり"], [["物理", "ぶつり"]], "143578")}}},
            {"fala": [V(["gosto"], musica="13254283", ler="10883885", estudar="10194978")],
             "ordem": ordem("またね " + DIZ, "Diga “até mais”.", [["またね", "さようなら", "さよなら", "じゃあね"]], dica="360557")},
        ],
        "fim": ["941192"],
        "perguntas": [
            {"q": "De onde o colega é?", "var": None, "certa": "saitama", "ops": [["saitama", "De Saitama", "Saitama"], ["brasil", "Do Brasil", None], ["moscou", "De Moscou", None]]},
            {"q": "Do que o colega gosta?", "var": "gosto", "ops": [["musica", "De música", "music"], ["ler", "De ler", "reading"], ["estudar", "De estudar", "study"]]},
        ],
    },
]
# o "não entendi" do personagem: もう一度言ってください。 (Once more, please.) e はっきり言ってください。 (Give it to me straight.)
NAO_FONTE = {"n1": "4562480", "n2": "197982"}
PT.update({"4562480": "Pode repetir, por favor?", "197982": "Fale com mais clareza, por favor."})
EN_CHAVE.update({"4562480": "Once more", "197982": "straight"})
NAO_ENTENDI = [NAO_FONTE["n1"], NAO_FONTE["n2"]]

# ------------------------------------------------------------------ conferências
usadas = set(NAO_ENTENDI)


def ids_parte(pt):
    return [pt] if isinstance(pt, str) else list(pt["v"].values())


def ordens_de(o):
    return list(o["v"].values()) if "vars" in o else [o]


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
            for g in o["aceita"] + o["contra"]:
                for w in g:
                    if not atestada(w):
                        erros.append("palavra-chave sem apoio nas fontes: %r (%s)" % (w, onde))
            for w in o["nao"]:
                if not atestada(w):
                    erros.append("palavra-chave sem apoio nas fontes: %r (%s)" % (w, onde))
            if o["dica"]:
                usadas.add(o["dica"])
                # a resposta-modelo tem de cumprir a própria ordem
                n = norm(TAT.get(o["dica"], {}).get("jp", ""))
                if not (all(any(norm(w) in n for w in g) for g in o["aceita"]) and not any(norm(w) in n for w in o["nao"])):
                    erros.append("%s: a resposta-modelo %s não cumpre a ordem pelas palavras-chave" % (onde, o["dica"]))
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
                    if kw.lower() not in en.lower():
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

# letreiros dos cenários (desenho do site): cada um tem de estar numa frase do Tatoeba
PLACAS = {"kissa": "喫茶店", "cafe": "コーヒー", "eki": "駅", "gakko": "学校"}
for k, t in PLACAS.items():
    if not any(t in f["jp"] for f in TAT.values()):
        erros.append("letreiro sem apoio nas fontes: %r (%s)" % (t, k))

frases = {}
for i in sorted(usadas, key=int):
    f = TAT.get(i)
    if not f:
        erros.append("frase %s não está nas fontes" % i); continue
    if f["lic"] not in ("CC BY 2.0 FR", "CC0 1.0"):
        erros.append("frase %s com licença %s" % (i, f["lic"]))
    if i not in PT:
        erros.append("frase %s sem tradução do site" % i)
    if i not in EN_CHAVE or EN_CHAVE[i].lower() not in f["en"].lower():
        erros.append("frase %s: a palavra inglesa exigida (%r) não está na tradução da fonte (%r)" % (i, EN_CHAVE.get(i), f["en"]))
    frases[i] = {"jp": f["jp"], "seg": f["seg"], "en": f["en"], "pt": PT.get(i, ""), "autor": f["autor"], "lic": f["lic"]}
for i in PT:
    if i not in usadas:
        erros.append("tradução sem frase usada: " + i)

# exemplos da normalização, para o teste conferir que o site normaliza igual
TESTE = ["コーヒー", "こうひい", "koohii", "kōhī", "kohi", "ありがとうございます", "arigatou", "Arigato!", "がくせい", "gakusei",
         "げんきん", "genkin", "カードでお願いします", "kaado de onegai shimasu", "まっすぐ", "massugu", "ぶつり", "butsuri",
         "すうがく", "suugaku", "shinbun", "gakkou", "ちゃ", "cha", "kon'ya", "ヴァ", "を", "駅はどこですか？", "eki wa doko desu ka"]
normTeste = [[t, norm(t)] for t in TESTE]
if norm("コーヒー") != norm("kohi") or norm("ありがとう") != norm("arigato") or norm("学生") == norm("がくせい"):
    erros.append("normalização: os exemplos-base não batem")

if erros:
    print("\n".join("ERRO " + e for e in erros))
    sys.exit("não gravado: %d erro(s)" % len(erros))

saida = {"cenas": CENAS, "frases": frases, "placas": PLACAS, "naoEntendi": NAO_ENTENDI, "normTeste": normTeste,
         "medida": {"textosFontes": len(CORPUS), "frases": len(frases)}}
js = ("/* GERADO por tools/japones/gera-conversa.py a partir de tools/japones/dadosJC.json e dadosJA.json (Tatoeba): NÃO EDITAR À MÃO.\n"
      "   Aba Conversação do japonês: cenas, falas (frases do Tatoeba, literais, com a furigana revisada da fonte), ordens\n"
      "   (montadas pelo site, cada pedaço conferido nas fontes), palavras-chave e traduções do site. */\n"
      "window.SIM = window.SIM || {};\nSIM.JAC = " + json.dumps(saida, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(R, "assets", "sims", "japones", "conversa-dados.js"), "w", encoding="utf-8").write(js)
print("gravado: %d cenas, %d frases do Tatoeba" % (len(CENAS), len(frases)))
