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
def faz(w, cl, en, pt, exige_ipa=True):
    """uma entrada do banco, copiada do verbete; None (e um erro anotado) se algo faltar"""
    p = D["palavras"].get(w)
    if not p: erros.append("palavra sem verbete baixado: " + w); return None
    es = [e for e in p["entradas"] if e["classe"] == cl and palavra_en(e["defs"], en)]
    if not es: erros.append("%s: nenhuma entrada '%s' com '%s' na definição (%s)" % (w, cl, en, [(e["classe"], e["defs"][:2]) for e in p["entradas"]][:3])); return None
    e = es[0]
    if not p["pronuncia"]:
        if exige_ipa: erros.append(w + ": sem pronúncia"); return None
        p = dict(p, pronuncia=[{"valores": [""]}])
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
    return x

PAL = {}
for w, cl, en, pt in PAL_PT:
    x = faz(w, cl, en, pt)
    if x: PAL[w] = x

# ---- banco de substantivos do DG02 (fica FORA de PAL, para não mexer nas regras de leitura medidas no DG01) ----
# [palavra, classe, palavra em inglês que tem de estar numa definição, tradução]
N_PT = [
 ["Abitur", "Noun", "final exams", "exame final do ensino médio"], ["Affe", "Noun", "monkey", "macaco"], ["Altar", "Noun", "altar", "altar"],
 ["Apfelbaum", "Noun", "apple tree", "macieira"], ["Apparat", "Noun", "apparatus", "aparelho"], ["Arzt", "Noun", "doctor", "médico"], ["Atlantik", "Proper noun", "Atlantic", "Atlântico"],
 ["Autor", "Noun", "author", "autor"], ["Baby", "Noun", "baby", "bebê"], ["Bahn", "Noun", "railway", "ferrovia; via"], ["Bahnhof", "Noun", "station", "estação de trem"],
 ["Benzin", "Noun", "gasoline", "gasolina"], ["Bett", "Noun", "bed", "cama"], ["Bild", "Noun", "picture", "imagem, quadro"], ["Bildschirm", "Noun", "screen", "tela (de computador)"],
 ["Bildung", "Noun", "education", "formação, educação"], ["Birne", "Noun", "pear", "pera"], ["Bote", "Noun", "messenger", "mensageiro"], ["Brötchen", "Noun", "sandwich", "pãozinho"],
 ["Buchstabe", "Noun", "letter", "letra"], ["Bäckerei", "Noun", "bakery", "padaria"], ["Büro", "Noun", "office", "escritório"], ["Café", "Noun", "café", "café (o lugar)"],
 ["Charme", "Noun", "charm", "charme"], ["Chemie", "Noun", "chemistry", "química"], ["Datum", "Noun", "date", "data"], ["Dienst", "Noun", "service", "serviço"],
 ["Diskussion", "Noun", "discussion", "discussão"], ["Dokument", "Noun", "document", "documento"], ["Dollar", "Noun", "dollar", "dólar"], ["Donau", "Proper noun", "Danube", "Danúbio"],
 ["Drache", "Noun", "dragon", "dragão"], ["Durst", "Noun", "thirst", "sede"], ["Eiche", "Noun", "oak", "carvalho"], ["Eisen", "Noun", "iron", "ferro"],
 ["Element", "Noun", "element", "elemento"], ["Ende", "Noun", "end", "fim"], ["Erde", "Noun", "earth", "terra"], ["Ergebnis", "Noun", "result", "resultado"],
 ["Erlaubnis", "Noun", "permission", "permissão"], ["Euro", "Noun", "euro", "euro"], ["Fahrer", "Noun", "driver", "motorista"], ["Fahrrad", "Noun", "bicycle", "bicicleta"],
 ["Firma", "Noun", "company", "empresa"], ["Flugzeug", "Noun", "aeroplane", "avião"], ["Freundschaft", "Noun", "friendship", "amizade"], ["Frost", "Noun", "frost", "geada"],
 ["Fräulein", "Noun", "Frau", "senhorita"], ["Frühling", "Noun", "spring", "primavera"], ["Funke", "Noun", "spark", "faísca"], ["Funktion", "Noun", "role", "função"],
 ["Futur", "Noun", "future tense", "futuro (tempo verbal)"], ["Garten", "Noun", "garden", "jardim"], ["Gebirge", "Noun", "mountains", "serra, cordilheira"],
 ["Gebrauch", "Noun", "use", "uso"], ["Geburt", "Noun", "birth", "nascimento"], ["Gebäude", "Noun", "building", "prédio"], ["Gedanke", "Noun", "thought", "pensamento"],
 ["Geduld", "Noun", "patience", "paciência"], ["Gefahr", "Noun", "danger", "perigo"], ["Gehalt", "Noun", "content", "teor"], ["Gemeinde", "Noun", "municipality", "município; comunidade"],
 ["Genie", "Noun", "genius", "gênio"], ["Genus", "Noun", "gender", "gênero (gramatical)"], ["Geruch", "Noun", "smell", "cheiro"], ["Gesang", "Noun", "singing", "canto"],
 ["Geschichte", "Noun", "history", "história"], ["Geschmack", "Noun", "taste", "gosto, sabor"], ["Gespräch", "Noun", "conversation", "conversa"],
 ["Gewalt", "Noun", "violence", "violência; poder"], ["Gewinn", "Noun", "profit", "lucro, ganho"], ["Gewitter", "Noun", "thunderstorm", "tempestade com trovões"],
 ["Gift", "Noun", "poison", "veneno"], ["Giraffe", "Noun", "giraffe", "girafa"], ["Glaube", "Noun", "belief", "fé, crença"], ["Gold", "Noun", "gold", "ouro"],
 ["Gott", "Noun", "god", "deus"], ["Grab", "Noun", "grave", "túmulo"], ["Halt", "Noun", "hold", "apoio; parada"], ["Handbuch", "Noun", "handbook", "manual"],
 ["Handschuh", "Noun", "glove", "luva"], ["Hase", "Noun", "hare", "lebre"], ["Hauptbahnhof", "Noun", "station", "estação central"], ["Hauptstadt", "Noun", "capital", "capital"],
 ["Hausaufgabe", "Noun", "homework", "lição de casa"], ["Haustür", "Noun", "front door", "porta de entrada"], ["Hemd", "Noun", "shirt", "camisa"], ["Herr", "Noun", "gentleman", "senhor"],
 ["Hobby", "Noun", "hobby", "hobby"], ["Hof", "Noun", "yard", "pátio"], ["Honig", "Noun", "honey", "mel"], ["Hotel", "Noun", "hotel", "hotel"],
 ["Image", "Noun", "image", "imagem (reputação)"], ["Insel", "Noun", "island", "ilha"], ["Instrument", "Noun", "instrument", "instrumento"], ["Interesse", "Noun", "interest", "interesse"],
 ["Iran", "Proper noun", "Iran", "Irã"], ["Irrtum", "Noun", "error", "erro, engano"], ["Jahreszeit", "Noun", "season", "estação do ano"], ["Januar", "Noun", "January", "janeiro"],
 ["Kaffee", "Noun", "coffee", "café (a bebida)"], ["Kamera", "Noun", "camera", "câmera"], ["Kanal", "Noun", "canal", "canal"], ["Kapitalismus", "Noun", "capitalism", "capitalismo"],
 ["Kenntnis", "Noun", "knowledge", "conhecimento"], ["Kindergarten", "Noun", "kindergarten", "jardim de infância"], ["Kinderzimmer", "Noun", "room", "quarto de criança"],
 ["Kino", "Noun", "cinema", "cinema"], ["Klima", "Noun", "climate", "clima"], ["Kochen", "Noun", "cooking", "o cozinhar, culinária"], ["Kohlenstoff", "Noun", "carbon", "carbono"],
 ["Kommentar", "Noun", "comment", "comentário"], ["Konsum", "Noun", "consumption", "consumo"], ["Korpus", "Noun", "corpus", "corpus (coleção de textos)"],
 ["Krankheit", "Noun", "illness", "doença"], ["Kultur", "Noun", "culture", "cultura"], ["Kupfer", "Noun", "copper", "cobre"], ["König", "Noun", "king", "rei"],
 ["Labor", "Noun", "laboratory", "laboratório"], ["Lampe", "Noun", "lamp", "lâmpada, luminária"], ["Lehrling", "Noun", "apprentice", "aprendiz"], ["Lied", "Noun", "song", "canção"],
 ["Liter", "Noun", "liter", "litro"], ["Löwe", "Noun", "lion", "leão"], ["Mannschaft", "Noun", "team", "equipe, time"], ["Mark", "Noun", "mark", "marco (moeda)"],
 ["Maß", "Noun", "measure", "medida"], ["Meinung", "Noun", "opinion", "opinião"], ["Metall", "Noun", "metal", "metal"], ["Meter", "Noun", "meter", "metro"],
 ["Mittwoch", "Noun", "Wednesday", "quarta-feira"], ["Moment", "Noun", "moment", "momento"], ["Montag", "Noun", "Monday", "segunda-feira"], ["Moral", "Noun", "morality", "moral"],
 ["Mosaik", "Noun", "mosaic", "mosaico"], ["Motor", "Noun", "engine", "motor"], ["Motorrad", "Noun", "motorcycle", "motocicleta"], ["Musik", "Noun", "music", "música"],
 ["Nation", "Noun", "nation", "nação"], ["Natur", "Noun", "nature", "natureza"], ["Norden", "Noun", "north", "norte"], ["Note", "Noun", "note", "nota"], ["Onkel", "Noun", "uncle", "tio"],
 ["Optimismus", "Noun", "optimism", "otimismo"], ["Palast", "Noun", "palace", "palácio"], ["Park", "Noun", "park", "parque"], ["Party", "Noun", "party", "festa"],
 ["Person", "Noun", "person", "pessoa"], ["Pfund", "Noun", "pound", "libra"], ["Planet", "Noun", "planet", "planeta"], ["Polizei", "Noun", "police", "polícia"],
 ["Prinz", "Noun", "prince", "príncipe"], ["Protein", "Noun", "protein", "proteína"], ["Qualität", "Noun", "quality", "qualidade"], ["Rad", "Noun", "wheel", "roda"],
 ["Radio", "Noun", "radio", "rádio"], ["Raum", "Noun", "space", "espaço; sala"], ["Regen", "Noun", "rain", "chuva"], ["Reichtum", "Noun", "wealth", "riqueza"],
 ["Restaurant", "Noun", "restaurant", "restaurante"], ["Rhein", "Proper noun", "Rhine", "Reno"], ["Rose", "Noun", "rose", "rosa"], ["Rätsel", "Noun", "riddle", "enigma, charada"],
 ["Saft", "Noun", "juice", "suco"], ["Salat", "Noun", "salad", "salada"], ["Satellit", "Noun", "satellite", "satélite"], ["Sauerstoff", "Noun", "oxygen", "oxigênio"],
 ["Schicksal", "Noun", "destiny", "destino"], ["Schiff", "Noun", "ship", "navio"], ["Schirm", "Noun", "screen", "guarda-chuva; anteparo"], ["Schloss", "Noun", "lock", "fechadura; castelo"],
 ["Schnee", "Noun", "snow", "neve"], ["Schuh", "Noun", "shoe", "sapato"], ["Schulbuch", "Noun", "textbook", "livro escolar"], ["Schweiz", "Proper noun", "Switzerland", "Suíça"],
 ["Schwung", "Noun", "swinging", "impulso, balanço"], ["Schönheit", "Noun", "beauty", "beleza"], ["Silber", "Noun", "silver", "prata"], ["Skandal", "Noun", "scandal", "escândalo"],
 ["Sofa", "Noun", "sofa", "sofá"], ["Sommer", "Noun", "summer", "verão"], ["Sonnenlicht", "Noun", "sunlight", "luz do sol"], ["Spalt", "Noun", "crack", "fenda"],
 ["Sprung", "Noun", "jump", "salto"], ["Staat", "Noun", "state", "Estado"], ["Stickstoff", "Noun", "nitrogen", "nitrogênio"], ["Stoff", "Noun", "substance", "substância; tecido"],
 ["Streusel", "Noun", "streusel", "farofa doce"], ["Studium", "Noun", "study", "estudo (universitário)"], ["Säugling", "Noun", "infant", "bebê de colo"], ["Tante", "Noun", "aunt", "tia"],
 ["Tasche", "Noun", "bag", "bolsa; bolso"], ["Taxi", "Noun", "taxi", "táxi"], ["Team", "Noun", "team", "equipe"], ["Technik", "Noun", "technology", "técnica"],
 ["Tee", "Noun", "tea", "chá"], ["Tempus", "Noun", "tense", "tempo verbal"], ["Tendenz", "Noun", "tendency", "tendência"], ["Teppich", "Noun", "carpet", "tapete"],
 ["Theorie", "Noun", "theory", "teoria"], ["Tor", "Noun", "gate", "portão"], ["Trost", "Noun", "consolation", "consolo"], ["Venus", "Proper noun", "Venus", "Vênus"],
 ["Verbot", "Noun", "prohibition", "proibição"], ["Verdienst", "Noun", "wages", "salário, ganho"], ["Verlust", "Noun", "loss", "perda"], ["Viertel", "Noun", "quarter", "um quarto; bairro"],
 ["Virus", "Noun", "virus", "vírus"], ["Wachstum", "Noun", "growth", "crescimento"], ["Wagen", "Noun", "vehicle", "carro, vagão"], ["Wasserstoff", "Noun", "hydrogen", "hidrogênio"],
 ["Wetter", "Noun", "weather", "tempo (clima do dia)"], ["Wille", "Noun", "will", "vontade"], ["Winter", "Noun", "winter", "inverno"], ["Wochenende", "Noun", "weekend", "fim de semana"],
 ["Wohnung", "Noun", "apartment", "apartamento, moradia"], ["Wörterbuch", "Noun", "dictionary", "dicionário"], ["Zeitraum", "Noun", "period", "período"],
 ["Zement", "Noun", "cement", "cimento"], ["Zeug", "Noun", "stuff", "coisas, material"], ["Zirkus", "Noun", "circus", "circo"], ["Ärztin", "Noun", "doctor", "médica"],
]
NOM = {}
for w, cl, en, pt in N_PT:
    if w in PAL: erros.append("N_PT: %s já está em PAL_PT" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if cl == "Proper noun": x["prop"] = True
    if not x["ipa"]: del x["ipa"]
    NOM[w] = x
BANCO = dict(PAL); BANCO.update(NOM)
def genero1(w):
    """gênero único de um substantivo do banco (None se não está, ou se o dicionário dá dois)"""
    x = BANCO.get(w)
    return x["g"] if x and x.get("cl") == "substantivo" and x.get("g") in ("m", "f", "n") and "gs" not in x else None

# ---- gênero: terminações e sentidos (tabelas da Wikipedia "Grammatical gender in German") ----
GG = D["genero"]
# tradução das linhas da tabela de sentidos (a frase em inglês segue junto)
SENT_PT = {
 "Male human beings and animals.": "seres humanos e animais do sexo masculino", "Seasons, months and days of the week.": "estações do ano, meses e dias da semana",
 "Compass points, words about winds and types of weather.": "pontos cardeais, ventos e tipos de tempo", "Rocks and minerals.": "rochas e minerais", "Alcoholic and plant-based drinks.": "bebidas alcoólicas e de origem vegetal",
 "Car brands.": "marcas de carro", "Rivers outside Germany.": "rios de fora da Alemanha", "Names of currencies.": "nomes de moedas", "Names of the planets of the Solar System.": "nomes dos planetas do Sistema Solar",
 "Mountains and mountain ranges.": "montanhas e cordilheiras", "Rain and Precipitation": "chuva e precipitação", "Female human beings and animals.": "seres humanos e animais do sexo feminino",
 "Fruits, trees, and many flowers.": "frutas, árvores e muitas flores", "Planes, ships and motorbikes.": "aviões, navios e motos", "Names of numerals.": "nomes dos numerais",
 "Young human beings and animals.": "filhotes: seres humanos e animais jovens", "Metals and chemical elements.": "metais e elementos químicos", "Scientific units.": "unidades científicas",
 "Letters and musical notes.": "letras e notas musicais", "Cafés, cinemas, hotels and restaurants.": "cafés, cinemas, hotéis e restaurantes", "Names of companies with no article.": "nomes de empresas sem artigo",
 "Cities, towns, countries, provinces and continents.": "cidades, países, províncias e continentes",
 "Different parts of speech used as nouns (most importantly, this category contains verb substantivisations, but also languages, colours and so on).": "outras classes de palavra usadas como substantivo (verbos substantivados, línguas, cores)",
 "Fractions.": "frações",
}
# palavras do banco postas em cada linha de sentido: a ESCOLHA da linha é do site (o gênero de cada uma é o do dicionário)
SENT_EX = {
 "Male human beings and animals.": ["Mann", "Vater", "Bruder", "Sohn", "Onkel", "Junge", "Herr", "König", "Löwe", "Giraffe"], "Seasons, months and days of the week.": ["Sommer", "Winter", "Frühling", "Januar", "Montag", "Mittwoch"],
 "Compass points, words about winds and types of weather.": ["Norden", "Frost", "Schnee", "Wetter", "Gewitter"], "Alcoholic and plant-based drinks.": ["Wein", "Kaffee", "Tee", "Saft", "Bier"],
 "Names of currencies.": ["Euro", "Dollar", "Mark", "Pfund"], "Mountains and mountain ranges.": ["Berg", "Gebirge"], "Rain and Precipitation": ["Regen", "Schnee"],
 "Female human beings and animals.": ["Frau", "Mutter", "Schwester", "Tochter", "Tante", "Lehrerin", "Ärztin", "Mädchen", "Fräulein"], "Fruits, trees, and many flowers.": ["Birne", "Eiche", "Rose", "Blume", "Apfel", "Apfelbaum"],
 "Planes, ships and motorbikes.": ["Flugzeug", "Schiff", "Motorrad"], "Young human beings and animals.": ["Kind", "Baby", "Säugling"],
 "Metals and chemical elements.": ["Gold", "Silber", "Eisen", "Kupfer", "Metall", "Sauerstoff", "Wasserstoff", "Kohlenstoff", "Stickstoff"], "Scientific units.": ["Meter"], "Letters and musical notes.": ["Buchstabe", "Note"],
 "Cafés, cinemas, hotels and restaurants.": ["Café", "Kino", "Hotel", "Restaurant"],
 "Different parts of speech used as nouns (most importantly, this category contains verb substantivisations, but also languages, colours and so on).": ["Leben", "Kochen", "Deutsch"],
}
SENT = []
for l in GG["sentidos"]:
    if l["en"] not in SENT_PT: erros.append("sentidos: linha sem tradução: " + l["en"]); continue
    ex = SENT_EX.get(l["en"], [])
    for w in ex:
        if w not in BANCO or BANCO[w].get("g") not in ("m", "f", "n"): erros.append("sentidos: exemplo fora do banco ou sem gênero: " + w)
    SENT.append({"g": l["g"], "en": l["en"], "pt": SENT_PT[l["en"]], "mas": l["mas"], "ex": ex})
for k in list(SENT_PT) + list(SENT_EX):
    if k not in [l["en"] for l in GG["sentidos"]]: erros.append("sentidos: linha que a fonte não tem: " + k)
GENERO = {"suf": {g: GG["sufixos"][g]["valores"] for g in "mfn"}, "ind": GG["indicacoes"], "sent": SENT}
CLASSES = [{k: c[k] for k in ("classe", "nom", "acc", "dat", "gen", "pl", "plDat", "exemplo")} for c in D["classes_decl"]]

# ---- compostos e derivados: pela etimologia do verbete ("Haus +‎ Tür"; "Lehrer +‎ -in") ----
COMP = {}; DERIV = {}
for w, x in BANCO.items():
    if x.get("cl") != "substantivo": continue
    for et in D["palavras"][w].get("etimologia", []):
        m = re.search(r"([A-Za-zÄÖÜäöüß-]+(?: \([^)]*\))?(?: \+\u200e [A-Za-zÄÖÜäöüß-]+(?: \([^)]*\))?)+)", et)
        if not m: continue
        partes = [re.sub(r" \(.*$", "", t).strip() for t in m.group(1).split(" +\u200e ")]
        ult = partes[-1]
        if ult.startswith("-"):
            if w.lower().endswith(ult[1:].lower()): DERIV[w] = ult
        elif ult[0].isupper() and w.lower().endswith(ult.lower()) and len(w) > len(ult) + 1 and ult != w:
            COMP[w] = {"partes": partes, "ult": ult}
        break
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
# (3) toda palavra que a fonte cita com artigo (nas listas de exceções e na tabela de sentidos) e que está no banco tem, no dicionário, o gênero desse artigo
ART_G = {"der": "m", "die": "f", "das": "n"}; vistos = set()
textos = [v["valor"] for k, v in D["notas"].items() if k.startswith("gen_")] + [l["mas"] for l in GG["sentidos"]]
for t in textos:
    t = re.sub(r"der/\(?das\)? ", "", t)
    for art, lista in re.findall(r"\b(der|die|das) ((?:\([^)]*\) )?[A-ZÄÖÜ][a-zäöüß]+(?:, [A-ZÄÖÜ][a-zäöüß]+)*)", t):
        for w in re.sub(r"\([^)]*\) ", "", lista).split(", "):
            if (art, w) in vistos or genero1(w) is None: continue
            vistos.add((art, w)); conf.append(("a fonte escreve %s %s; o dicionário dá %s" % (art, w, BANCO[w]["g"]), BANCO[w]["g"] == ART_G[art]))
# (4) os exemplos da tabela de classes de declinação ("der Berg, des Berg(e)s, die Berge") batem com o gênero e o plural do dicionário
for c in D["classes_decl"]:
    m = re.match(r"^(der|die|das) (\S+), \S+ \S+, die (\S+)$", c["exemplo"])
    if not m: erros.append("classes: exemplo fora do formato: " + c["exemplo"]); continue
    w = m.group(2)
    if genero1(w) is None: continue
    conf.append(("classe %s: %s; dicionário: %s, plural %s" % (c["classe"], c["exemplo"], BANCO[w]["g"], BANCO[w].get("pl")), BANCO[w]["g"] == ART_G[m.group(1)] and m.group(3) in BANCO[w].get("pl", [])))
# (5) composto: a última parte, quando está no banco, é mesmo o fim da palavra (garantido acima) e é substantivo
for w, c in COMP.items():
    if c["ult"] in BANCO: conf.append(("composto %s: última parte %s é substantivo do banco" % (w, c["ult"]), BANCO[c["ult"]].get("cl") == "substantivo"))
# ================= artigos e determinantes (DG03) =================
# [palavra, classes aceitas, palavra em inglês que tem de estar numa definição, tradução, tipo]. A tabela é a do verbete (Wiktionary).
DET_PT = [
    ["der", ["Article"], "the", "o, a, os, as (artigo definido)", "def"],
    ["ein", ["Article"], "a", "um, uma (artigo indefinido)", "indef"],
    ["kein", ["Pronoun", "Determiner"], "no", "nenhum, nenhuma", "ein"],
    ["mein", ["Determiner"], "my", "meu, minha", "ein"],
    ["dein", ["Determiner"], "your", "teu, tua (de uma pessoa, informal)", "ein"],
    ["sein", ["Determiner"], "his", "dele", "ein"],
    ["ihr", ["Determiner"], "her", "dela; deles, delas", "ein"],
    ["unser", ["Determiner"], "our", "nosso, nossa", "ein"],
    ["euer", ["Determiner"], "your", "de vocês (informal)", "ein"],
    ["dieser", ["Pronoun", "Determiner"], "this", "este, esta", "der"],
    ["jener", ["Pronoun", "Determiner"], "that", "aquele, aquela", "der"],
    ["welcher", ["Pronoun", "Determiner"], "which", "qual", "der"],
]
K4 = (("nominative", "nom"), ("accusative", "acc"), ("dative", "dat"), ("genitive", "gen"))
def celula(v):
    """uma casa da tabela do dicionário: a primeira forma e as variantes ("unsere unsre"); travessão = sem forma"""
    fs = [f for f in re.sub(r"\([^)]*\)", "", v).replace(",", " ").split() if f not in ("or", "also")]
    return (None, []) if not fs or fs[0] in ("–", "-", "—") else (fs[0], fs[1:])
DET = {}
for w, cls, en, pt, tipo in DET_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("determinante sem verbete baixado: " + w); continue
    es = [e for e in p["entradas"] if e["classe"] in cls]
    com_def = [e for e in es if palavra_en(e["defs"], en)]; com_tab = [e for e in es if e.get("det")]
    if not com_def: erros.append("%s: nenhuma entrada %s com '%s' na definição" % (w, cls, en)); continue
    if not com_tab: erros.append("%s: verbete sem tabela de quatro colunas" % w); continue
    t = {}; var = {}
    for k_en, k in K4:
        linha = [celula(v) for v in com_tab[0]["det"][k_en]]; t[k] = [c[0] for c in linha]
        for i, c in enumerate(linha):
            if c[1]: var[k + "." + "mfnp"[i]] = c[1]
    x = {"tipo": tipo, "pt": pt, "en": next(d for d in com_def[0]["defs"] if palavra_en([d], en))[:80], "t": t}
    if var: x["var"] = var
    if p["pronuncia"]: x["ipa"] = p["pronuncia"][0]["valores"][0]
    DET[w] = x
AW = D["artigos"]; limpaT = lambda t: {k: [None if v in ("–", "-", "—") else v for v in t[k]] for k in ("nom", "acc", "dat", "gen")}
ART = {"tab": {k: limpaT(AW[k]) for k in ("def", "indef", "termDer", "termEin", "dieser", "jeder", "kein", "dein", "ihr", "euer")}, "outra": {k: limpaT(v) for k, v in AW["outra"].items()}}
# a tabela do indefinido da página "German declension" traz, na coluna do plural, as formas de kein (a própria página avisa): aqui a coluna fica vazia
indef_pl = [ART["tab"]["indef"][k][3] for k in ("nom", "acc", "dat", "gen")]
conf.append(("a coluna do plural da tabela de ein na fonte é a de kein: %s" % indef_pl, indef_pl == [ART["tab"]["kein"][k][3] for k in ("nom", "acc", "dat", "gen")]))
for k in ("nom", "acc", "dat", "gen"): ART["tab"]["indef"][k][3] = None
# (6) as duas páginas da Wikipedia e o dicionário dão as mesmas tabelas
def mesma(nome, a, b, cols=4):
    for k in ("nom", "acc", "dat", "gen"):
        for i in range(cols): conf.append(("%s, %s %s: %s × %s" % (nome, k, "mfnp"[i], a[k][i], b[k][i]), a[k][i] == b[k][i]))
if "der" in DET and "ein" in DET:
    mesma("artigo definido (German declension × German articles)", ART["tab"]["def"], ART["outra"]["der"]); mesma("artigo definido (Wikipedia × Wiktionary)", ART["tab"]["def"], DET["der"]["t"])
    mesma("artigo indefinido (German declension × German articles)", ART["tab"]["indef"], ART["outra"]["ein"], 3); mesma("artigo indefinido (Wikipedia × Wiktionary)", ART["tab"]["indef"], DET["ein"]["t"])
    mesma("terminações de der (German declension × German articles)", ART["tab"]["termDer"], ART["outra"]["-er"])
    for w in ("kein", "dieser", "dein", "ihr", "euer"):
        if w in DET: mesma(w + " (Wikipedia × Wiktionary)", ART["tab"][w], DET[w]["t"])
# (7) em toda tabela de declinação de substantivo do dicionário, o artigo de cada caso é o da tabela do artigo definido
n_art = [0, 0]
for w, x in BANCO.items():
    if x.get("cl") != "substantivo" or x.get("g") not in ("m", "f", "n") or x.get("gs"): continue
    e = next((e for e in D["palavras"][w]["entradas"] if e["classe"] in ("Noun", "Proper noun") and e.get("decl") and all("art_sg" in e["decl"][k] for k, _ in K4) and x["g"] in [G_PT.get(g) for g in e["generos"]]), None)
    if not e: continue
    n_art[0] += 1
    for k_en, k in K4:
        c = e["decl"][k_en]; esp = ART["tab"]["def"][k]["mfn".index(x["g"])]
        ach = [a for a in re.split(r"[,\s]+", c["art_sg"]) if a]
        conf.append(("%s (%s), %s singular: o dicionário escreve %s; a tabela dá %s" % (w, x["g"], k, c["art_sg"], esp), esp in ach)); n_art[1] += 1
        if c.get("art_pl"): conf.append(("%s, %s plural: o dicionário escreve %s; a tabela dá %s" % (w, k, c["art_pl"], ART["tab"]["def"][k][3]), ART["tab"]["def"][k][3] in re.split(r"[,\s]+", c["art_pl"]))); n_art[1] += 1
ART["cruzNomes"] = {"nomes": n_art[0], "casas": n_art[1]}

# ================= casos: nominativo e acusativo (DG04) =================
# substantivos que só os temas dos casos usam: ficam FORA de NOM, para não mexer nas medidas do DG02 e do DG03
N2_PT = [
 ["Seemann", "Noun", "sailor", "marinheiro"], ["Geschenk", "Noun", "present", "presente"], ["Titel", "Noun", "title", "título"], ["Seite", "Noun", "side", "lado; página"],
 ["Kollege", "Noun", "colleague", "colega"], ["Taschendieb", "Noun", "pickpocket", "batedor de carteiras"], ["Handy", "Noun", "mobile phone", "celular"],
 ["Schüssel", "Noun", "bowl", "tigela"], ["Brief", "Noun", "letter", "carta"],
]
NOM2 = {}
for w, cl, en, pt in N2_PT:
    if w in BANCO: erros.append("N2_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM2[w] = x
BANCO2 = dict(BANCO); BANCO2.update(NOM2)
# substantivos que só as frases do dativo usam (DG05): ficam fora de NOM e de NOM2, para não mexer nas medidas do DG02 ao DG04
N3_PT = [
 ["Stift", "Noun", "pen", "caneta, lápis"], ["Tod", "Noun", "death", "morte"], ["Sonntag", "Noun", "Sunday", "domingo"], ["Wald", "Noun", "forest", "floresta"],
 ["Himmel", "Noun", "sky", "céu"], ["Bleistift", "Noun", "pencil", "lápis"], ["Bus", "Noun", "bus", "ônibus"],
]
NOM3 = {}
for w, cl, en, pt in N3_PT:
    if w in BANCO or w in NOM2: erros.append("N3_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM3[w] = x
BANCO2.update(NOM3)
# substantivos que só o tema do genitivo usa (DG06): ficam fora de NOM, NOM2 e NOM3, para não mexer nas medidas do DG02 ao DG05
N4_PT = [
 ["Sonnensystem", "Noun", "solar system", "sistema solar"], ["Blatt", "Noun", "sheet", "folha"], ["Volk", "Noun", "people", "povo"], ["Film", "Noun", "motion picture", "filme"],
 ["Handlung", "Noun", "plot", "enredo; ação"], ["Reparatur", "Noun", "repair", "conserto"], ["Verein", "Noun", "club", "clube, associação"],
 ["Beitrag", "Noun", "contribution", "contribuição"], ["Bundesland", "Noun", "federal state", "estado federado"], ["Rabe", "Noun", "raven", "corvo"],
]
NOM4 = {}
for w, cl, en, pt in N4_PT:
    if w in BANCO2: erros.append("N4_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM4[w] = x
BANCO2.update(NOM4)
CW = D["casos"]
def variantes(v):
    """formas escritas numa casa: "Mann(e)" = Mann e Manne; "Herrn, Herren" = as duas"""
    r = []
    for p in re.split(r",\s*|\s+or\s+", v or ""):
        p = p.strip()
        if not p: continue
        m = re.match(r"^(.*)\((\w+)\)(.*)$", p)
        r += [m.group(1) + m.group(3), m.group(1) + m.group(2) + m.group(3)] if m else [p]
    return r
def casa_nome(w, caso, num):
    x = BANCO2.get(w)
    return variantes(x["decl"][caso][0 if num == "sg" else 1]) if x and x.get("decl") else []
# pronomes pessoais: tabela do verbete ich (nove colunas); a primeira forma de cada casa, sem o número da nota
PRON_COLS = [["ich", "eu"], ["du", "tu, você (informal)"], ["er", "ele"], ["sie", "ela"], ["es", "ele, ela (neutro)"], ["wir", "nós"], ["ihr", "vocês (informal)"], ["sie", "eles, elas"], ["Sie", "o senhor, a senhora (formal)"]]
PRON = {"cols": PRON_COLS}
for k in ("nom", "acc", "dat", "gen"):
    PRON[k] = [re.sub(r"\d+$", "", c.split()[0]) for c in CW["pron"][k]["celulas"]]
if PRON["nom"] != [c[0] for c in PRON_COLS]: erros.append("pronomes: a linha do nominativo não é a esperada: %s" % PRON["nom"])
tira = lambda v: re.sub(r"\s*\(.*$", "", v)
conf.append(("pronomes, nominativo: Wikipedia %s × dicionário %s" % (CW["pron_wp"]["nom"]["formas"], PRON["nom"]), sorted(set(CW["pron_wp"]["nom"]["formas"])) == sorted(set(PRON["nom"]))))
conf.append(("pronomes, acusativo: as formas da Wikipedia %s estão no dicionário %s" % (CW["pron_wp"]["acc"]["formas"], PRON["acc"]), all(f in PRON["acc"] for f in CW["pron_wp"]["acc"]["formas"])))
# (8) os exemplos de declinação por extenso da página "German nouns" batem com a tabela do dicionário e com a do artigo
CASOS_NOMES = []
for e in CW["nomes"]:
    num = "pl" if e["pl"] else "sg"; lema = e["nom"][1] if num == "sg" else next((w for w, x in BANCO2.items() if x.get("decl") and e["nom"][1] in variantes(x["decl"]["nom"][1])), None)
    if lema not in BANCO2: erros.append("German nouns: exemplo com palavra fora do banco: %s" % e["nom"]); continue
    g = BANCO2[lema]["g"]; linha = {"lema": lema, "num": num}
    for k in ("nom", "acc", "dat", "gen"):
        art, forma = e[k]; linha[k] = [art, forma]
        conf.append(("German nouns × dicionário: %s %s (%s %s de %s): %s" % (art, forma, k, num, lema, casa_nome(lema, k, num)), bool(set(variantes(forma)) & set(casa_nome(lema, k, num)))))
        conf.append(("German nouns × tabela do artigo: %s %s (%s %s, %s)" % (art, forma, k, num, g), ART["tab"]["def"][k][3 if num == "pl" else "mfn".index(g)] == art))
    CASOS_NOMES.append(linha)
# (9) as doze linhas de exemplo da página "Grammatical case"
EX_PT = {"Der Seemann steht da": "O marinheiro está parado ali.", "Der Name des Seemannes ist Otto": "O nome do marinheiro é Otto.", "Ich gab dem Seemann ein Geschenk": "Eu dei um presente ao marinheiro.", "Ich sah den Seemann": "Eu vi o marinheiro.",
         "Die Frau isst": "A mulher está comendo.", "Die Katze der Frau ist weiß": "O gato da mulher é branco.", "Ich gab der Frau ein Geschenk": "Eu dei um presente à mulher.", "Ich sah die Frau": "Eu vi a mulher.",
         "Das Buch ist gut": "O livro é bom.", "Die Seiten des Buchs sind grün": "As páginas do livro são verdes.", "Ich gab dem Buch einen Titel": "Eu dei um título ao livro.", "Ich sah das Buch": "Eu vi o livro."}
CASOS_EX = []
for e in CW["exemplos"]:
    w = e["nome"].replace("(e)", ""); lema = next((x for x in BANCO2 if BANCO2[x].get("decl") and (e["nome"] == x or set(variantes(e["nome"])) & set(casa_nome(x, e["caso"], "sg")))), None) if w not in BANCO2 else w
    if w in BANCO2 and not (set(variantes(e["nome"])) & set(casa_nome(w, e["caso"], "sg"))): lema = next((x for x in BANCO2 if BANCO2[x].get("decl") and set(variantes(e["nome"])) & set(casa_nome(x, e["caso"], "sg"))), None)
    if not lema: erros.append("Grammatical case: exemplo com palavra fora do banco: " + e["nome"]); continue
    if e["frase"] not in EX_PT: erros.append("Grammatical case: frase sem tradução: " + e["frase"]); continue
    g = BANCO2[lema]["g"]
    conf.append(("Grammatical case × tabela do artigo: %s %s (%s, %s)" % (e["art"], e["nome"], e["caso"], g), ART["tab"]["def"][e["caso"]]["mfn".index(g)] == e["art"]))
    conf.append(("Grammatical case × dicionário: %s (%s de %s): %s" % (e["nome"], e["caso"], lema, casa_nome(lema, e["caso"], "sg")), bool(set(variantes(e["nome"])) & set(casa_nome(lema, e["caso"], "sg")))))
    conf.append(("Grammatical case: a frase traz a forma: " + e["frase"], any((e["art"] + " " + v).lower() in e["frase"].lower() for v in variantes(e["nome"]))))
    CASOS_EX.append({"art": e["art"], "nome": e["nome"], "lema": lema, "g": g, "caso": e["caso"], "papel": e["papel"], "f": e["frase"], "en": e["frase_en"], "pt": EX_PT[e["frase"]]})
PAPEL_PT = {"nom": ["sujeito de um verbo conjugado", "Quem ou o quê?"], "acc": ["objeto direto de um verbo transitivo", "Quem ou o quê? (em inglês, whom: a pessoa ou a coisa que recebe a ação)"],
            "dat": ["objeto indireto de um verbo", "A quem ou a quê?"], "gen": ["possuidor de outro substantivo", "De quem? De quê?"]}
PAPEIS = {k: {"en": CW["papeis"][k]["indica"], "perguntaEn": CW["papeis"][k]["pergunta"], "pt": PAPEL_PT[k][0], "perguntaPt": PAPEL_PT[k][1]} for k in ("nom", "acc", "dat", "gen")}
# frases com o papel de cada pedaço marcado: [frase literal da fonte, fonte, [[pedaço, papel]], tradução do site]
# um terceiro item no pedaço escolhe a coluna do pronome quando a forma serve a mais de uma (conferido: tem de ser uma das possíveis)
# papel: suj = sujeito (nominativo); pred = predicativo depois de sein (nominativo); obj = objeto direto (acusativo); tempo = expressão de tempo (acusativo)
# fonte: "wp:<página>" (a frase tem de estar no texto da página) ou "wt:<verbete>" (tem de ser exemplo do verbete)
FRN_PT = [
 ["Der Seemann steht da", "wp:Grammatical_case", [["Der Seemann", "suj"]], "O marinheiro está parado ali."],
 ["Ich sah den Seemann", "wp:Grammatical_case", [["Ich", "suj"], ["den Seemann", "obj"]], "Eu vi o marinheiro."],
 ["Die Frau isst", "wp:Grammatical_case", [["Die Frau", "suj"]], "A mulher está comendo."],
 ["Ich sah die Frau", "wp:Grammatical_case", [["Ich", "suj"], ["die Frau", "obj"]], "Eu vi a mulher."],
 ["Das Buch ist gut", "wp:Grammatical_case", [["Das Buch", "suj"]], "O livro é bom."],
 ["Ich sah das Buch", "wp:Grammatical_case", [["Ich", "suj"], ["das Buch", "obj"]], "Eu vi o livro."],
 ["Ich habe einen Hund.", "wp:Accusative_case", [["Ich", "suj"], ["einen Hund", "obj"]], "Eu tenho um cachorro."],
 ["Ein Mann isst einen Apfel", "wp:German_declension", [["Ein Mann", "suj"], ["einen Apfel", "obj"]], "Um homem come uma maçã."],
 ["Einen Apfel isst ein Mann", "wp:German_declension", [["Einen Apfel", "obj"], ["ein Mann", "suj"]], "Uma maçã, come-a um homem (o mesmo sentido, com a maçã na frente)."],
 ["Den sehe ich", "wp:German_declension", [["Den", "obj"], ["ich", "suj"]], "Esse eu vejo."],
 ["Ich rufe den Hund", "wp:German_pronouns", [["Ich", "suj"], ["den Hund", "obj"]], "Eu chamo o cachorro."],
 ["Ich rufe ihn.", "wp:German_pronouns", [["Ich", "suj"], ["ihn", "obj"]], "Eu o chamo."],
 ["Diesen Abend bleibe ich daheim", "wp:Accusative_case", [["Diesen Abend", "tempo"], ["ich", "suj"]], "Esta noite eu fico em casa."],
 ["Hast du einen Freund?", "wt:Freund", [["du", "suj"], ["einen Freund", "obj"]], "Você tem namorado?"],
 ["Die Polizei erwischte den Taschendieb auf frischer Tat.", "wt:Polizei", [["Die Polizei", "suj"], ["den Taschendieb", "obj"]], "A polícia pegou o batedor de carteiras em flagrante."],
 ["Das Handy hat keinen Saft mehr.", "wt:Saft", [["Das Handy", "suj"], ["keinen Saft", "obj"]], "O celular está sem bateria (ao pé da letra: não tem mais suco)."],
 ["Die Schüssel hat einen Sprung.", "wt:Sprung", [["Die Schüssel", "suj"], ["einen Sprung", "obj"]], "A tigela tem uma rachadura."],
 ["Kennst du den Weg nach Schönebeck?", "wt:Weg", [["du", "suj"], ["den Weg", "obj"]], "Você conhece o caminho para Schönebeck?"],
 ["Er hat keine Kraft mehr.", "wt:Kraft", [["Er", "suj"], ["keine Kraft", "obj"]], "Ele não tem mais força."],
 ["Er hat kein Ohr für Musik.", "wt:Ohr", [["Er", "suj"], ["kein Ohr", "obj"]], "Ele não tem ouvido para música."],
 ["Das ist kein Bett.", "wt:kein", [["Das", "suj"], ["kein Bett", "pred"]], "Isso não é uma cama."],
 ["Das ist ein Auto.", "wt:sein", [["Das", "suj"], ["ein Auto", "pred"]], "Isso é um carro."],
 ["Sie ist ein ganz toller Mensch.", "wt:Mensch", [["Sie", "suj", 3], ["ein ganz toller Mensch", "pred"]], "Ela é uma pessoa muito legal."],
 ["Er ist ein heller Kopf.", "wt:Kopf", [["Er", "suj"], ["ein heller Kopf", "pred"]], "Ele é uma cabeça brilhante."],
 ["Ich kenne einen Mann, der das kann.", "wt:der", [["Ich", "suj"], ["einen Mann", "obj"]], "Eu conheço um homem que sabe fazer isso."],
 ["Ich kenne eine Frau, die das kann.", "wt:die", [["Ich", "suj"], ["eine Frau", "obj"]], "Eu conheço uma mulher que sabe fazer isso."],
 ["Ich kenne ein Mädchen, das das kann.", "wt:das", [["Ich", "suj"], ["ein Mädchen", "obj"]], "Eu conheço uma menina que sabe fazer isso."],
 ["Ich sah ihn arbeiten.", "wt:sehen", [["Ich", "suj"], ["ihn", "obj"]], "Eu o vi trabalhar."],
 ["Er weiß das bereits.", "wt:das", [["Er", "suj"], ["das", "obj"]], "Ele já sabe disso."],
]
CASO_PAPEL = {"suj": "nom", "pred": "nom", "obj": "acc", "tempo": "acc", "ind": "dat", "vdat": "dat", "prepd": "dat", "prepa": "acc", "gen": "gen", "prepg": "gen"}
def analisa(pedaco, caso):
    """confere um pedaço marcado contra as tabelas; devolve a descrição ou None"""
    ps = pedaco.split(); p0 = ps[0]; baixo = p0[0].lower() + p0[1:]
    if len(ps) == 1:
        cols = sorted({i for f in (p0, baixo) for i, x in enumerate(PRON[caso]) if x == f})   # no começo da frase, "Sie" pode ser sie (ela, eles) ou Sie (formal)
        if cols: return {"tipo": "pron", "cols": cols}
        cols = [i for i in range(4) if DET["der"]["t"][caso][i] == baixo]
        return {"tipo": "dem", "cols": cols} if cols else None
    w = ps[-1]; x = BANCO2.get(w)
    for num in ("sg", "pl"):
        lema = w if x and x.get("decl") and w in casa_nome(w, caso, num) else next((l for l, y in BANCO2.items() if y.get("decl") and y.get("g") in ("m", "f", "n") and w in casa_nome(l, caso, num)), None)
        if not lema: continue
        g = BANCO2[lema]["g"]; col = 3 if num == "pl" else "mfn".index(g)
        ids = [d for d, y in DET.items() if y["t"][caso][col] == baixo or baixo in y.get("var", {}).get(caso + "." + "mfnp"[col], [])]
        if ids: return {"tipo": "det", "det": ids[0], "lema": lema, "g": g, "num": num}
    return None
def na_fonte(frase, fonte):
    tipo, nome = fonte.split(":")
    if tipo == "wp": return any(frase in l or frase in l.replace("(e)", "") for l in CW["paginas"][nome]), WP + nome, None   # a página escreve "dem Mann(e)": o -e antigo do dativo fica fora da frase mostrada
    p = D["palavras"].get(nome)
    ex = next((x for e in (p["entradas"] if p else []) for x in e["exemplos"] if x[0] == frase or re.sub(r"\s*\((?:Audio:\(file\)|file)\)$", "", x[0]) == frase), None)   # o verbete cola "(file)" do botão de áudio no fim do exemplo
    return bool(ex), WT + nome, ex[1] if ex else None
WP = "https://en.wikipedia.org/wiki/"; WT = "https://en.wiktionary.org/wiki/"
def marca_frases(lista, extra=None):
    """confere cada frase e cada pedaço marcado; extra(frase, parte, a) faz as conferências do terceiro item que não é coluna"""
    saida = []
    for frase, fonte, partes, pt in lista:
        achou, url, en = na_fonte(frase, fonte)
        if not achou: erros.append("frase que não está na fonte %s: %s" % (fonte, frase)); continue
        ps = []; bom = True
        for parte in partes:
            pedaco, papel = parte[0], parte[1]
            i = [m.start() for m in re.finditer(r"(?<!\w)%s(?!\w)" % re.escape(pedaco), frase)]
            if len(i) != 1: erros.append("frase '%s': pedaço '%s' aparece %d vezes como palavra inteira" % (frase, pedaco, len(i))); bom = False; continue
            a = analisa(pedaco, CASO_PAPEL[papel])
            if not a: erros.append("frase '%s': '%s' não é %s pelas tabelas" % (frase, pedaco, CASO_PAPEL[papel])); bom = False; continue
            if len(parte) > 2 and isinstance(parte[2], int):   # coluna escolhida à mão entre as que a tabela permite (ex.: "Sie ist": o verbo no singular mostra que é sie = ela)
                if parte[2] not in a.get("cols", []): erros.append("frase '%s': coluna %s de '%s' não está entre as possíveis %s" % (frase, parte[2], pedaco, a.get("cols"))); bom = False; continue
                a["cols"] = [parte[2]]
            elif len(parte) > 2:
                if not extra or not extra(frase, parte, a, i[0]): bom = False; continue
            elif papel == "gen":   # o genitivo que completa um substantivo: a palavra logo antes do pedaço tem de ser um substantivo do banco, numa forma das tabelas
                antes = re.sub(r"\W+$", "", frase[:i[0]]).split()
                dono = antes[-1] if antes else ""
                if not any(dono in casa_nome(l, k, n) for l, y in BANCO2.items() if y.get("decl") for k in ("nom", "acc", "dat", "gen") for n in ("sg", "pl")):
                    erros.append("frase '%s': antes de '%s' não vem um substantivo do banco (%s)" % (frase, pedaco, dono)); bom = False; continue
                a["de"] = dono
            elif papel in ("prepd", "prepa", "vdat", "prepg"): erros.append("frase '%s': '%s' é %s e precisa dizer a preposição ou o verbo" % (frase, pedaco, papel)); bom = False; continue
            ps.append(dict(a, t=pedaco, i=i[0], papel=papel, caso=CASO_PAPEL[papel]))
        if not bom: continue
        x = {"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "p": sorted(ps, key=lambda q: q["i"])}
        if en: x["en"] = en
        else:
            e2 = next((e for e in CASOS_EX if e["f"] == frase), None)
            if e2: x["en"] = e2["en"]
        saida.append(x)
    return saida
FRN = marca_frases(FRN_PT)
m_prep = re.match(r"^These include (.+?), after which the accusative case is always used, and (.+?) which can govern either", NOTAS.get("cs_acc_prep_lista", ""))
if not m_prep: erros.append("lista de preposições do acusativo: frase fora do formato")

# ================= dativo (DG05) =================
def lista_gloss(txt, chave):
    """'aus (from), außer (out of)' ou 'an [at], auf [on]' -> [[palavra, glosa em inglês]]"""
    r = re.findall(r"(\[?\w+\]?\w*) [\[(]([^\])]+)[\])]", txt)
    if not r: erros.append("lista sem itens: " + chave)
    return [[a.replace("[", "").replace("]", ""), b] for a, b in r]
PREPD_PT = {"aus": "de (de dentro de)", "außer": "fora de, exceto", "bei": "junto de, na casa de", "entgegen": "contra, ao encontro de", "gegenüber": "em frente a", "mit": "com", "nach": "depois de; para", "seit": "desde", "von": "de", "zu": "a, para, em",
            "an": "em, junto a", "auf": "sobre, em cima de", "entlang": "ao longo de", "hinter": "atrás de", "in": "em, dentro de", "neben": "ao lado de", "über": "sobre, por cima de", "unter": "sob, embaixo de", "vor": "diante de", "zwischen": "entre"}
VDAT_PT = {"antworten": "responder", "danken": "agradecer", "gefallen": "agradar", "folgen": "seguir", "glauben": "acreditar", "helfen": "ajudar", "raten": "aconselhar"}
PREP_DAT = lista_gloss(NOTAS.get("cs_dat_prep", "").split(":", 1)[-1], "cs_dat_prep")
PREP_DUAS_D = lista_gloss(NOTAS.get("cs_dat_duas", "").split("may be used")[0].split("prepositions (", 1)[-1], "cs_dat_duas")
VERBOS_DAT = lista_gloss(NOTAS.get("cs_dat_verbos_lista", ""), "cs_dat_verbos_lista")
for p, en in PREP_DAT + PREP_DUAS_D:
    if p not in PREPD_PT: erros.append("preposição sem tradução: " + p)
for v, en in VERBOS_DAT:
    if v not in VDAT_PT: erros.append("verbo de dativo sem tradução: " + v)
PREP_ACC = m_prep.group(1).split(", ") if m_prep else []; PREP_DUAS_A = m_prep.group(2).split(", ") if m_prep else []
# cruzamentos: (10) as duas páginas da Wikipedia entre si; (11) a marca "[with ...]" do cabeçalho do verbete do dicionário
duasD = [p for p, en in PREP_DUAS_D]
conf.append(("preposições de dois casos: as da página do acusativo %s estão na lista da página do dativo %s" % (PREP_DUAS_A, duasD), all(p in duasD for p in PREP_DUAS_A)))
conf.append(("nenhuma preposição está em duas listas", not (set(p for p, e in PREP_DAT) & set(duasD)) and not (set(PREP_ACC) & set(duasD)) and not (set(PREP_ACC) & set(p for p, e in PREP_DAT))))
def cabecas(w, classe):
    p = D["palavras"].get(w)
    return [e["cabeca"] for e in (p["entradas"] if p else []) if e["classe"] == classe]
PREP_DIC = {}
for p, en in PREP_DAT + PREP_DUAS_D:
    if p == "entlang": continue   # o verbete (baixado no DG14) dá genitivo e dativo à preposição e acusativo só à posposição: a divergência com a lista da Wikipedia é mostrada no DG14, e o DG05 fica como estava
    cs = cabecas(p, "Preposition") + [d for e in (D["palavras"].get(p, {}).get("entradas", [])) if e["classe"] == "Preposition" for d in e["defs"]]
    marcas = sorted(set(re.findall(r"\[with ([^\]]+)\]", " ".join(cs))))
    if marcas: PREP_DIC[p] = marcas
for p, en in PREP_DAT:
    if p in PREP_DIC: conf.append(("dicionário: %s traz a marca de dativo: %s" % (p, PREP_DIC[p]), any("dative" in m for m in PREP_DIC[p])))
for p in duasD:
    if p in PREP_DIC: conf.append(("dicionário: %s traz acusativo e dativo: %s" % (p, PREP_DIC[p]), any("dative" in m for m in PREP_DIC[p]) and any("accusative" in m for m in PREP_DIC[p])))
VERBO_DIC = {}
for v, en in VERBOS_DAT:
    p = D["palavras"].get(v)
    txt = " ".join(e["cabeca"] + " " + " ".join(e["defs"]) for e in (p["entradas"] if p else []) if e["classe"] == "Verb")
    if p: VERBO_DIC[v] = "dative" in txt
# (12) a tabela de artigos no dativo da página "Dative case" × as tabelas do dicionário
for rot, idd in (("Definite article", "der"), ("Indefinite article", "ein"), ("Negative articles", "kein")):
    fs = CW["dat_art"][rot]["formas"]
    for i in range(4):
        if idd == "ein" and i == 3: continue
        conf.append(("Dative case × dicionário: %s, coluna %d: %s × %s" % (idd, i, fs[i], DET[idd]["t"]["dat"][i]), fs[i] == DET[idd]["t"]["dat"][i]))
conf.append(("pronomes, dativo: as formas da Wikipedia %s estão no dicionário %s" % (CW["pron_wp"]["dat"]["formas"], PRON["dat"]), all(tira(f) in PRON["dat"] for f in CW["pron_wp"]["dat"]["formas"])))
# frases do dativo. papel: ind = objeto indireto; vdat = objeto de um verbo que pede dativo (3º item: o verbo, que tem de estar na lista da fonte);
# prepd / prepa = depois de preposição, no dativo / no acusativo (3º item: a preposição, que tem de vir logo antes do pedaço e estar na lista certa da fonte)
FRD_PT = [
 ["Ich gab der Frau den Stift zurück.", "wp:Dative_case", [["Ich", "suj"], ["der Frau", "ind"], ["den Stift", "obj"]], "Eu devolvi a caneta à mulher."],
 ["Ich schickte dem Mann das Buch.", "wp:Dative_case", [["Ich", "suj"], ["dem Mann", "ind"], ["das Buch", "obj"]], "Eu mandei o livro ao homem."],
 ["Ich überreiche dem Kind ein Geschenk.", "wp:Dative_case", [["Ich", "suj"], ["dem Kind", "ind"], ["ein Geschenk", "obj"]], "Eu entrego um presente à criança."],
 ["Ich schickte das Buch dem Mann.", "wp:Dative_case", [["Ich", "suj"], ["das Buch", "obj"], ["dem Mann", "ind"]], "Eu mandei o livro ao homem (o dativo depois do acusativo)."],
 ["Ich gab dem Seemann ein Geschenk", "wp:Grammatical_case", [["Ich", "suj"], ["dem Seemann", "ind"], ["ein Geschenk", "obj"]], "Eu dei um presente ao marinheiro."],
 ["Ich gab der Frau ein Geschenk", "wp:Grammatical_case", [["Ich", "suj"], ["der Frau", "ind"], ["ein Geschenk", "obj"]], "Eu dei um presente à mulher."],
 ["Ich gab dem Buch einen Titel", "wp:Grammatical_case", [["Ich", "suj"], ["dem Buch", "ind"], ["einen Titel", "obj"]], "Eu dei um título ao livro."],
 ["Das Buch liegt auf dem Tisch", "wp:Dative_case", [["Das Buch", "suj"], ["dem Tisch", "prepd", "auf"]], "O livro está em cima da mesa."],
 ["Ich lege das Buch auf den Tisch", "wp:Dative_case", [["Ich", "suj"], ["das Buch", "obj"], ["den Tisch", "prepa", "auf"]], "Eu ponho o livro em cima da mesa."],
 ["Meine Freunde helfen mir.", "wp:Dative_case", [["Meine Freunde", "suj"], ["mir", "vdat", "helfen"]], "Meus amigos me ajudam."],
 ["Seine Arbeit macht ihm Spaß.", "wt:Arbeit", [["Seine Arbeit", "suj"], ["ihm", "ind"]], "O trabalho dele lhe dá prazer (ele gosta do trabalho)."],
 ["Er war auf dem Weg zur Arbeit.", "wt:Arbeit", [["Er", "suj"], ["dem Weg", "prepd", "auf"]], "Ele estava a caminho do trabalho."],
 ["In dem Haus haben wir mal gewohnt.", "wt:Haus", [["dem Haus", "prepd", "in"], ["wir", "suj"]], "Nós já moramos nessa casa."],
 ["Das Leben beginnt mit der Geburt und endet mit dem Tod.", "wt:Leben", [["Das Leben", "suj"], ["der Geburt", "prepd", "mit"], ["dem Tod", "prepd", "mit"]], "A vida começa com o nascimento e termina com a morte."],
 ["Mein Vater erklärt mir jeden Sonntag unsere neun Planeten.", "wt:Vater", [["Mein Vater", "suj"], ["mir", "ind"]], "Meu pai me explica todo domingo os nossos nove planetas."],
 ["Ich habe die ganze Zeit auf meinem Stuhl gesessen!", "wt:Stuhl", [["Ich", "suj"], ["meinem Stuhl", "prepd", "auf"]], "Eu fiquei o tempo todo sentado na minha cadeira!"],
 ["Der Wald kann gefährlich sein, also bleib auf dem Weg.", "wt:Weg", [["Der Wald", "suj"], ["dem Weg", "prepd", "auf"]], "A floresta pode ser perigosa, então fique no caminho."],
 ["Ich gebe dir mein Wort, dass ich pünktlich da bin.", "wt:Wort", [["Ich", "suj"], ["dir", "ind"], ["mein Wort", "obj"]], "Eu te dou minha palavra de que chego na hora."],
 ["Gib mir mal das Buch, das da liegt.", "wt:das", [["mir", "ind"], ["das Buch", "obj"]], "Me dá o livro que está ali."],
 ["Lass uns beide mit dem Hund gehen.", "wt:gehen", [["dem Hund", "prepd", "mit"]], "Vamos nós dois passear com o cachorro."],
 ["Laura hat mir ihr neues Auto gezeigt.", "wt:ihr", [["mir", "ind"], ["ihr neues Auto", "obj"]], "A Laura me mostrou o carro novo dela."],
 ["Hast du in letzter Zeit nach dem Baby gesehen?", "wt:sehen", [["du", "suj"], ["dem Baby", "prepd", "nach"]], "Você tem dado uma olhada no bebê ultimamente?"],
 ["Über dem Wald ist der Himmel blau.", "wt:über", [["dem Wald", "prepd", "über"], ["der Himmel", "suj"]], "Sobre a floresta, o céu é azul."],
 ["Sie knallte mir einen Schwung Akten auf den Tisch.", "wt:Schwung", [["Sie", "suj", 3], ["mir", "ind"], ["einen Schwung", "obj"], ["den Tisch", "prepa", "auf"]], "Ela jogou uma pilha de pastas na minha mesa."],
 ["Mit einem Schwung warf er alle Akten vom Tisch.", "wt:Schwung", [["einem Schwung", "prepd", "mit"], ["er", "suj"]], "Com um só impulso, ele jogou todas as pastas para fora da mesa."],
 ["Würden Sie mir kurz helfen, junges Fräulein!", "wt:Fräulein", [["Sie", "suj", 8], ["mir", "vdat", "helfen"]], "A senhorita poderia me ajudar um instante?"],
 ["Ich spiele mit meinen Freunden.", "wt:mit", [["Ich", "suj"], ["meinen Freunden", "prepd", "mit"]], "Eu brinco com meus amigos."],
 ["Ich schreibe mit einem Bleistift.", "wt:mit", [["Ich", "suj"], ["einem Bleistift", "prepd", "mit"]], "Eu escrevo com um lápis."],
 ["Ich fahre mit dem Bus.", "wt:mit", [["Ich", "suj"], ["dem Bus", "prepd", "mit"]], "Eu vou de ônibus."],
 ["Ich hab’s von meiner Schwester gehört.", "wt:von", [["Ich", "suj"], ["meiner Schwester", "prepd", "von"]], "Eu soube disso pela minha irmã."],
]
def extra_dat(frase, parte, a, pos):
    pedaco, papel, x = parte[0], parte[1], parte[2]
    if papel == "vdat":
        if x not in [v for v, en in VERBOS_DAT]: erros.append("frase '%s': %s não está na lista de verbos de dativo da fonte" % (frase, x)); return False
        if x not in frase: erros.append("frase '%s': o verbo %s não aparece nela" % (frase, x)); return False
        a["verbo"] = x; return True
    antes = frase[:pos].split()
    if not antes or antes[-1].lower() != x: erros.append("frase '%s': '%s' não vem logo depois de %s" % (frase, pedaco, x)); return False
    perm = ([p for p, en in PREP_DAT] if papel == "prepd" else PREP_ACC) + duasD
    if x not in perm: erros.append("frase '%s': a preposição %s não está nas listas da fonte para %s" % (frase, x, papel)); return False
    a["prep"] = x; a["duas"] = x in duasD; return True
FRD = marca_frases(FRD_PT, extra_dat)

# ================= genitivo (DG06) =================
# preposições: a frase da página "Dative case" dá quatro que pedem o genitivo na língua formal; "außerhalb" vem do exemplo da frase seguinte
PREPG_PT = {"statt": "em vez de", "trotz": "apesar de", "während": "durante", "wegen": "por causa de", "außerhalb": "fora de"}
g_txt = NOTAS.get("cs_gen_prep", "").split("which require")[0]
PREP_GEN = lista_gloss(g_txt.replace("[an]statt", "statt"), "cs_gen_prep")
PREP_GEN_ALT = {"statt": "anstatt"} if "[an]statt" in g_txt else {}
m_fora = re.search(r"(\w+) vom Garten instead of (\w+) des Gartens \(\"([^\"]+)\"\)", NOTAS.get("cs_gen_von", ""))
if not m_fora or m_fora.group(1) != m_fora.group(2): erros.append("genitivo: exemplo de außerhalb fora do formato")
else: PREP_GEN.append([m_fora.group(1), "outside"])
for p, en in PREP_GEN:
    if p not in PREPG_PT: erros.append("preposição de genitivo sem tradução: " + p)
conf.append(("genitivo: quatro preposições na frase da fonte e mais a do exemplo: %s" % [p for p, e in PREP_GEN], [p for p, e in PREP_GEN] == ["statt", "trotz", "während", "wegen", "außerhalb"]))
# (13) a marca "[with ...]" do dicionário em cada preposição de genitivo
PREPG_DIC = {}
for p, en in PREP_GEN:
    cs = cabecas(p, "Preposition")
    marcas = re.findall(r"\[with ([^\]]+)\]", " ".join(cs))
    if not marcas: erros.append("genitivo: %s sem marca de caso no dicionário" % p); continue
    PREPG_DIC[p] = marcas[0]
    conf.append(("dicionário: %s traz a marca de genitivo: %s" % (p, marcas[0]), "genitive" in marcas[0]))
conf.append(("dicionário: só außerhalb não cita o dativo: %s" % PREPG_DIC, [p for p in PREPG_DIC if "dative" not in PREPG_DIC[p]] == ["außerhalb"]))
# (14) os artigos da frase da página "Genitive case" × o dicionário
m_art = re.search(r"are (\w+) \(masculine and neuter singular\) and (\w+) \(feminine singular, all-gender plural\)", NOTAS.get("cs_gen_artigos", ""))
if not m_art: erros.append("genitivo: frase dos artigos fora do formato")
else: conf.append(("Genitive case × dicionário: artigo definido %s × %s" % (m_art.groups(), DET["der"]["t"]["gen"]), DET["der"]["t"]["gen"] == [m_art.group(1), m_art.group(2), m_art.group(1), m_art.group(2)]))
# (15) os seis exemplos de forma da página × a tabela do dicionário (artigo e substantivo)
GEN_EX = []
for e in CW["gen_ex"]:
    num = "pl" if e["g"] == "plural" else "sg"
    lema = next((l for l, y in BANCO2.items() if y.get("decl") and y.get("g") in ("m", "f", "n") and e["forma"] in casa_nome(l, "gen", num) and (num == "pl" or y["g"] == e["g"][0])), None)
    if not lema: erros.append("Genitive case: %s %s não é genitivo %s de nenhuma palavra do banco" % (e["art"], e["forma"], e["g"])); continue
    col = 3 if num == "pl" else "mfn".index(BANCO2[lema]["g"])
    conf.append(("Genitive case × dicionário: %s %s (%s)" % (e["art"], e["forma"], lema), DET["der"]["t"]["gen"][col] == e["art"]))
    GEN_EX.append({"art": e["art"], "f": e["forma"], "lema": lema, "num": num, "g": BANCO2[lema]["g"], "en": e["en"], "prim": casa_nome(lema, "gen", num)[0] == e["forma"]})
conf.append(("Genitive case: seis exemplos de forma", len(GEN_EX) == 6))
# (16) pronomes pessoais no genitivo: tabela da página × tabela do dicionário (verbete ich)
GEN_PRON = []
for l in CW["gen_pron"]:
    n0 = l["nom"].split()[0]
    cols = [i for i, c in enumerate(PRON_COLS) if c[0] == n0]
    if not cols: erros.append("Genitive case: pronome %s fora da tabela do dicionário" % n0); continue
    conf.append(("Genitive case × dicionário: genitivo de %s = %s (%s)" % (n0, l["gen"], [PRON["gen"][i] for i in cols]), all(PRON["gen"][i] == l["gen"] for i in cols)))
    GEN_PRON.append([n0, l["gen"]])
# (17) os exemplos escritos nas frases de regra
for forma, lema in (("Bildes", "Bild"), ("Namens", "Name"), ("Wetters", "Wetter"), ("Gartens", "Garten")):
    conf.append(("frase de regra × dicionário: %s é genitivo singular de %s" % (forma, lema), forma in casa_nome(lema, "gen", "sg")))
# frases do genitivo. papel: gen = genitivo que completa o substantivo que vem logo antes (o gerador confere que a palavra de antes é um substantivo do banco);
# prepg = depois de preposição de genitivo (3º item: a preposição, que tem de vir logo antes do pedaço e estar na lista da fonte); os outros papéis são os do DG04 e do DG05
FRG_PT = [
 ["Der Name des Seemannes ist Otto", "wp:Grammatical_case", [["Der Name", "suj"], ["des Seemannes", "gen"]], "O nome do marinheiro é Otto."],
 ["Die Katze der Frau ist weiß", "wp:Grammatical_case", [["Die Katze", "suj"], ["der Frau", "gen"]], "O gato da mulher é branco."],
 ["Die Seiten des Buchs sind grün", "wp:Grammatical_case", [["Die Seiten", "suj"], ["des Buchs", "gen"]], "As páginas do livro são verdes."],
 ["Das ist das Auto meines Vaters.", "wt:Auto", [["das Auto", "pred"], ["meines Vaters", "gen"]], "Este é o carro do meu pai."],
 ["Die Bildung des Staates wurde verpfuscht.", "wt:Bildung", [["Die Bildung", "suj"], ["des Staates", "gen"]], "A formação do Estado foi malfeita."],
 ["Frau des Hauses", "wt:Frau", [["des Hauses", "gen"]], "Senhora da casa."],
 ["Am Hof des Königs gab es ständige Intrigen.", "wt:Hof", [["des Königs", "gen"]], "Na corte do rei havia intrigas constantes."],
 ["Ehrlichkeit ist das wahre Maß eines Mannes.", "wt:Maß", [["das wahre Maß", "pred"], ["eines Mannes", "gen"]], "A honestidade é a verdadeira medida de um homem."],
 ["bis zum Ende des Monats", "wt:Monat", [["des Monats", "gen"]], "Até o fim do mês."],
 ["Ganymed ist der größte Mond des Sonnensystems.", "wt:Mond", [["der größte Mond", "pred"], ["des Sonnensystems", "gen"]], "Ganimedes é a maior lua do Sistema Solar."],
 ["Der Schnee schmilzt wegen des heißen Wetters.", "wt:Schnee", [["Der Schnee", "suj"], ["des heißen Wetters", "prepg", "wegen"]], "A neve derrete por causa do tempo quente."],
 ["Du kannst auf beide Seiten des Blattes schreiben.", "wt:Seite", [["Du", "suj"], ["des Blattes", "gen"]], "Você pode escrever nos dois lados da folha."],
 ["Die eine Seite des Gebäudes brannte.", "wt:Seite", [["Die eine Seite", "suj"], ["des Gebäudes", "gen"]], "Um dos lados do prédio estava em chamas."],
 ["Wir haben den Willen unseres Volkes geschützt.", "wt:Wille", [["Wir", "suj"], ["den Willen", "obj"], ["unseres Volkes", "gen"]], "Nós defendemos a vontade do nosso povo."],
 ["Keiner wagte dem Wort des Königs zu widersprechen.", "wt:Wort", [["des Königs", "gen"]], "Ninguém ousava contradizer a palavra do rei."],
 ["außerhalb der Stadt", "wt:außerhalb", [["der Stadt", "prepg", "außerhalb"]], "Fora da cidade."],
 ["außerhalb des Hauses", "wt:außerhalb", [["des Hauses", "prepg", "außerhalb"]], "Fora da casa."],
 ["Ich konnte der Handlung des Films nicht folgen.", "wt:folgen", [["Ich", "suj"], ["der Handlung", "vdat", "folgen"], ["des Films", "gen"]], "Eu não consegui acompanhar o enredo do filme."],
 ["Ich habe ihnen bei der Reparatur des Wagens geholfen.", "wt:helfen", [["Ich", "suj"], ["der Reparatur", "prepd", "bei"], ["des Wagens", "gen"]], "Eu os ajudei no conserto do carro."],
 ["Wegen des schlechten Wetters werden wir zu Hause bleiben.", "wt:wegen", [["des schlechten Wetters", "prepg", "wegen"], ["wir", "suj"]], "Por causa do tempo ruim, vamos ficar em casa."],
 ["wegen des Wetters", "wp:Dative_case", [["des Wetters", "prepg", "wegen"]], "Por causa do tempo (a forma correta na língua formal)."],
 ["außerhalb des Gartens", "wp:Dative_case", [["des Gartens", "prepg", "außerhalb"]], "Fora do jardim."],
]
def extra_gen(frase, parte, a, pos):
    pedaco, papel, x = parte[0], parte[1], parte[2]
    if papel != "prepg": return extra_dat(frase, parte, a, pos)
    antes = frase[:pos].split()
    if not antes or antes[-1].lower() != x: erros.append("frase '%s': '%s' não vem logo depois de %s" % (frase, pedaco, x)); return False
    if x not in [p for p, en in PREP_GEN]: erros.append("frase '%s': a preposição %s não está na lista de genitivo da fonte" % (frase, x)); return False
    a["prep"] = x; return True
FRG = marca_frases(FRG_PT, extra_gen)
conf.append(("genitivo: toda frase tem pelo menos um pedaço no genitivo", all(any(p["caso"] == "gen" for p in f["p"]) for f in FRG)))
# (18) o genitivo singular escrito no cabeçalho do verbete × o da tabela de declinação do mesmo verbete, em todo o banco
GEN_CONF = []; n_cab = 0
for w, x in BANCO2.items():
    if not x.get("decl") or x.get("g") not in ("m", "f", "n") or not x.get("gen"): continue
    n_cab += 1; tab = casa_nome(w, "gen", "sg"); tab = [re.sub(r"\d+$", "", t) for t in tab]
    if not (set(tab) & set(x["gen"])): GEN_CONF.append({"w": w, "cab": x["gen"], "tab": tab})
conf.append(("genitivo: cabeçalho × tabela do verbete: só Eis diverge (%s)" % GEN_CONF, [c["w"] for c in GEN_CONF] == ["Eis"]))
CASOS = {"genConflito": {"n": n_cab, "lista": GEN_CONF}, "frasesGen": FRG, "prepGen": [[p, en, PREPG_PT.get(p, ""), PREPG_DIC.get(p, ""), PREP_GEN_ALT.get(p, "")] for p, en in PREP_GEN], "genEx": GEN_EX, "genPron": GEN_PRON, "papeis": PAPEIS, "ex": CASOS_EX, "nomes": CASOS_NOMES, "pron": PRON, "frases": FRN, "prepAcc": PREP_ACC, "prepDuas": PREP_DUAS_A, "frasesDat": FRD, "prepDat": [[p, en, PREPD_PT.get(p, "")] for p, en in PREP_DAT], "prepDuasDat": [[p, en, PREPD_PT.get(p, "")] for p, en in PREP_DUAS_D], "verbosDat": [[v, en, VDAT_PT.get(v, "")] for v, en in VERBOS_DAT], "prepDic": PREP_DIC, "verboDic": VERBO_DIC}

# ================= adjetivos (DG07) =================
# substantivos só das frases de adjetivo (fora dos bancos medidos nos temas anteriores)
N5_PT = [
 ["Entscheidung", "Noun", "decision", "decisão"], ["Problem", "Noun", "problem", "problema"], ["Plan", "Noun", "plan", "plano"], ["Stunde", "Noun", "hour", "hora"],
 ["Freude", "Noun", "joy", "alegria"], ["Pause", "Noun", "break", "pausa, intervalo"], ["Unterschied", "Noun", "difference", "diferença"], ["Zukunft", "Noun", "future", "futuro"],
 ["Mode", "Noun", "fashion", "moda"], ["Fehler", "Noun", "mistake", "erro"], ["Stück", "Noun", "piece", "pedaço, peça"], ["Termin", "Noun", "appointment", "compromisso, hora marcada"],
 ["Stimme", "Noun", "voice", "voz"], ["Herkunft", "Noun", "origin", "origem"], ["Fleck", "Noun", "spot", "mancha"], ["Geldschein", "Noun", "banknote", "cédula, nota de dinheiro"],
 ["Verstand", "Noun", "intellect", "intelecto, entendimento"], ["Zusammenfassung", "Noun", "summary", "resumo"],
]
NOM5 = {}
for w, cl, en, pt in N5_PT:
    if w in BANCO2: erros.append("N5_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM5[w] = x
BANCO3 = dict(BANCO2); BANCO3.update(NOM5)
def casa3(w, caso, num):
    x = BANCO3.get(w)
    return [re.sub(r"\d+$", "", t) for t in variantes(x["decl"][caso][0 if num == "sg" else 1])] if x and x.get("decl") else []
# [adjetivo, palavra em inglês que tem de estar numa definição, tradução]. A tabela é a "Positive forms" do verbete (Wiktionary).
ADJ_PT = [
 ["alt", "old", "velho; antigo"], ["arm", "poor", "pobre"], ["billig", "cheap", "barato"], ["blau", "blue", "azul"], ["breit", "wide", "largo"], ["deutsch", "German", "alemão"],
 ["dumm", "stupid", "burro, tolo"], ["dunkel", "dark", "escuro"], ["edel", "noble", "nobre"], ["falsch", "wrong", "errado; falso"], ["frei", "free", "livre"], ["gelb", "yellow", "amarelo"],
 ["gesund", "healthy", "saudável"], ["groß", "big", "grande"], ["grün", "green", "verde"], ["gut", "good", "bom"], ["heiß", "hot", "quente (muito)"], ["hell", "bright", "claro"],
 ["hoch", "high", "alto"], ["jung", "young", "jovem"], ["kalt", "cold", "frio"], ["klein", "small", "pequeno"], ["klug", "clever", "inteligente, esperto"], ["krank", "ill", "doente"],
 ["kurz", "short", "curto"], ["lang", "long", "longo, comprido"], ["langsam", "slow", "lento"], ["leer", "empty", "vazio"], ["leicht", "light", "leve; fácil"], ["müde", "tired", "cansado"],
 ["nah", "near", "próximo, perto"], ["neu", "new", "novo"], ["reich", "rich", "rico"], ["richtig", "correct", "certo, correto"], ["rot", "red", "vermelho"], ["sauber", "clean", "limpo"],
 ["schnell", "fast", "rápido"], ["schwach", "weak", "fraco"], ["schwarz", "black", "preto"], ["schwer", "heavy", "pesado; difícil"], ["schön", "beautiful", "bonito"], ["stark", "strong", "forte"],
 ["teuer", "expensive", "caro"], ["tief", "deep", "fundo, profundo"], ["trocken", "dry", "seco"], ["voll", "full", "cheio"], ["warm", "warm", "morno, quente"], ["weiß", "white", "branco"],
 ["wichtig", "important", "importante"],
]
AJ = D["adjetivos"]; TIPOS3 = ("forte", "fraca", "mista")
ADJ = {}; n_art_adj = 0
PRED_ESP = ["er ist %s", "sie ist %s", "es ist %s", "sie sind %s"]
for w, en, pt in ADJ_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("adjetivo sem verbete baixado: " + w); continue
    es = [e for e in p["entradas"] if e["classe"] == "Adjective" and e.get("adj_decl") and palavra_en(e["defs"], en)]
    if not es: erros.append("%s: nenhuma entrada de adjetivo com tabela e com '%s' na definição" % (w, en)); continue
    e = es[0]; ad = e["adj_decl"]; t = {}; bom = True
    if ad["pred"] != [x % w for x in PRED_ESP]: erros.append("%s: linha do predicativo inesperada: %s" % (w, ad["pred"])); continue
    for tipo in TIPOS3:
        t[tipo] = {}
        for k_en, k in K4:
            linha = []
            for i, c in enumerate(ad[tipo][k_en]):
                ps = c.split()
                if tipo == "forte":
                    if len(ps) != 1 or not re.match(r"^[a-zäöüß]+$", ps[0]): bom = False; erros.append("%s: casa forte estranha: %s" % (w, c)); break
                    linha.append(ps[0]); continue
                if len(ps) != 2 or not re.match(r"^[a-zäöüß]+$", ps[1]): bom = False; erros.append("%s: casa %s estranha: %s" % (w, tipo, c)); break
                # (19) o artigo escrito em cada casa da tabela do adjetivo é o da tabela do artigo (der; ein; no plural, kein entre parênteses)
                esp = DET["der"]["t"][k][i] if tipo == "fraca" else (DET["ein"]["t"][k][i] if i < 3 else "(" + DET["kein"]["t"][k][3] + ")")
                conf.append(("%s, %s %s %s: o dicionário escreve '%s'; a tabela do artigo dá '%s'" % (w, tipo, k, "mfnp"[i], ps[0], esp), ps[0] == esp)); n_art_adj += 1
                linha.append(ps[1])
            if not bom: break
            t[tipo][k] = linha
        if not bom: break
    if not bom: continue
    x = {"pt": pt, "en": next(d for d in e["defs"] if palavra_en([d], en))[:80], "comp": e["adj"]["comparative"], "sup": e["adj"]["superlative"], "t": t}
    if p["pronuncia"]: x["ipa"] = p["pronuncia"][0]["valores"][0]
    ADJ[w] = x
# (20) as três tabelas de neu da Wikipedia × o dicionário
if "neu" in ADJ:
    for tipo in TIPOS3:
        for k in ("nom", "acc", "dat", "gen"):
            for i in range(4):
                c = AJ["tabs"][tipo][k][i].split(); esp = ADJ["neu"]["t"][tipo][k][i]
                conf.append(("neu, %s %s %s: a Wikipedia escreve '%s'; o dicionário dá '%s'" % (tipo, k, "mfnp"[i], " ".join(c), esp), c[-1] == esp))
                if tipo == "fraca": conf.append(("neu fraca: artigo %s" % c[0], c[0] == DET["der"]["t"][k][i]))
                if tipo == "mista": conf.append(("neu mista: palavra da frente %s" % c[0], c[0] == (DET["ein"]["t"][k][i] if i < 3 else DET["mein"]["t"][k][3])))
# (21) a tabela das terminações da Wikipedia (uma letra por casa) × o fim de cada forma de cada adjetivo e de cada palavra da frente
FINS = {k: {c: AJ["fins"][k][c] for c in ("nom", "acc", "dat", "gen")} for k in AJ["fins"]}
n_fim = 0
for w, x in ADJ.items():
    for tipo in TIPOS3:
        for k in ("nom", "acc", "dat", "gen"):
            for i in range(4):
                conf.append(("%s %s %s %s: '%s' termina em -%s" % (w, tipo, k, "mfnp"[i], x["t"][tipo][k][i], FINS[tipo][k][i]), x["t"][tipo][k][i].endswith(FINS[tipo][k][i]))); n_fim += 1
for k in ("nom", "acc", "dat", "gen"):
    for i in range(4):
        conf.append(("terminações de der na página dos adjetivos, %s %s" % (k, "mfnp"[i]), DET["der"]["t"][k][i].endswith(FINS["der"][k][i])))
        f_ein = DET["ein"]["t"][k][i] if i < 3 else DET["kein"]["t"][k][3]; base = "ein" if i < 3 else "kein"
        conf.append(("terminações de ein na página dos adjetivos, %s %s: %s" % (k, "mfnp"[i], f_ein), (f_ein == base) if FINS["ein"][k][i] == "X" else (f_ein != base and f_ein.endswith(FINS["ein"][k][i]))))
# quando se usa cada declinação: linhas literais das listas da fonte, com a tradução do site
ADJL_PT = {
 "When no article is used": "Quando não há artigo.",
 "When a quantity is indicated by": "Quando uma quantidade é indicada por:",
 "etwas (some; somewhat), mehr (more)": "etwas (algum, um pouco de), mehr (mais);",
 "wenig- (few), viel- (much; many), mehrer- (several; many), einig- (some)": "wenig- (pouco), viel- (muito), mehrer- (vários), einig- (alguns);",
 "a number (greater than one, i.e. with no endings), without a definite article before it": "um número (maior que um, isto é, sem terminação), sem artigo definido antes;",
 "non-inflectable phrases: ein paar (a couple of; a few), ein bisschen (a bit; a little bit)": "expressões que não se flexionam: ein paar (alguns, uns poucos), ein bisschen (um pouquinho).",
 "indefinite article ein-, kein-, eine, keine": "artigo indefinido ein-, kein-, eine, keine;",
 "possessive determiners \"mein-\", \"dein-\", \"sein-\", \"ihr-\" etc.": "possessivos mein-, dein-, sein-, ihr- etc.",
 "definite article (der, die, das, etc.)": "artigo definido (der, die, das etc.);",
 "derselb- (the same), derjenig- (the one)": "derselb- (o mesmo), derjenig- (aquele que);",
 "dies- (this), jen- (that), jeglich- (any), jed- (every), which decline similarly to the definite article": "dies- (este), jen- (aquele), jeglich- (qualquer), jed- (cada), que se declinam como o artigo definido;",
 "manch- (some), solch- (such), welch- (which), which decline similarly to the definite article": "manch- (alguns), solch- (tal), welch- (qual), que se declinam como o artigo definido;",
 "alle (all)": "alle (todos);", "beide (both)": "beide (ambos).",
 "Several quantifying words are not (always) inflected:": "Várias palavras de quantidade não são (sempre) flexionadas:",
 "nichts, wenig, etwas, viel, and genug": "nichts, wenig, etwas, viel e genug;",
 "\"wenig\" and \"viel\" can be put in the plural, where they take endings as normal: viele/wenige Kinder": "wenig e viel podem ir para o plural, e aí levam terminação normalmente: viele/wenige Kinder.",
}
LISTAS = {}
for k, L in AJ["listas"].items():
    LISTAS[k] = []
    for l in L:
        if l["valor"] not in ADJL_PT: erros.append("lista de uso sem tradução: " + l["valor"]); continue
        LISTAS[k].append([l["valor"], ADJL_PT[l["valor"]]])
# palavras da frente para o laboratório "forte, fraca ou mista?": [palavra, tipo, sentido]; a palavra tem de estar numa linha da lista da fonte (ou na frase de regra) daquele tipo
QUANDO_PT = [
 ["etwas", "forte", "algum, um pouco de"], ["mehr", "forte", "mais"], ["wenig-", "forte", "pouco"], ["viel-", "forte", "muito"], ["mehrer-", "forte", "vários"], ["einig-", "forte", "alguns"],
 ["ein paar", "forte", "alguns, uns poucos"], ["ein bisschen", "forte", "um pouquinho"],
 ["ein-", "mista", "um, uma"], ["kein-", "mista", "nenhum"], ["mein-", "mista", "meu"], ["dein-", "mista", "teu"], ["sein-", "mista", "dele"], ["ihr-", "mista", "dela; deles"],
 ["der", "fraca", "o (artigo definido)"], ["die", "fraca", "a; os, as (artigo definido)"], ["das", "fraca", "o, a (neutro; artigo definido)"], ["derselb-", "fraca", "o mesmo"], ["dies-", "fraca", "este"],
 ["jen-", "fraca", "aquele"], ["jed-", "fraca", "cada"], ["manch-", "fraca", "alguns"], ["solch-", "fraca", "tal"], ["welch-", "fraca", "qual"], ["alle", "fraca", "todos"], ["beide", "fraca", "ambos"],
]
QUANDO = [["(sem artigo)", "forte", "nenhuma palavra antes do adjetivo", "When no article is used"]]
for pal, tipo, pt in QUANDO_PT:
    l = next((v for v, _ in LISTAS.get(tipo, []) if re.search(r"(?<![\w-])%s(?![\w])" % re.escape(pal), v)), None)
    if not l: erros.append("QUANDO_PT: '%s' não está em nenhuma linha da lista da declinação %s" % (pal, tipo)); continue
    QUANDO.append([pal, tipo, pt, l])
# análise de um pedaço "(palavra da frente) adjetivo substantivo" num caso, só pelas tabelas
def baixo(tk): return tk[0].lower() + tk[1:]
def analisa_adj(pedaco, caso=None):
    """devolve as leituras possíveis {det, adj, forma, lema, g, num, col, tipo, caso}; com caso, só as desse caso"""
    ps = pedaco.split(); sai_ = []
    if len(ps) not in (2, 3): return []
    nome = ps[-1]; forma = baixo(ps[-2]); frente = baixo(ps[0]) if len(ps) == 3 else None
    for k in ([caso] if caso else ["nom", "acc", "dat", "gen"]):
        for lema, y in BANCO3.items():
            if not y.get("decl") or y.get("g") not in ("m", "f", "n"): continue
            for num in ("sg", "pl"):
                if nome not in casa3(lema, k, num): continue
                col = 3 if num == "pl" else "mfn".index(y["g"])
                if frente is None: ids = [None]
                else: ids = [d for d, dd in DET.items() if dd["t"][k][col] == frente or frente in dd.get("var", {}).get(k + "." + "mfnp"[col], [])]
                for d in ids[:1]:
                    tipo = "forte" if d is None else ("fraca" if DET[d]["tipo"] in ("def", "der") else "mista")
                    for a, ax in ADJ.items():
                        if ax["t"][tipo][k][col] == forma: sai_.append({"det": d, "adj": a, "forma": forma, "lema": lema, "g": y["g"], "num": num, "col": col, "tipo": tipo, "caso": k})
    return sai_
# (22) os exemplos por extenso da Wikipedia (gut, com Mann, Kind, Frau, Menschen), pedaço por pedaço
EX_ADJ_PT = {"forte": "Bom homem, boa criança, boa mulher e boas pessoas.", "mista": "Ele é um bom homem, ela é uma boa criança, ela é uma boa mulher e eles não são boas pessoas.", "fraca": "O bom homem, a boa criança, a boa mulher e as boas pessoas.", "pred": "O homem é bom, a criança é boa, a mulher é boa e as pessoas são boas."}
EX_ADJ = []
for e in AJ["ex"]:
    x = {"tipo": e["tipo"], "f": e["f"], "en": e["en"], "pt": EX_ADJ_PT[e["tipo"]], "porque": e["porque"], "p": []}
    if e["tipo"] == "pred":
        conf.append(("exemplo sem flexão da Wikipedia: 'gut' aparece 4 vezes, sem terminação", len(re.findall(r"\bist gut\b|\bsind gut\b", e["f"])) == 4))
    else:
        achados = re.findall(r"(?:(?:[Ee]ine?|[Dd]er|[Dd]as|[Dd]ie|keine) )?[Gg]ute[rsn]? (?:Mann|Kind|Frau|Menschen)", e["f"])
        conf.append(("exemplo %s da Wikipedia: quatro pedaços com gut" % e["tipo"], len(achados) == 4))
        for ped in achados:
            ls = [a for a in analisa_adj(ped, "nom") if a["adj"] == "gut" and a["tipo"] == e["tipo"]]
            conf.append(("exemplo %s da Wikipedia: '%s' é nominativo %s de gut pelas tabelas" % (e["tipo"], ped, e["tipo"]), len(ls) >= 1))
            if ls: x["p"].append(dict(ls[0], t=ped, i=e["f"].index(ped)))
    EX_ADJ.append(x)
# (23) os exemplos da comparação × o cabeçalho do verbete schön
COMP_WP = [l["valor"] for l in AJ["comp"]]
if "schön" in ADJ:
    conf.append(("comparativo da fonte: schöner × dicionário %s" % ADJ["schön"]["comp"], any(l.startswith("schöner ") for l in COMP_WP) and ADJ["schön"]["comp"] == ["schöner"]))
    conf.append(("superlativo da fonte: am schönsten × dicionário %s" % ADJ["schön"]["sup"], any(l.startswith("am schönsten ") for l in COMP_WP) and ADJ["schön"]["sup"] == ["am schönsten"]))
    conf.append(("'das schöne Lied' é fraca, nominativo ou acusativo neutro", any(a["adj"] == "schön" and a["tipo"] == "fraca" for a in analisa_adj("das schöne Lied"))))
# frases das fontes com adjetivo antes de substantivo: [frase, fonte, [[pedaço, caso]], tradução do site]
FRA_PT = [
 ["eine breite Straße", "wt:breit", [["eine breite Straße", "nom"]], "Uma rua larga."],
 ["eine falsche Antwort", "wt:falsch", [["eine falsche Antwort", "nom"]], "Uma resposta errada."],
 ["eine falsche Entscheidung", "wt:falsch", [["eine falsche Entscheidung", "nom"]], "Uma decisão errada."],
 ["ein falscher Geldschein", "wt:falsch", [["ein falscher Geldschein", "nom"]], "Uma nota falsa."],
 ["Das ist ein großes Problem.", "wt:groß", [["ein großes Problem", "nom"]], "Isso é um grande problema."],
 ["Ich lebe in einem großen Haus.", "wt:groß", [["einem großen Haus", "dat"]], "Eu moro numa casa grande."],
 ["ein guter Plan", "wt:gut", [["ein guter Plan", "nom"]], "Um bom plano."],
 ["Eine gute Stunde", "wt:gut", [["Eine gute Stunde", "nom"]], "Uma boa hora (pelo menos uma hora)."],
 ["ein heller Kopf", "wt:hell", [["ein heller Kopf", "nom"]], "Uma cabeça brilhante."],
 ["ein heller Verstand", "wt:hell", [["ein heller Verstand", "nom"]], "Um intelecto brilhante."],
 ["helle Freude", "wt:hell", [["helle Freude", "nom"]], "Grande alegria."],
 ["der kleine Mann", "wt:klein", [["der kleine Mann", "nom"]], "O homem pequeno (o homem comum)."],
 ["Wir haben eine kurze Pause gemacht.", "wt:kurz", [["eine kurze Pause", "acc"]], "Nós fizemos uma pausa curta."],
 ["eine kurze Zusammenfassung", "wt:kurz", [["eine kurze Zusammenfassung", "nom"]], "Um resumo curto."],
 ["Nur leichte Autos sollten diese Brücke befahren.", "wt:leicht", [["leichte Autos", "nom"]], "Só carros leves deveriam passar por esta ponte."],
 ["eine leichte Aufgabe", "wt:leicht", [["eine leichte Aufgabe", "nom"]], "Uma tarefa fácil."],
 ["ein leichter Unterschied", "wt:leicht", [["ein leichter Unterschied", "nom"]], "Uma leve diferença."],
 ["Die müden Kinder gingen ins Bett.", "wt:müde", [["Die müden Kinder", "nom"]], "As crianças cansadas foram para a cama."],
 ["Ich plane in naher Zukunft eine Reise nach Deutschland.", "wt:nah", [["naher Zukunft", "dat"]], "Eu planejo uma viagem à Alemanha num futuro próximo."],
 ["neue Mode", "wt:neu", [["neue Mode", "nom"]], "Moda nova."],
 ["die neue Geschichte", "wt:neu", [["die neue Geschichte", "nom"]], "A história recente."],
 ["eine richtige Antwort", "wt:richtig", [["eine richtige Antwort", "nom"]], "Uma resposta certa."],
 ["die richtige Entscheidung", "wt:richtig", [["die richtige Entscheidung", "nom"]], "A decisão certa."],
 ["der richtige Mann für den Job", "wt:richtig", [["der richtige Mann", "nom"]], "O homem certo para o trabalho."],
 ["ihr richtiger Name", "wt:richtig", [["ihr richtiger Name", "nom"]], "O nome verdadeiro dela."],
 ["schwerer Regen", "wt:schwer", [["schwerer Regen", "nom"]], "Chuva forte."],
 ["ein schwerer Fehler", "wt:schwer", [["ein schwerer Fehler", "nom"]], "Um erro grave."],
 ["eine schwere Aufgabe", "wt:schwer", [["eine schwere Aufgabe", "nom"]], "Uma tarefa difícil."],
 ["Er fährt ein schnelles Auto.", "wt:schnell", [["ein schnelles Auto", "acc"]], "Ele dirige um carro rápido."],
 ["Ich brauche eine schnelle Antwort.", "wt:schnell", [["eine schnelle Antwort", "acc"]], "Eu preciso de uma resposta rápida."],
 ["ein starkes Stück", "wt:stark", [["ein starkes Stück", "nom"]], "Uma peça forte (um feito impressionante)."],
 ["Meine teuren Freunde!", "wt:teuer", [["Meine teuren Freunde", "nom"]], "Meus caros amigos!"],
 ["Ich habe gleich einen wichtigen Termin.", "wt:wichtig", [["einen wichtigen Termin", "acc"]], "Eu tenho já, já um compromisso importante."],
 ["Er hat schon eine ganz dunkle Stimme.", "wt:dunkel", [["dunkle Stimme", "acc", "eine"]], "Ele já tem uma voz bem grave."],
 ["Meine Mutter ist deutscher Herkunft, aber mein Vater ist Schwede.", "wt:deutsch", [["deutscher Herkunft", "gen"]], "Minha mãe é de origem alemã, mas meu pai é sueco."],
 ["blauer Fleck", "wt:blau", [["blauer Fleck", "nom"]], "Mancha azul (hematoma)."],
 ["blaues Auge", "wt:blau", [["blaues Auge", "nom"]], "Olho azul (olho roxo)."],
 ["Der Schnee schmilzt wegen des heißen Wetters.", "wt:Schnee", [["des heißen Wetters", "gen"]], "A neve derrete por causa do tempo quente."],
]
FRA = []
for frase, fonte, partes, pt in FRA_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de adjetivo que não está na fonte %s: %s" % (fonte, frase)); continue
    ps = []; bom = True
    for parte in partes:
        ped, caso = parte[0], parte[1]
        if frase.count(ped) != 1: erros.append("frase '%s': pedaço '%s' não aparece uma vez" % (frase, ped)); bom = False; continue
        if len(parte) > 2:   # a palavra da frente está separada do adjetivo por outra palavra ("eine ganz dunkle Stimme"): ela é dita à mão e conferida na frase e nas tabelas
            ls = analisa_adj(parte[2] + " " + ped, caso)
            if not re.search(r"(?<!\w)%s \w+ %s" % (re.escape(parte[2]), re.escape(ped)), frase): erros.append("frase '%s': '%s' não vem antes de '%s' com uma palavra no meio" % (frase, parte[2], ped)); bom = False; continue
        else: ls = analisa_adj(ped, caso)
        if len(ls) != 1 and len({(a["adj"], a["tipo"], a["col"]) for a in ls}) != 1: erros.append("frase '%s': '%s' tem %d leituras no %s pelas tabelas: %s" % (frase, ped, len(ls), caso, ls)); bom = False; continue
        a = dict(ls[0]); todos = analisa_adj((parte[2] + " " + ped) if len(parte) > 2 else ped)
        a["casos"] = sorted({b["caso"] for b in todos if (b["adj"], b["tipo"], b["lema"], b["num"]) == (a["adj"], a["tipo"], a["lema"], a["num"])}, key=["nom", "acc", "dat", "gen"].index)
        a["t"] = ped; a["i"] = frase.index(ped)
        if len(parte) > 2: a["frente"] = parte[2]
        ps.append(a)
    if not bom: continue
    x = {"f": frase, "fonte": "Wiktionary (en): " + fonte[3:], "url": url, "pt": pt, "p": ps}
    if en: x["en"] = en
    FRA.append(x)
conf.append(("adjetivos: as frases cobrem as três declinações", {p["tipo"] for f in FRA for p in f["p"]} == set(TIPOS3)))
ADJS = {"fins": FINS, "rot": {k: AJ["fins"][k]["rotulo"] for k in AJ["fins"]}, "wpNeu": {k: {c: AJ["tabs"][k][c] for c in ("nom", "acc", "dat", "gen")} for k in TIPOS3}, "ex": EX_ADJ, "listas": LISTAS, "quando": QUANDO, "comp": COMP_WP, "frases": FRA, "cruz": {"artigos": n_art_adj, "fins": n_fim, "adjs": len(ADJ)}}

# ================= pronomes (DG08) =================
# Fontes: Wikipedia "German pronouns" (grupos, tabelas, frases de regra) e os verbetes do Wiktionary de cada pronome.
PW = D["pronomes"]
CW["paginas"]["German_pronouns"] = PW["linhas"]   # a página inteira (antes só a seção dos pessoais): as frases da seção dos reflexivos também são conferidas nela
GRUPO_PT = [("Personal", "pes", "pessoais", "aplicam-se a uma entidade, como quem fala ou terceiros"), ("Possessive", "poss", "possessivos", "descrevem a posse de objetos, instituições etc."), ("Demonstrative", "dem", "demonstrativos", ""), ("Determinative", "det", "determinativos", ""),
            ("Reflexive", "refl", "reflexivos", "o sujeito é também um dos objetos"), ("Relative", "rel", "relativos", "ligam orações"), ("Interrogative", "int", "interrogativos", "usados em perguntas, como \"quem?\""), ("Indefinite", "ind", "indefinidos", "denotam entidades de quantidades")]
GRUPOS = []
for (en, gid, pt, desc), g in zip(GRUPO_PT, PW["grupos"]):
    if not g["valor"].startswith(en + " pronouns"): erros.append("pronomes: grupo fora de ordem: " + g["valor"]); continue
    GRUPOS.append([gid, pt, g["valor"].rstrip(";."), desc])
# (24) pronomes pessoais: nominativo e genitivo da tabela da Wikipedia (ordem er, es, sie) × tabela do dicionário (ordem er, sie, es)
WPMAP = [0, 1, 2, 4, 3, 5, 6, 7, 8]
for k in ("nom", "gen"):
    cw = [tira(c) for c in PW["pes"][k]["celulas"]]
    conf.append(("pronomes pessoais, %s: Wikipedia %s × dicionário %s" % (k, cw, PRON[k]), len(cw) == 9 and all(cw[j] == PRON[k][WPMAP[j]] for j in range(9))))
# possessivo de cada pessoa: tabela "Uninflected forms" da Wikipedia (linhas = pessoa; colunas = m. e n. sg., f. sg., pl., cortesia)
PP = {k: PW["poss"][k]["celulas"] for k in "123"}
conf.append(("possessivos: na 1ª e na 2ª pessoa a tabela não separa gênero (%s, %s)" % (PP["1"][:2], PP["2"][:2]), PP["1"][0] == PP["1"][1] and PP["2"][0] == PP["2"][1]))
DONO = [PP["1"][0], PP["2"][0], PP["3"][0], PP["3"][1], PP["3"][0], PP["1"][2], PP["2"][2], PP["3"][2], PP["2"][3]]
DONO_EN = ["my", "your", "his", "her", "its", "our", "your", "their", "your"]
DONO_PT = ["meu, minha", "teu, tua; seu, sua (de você)", "dele (seu, sua)", "dela (seu, sua)", "dele, dela (de um neutro)", "nosso, nossa", "de vocês (seu, sua)", "deles, delas (seu, sua)", "do senhor, da senhora (seu, sua)"]
# o possessivo de cortesia Ihr tem tabela própria no dicionário; fica FORA de DET, para não mexer nas medidas do tema dos artigos
def tab_det(w, cls, en):
    p = D["palavras"].get(w)
    es = [e for e in (p["entradas"] if p else []) if e["classe"] in cls and e.get("det") and palavra_en(e["defs"], en)]
    if not es: erros.append("%s: sem entrada %s com tabela e '%s' na definição" % (w, cls, en)); return None
    t = {}; var = {}
    for k_en, k in K4:
        linha = [celula(v) for v in es[0]["det"][k_en]]; t[k] = [c[0] for c in linha]
        for i, c in enumerate(linha):
            if c[1]: var[k + "." + "mfnp"[i]] = c[1]
    x = {"tipo": "ein", "t": t, "en": next(d for d in es[0]["defs"] if palavra_en([d], en))[:110]}
    if var: x["var"] = var
    return x
IHR = tab_det("Ihr", ["Determiner"], "your")
if IHR: IHR["pt"] = "do senhor, da senhora (seu, sua)"
def poss_tab(w): return IHR if w == "Ihr" else DET.get(w)
POSS = []
for i, w in enumerate(DONO):
    x = poss_tab(w)
    if not x or x["tipo"] != "ein": erros.append("possessivo %s (de %s) sem tabela do tipo de ein" % (w, PRON_COLS[i][0])); continue
    es = [e for e in D["palavras"][w]["entradas"] if e["classe"] == "Determiner" and palavra_en(e["defs"], DONO_EN[i])]
    if not es: erros.append("possessivo %s: nenhuma entrada Determiner com '%s' na definição" % (w, DONO_EN[i])); continue
    POSS.append({"dono": PRON_COLS[i][0], "col": i, "poss": w, "en": DONO_EN[i], "pt": DONO_PT[i]})
# (25) a tabela de mein da Wikipedia (ordem m, n, f, pl) × dicionário
mw = {k: [PW["mein"][k]["celulas"][j] for j in (0, 2, 1, 3)] for k in ("nom", "acc", "dat", "gen")}
conf.append(("mein: Wikipedia %s × dicionário %s" % (mw, DET["mein"]["t"]), mw == DET["mein"]["t"]))
# reflexivos: pela frase da fonte, na 1ª e na 2ª pessoa são os pronomes comuns (acusativo e dativo) e na 3ª é sich; a fonte não fala do Sie de cortesia (casa vazia)
def diz_refl(f):
    p = D["palavras"].get(f)
    return bool(p) and any(re.search(r"reflexive|sel(f|ves)\b", d) for e in p["entradas"] if e["classe"] == "Pronoun" for d in e["defs"])
REFL = {"acc": [], "dat": [], "dic": {"acc": [], "dat": []}}
for i in range(9):
    for k in ("acc", "dat"):
        f = None if i == 8 else "sich" if i in (2, 3, 4, 7) else PRON[k][i]
        REFL[k].append(f); REFL["dic"][k].append(bool(f) and diz_refl(f))
sd = [d for e in D["palavras"]["sich"]["entradas"] for d in e["defs"]]
conf.append(("sich: o dicionário diz terceira pessoa, acusativo e dativo", any("third person singular or plural" in d and "in both dative and accusative" in d for d in sd)))
REFL["sichEn"] = sd[0][:160]
# demonstrativo der (e o relativo): tabelas da Wikipedia (ordem m, n, f, pl); a do artigo, da mesma seção, tem de ser a do dicionário
def reord(t): return {k: [t[k]["celulas"][j] for j in (0, 2, 1, 3)] for k in ("nom", "acc", "dat", "gen")}
conf.append(("artigo definido na seção de comparação × dicionário", reord(PW["art"]) == DET["der"]["t"]))
DEMT = reord(PW["dem"]); DEM_VAR = {}
for k in DEMT:
    for j, v in enumerate(DEMT[k]):
        if "/" in v: a, b = v.split("/"); DEMT[k][j] = a; DEM_VAR[k + "." + "mfnp"[j]] = [b]
RELT = reord(PW["rel"])
conf.append(("relativo = demonstrativo (menos a variante derer)", RELT == DEMT and DEM_VAR == {"gen.p": ["derer"]}))
def tem_def(w, padrao): return any(re.search(padrao, d) for e in D["palavras"].get(w, {"entradas": []})["entradas"] for d in e["defs"])
conf.append(("denen: dicionário diz dativo plural de der", tem_def("denen", r"dative plural of der") and DEMT["dat"][3] == "denen"))
conf.append(("dessen: dicionário diz genitivo masculino/neutro de der", tem_def("dessen", r"genitive masculine/neuter singular of der") and DEMT["gen"][0] == DEMT["gen"][2] == "dessen"))
conf.append(("deren: dicionário diz genitivo feminino e genitivo plural", tem_def("deren", r"genitive feminine singular") and tem_def("deren", r"genitive plural") and DEMT["gen"][1] == DEMT["gen"][3] == "deren"))
# interrogativos: wer e was (lista da Wikipedia); as outras formas vêm das definições dos verbetes ("accusative of wer" etc.)
conf.append(("interrogativos: a lista da fonte é Wer e Was", [re.match(r'^"(\w+)\?"', x["valor"]).group(1) for x in PW["int_lista"]] == ["Wer", "Was"]))
INT = {"wer": {"pt": "quem", "nom": "wer", "acc": "wen" if tem_def("wen", r"accusative of wer") else None, "dat": "wem" if tem_def("wem", r"dative of wer") else None, "gen": "wessen" if tem_def("wessen", r"genitive of wer") else None},
       "was": {"pt": "o quê, que", "nom": "was", "acc": None, "dat": None, "gen": "wessen" if tem_def("wessen", r"genitive of was") else None}}
conf.append(("wer: as quatro formas têm definição no dicionário", all(INT["wer"][k] for k in ("acc", "dat", "gen")) and tem_def("wer", r"\(interrogative\) who") and tem_def("was", r"\(interrogative\) what")))
# indefinidos: palavra, palavra em inglês que tem de estar numa definição de Pronoun, tradução
IND_PT = [["man", "one", "se; a gente (as pessoas em geral)"], ["jemand", "someone", "alguém"], ["niemand", "nobody", "ninguém"], ["etwas", "something", "algo, alguma coisa"], ["nichts", "nothing", "nada"], ["alles", "everything", "tudo"]]
IND = []
for w, en, pt in IND_PT:
    p = D["palavras"].get(w); es = [e for e in (p["entradas"] if p else []) if e["classe"] == "Pronoun" and palavra_en(e["defs"], en)]
    if not es: erros.append("indefinido %s: nenhuma entrada Pronoun com '%s'" % (w, en)); continue
    IND.append({"w": w, "pt": pt, "en": next(d for d in es[0]["defs"] if palavra_en([d], en))[:150], "ipa": p["pronuncia"][0]["valores"][0] if p["pronuncia"] else ""})
# frases das fontes com os pronomes marcados: [frase, fonte, [[pedaço, tipo, …]], tradução do site]
#   pes: [pedaço, "pes", caso, coluna]   refl: [pedaço, "refl", caso, coluna]   poss: [pedaço, "poss", possessivo]   dem / int / ind: [pedaço, tipo]
FRP_PT = [
 ["Morgen gehe ich zur Schule.", "wt:ich", [["ich", "pes", "nom", 0]], "Amanhã eu vou à escola."],
 ["Ist sie noch krank?", "wt:sie", [["sie", "pes", "nom", 3]], "Ela ainda está doente?"],
 ["Das ist meine Katze. Sie heißt Lili.", "wt:sie", [["Das", "dem"], ["meine", "poss", "mein"], ["Sie", "pes", "nom", 3]], "Esta é a minha gata. Ela se chama Lili."],
 ["Ich suche Vanessa. Hast du sie gesehen?", "wt:sie", [["Ich", "pes", "nom", 0], ["du", "pes", "nom", 1], ["sie", "pes", "acc", 3]], "Estou procurando a Vanessa. Você a viu?"],
 ["Ich suche meine Brieftasche. Hast du sie gesehen?", "wt:sie", [["Ich", "pes", "nom", 0], ["meine", "poss", "mein"], ["du", "pes", "nom", 1], ["sie", "pes", "acc", 3]], "Estou procurando a minha carteira. Você a viu?"],
 ["Hast du ihr das Buch gegeben?", "wt:ihr", [["du", "pes", "nom", 1], ["ihr", "pes", "dat", 3]], "Você deu o livro a ela?"],
 ["Laura hat mir ihr neues Auto gezeigt.", "wt:ihr", [["mir", "pes", "dat", 0], ["ihr", "poss", "ihr"]], "A Laura me mostrou o carro novo dela."],
 ["Die Kinder spielen mit ihrem Hund.", "wt:ihr", [["ihrem", "poss", "ihr"]], "As crianças brincam com o cachorro delas."],
 ["Die Katze spielt oft mit ihren Spielsachen.", "wt:ihr", [["ihren", "poss", "ihr"]], "A gata brinca muitas vezes com os brinquedos dela."],
 ["Der Kater spielt oft mit seinen Spielsachen.", "wt:sein", [["seinen", "poss", "sein"]], "O gato brinca muitas vezes com os brinquedos dele."],
 ["Daniel schickt seiner Schwester eine SMS.", "wt:sein", [["seiner", "poss", "sein"]], "O Daniel manda uma mensagem à irmã dele."],
 ["Wer hat das gesagt?", "wt:wer", [["Wer", "int"], ["das", "dem"]], "Quem disse isso?"],
 ["Was machst du heute?", "wt:was", [["Was", "int"], ["du", "pes", "nom", 1]], "O que você vai fazer hoje?"],
 ["Wen hast du gefragt?", "wt:wen", [["Wen", "int"], ["du", "pes", "nom", 1]], "A quem você perguntou?"],
 ["Welche Farbe hat dein Kleid?", "wt:welcher", [["Welche", "int"], ["dein", "poss", "dein"]], "De que cor é o seu vestido?"],
 ["Manchmal muss man Kompromisse machen.", "wt:man", [["man", "ind"]], "Às vezes é preciso fazer concessões."],
 ["Zumindest sagt man das so...", "wt:man", [["man", "ind"], ["das", "dem"]], "Pelo menos é assim que se diz..."],
 ["Liebst du mich?", "wt:mich", [["du", "pes", "nom", 1], ["mich", "pes", "acc", 0]], "Você me ama?"],
 ["Ich frage mich warum.", "wt:mich", [["Ich", "pes", "nom", 0], ["mich", "refl", "acc", 0]], "Eu me pergunto por quê."],
 ["Ich liebe dich nicht, wenn du mich nicht liebst.", "wt:dich", [["Ich", "pes", "nom", 0], ["dich", "pes", "acc", 1], ["du", "pes", "nom", 1], ["mich", "pes", "acc", 0]], "Eu não te amo se você não me ama."],
 ["Er gab es mir.", "wt:mir", [["Er", "pes", "nom", 2], ["es", "pes", "acc", 4], ["mir", "pes", "dat", 0]], "Ele o deu a mim."],
 ["Mir ist kalt.", "wt:mir", [["Mir", "pes", "dat", 0]], "Estou com frio."],
 ["Ich suche Matthias. Hast du ihn gesehen?", "wt:ihn", [["Ich", "pes", "nom", 0], ["du", "pes", "nom", 1], ["ihn", "pes", "acc", 2]], "Estou procurando o Matthias. Você o viu?"],
 ["Ich suche den Dosenöffner. Hast du ihn gesehen?", "wt:ihn", [["Ich", "pes", "nom", 0], ["du", "pes", "nom", 1], ["ihn", "pes", "acc", 2]], "Estou procurando o abridor de latas. Você o viu?"],
 ["Könntest du ihm deinen Stift geben?", "wt:ihm", [["du", "pes", "nom", 1], ["ihm", "pes", "dat", 2], ["deinen", "poss", "dein"]], "Você poderia dar a sua caneta a ele?"],
 ["Schnell! Gib ihm das!", "wt:ihm", [["ihm", "pes", "dat", 2], ["das", "dem"]], "Rápido! Dê isso a ele!"],
 ["Was möchten Sie, Frau Wagner?", "wt:Sie", [["Was", "int"], ["Sie", "pes", "nom", 8]], "O que a senhora deseja, senhora Wagner?"],
 ["Wo ist Ihr Wagen, Frau Wagner?", "wt:Ihr", [["Ihr", "poss", "Ihr"]], "Onde está o seu carro, senhora Wagner?"],
 ["Es ist gar niemand da.", "wt:niemand", [["niemand", "ind"]], "Não há absolutamente ninguém aí."],
 ["Ich weiß, dass ich nichts weiß.", "wt:nichts", [["Ich", "pes", "nom", 0], ["ich", "pes", "nom", 0], ["nichts", "ind"]], "Eu sei que nada sei."],
 ["Alles ist gut.", "wt:alles", [["Alles", "ind"]], "Tudo está bem."],
 ["Das ist mein Haus.", "wt:das", [["Das", "dem"], ["mein", "poss", "mein"]], "Esta é a minha casa."],
 ["Das sind meine Freunde.", "wt:das", [["Das", "dem"], ["meine", "poss", "mein"]], "Estes são os meus amigos."],
 ["Er weiß das bereits.", "wt:das", [["Er", "pes", "nom", 2], ["das", "dem"]], "Ele já sabe disso."],
 ["Du hast es selbst zugegeben.", "wt:selbst", [["Du", "pes", "nom", 1], ["es", "pes", "acc", 4]], "Você mesmo o admitiu."],
 ["Eure Zeit ist um.", "wt:euer", [["Eure", "poss", "euer"]], "O tempo de vocês acabou."],
 ["Er liebt sich", "wp:German_pronouns", [["Er", "pes", "nom", 2], ["sich", "refl", "acc", 2]], "Ele se ama (ama a si mesmo)."],
 ["Sie verstecken sich", "wp:German_pronouns", [["Sie", "pes", "nom", 7], ["sich", "refl", "acc", 7]], "Eles se escondem."],
 ["Sie hat sich ein Bild gekauft.", "wp:German_pronouns", [["Sie", "pes", "nom", 3], ["sich", "refl", "dat", 3]], "Ela comprou um quadro para si."],
 ["Wann ist dein Geburtstag?", "wp:German_pronouns", [["dein", "poss", "dein"]], "Quando é o seu aniversário?"],
 ["Er ist morgen.", "wp:German_pronouns", [["Er", "pes", "nom", 2]], "É amanhã (ao pé da letra: ele é amanhã)."],
 ["Ich rufe ihn.", "wp:German_pronouns", [["Ich", "pes", "nom", 0], ["ihn", "pes", "acc", 2]], "Eu o chamo."],
]
def formas_tab(x): return {f for k in ("nom", "acc", "dat", "gen") for f in x["t"][k] if f} | {f for v in x.get("var", {}).values() for f in v}
def casas_tab(x, f): return [[k, j] for k in ("nom", "acc", "dat", "gen") for j in range(4) if x["t"][k][j] == f or f in x.get("var", {}).get(k + "." + "mfnp"[j], [])]
DEMX = {"t": DEMT, "var": DEM_VAR}
FRP = []
for frase, fonte, partes, pt in FRP_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de pronome que não está na fonte %s: %s" % (fonte, frase)); continue
    ps = []; bom = True
    for parte in partes:
        ped, tipo = parte[0], parte[1]; ii = [m.start() for m in re.finditer(r"(?<!\w)%s(?!\w)" % re.escape(ped), frase)]
        if len(ii) != 1: erros.append("frase '%s': pedaço '%s' aparece %d vezes como palavra inteira" % (frase, ped, len(ii))); bom = False; continue
        ini = ii[0] == 0 or frase[:ii[0]].rstrip()[-1:] in ".!?"   # começo de frase: a maiúscula pode ser só da posição
        cands = [ped, ped[0].lower() + ped[1:]] if ini else [ped]
        x = {"t": ped, "i": ii[0], "tipo": tipo}
        if tipo in ("pes", "refl"):
            caso, col = parte[2], parte[3]; tab = PRON if tipo == "pes" else REFL
            if tab[caso][col] not in cands: erros.append("frase '%s': '%s' não é %s %s da coluna %d (%s)" % (frase, ped, tipo, caso, col, tab[caso][col])); bom = False; continue
            x.update(caso=caso, col=col, f=tab[caso][col])
        elif tipo == "poss":
            tb = poss_tab(parte[2]); f = next((c for c in cands if tb and c in formas_tab(tb)), None)
            if not f or parte[2] not in DONO: erros.append("frase '%s': '%s' não é forma do possessivo %s" % (frase, ped, parte[2])); bom = False; continue
            x.update(id=parte[2], f=f, casas=casas_tab(tb, f))
        elif tipo == "dem":
            f = next((c for c in cands if c in formas_tab(DEMX)), None)
            if not f: erros.append("frase '%s': '%s' não é forma do demonstrativo der" % (frase, ped)); bom = False; continue
            x.update(f=f, casas=casas_tab(DEMX, f))
        elif tipo == "int":
            f = next((c for c in cands if c in [INT[q][k] for q in INT for k in ("nom", "acc", "dat", "gen")] or c in formas_tab(DET["welcher"])), None)
            if not f: erros.append("frase '%s': '%s' não é interrogativo das tabelas" % (frase, ped)); bom = False; continue
            x.update(f=f, id=next((q for q in ("wer", "was") if f in [INT[q][k] for k in ("nom", "acc", "dat")]), "welcher"))
        elif tipo == "ind":
            f = next((c for c in cands if c in [y["w"] for y in IND]), None)
            if not f: erros.append("frase '%s': '%s' não é indefinido da lista" % (frase, ped)); bom = False; continue
            x.update(f=f)
        else: erros.append("frase '%s': tipo desconhecido %s" % (frase, tipo)); bom = False; continue
        ps.append(x)
    if not bom: continue
    y = {"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "p": sorted(ps, key=lambda q: q["i"])}
    if en: y["en"] = en
    FRP.append(y)
conf.append(("pronomes: as frases cobrem pessoal, possessivo, reflexivo, demonstrativo, interrogativo e indefinido", {q["tipo"] for f in FRP for q in f["p"]} == {"pes", "poss", "refl", "dem", "int", "ind"}))
er_def = [d for e in D["palavras"]["er"]["entradas"] if e["classe"] == "Pronoun" for d in e["defs"] if "is masculine (der)" in d and d.startswith("(personal) it")]
if len(er_def) != 1: erros.append("verbete er: não achei a definição 'it (when the grammatical gender … is masculine (der))'")
PRONS = {"erEn": (er_def or [""])[0], "intLista": [x["valor"] for x in PW["int_lista"]], "grupos": GRUPOS, "poss": POSS, "ihr": IHR, "meinWp": mw, "refl": REFL, "dem": DEMX, "int": INT, "ind": IND, "frases": FRP, "demLista": [x["valor"] for x in PW["dem_lista"]]}

# ================= verbos (DG09 em diante) =================
# Cada verbo: tabela "Conjugation of …" do verbete (presente, pretérito, os dois subjuntivos, imperativo, particípios, auxiliar).
# À mão: a palavra em inglês que tem de estar numa definição do verbete e a tradução. Verbo novo entra por esta lista.
V_PT = [["sein", "be", "ser, estar"], ["haben", "have", "ter"], ["werden", "become", "tornar-se, ficar"], ["machen", "make", "fazer"], ["sagen", "say", "dizer"], ["gehen", "go", "ir, andar"],
 ["kommen", "come", "vir"], ["sehen", "see", "ver"], ["geben", "give", "dar"], ["nehmen", "take", "pegar, tomar"], ["sprechen", "speak", "falar"], ["essen", "eat", "comer"], ["lesen", "read", "ler"],
 ["fahren", "go", "ir (de veículo), dirigir"], ["schlafen", "sleep", "dormir"], ["laufen", "run", "correr, andar"], ["tragen", "carry", "carregar, usar (roupa)"], ["helfen", "help", "ajudar"], ["wissen", "know", "saber"],
 ["arbeiten", "work", "trabalhar"], ["lernen", "learn", "aprender, estudar"], ["wohnen", "live", "morar"], ["spielen", "play", "brincar, jogar, tocar"], ["kaufen", "buy", "comprar"], ["fragen", "ask", "perguntar"],
 ["antworten", "answer", "responder"], ["finden", "find", "achar, encontrar"], ["trinken", "drink", "beber"], ["schreiben", "write", "escrever"], ["bleiben", "remain", "ficar, permanecer"], ["heißen", "called", "chamar-se"],
 ["leben", "live", "viver"], ["lieben", "love", "amar"], ["hören", "hear", "ouvir"], ["öffnen", "open", "abrir"], ["warten", "wait", "esperar"], ["reisen", "travel", "viajar"], ["tanzen", "dance", "dançar"],
 ["sitzen", "sit", "estar sentado"], ["stehen", "stand", "estar de pé, ficar"], ["denken", "think", "pensar"], ["bringen", "bring", "trazer, levar"], ["kennen", "know", "conhecer"], ["treffen", "meet", "encontrar (alguém), acertar"],
 ["vergessen", "forget", "esquecer"], ["fallen", "fall", "cair"], ["halten", "hold", "segurar, manter"], ["lassen", "let", "deixar"], ["tun", "do", "fazer"], ["brauchen", "need", "precisar de"], ["suchen", "search", "procurar"],
 ["zeigen", "show", "mostrar"], ["glauben", "believe", "acreditar"], ["danken", "thank", "agradecer"], ["folgen", "follow", "seguir"], ["gefallen", "please", "agradar"], ["raten", "advise", "aconselhar; adivinhar"],
 ["rechnen", "calculate", "calcular, fazer contas"], ["zeichnen", "draw", "desenhar"], ["studieren", "study", "estudar (na faculdade)"], ["können", "can", "poder, saber (fazer)"], ["müssen", "must", "ter de"],
 ["wollen", "want", "querer"], ["sollen", "should", "dever"], ["dürfen", "allowed", "poder (ter permissão)"], ["mögen", "like", "gostar de"], ["anfangen", "begin", "começar"], ["aufstehen", "get up", "levantar-se"],
 ["einkaufen", "shop", "fazer compras"], ["anrufen", "call", "telefonar para"], ["mitkommen", "come along", "vir junto"], ["ankommen", "arrive", "chegar"], ["fernsehen", "watch", "ver televisão"], ["zumachen", "close", "fechar"],
 ["aufmachen", "open", "abrir"], ["verstehen", "understand", "entender"], ["bekommen", "receive", "receber, ganhar"], ["beginnen", "begin", "começar"], ["besuchen", "visit", "visitar"], ["erzählen", "tell", "contar (uma história)"],
 ["verkaufen", "sell", "vender"], ["gehören", "belong", "pertencer"], ["entdecken", "discover", "descobrir"], ["waschen", "wash", "lavar"], ["backen", "bake", "assar (pão, bolo)"], ["atmen", "breathe", "respirar"],
 ["sammeln", "collect", "colecionar, juntar"], ["wandern", "hike", "fazer caminhada"], ["handeln", "act", "agir; negociar"], ["singen", "sing", "cantar"]]
VW = D["verbos"]; CW["paginas"]["German_conjugation"] = VW["linhas"]
PESV = ["1|s", "2|s", "3|s", "1|p", "2|p", "3|p"]; PRONV = ["ich", "du", "er", "wir", "ihr", "sie"]
VERB = {}; cab_div = []
def v_formas(c, tag, pron=None, w=""):
    r = []
    for f in c["formas"].get(tag, []):
        if pron:
            if not f.startswith(pron + " "): erros.append("verbo %s: a forma '%s' (%s) não começa pelo pronome %s" % (w, f, tag, pron)); continue
            f = f[len(pron) + 1:]
        f = re.sub(r"\s*\((du|ihr)\)$", "", f).strip()
        if f and f not in r: r.append(f)
    return r
def faz_verbo(w, en, pt, tipo=None):
    """uma entrada de verbo copiada da tabela do verbete; tipo "sep" ou "ins" escolhe, num verbete com as duas, a entrada separável ou a inseparável"""
    p = D["palavras"].get(w)
    if not p: erros.append("verbo sem verbete baixado: " + w); return None
    es = [e for e in p["entradas"] if e["classe"] == "Verb" and e.get("conj") and palavra_en(e["defs"], en)]
    if tipo: es = [e for e in es if any(f.count(" ") >= 2 for f in e["conj"]["formas"].get("3|s|pres", [])) == (tipo == "sep")]
    if not es: erros.append("verbo %s: nenhuma entrada Verb com tabela e com '%s' na definição (%s)" % (w, en, [e["defs"][:3] for e in p["entradas"] if e["classe"] == "Verb"][:2])); return None
    e = es[0]; c = e["conj"]
    mt = re.match(r"^Conjugation of (\S+) \((.*), auxiliary (.*)\)$", c["titulo"])
    if not mt or mt.group(1) != w: erros.append("verbo %s: título da tabela fora do formato: %s" % (w, c["titulo"])); return None
    x = {"pt": pt, "en": next(d for d in e["defs"] if palavra_en([d], en))[:110], "ipa": (p["pronuncia"][0]["valores"][0] if p["pronuncia"] else ""), "classe": mt.group(2), "aux": [a.strip() for a in mt.group(3).split(" or ")]}
    for nome, suf in (("pres", "pres"), ("pret", "pret"), ("sub1", "sub:I"), ("sub2", "sub:II")):
        x[nome] = [v_formas(c, PESV[i] + "|" + suf, PRONV[i], w) for i in range(6)]
        if any(not f for f in x[nome]): erros.append("verbo %s: casa vazia em %s" % (w, nome))
    x["imp"] = {"s": v_formas(c, "s|imp"), "p": v_formas(c, "p|imp")}; x["part1"] = v_formas(c, "pres|part"); x["part2"] = v_formas(c, "past|part")
    if not x["imp"]["s"] or not x["imp"]["p"] or not x["part2"]:
        if mt.group(2) != "preterite-present": erros.append("verbo %s: sem imperativo ou particípio na tabela" % w)
    x["sep"] = any(" " in f for l in x["pres"] for f in l)
    if x["sep"] and not all(len(f.split(" ")) == 2 and w == f.split(" ")[1] + w[len(f.split(" ")[1]):] and w.startswith(f.split(" ")[1]) for l in x["pres"] for f in l): erros.append("verbo separável %s: a partícula das formas não é o começo do infinitivo" % w)
    x["nota2"] = c["notas"].get("1", "")
    x["k2en"] = next((v_ for v_ in c["notas"].values() if "würde" in v_), "")   # DG12: a nota da tabela sobre o Konjunktiv II (nem sempre é a nota 1)
    # DG10: o infinitivo com zu, as formas de fim de oração (tabela "Subordinate-clause forms") e o prefixo
    x["zu"] = [f for f in c["formas"].get("zu", [])]
    ets = [(m.group(1), m.group(2)) for et in p.get("etimologia", []) for m in re.finditer(r"(?<![A-Za-zäöüß])([a-zäöüß]+)-? (?:\([^)]*\) )?\+\u200e ([a-zäöüß]+)", et) if m.group(1) + m.group(2) == w]
    x["et"] = {"pre": ets[0][0], "base": ets[0][1]} if ets else None
    if x["sep"]:
        part = x["pres"][0][0].split(" ")[1]; x["pre"] = part; x["base"] = w[len(part):]
        if x["et"] and x["et"]["pre"] != part: erros.append("verbo %s: a partícula das formas (%s) não é o prefixo da etimologia (%s)" % (w, part, x["et"]["pre"]))
        dep = c.get("dep") or {}
        x["dep"] = []
        for i in range(6):
            fs = [re.sub(r"^dass %s " % PRONV[i], "", f) for f in dep.get(PESV[i] + "|dep|pres", []) if f.startswith("dass %s " % PRONV[i])]
            if not fs: erros.append("verbo separável %s: sem forma de fim de oração na pessoa %d" % (w, i))
            x["dep"].append(fs)
        if not x["zu"]: erros.append("verbo separável %s: sem infinitivo com zu na tabela" % w)
    else:
        x["pre"] = x["et"]["pre"] if x["et"] else None; x["base"] = x["et"]["base"] if x["et"] else None
    if tipo: x["ipa"] = ""   # verbete com duas entradas: a lista de pronúncias da página não diz de qual entrada é cada uma
    # cruzamento: o cabeçalho do verbete (3ª do singular do presente, pretérito, particípio) × a tabela do mesmo verbete
    hv = e.get("verbo", {})
    for rot, lst, onde in (("third-person singular present", hv.get("third-person singular present", []), x["pres"][2]), ("past tense", hv.get("past tense", []), x["pret"][0]), ("past participle", hv.get("past participle", []), x["part2"])):
        junta = lambda f: f if not x["sep"] or " " not in f else f.split(" ")[1] + f.split(" ")[0]
        for f in lst:
            if f not in onde and f not in [junta(g) for g in onde]: cab_div.append([w, rot, f, onde])
    return x
V2_PT = [["aufhören", "stop", "parar, cessar"], ["mitnehmen", "take", "levar junto"], ["zurückkommen", "return", "voltar"], ["ausgehen", "go", "sair"], ["einladen", "invite", "convidar"],
 ["zuhören", "listen", "escutar, prestar atenção"], ["abfahren", "depart", "partir"], ["aussehen", "look", "parecer, ter aparência de"], ["mitbringen", "bring", "trazer junto"], ["vorstellen", "introduce", "apresentar"],
 ["fangen", "catch", "pegar, apanhar"], ["rufen", "call", "chamar, gritar"], ["zählen", "count", "contar"], ["decken", "cover", "cobrir"], ["laden", "load", "carregar"], ["stellen", "put", "pôr (em pé), colocar"],
 ["verbrauchen", "consume", "consumir, gastar"], ["verraten", "betray", "trair; revelar"], ["empfehlen", "advise", "recomendar"], ["zerstören", "destroy", "destruir"], ["entstehen", "arise", "surgir"],
 ["erklären", "explain", "explicar"], ["bezahlen", "pay", "pagar"], ["versuchen", "try", "tentar"], ["erfahren", "learn", "ficar sabendo, descobrir"], ["besprechen", "discuss", "discutir, conversar sobre"],
 ["brennen", "burn", "queimar, arder"], ["verbrennen", "burn", "queimar (algo)"]]
VERB2 = {}
for w, en, pt in V_PT + V2_PT:
    x = faz_verbo(w, en, pt)
    if x: (VERB if [w, en, pt] in V_PT else VERB2)[w] = x
conf.append(("verbos: 3ª do singular do presente do cabeçalho de cada verbete × tabela do mesmo verbete (%s)" % [d for d in cab_div if d[1].startswith("third")], not [d for d in cab_div if d[1].startswith("third")]))
# os modelos da Wikipedia (11 verbos) × as tabelas do dicionário: cada forma escrita na Wikipedia tem de ser uma das que o dicionário dá na mesma casa
def wp_vars(v):
    v = re.sub(r"\s*\(archaic [^)]*\)", "", v); r = []
    for q in v.split("/"):
        m = re.match(r"^(.*)\((\w+)\)(.*)$", q.strip())
        r += [m.group(1) + m.group(3), m.group(1) + m.group(2) + m.group(3)] if m else [q.strip()]
    return [q for q in r if q]
MODELOS = {}; cruz_mod = {"pres": [0, 0, []], "pret": [0, 0, []], "sub1": [0, 0, []], "sub2": [0, 0, []]}
for w, mdl in VW["modelos"].items():
    if w not in VERB: erros.append("modelo da Wikipedia sem verbo no banco: " + w); continue
    MODELOS[w] = {"titulo": mdl["titulo"], "pres": mdl["linhas"]["pres"]["celulas"]}
    for t in cruz_mod:
        if t not in mdl["linhas"]: continue
        for i, cel_ in enumerate(mdl["linhas"][t]["celulas"]):
            for f in wp_vars(cel_):
                cruz_mod[t][0] += 1
                if f in VERB[w][t][i]: cruz_mod[t][1] += 1
                else: cruz_mod[t][2].append("%s %s %d: %s × %s" % (w, t, i, f, VERB[w][t][i]))
conf.append(("verbos-modelo da Wikipedia × dicionário, presente: %d de %d (%s)" % (cruz_mod["pres"][1], cruz_mod["pres"][0], cruz_mod["pres"][2]), cruz_mod["pres"][0] >= 66 and cruz_mod["pres"][1] == cruz_mod["pres"][0]))
PES_PT = ["1ª do singular", "2ª do singular, informal", "2ª do singular, informal (em cartas)", "2ª de cortesia", "3ª do singular", "1ª do plural", "2ª do plural", "3ª do plural"]
if len(VW["pessoas"]) != len(PES_PT): erros.append("verbos: a lista de pessoas da Wikipedia tem %d linhas, e não %d" % (len(VW["pessoas"]), len(PES_PT)))
# frases das fontes com o verbo no presente marcado: [frase, fonte, [[pedaço, infinitivo, pessoa (0 = ich … 5 = sie/Sie)]], tradução do site]
FRV_PT = [
 ["Ich gehe jetzt.", "wt:gehen", [["gehe", "gehen", 0]], "Eu vou embora agora."],
 ["Wann geht dein Zug?", "wt:gehen", [["geht", "gehen", 2]], "Quando parte o seu trem?"],
 ["Wie geht es dir?", "wt:gehen", [["geht", "gehen", 2]], "Como vai você?"],
 ["Er sieht nicht gut.", "wt:sehen", [["sieht", "sehen", 2]], "Ele não enxerga bem."],
 ["Es gibt kein Wasser in dieser Wüste.", "wt:geben", [["gibt", "geben", 2]], "Não há água neste deserto."],
 ["Die Polizei nimmt die Angriffe ernst.", "wt:nehmen", [["nimmt", "nehmen", 2]], "A polícia leva os ataques a sério."],
 ["Ich spreche Deutsch.", "wt:sprechen", [["spreche", "sprechen", 0]], "Eu falo alemão."],
 ["Er isst gern Schokolade.", "wt:essen", [["isst", "essen", 2]], "Ele gosta de comer chocolate."],
 ["Ich esse einen Apfel.", "wt:essen", [["esse", "essen", 0]], "Eu estou comendo uma maçã."],
 ["Ich lese gerne Autobiographien.", "wt:lesen", [["lese", "lesen", 0]], "Eu gosto de ler autobiografias."],
 ["Der Fuchs fährt aus dem Bau.", "wt:fahren", [["fährt", "fahren", 2]], "A raposa sai disparada da toca."],
 ["Das Projekt läuft erfolgreich.", "wt:laufen", [["läuft", "laufen", 2]], "O projeto anda com sucesso."],
 ["Vorsicht, er trägt eine Waffe!", "wt:tragen", [["trägt", "tragen", 2]], "Cuidado, ele está carregando uma arma!"],
 ["Die Bäume tragen im Herbst Früchte.", "wt:tragen", [["tragen", "tragen", 5]], "As árvores dão frutos no outono."],
 ["Ich weiß, wo du bist.", "wt:wissen", [["weiß", "wissen", 0], ["bist", "sein", 1]], "Eu sei onde você está."],
 ["Ich lerne Spanisch.", "wt:lernen", [["lerne", "lernen", 0]], "Eu estou aprendendo espanhol."],
 ["Ich wohne in Berlin.", "wt:wohnen", [["wohne", "wohnen", 0]], "Eu moro em Berlim."],
 ["Die Kinder spielen draußen.", "wt:spielen", [["spielen", "spielen", 5]], "As crianças estão brincando lá fora."],
 ["Die Katze spielt mit einer Schnur.", "wt:spielen", [["spielt", "spielen", 2]], "A gata brinca com um barbante."],
 ["Sie kauft ein Auto.", "wt:kaufen", [["kauft", "kaufen", 2]], "Ela está comprando um carro."],
 ["Ich kaufe meinem Sohn einen Computer.", "wt:kaufen", [["kaufe", "kaufen", 0]], "Eu estou comprando um computador para o meu filho."],
 ["Findest du mich interessant?", "wt:finden", [["Findest", "finden", 1]], "Você me acha interessante?"],
 ["Sie schreibt ihren Namen an die Tafel.", "wt:schreiben", [["schreibt", "schreiben", 2]], "Ela escreve o nome dela na lousa."],
 ["Wie schreibt man das?", "wt:schreiben", [["schreibt", "schreiben", 2]], "Como se escreve isso?"],
 ["Lebt dein Uropa noch?", "wt:leben", [["Lebt", "leben", 2]], "O seu bisavô ainda está vivo?"],
 ["Ich liebe dich.", "wt:lieben", [["liebe", "lieben", 0]], "Eu te amo."],
 ["Liebst du mich?", "wt:lieben", [["Liebst", "lieben", 1]], "Você me ama?"],
 ["Ich stehe an der Ecke.", "wt:stehen", [["stehe", "stehen", 0]], "Eu estou parado na esquina."],
 ["Die Waschmaschine steht im Bad.", "wt:stehen", [["steht", "stehen", 2]], "A máquina de lavar fica no banheiro."],
 ["Ich denke, also bin ich.", "wt:denken", [["denke", "denken", 0], ["bin", "sein", 0]], "Penso, logo existo."],
 ["Diese Münze bringt mir Glück.", "wt:bringen", [["bringt", "bringen", 2]], "Esta moeda me traz sorte."],
 ["Ich treffe eine Entscheidung.", "wt:treffen", [["treffe", "treffen", 0]], "Eu tomo uma decisão."],
 ["Neujahr fällt dieses Jahr auf einen Montag.", "wt:fallen", [["fällt", "fallen", 2]], "O Ano-Novo cai numa segunda-feira este ano."],
 ["Der Wein hält mich jung.", "wt:halten", [["hält", "halten", 2]], "O vinho me mantém jovem."],
 ["Ich brauche deine Hilfe.", "wt:brauchen", [["brauche", "brauchen", 0]], "Eu preciso da sua ajuda."],
 ["Glaubst du an Engel?", "wt:glauben", [["Glaubst", "glauben", 1]], "Você acredita em anjos?"],
 ["Diese Hose gefällt mir.", "wt:gefallen", [["gefällt", "gefallen", 2]], "Gosto desta calça (ao pé da letra: esta calça me agrada)."],
 ["Das rätst du nie.", "wt:raten", [["rätst", "raten", 1]], "Isso você nunca vai adivinhar."],
 ["Sie studiert Chemie.", "wt:studieren", [["studiert", "studieren", 2]], "Ela estuda química (na faculdade)."],
 ["Seit wann studierst du?", "wt:studieren", [["studierst", "studieren", 1]], "Desde quando você estuda (na faculdade)?"],
 ["Das Buch gehört mir.", "wt:gehören", [["gehört", "gehören", 2]], "O livro me pertence."],
 ["Es ist Freitag.", "wt:sein", [["ist", "sein", 2]], "É sexta-feira."],
 ["Ich habe ein Auto.", "wt:haben", [["habe", "haben", 0]], "Eu tenho um carro."],
 ["Sie hat braune Haare.", "wt:haben", [["hat", "haben", 2]], "Ela tem cabelo castanho."],
 ["Es wird heißer.", "wt:werden", [["wird", "werden", 2]], "Está ficando mais quente."],
 ["Wir müssen es machen.", "wt:müssen", [["müssen", "müssen", 3]], "Nós temos de fazer isso."],
 ["Ich mag keinen Käse.", "wt:mögen", [["mag", "mögen", 0]], "Eu não gosto de queijo."],
 ["Ich will doch nur das Beste.", "wt:wollen", [["will", "wollen", 0]], "Eu só quero o melhor."],
 ["Ja, du darfst.", "wt:dürfen", [["darfst", "dürfen", 1]], "Sim, você pode."],
 ["Er versteht viel von Autos.", "wt:verstehen", [["versteht", "verstehen", 2]], "Ele entende muito de carros."],
 ["Die Kollegin erzählt von ihrem Urlaub.", "wt:erzählen", [["erzählt", "erzählen", 2]], "A colega conta das férias dela."],
 ["Der Ball ist rund.", "wp:German_conjugation", [["ist", "sein", 2]], "A bola é redonda."],
 ["Ich kaufe das Buch.", "wp:German_conjugation", [["kaufe", "kaufen", 0]], "Eu compro o livro."],
 ["Morgen kaufe ich Lebensmittel.", "wp:German_conjugation", [["kaufe", "kaufen", 0]], "Amanhã eu compro mantimentos."],
 ["Er nimmt das Buch", "wp:German_conjugation", [["nimmt", "nehmen", 2]], "Ele pega o livro."],
 ["Sie sprechen Deutsch.", "wp:German_pronouns", [["sprechen", "sprechen", 5]], "Eles falam alemão (ou: o senhor fala alemão)."],
]
FRV = []
for frase, fonte, partes, pt in FRV_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de verbo que não está na fonte %s: %s" % (fonte, frase)); continue
    ps = []; bom = True
    for ped, inf, pes in partes:
        ii = [m.start() for m in re.finditer(r"(?<!\w)%s(?!\w)" % re.escape(ped), frase)]
        if len(ii) != 1: erros.append("frase '%s': pedaço '%s' aparece %d vezes como palavra inteira" % (frase, ped, len(ii))); bom = False; continue
        if inf not in VERB: erros.append("frase '%s': verbo fora do banco: %s" % (frase, inf)); bom = False; continue
        ini = ii[0] == 0 or frase[:ii[0]].rstrip()[-1:] in ".!?"; cands = [ped, ped[0].lower() + ped[1:]] if ini else [ped]
        f = next((c for c in cands if c in VERB[inf]["pres"][pes]), None)
        if not f: erros.append("frase '%s': '%s' não é o presente de %s na pessoa %d (%s)" % (frase, ped, inf, pes, VERB[inf]["pres"][pes])); bom = False; continue
        ps.append({"t": ped, "i": ii[0], "v": inf, "p": pes, "f": f, "pessoas": [k for k in range(6) if f in VERB[inf]["pres"][k]]})
    if not bom: continue
    FRV.append({"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "p": sorted(ps, key=lambda q: q["i"]), **({"en": en} if en else {})})
VERBS = {"modelos": MODELOS, "padroes": [x["valor"] for x in VW["padroes"]], "pessoas": [[x["valor"], PES_PT[i]] for i, x in enumerate(VW["pessoas"])], "ex": [x["valor"] for x in VW["ex"]], "frases": FRV,
         "cruz": {k: [v[0], v[1], v[2]] for k, v in cruz_mod.items()}, "cabDiv": cab_div}

# ================= verbos separáveis e inseparáveis (DG10) =================
SW = D["separaveis"]; TV = dict(VERB); TV.update(VERB2)
INS_PREF = re.findall(r"(?<![a-z])([a-z]+)-", NOTAS["ins_lista"]["valor"] if isinstance(NOTAS.get("ins_lista"), dict) else NOTAS["ins_lista"])
if INS_PREF != ["ver", "ge", "be", "er", "ent", "emp", "zer"]: erros.append("separáveis: lista de prefixos inseparáveis da fonte diferente do esperado: %s" % INS_PREF)
# verbos com as duas entradas no dicionário (separável e inseparável): [verbo, palavra em inglês da definição, tradução, tipo]
VD_PT = [["umfahren", "around", "contornar, desviar de (dirigindo)", "ins"], ["umfahren", "knock", "atropelar, derrubar (dirigindo)", "sep"],
         ["übersetzen", "translate", "traduzir", "ins"], ["übersetzen", "cross", "atravessar (de barco)", "sep"]]
DUPLOS = {}
for w, en, pt, tipo in VD_PT:
    x = faz_verbo(w, en, pt, tipo)
    if x:
        if x["sep"] != (tipo == "sep"): erros.append("verbo duplo %s: a entrada escolhida não é %s" % (w, tipo))
        DUPLOS.setdefault(w, {})[tipo] = x
# pronúncia dos verbos duplos: a página dá um bloco de pronúncia para cada entrada, na ordem das entradas; a primeira metade dos blocos
# é da primeira entrada. Só vale se a página tiver duas entradas de verbo e um número par de blocos, e se o resultado obedecer às frases
# da fonte (prefixo fixo: átono; prefixo separável: tônico)
def tonica_ini(ipa): return bool(re.match(r"^[\[/]ʔ?ˈ", ipa))
for w, du in DUPLOS.items():
    pg = D["palavras"][w]; pr = pg["pronuncia"]; vs = [e for e in pg["entradas"] if e["classe"] == "Verb" and e.get("conj")]
    if len(du) != 2 or len(vs) != 2 or len(pr) % 2 or not pr: erros.append("verbo duplo %s: página sem duas entradas e blocos de pronúncia em pares" % w); continue
    ordem = ["sep" if any(f.count(" ") >= 2 for f in e["conj"]["formas"].get("3|s|pres", [])) else "ins" for e in vs]
    if sorted(ordem) != ["ins", "sep"]: erros.append("verbo duplo %s: as duas entradas não são uma separável e uma inseparável" % w); continue
    for k, tipo in enumerate(ordem): du[tipo]["ipa"] = pr[k * len(pr) // 2]["valores"][0]
    conf.append(("verbo duplo %s: a entrada inseparável tem a tônica fora do começo (%s) e a separável no começo (%s)" % (w, du["ins"]["ipa"], du["sep"]["ipa"]), "ˈ" in du["ins"]["ipa"] and not tonica_ini(du["ins"]["ipa"]) and tonica_ini(du["sep"]["ipa"])))
def verbo_de(inf, tipo=None):
    if inf in DUPLOS: return DUPLOS[inf].get(tipo or "sep")
    return TV.get(inf)
# pares "verbo – prefixo + verbo" da seção dos inseparáveis: [verbo com prefixo, tradução da base, tradução do verbo]
INSP_PT = {"verbrauchen": ["precisar", "consumir, gastar"], "verraten": ["aconselhar; adivinhar", "trair"], "gefallen": ["cair", "agradar"], "gehören": ["ouvir", "pertencer"],
           "verbrennen": ["queimar, arder", "queimar (algo)"], "beginnen": [None, "começar"]}
INSP = []
for it in SW["ins_pares"]:
    l = it["valor"]; m = re.match(r'^([a-zäöüß]+), "(.*?)".* – ([a-zäöüß]+)-([a-zäöüß]+)[ ,].*?"(.*?)"', l); m2 = re.match(r'^([a-zäöüß]+)-([a-zäöüß]+), "(.*?)" \(no form without the prefix\)', l)
    if m: base, ben, pre, resto, ven = m.groups()
    elif m2: pre, resto, ven = m2.groups(); base = None; ben = None
    else: erros.append("separáveis: linha de par que o gerador não soube ler: " + l); continue
    v = pre + resto
    if v not in INSP_PT: erros.append("separáveis: par sem tradução: " + v); continue
    if pre not in INS_PREF: erros.append("separáveis: prefixo do par %s fora da lista da fonte" % v)
    if v not in TV or TV[v]["sep"]: erros.append("separáveis: %s não está no banco como verbo não separável" % v)
    if base and (base not in TV or resto != base): erros.append("separáveis: a base de %s (%s) não está no banco" % (v, base))
    INSP.append({"v": v, "pre": pre, "base": base, "baseEn": ben, "en": ven, "basePt": INSP_PT[v][0], "pt": INSP_PT[v][1], "linha": l})
conf.append(("separáveis: 6 pares de prefixo inseparável lidos da fonte (%d)" % len(INSP), len(INSP) == 6))
# as quatro frases de ankommen (Separable verb)
ANK_PT = ["Ela chega imediatamente.", "Ela chegou imediatamente.", "Ela vai chegar imediatamente.", "Ela chegou imediatamente."]
AK = TV["ankommen"]; ANK = []
for k, it in enumerate(SW["ankommen"]):
    f = it["valor"]; tok = f.rstrip(".").split(" ")
    okk = [tok[1] + " " + tok[-1] in AK["pres"][2], tok[1] + " " + tok[-1] in AK["pret"][2], tok[-1] == "ankommen", tok[-1] in AK["part2"]][k]
    if not okk: erros.append("separáveis: a frase %d de ankommen não bate com a tabela do dicionário: %s" % (k, f))
    ANK.append({"f": f, "glosa": it["glosa"], "en": it["en"], "pt": ANK_PT[k], "tipo": ["pres", "pret", "inf", "part"][k], "junto": k >= 2})
# as três linhas de umfahren
UMF_PT = ["Eu desvio do pedestre (passo em volta dele).", "Eu atropelo o pedestre.", "Devo então desviar do pedestre? ou: Devo então atropelar o pedestre?"]
UMF = []
for k, it in enumerate(SW["umfahren"]):
    m = re.match(r"^(inseparable|separable|either – ambiguous): (.*?) — (.*)$", it["valor"])
    if not m: erros.append("separáveis: linha de umfahren fora do formato: " + it["valor"]); continue
    UMF.append({"tipo": {"inseparable": "ins", "separable": "sep"}.get(m.group(1), "amb"), "f": m.group(2), "en": m.group(3), "pt": UMF_PT[k]})
if len(DUPLOS.get("umfahren", {})) == 2 and len(UMF) == 3:
    du = DUPLOS["umfahren"]
    conf.append(("separáveis: 'Ich umfahre' é a forma do umfahren inseparável do dicionário e 'Ich fahre … um' a do separável", "umfahre" in du["ins"]["pres"][0] and "fahre um" in du["sep"]["pres"][0] and " umfahre " in UMF[0]["f"] and UMF[1]["f"].startswith("Ich fahre ") and UMF[1]["f"].endswith(" um.")))
# exemplos da seção dos separáveis de "German verbs": [frase sem os hifens que a fonte põe para mostrar o prefixo, verbo, tipo, tradução]
SEPEX_PT = [["Ich fange mit der Arbeit an.", "anfangen", "sep", "Eu começo o trabalho."],
            ["Morgens trinke ich Schokolade, weil ich dann mit der Arbeit anfange.", "anfangen", "fim", "De manhã eu tomo chocolate, porque depois começo o trabalho."],
            ["Ich fahre das Verkehrszeichen um.", "umfahren", "sep", "Eu derrubo a placa de trânsito (com o carro)."],
            ["Ich umfahre das Verkehrszeichen.", "umfahren", "ins", "Eu desvio da placa de trânsito."],
            ["Ich setze morgen auf die Insel über.", "übersetzen", "sep", "Amanhã eu atravesso para a ilha."],
            ["Ich übersetze die Geschichte morgen.", "übersetzen", "ins", "Eu traduzo a história amanhã."]]
sem_hifen = lambda t: re.sub(r"(?<=[a-zäöüß])-(?=[a-zäöüß])", "", t)
SEPEX = []
for f, v, tipo, pt in SEPEX_PT:
    ls = [it["valor"] for it in SW["sep_linhas"] if f in sem_hifen(it["valor"])]
    if len(ls) != 1: erros.append("separáveis: exemplo que não está na seção da fonte: " + f); continue
    men = re.search(r'\(?"(.*?)"\)?$', ls[0]); x = verbo_de(v, "ins" if tipo == "ins" else "sep")
    if not x: erros.append("separáveis: verbo do exemplo fora do banco: " + v); continue
    if tipo == "sep":
        vb, part = x["pres"][0][0].split(" ")
        if not (f.startswith("Ich " + vb + " ") and f.endswith(" " + part + ".")): erros.append("separáveis: no exemplo '%s' o verbo não está em 2º lugar com o prefixo no fim" % f)
    elif tipo == "fim":
        if not f.endswith(" " + x["dep"][0][0] + "."): erros.append("separáveis: o exemplo '%s' não termina na forma de fim de oração do dicionário" % f)
    else:
        if (" " + x["pres"][0][0] + " ") not in f: erros.append("separáveis: no exemplo '%s' falta a forma inseparável do dicionário" % f)
    SEPEX.append({"f": f, "v": v, "tipo": tipo, "en": men.group(1) if men else "", "pt": pt, "comHifen": ls[0] != sem_hifen(ls[0])})
# infinitivo com zu: as seis linhas da fonte
ZU_PT = ["ler", "Eu aprendo a ler.", "deixar, abandonar", "Eu decidi te deixar.", "jogar fora", "Eu decidi jogar o livro fora."]
ZU = []
for k, it in enumerate(SW["zu"]):
    m = re.match(r"^(.*?) '(.*)'$", it["valor"])
    if not m or k >= len(ZU_PT): erros.append("separáveis: linha do infinitivo com zu fora do formato: " + it["valor"]); continue
    ZU.append({"f": m.group(1), "en": m.group(2), "pt": ZU_PT[k]})
PARTW = [it["valor"] for it in SW["part"]]
GRUPO_PT = {"Aspect prefixes": "aspecto, resultado, sentido a mais", "Directional / Motion Prefixes": "direção e movimento", "Transformative prefixes": "mudança e transformação"}
LEGEN = [{"pre": it["celulas"][0], "v": it["celulas"][1], "lit": it["celulas"][2] if len(it["celulas"]) > 3 else "", "en": it["celulas"][-1], "grupo": GRUPO_PT[it["grupo"]], "grupoEn": it["grupo"], "ins": it["celulas"][0].strip("-") in INS_PREF} for it in SW["legen"]]
CW["paginas"]["German_verbs"] = [sem_hifen(it["valor"]) for it in SW["sep_linhas"] + SW["part"] + SW["zu"]]; CW["paginas"]["Separable_verb"] = [it["valor"] for it in SW["ankommen"] + SW["umfahren"]]
# frases das fontes: [frase, fonte, verbo, tipo, pessoa (ou None), tradução do site, "sep"/"ins" só para verbo duplo]
#   tipo: "sep" (presente, verbo e prefixo separados) · "imp" (imperativo, separados) · "fim" (forma junta no fim de oração) · "inf" (infinitivo junto) ·
#         "part" (particípio) · "zu" (infinitivo com zu) · "ins" (presente de verbo inseparável) · "partins" (particípio de inseparável)
FRS_PT = [
 ["Das Konzert fängt gleich an.", "wt:anfangen", "anfangen", "sep", 2, "O concerto começa daqui a pouco."],
 ["Morgen fangen wir mit dem Projekt an.", "wt:anfangen", "anfangen", "sep", 3, "Amanhã nós começamos o projeto."],
 ["Er fängt ständig von seinen Hunden an.", "wt:anfangen", "anfangen", "sep", 2, "Ele vive falando dos cachorros dele."],
 ["Der Regen hört bestimmt gleich auf.", "wt:aufhören", "aufhören", "sep", 2, "A chuva com certeza para logo."],
 ["Die schattige Bank lädt zum Verweilen ein.", "wt:einladen", "einladen", "sep", 2, "O banco na sombra convida a ficar um pouco."],
 ["Ihr Zug fährt um fünf Uhr ab.", "wt:abfahren", "abfahren", "sep", 2, "O trem dela parte às cinco horas."],
 ["Du siehst müde aus.", "wt:aussehen", "aussehen", "sep", 1, "Você parece cansado."],
 ["Ich bringe meine Freundin mit.", "wt:mitbringen", "mitbringen", "sep", 0, "Eu vou levar a minha namorada."],
 ["Es kommt darauf an.", "wt:ankommen", "ankommen", "sep", 2, "Depende."],
 ["Es kommt auf dich an.", "wt:ankommen", "ankommen", "sep", 2, "Depende de você."],
 ["Sie kommt sofort an.", "wp:Separable_verb", "ankommen", "sep", 2, "Ela chega imediatamente."],
 ["Ich fange mit der Arbeit an.", "wp:German_verbs", "anfangen", "sep", 0, "Eu começo o trabalho."],
 ["Einmal täglich setzt eine Fähre auf die Insel über.", "wt:übersetzen", "übersetzen", "sep", 2, "Uma vez por dia, uma balsa atravessa para a ilha.", "sep"],
 ["Ich fahre den Fußgänger um.", "wp:Separable_verb", "umfahren", "sep", 0, "Eu atropelo o pedestre.", "sep"],
 ["Hör mir zu.", "wt:zuhören", "zuhören", "imp", None, "Me escuta."],
 ["Mach mir auf!", "wt:aufmachen", "aufmachen", "imp", None, "Abre (a porta) para mim!"],
 ["Findest du nicht, dass der Typ wie Mick Jagger aussieht?", "wt:aussehen", "aussehen", "fim", 2, "Você não acha que o cara parece o Mick Jagger?"],
 ["Wir werden morgen abfahren.", "wt:abfahren", "abfahren", "inf", None, "Nós vamos partir amanhã."],
 ["Kannst du dieses Glas aufmachen?", "wt:aufmachen", "aufmachen", "inf", None, "Você consegue abrir este pote?"],
 ["Sie wird sofort ankommen.", "wp:Separable_verb", "ankommen", "inf", None, "Ela vai chegar imediatamente."],
 ["Ich habe ihn gerade angerufen.", "wt:anrufen", "anrufen", "part", None, "Eu acabei de ligar para ele."],
 ["Ich habe eine Flasche Wein mitgebracht.", "wt:mitbringen", "mitbringen", "part", None, "Eu trouxe uma garrafa de vinho."],
 ["Sie hat aufgehört zu rauchen.", "wt:aufhören", "aufhören", "part", None, "Ela parou de fumar."],
 ["Sie ist sofort angekommen.", "wp:Separable_verb", "ankommen", "part", None, "Ela chegou imediatamente."],
 ["Ich habe beschlossen, das Buch wegzuwerfen", "wp:German_verbs", None, "zu", None, "Eu decidi jogar o livro fora."],
 ["Sie bezahlt 30 Euro.", "wt:bezahlen", "bezahlen", "ins", 2, "Ela paga 30 euros."],
 ["Sie übersetzt Lyrik ins Deutsche.", "wt:übersetzen", "übersetzen", "ins", 2, "Ela traduz poesia para o alemão.", "ins"],
 ["Ich umfahre den Fußgänger.", "wp:Separable_verb", "umfahren", "ins", 0, "Eu desvio do pedestre.", "ins"],
 ["Er versteht viel von Autos.", "wt:verstehen", "verstehen", "ins", 2, "Ele entende muito de carros."],
 ["Die Kollegin erzählt von ihrem Urlaub.", "wt:erzählen", "erzählen", "ins", 2, "A colega conta das férias dela."],
 ["Das Buch gehört mir.", "wt:gehören", "gehören", "ins", 2, "O livro me pertence."],
 ["Diese Hose gefällt mir.", "wt:gefallen", "gefallen", "ins", 2, "Gosto desta calça (ao pé da letra: esta calça me agrada)."],
 ["Bitte sei still, ich versuche zu schlafen.", "wt:versuchen", "versuchen", "ins", 0, "Por favor, fique quieto, eu estou tentando dormir."],
 ["Er hat das Bier bezahlt.", "wt:bezahlen", "bezahlen", "partins", None, "Ele pagou a cerveja."],
 ["Deine sogenannten Freunde haben dich verraten.", "wt:verraten", "verraten", "partins", None, "Os seus supostos amigos te traíram."],
 ["Der Alkohol hat seine Gesundheit zerstört.", "wt:zerstören", "zerstören", "partins", None, "O álcool destruiu a saúde dele."]]
def acha(frase, ped, depois=-1):
    ii = [m.start() for m in re.finditer(r"(?<!\w)%s(?!\w)" % re.escape(ped), frase) if m.start() > depois]
    return ii[0] if ii else None
FRS = []
for item in FRS_PT:
    frase, fonte, inf, tipo, pes, pt = item[:6]; qual = item[6] if len(item) > 6 else None
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de separável que não está na fonte %s: %s" % (fonte, frase)); continue
    x = verbo_de(inf, qual) if inf else None
    if inf and not x: erros.append("frase '%s': verbo fora do banco: %s" % (frase, inf)); continue
    nucleo = frase.rstrip(".!?"); ps = None; fim = None
    if tipo in ("sep", "imp"):
        formas = x["pres"][pes] if tipo == "sep" else x["imp"]["s"] + x["imp"]["p"]
        for fo in formas:
            vb, part = fo.split(" ")
            for cand in (vb, vb[0].upper() + vb[1:]):
                i = acha(frase, cand); j = acha(frase, part, i if i is not None else 10 ** 6)
                if i is not None and j is not None and (cand == vb or i == 0): ps = [{"t": cand, "i": i, "k": "verbo"}, {"t": part, "i": j, "k": "prefixo"}]; fim = nucleo.endswith(" " + part); break
            if ps: break
        if not x["sep"]: ps = None
    elif tipo == "fim":
        i = next((acha(frase, fo) for fo in x["dep"][pes] if acha(frase, fo) is not None), None)
        if i is not None: fo = next(fo for fo in x["dep"][pes] if acha(frase, fo) == i); ps = [{"t": fo, "i": i, "k": "junto"}]; fim = nucleo.endswith(fo)
    elif tipo == "inf":
        i = acha(frase, inf)
        if i is not None and x["sep"]: ps = [{"t": inf, "i": i, "k": "junto"}]; fim = nucleo.endswith(inf)
    elif tipo in ("part", "partins"):
        fo = next((f for f in x["part2"] if acha(frase, f) is not None), None)
        if fo and x["sep"] == (tipo == "part") and (tipo == "part") == (fo.startswith(x["pre"] + "ge") if tipo == "part" else False) or (fo and tipo == "partins" and not x["sep"]): ps = [{"t": fo, "i": acha(frase, fo), "k": "junto"}]; fim = nucleo.endswith(fo)
    elif tipo == "zu":
        m = re.search(r"(?<!\w)([a-zäöüß]+)zu([a-zäöüß]+)$", nucleo)
        if m and any(sem_hifen(z["valor"]).startswith(m.group(0) + " '") for z in SW["zu"]): ps = [{"t": m.group(0), "i": m.start(), "k": "junto"}]; fim = True
    elif tipo == "ins":
        fo = next((f for f in x["pres"][pes] if acha(frase, f) is not None), None)
        if fo and not x["sep"]: ps = [{"t": fo, "i": acha(frase, fo), "k": "junto"}]; fim = False
    if not ps: erros.append("frase '%s': a marca '%s' de %s não bate com as tabelas do dicionário" % (frase, tipo, inf)); continue
    FRS.append({"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "v": inf, "tipo": tipo, "pes": pes, "p": ps, "fim": fim, **({"qual": qual} if qual else {}), **({"en": en} if en else {})})
conf.append(("separáveis: %d frases das fontes com a marca conferida" % len(FRS), len(FRS) == len(FRS_PT)))
conf.append(("separáveis: nas frases com o verbo separado, o prefixo é a última palavra (%s)" % [f["f"] for f in FRS if f["tipo"] in ("sep", "imp") and not f["fim"]], all(f["fim"] for f in FRS if f["tipo"] in ("sep", "imp"))))
SEPS = {"insPref": INS_PREF, "insPares": INSP, "ank": ANK, "umf": UMF, "ex": SEPEX, "zu": ZU, "part": PARTW, "legen": LEGEN, "frases": FRS, "duplos": DUPLOS}

# ================= passado: Perfekt e Präteritum (DG11) =================
PWD = D["passado"]
# verbos só deste tema em diante (ficam FORA de VERB e de VERB2: as medidas do DG09 e do DG10 não mudam): [infinitivo, palavra em inglês da definição, tradução]
V3_PT = [["bestellen", "order", "encomendar, pedir (no restaurante)"], ["beten", "pray", "rezar"], ["bitten", "ask", "pedir"], ["werfen", "throw", "jogar, lançar"], ["passen", "fit", "servir, caber"],
         ["fühlen", "feel", "sentir"], ["probieren", "try", "experimentar, provar"]]
VERB3 = {}
for w, en, pt in V3_PT:
    x = faz_verbo(w, en, pt)
    if x: VERB3[w] = x
TV3 = dict(TV); TV3.update(VERB3)
# tabela de kaufen e singen da Wikipedia × dicionário
PES_KS = {"ich": [0], "du": [1], "er": [2], "wir/sie": [3, 5], "ihr": [4]}
KAUFSING = {"pes": [], "kaufen": {"pres": [], "pret": []}, "singen": {"pres": [], "pret": []}}; ks_dif = []; ks_tot = 0
for it in PWD["kaufsing"]:
    c = it["celulas"]; KAUFSING["pes"].append(c[0])
    for k, (w, tempo) in enumerate((("kaufen", "pres"), ("kaufen", "pret"), ("singen", "pres"), ("singen", "pret"))):
        KAUFSING[w][tempo].append(c[k + 1])
        for pes in PES_KS.get(c[0], []):
            ks_tot += 1
            if w not in TV3 or c[k + 1] not in TV3[w][tempo][pes]: ks_dif.append([w, tempo, pes, c[k + 1]])
conf.append(("passado: tabela de kaufen e singen da Wikipedia × dicionário (%d casas; diferenças: %s)" % (ks_tot, ks_dif), ks_tot == 24 and not ks_dif))
# tabela dos modais da Wikipedia × dicionário (a célula "musste mußte" traz também a grafia antiga: vale a primeira)
mod_verbos = ["müssen", "sollen", "wollen", "mögen", "können", "dürfen"]; MODAIS = {w: {"pres": [], "pret": [], "antiga": []} for w in mod_verbos}; md_dif = []; md_tot = 0; MOD_PES = []
for it in PWD["modais"][1:]:
    c = it["celulas"]; MOD_PES.append(c[0])
    for k, w in enumerate(mod_verbos):
        for j, tempo in enumerate(("pres", "pret")):
            vs = c[1 + 2 * k + j].split(" "); MODAIS[w][tempo].append(vs[0])
            if tempo == "pret" and len(vs) > 1 and vs[1] not in MODAIS[w]["antiga"]: MODAIS[w]["antiga"].append(vs[1])
            for pes in PES_KS.get(c[0], []):
                md_tot += 1
                if w not in TV3 or vs[0] not in TV3[w][tempo][pes]: md_dif.append([w, tempo, pes, vs[0]])
conf.append(("passado: tabela dos modais da Wikipedia × dicionário (%d casas; diferenças: %s)" % (md_tot, md_dif), md_tot == 72 and not md_dif))
E_LISTA = re.findall(r"-(\w+)", PWD["e_lista"][0]["valor"]) if PWD["e_lista"] else []
if E_LISTA != ["chn", "d", "dn", "fn", "gn", "t", "tm"]: erros.append("passado: lista dos radicais que pedem -e- diferente do esperado: %s" % E_LISTA)
QUANDO_PA = {"intransitive,": "é intransitivo,", "indicates a movement from one place to another, or": "indica um movimento de um lugar para outro, ou", "describes the alteration of a state": "descreve a mudança de um estado",
             "actually any other case, but could be described more specifically": "na prática, qualquer outro caso (mas daria para descrever com mais detalhe)"}
SEIN_Q = []; HABEN_Q = []
for lista, orig in ((SEIN_Q, PWD["sein_quando"]), (HABEN_Q, PWD["haben_quando"])):
    for it in orig:
        if it["valor"] not in QUANDO_PA: erros.append("passado: linha sem tradução: " + it["valor"]); continue
        lista.append({"en": it["valor"], "pt": QUANDO_PA[it["valor"]]})
# exemplos de particípio da Wikipedia × dicionário (só os verbos que estão no banco)
PART_FR = []; pf_ok = 0; pf_tot = 0; pf_dif = []
for it in PWD["part_fracos"]:
    m = re.match(r"^(\w+) \((er|es) (\w+)\) → (\w+)$", it["valor"]); inf, p3, part = m.group(1), m.group(3), m.group(4)
    PART_FR.append({"inf": inf, "pron": m.group(2), "p3": p3, "part": part, "ge": part == "ge" + p3, "igual": part == p3, "banco": inf in TV3})
    if inf in TV3:
        pf_tot += 1
        if p3 in TV3[inf]["pres"][2] and part in TV3[inf]["part2"]: pf_ok += 1
        else: pf_dif.append(inf)
conf.append(("passado: exemplos de particípio fraco da Wikipedia × dicionário: %d de %d (%s)" % (pf_ok, pf_tot, pf_dif), pf_tot >= 5 and not pf_dif))
conf.append(("passado: nos exemplos da Wikipedia, o particípio é ge- + 3ª pessoa (5) ou igual à 3ª pessoa (4)", sum(x["ge"] for x in PART_FR) == 5 and sum(x["igual"] for x in PART_FR) == 4))
PART_FO = []
for it in PWD["part_fortes"]:
    inf = next((w for w, x in TV3.items() if it["valor"] in x["part2"] and not x["sep"]), None)
    PART_FO.append({"part": it["valor"], "inf": inf})
conf.append(("passado: os quatro particípios em -en da Wikipedia são particípios de verbos do banco (%s)" % PART_FO, len(PART_FO) == 4 and all(x["inf"] and x["part"].endswith("en") for x in PART_FO)))
TRES = []; tr_dif = []; tr_tot = 0
for it in PWD["tres"]:
    d = {"v": it["v"], "en": it["en"], "tipo": it["tipo"], "part": it.get("Past Participle"), "pres": [q.strip() for q in it.get("Present", "").split(",") if q.strip()], "pret": [q.strip() for q in it.get("Past", "").split(",") if q.strip()]}
    TRES.append(d)
    if it["v"] not in TV3: erros.append("passado: verbo de exemplo fora do banco: " + it["v"]); continue
    x = TV3[it["v"]]
    if d["part"] not in x["part2"]: tr_dif.append([it["v"], "part", d["part"]])
    for tempo in ("pres", "pret"):
        for pes, cel_ in enumerate(d[tempo]):
            tr_tot += 1
            if not any(f in x[tempo][pes] for f in wp_vars(cel_)): tr_dif.append([it["v"], tempo, pes, cel_])
conf.append(("passado: beten, bitten e lesen da Wikipedia × dicionário (%d casas; diferenças: %s)" % (tr_tot, tr_dif), tr_tot == 30 and not tr_dif))
conf.append(("passado: ich war, ich hatte, ich kam (exemplos da fonte) são o pretérito do dicionário", "war" in TV3["sein"]["pret"][0] and "hatte" in TV3["haben"]["pret"][0] and "kam" in TV3["kommen"]["pret"][0] and "ich war, ich hatte, ich kam" in NOTAS["pa_pret_uso"]))
EX_MODAL = []
for com, pt in (("Ich habe den Chef besuchen dürfen", "Eu pude visitar o chefe (tive permissão)."), ("Ich habe zum Chef gedurft", "Eu pude ir até o chefe (tive permissão).")):
    l = next((l for l in PWD["linhas"] if l.startswith(com)), None)
    if not l: erros.append("passado: exemplo de modal não achado: " + com); continue
    EX_MODAL.append({"f": com, "en": re.findall(r"\(([^()]*)\)", l)[-1], "nota": "unusual" if "(unusual)" in l else "", "pt": pt})
CW["paginas"]["German_verbs"] = CW["paginas"]["German_verbs"] + PWD["linhas"]
# frases das fontes: [frase, fonte, verbo, tipo, pessoa, tradução do site]
#   tipo: "perf" (presente de haben ou sein + particípio) · "plus" (pretérito de haben ou sein + particípio) · "pret" (pretérito)
FRT_PT = [
 ["Gestern habe ich zwei Euro gefunden.", "wt:Euro", "finden", "perf", 0, "Ontem eu achei dois euros."],
 ["Ich habe deine Schlüssel gefunden.", "wt:finden", "finden", "perf", 0, "Eu achei as suas chaves."],
 ["Du hast einen Fehler gemacht.", "wt:machen", "machen", "perf", 1, "Você cometeu um erro."],
 ["Wir haben eine kurze Pause gemacht.", "wt:kurz", "machen", "perf", 3, "Nós fizemos uma pausa curta."],
 ["Wir haben noch nicht gegessen.", "wt:essen", "essen", "perf", 3, "Nós ainda não comemos."],
 ["Meine Frau hat mir eine neue Uhr gegeben.", "wt:geben", "geben", "perf", 2, "A minha esposa me deu um relógio novo."],
 ["Er hat einen Artikel geschrieben.", "wt:schreiben", "schreiben", "perf", 2, "Ele escreveu um artigo."],
 ["Ich habe diese Nacht gut geschlafen.", "wt:schlafen", "schlafen", "perf", 0, "Eu dormi bem esta noite."],
 ["Die Mannschaft hat gut gespielt.", "wt:gut", "spielen", "perf", 2, "O time jogou bem."],
 ["Laura hat mir ihr neues Auto gezeigt.", "wt:ihr", "zeigen", "perf", 2, "A Laura me mostrou o carro novo dela."],
 ["Du hast nicht auf meinen Brief geantwortet.", "wt:antworten", "antworten", "perf", 1, "Você não respondeu à minha carta."],
 ["Wer hat das gesagt?", "wt:wer", "sagen", "perf", 2, "Quem disse isso?"],
 ["Das habe ich nicht gesagt.", "wt:haben", "sagen", "perf", 0, "Isso eu não disse."],
 ["Wen hast du gefragt?", "wt:wen", "fragen", "perf", 1, "A quem você perguntou?"],
 ["Hast du ihr das Buch gegeben?", "wt:ihr", "geben", "perf", 1, "Você deu o livro a ela?"],
 ["Wer hat meinen Hut genommen?", "wt:nehmen", "nehmen", "perf", 2, "Quem pegou o meu chapéu?"],
 ["Der Vortrag hat begonnen.", "wt:beginnen", "beginnen", "perf", 2, "A palestra começou."],
 ["Er hat das Bier bezahlt.", "wt:bezahlen", "bezahlen", "perf", 2, "Ele pagou a cerveja."],
 ["Ich habe ihn gerade angerufen.", "wt:anrufen", "anrufen", "perf", 0, "Eu acabei de ligar para ele."],
 ["Ich habe eine Flasche Wein mitgebracht.", "wt:mitbringen", "mitbringen", "perf", 0, "Eu trouxe uma garrafa de vinho."],
 ["Ich habe es gedurft.", "wt:dürfen", "dürfen", "perf", 0, "Eu tive permissão para isso."],
 ["Ich habe das Buch gekauft.", "wp:German_conjugation", "kaufen", "perf", 0, "Eu comprei o livro."],
 ["Er hat das Buch gelesen.", "wp:German_conjugation", "lesen", "perf", 2, "Ele leu o livro."],
 ["Ich habe das Auto gekauft.", "wp:German_verbs", "kaufen", "perf", 0, "Eu comprei o carro."],
 ["Ich habe das Auto gefahren.", "wp:German_verbs", "fahren", "perf", 0, "Eu dirigi o carro."],
 ["Er ist ins Kino gegangen.", "wp:German_conjugation", "gehen", "perf", 2, "Ele foi ao cinema."],
 ["Ich bin nach Deutschland gefahren.", "wp:German_verbs", "fahren", "perf", 0, "Eu fui de carro para a Alemanha."],
 ["Er ist ein Jahr lang um die Welt gereist.", "wt:lang", "reisen", "perf", 2, "Ele viajou pelo mundo durante um ano."],
 ["Er ist alt geworden.", "wt:sein", "werden", "perf", 2, "Ele ficou velho."],
 ["Wo seid ihr alles gewesen?", "wt:alles", "sein", "perf", 4, "Em que lugares vocês estiveram?"],
 ["Mein Großvater ist als Fischer zur See gefahren.", "wt:See", "fahren", "perf", 2, "O meu avô foi para o mar como pescador."],
 ["Sie ist sofort angekommen.", "wp:Separable_verb", "ankommen", "perf", 2, "Ela chegou imediatamente."],
 ["Sie fiel zu Boden.", "wt:fallen", "fallen", "pret", 2, "Ela caiu no chão."],
 ["Er kam letzte Nacht sehr spät nach Hause.", "wt:kommen", "kommen", "pret", 2, "Ele chegou em casa muito tarde ontem à noite."],
 ["Dann gingen wir nach Hause", "wt:Haus", "gehen", "pret", 3, "Então nós fomos para casa."],
 ["Die müden Kinder gingen ins Bett.", "wt:müde", "gehen", "pret", 5, "As crianças cansadas foram para a cama."],
 ["Er gab es mir.", "wt:mir", "geben", "pret", 2, "Ele me deu isso."],
 ["Die Nacht war lang und frostig.", "wt:Nacht", "sein", "pret", 2, "A noite foi longa e gelada."],
 ["Er war auf dem Weg zur Arbeit.", "wt:Arbeit", "sein", "pret", 2, "Ele estava a caminho do trabalho."],
 ["Wir hatten den ganzen Tag Sonne.", "wt:Sonne", "haben", "pret", 3, "Nós tivemos sol o dia inteiro."],
 ["Er lebte von Brot und Wasser.", "wt:leben", "leben", "pret", 2, "Ele vivia de pão e água."],
 ["Sie erzählte mir von ihrer Kindheit.", "wt:erzählen", "erzählen", "pret", 2, "Ela me contou da infância dela."],
 ["Das Kind öffnete die Fenster.", "wt:öffnen", "öffnen", "pret", 2, "A criança abriu as janelas."],
 ["Er stand in der Tür.", "wt:Tür", "stehen", "pret", 2, "Ele estava parado na porta."],
 ["Sie nahm eine Handvoll Erde.", "wt:Erde", "nehmen", "pret", 2, "Ela pegou um punhado de terra."],
 ["Sie mochte ihn sehr.", "wt:mögen", "mögen", "pret", 2, "Ela gostava muito dele."],
 ["Ich musste es machen.", "wt:müssen", "müssen", "pret", 0, "Eu tive de fazer isso."],
 ["Ich wollte dich nicht erschrecken.", "wt:wollen", "wollen", "pret", 0, "Eu não queria te assustar."],
 ["Sie studierte seinen Brief.", "wt:studieren", "studieren", "pret", 2, "Ela estudou a carta dele."],
 ["Der Held folgte dem Drachen zu seiner Höhle.", "wt:folgen", "folgen", "pret", 2, "O herói seguiu o dragão até a caverna dele."],
 ["Ich sah ihn arbeiten.", "wt:sehen", "sehen", "pret", 0, "Eu o vi trabalhar."],
 ["Ich kaufte das Auto.", "wp:German_verbs", "kaufen", "pret", 0, "Eu comprei o carro."],
 ["Er hatte das Buch gelesen.", "wp:German_conjugation", "lesen", "plus", 2, "Ele tinha lido o livro."],
 ["Er war ins Kino gegangen.", "wp:German_conjugation", "gehen", "plus", 2, "Ele tinha ido ao cinema."],
 ["Ich hatte das Auto gekauft.", "wp:German_verbs", "kaufen", "plus", 0, "Eu tinha comprado o carro."],
 ["Ich hatte nur ein Bier bestellt.", "wt:ein", "bestellen", "plus", 0, "Eu tinha pedido só uma cerveja."]]
def tok_pos(frase, formas, depois=-1):
    for fo in formas:
        for cand in (fo, fo[0].upper() + fo[1:]):
            i = acha(frase, cand, depois)
            if i is not None and (cand == fo or i == 0): return cand, i
    return None, None
FRT = []
for frase, fonte, inf, tipo, pes, pt in FRT_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de passado que não está na fonte %s: %s" % (fonte, frase)); continue
    x = TV3.get(inf)
    if not x: erros.append("frase '%s': verbo fora do banco: %s" % (frase, inf)); continue
    nucleo = frase.rstrip(".!?"); ps = None; fim = None; auxn = None
    if tipo in ("perf", "plus"):
        ta = "pres" if tipo == "perf" else "pret"
        for nome in ("haben", "sein"):
            t_, i = tok_pos(frase, TV3[nome][ta][pes])
            if t_ and nome in x["aux"]:
                part = next((f for f in x["part2"] if acha(frase, f) is not None), None)
                if part: ps = [{"t": t_, "i": i, "k": "aux"}, {"t": part, "i": acha(frase, part), "k": "part"}]; fim = nucleo.endswith(part); auxn = nome
                break
    elif tipo == "pret":
        for fo in x["pret"][pes]:
            pp = fo.split(" "); t_, i = tok_pos(frase, [pp[0]])
            if t_ is None: continue
            if len(pp) == 2:
                j = acha(frase, pp[1], i)
                if j is None: continue
                ps = [{"t": t_, "i": i, "k": "pret"}, {"t": pp[1], "i": j, "k": "prefixo"}]
            else: ps = [{"t": t_, "i": i, "k": "pret"}]
            break
    if not ps: erros.append("frase '%s': a marca '%s' de %s (pessoa %s) não bate com as tabelas do dicionário" % (frase, tipo, inf, pes)); continue
    FRT.append({"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "v": inf, "tipo": tipo, "pes": pes, "p": ps, **({"fim": fim, "aux": auxn} if auxn else {}), **({"en": en} if en else {})})
conf.append(("passado: %d frases das fontes com a marca conferida" % len(FRT), len(FRT) == len(FRT_PT)))
PASS = {"kaufsing": KAUFSING, "modais": MODAIS, "modPes": MOD_PES, "eLista": E_LISTA, "seinQuando": SEIN_Q, "habenQuando": HABEN_Q, "partFracos": PART_FR, "partFortes": PART_FO, "tres": TRES, "exModal": EX_MODAL, "frases": FRT,
        "cruz": {"kaufsing": ks_tot, "modais": md_tot, "tres": tr_tot, "part": pf_tot}}

# ---- futuro e Konjunktiv II (DG12): Wikipedia "German conjugation", "German verbs", "Subjunctive mood" e as tabelas dos verbetes ----
V4_PT = [["gewinnen", "win", "ganhar, vencer"], ["zunehmen", "increase", "aumentar"], ["hoffen", "hope", "ter esperança, esperar"], ["wünschen", "wish", "desejar"]]
VERB4 = {}
for w, en, pt in V4_PT:
    x = faz_verbo(w, en, pt)
    if x: VERB4[w] = x
TV4 = dict(TV3); TV4.update(VERB4)
FW = D["futuro"]
for k_, ls_ in FW["linhas"].items(): CW["paginas"][k_] = CW["paginas"].get(k_, []) + ls_
# a nota que a tabela de cada verbete escreve ao lado do Konjunktiv II
NOTA2_PT = {"Rare except in very formal contexts; alternative in würde normally preferred.": ["raro", "rara fora de contextos muito formais; normalmente se prefere a alternativa com würde"],
            "This form and alternative in würde both found.": ["ambos", "esta forma e a alternativa com würde são as duas encontradas"],
            "Preferred; avoid the alternative in würde.": ["pref", "preferida; evitar a alternativa com würde"]}
sem_nota = [w for w, x in TV4.items() if x.get("k2en", "") not in NOTA2_PT]
conf.append(("futuro: todo verbo do banco tem, na tabela do verbete, uma das três notas sobre o Konjunktiv II (sem nota: %s)" % sem_nota, not sem_nota))
# tabelas-modelo da Wikipedia × dicionário: Futur I = presente de werden + infinitivo; Konditional = Konjunktiv II de werden + infinitivo
WD = TV4["werden"]; FMOD = {}; fm_tot = 0; fm_dif = []
for w, v in FW["modelos"].items():
    FMOD[w] = {"fut": v["fut"]["celulas"], "cond": v["cond"]["celulas"]}
    for nome, tempo in (("fut", "pres"), ("cond", "sub2")):
        for pes, cel_ in enumerate(v[nome]["celulas"]):
            fm_tot += 1
            if cel_ != WD[tempo][pes][0] + " " + w: fm_dif.append([w, nome, pes, cel_])
conf.append(("futuro: Futur I e Konditional dos 11 modelos da Wikipedia = werden do dicionário + infinitivo (%d casas; diferenças: %s)" % (fm_tot, fm_dif), fm_tot == 132 and not fm_dif))
# as quatro formas que a página lista, com o exemplo conferido nas tabelas de gehen e de sein
FLISTA = []
for it in FW["lista"]:
    m = re.match(r'^(Konjunktiv \w+)(?: \(or (\w+)\))?, which is a Konjunktiv (I|II)(?: too)?, e\.g\. "([^"]+)"$', it["valor"])
    if not m: erros.append("futuro: linha da lista do Konjunktiv fora do formato: " + it["valor"]); continue
    ex = m.group(4).split(" "); num = m.group(3); tempo = "sub1" if num == "I" else "sub2"
    bate = (len(ex) == 2 and ex[1] in TV4["gehen"][tempo][2]) or (len(ex) == 3 and ex[1] in TV4["sein"][tempo][2] and ex[2] in TV4["gehen"]["part2"])
    if not bate: erros.append("futuro: exemplo da lista do Konjunktiv não bate com o dicionário: " + it["valor"])
    FLISTA.append({"nome": m.group(1), "outro": m.group(2) or "", "num": num, "ex": m.group(4), "composto": len(ex) == 3})
conf.append(("futuro: as quatro formas do Konjunktiv listadas pela Wikipedia, com os exemplos de gehen conferidos (%d)" % len(FLISTA), len(FLISTA) == 4 and [x["num"] for x in FLISTA] == ["I", "II", "I", "II"]))
# formas citadas nas frases de regra × dicionário
cit = [("sein", 0, "wäre", "fk_umlaut"), ("bringen", 0, "brächte", "fk_umlaut"), ("helfen", 0, "hülfe", "fk_hulfe"), ("finden", 0, "fände", "fk_finden"), ("tun", 0, "täte", "fk_finden"), ("sein", 0, "wäre", "fk_k2_uso"), ("haben", 0, "hätte", "fk_k2_uso"), ("kommen", 0, "käme", "fk_k2_uso")]
cit_dif = [c for c in cit if c[2] not in NOTAS[c[3]] or c[2] not in TV4[c[0]]["sub2"][c[1]]]
conf.append(("futuro: as formas de Konjunktiv II citadas nas frases de regra (wäre, brächte, hülfe, fände, täte, hätte, käme) estão nas tabelas do dicionário (fora: %s)" % cit_dif, not cit_dif))
conf.append(("futuro: würde é o Konjunktiv II de werden no dicionário, e a frase da fonte diz isso", "würde" in WD["sub2"][0] and "Würde is the KII form of werden" in NOTAS["fk_wurde_de"]))
# frases das fontes: [frase, fonte, verbo, tipo, pessoa, tradução do site]
#   "fut" (presente de werden + infinitivo no fim) · "fut2" (presente de werden + particípio + haben/sein no fim) · "wurde" (würde + infinitivo no fim)
#   "k2" (o Konjunktiv II do próprio verbo) · "pres" (presente com sentido de futuro) · "torna" (werden = tornar-se) · "passiva" (werden + particípio no fim)
FRF_PT = [
 ["Ich werde das Buch lesen.", "wp:German_conjugation", "lesen", "fut", 0, "Eu vou ler o livro."],
 ["Ich werde das Auto kaufen.", "wp:German_verbs", "kaufen", "fut", 0, "Eu vou comprar o carro."],
 ["Er wird das Buch nehmen", "wp:German_conjugation", "nehmen", "fut", 2, "Ele vai pegar o livro."],
 ["Es wird schnell zunehmen", "wp:German_conjugation", "zunehmen", "fut", 2, "Vai aumentar depressa."],
 ["Wir werden morgen abfahren.", "wt:abfahren", "abfahren", "fut", 3, "Nós vamos partir amanhã."],
 ["Dir wird es hier gefallen.", "wt:gefallen", "gefallen", "fut", 2, "Você vai gostar daqui."],
 ["Ich werde eine Nacht darüber schlafen.", "wt:schlafen", "schlafen", "fut", 0, "Vou dormir uma noite antes de decidir."],
 ["Ich fürchte, du wirst in den Knast wandern.", "wt:wandern", "wandern", "fut", 1, "Receio que você vá parar na cadeia."],
 ["Wegen des schlechten Wetters werden wir zu Hause bleiben.", "wt:wegen", "bleiben", "fut", 3, "Por causa do tempo ruim, vamos ficar em casa."],
 ["Ich werde nach Hause gehen.", "wt:werden", "gehen", "fut", 0, "Eu vou para casa."],
 ["Laut Wetterbericht wird es morgen Sonne geben.", "wt:Sonne", "geben", "fut", 2, "Segundo a previsão do tempo, amanhã vai fazer sol."],
 ["Wenn unsere Mannschaft so weiterspielt, werden wir bestimmt gewinnen!", "wt:Mannschaft", "gewinnen", "fut", 3, "Se o nosso time continuar jogando assim, com certeza vamos ganhar!"],
 ["Wir werden uns langsam auf den Weg machen.", "wt:langsam", "machen", "fut", 3, "Vamos começar a nos pôr a caminho."],
 ["Ich werde das Auto gekauft haben.", "wp:German_verbs", "kaufen", "fut2", 0, "Eu terei comprado o carro."],
 ["Er wird einen Unfall gehabt haben.", "wp:German_verbs", "haben", "fut2", 2, "Ele deve ter sofrido um acidente."],
 ["In zehn Jahren bin ich alt.", "wp:German_verbs", "sein", "pres", 0, "Daqui a dez anos eu vou estar velho."],
 ["Morgen kaufe ich Lebensmittel.", "wp:German_conjugation", "kaufen", "pres", 0, "Amanhã eu compro mantimentos."],
 ["Bald ist der Urlaub vorbei.", "wt:bald", "sein", "pres", 2, "Logo as férias acabam."],
 ["Es wird heißer.", "wt:werden", "werden", "torna", 2, "Está ficando mais quente."],
 ["Im Winter wird es früher dunkel.", "wt:dunkel", "werden", "torna", 2, "No inverno escurece mais cedo."],
 ["Draußen wird es langsam heißer.", "wt:langsam", "werden", "torna", 2, "Lá fora está esquentando aos poucos."],
 ["Das Buch wird gerade gelesen.", "wt:werden", "lesen", "passiva", 2, "O livro está sendo lido agora."],
 ["Das Hotel wird von der Firma bezahlt.", "wt:von", "bezahlen", "passiva", 2, "O hotel é pago pela empresa."],
 ["Der Müll wird zweimal pro Woche abgefahren.", "wt:abfahren", "abfahren", "passiva", 2, "O lixo é recolhido duas vezes por semana."],
 ["Er wird als der nächste Superstar gehandelt.", "wt:handeln", "handeln", "passiva", 2, "Ele é cotado como o próximo superastro."],
 ["Ich würde sie lieben.", "wp:German_conjugation", "lieben", "wurde", 0, "Eu a amaria."],
 ["An deiner Stelle würde ich ihm nicht helfen", "wp:Subjunctive_mood", "helfen", "wurde", 0, "No seu lugar, eu não o ajudaria."],
 ["Ich würde gerne tanzen.", "wt:werden", "tanzen", "wurde", 0, "Eu gostaria de dançar."],
 ["Alles Geld der Welt würde ich für dich geben.", "wt:alles", "geben", "wurde", 0, "Eu daria todo o dinheiro do mundo por você."],
 ["Das wäre bestimmt eine Möglichkeit.", "wt:Möglichkeit", "sein", "k2", 2, "Isso seria, com certeza, uma possibilidade."],
 ["Es wäre fantastisch", "wp:German_conjugation", "sein", "k2", 2, "Seria fantástico."],
 ["Wenn ich reich wäre", "wp:German_conjugation", "sein", "k2", 0, "Se eu fosse rico…"],
 ["Wenn ich mehr Geld hätte", "wp:German_conjugation", "haben", "k2", 0, "Se eu tivesse mais dinheiro…"],
 ["Der Zug dürfte in ein paar Minuten ankommen.", "wt:dürfen", "dürfen", "k2", 2, "O trem deve chegar em alguns minutos."],
 ["Ich möchte Käse.", "wt:mögen", "mögen", "k2", 0, "Eu queria queijo."],
 ["Ich möchte keinen Käse.", "wt:mögen", "mögen", "k2", 0, "Eu não quero queijo."],
 ["Ich möchte bitte bezahlen.", "wt:bezahlen", "mögen", "k2", 0, "Eu gostaria de pagar, por favor."],
 ["Ich sollte das nicht tun.", "wt:sollen", "sollen", "k2", 0, "Eu não deveria fazer isso."],
 ["Man müsste eine Kraft einstellen, um diese ganzen Akten zu sortieren.", "wt:Kraft", "müssen", "k2", 2, "Seria preciso contratar alguém para organizar todos estes arquivos."],
 ["Könnten Sie vielleicht das Fenster aufmachen?", "wt:vielleicht", "können", "k2", 5, "O senhor poderia, talvez, abrir a janela?"],
 ["Ich möchte mein Auto verkaufen, willst du es kaufen?", "wt:verkaufen", "mögen", "k2", 0, "Eu queria vender o meu carro; você quer comprar?"],
 ["Das ist eine Redewendung, also sollte man sie nicht wörtlich nehmen.", "wt:nehmen", "sollen", "k2", 2, "É uma expressão idiomática; então não se deve tomá-la ao pé da letra."],
 ["Ich hätte das machen können.", "wt:können", "haben", "k2", 0, "Eu poderia ter feito isso."],
]
INFS4 = set(TV4); PARTS4 = {p for x in TV4.values() for p in x["part2"]}
FRF = []
for frase, fonte, inf, tipo, pes, pt in FRF_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de futuro/Konjunktiv II que não está na fonte %s: %s" % (fonte, frase)); continue
    x = TV4.get(inf)
    if not x: erros.append("frase '%s': verbo fora do banco: %s" % (frase, inf)); continue
    nucleo = re.sub(r"[.!?]+$", "", frase); ult = nucleo.split(" ")[-1]; iu = len(nucleo) - len(ult); ps = None; extra = {}
    if tipo in ("fut", "wurde"):
        t_, i = tok_pos(frase, WD["pres" if tipo == "fut" else "sub2"][pes])
        if t_ and ult == inf: ps = [{"t": t_, "i": i, "k": "aux"}, {"t": ult, "i": iu, "k": "inf"}]
    elif tipo == "fut2":
        t_, i = tok_pos(frase, WD["pres"][pes]); part = next((f for f in x["part2"] if nucleo.endswith(f + " " + ult)), None)
        if t_ and part and ult in x["aux"]: ps = [{"t": t_, "i": i, "k": "aux"}, {"t": part, "i": iu - len(part) - 1, "k": "part"}, {"t": ult, "i": iu, "k": "inf"}]; extra["aux"] = ult
    elif tipo == "passiva":
        t_, i = tok_pos(frase, WD["pres"][pes])
        if t_ and ult in x["part2"] and ult not in INFS4: ps = [{"t": t_, "i": i, "k": "aux"}, {"t": ult, "i": iu, "k": "part"}]
    elif tipo == "torna":
        t_, i = tok_pos(frase, WD["pres"][pes])
        if t_ and inf == "werden" and ult not in INFS4 and ult not in PARTS4: ps = [{"t": t_, "i": i, "k": "torna"}]
    elif tipo == "k2":
        t_, i = tok_pos(frase, x["sub2"][pes])
        if t_: ps = [{"t": t_, "i": i, "k": "k2"}]; extra["igualPret"] = baixo(t_) in x["pret"][pes]
    elif tipo == "pres":
        t_, i = tok_pos(frase, x["pres"][pes])
        if t_: ps = [{"t": t_, "i": i, "k": "pres"}]
    if not ps: erros.append("frase '%s': a marca '%s' de %s (pessoa %s) não bate com as tabelas do dicionário" % (frase, tipo, inf, pes)); continue
    FRF.append({"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "v": inf, "tipo": tipo, "pes": pes, "p": ps, **extra, **({"en": en} if en else {})})
conf.append(("futuro: %d frases das fontes com a marca conferida" % len(FRF), len(FRF) == len(FRF_PT)))
FUT = {"modelos": FMOD, "lista": FLISTA, "nota2": {v[0]: {"en": k, "pt": v[1]} for k, v in NOTA2_PT.items()}, "frases": FRF, "cruz": {"modelos": fm_tot}}
for x in TV4.values(): x["k2nota"] = NOTA2_PT.get(x.get("k2en", ""), [""])[0]

# ---- verbos modais (DG13): Wikipedia "German verbs" e os verbetes dos seis modais ----
MW = D["modais"]
for k_, ls_ in MW["linhas"].items(): CW["paginas"][k_] = CW["paginas"].get(k_, []) + ls_
SEIS = ["können", "müssen", "dürfen", "sollen", "wollen", "mögen"]
GL_PT = {"dürfen": "ter permissão; poder", "können": "ser capaz; poder; ser possível", "mögen": "gostar; querer; pode ser que", "müssen": "ser obrigado; ter de", "sollen": "ser para fazer; dever", "wollen": "querer (com decisão)"}
MGL = {}
for it in MW["glosas"]:
    m = re.match(r'^(\w+) "([^"]+)"$', it["valor"])
    if m: MGL[m.group(1)] = {"en": m.group(2), "pt": GL_PT.get(m.group(1), "")}
conf.append(("modais: os seis modais da lista da Wikipedia com glosa e tradução (%s)" % sorted(MGL), sorted(MGL) == sorted(SEIS) and all(v["pt"] for v in MGL.values())))
conf.append(("modais: os seis estão no banco e o dicionário os chama de preterite-present", all(w in TV4 and TV4[w]["classe"] == "preterite-present" for w in SEIS)))
m_ = re.search(r"Some modal verbs in German are: (.+)\.$", NOTAS["md_lista"]); MLISTA7 = m_.group(1).split(", ") if m_ else []
conf.append(("modais: a segunda lista da página (%s) tem sete verbos, todos no banco" % MLISTA7, len(MLISTA7) == 7 and all(w in TV4 for w in MLISTA7)))
# sentidos: [modal, trecho em inglês que tem de estar numa definição do verbete, rótulo do site]
MS_PT = [
 ["können", "to be able (to do or be something)", "ser capaz de, conseguir, poder"], ["können", "to know how to do", "saber fazer"], ["können", "to be allowed (to do something)", "ter permissão (uso informal)"],
 ["müssen", "to have to (do something)", "ter de, precisar, ser obrigado a"],
 ["dürfen", "to be allowed (to do something)", "ter permissão, poder"], ["dürfen", "expresses a prediction with mild doubt", "no Konjunktiv II (dürfte): suposição com leve dúvida"],
 ["sollen", "to be obligated (to do something)", "dever, ter a obrigação de"], ["sollen", "to be recommended (to do something)", "ser aconselhado ou solicitado a"], ["sollen", "to be said (to do something)", "dizem que"],
 ["wollen", "to want [with bare infinitive", "querer"], ["wollen", "to intend, to mean", "ter a intenção de"], ["wollen", "to be about to", "estar a ponto de (sujeito sem vida)"],
 ["mögen", "to like (something or someone)", "gostar de"], ["mögen", "to want to; would like to", "no Konjunktiv II (möchte): gostaria de, queria"], ["mögen", "may (as a concession)", "pode ser que (concessão)"],
]
MSENT = {w: [] for w in SEIS}
for w, en, pt in MS_PT:
    df = next((x for e in D["palavras"][w]["entradas"] if e["classe"] == "Verb" for x in e["defs"] if en in x), None)
    if not df: erros.append("modais: sentido '%s' não está nas definições do verbete de %s" % (en, w)); continue
    rot = re.match(r"^\(([^)]*)\)", df)
    MSENT[w].append({"en": df[:220], "rot": rot.group(1) if rot else "", "pt": pt, "k2": "subjunctive II" in (rot.group(1) if rot else "")})
conf.append(("modais: %d sentidos com a definição do verbete" % sum(len(v) for v in MSENT.values()), sum(len(v) for v in MSENT.values()) == len(MS_PT)))
# o que o verbete diz sobre o particípio de cada modal (a definição que fala de "past participle")
MPARTDEF = {}
for w in SEIS:
    MPARTDEF[w] = [x[:200] for e in D["palavras"][w]["entradas"] if e["classe"] == "Verb" for x in e["defs"] if "past participle" in x]
# a negação: as duas linhas "Ich muss" da página e o "ich darf nicht" da frase de regra
MNEG = []
for it in MW["neg"]:
    m = re.match(r'^(Ich muss(?: nicht)?): "([^"]+)"\.?$', it["valor"])
    if m: MNEG.append({"de": m.group(1), "en": m.group(2)})
m_ = re.search(r'"I must not" is therefore translated as (ich darf nicht)\.', NOTAS["md_darf"])
if m_: MNEG.append({"de": m_.group(1), "en": "I must not"})
NEG_PT = {"Ich muss": "Eu tenho de.", "Ich muss nicht": "Eu não preciso; não sou obrigado.", "ich darf nicht": "Eu não posso; é proibido."}
for x in MNEG: x["pt"] = NEG_PT.get(x["de"], "")
conf.append(("modais: as três linhas da negação (muss, muss nicht, darf nicht), com muss e darf conferidos nas tabelas", len(MNEG) == 3 and all(x["pt"] for x in MNEG) and "muss" in TV4["müssen"]["pres"][0] and "darf" in TV4["dürfen"]["pres"][0]))
INF_PT = {"dorthin fahren können": "poder ir (de carro) até lá", "nach Rom fahren lassen": "deixar alguém ir (de carro) a Roma"}
MINFS = []
for it in MW["infs"]:
    m = re.match(r'^(.+) \("([^"]+)"\)$', it["valor"])
    if m and m.group(1) in INF_PT and m.group(1).split(" ")[-2] in TV4: MINFS.append({"de": m.group(1), "en": m.group(2), "pt": INF_PT[m.group(1)]})
conf.append(("modais: os dois infinitivos compostos de exemplo", len(MINFS) == 2))
# frases das fontes: [frase, fonte, modal, tempo, pessoa, infinitivo ou None, tipo, tradução do site]
#   "inf"  = modal conjugado + infinitivo no fim · "so" = modal sem outro verbo
#   "perf" = haben + … + infinitivo + o modal no infinitivo, no fim (o infinitivo no lugar do particípio)
#   "part" = haben + particípio regular do modal, no fim (o modal sem outro verbo)
FRM_PT = [
 ["Ich kann das Auto fahren.", "wp:German_verbs", "können", "pres", 0, "fahren", "inf", "Eu sei (posso) dirigir o carro."],
 ["Ich soll die Karten kaufen.", "wp:German_verbs", "sollen", "pres", 0, "kaufen", "inf", "É para eu comprar os ingressos."],
 ["Er muss der Mutter danken.", "wp:German_verbs", "müssen", "pres", 2, "danken", "inf", "Ele tem de agradecer à mãe."],
 ["Kannst du ihm helfen?", "wt:können", "können", "pres", 1, "helfen", "inf", "Você consegue ajudá-lo?"],
 ["Wir müssen es machen.", "wt:müssen", "müssen", "pres", 3, "machen", "inf", "Nós temos de fazer isso."],
 ["Ich musste es machen.", "wt:müssen", "müssen", "pret", 0, "machen", "inf", "Eu tive de fazer isso."],
 ["Darf ich gehen?", "wt:dürfen", "dürfen", "pres", 0, "gehen", "inf", "Posso ir?"],
 ["Der Zug dürfte in ein paar Minuten ankommen.", "wt:dürfen", "dürfen", "sub2", 2, "ankommen", "inf", "O trem deve chegar em alguns minutos (é provável)."],
 ["Ich soll das machen.", "wt:sollen", "sollen", "pres", 0, "machen", "inf", "Eu devo fazer isso."],
 ["Ich sollte das nicht tun.", "wt:sollen", "sollen", "sub2", 0, "tun", "inf", "Eu não deveria fazer isso."],
 ["Es soll da viele Leute geben.", "wt:sollen", "sollen", "pres", 2, "geben", "inf", "Dizem que há muita gente lá."],
 ["Ich will gehen.", "wt:wollen", "wollen", "pres", 0, "gehen", "inf", "Eu quero ir."],
 ["Eichen können über tausend Jahre alt werden.", "wt:Eiche", "können", "pres", 5, "werden", "inf", "Carvalhos podem passar de mil anos de idade."],
 ["Du kannst auf beide Seiten des Blattes schreiben.", "wt:Seite", "können", "pres", 1, "schreiben", "inf", "Você pode escrever nos dois lados da folha."],
 ["Kannst du dieses Glas aufmachen?", "wt:aufmachen", "können", "pres", 1, "aufmachen", "inf", "Você consegue abrir este vidro?"],
 ["Die Tonfigur muss mindestens zwei Stunden im Ofen backen.", "wt:backen", "müssen", "pres", 2, "backen", "inf", "A figura de argila tem de ficar pelo menos duas horas no forno."],
 ["Ich möchte bitte bezahlen.", "wt:bezahlen", "mögen", "sub2", 0, "bezahlen", "inf", "Eu queria pagar, por favor."],
 ["Das kann ich mir denken.", "wt:denken", "können", "pres", 0, "denken", "inf", "Isso eu consigo imaginar."],
 ["Darf ich dich auf einen Drink einladen?", "wt:einladen", "dürfen", "pres", 0, "einladen", "inf", "Posso te convidar para um drinque?"],
 ["Ich konnte der Handlung des Films nicht folgen.", "wt:folgen", "können", "pret", 0, "folgen", "inf", "Eu não consegui acompanhar o enredo do filme."],
 ["Darf ich dich etwas fragen?", "wt:fragen", "dürfen", "pres", 0, "fragen", "inf", "Posso te perguntar uma coisa?"],
 ["Könnten Sie mir den Stift geben?", "wt:geben", "können", "sub2", 5, "geben", "inf", "O senhor poderia me dar a caneta?"],
 ["Niemand kann ihm glauben.", "wt:glauben", "können", "pres", 2, "glauben", "inf", "Ninguém consegue acreditar nele."],
 ["Du musst auf deine Eltern hören.", "wt:hören", "müssen", "pres", 1, "hören", "inf", "Você tem de escutar os seus pais."],
 ["Er kann nicht lesen.", "wt:lesen", "können", "pres", 2, "lesen", "inf", "Ele não sabe ler."],
 ["Manchmal muss man Kompromisse machen.", "wt:man", "müssen", "pres", 2, "machen", "inf", "Às vezes é preciso ceder."],
 ["Im Sommer wollen wir an das Rote Meer reisen.", "wt:reisen", "wollen", "pres", 3, "reisen", "inf", "No verão queremos viajar para o mar Vermelho."],
 ["Kann ich dir eine Frage stellen?", "wt:stellen", "können", "pres", 0, "stellen", "inf", "Posso te fazer uma pergunta?"],
 ["Ohne Versicherung müssen Sie die Kosten leider selbst tragen.", "wt:tragen", "müssen", "pres", 5, "tragen", "inf", "Sem seguro, infelizmente o senhor mesmo tem de arcar com os custos."],
 ["Währenddessen musste ich in einem Hotel wohnen.", "wt:wohnen", "müssen", "pret", 0, "wohnen", "inf", "Enquanto isso, tive de morar num hotel."],
 ["Man darf nicht während des Unterrichts essen.", "wt:während", "dürfen", "pres", 2, "essen", "inf", "Não se pode comer durante a aula."],
 ["Könnten Sie vielleicht das Fenster aufmachen?", "wt:vielleicht", "können", "sub2", 5, "aufmachen", "inf", "O senhor poderia, talvez, abrir a janela?"],
 ["Ja, du darfst.", "wt:dürfen", "dürfen", "pres", 1, None, "so", "Sim, você pode."],
 ["Ja, ich muss.", "wt:müssen", "müssen", "pres", 0, None, "so", "Sim, eu tenho de."],
 ["Ich muss jetzt zur Klavierstunde.", "wt:Stunde", "müssen", "pres", 0, None, "so", "Tenho de ir agora para a aula de piano."],
 ["Ich mag keinen Käse.", "wt:mögen", "mögen", "pres", 0, None, "so", "Eu não gosto de queijo."],
 ["Ich möchte Käse.", "wt:mögen", "mögen", "sub2", 0, None, "so", "Eu queria queijo."],
 ["Sie mochte ihn sehr.", "wt:mögen", "mögen", "pret", 2, None, "so", "Ela gostava muito dele."],
 ["Ich will auch ein Eis.", "wt:auch", "wollen", "pres", 0, None, "so", "Eu também quero um sorvete."],
 ["Wie viel Stück wollen Sie?", "wt:Stück", "wollen", "pres", 5, None, "so", "Quantas unidades o senhor quer?"],
 ["Dieses Lied mag ich gern.", "wt:gern", "mögen", "pres", 0, None, "so", "Desta música eu gosto muito."],
 ["Ich habe gehen dürfen.", "wt:dürfen", "dürfen", "pres", 0, "gehen", "perf", "Eu tive permissão para ir."],
 ["Wir haben es nicht machen müssen.", "wt:müssen", "müssen", "pres", 3, "machen", "perf", "Nós não precisamos fazer isso."],
 ["Ich hätte das machen können.", "wt:können", "können", "sub2", 0, "machen", "perf", "Eu poderia ter feito isso."],
 ["Ich habe den Chef besuchen dürfen", "wp:German_verbs", "dürfen", "pres", 0, "besuchen", "perf", "Eu tive permissão para visitar o chefe."],
 ["Ich habe es gedurft.", "wt:dürfen", "dürfen", "pres", 0, None, "part", "Eu tive permissão (para isso)."],
 ["Ja, ich habe gemusst.", "wt:müssen", "müssen", "pres", 0, None, "part", "Sim, eu tive de."],
 ["Er hat gekonnt.", "wt:können", "können", "pres", 2, None, "part", "Ele conseguiu."],
 ["Ich habe zum Chef gedurft", "wp:German_verbs", "dürfen", "pres", 0, None, "part", "Eu tive permissão para ir até o chefe."],
]
# palavras em inglês que apontam um só modal (para o treino "que modal?"): a frase só entra no treino se a tradução da fonte apontar um só, e o certo
MKW = {"können": ["can", "can't", "could", "couldn't", "able"], "müssen": ["must", "have to", "had to", "need"], "dürfen": ["may", "allowed"], "sollen": ["should", "supposed"], "wollen": ["want"], "mögen": ["like"]}
HB = TV4["haben"]; FRM = []
for frase, fonte, mod, tempo, pes, inf, tipo, pt in FRM_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("frase de modal que não está na fonte %s: %s" % (fonte, frase)); continue
    x = TV4[mod]; nucleo = re.sub(r"[.!?]+$", "", frase); ult = nucleo.split(" ")[-1]; iu = len(nucleo) - len(ult); ps = None; extra = {}
    if inf is not None and inf not in TV4: erros.append("frase '%s': infinitivo fora do banco: %s" % (frase, inf)); continue
    if tipo == "inf":
        t_, i = tok_pos(frase, x[tempo][pes])
        if t_ and ult == inf: ps = [{"t": t_, "i": i, "k": "mod"}, {"t": ult, "i": iu, "k": "inf"}]
    elif tipo == "so":
        t_, i = tok_pos(frase, x[tempo][pes])
        if t_ and ult not in TV4 and ult not in PARTS4: ps = [{"t": t_, "i": i, "k": "mod"}]
    elif tipo == "perf":
        t_, i = tok_pos(frase, HB[tempo][pes]); ii = acha(frase, inf)
        if t_ and ult == mod and ii is not None and nucleo.endswith(inf + " " + mod): ps = [{"t": t_, "i": i, "k": "aux"}, {"t": inf, "i": ii, "k": "inf"}, {"t": ult, "i": iu, "k": "modinf"}]; extra["naTabela"] = mod in x["part2"]
    elif tipo == "part":
        t_, i = tok_pos(frase, HB[tempo][pes])
        if t_ and ult in x["part2"] and ult != mod: ps = [{"t": t_, "i": i, "k": "aux"}, {"t": ult, "i": iu, "k": "part"}]
    if not ps: erros.append("frase '%s': a marca '%s' de %s (%s, pessoa %s) não bate com as tabelas do dicionário" % (frase, tipo, mod, tempo, pes)); continue
    if tempo == "sub2" and tipo in ("inf", "so"): extra["igualPret"] = baixo(ps[0]["t"]) in x["pret"][pes]
    if en:
        aponta = [w for w, ks in MKW.items() if any(re.search(r"(?<![A-Za-z])%s(?![A-Za-z])" % re.escape(k), en, re.I) for k in ks)]
        extra["quiz"] = tipo == "inf" and aponta == [mod]
    else: extra["quiz"] = False
    FRM.append({"f": frase, "fonte": ("Wikipedia (en): " if fonte[:2] == "wp" else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "pt": pt, "m": mod, "v": inf, "tempo": tempo, "tipo": tipo, "pes": pes, "p": ps, **extra, **({"en": en} if en else {})})
conf.append(("modais: %d frases das fontes com a marca conferida" % len(FRM), len(FRM) == len(FRM_PT)))
conf.append(("modais: pelo menos 12 frases servem ao treino 'que modal?' (%d)" % sum(1 for f in FRM if f["quiz"]), sum(1 for f in FRM if f["quiz"]) >= 12))
MODS = {"seis": SEIS, "glosas": MGL, "lista7": MLISTA7, "sent": MSENT, "partDef": MPARTDEF, "neg": MNEG, "infs": MINFS, "frases": FRM, "kw": MKW}

# ================= preposições com acusativo, dativo e as de dois casos (DG14) =================
# substantivos só das frases deste tema (fora dos bancos medidos nos temas anteriores)
N6_PT = [["Wand", "Noun", "wall", "parede"]]
NOM6 = {}
for w, cl, en, pt in N6_PT:
    if w in BANCO3: erros.append("N6_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM6[w] = x
BANCO6 = dict(BANCO3); BANCO6.update(NOM6)
def casa6(w, caso, num):
    x = BANCO6.get(w)
    return variantes(x["decl"][caso][0 if num == "sg" else 1]) if x and x.get("decl") else []
K3 = (("accusative", "acc"), ("dative", "dat"), ("genitive", "gen"))
def casos_marca(txt):
    r = []
    for m in re.finditer(r"\[with ([^\]]+)\]", txt):
        for c, k in K3:
            if c in m.group(1) and k not in r: r.append(k)
    return r
# grupo de cada preposição = a lista da Wikipedia em que ela está (as do acusativo e as de dois casos: "Accusative case"; as do dativo e entlang: "Dative case"; as do genitivo: a frase da "Dative case")
PR_PT = {"bis": "até", "durch": "através de, por", "für": "para, por", "gegen": "contra", "ohne": "sem", "um": "em volta de; às (hora)",
         "aus": "de (de dentro de)", "außer": "fora de, exceto", "bei": "junto de, na casa de", "entgegen": "contra, ao encontro de", "gegenüber": "em frente a", "mit": "com", "nach": "depois de; para", "seit": "desde, há", "von": "de", "zu": "a, para",
         "an": "em, junto a", "auf": "sobre, em cima de", "hinter": "atrás de", "in": "em, dentro de", "neben": "ao lado de", "über": "sobre, por cima de", "unter": "sob, embaixo de", "vor": "diante de, antes de", "zwischen": "entre",
         "entlang": "ao longo de", "statt": "em vez de", "trotz": "apesar de", "während": "durante", "wegen": "por causa de"}
PR_GRUPO = [(p, "acc") for p in PREP_ACC] + [(p, "dat") for p, en in PREP_DAT] + [(p, "duas") for p in PREP_DUAS_A] + [(p, "duasD") for p in duasD if p not in PREP_DUAS_A] + [(p, "gen") for p, en in PREP_GEN if p != "außerhalb"]   # außerhalb vem só de um exemplo da página e não tem verbete baixado
PR_GLOSA = dict([(p, en) for p, en in PREP_DAT] + [(p, en) for p, en in PREP_DUAS_D] + [(p, en) for p, en in PREP_GEN])
PRLISTA = {}; PRORDEM = []
for p, grupo in PR_GRUPO:
    v = D["palavras"].get(p)
    if not v: erros.append("preposição sem verbete baixado: " + p); continue
    if p not in PR_PT: erros.append("preposição sem tradução em PR_PT: " + p); continue
    dic = []; soltos = []
    for e in v["entradas"]:
        if e["classe"] not in ("Preposition", "Postposition"): continue
        pos = e["classe"] == "Postposition"
        hc = casos_marca(e["cabeca"])
        if hc:
            m = re.search(r"\[with ([^\]]+)\]", e["cabeca"])
            dic.append({"pos": pos, "casos": hc, "marca": m.group(1), "defs": e["defs"][:8], "ex": [x for x in e["exemplos"] if len(x[0]) <= 70][:4]})
        else:   # verbete que marca o caso em cada definição (auf, in, über, entlang): uma linha por conjunto de casos
            grupos = {}
            for d0 in e["defs"]:
                c = casos_marca(d0)
                if c: grupos.setdefault(",".join(c), []).append(d0)
            for k, ds in grupos.items():
                dic.append({"pos": pos, "casos": k.split(","), "marca": re.search(r"\[with ([^\]]+)\]", ds[0]).group(1), "defs": ds[:8], "ex": []})
            if not grupos: erros.append("%s: entrada de preposição sem marca de caso" % p)
            soltos += [x for x in e["exemplos"] if len(x[0]) <= 70][:6]   # neste tipo de verbete os exemplos não vêm presos a uma definição
    if not dic: erros.append("%s: verbete sem entrada de preposição com marca de caso" % p); continue
    uni = [k for c, k in K3 if any(k in d0["casos"] for d0 in dic)]
    PRLISTA[p] = {"pt": PR_PT[p], "grupo": grupo, "glosa": PR_GLOSA.get(p, ""), "dic": dic, "casos": uni, "exs": soltos, "url": WT + p}
    PRORDEM.append(p)
conf.append(("DG14: as 6 preposições só de acusativo da Wikipedia têm só a marca de acusativo no dicionário", all(PRLISTA[p]["casos"] == ["acc"] for p in PREP_ACC if p in PRLISTA)))
conf.append(("DG14: as 9 preposições de dois casos da Wikipedia têm acusativo e dativo no dicionário", all(PRLISTA[p]["casos"] == ["acc", "dat"] for p in PREP_DUAS_A if p in PRLISTA)))
conf.append(("DG14: as do dativo têm a marca de dativo no dicionário", all("dat" in PRLISTA[p]["casos"] for p, en in PREP_DAT if p in PRLISTA)))
# contrações: a definição do verbete diz "contraction of X + Y"; o caso sai do cruzamento entre os casos que o dicionário dá à preposição e as casas em que a tabela do artigo der tem Y
CT_LISTA = ["zum", "zur", "im", "ins", "am", "ans", "vom", "beim", "aufs", "fürs", "durchs", "ums"]
CONTR = []
for c in CT_LISTA:
    v = D["palavras"].get(c)
    e = next((e for e in (v["entradas"] if v else []) if e["classe"] == "Contraction"), None)
    if not e: erros.append("contração sem verbete (ou sem entrada Contraction): " + c); continue
    m = re.match(r"^(?:\([^)]*\) )?contraction of (\w+)(?: \(“[^”]*”\))? \+‎ (\w+)", e["defs"][0])
    if not m: erros.append("contração %s: definição fora do formato: %s" % (c, e["defs"][0])); continue
    prep, art = m.group(1), m.group(2)
    if prep not in PRLISTA: erros.append("contração %s: a preposição %s não está na lista" % (c, prep)); continue
    casas = [(k, col) for k in PRLISTA[prep]["casos"] for col in range(3) if DET["der"]["t"][k][col] == art]
    ks = sorted(set(k for k, col in casas))
    if len(ks) != 1: erros.append("contração %s: %s + %s não aponta um caso só (%s)" % (c, prep, art, casas)); continue
    CONTR.append({"c": c, "prep": prep, "art": art, "caso": ks[0], "cols": [col for k, col in casas], "def": e["defs"][0].replace("‎", ""), "coloq": e["defs"][0].startswith("(colloquial)"), "ex": [x for x in e["exemplos"] if len(x[0]) <= 60][:3], "url": WT + c})
conf.append(("DG14: 12 contrações lidas", len(CONTR) == 12))
conf.append(("DG14: as contrações da frase da Wikipedia (vom, zum, ans) batem com os verbetes", all(any(x["c"] == c and x["prep"] == p and x["art"] == a for x in CONTR) for c, p, a in (("vom", "von", "dem"), ("zum", "zu", "dem"), ("ans", "an", "das"))) and all(s in NOTAS.get("pr_contr", "") for s in ("von dem becomes vom", "zu dem becomes zum", "an das becomes ans"))))
CT = {x["c"]: x for x in CONTR}
# wo, wohin, woher: a definição do verbete
WOS = []
for w, en, pt in [["wo", "where (at what place)", "onde (em que lugar)"], ["wohin", "where to", "para onde"], ["woher", "where from", "de onde"]]:
    v = D["palavras"].get(w); e = next((e for e in (v["entradas"] if v else []) if any(en in d0 for d0 in e["defs"])), None)
    if not e: erros.append("%s: verbete sem a definição '%s'" % (w, en)); continue
    WOS.append({"w": w, "en": next(d0 for d0 in e["defs"] if en in d0), "pt": pt, "ex": e["exemplos"][:1], "url": WT + w})
# frases: [frase, fonte, [[preposição ou contração como está na frase, complemento, caso]], tradução]
# cada complemento tem de ser, pelas tabelas, uma forma do caso dito; o caso tem de estar entre os que o dicionário dá à preposição;
# numa contração, o artigo embutido tem de servir ao gênero do substantivo
FRR_PT = [
 ["Wir wandern durch den Wald.", "wt:durch", [["durch", "den Wald", "acc"]], "Nós caminhamos pela floresta."],
 ["Sie kämpfen für ihre Freiheit.", "wt:für", [["für", "ihre Freiheit", "acc"]], "Eles lutam pela sua liberdade."],
 ["Das Geschenk ist für dich.", "wt:für", [["für", "dich", "acc"]], "O presente é para você."],
 ["Ohne dich bin ich nichts.", "wt:ohne", [["Ohne", "dich", "acc"]], "Sem você eu não sou nada."],
 ["Es geht um den Kuchen.", "wt:um", [["um", "den Kuchen", "acc"]], "Trata-se do bolo."],
 ["Er hat für das Bier bezahlt.", "wt:bezahlen", [["für", "das Bier", "acc"]], "Ele pagou a cerveja."],
 ["Sport ist wichtig für die Gesundheit.", "wt:wichtig", [["für", "die Gesundheit", "acc"]], "Esporte é importante para a saúde."],
 ["Er ist ein Jahr lang um die Welt gereist.", "wt:lang", [["um", "die Welt", "acc"]], "Ele viajou um ano ao redor do mundo."],
 ["Alkohol ist keine Lösung für ein Problem.", "wt:Lösung", [["für", "ein Problem", "acc"]], "Álcool não é solução para um problema."],
 ["Wir haben neue Schränke für die Küche machen lassen.", "wt:lassen", [["für", "die Küche", "acc"]], "Mandamos fazer armários novos para a cozinha."],
 ["Ich fahre mit dem Bus.", "wt:mit", [["mit", "dem Bus", "dat"]], "Eu vou de ônibus."],
 ["Ich schreibe mit einem Bleistift.", "wt:mit", [["mit", "einem Bleistift", "dat"]], "Eu escrevo com um lápis."],
 ["Die Kinder spielen mit ihrem Hund.", "wt:ihr", [["mit", "ihrem Hund", "dat"]], "As crianças brincam com o cachorro delas."],
 ["Ich bin seit einer Woche krank.", "wt:seit", [["seit", "einer Woche", "dat"]], "Estou doente há uma semana."],
 ["Ich hab’s von meiner Schwester gehört.", "wt:von", [["von", "meiner Schwester", "dat"]], "Eu soube disso pela minha irmã."],
 ["Das Hotel wird von der Firma bezahlt.", "wt:von", [["von", "der Firma", "dat"]], "O hotel é pago pela empresa."],
 ["Das Küken ruft nach seiner Mutter.", "wt:rufen", [["nach", "seiner Mutter", "dat"]], "O pintinho chama pela mãe."],
 ["Ich habe aus der Zeitung von Helgas Tod erfahren.", "wt:erfahren", [["aus", "der Zeitung", "dat"]], "Eu soube da morte de Helga pelo jornal."],
 ["Ich kann gerade nicht. Ich bin bei der Arbeit!", "wt:Arbeit", [["bei", "der Arbeit", "dat"]], "Agora não posso. Estou no trabalho!"],
 ["Das Leben beginnt mit der Geburt und endet mit dem Tod.", "wt:Leben", [["mit", "der Geburt", "dat"], ["mit", "dem Tod", "dat"]], "A vida começa com o nascimento e termina com a morte."],
 ["Ich hab’s ihm erklärt, aber er bleibt bei seiner Meinung.", "wt:bleiben", [["bei", "seiner Meinung", "dat"]], "Eu expliquei a ele, mas ele mantém a opinião dele."],
 ["Das Bild hängt an der Wand.", "wt:an", [["an", "der Wand", "dat"]], "O quadro está pendurado na parede."],
 ["Ich hänge das Bild an die Wand.", "wt:an", [["an", "die Wand", "acc"]], "Eu penduro o quadro na parede."],
 ["Das Buch liegt auf dem Tisch.", "wt:auf", [["auf", "dem Tisch", "dat"]], "O livro está em cima da mesa."],
 ["Ich lege das Buch auf den Tisch.", "wt:auf", [["auf", "den Tisch", "acc"]], "Eu ponho o livro em cima da mesa."],
 ["Das Sofa steht neben dem Tisch.", "wt:neben", [["neben", "dem Tisch", "dat"]], "O sofá fica ao lado da mesa."],
 ["Das Sofa gehört neben den Tisch.", "wt:neben", [["neben", "den Tisch", "acc"]], "O lugar do sofá é ao lado da mesa."],
 ["Über dem Wald ist der Himmel blau.", "wt:über", [["Über", "dem Wald", "dat"]], "Sobre a floresta, o céu é azul."],
 ["Die Vögel flogen über den Wald.", "wt:über", [["über", "den Wald", "acc"]], "Os pássaros voaram por cima da floresta."],
 ["Unsere Kinder sind in der Schule.", "wt:in", [["in", "der Schule", "dat"]], "Nossos filhos estão na escola."],
 ["Er ist in einem Café.", "wt:in", [["in", "einem Café", "dat"]], "Ele está num café."],
 ["Sie sitzt in ihrem Büro.", "wt:Büro", [["in", "ihrem Büro", "dat"]], "Ela está sentada no escritório dela."],
 ["Die Kanzlerin bestellte mich in ihr Büro.", "wt:bestellen", [["in", "ihr Büro", "acc"]], "A chanceler me chamou ao escritório dela."],
 ["Er stand in der Tür.", "wt:Tür", [["in", "der Tür", "dat"]], "Ele estava parado na porta."],
 ["Hast du schon an die Tür geklopft?", "wt:Tür", [["an", "die Tür", "acc"]], "Você já bateu na porta?"],
 ["Da ist wer an der Tür.", "wt:wer", [["an", "der Tür", "dat"]], "Tem alguém na porta."],
 ["Er lag lang auf der Erde.", "wt:lang", [["auf", "der Erde", "dat"]], "Ele estava estendido no chão."],
 ["Er fiel auf die Erde.", "wt:Erde", [["auf", "die Erde", "acc"]], "Ele caiu no chão."],
 ["Leg deine Sachen auf den Stuhl!", "wt:legen", [["auf", "den Stuhl", "acc"]], "Ponha suas coisas na cadeira!"],
 ["Ich habe die ganze Zeit auf meinem Stuhl gesessen!", "wt:Stuhl", [["auf", "meinem Stuhl", "dat"]], "Eu fiquei o tempo todo sentado na minha cadeira!"],
 ["Ich lege mich auf das Bett.", "wt:legen", [["auf", "das Bett", "acc"]], "Eu me deito na cama."],
 ["Als wir klein waren, schliefen mein Bruder und ich in einem Bett.", "wt:ein", [["in", "einem Bett", "dat"]], "Quando éramos pequenos, meu irmão e eu dormíamos na mesma cama."],
 ["Das Licht in der Küche brannte noch immer.", "wt:brennen", [["in", "der Küche", "dat"]], "A luz da cozinha ainda estava acesa."],
 ["Ich sah die Kinder über die Straße gehen.", "wt:gehen", [["über", "die Straße", "acc"]], "Eu vi as crianças atravessarem a rua."],
 ["Der Wald kann gefährlich sein, also bleib auf dem Weg.", "wt:Weg", [["auf", "dem Weg", "dat"]], "A floresta pode ser perigosa, então fique no caminho."],
 ["Du hast nicht auf meinen Brief geantwortet.", "wt:antworten", [["auf", "meinen Brief", "acc"]], "Você não respondeu à minha carta."],
 ["Einmal täglich setzt eine Fähre auf die Insel über.", "wt:übersetzen", [["auf", "die Insel", "acc"]], "Uma vez por dia, uma balsa atravessa até a ilha."],
 ["Er hängt sehr an seiner Schwester.", "wt:hängen", [["an", "seiner Schwester", "dat"]], "Ele é muito apegado à irmã."],
 ["Währenddessen musste ich in einem Hotel wohnen.", "wt:wohnen", [["in", "einem Hotel", "dat"]], "Enquanto isso, eu tive de morar num hotel."],
 ["Meine Tochter ist bis zwei Uhr in der Schule.", "wt:bis", [["in", "der Schule", "dat"]], "Minha filha fica na escola até as duas horas."],
 ["Entlang des Flusses stehen viele Bäume.", "wt:entlang", [["Entlang", "des Flusses", "gen"]], "Ao longo do rio há muitas árvores."],
 ["Entlang dem Fluss stehen viele Bäume.", "wt:entlang", [["Entlang", "dem Fluss", "dat"]], "Ao longo do rio há muitas árvores."],
 ["Ich bin ins Kino gegangen.", "wt:ins", [["ins", "Kino", "acc"]], "Eu fui ao cinema."],
 ["Wir sitzen im Garten.", "wt:Garten", [["im", "Garten", "dat"]], "Estamos sentados no jardim."],
 ["Morgen gehe ich zur Schule.", "wt:ich", [["zur", "Schule", "dat"]], "Amanhã eu vou à escola."],
 ["Er war auf dem Weg zur Arbeit.", "wt:Arbeit", [["auf", "dem Weg", "dat"], ["zur", "Arbeit", "dat"]], "Ele estava a caminho do trabalho."],
 ["Ich bringe die Katze ins Haus.", "wt:bringen", [["ins", "Haus", "acc"]], "Eu levo a gata para dentro de casa."],
 ["Der Apfel hängt am Baum.", "wt:hängen", [["am", "Baum", "dat"]], "A maçã está pendurada na árvore."],
 ["Die Katze steckt im Baum.", "wt:stecken", [["im", "Baum", "dat"]], "A gata está presa na árvore."],
 ["Das Wort steht nicht im Wörterbuch.", "wt:stehen", [["im", "Wörterbuch", "dat"]], "A palavra não está no dicionário."],
 ["Wir haben einen Bären im Wald entdeckt.", "wt:entdecken", [["im", "Wald", "dat"]], "Nós avistamos um urso na floresta."],
 ["Die müden Kinder gingen ins Bett.", "wt:müde", [["ins", "Bett", "acc"]], "As crianças cansadas foram para a cama."],
 ["Das erste Getränk geht aufs Haus.", "wt:auf", [["aufs", "Haus", "acc"]], "A primeira bebida é por conta da casa."],
 ["Mit einem Schwung warf er alle Akten vom Tisch.", "wt:Schwung", [["Mit", "einem Schwung", "dat"], ["vom", "Tisch", "dat"]], "Com um só impulso, ele jogou todas as pastas para fora da mesa."],
 ["Ich habe gestern beim Arzt angerufen und einen Termin ausgemacht.", "wt:anrufen", [["beim", "Arzt", "dat"]], "Ontem eu liguei para o consultório do médico e marquei uma hora."],
 ["Wir kaufen noch Blumen fürs Grab.", "wt:Blume", [["fürs", "Grab", "acc"]], "Ainda vamos comprar flores para o túmulo."],
 ["Im Winter sind die Tage kürzer.", "wt:Tag", [["Im", "Winter", "dat"]], "No inverno os dias são mais curtos."],
 ["Mir wird gern mal schlecht im Auto.", "wt:gern", [["im", "Auto", "dat"]], "Eu enjoo com facilidade no carro."],
 ["Ich mag es, mit dir ins Kino zu gehen.", "wt:mögen", [["mit", "dir", "dat"], ["ins", "Kino", "acc"]], "Eu gosto de ir ao cinema com você."],
 ["Diese Person kommt mir nicht mehr ins Haus!", "wt:Person", [["ins", "Haus", "acc"]], "Essa pessoa não entra mais na minha casa!"],
]
def analisa6(comp, caso):
    """o complemento (pronome, ou determinante + substantivo) é uma forma deste caso? devolve a descrição ou None"""
    ps = comp.split()
    if len(ps) == 1:
        cols = [i for i, x in enumerate(PRON[caso]) if x == comp]
        return {"tipo": "pron", "cols": cols} if cols else None
    if len(ps) != 2: return None
    dt, w = ps
    for num in ("sg", "pl"):
        for lema, y in BANCO6.items():
            if not y.get("decl") or y.get("g") not in ("m", "f", "n") or w not in casa6(lema, caso, num): continue
            col = 3 if num == "pl" else "mfn".index(y["g"])
            ids = [d0 for d0, z in DET.items() if z["t"][caso][col] == dt or dt in z.get("var", {}).get(caso + "." + "mfnp"[col], [])]
            if ids: return {"tipo": "det", "det": ids[0], "dt": dt, "lema": lema, "g": y["g"], "num": num}
    return None
FRR = []
for frase, fonte, partes, pt in FRR_PT:
    achou, url, en = na_fonte(frase, fonte)
    if not achou: erros.append("DG14, frase que não está na fonte %s: %s" % (fonte, frase)); continue
    ps = []; bom = True
    for tok, comp, caso in partes:
        txt = tok + " " + comp
        i = [m.start() for m in re.finditer(r"(?<!\w)%s(?!\w)" % re.escape(txt), frase)]
        if len(i) != 1: erros.append("DG14, frase '%s': '%s' aparece %d vezes" % (frase, txt, len(i))); bom = False; continue
        tl = tok.lower()
        if tl in CT:
            c = CT[tl]
            if c["caso"] != caso: erros.append("DG14, frase '%s': %s é contração de %s, não de %s" % (frase, tok, c["caso"], caso)); bom = False; continue
            lema = next((l for l, y in BANCO6.items() if y.get("decl") and y.get("g") in ("m", "f", "n") and comp in casa6(l, caso, "sg") and "mfn".index(y["g"]) in c["cols"]), None)
            if not lema: erros.append("DG14, frase '%s': %s não é, pelas tabelas, um substantivo no %s singular do gênero que %s pede" % (frase, comp, caso, tok)); bom = False; continue
            ps.append({"i": i[0], "t": txt, "tok": tok, "prep": c["prep"], "contr": tl, "art": c["art"], "comp": comp, "caso": caso, "tipo": "contr", "lema": lema, "g": BANCO6[lema]["g"], "num": "sg", "grupo": PRLISTA[c["prep"]]["grupo"]})
        else:
            if tl not in PRLISTA: erros.append("DG14, frase '%s': %s não está na lista de preposições" % (frase, tok)); bom = False; continue
            if caso not in PRLISTA[tl]["casos"]: erros.append("DG14, frase '%s': o dicionário não dá %s a %s" % (frase, caso, tl)); bom = False; continue
            a = analisa6(comp, caso)
            if not a: erros.append("DG14, frase '%s': '%s' não é %s pelas tabelas" % (frase, comp, caso)); bom = False; continue
            outros = [k for k in PRLISTA[tl]["casos"] if k != caso and analisa6(comp, k)]
            ps.append(dict(a, i=i[0], t=txt, tok=tok, prep=tl, comp=comp, caso=caso, grupo=PRLISTA[tl]["grupo"], amb=outros))
    if not bom: continue
    FRR.append({"f": frase, "fonte": "Wiktionary (en): " + fonte[3:], "url": url, "en": en, "pt": pt, "p": sorted(ps, key=lambda q: q["i"])})
conf.append(("DG14: nas frases, nenhum complemento de preposição de dois casos serve aos dois casos", not any(q.get("amb") for f in FRR for q in f["p"] if q["grupo"] == "duas")))
PREPS = {"lista": PRLISTA, "ordem": PRORDEM, "contr": CONTR, "wos": WOS, "frases": FRR, "wiki": {"acc": PREP_ACC, "dat": [p for p, en in PREP_DAT], "duas": PREP_DUAS_A, "duasD": duasD, "gen": [p for p, en in PREP_GEN]}}


# ================= DG15: verbos reflexivos e verbos com preposição fixa (Wiktionary: rótulos "reflexive" e marcas "[with auf (+ accusative)]"; Wikipedia: Reflexive verb, Reflexive pronoun) =================
# verbos só deste tema: [infinitivo, palavra em inglês de uma definição, tradução]. Ficam FORA dos bancos anteriores (VERB5), para as medidas de DG09 a DG13 não mudarem.
V5_PT = [["freuen", "glad", "alegrar"], ["interessieren", "interest", "interessar"], ["erinnern", "remind", "lembrar"], ["ärgern", "annoy", "irritar"], ["kümmern", "care", "cuidar; importar"],
 ["bedanken", "thank", "agradecer"], ["beschäftigen", "busy", "ocupar"], ["entscheiden", "decide", "decidir"], ["beeilen", "hurry", "apressar-se"], ["fürchten", "afraid", "temer"], ["achten", "attention", "prestar atenção; respeitar"],
 ["bestehen", "consist", "consistir; insistir; passar (em prova)"], ["teilnehmen", "participate", "participar"], ["sorgen", "worry", "cuidar; preocupar"], ["verlieben", "love", "apaixonar-se"], ["gewöhnen", "accustom", "acostumar"],
 ["unterhalten", "converse", "conversar; entreter"], ["entschuldigen", "apologize", "desculpar"], ["konzentrieren", "concentrate", "concentrar"], ["irren", "err", "enganar-se; vagar"], ["schämen", "ashamed", "envergonhar-se"],
 ["wundern", "surprised", "admirar, espantar"], ["erholen", "recover", "recuperar-se"], ["erkälten", "cold", "resfriar-se"], ["abhängen", "depend", "depender"], ["leiden", "suffer", "sofrer"], ["aufpassen", "attentive", "prestar atenção, tomar conta"],
 ["kämmen", "hair", "pentear"], ["streiten", "argue", "brigar, discutir"], ["verabschieden", "goodbye", "despedir"], ["beschweren", "complain", "reclamar"], ["bemühen", "effort", "esforçar-se"], ["setzen", "sit", "sentar, pôr sentado"], ["anziehen", "attract", "atrair; vestir"]]
VERB5 = {}
for w, en, pt in V5_PT:
    if w in TV4: erros.append("V5_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en, pt)
    if x: VERB5[w] = x
TV5 = dict(TV4); TV5.update(VERB5)
# sentidos: [verbo, trecho da definição do verbete (tem de casar com uma só definição), tradução do site]. O gerador lê no rótulo da definição se o sentido é reflexivo
# (e o caso, quando o rótulo diz "accusative reflexive" ou "dative reflexive") e, na marca "[with …]", a preposição e o caso.
RV_PT = [
 ["freuen", "to be glad, pleased, or happy about something", "ficar contente com"], ["freuen", "to look forward to", "esperar com alegria por"], ["freuen", "to be happy for someone", "ficar feliz por (alguém)"],
 ["interessieren", "to be interested in", "interessar-se por"], ["warten", "to wait (for)", "esperar por"], ["erinnern", "to remember, to be reminded of", "lembrar-se de"], ["ärgern", "to be annoyed, to be angry", "irritar-se com"],
 ["kümmern", "to take care, to look after", "cuidar de"], ["bedanken", "to thank, to express thanks", "agradecer a (alguém) por (algo)"], ["beschäftigen", "to keep oneself busy", "ocupar-se com"], ["entscheiden", "to opt, to decide", "decidir-se por"],
 ["treffen", "to meet; to encounter", "encontrar-se com"], ["beeilen", "to hurry, to hasten", "apressar-se"], ["vorstellen", "to introduce oneself", "apresentar-se"], ["vorstellen", "to imagine, to envision", "imaginar"],
 ["fürchten", "to be afraid", "ter medo de"], ["glauben", "to believe in", "acreditar em"], ["hoffen", "to hope [with auf", "ter esperança de, esperar por"], ["achten", "to keep an eye on", "ficar de olho em"], ["achten", "to care about, to pay attention to", "prestar atenção em"],
 ["antworten", "to answer, to reply [with auf", "responder a"], ["bestehen", "to consist", "consistir em, ser feito de"], ["bestehen", "to insist", "insistir em"], ["teilnehmen", "to participate", "participar de"],
 ["sorgen", "to take care of, to care for, to look after", "cuidar de"], ["sorgen", "to bring about, to ensure", "providenciar, causar"], ["sorgen", "to worry, to be worried", "preocupar-se com"], ["verlieben", "to fall in love [with in", "apaixonar-se por"],
 ["gewöhnen", "to get used (to)", "acostumar-se a"], ["unterhalten", "to converse", "conversar com (alguém) sobre (algo)"], ["entschuldigen", "to apologize", "pedir desculpas a"], ["konzentrieren", "to concentrate, to focus", "concentrar-se em"],
 ["irren", "to err, to be wrong", "enganar-se"], ["schämen", "to be ashamed", "ter vergonha de"], ["wundern", "to wonder, to consider something strange", "estranhar, admirar-se de"], ["erholen", "to relax, to recover", "recuperar-se de"],
 ["erkälten", "to catch a cold", "resfriar-se"], ["abhängen", "to depend", "depender de"], ["leiden", "to suffer [with an", "sofrer de"], ["aufpassen", "to look after, to take care of", "tomar conta de"], ["kämmen", "to groom someone’s hair", "pentear(-se)"],
 ["streiten", "to argue; to fight; to quarrel", "brigar com (alguém) por (algo)"], ["verabschieden", "to say goodbye (to); to take leave", "despedir-se de"], ["beschweren", "to complain", "reclamar de"], ["bemühen", "to make an effort", "esforçar-se"], ["bemühen", "to trouble oneself", "dar-se ao trabalho com"],
 ["denken", "to think [with an", "pensar em"], ["denken", "not to forget; to remember", "lembrar de, não esquecer"], ["denken", "(transitive, dative reflexive) to imagine", "imaginar"], ["denken", "to think, to believe, to assume", "achar, supor"],
 ["sprechen", "to speak, to talk, to give a speech", "falar sobre"], ["fragen", "to wonder (literally", "perguntar-se"], ["setzen", "(reflexive, of a person) to sit down", "sentar-se"], ["fühlen", "to feel (somehow", "sentir-se"],
 ["handeln", "to be about; to deal with [with von", "tratar de (livro, filme)"], ["handeln", "to trade in; to deal; to sell", "negociar com, vender"], ["handeln", "to be a case of", "tratar-se de"], ["waschen", "to wash", "lavar(-se)"], ["anziehen", "to attract one another", "atrair-se (um ao outro)"],
 ["hören", "to listen (to pay attention", "dar ouvidos a, obedecer"], ["stehen", "to represent, to stand for", "representar, significar"], ["halten", "to consider oneself", "achar-se, considerar-se"], ["halten", "to adhere to, to follow", "seguir, ater-se a"],
 ["rechnen", "to count on, expect", "contar com"], ["anfangen", "to begin, to start [with mit", "começar com"], ["ankommen", "to depend [with auf", "depender de"], ["erzählen", "to talk [with von", "contar sobre"], ["passen", "to go with", "combinar com"],
 ["spielen", "to play (engage in some activity", "brincar com, jogar com"], ["leben", "to live off, subsist", "viver de"], ["leben", "to cope with, to live with", "conviver com"], ["wünschen", "to wish for; to make a wish for", "desejar (para si)"],
 ["schreiben", "to write to each other", "escrever-se (um ao outro)"], ["verstehen", "to understand oneself, to understand each other", "entender-se"], ["lesen", "to read (to give off a certain impression", "ler-se (o texto)"], ["schlafen", "to sleep on something", "pensar até o dia seguinte sobre"],
 ["folgen", "to follow (as a consequence)", "seguir-se de, resultar de"], ["aufhören", "to stop; to quit; to cease", "parar com"], ["arbeiten", "to work (to do a specific task", "trabalhar em"], ["bleiben", "to stick, to stay [with bei", "manter-se em, ficar com"],
 ["gehören", "to be proper", "ser apropriado, convir"], ["lassen", "can (followed by a passive infinitive", "poder ser (feito)"], ["finden", "to be found, can be found", "achar-se, aparecer"], ["nehmen", "to use (time, effort", "reservar para si (tempo)"],
]
def marcas15(df):
    r = []
    for m in re.finditer(r"\[with ([^\]]+)\]", df):
        for m2 in re.finditer(r"(?<![A-Za-zäöüß])([a-zäöüß]+) \(\+ (accusative|dative|genitive)[^)]*\)(?: ‘([^’]*)’)?", m.group(1)):
            p_, c_ = m2.group(1), dict(K3)[m2.group(2)]
            if p_ in PRLISTA and not any(x["prep"] == p_ and x["caso"] == c_ for x in r): r.append({"prep": p_, "caso": c_, "glosa": m2.group(3) or ""})
    return r
SENT15 = []
for v, trecho, pt in RV_PT:
    if v not in TV5: erros.append("RV_PT: %s não está no banco de verbos" % v); continue
    ach = [(df, exs) for e in D["palavras"][v]["entradas"] if e["classe"] == "Verb" for df, exs in e.get("defs_ex", []) if trecho in df]
    if len(ach) != 1: erros.append("RV_PT: '%s' casa com %d definições de %s" % (trecho, len(ach), v)); continue
    df, exs = ach[0]; rot = re.match(r"^\(([^)]*)\)", df); rot = rot.group(1) if rot else ""
    refl = "reflexive" in rot
    rc = "acc" if re.search(r"accusative reflexive|reflexive accusative", rot) else "dat" if re.search(r"dative reflexive|reflexive dative", rot) else None
    so = refl and not re.search(r"\bor\b|often|sometimes|usually", rot)
    ps = marcas15(df)
    if not refl and not ps: erros.append("RV_PT: a definição de %s ('%s') não tem rótulo reflexivo nem preposição com caso" % (v, trecho)); continue
    # o que os exemplos da própria definição mostram: mich/dich (acusativo) ou mir/dir (dativo)
    # só vale o exemplo em que o pronome é da pessoa do sujeito: ich … mich/mir, du … dich/dir, ou imperativo (sem ich nem du) com dich/dir
    def mostra15(frase):
        t = [x.lower() for x in re.findall(r"[A-Za-zäöüß]+", frase)]
        a = ("ich" in t and "mich" in t) or ("du" in t and "dich" in t) or ("ich" not in t and "du" not in t and "dich" in t)
        d = ("ich" in t and "mir" in t) or ("du" in t and "dir" in t) or ("ich" not in t and "du" not in t and "dir" in t)
        return "acc" if a and not d else "dat" if d and not a else None
    vistos15 = [(x[0], mostra15(x[0])) for x in exs]
    ea = any(c == "acc" for _, c in vistos15); ed = any(c == "dat" for _, c in vistos15)
    alvo15 = "acc" if ea and not ed else "dat" if ed and not ea else None
    prova = next((f for f, c in vistos15 if c == alvo15), None) if refl and alvo15 else None
    SENT15.append({"v": v, "pt": pt, "en": df[:420], "exProva": prova, "rot": rot, "refl": refl, "soRefl": so, "reflCaso": rc, "exCaso": ("acc" if ea and not ed else "dat" if ed and not ea else None) if refl else None, "preps": ps,
                   "exs": [x for x in exs if len(x[0]) <= 80][:3], "url": WT + v})
conf.append(("DG15: onde o rótulo do dicionário diz o caso do reflexivo e os exemplos mostram mich/dich ou mir/dir, os dois concordam", all(s["reflCaso"] == s["exCaso"] for s in SENT15 if s["reflCaso"] and s["exCaso"])))
conf.append(("DG15: o caso de cada preposição fixa é um dos que o verbete da preposição dá (DG14)", all(q["caso"] in PRLISTA[q["prep"]]["casos"] for s in SENT15 for q in s["preps"])))
def sent15(v, trecho): return next((k for k, s in enumerate(SENT15) if s["v"] == v and trecho in s["en"]), None)

# os tipos de reflexivo da Wikipedia (Reflexive verb), com os exemplos do alemão de cada tabela; as traduções são do site
TIPO15_PT = {"Properly reflexive": ["prop", "reflexivo propriamente dito", "rf_t_prop", ["Peter se lava.", "Peter lava o gato."]], "Reciprocal": ["rec", "recíproco", "rf_t_rec", ["Maria e Peter se beijam (beijam um ao outro).", "Maria beija Peter."]],
             "Autocausative": ["auto", "autocausativo", "rf_t_auto", ["Peter se aborreceu."]], "Anticausative": ["anti", "anticausativo", "rf_t_anti", ["A porta se abriu."]], "Intransitive or impersonal": ["imp", "impessoal", "rf_t_imp", ["Trabalha-se bem aqui.", "Diz-se que..."]]}
TIPOS15 = []
for t in D["reflexivos"]["tipos"]:
    if t["secao"] not in TIPO15_PT: erros.append("DG15: tipo de reflexivo sem tradução: " + t["secao"]); continue
    idt, nome, nt, pts = TIPO15_PT[t["secao"]]
    if len(pts) != len(t["de"]): erros.append("DG15: tipo %s: %d exemplos na fonte e %d traduções" % (t["secao"], len(t["de"]), len(pts))); continue
    TIPOS15.append({"id": idt, "nome": nome, "secao": t["secao"], "nota": nt, "de": t["de"], "en": t["en"], "pt": pts, "url": t["url"]})
conf.append(("DG15: cinco tipos de reflexivo com exemplo em alemão na fonte", len(TIPOS15) == 5 and all(x["nota"] in NOTAS for x in TIPOS15)))
conf.append(("DG15: wäscht, ärgerte, öffnete e arbeitet (exemplos da Wikipedia) são formas dos verbos no dicionário", "wäscht" in TV5["waschen"]["pres"][2] and "ärgerte" in TV5["ärgern"]["pret"][2] and "öffnete" in TV5["öffnen"]["pret"][2] and "arbeitet" in TV5["arbeiten"]["pres"][2]))

# darauf, worauf e os outros: [palavra, preposição, trecho de uma definição do verbete, tradução do site]
DA_PT = [["darauf", "auf", "on it", "em cima disso; nisso"], ["worauf", "auf", "on which", "em quê? sobre o quê?"], ["daran", "an", "on it, on that", "nisso, junto disso"], ["woran", "an", "on what, at what", "em quê?"],
 ["damit", "mit", "pronominal adverb of mit", "com isso"], ["womit", "mit", "with what", "com quê?"], ["dafür", "für", "for that, for it", "para isso, por isso"], ["wofür", "für", "for what", "para quê? por quê?"],
 ["davon", "von", "from it, from that", "disso"], ["wovon", "von", "about what", "de quê?"], ["dazu", "zu", "to it, to that", "a isso, para isso"], ["wozu", "zu", "to what, for what", "para quê?"],
 ["darüber", "über", "about it/this/that", "sobre isso"], ["worüber", "über", "corresponding to über was", "sobre o quê?"], ["danach", "nach", "after it, after that", "depois disso; atrás disso"], ["wonach", "nach", "after what", "atrás de quê? depois de quê?"],
 ["dabei", "bei", "pronominal adverb of bei", "junto disso, nisso"], ["wobei", "bei", "by what, about what", "em quê? junto de quê?"], ["darin", "in", "in it, in that", "nisso, dentro disso"], ["worin", "in", "in what", "em quê? dentro de quê?"],
 ["dagegen", "gegen", "against it", "contra isso"], ["wogegen", "gegen", "against what", "contra o quê?"], ["darum", "um", "around it", "em volta disso; por isso"], ["worum", "um", "about what", "de quê? em volta de quê?"],
 ["daraus", "aus", "out of it", "disso, de dentro disso"], ["woraus", "aus", "out of what", "de quê?"], ["davor", "vor", "in front of that/it", "diante disso; antes disso"], ["wovor", "vor", "in front of what", "diante de quê?"]]
DA15 = {}; DAPREPS = []
for w, prep, trecho, pt in DA_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("DA_PT: %s sem verbete baixado" % w); continue
    ds = [d for e in p["entradas"] if e["classe"] == "Adverb" for d in e["defs"]]
    df = next((d for d in ds if trecho in d), None)
    if not df: erros.append("DA_PT: '%s' não está numa definição de advérbio de %s (%s)" % (trecho, w, ds[:4])); continue
    if prep not in PRLISTA: erros.append("DA_PT: %s não é preposição da lista" % prep); continue
    ini = "da" if w.startswith("da") else "wo"
    exs = [x for e in p["entradas"] if e["classe"] == "Adverb" for d_, xs in e.get("defs_ex", []) for x in xs if len(x[0]) <= 70][:2]
    DA15[w] = {"prep": prep, "ini": ini, "pt": pt, "en": df[:170], "defs": ds[:4], "et": (p["etimologia"] or [""])[0][:200], "regra": ini + ("r" if prep[0] in "aeiouäöü" else "") + prep == w, "exs": exs, "url": WT + w}
    if prep not in DAPREPS: DAPREPS.append(prep)
conf.append(("DG15: 28 palavras com da- e wo-, duas para cada uma de 14 preposições", len(DA15) == 28 and len(DAPREPS) == 14 and all(sum(1 for x in DA15.values() if x["prep"] == p_ and x["ini"] == i_) == 1 for p_ in DAPREPS for i_ in ("da", "wo"))))
conf.append(("DG15: o verbete de dabei diz o que a palavra substitui (preposição + pronome, menos para pessoas)", "replaces bei + demonstrative or personal pronoun, unless referring to people" in DA15.get("dabei", {}).get("en", "")))

# substantivos só das frases deste tema (fora dos bancos medidos)
N7_PT = []
NOM7 = {}
for w, cl, en, pt in N7_PT:
    if w in BANCO6: erros.append("N7_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en, pt, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM7[w] = x
BANCO6.update(NOM7)

# frases: [frase literal, "wt:verbete", verbo, trecho da definição do sentido, marcas, tradução]
#   ["r", pronome, coluna da pessoa]        pronome reflexivo (o gerador confere a forma na tabela dos reflexivos e o sujeito)
#   ["p", preposição ou contração, complemento, caso]   complemento conferido nas tabelas, como no DG14
#   ["p0", preposição, complemento]         só a preposição é conferida (o complemento tem palavra fora das tabelas do site)
#   ["d", palavra]                          darauf, worauf etc.: a preposição dela tem de ser a do verbo
FRX_PT = [
 ["Er freut sich darüber.", "wt:freuen", "freuen", "to be glad, pleased", [["r", "sich", 2], ["d", "darüber"]], "Ele fica contente com isso."],
 ["Wir freuen uns auf Sie!", "wt:freuen", "freuen", "to look forward to", [["r", "uns", 5], ["p", "auf", "Sie", "acc"]], "Esperamos pelo senhor com alegria!"],
 ["Das ist ja super! Ich freue mich so unglaublich für dich!", "wt:freuen", "freuen", "to be happy for someone", [["r", "mich", 0], ["p", "für", "dich", "acc"]], "Que ótimo! Fico tão incrivelmente feliz por você!"],
 ["Claudia interessiert sich für holländische Architektur.", "wt:interessieren", "interessieren", "to be interested in", [["r", "sich", 3], ["p0", "für", "holländische Architektur"]], "Claudia se interessa por arquitetura holandesa."],
 ["Ich ärgere mich über die hohen Preise.", "wt:ärgern", "ärgern", "to be annoyed", [["r", "mich", 0], ["p0", "über", "die hohen Preise"]], "Eu me irrito com os preços altos."],
 ["Wer kümmert sich um die Ausbildung der Lehrlinge?", "wt:kümmern", "kümmern", "to take care, to look after", [["r", "sich", 2], ["p0", "um", "die Ausbildung"]], "Quem cuida da formação dos aprendizes?"],
 ["Du musst dich bei ihr bedanken.", "wt:bedanken", "bedanken", "to thank, to express thanks", [["r", "dich", 1], ["p", "bei", "ihr", "dat"]], "Você tem de agradecer a ela."],
 ["Sie bedankte sich höflich für die Unterstützung.", "wt:bedanken", "bedanken", "to thank, to express thanks", [["r", "sich", 3], ["p0", "für", "die Unterstützung"]], "Ela agradeceu educadamente pelo apoio."],
 ["Ich habe mich heute mit dem Wiki beschäftigt.", "wt:beschäftigen", "beschäftigen", "to keep oneself busy", [["r", "mich", 0], ["p0", "mit", "dem Wiki"]], "Hoje eu me ocupei com o wiki."],
 ["Ich habe mich für den Deutschkurs entschieden.", "wt:entscheiden", "entscheiden", "to opt, to decide", [["r", "mich", 0], ["p0", "für", "den Deutschkurs"]], "Eu me decidi pelo curso de alemão."],
 ["Wir treffen uns morgen.", "wt:treffen", "treffen", "to meet; to encounter", [["r", "uns", 5]], "Nós nos encontramos amanhã."],
 ["Ich kann's mir nicht vorstellen!", "wt:vorstellen", "vorstellen", "to imagine, to envision", [["r", "mir", 0]], "Não consigo imaginar isso!"],
 ["Glaubst du an Engel?", "wt:glauben", "glauben", "to believe in", [["p0", "an", "Engel"]], "Você acredita em anjos?"],
 ["Woran glaubst du?", "wt:glauben", "glauben", "to believe in", [["d", "Woran"]], "Em que você acredita?"],
 ["Ich glaube an dich! Du kannst es schaffen!", "wt:glauben", "glauben", "to believe in", [["p", "an", "dich", "acc"]], "Eu acredito em você! Você consegue!"],
 ["Ich hoffe auf eine vollständige Heilung.", "wt:hoffen", "hoffen", "to hope [with auf", [["p0", "auf", "eine vollständige Heilung"]], "Espero uma cura completa."],
 ["Ich achte auf meine Linie.", "wt:achten", "achten", "to keep an eye on", [["p0", "auf", "meine Linie"]], "Eu cuido da minha linha (do meu peso)."],
 ["Du hast nicht auf meinen Brief geantwortet.", "wt:antworten", "antworten", "to answer, to reply [with auf", [["p", "auf", "meinen Brief", "acc"]], "Você não respondeu à minha carta."],
 ["Deutschland besteht aus 16 Bundesländern.", "wt:bestehen", "bestehen", "to consist", [["p0", "aus", "16 Bundesländern"]], "A Alemanha é formada por 16 estados."],
 ["Er besteht darauf, dass dem Druck nicht nachgegeben wird.", "wt:bestehen", "bestehen", "to insist", [["d", "darauf"]], "Ele insiste em que não se ceda à pressão."],
 ["Er sorgt für den Haushalt.", "wt:sorgen", "sorgen", "to take care of, to care for", [["p0", "für", "den Haushalt"]], "Ele cuida da casa."],
 ["Sie sorgt für meine Kinder.", "wt:sorgen", "sorgen", "to take care of, to care for", [["p", "für", "meine Kinder", "acc"]], "Ela cuida dos meus filhos."],
 ["Ich habe dafür gesorgt, dass wir nicht gestört werden.", "wt:sorgen", "sorgen", "to bring about, to ensure", [["d", "dafür"]], "Eu providenciei para que não sejamos incomodados."],
 ["Ich sorge mich um deine Gesundheit.", "wt:sorgen", "sorgen", "to worry, to be worried", [["r", "mich", 0], ["p", "um", "deine Gesundheit", "acc"]], "Eu me preocupo com a sua saúde."],
 ["Sorg dich nicht!", "wt:sorgen", "sorgen", "to worry, to be worried", [["r", "dich", 1]], "Não se preocupe!"],
 ["Wir haben uns verliebt.", "wt:verlieben", "verlieben", "to fall in love [with in", [["r", "uns", 5]], "Nós nos apaixonamos."],
 ["Ich verliebte mich Hals über Kopf in sie.", "wt:verlieben", "verlieben", "to fall in love [with in", [["r", "mich", 0], ["p", "in", "sie", "acc"]], "Eu me apaixonei perdidamente por ela."],
 ["Sie hat sich daran gewöhnt.", "wt:gewöhnen", "gewöhnen", "to get used (to)", [["r", "sich", 3], ["d", "daran"]], "Ela se acostumou com isso."],
 ["Ich kann mich nicht daran gewöhnen.", "wt:gewöhnen", "gewöhnen", "to get used (to)", [["r", "mich", 0], ["d", "daran"]], "Não consigo me acostumar com isso."],
 ["Er hat sich mit einem Mitarbeiter über die Arbeit unterhalten.", "wt:unterhalten", "unterhalten", "to converse", [["r", "sich", 2], ["p0", "mit", "einem Mitarbeiter"], ["p", "über", "die Arbeit", "acc"]], "Ele conversou com um colega sobre o trabalho."],
 ["Er hat sich bei ihr entschuldigt.", "wt:entschuldigen", "entschuldigen", "to apologize", [["r", "sich", 2], ["p", "bei", "ihr", "dat"]], "Ele pediu desculpas a ela."],
 ["In den nächsten Monaten konzentriere ich mich auf mein neues Buch.", "wt:konzentrieren", "konzentrieren", "to concentrate, to focus", [["r", "mich", 0], ["p0", "auf", "mein neues Buch"]], "Nos próximos meses eu me concentro no meu novo livro."],
 ["Du solltest dich schämen.", "wt:schämen", "schämen", "to be ashamed", [["r", "dich", 1]], "Você deveria ter vergonha."],
 ["Ich schäme mich für meine Wohnung.", "wt:schämen", "schämen", "to be ashamed", [["r", "mich", 0], ["p", "für", "meine Wohnung", "acc"]], "Tenho vergonha do meu apartamento."],
 ["Sie wundern sich über den Inhalt des Kästchens.", "wt:wundern", "wundern", "to wonder, to consider something strange", [["r", "sich", 7], ["p0", "über", "den Inhalt"]], "Eles estranham o conteúdo da caixinha."],
 ["Ich erhole mich von einer anstrengenden Reise.", "wt:erholen", "erholen", "to relax, to recover", [["r", "mich", 0], ["p0", "von", "einer anstrengenden Reise"]], "Estou me recuperando de uma viagem cansativa."],
 ["Es hängt vom Wetter ab.", "wt:abhängen", "abhängen", "to depend", [["p", "vom", "Wetter", "dat"]], "Depende do tempo."],
 ["Die Gefangenen leiden an Unterernährung.", "wt:leiden", "leiden", "to suffer [with an", [["p0", "an", "Unterernährung"]], "Os prisioneiros sofrem de desnutrição."],
 ["Könntest du kurz auf meinen Hund aufpassen?", "wt:aufpassen", "aufpassen", "to look after, to take care of", [["p", "auf", "meinen Hund", "acc"]], "Você poderia tomar conta do meu cachorro um instante?"],
 ["Ich kämme mich kurz.", "wt:kämmen", "kämmen", "to groom someone’s hair", [["r", "mich", 0]], "Vou me pentear rapidinho."],
 ["Ich streite mich oft mit meiner Mutter.", "wt:streiten", "streiten", "to argue; to fight; to quarrel", [["r", "mich", 0], ["p", "mit", "meiner Mutter", "dat"]], "Eu brigo muito com a minha mãe."],
 ["Die Kinder streiten sich um das Spielzeug.", "wt:streiten", "streiten", "to argue; to fight; to quarrel", [["r", "sich", 7], ["p0", "um", "das Spielzeug"]], "As crianças brigam pelo brinquedo."],
 ["Wir streiten uns über die Politik.", "wt:streiten", "streiten", "to argue; to fight; to quarrel", [["r", "uns", 5], ["p0", "über", "die Politik"]], "Nós brigamos por causa de política."],
 ["Nach der Party haben wir uns von unseren Freunden verabschiedet.", "wt:verabschieden", "verabschieden", "to say goodbye (to); to take leave", [["r", "uns", 5], ["p", "von", "unseren Freunden", "dat"]], "Depois da festa nos despedimos dos nossos amigos."],
 ["Ich kann nichts versprechen, aber ich werde mich bemühen.", "wt:bemühen", "bemühen", "to make an effort", [["r", "mich", 0]], "Não posso prometer nada, mas vou me esforçar."],
 ["Ich denke an früher.", "wt:denken", "denken", "to think [with an", [["p0", "an", "früher"]], "Eu penso no passado."],
 ["Denk an den Schlüssel!", "wt:denken", "denken", "not to forget; to remember", [["p0", "an", "den Schlüssel"]], "Não esqueça a chave!"],
 ["Das kann ich mir denken.", "wt:denken", "denken", "(transitive, dative reflexive) to imagine", [["r", "mir", 0]], "Isso eu posso imaginar."],
 ["Ja, das dachte ich mir.", "wt:denken", "denken", "to think, to believe, to assume", [["r", "mir", 0]], "É, foi o que eu pensei."],
 ["Ich frage mich, wer mir helfen kann.", "wt:fragen", "fragen", "to wonder (literally", [["r", "mich", 0]], "Eu me pergunto quem pode me ajudar."],
 ["Ich fühle mich glücklich.", "wt:fühlen", "fühlen", "to feel (somehow", [["r", "mich", 0]], "Eu me sinto feliz."],
 ["Er handelt mit Teppichen.", "wt:handeln", "handeln", "to trade in; to deal; to sell", [["p0", "mit", "Teppichen"]], "Ele negocia tapetes."],
 ["Das Buch handelt von Hasen.", "wt:handeln", "handeln", "to be about; to deal with [with von", [["p0", "von", "Hasen"]], "O livro trata de coelhos."],
 ["Es handelt sich um ein Missverständnis.", "wt:handeln", "handeln", "to be a case of", [["r", "sich", 4], ["p0", "um", "ein Missverständnis"]], "Trata-se de um mal-entendido."],
 ["Wasch dir die Hände, bevor du zu Tisch gehst.", "wt:waschen", "waschen", "to wash", [["r", "dir", 1]], "Lave as mãos antes de vir para a mesa."],
 ["Gegensätze ziehen sich an.", "wt:anziehen", "anziehen", "to attract one another", [["r", "sich", 7]], "Os opostos se atraem."],
 ["Du musst auf deine Eltern hören.", "wt:hören", "hören", "to listen (to pay attention", [["p0", "auf", "deine Eltern"]], "Você tem de obedecer aos seus pais."],
 ["Rote Rosen stehen für Liebe und Leidenschaft.", "wt:stehen", "stehen", "to represent, to stand for", [["p0", "für", "Liebe und Leidenschaft"]], "Rosas vermelhas representam amor e paixão."],
 ["Sie hält sich für besonders gescheit.", "wt:halten", "halten", "to consider oneself", [["r", "sich", 3], ["p0", "für", "besonders gescheit"]], "Ela se acha especialmente esperta."],
 ["Damit habe ich nicht gerechnet.", "wt:rechnen", "rechnen", "to count on, expect", [["d", "Damit"]], "Com isso eu não contava."],
 ["Morgen fangen wir mit dem Projekt an.", "wt:anfangen", "anfangen", "to begin, to start [with mit", [["p0", "mit", "dem Projekt"]], "Amanhã começamos o projeto."],
 ["Es kommt darauf an.", "wt:ankommen", "ankommen", "to depend [with auf", [["d", "darauf"]], "Depende."],
 ["Es kommt auf dich an.", "wt:ankommen", "ankommen", "to depend [with auf", [["p", "auf", "dich", "acc"]], "Depende de você."],
 ["Sie erzählte mir von ihrer Kindheit.", "wt:erzählen", "erzählen", "to talk [with von", [["p0", "von", "ihrer Kindheit"]], "Ela me contou sobre a infância dela."],
 ["Diese Schuhe passen gut zu meiner Jacke.", "wt:passen", "passen", "to go with", [["p0", "zu", "meiner Jacke"]], "Estes sapatos combinam bem com a minha jaqueta."],
 ["Die Katze spielt mit einer Schnur.", "wt:spielen", "spielen", "to play (engage in some activity", [["p0", "mit", "einer Schnur"]], "O gato brinca com um barbante."],
 ["Er lebte von Brot und Wasser.", "wt:leben", "leben", "to live off, subsist", [["p0", "von", "Brot und Wasser"]], "Ele vivia de pão e água."],
 ["Du wirst wohl damit leben müssen!", "wt:leben", "leben", "to cope with, to live with", [["d", "damit"]], "Você vai ter de conviver com isso!"],
 ["Ich wünsche mir ein Meerschweinchen.", "wt:wünschen", "wünschen", "to wish for; to make a wish for", [["r", "mir", 0]], "Eu quero ganhar um porquinho-da-índia."],
 ["Wir schreiben uns regelmäßig.", "wt:schreiben", "schreiben", "to write to each other", [["r", "uns", 5]], "Nós nos escrevemos regularmente."],
 ["Die beiden verstehen sich gut.", "wt:verstehen", "verstehen", "to understand oneself, to understand each other", [["r", "sich", 7]], "Os dois se entendem bem."],
 ["Das liest sich fast wie ein Abenteuerroman.", "wt:lesen", "lesen", "to read (to give off a certain impression", [["r", "sich", 4]], "Isso se lê quase como um romance de aventura."],
 ["Ich werde eine Nacht darüber schlafen.", "wt:schlafen", "schlafen", "to sleep on something", [["d", "darüber"]], "Vou pensar nisso até amanhã (dormir uma noite sobre isso)."],
 ["Daraus folgt, dass der Butler es getan hat.", "wt:folgen", "folgen", "to follow (as a consequence)", [["d", "Daraus"]], "Disso se conclui que foi o mordomo."],
 ["Hör damit auf und komm her!", "wt:aufhören", "aufhören", "to stop; to quit; to cease", [["d", "damit"]], "Pare com isso e venha cá!"],
 ["Sie hat mit dem Rauchen aufgehört.", "wt:aufhören", "aufhören", "to stop; to quit; to cease", [["p0", "mit", "dem Rauchen"]], "Ela parou de fumar."],
 ["Ich hab’s ihm erklärt, aber er bleibt bei seiner Meinung.", "wt:bleiben", "bleiben", "to stick, to stay [with bei", [["p0", "bei", "seiner Meinung"]], "Eu expliquei a ele, mas ele mantém a opinião dele."],
 ["Das gehört sich nicht.", "wt:gehören", "gehören", "to be proper", [["r", "sich", 4]], "Isso não se faz."],
 ["Das Fenster lässt sich öffnen.", "wt:lassen", "lassen", "can (followed by a passive infinitive", [["r", "sich", 4]], "A janela pode ser aberta."],
 ["Früher oder später findet sich bestimmt eine Lösung.", "wt:finden", "finden", "to be found, can be found", [["r", "sich", 3]], "Mais cedo ou mais tarde aparece uma solução."],
 ["Worauf wartest du?", "wt:worauf", "warten", "to wait (for)", [["d", "Worauf"]], "O que você está esperando?"],
 ["Worüber habt ihr gesprochen?", "wt:worüber", "sprechen", "to speak, to talk, to give a speech", [["d", "Worüber"]], "Sobre o que vocês falaram?"],
 ["Worum handelt es sich hier?", "wt:worum", "handeln", "to be a case of", [["r", "sich", 4], ["d", "Worum"]], "De que se trata aqui?"],
]
def fonte15(frase, verbete):
    p = D["palavras"].get(verbete)
    for e in (p["entradas"] if p else []):
        for x in e["exemplos"] + [y for d_, xs in e.get("defs_ex", []) for y in xs]:
            if x[0] == frase or re.sub(r"\s*\((?:Audio:\(file\)|file)\)$", "", x[0]) == frase: return x[1]
    return None
def formas15(x):
    fs = set(x["part2"]) | set(x["part1"]) | set(x.get("zu") or [])
    for nome in ("pres", "pret", "sub1", "sub2"):
        for l in x[nome]: fs |= set(l)
    for l in x["imp"].values(): fs |= set(l)
    for l in x.get("dep") or []: fs |= set(l)
    return fs
FRX = []
for frase, fonte, v, trecho, marcas, pt in FRX_PT:
    en = fonte15(frase, fonte[3:])
    if en is None: erros.append("DG15, frase que não está no verbete %s: %s" % (fonte, frase)); continue
    k = sent15(v, trecho)
    if k is None: erros.append("DG15, frase '%s': sentido '%s' de %s não está em RV_PT" % (frase, trecho, v)); continue
    s = SENT15[k]; x = TV5[v]; toks = re.findall(r"[A-Za-zÄÖÜäöüß]+", frase); low = [t.lower() for t in toks]
    inf = v
    vt = next((f for f in sorted(formas15(x) | {inf}, key=lambda f: -len(f)) if all(w_.lower() in low for w_ in f.split(" "))), None)
    if not vt: erros.append("DG15, frase '%s': nenhuma forma de %s das tabelas aparece" % (frase, v)); continue
    imp = any(all(w_.lower() in low for w_ in f.split(" ")) for f in x["imp"]["s"]) and "du" not in low[:low.index(vt.split(" ")[0].lower()) + 2] and vt.split(" ")[0].lower() == low[0]
    ps = []; bom = True
    def pos1(txt):
        i = [m.start() for m in re.finditer(r"(?<![A-Za-zÄÖÜäöüß])%s(?![A-Za-zÄÖÜäöüß])" % re.escape(txt), frase)]
        if len(i) != 1: erros.append("DG15, frase '%s': '%s' aparece %d vezes" % (frase, txt, len(i))); return None
        return i[0]
    for m in marcas:
        if m[0] == "r":
            _, pron, col = m; i = pos1(pron)
            if i is None: bom = False; continue
            if not s["refl"]: erros.append("DG15, frase '%s': o sentido de %s não tem rótulo reflexivo" % (frase, v)); bom = False; continue
            if pron not in (REFL["acc"][col], REFL["dat"][col]): erros.append("DG15, frase '%s': %s não é o reflexivo da coluna %d" % (frase, pron, col)); bom = False; continue
            if col in (0, 1, 5, 6) and PRON["nom"][col] not in low and not (col == 1 and imp): erros.append("DG15, frase '%s': sem o sujeito %s" % (frase, PRON["nom"][col])); bom = False; continue
            forma = "acc" if REFL["acc"][col] != REFL["dat"][col] and pron == REFL["acc"][col] else "dat" if REFL["acc"][col] != REFL["dat"][col] else None
            if forma and s["reflCaso"] and forma != s["reflCaso"]: erros.append("DG15, frase '%s': %s é %s, e o rótulo do dicionário diz %s" % (frase, pron, forma, s["reflCaso"])); bom = False; continue
            ps.append({"i": i, "t": pron, "tipo": "r", "col": col, "caso": forma or s["reflCaso"], "forma": forma})
        elif m[0] == "p":
            _, tok, comp, caso = m; txt = tok + " " + comp; i = pos1(txt)
            if i is None: bom = False; continue
            tl = tok.lower()
            if tl in CT:
                c = CT[tl]; prep = c["prep"]
                lema = next((l for l, y in BANCO6.items() if y.get("decl") and y.get("g") in ("m", "f", "n") and comp in casa6(l, caso, "sg") and "mfn".index(y["g"]) in c["cols"]), None)
                if c["caso"] != caso or not lema: erros.append("DG15, frase '%s': %s %s não confere com a contração e as tabelas" % (frase, tok, comp)); bom = False; continue
                a = {"tipo": "contr", "contr": tl, "art": c["art"], "lema": lema}
            else:
                prep = tl; a = analisa6(comp, caso)
                if prep not in PRLISTA or not a: erros.append("DG15, frase '%s': '%s' não é %s pelas tabelas" % (frase, comp, caso)); bom = False; continue
                a = dict(a, sub=a["tipo"]); a["tipo"] = "p"
            if not any(q["prep"] == prep and q["caso"] == caso for q in s["preps"]): erros.append("DG15, frase '%s': o dicionário não marca %s + %s no sentido '%s' de %s (%s)" % (frase, prep, caso, trecho, v, s["preps"])); bom = False; continue
            a = dict(a, i=i, t=txt, tok=tok, prep=prep, comp=comp, caso=caso, conf=True); a["tipo"] = "p"
            ps.append(a)
        elif m[0] == "p0":
            _, tok, comp = m; txt = tok + " " + comp; i = pos1(txt)
            if i is None: bom = False; continue
            qs = [q for q in s["preps"] if q["prep"] == tok.lower()]
            if len(qs) != 1: erros.append("DG15, frase '%s': o dicionário não marca %s (uma vez) no sentido '%s' de %s (%s)" % (frase, tok, trecho, v, s["preps"])); bom = False; continue
            ps.append({"i": i, "t": txt, "tipo": "p", "tok": tok, "prep": tok.lower(), "comp": comp, "caso": qs[0]["caso"], "conf": False})
        elif m[0] == "d":
            _, w = m; i = pos1(w); wl = w.lower()
            if i is None: bom = False; continue
            if wl not in DA15 or not any(q["prep"] == DA15[wl]["prep"] for q in s["preps"]): erros.append("DG15, frase '%s': %s não é da-/wo- de uma preposição que o dicionário marca em %s (%s)" % (frase, w, v, s["preps"])); bom = False; continue
            ps.append({"i": i, "t": w, "tipo": "d", "w": wl, "prep": DA15[wl]["prep"], "caso": next(q["caso"] for q in s["preps"] if q["prep"] == DA15[wl]["prep"])})
        else: erros.append("DG15, frase '%s': marca desconhecida %s" % (frase, m[0])); bom = False
    if not bom: continue
    FRX.append({"f": frase, "fonte": "Wiktionary (en): " + fonte[3:], "url": WT + fonte[3:], "en": en, "pt": pt, "v": v, "s": k, "vt": vt, "imp": bool(imp), "p": sorted(ps, key=lambda q: q["i"])})
conf.append(("DG15: as frases cobrem reflexivo, preposição conferida, preposição só marcada e da-/wo-", {("p1" if q.get("conf") else "p0") if q["tipo"] == "p" else q["tipo"] for f in FRX for q in f["p"]} == {"r", "p1", "p0", "d"}))
RFX = {"tipos": TIPOS15, "sent": SENT15, "da": DA15, "daPreps": DAPREPS, "frases": FRX}


# ================= DG16: ordem das palavras e a posição do verbo =================
# Fonte das regras: Wikipedia "German sentence structure", seção "Independent clauses" (notas or_*). As frases vêm dessa página e dos
# exemplos dos verbetes do Wiktionary. A divisão de cada frase em campos (o que vem antes do verbo, o verbo conjugado, o sujeito, o meio,
# o fim) é marcada à mão aqui, e o gerador confere o que dá para conferir nas tabelas: o verbo conjugado é forma finita do verbo dito;
# com sujeito pronome, a pessoa do verbo é a do pronome; o que está marcado como fim é particípio, infinitivo ou partícula separável;
# em cada tipo de frase a ordem dos campos é a que a fonte descreve; a conjunção de antes do campo inicial é uma das que a fonte lista.
OW = D["ordem"]; CW["paginas"]["German_sentence_structure"] = OW["linhas"]["German_sentence_structure"]
# [frase, fonte, tipo (decl | sn | wh | imp), [[trecho, campo, extra, lema]], tradução do site, tradução inglesa (só para a Wikipedia: tem de estar na página)]
# campo: conj (conjunção coordenativa), top (elemento topicalizado), pre (campo inicial; extra: suj | obj | adv | pred | part | w | wsuj),
#        v (verbo conjugado; extra: infinitivo), suj (sujeito depois do verbo), meio, fim (extra: part | inf | sep; lema: infinitivo)
GS = "wp:German_sentence_structure"
FRO_PT = [
 ["Ich sehe den Baum.", GS, "decl", [["Ich", "pre", "suj"], ["sehe", "v", "sehen"], ["den Baum", "meio"]], "Eu vejo a árvore.", "'I see the tree.'"],
 ["Den Baum sehe ich.", GS, "decl", [["Den Baum", "pre", "obj"], ["sehe", "v", "sehen"], ["ich", "suj"]], "A árvore, eu vejo.", "'I see the tree.'"],
 ["Du siehst den Fluss, und ich sehe den Baum.", GS, "decl", [["Du", "pre", "suj"], ["siehst", "v", "sehen"], ["den Fluss", "meio"], ["und", "conj"], ["ich", "pre", "suj"], ["sehe", "v", "sehen"], ["den Baum", "meio"]], "Você vê o rio, e eu vejo a árvore.", "'You see the river, and I see the tree.'"],
 ["Der König ist an der Burg angekommen.", GS, "decl", [["Der König", "pre", "suj"], ["ist", "v", "sein"], ["an der Burg", "meio"], ["angekommen", "fim", "part", "ankommen"]], "O rei chegou ao castelo.", 'lit. "is on-come") at the castle.\'', 'The King has arrived (lit. "is on-come") at the castle.'],
 ["Der König kam an der Burg an.", GS, "decl", [["Der König", "pre", "suj"], ["kam", "v", "ankommen"], ["an der Burg", "meio"], ["an", "fim", "sep", "ankommen"]], "O rei chegou ao castelo.", "'The King arrived (lit. \"on-came\") at the castle.'"],
 ["Der König wird an der Burg ankommen.", GS, "decl", [["Der König", "pre", "suj"], ["wird", "v", "werden"], ["an der Burg", "meio"], ["ankommen", "fim", "inf", "ankommen"]], "O rei vai chegar ao castelo.", 'lit. "will on-come") at the castle.\'', 'The King will arrive (lit. "will on-come") at the castle.'],
 ["Wir gehen am Freitag miteinander ins Kino.", GS, "decl", [["Wir", "pre", "suj"], ["gehen", "v", "gehen"], ["am Freitag", "meio"], ["miteinander", "meio"], ["ins Kino", "meio"]], "Nós vamos juntos ao cinema na sexta-feira.", "'We go on Friday together to the movies.'"],
 ["Wir gehen am Donnerstag ins Kino.", GS, "decl", [["Wir", "pre", "suj"], ["gehen", "v", "gehen"], ["am Donnerstag", "meio"], ["ins Kino", "meio"]], "Nós vamos ao cinema na quinta-feira.", "'We're going to the movies on Thursday.'"],
 ["Am Donnerstag gehen wir ins Kino.", GS, "decl", [["Am Donnerstag", "pre", "adv"], ["gehen", "v", "gehen"], ["wir", "suj"], ["ins Kino", "meio"]], "Na quinta-feira nós vamos ao cinema.", "'On Thursday we're going to the movies.'"],
 ["An welchem Tag gehen wir ins Kino?", GS, "wh", [["An welchem Tag", "pre", "w"], ["gehen", "v", "gehen"], ["wir", "suj"], ["ins Kino", "meio"]], "Em que dia nós vamos ao cinema?", "'(On) What day are we going to the movies?'"],
 ["Maria gibt mir morgen das Hemd.", GS, "decl", [["Maria", "pre", "suj"], ["gibt", "v", "geben"], ["mir", "meio"], ["morgen", "meio"], ["das Hemd", "meio"]], "A Maria me dá a camisa amanhã.", "'Maria is giving me tomorrow the shirt.'"],
 ["Maria gibt es mir morgen.", GS, "decl", [["Maria", "pre", "suj"], ["gibt", "v", "geben"], ["es", "meio"], ["mir", "meio"], ["morgen", "meio"]], "A Maria me dá isso amanhã.", "'Maria is giving it to me tomorrow.'"],
 ["Ich fliege schnell.", GS, "decl", [["Ich", "pre", "suj"], ["fliege", "v", "fliegen"], ["schnell", "meio"]], "Eu voo rápido.", "'I fly fast.' – unstressed"],
 ["Schnell fliege ich.", GS, "decl", [["Schnell", "pre", "adv"], ["fliege", "v", "fliegen"], ["ich", "suj"]], "Rápido é como eu voo.", "'I fly fast.' – stressed"],
 ["Du bist wunderschön.", GS, "decl", [["Du", "pre", "suj"], ["bist", "v", "sein"], ["wunderschön", "meio"]], "Você é lindo.", "'You are lovely.\" – unstressed"],
 ["Wunderschön bist du.", GS, "decl", [["Wunderschön", "pre", "pred"], ["bist", "v", "sein"], ["du", "suj"]], "Lindo é o que você é.", "'You are lovely.' – stressed"],
 ["Ich bin gelaufen.", GS, "decl", [["Ich", "pre", "suj"], ["bin", "v", "sein"], ["gelaufen", "fim", "part", "laufen"]], "Eu corri.", "'I ran.' – unstressed"],
 ["Gelaufen bin ich!", GS, "decl", [["Gelaufen", "pre", "part", "laufen"], ["bin", "v", "sein"], ["ich", "suj"]], "Correr foi o que eu fiz!", "'I ran!' – stressed"],
 ["Was machst du jetzt?", GS, "wh", [["Was", "pre", "w"], ["machst", "v", "machen"], ["du", "suj"], ["jetzt", "meio"]], "O que você está fazendo agora?", "(\"What are you doing now?\")"],
 ["Wer geht ins Kino?", GS, "wh", [["Wer", "pre", "wsuj"], ["geht", "v", "gehen"], ["ins Kino", "meio"]], "Quem vai ao cinema?", "(\"Who is going to the cinema?\""],
 ["Siehst du den Baum?", GS, "sn", [["Siehst", "v", "sehen"], ["du", "suj"], ["den Baum", "meio"]], "Você vê a árvore?", "'Do you see the tree?'"],
 ["Aber hast du den Baum gesehen?", GS, "sn", [["Aber", "conj"], ["hast", "v", "haben"], ["du", "suj"], ["den Baum", "meio"], ["gesehen", "fim", "part", "sehen"]], "Mas você viu a árvore?", "'But have you seen the tree?'"],
 ["Den Baum, hast du den gesehen?", GS, "sn", [["Den Baum", "top"], ["hast", "v", "haben"], ["du", "suj"], ["den", "meio"], ["gesehen", "fim", "part", "sehen"]], "A árvore, você a viu?", "'The tree, have you seen it?'"],
 ["Welchen Baum hast du gesehen?", GS, "wh", [["Welchen Baum", "pre", "w"], ["hast", "v", "haben"], ["du", "suj"], ["gesehen", "fim", "part", "sehen"]], "Que árvore você viu?", "'What tree have you seen?'"],
 ["Wohin gehen wir?", GS, "wh", [["Wohin", "pre", "w"], ["gehen", "v", "gehen"], ["wir", "suj"]], "Aonde nós vamos?", "'Where are we going?'"],
 # dos verbetes do Wiktionary
 ["Ich gehe jetzt.", "wt:gehen", "decl", [["Ich", "pre", "suj"], ["gehe", "v", "gehen"], ["jetzt", "meio"]], "Eu vou embora agora."],
 ["Er isst gern Schokolade.", "wt:essen", "decl", [["Er", "pre", "suj"], ["isst", "v", "essen"], ["gern", "meio"], ["Schokolade", "meio"]], "Ele gosta de comer chocolate."],
 ["Die Kinder spielen draußen.", "wt:spielen", "decl", [["Die Kinder", "pre", "suj"], ["spielen", "v", "spielen"], ["draußen", "meio"]], "As crianças brincam lá fora."],
 ["Sie kauft ein Auto.", "wt:kaufen", "decl", [["Sie", "pre", "suj"], ["kauft", "v", "kaufen"], ["ein Auto", "meio"]], "Ela compra um carro."],
 ["Ich wohne in Berlin.", "wt:wohnen", "decl", [["Ich", "pre", "suj"], ["wohne", "v", "wohnen"], ["in Berlin", "meio"]], "Eu moro em Berlim."],
 ["Die Waschmaschine steht im Bad.", "wt:stehen", "decl", [["Die Waschmaschine", "pre", "suj"], ["steht", "v", "stehen"], ["im Bad", "meio"]], "A máquina de lavar fica no banheiro."],
 ["Diese Hose gefällt mir.", "wt:gefallen", "decl", [["Diese Hose", "pre", "suj"], ["gefällt", "v", "gefallen"], ["mir", "meio"]], "Esta calça me agrada."],
 ["Das rätst du nie.", "wt:raten", "decl", [["Das", "pre", "obj"], ["rätst", "v", "raten"], ["du", "suj"], ["nie", "meio"]], "Isso você não adivinha nunca."],
 ["Dieses Lied mag ich gern.", "wt:gern", "decl", [["Dieses Lied", "pre", "obj"], ["mag", "v", "mögen"], ["ich", "suj"], ["gern", "meio"]], "Desta canção eu gosto muito."],
 ["Ohne dich bin ich nichts.", "wt:ohne", "decl", [["Ohne dich", "pre", "adv"], ["bin", "v", "sein"], ["ich", "suj"], ["nichts", "meio"]], "Sem você eu não sou nada."],
 ["Morgen gehe ich zur Schule.", "wt:ich", "decl", [["Morgen", "pre", "adv"], ["gehe", "v", "gehen"], ["ich", "suj"], ["zur Schule", "meio"]], "Amanhã eu vou à escola."],
 ["Im Winter sind die Tage kürzer.", "wt:Tag", "decl", [["Im Winter", "pre", "adv"], ["sind", "v", "sein"], ["die Tage", "suj"], ["kürzer", "meio"]], "No inverno os dias são mais curtos."],
 ["Bald ist der Urlaub vorbei.", "wt:bald", "decl", [["Bald", "pre", "adv"], ["ist", "v", "sein"], ["der Urlaub", "suj"], ["vorbei", "meio"]], "Logo as férias acabam."],
 ["Gestern habe ich zwei Euro gefunden.", "wt:Euro", "decl", [["Gestern", "pre", "adv"], ["habe", "v", "haben"], ["ich", "suj"], ["zwei Euro", "meio"], ["gefunden", "fim", "part", "finden"]], "Ontem eu achei dois euros."],
 ["Das habe ich nicht gesagt.", "wt:haben", "decl", [["Das", "pre", "obj"], ["habe", "v", "haben"], ["ich", "suj"], ["nicht", "meio"], ["gesagt", "fim", "part", "sagen"]], "Isso eu não disse."],
 ["Damit habe ich nicht gerechnet.", "wt:rechnen", "decl", [["Damit", "pre", "obj"], ["habe", "v", "haben"], ["ich", "suj"], ["nicht", "meio"], ["gerechnet", "fim", "part", "rechnen"]], "Com isso eu não contava."],
 ["Das kann ich mir denken.", "wt:denken", "decl", [["Das", "pre", "obj"], ["kann", "v", "können"], ["ich", "suj"], ["mir", "meio"], ["denken", "fim", "inf", "denken"]], "Isso eu posso imaginar."],
 ["Dir wird es hier gefallen.", "wt:gefallen", "decl", [["Dir", "pre", "obj"], ["wird", "v", "werden"], ["es", "suj"], ["hier", "meio"], ["gefallen", "fim", "inf", "gefallen"]], "Você vai gostar daqui."],
 ["Im Winter wird es früher dunkel.", "wt:dunkel", "decl", [["Im Winter", "pre", "adv"], ["wird", "v", "werden"], ["es", "suj"], ["früher", "meio"], ["dunkel", "meio"]], "No inverno escurece mais cedo."],
 ["Draußen wird es langsam heißer.", "wt:langsam", "decl", [["Draußen", "pre", "adv"], ["wird", "v", "werden"], ["es", "suj"], ["langsam", "meio"], ["heißer", "meio"]], "Lá fora está ficando mais quente aos poucos."],
 ["Das Konzert fängt gleich an.", "wt:anfangen", "decl", [["Das Konzert", "pre", "suj"], ["fängt", "v", "anfangen"], ["gleich", "meio"], ["an", "fim", "sep", "anfangen"]], "O concerto já vai começar."],
 ["Ihr Zug fährt um fünf Uhr ab.", "wt:abfahren", "decl", [["Ihr Zug", "pre", "suj"], ["fährt", "v", "abfahren"], ["um fünf Uhr", "meio"], ["ab", "fim", "sep", "abfahren"]], "O trem dela parte às cinco horas."],
 ["Du siehst müde aus.", "wt:aussehen", "decl", [["Du", "pre", "suj"], ["siehst", "v", "aussehen"], ["müde", "meio"], ["aus", "fim", "sep", "aussehen"]], "Você parece cansado."],
 ["Ich bringe meine Freundin mit.", "wt:mitbringen", "decl", [["Ich", "pre", "suj"], ["bringe", "v", "mitbringen"], ["meine Freundin", "meio"], ["mit", "fim", "sep", "mitbringen"]], "Eu trago a minha namorada comigo."],
 ["Es hängt vom Wetter ab.", "wt:abhängen", "decl", [["Es", "pre", "suj"], ["hängt", "v", "abhängen"], ["vom Wetter", "meio"], ["ab", "fim", "sep", "abhängen"]], "Depende do tempo."],
 ["Wir werden morgen abfahren.", "wt:abfahren", "decl", [["Wir", "pre", "suj"], ["werden", "v", "werden"], ["morgen", "meio"], ["abfahren", "fim", "inf", "abfahren"]], "Nós vamos partir amanhã."],
 ["Ich habe ihn gerade angerufen.", "wt:anrufen", "decl", [["Ich", "pre", "suj"], ["habe", "v", "haben"], ["ihn", "meio"], ["gerade", "meio"], ["angerufen", "fim", "part", "anrufen"]], "Eu acabei de ligar para ele."],
 ["Du hast einen Fehler gemacht.", "wt:machen", "decl", [["Du", "pre", "suj"], ["hast", "v", "haben"], ["einen Fehler", "meio"], ["gemacht", "fim", "part", "machen"]], "Você cometeu um erro."],
 ["Wir haben noch nicht gegessen.", "wt:essen", "decl", [["Wir", "pre", "suj"], ["haben", "v", "haben"], ["noch nicht", "meio"], ["gegessen", "fim", "part", "essen"]], "Nós ainda não comemos."],
 ["Er hat einen Artikel geschrieben.", "wt:schreiben", "decl", [["Er", "pre", "suj"], ["hat", "v", "haben"], ["einen Artikel", "meio"], ["geschrieben", "fim", "part", "schreiben"]], "Ele escreveu um artigo."],
 ["Wir müssen es machen.", "wt:müssen", "decl", [["Wir", "pre", "suj"], ["müssen", "v", "müssen"], ["es", "meio"], ["machen", "fim", "inf", "machen"]], "Nós temos de fazer isso."],
 ["Ich werde nach Hause gehen.", "wt:werden", "decl", [["Ich", "pre", "suj"], ["werde", "v", "werden"], ["nach Hause", "meio"], ["gehen", "fim", "inf", "gehen"]], "Eu vou para casa."],
 ["Er kann nicht lesen.", "wt:lesen", "decl", [["Er", "pre", "suj"], ["kann", "v", "können"], ["nicht", "meio"], ["lesen", "fim", "inf", "lesen"]], "Ele não sabe ler."],
 ["Ich bin ins Kino gegangen.", "wt:ins", "decl", [["Ich", "pre", "suj"], ["bin", "v", "sein"], ["ins Kino", "meio"], ["gegangen", "fim", "part", "gehen"]], "Eu fui ao cinema."],
 ["Er ist alt geworden.", "wt:sein", "decl", [["Er", "pre", "suj"], ["ist", "v", "sein"], ["alt", "meio"], ["geworden", "fim", "part", "werden"]], "Ele ficou velho."],
 ["Findest du mich interessant?", "wt:finden", "sn", [["Findest", "v", "finden"], ["du", "suj"], ["mich", "meio"], ["interessant", "meio"]], "Você me acha interessante?"],
 ["Lebt dein Uropa noch?", "wt:leben", "sn", [["Lebt", "v", "leben"], ["dein Uropa", "suj"], ["noch", "meio"]], "O seu bisavô ainda vive?"],
 ["Liebst du mich?", "wt:lieben", "sn", [["Liebst", "v", "lieben"], ["du", "suj"], ["mich", "meio"]], "Você me ama?"],
 ["Glaubst du an Engel?", "wt:glauben", "sn", [["Glaubst", "v", "glauben"], ["du", "suj"], ["an Engel", "meio"]], "Você acredita em anjos?"],
 ["Kannst du ihm helfen?", "wt:können", "sn", [["Kannst", "v", "können"], ["du", "suj"], ["ihm", "meio"], ["helfen", "fim", "inf", "helfen"]], "Você pode ajudá-lo?"],
 ["Darf ich gehen?", "wt:dürfen", "sn", [["Darf", "v", "dürfen"], ["ich", "suj"], ["gehen", "fim", "inf", "gehen"]], "Posso ir?"],
 ["Hast du ihr das Buch gegeben?", "wt:ihr", "sn", [["Hast", "v", "haben"], ["du", "suj"], ["ihr", "meio"], ["das Buch", "meio"], ["gegeben", "fim", "part", "geben"]], "Você deu o livro a ela?"],
 ["Kannst du dieses Glas aufmachen?", "wt:aufmachen", "sn", [["Kannst", "v", "können"], ["du", "suj"], ["dieses Glas", "meio"], ["aufmachen", "fim", "inf", "aufmachen"]], "Você consegue abrir este vidro?"],
 ["Darf ich dich etwas fragen?", "wt:fragen", "sn", [["Darf", "v", "dürfen"], ["ich", "suj"], ["dich", "meio"], ["etwas", "meio"], ["fragen", "fim", "inf", "fragen"]], "Posso te perguntar uma coisa?"],
 ["Wann geht dein Zug?", "wt:gehen", "wh", [["Wann", "pre", "w"], ["geht", "v", "gehen"], ["dein Zug", "suj"]], "Quando sai o seu trem?"],
 ["Wie geht es dir?", "wt:gehen", "wh", [["Wie", "pre", "w"], ["geht", "v", "gehen"], ["es", "suj"], ["dir", "meio"]], "Como vai você?"],
 ["Wie schreibt man das?", "wt:schreiben", "wh", [["Wie", "pre", "w"], ["schreibt", "v", "schreiben"], ["man", "suj"], ["das", "meio"]], "Como se escreve isso?"],
 ["Seit wann studierst du?", "wt:studieren", "wh", [["Seit wann", "pre", "w"], ["studierst", "v", "studieren"], ["du", "suj"]], "Desde quando você faz faculdade?"],
 ["Wer hat das gesagt?", "wt:wer", "wh", [["Wer", "pre", "wsuj"], ["hat", "v", "haben"], ["das", "meio"], ["gesagt", "fim", "part", "sagen"]], "Quem disse isso?"],
 ["Wen hast du gefragt?", "wt:wen", "wh", [["Wen", "pre", "w"], ["hast", "v", "haben"], ["du", "suj"], ["gefragt", "fim", "part", "fragen"]], "A quem você perguntou?"],
 ["Wer hat meinen Hut genommen?", "wt:nehmen", "wh", [["Wer", "pre", "wsuj"], ["hat", "v", "haben"], ["meinen Hut", "meio"], ["genommen", "fim", "part", "nehmen"]], "Quem pegou o meu chapéu?"],
 ["Worauf wartest du?", "wt:worauf", "wh", [["Worauf", "pre", "w"], ["wartest", "v", "warten"], ["du", "suj"]], "O que você está esperando?"],
 ["Woran glaubst du?", "wt:glauben", "wh", [["Woran", "pre", "w"], ["glaubst", "v", "glauben"], ["du", "suj"]], "Em que você acredita?"],
 ["Worüber habt ihr gesprochen?", "wt:worüber", "wh", [["Worüber", "pre", "w"], ["habt", "v", "haben"], ["ihr", "suj"], ["gesprochen", "fim", "part", "sprechen"]], "Sobre o que vocês falaram?"],
 ["Hör mir zu.", "wt:zuhören", "imp", [["Hör", "v", "zuhören"], ["mir", "meio"], ["zu", "fim", "sep", "zuhören"]], "Escute-me."],
 ["Mach mir auf!", "wt:aufmachen", "imp", [["Mach", "v", "aufmachen"], ["mir", "meio"], ["auf", "fim", "sep", "aufmachen"]], "Abra para mim!"],
 ["Reich mir das Salz!", GS, "imp", [["Reich", "v", "reichen"], ["mir", "meio"], ["das Salz", "meio"]], "Passe-me o sal!", "'Pass me the salt!'"],
 ["Sorg dich nicht!", "wt:sorgen", "imp", [["Sorg", "v", "sorgen"], ["dich", "meio"], ["nicht", "meio"]], "Não se preocupe!"],
 ["Denk an den Schlüssel!", "wt:denken", "imp", [["Denk", "v", "denken"], ["an den Schlüssel", "meio"]], "Lembre-se da chave!"],
 ["Leg deine Sachen auf den Stuhl!", "wt:legen", "imp", [["Leg", "v", "legen"], ["deine Sachen", "meio"], ["auf den Stuhl", "meio"]], "Ponha as suas coisas na cadeira!"],
]
# verbos só deste tema (fora dos bancos anteriores, para as medidas deles não mudarem)
V6_PT = [["legen", "lay", "pôr deitado, colocar"], ["fliegen", "fly", "voar"], ["reichen", "pass", "passar, alcançar"]]
VERB6 = {}
for w, en_, pt_ in V6_PT:
    if w in TV5: erros.append("V6_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERB6[w] = x
TV6 = dict(TV5); TV6.update(VERB6)
O_PES = {"ich": [0], "du": [1], "er": [2], "es": [2], "man": [2], "sie": [2, 5], "wir": [3], "ihr": [4]}
O_W = ["was", "wer", "wen", "wem", "wann", "wie", "wo", "wohin", "woher", "warum", "worauf", "woran", "worüber", "welchen", "welchem"]
O_PRE = ["suj", "obj", "adv", "pred", "part", "w", "wsuj"]
m16 = re.search(r"especially: (.*)\.$", NOTAS["or_iguais"]) if "or_iguais" in NOTAS else None
O_CONJ = [[a, b] for a, b in re.findall(r"(\w+) \('([^']*)'\)", m16.group(1))] if m16 else []
conf.append(("DG16: a frase da fonte lista sete conjunções que não ocupam o campo inicial (und, oder, aber, sondern, doch, jedoch, denn)", [c[0] for c in O_CONJ] == ["und", "oder", "aber", "sondern", "doch", "jedoch", "denn"]))
O_CONJ_PT = {"und": "e", "oder": "ou", "aber": "mas", "sondern": "mas sim", "doch": "porém", "jedoch": "no entanto", "denn": "pois"}
def finitas16(x, imp):
    """formas finitas do verbo: lista de (forma, pessoas, tempo); nos separáveis a forma vem em duas palavras (kam an)"""
    out = {}
    if imp:
        for k, l in x["imp"].items():
            for f in l: out.setdefault(re.sub(r"[!(),]", "", f).strip(), []).append(k)
    else:
        for nome in ("pres", "pret", "sub1", "sub2"):
            for i, l in enumerate(x[nome]):
                for f in l: out.setdefault(f, []).append((nome, i))
    return out
ORD = []
for it in FRO_PT:
    fr, fonte, tipo, segs, pt = it[:5]; en_wp = it[5] if len(it) > 5 else None
    okf, url, en = na_fonte(fr, fonte)
    if not okf and fonte.startswith("wt:") and fonte15(fr, fonte[3:]) is not None: okf, url, en = True, WT + fonte[3:], fonte15(fr, fonte[3:])   # exemplo preso a uma definição
    if not okf: erros.append("FRO_PT: frase fora da fonte: %s (%s)" % (fr, fonte)); continue
    if fonte.startswith("wp:"):
        if not en_wp or not any(en_wp in l for l in CW["paginas"][fonte[3:]]): erros.append("FRO_PT: tradução inglesa fora da página: %s" % fr); continue
        en = it[6] if len(it) > 6 else en_wp.strip("'()\"").split("' –")[0].rstrip("'\" (")
    if tipo not in ("decl", "sn", "wh", "imp"): erros.append("FRO_PT: tipo desconhecido em " + fr); continue
    cur = 0; S16 = []; ruim = False; cl = 0
    for sg in segs:
        t, c = sg[0], sg[1]; x = sg[2] if len(sg) > 2 else None; lema = sg[3] if len(sg) > 3 else None
        i = fr.find(t, cur)
        if i < 0 or re.search(r"[A-Za-zÄÖÜäöüß]", fr[cur:i]) or (i > 0 and re.match(r"[A-Za-zÄÖÜäöüß]", fr[i - 1])) or re.match(r"[A-Za-zÄÖÜäöüß]", fr[i + len(t):i + len(t) + 1]): erros.append("FRO_PT: trecho '%s' fora de ordem em: %s" % (t, fr)); ruim = True; break
        if c == "conj": cl += 1
        S16.append({"t": t, "i": i, "c": c, "x": x, "lema": lema, "cl": cl}); cur = i + len(t)
    if ruim: continue
    if re.search(r"[A-Za-zÄÖÜäöüß]", fr[cur:]): erros.append("FRO_PT: sobrou texto sem campo em: " + fr); continue
    if tipo in ("sn", "wh") and not fr.endswith("?"): erros.append("FRO_PT: pergunta sem '?': " + fr)
    for k in range(cl + 1):
        C = [s for s in S16 if s["cl"] == k]
        if not C: continue
        nuc = [s for s in C if s["c"] not in ("conj", "top")]; ordm = [s["c"] for s in nuc]
        for s in C:
            if s["c"] == "conj" and s["t"].lower() not in [c[0] for c in O_CONJ]: erros.append("FRO_PT: '%s' não está na lista de conjunções da fonte (%s)" % (s["t"], fr))
            if s["c"] == "pre" and s["x"] not in O_PRE: erros.append("FRO_PT: campo inicial sem tipo em " + fr)
            if s["c"] not in ("conj", "top", "pre", "v", "suj", "meio", "fim"): erros.append("FRO_PT: campo desconhecido em " + fr)
        if ordm.count("v") != 1: erros.append("FRO_PT: a oração tem de ter um verbo conjugado só: " + fr); continue
        iv = ordm.index("v"); V = nuc[iv]; x = TV6.get(V["x"])
        if not x: erros.append("FRO_PT: verbo %s fora do banco (%s)" % (V["x"], fr)); continue
        # a ordem dos campos que a fonte descreve para cada tipo
        esperado = {"decl": iv == 1 and ordm[0] == "pre", "wh": iv == 1 and ordm[0] == "pre" and nuc[0]["x"] in ("w", "wsuj"), "sn": iv == 0, "imp": iv == 0}[tipo]
        if not esperado: erros.append("FRO_PT: a ordem dos campos não é a do tipo '%s' em: %s" % (tipo, fr))
        if tipo == "decl" and nuc[0]["x"] in ("w", "wsuj"): erros.append("FRO_PT: declarativa com palavra de pergunta: " + fr)
        if tipo == "wh" and not any(w.lower() in O_W for w in nuc[0]["t"].split()): erros.append("FRO_PT: campo inicial sem palavra de pergunta: " + fr)
        if ordm.count("pre") > 1 or "pre" in ordm[1:]: erros.append("FRO_PT: mais de um campo inicial em " + fr)
        if "fim" in ordm and ordm.index("fim") != len(ordm) - 1 or ordm.count("fim") > 1: erros.append("FRO_PT: o fim tem de ser o último campo: " + fr)
        fim = nuc[-1] if ordm[-1] == "fim" else None
        # o verbo conjugado, contra as tabelas
        fin = finitas16(x, tipo == "imp"); tok = V["t"].lower() if iv == 0 else V["t"]
        if x.get("sep"):
            if not fim or fim["x"] != "sep" or fim["lema"] != V["x"]: erros.append("FRO_PT: verbo separável sem a partícula no fim: " + fr); continue
            chave = tok + " " + fim["t"]
        else: chave = tok
        if chave not in fin: erros.append("FRO_PT: '%s' não é forma %s de %s nas tabelas (%s)" % (chave, "do imperativo" if tipo == "imp" else "finita", V["x"], fr)); continue
        V["formas"] = sorted(set("%s.%d" % p if isinstance(p, tuple) else p for p in fin[chave])); pess = sorted(set(p[1] for p in fin[chave] if isinstance(p, tuple)))
        # o sujeito
        sj = [s for s in nuc if s["c"] == "suj" or (s["c"] == "pre" and s["x"] in ("suj", "wsuj"))]
        if tipo == "imp":
            if sj: erros.append("FRO_PT: imperativo com sujeito marcado: " + fr)
        else:
            if len(sj) != 1: erros.append("FRO_PT: a oração tem de ter um sujeito marcado: " + fr); continue
            p = O_PES.get(sj[0]["t"].lower()) if sj[0]["t"] != "Sie" or True else None
            if sj[0]["t"].lower() in O_PES and not set(O_PES[sj[0]["t"].lower()]) & set(pess): erros.append("FRO_PT: o verbo '%s' não é da pessoa do sujeito '%s' (%s)" % (V["t"], sj[0]["t"], fr))
            if sj[0]["t"].lower() not in O_PES and sj[0]["x"] != "wsuj" and not set(pess) & {2, 5}: erros.append("FRO_PT: sujeito que não é pronome pede verbo de 3ª pessoa: " + fr)
            if sj[0]["x"] == "wsuj" and 2 not in pess: erros.append("FRO_PT: wer como sujeito pede a 3ª do singular: " + fr)
        # o fim
        if fim and fim["x"] != "sep":
            y = TV6.get(fim["lema"])
            if not y: erros.append("FRO_PT: verbo do fim fora do banco: %s (%s)" % (fim["lema"], fr)); continue
            if fim["x"] == "part" and fim["t"] not in y["part2"]: erros.append("FRO_PT: '%s' não é o particípio de %s (%s)" % (fim["t"], fim["lema"], fr))
            if fim["x"] == "inf" and fim["t"] != fim["lema"]: erros.append("FRO_PT: '%s' não é o infinitivo %s (%s)" % (fim["t"], fim["lema"], fr))
            if fim["x"] not in ("part", "inf"): erros.append("FRO_PT: fim sem tipo em " + fr)
        pp = [s for s in nuc if s["c"] == "pre" and s["x"] == "part"]
        for s in pp:
            y = TV6.get(s["lema"])
            if not y or s["t"].lower() not in y["part2"]: erros.append("FRO_PT: campo inicial '%s' não é particípio de %s" % (s["t"], s["lema"]))
    ORD.append({"f": fr, "fonte": ("Wikipedia (en): German sentence structure" if fonte.startswith("wp:") else "Wiktionary (en): " + fonte[3:]), "url": url, "en": en, "pt": pt, "tipo": tipo, "wp": fonte.startswith("wp:"), "p": S16})
conf.append(("DG16: as frases cobrem os quatro tipos (declarativa, sim ou não, com palavra de pergunta, ordem) e os três fins (particípio, infinitivo, partícula)",
             {o["tipo"] for o in ORD} == {"decl", "sn", "wh", "imp"} and {s["x"] for o in ORD for s in o["p"] if s["c"] == "fim"} == {"part", "inf", "sep"}))
conf.append(("DG16: os pares da fonte (frase neutra e frase invertida) têm os mesmos trechos em outra ordem", all(
    sorted(s["t"].lower() for s in next(o for o in ORD if o["f"] == a)["p"]) == sorted(s["t"].lower() for s in next(o for o in ORD if o["f"] == b)["p"])
    for a, b in [["Ich sehe den Baum.", "Den Baum sehe ich."], ["Ich fliege schnell.", "Schnell fliege ich."], ["Du bist wunderschön.", "Wunderschön bist du."], ["Ich bin gelaufen.", "Gelaufen bin ich!"], ["Wir gehen am Donnerstag ins Kino.", "Am Donnerstag gehen wir ins Kino."]]
    if all(any(o["f"] == z for o in ORD) for z in (a, b)))))
ORDEM = {"frases": ORD, "conj": [{"w": a, "en": b, "pt": O_CONJ_PT[a]} for a, b in O_CONJ],
         "pares": [["Ich sehe den Baum.", "Den Baum sehe ich."], ["Ich fliege schnell.", "Schnell fliege ich."], ["Du bist wunderschön.", "Wunderschön bist du."], ["Ich bin gelaufen.", "Gelaufen bin ich!"], ["Wir gehen am Donnerstag ins Kino.", "Am Donnerstag gehen wir ins Kino."], ["Maria gibt mir morgen das Hemd.", "Maria gibt es mir morgen."]]}

# ================= DG17: orações subordinadas e conectores =================
# Conector novo: lista CN_PT [palavra, tipo s (subordinativa) | c (coordenativa) | a (advérbio conector), trecho em inglês que tem de estar
# numa definição da entrada da classe certa (Conjunction para s e c; Adverb ou Conjunction para a), tradução do site].
# Frase nova: lista FRU_PT [frase, fonte, [[texto da oração, tipo p (principal) | s | c | a, conector ou None, verbo conjugado, infinitivo]], tradução,
# trecho inglês (só Wikipedia)]. O gerador confere: as orações, juntas, refazem a frase; o conector abre a oração e está na lista com o mesmo
# tipo; o verbo é forma conjugada (ou imperativo) do infinitivo dito; verbo separável: junto na subordinada, com a partícula no fim na principal.
# A POSIÇÃO do verbo não é exigida aqui: é medida no site.
CW["paginas"]["German_sentence_structure"] = OW["linhas"]["German_sentence_structure"] + OW["linhas"].get("dep", [])
V7_PT = [["niederschreiben", "write down", "anotar, pôr no papel"], ["einsetzen", "begin", "começar; pôr em campo"], ["bilden", "educate", "formar, educar"], ["frühstücken", "breakfast", "tomar o café da manhã"],
         ["bevorzugen", "prefer", "preferir"], ["schaffen", "manage", "conseguir"], ["anstrengen", "effort", "esforçar-se (sich anstrengen)"]]
VERB7 = {}
for w, en_, pt_ in V7_PT:
    if w in TV6: erros.append("V7_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERB7[w] = x
TV7 = dict(TV6); TV7.update(VERB7)
CN_PT = [
 ["dass", "s", "that", "que"], ["weil", "s", "because", "porque"], ["ob", "s", "whether", "se (pergunta indireta)"], ["als", "s", "when", "quando (no passado)"],
 ["bevor", "s", "before", "antes que"], ["nachdem", "s", "after", "depois que"], ["da", "s", "since", "já que, como"], ["sobald", "s", "as soon as", "assim que"],
 ["solange", "s", "as long as", "enquanto, desde que"], ["indem", "s", "by", "ao fazer algo (o meio)"], ["sodass", "s", "so that", "de modo que"], ["damit", "s", "so that", "para que"],
 ["falls", "s", "if", "caso"], ["wenn", "s", "if", "se; quando"], ["während", "s", "while", "enquanto; ao passo que"], ["bis", "s", "until", "até que"], ["seit", "s", "since", "desde que"],
 ["obwohl", "s", "although", "embora"], ["seitdem", "s", "since", "desde que"], ["trotzdem", "s", "although", "embora (uso menos frequente)"],
 ["und", "c", "and", "e"], ["oder", "c", "or", "ou"], ["aber", "c", "but", "mas"], ["denn", "c", "because", "pois"], ["doch", "c", "but", "porém"], ["sondern", "c", "rather", "mas sim"],
 ["trotzdem", "a", "nevertheless", "mesmo assim"], ["also", "a", "therefore", "então, portanto"], ["dann", "a", "then", "então, depois"], ["darum", "a", "therefore", "por isso"],
 ["sonst", "a", "otherwise", "senão"], ["deshalb", "a", "therefore", "por isso"], ["deswegen", "a", "therefore", "por isso"], ["jedoch", "a", "however", "no entanto"],
]
CONJ17 = []
for w, tp, en_, pt_ in CN_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("CN_PT: sem verbete de " + w); continue
    ents = [e for e in p["entradas"] if e["classe"] in ("Conjunction", "Adverb")]
    alvo = [e for e in ents if e["classe"] == "Conjunction"] if tp in "sc" else ents
    d_ = next((d for e in alvo for d in e["defs"] if en_ in d), None)
    if not d_: erros.append("CN_PT: '%s' não está numa definição de %s (%s)" % (en_, w, tp)); continue
    cls = []
    for e in ents:
        txt = e.get("cabeca", "") + " " + " ".join(re.findall(r"^\(([^)]*)\)", d, 0)[0] if d.startswith("(") else "" for d in e["defs"])
        rot = [r for r in ("subordinating", "coordinating", "conjunctive") if r in txt or r.replace("coordinating", "co-ordinating") in txt]
        cls.append({"classe": e["classe"], "rot": rot})
    CONJ17.append({"w": w, "tipo": tp, "en": d_[:200], "pt": pt_, "dic": cls, "url": WT + w})
CONJ_T = {(c["w"], c["tipo"]) for c in CONJ17}
GS17 = "wp:German_sentence_structure"
FRU_PT = [
 ["Ich weiß, dass Erna hier ist.", GS17, [["Ich weiß", "p", None, "weiß", "wissen"], ["dass Erna hier ist", "s", "dass", "ist", "sein"]], "Eu sei que a Erna está aqui.", "'I know that Erna is here.'"],
 ["Dass zwei größer als eins ist, ist selbstverständlich.", GS17, [["Dass zwei größer als eins ist", "s", "dass", "ist", "sein"], ["ist selbstverständlich", "p", None, "ist", "sein"]], "Que dois é maior que um é óbvio.", "'That two is greater than one is obvious.'"],
 ["Wir glauben, Kaffeehäuser bilden noch.", GS17, [["Wir glauben", "p", None, "glauben", "glauben"], ["Kaffeehäuser bilden noch", "p", None, "bilden", "bilden"]], "Nós achamos que os cafés ainda educam.", "'We believe coffeehouses are still educational.'"],
 ["Sie schrieb es nieder, sodass sie es nicht vergessen würde.", GS17, [["Sie schrieb es nieder", "p", None, "schrieb", "niederschreiben"], ["sodass sie es nicht vergessen würde", "s", "sodass", "würde", "werden"]], "Ela anotou, de modo que não esqueceria.", "'She wrote it down so that she would not forget it.'"],
 ["Wir sollten uns beeilen, damit wir rechtzeitig ankommen.", GS17, [["Wir sollten uns beeilen", "p", None, "sollten", "sollen"], ["damit wir rechtzeitig ankommen", "s", "damit", "ankommen", "ankommen"]], "Devíamos nos apressar, para chegarmos a tempo.", "'We should hurry so that we arrive in time.'"],
 ["Ich helfe dir, weil ich dich mag.", GS17, [["Ich helfe dir", "p", None, "helfe", "helfen"], ["weil ich dich mag", "s", "weil", "mag", "mögen"]], "Eu te ajudo porque gosto de você.", "'I help you because I like you.'"],
 ["Als ich zum Spaß über das Wattenmeer gesegelt bin, setzte der Regen wieder ein.", GS17, [["Als ich zum Spaß über das Wattenmeer gesegelt bin", "s", "als", "bin", "sein"], ["setzte der Regen wieder ein", "p", None, "setzte", "einsetzen"]], "Quando eu velejava por diversão pelo mar de Wadden, a chuva recomeçou.", "the rain set in again."],
 ["Du siehst den Fluss, und ich sehe den Baum.", GS17, [["Du siehst den Fluss", "p", None, "siehst", "sehen"], ["und ich sehe den Baum", "c", "und", "sehe", "sehen"]], "Você vê o rio, e eu vejo a árvore.", "'You see the river, and I see the tree.'"],
 ["Ich habe gehört, dass du krank bist.", "wt:dass", [["Ich habe gehört", "p", None, "habe", "haben"], ["dass du krank bist", "s", "dass", "bist", "sein"]], "Ouvi dizer que você está doente."],
 ["Es ist schön, dass du bei mir bist.", "wt:dass", [["Es ist schön", "p", None, "ist", "sein"], ["dass du bei mir bist", "s", "dass", "bist", "sein"]], "É bom que você esteja comigo."],
 ["Ich kann nicht kommen, weil ich krank bin.", "wt:weil", [["Ich kann nicht kommen", "p", None, "kann", "können"], ["weil ich krank bin", "s", "weil", "bin", "sein"]], "Não posso ir porque estou doente."],
 ["Ich weiß nicht, ob sie krank ist.", "wt:ob", [["Ich weiß nicht", "p", None, "weiß", "wissen"], ["ob sie krank ist", "s", "ob", "ist", "sein"]], "Não sei se ela está doente."],
 ["Hast du sie gefragt, ob sie kommt?", "wt:ob", [["Hast du sie gefragt", "p", None, "Hast", "haben"], ["ob sie kommt", "s", "ob", "kommt", "kommen"]], "Você perguntou a ela se ela vem?"],
 ["Als er ankam, öffnete sie die Tür.", "wt:als", [["Als er ankam", "s", "als", "ankam", "ankommen"], ["öffnete sie die Tür", "p", None, "öffnete", "öffnen"]], "Quando ele chegou, ela abriu a porta."],
 ["Als wir jung waren, spielten wir im Wald.", "wt:als", [["Als wir jung waren", "s", "als", "waren", "sein"], ["spielten wir im Wald", "p", None, "spielten", "spielen"]], "Quando éramos jovens, brincávamos na floresta."],
 ["Geh, bevor ich rasend werde.", "wt:bevor", [["Geh", "p", None, "Geh", "gehen"], ["bevor ich rasend werde", "s", "bevor", "werde", "werden"]], "Vá embora, antes que eu fique furioso."],
 ["Ich ging aus, nachdem ich mich angezogen hatte.", "wt:nachdem", [["Ich ging aus", "p", None, "ging", "ausgehen"], ["nachdem ich mich angezogen hatte", "s", "nachdem", "hatte", "haben"]], "Saí depois de ter me vestido."],
 ["Tom kam, nachdem Mary gegangen war.", "wt:nachdem", [["Tom kam", "p", None, "kam", "kommen"], ["nachdem Mary gegangen war", "s", "nachdem", "war", "sein"]], "Tom veio depois que Mary tinha ido embora."],
 ["Ich rufe meine Frau an, sobald ich in meinem Hotel bin.", "wt:sobald", [["Ich rufe meine Frau an", "p", None, "rufe", "anrufen"], ["sobald ich in meinem Hotel bin", "s", "sobald", "bin", "sein"]], "Ligo para a minha mulher assim que estiver no meu hotel."],
 ["Ich werde dich unterstützen, solange ich lebe.", "wt:solange", [["Ich werde dich unterstützen", "p", None, "werde", "werden"], ["solange ich lebe", "s", "solange", "lebe", "leben"]], "Vou te apoiar enquanto eu viver."],
 ["Thomas hat das Geld verdient, indem er Limonade verkauft hat.", "wt:indem", [["Thomas hat das Geld verdient", "p", None, "hat", "haben"], ["indem er Limonade verkauft hat", "s", "indem", "hat", "haben"]], "Thomas ganhou o dinheiro vendendo limonada."],
 ["Er hat sich verletzt, sodass er beim Spiel nicht eingesetzt werden konnte.", "wt:sodass", [["Er hat sich verletzt", "p", None, "hat", "haben"], ["sodass er beim Spiel nicht eingesetzt werden konnte", "s", "sodass", "konnte", "können"]], "Ele se machucou, de modo que não pôde ser escalado para o jogo."],
 ["Beeil dich, damit wir bald losfahren können.", "wt:damit", [["Beeil dich", "p", None, "Beeil", "beeilen"], ["damit wir bald losfahren können", "s", "damit", "können", "können"]], "Apresse-se, para que possamos partir logo."],
 ["Falls es anfängt zu regnen, müssen wir das Fenster zumachen.", "wt:falls", [["Falls es anfängt zu regnen", "s", "falls", "anfängt", "anfangen"], ["müssen wir das Fenster zumachen", "p", None, "müssen", "müssen"]], "Caso comece a chover, temos de fechar a janela."],
 ["Lass uns das Fenster zumachen, falls es anfängt zu regnen.", "wt:falls", [["Lass uns das Fenster zumachen", "p", None, "Lass", "lassen"], ["falls es anfängt zu regnen", "s", "falls", "anfängt", "anfangen"]], "Vamos fechar a janela, caso comece a chover."],
 ["Sag bitte Bescheid, wenn du fertig bist!", "wt:wenn", [["Sag bitte Bescheid", "p", None, "Sag", "sagen"], ["wenn du fertig bist", "s", "wenn", "bist", "sein"]], "Avise, por favor, quando você terminar!"],
 ["Er mag Senf überhaupt nicht, während ich ihn sehr gerne esse.", "wt:während", [["Er mag Senf überhaupt nicht", "p", None, "mag", "mögen"], ["während ich ihn sehr gerne esse", "s", "während", "esse", "essen"]], "Ele não gosta nada de mostarda, ao passo que eu gosto muito de comê-la."],
 ["Sie sieht immer fern während sie isst.", "wt:während", [["Sie sieht immer fern", "p", None, "sieht", "fernsehen"], ["während sie isst", "s", "während", "isst", "essen"]], "Ela sempre vê televisão enquanto come."],
 ["Wir warten hier, bis das Gewitter vorbei ist.", "wt:bis", [["Wir warten hier", "p", None, "warten", "warten"], ["bis das Gewitter vorbei ist", "s", "bis", "ist", "sein"]], "Esperamos aqui até a tempestade passar."],
 ["Seit mich diese Spinne gebissen hat, brauche ich keine Brille mehr.", "wt:seit", [["Seit mich diese Spinne gebissen hat", "s", "seit", "hat", "haben"], ["brauche ich keine Brille mehr", "p", None, "brauche", "brauchen"]], "Desde que esta aranha me mordeu, não preciso mais de óculos."],
 ["Da die Stelle mit häufigen Auslandskontakten verbunden ist, sind gute Fremdsprachenkenntnisse unerlässlich.", "wt:da", [["Da die Stelle mit häufigen Auslandskontakten verbunden ist", "s", "da", "ist", "sein"], ["sind gute Fremdsprachenkenntnisse unerlässlich", "p", None, "sind", "sein"]], "Como o cargo envolve contatos frequentes com o exterior, bons conhecimentos de línguas são indispensáveis."],
 ["Trotzdem ich anderer Meinung bin, verstehe ich deine Sichtweise.", "wt:trotzdem", [["Trotzdem ich anderer Meinung bin", "s", "trotzdem", "bin", "sein"], ["verstehe ich deine Sichtweise", "p", None, "verstehe", "verstehen"]], "Embora eu tenha outra opinião, entendo o seu ponto de vista."],
 ["Ich verstehe deine Sichtweise. Trotzdem bin ich anderer Meinung.", "wt:trotzdem", [["Ich verstehe deine Sichtweise", "p", None, "verstehe", "verstehen"], ["Trotzdem bin ich anderer Meinung", "a", "trotzdem", "bin", "sein"]], "Entendo o seu ponto de vista. Mesmo assim, tenho outra opinião."],
 ["Er aß zu viel Kuchen, also wurde er krank.", "wt:also", [["Er aß zu viel Kuchen", "p", None, "aß", "essen"], ["also wurde er krank", "a", "also", "wurde", "werden"]], "Ele comeu bolo demais, então ficou doente."],
 ["Ich denke, also bin ich.", "wt:denken", [["Ich denke", "p", None, "denke", "denken"], ["also bin ich", "a", "also", "bin", "sein"]], "Penso, logo existo."],
 ["Der Wald kann gefährlich sein, also bleib auf dem Weg.", "wt:Weg", [["Der Wald kann gefährlich sein", "p", None, "kann", "können"], ["also bleib auf dem Weg", "a", "also", "bleib", "bleiben"]], "A floresta pode ser perigosa, então fique no caminho."],
 ["Das ist eine Redewendung, also sollte man sie nicht wörtlich nehmen.", "wt:nehmen", [["Das ist eine Redewendung", "p", None, "ist", "sein"], ["also sollte man sie nicht wörtlich nehmen", "a", "also", "sollte", "sollen"]], "Isso é uma expressão, então não se deve tomá-la ao pé da letra."],
 ["Ich ziehe mich erst an, dann frühstücke ich.", "wt:dann", [["Ich ziehe mich erst an", "p", None, "ziehe", "anziehen"], ["dann frühstücke ich", "a", "dann", "frühstücke", "frühstücken"]], "Primeiro eu me visto, depois tomo o café da manhã."],
 ["Sie tranken noch ein Viertel, dann gingen sie nach Hause.", "wt:Viertel", [["Sie tranken noch ein Viertel", "p", None, "tranken", "trinken"], ["dann gingen sie nach Hause", "a", "dann", "gingen", "gehen"]], "Beberam mais um quarto de litro, depois foram para casa."],
 ["Wenn du dich anstrengst, dann schaffst du es.", "wt:dann", [["Wenn du dich anstrengst", "s", "wenn", "anstrengst", "anstrengen"], ["dann schaffst du es", "a", "dann", "schaffst", "schaffen"]], "Se você se esforçar, então você consegue."],
 ["Ich mag Kinder. Darum bin ich Lehrerin geworden.", "wt:darum", [["Ich mag Kinder", "p", None, "mag", "mögen"], ["Darum bin ich Lehrerin geworden", "a", "darum", "bin", "sein"]], "Gosto de crianças. Por isso me tornei professora."],
 ["Beeil dich, sonst kommen wir zu spät.", "wt:sonst", [["Beeil dich", "p", None, "Beeil", "beeilen"], ["sonst kommen wir zu spät", "a", "sonst", "kommen", "kommen"]], "Apresse-se, senão chegamos atrasados."],
 ["Ich mag Schokolade, jedoch bevorzuge ich Äpfel.", "wt:jedoch", [["Ich mag Schokolade", "p", None, "mag", "mögen"], ["jedoch bevorzuge ich Äpfel", "a", "jedoch", "bevorzuge", "bevorzugen"]], "Gosto de chocolate, no entanto prefiro maçãs."],
 ["Ich möchte diese Hose kaufen, denn sie gefällt mir sehr.", "wt:denn", [["Ich möchte diese Hose kaufen", "p", None, "möchte", "mögen"], ["denn sie gefällt mir sehr", "c", "denn", "gefällt", "gefallen"]], "Quero comprar esta calça, pois gosto muito dela."],
 ["Ich mag keine Orangen, aber ich mag Äpfel.", "wt:aber", [["Ich mag keine Orangen", "p", None, "mag", "mögen"], ["aber ich mag Äpfel", "c", "aber", "mag", "mögen"]], "Não gosto de laranjas, mas gosto de maçãs."],
 ["Ich wollte mir eine Bretzel kaufen, doch ich hatte kein Geld dabei.", "wt:doch", [["Ich wollte mir eine Bretzel kaufen", "p", None, "wollte", "wollen"], ["doch ich hatte kein Geld dabei", "c", "doch", "hatte", "haben"]], "Eu queria comprar um pretzel, porém não tinha dinheiro comigo."],
 ["Ich schreibe dir, wenn ich fast da bin.", "wt:schreiben", [["Ich schreibe dir", "p", None, "schreibe", "schreiben"], ["wenn ich fast da bin", "s", "wenn", "bin", "sein"]], "Eu te escrevo quando estiver quase chegando."],
 ["Nimm etwas Aspirin, wenn du Kopfschmerzen hast.", "wt:nehmen", [["Nimm etwas Aspirin", "p", None, "Nimm", "nehmen"], ["wenn du Kopfschmerzen hast", "s", "wenn", "hast", "haben"]], "Tome um pouco de aspirina, se você estiver com dor de cabeça."],
 ["Wenn du Männchen machst, bekommst du von mir ein Leckerli.", "wt:bekommen", [["Wenn du Männchen machst", "s", "wenn", "machst", "machen"], ["bekommst du von mir ein Leckerli", "p", None, "bekommst", "bekommen"]], "Se você ficar em pé nas patas de trás, ganha de mim um petisco."],
 ["Ich liebe dich nicht, wenn du mich nicht liebst.", "wt:dich", [["Ich liebe dich nicht", "p", None, "liebe", "lieben"], ["wenn du mich nicht liebst", "s", "wenn", "liebst", "lieben"]], "Eu não te amo, se você não me ama."],
 ["Meine Kollegen sehen immer sehr sauer aus, wenn ich komme.", "wt:sauer", [["Meine Kollegen sehen immer sehr sauer aus", "p", None, "sehen", "aussehen"], ["wenn ich komme", "s", "wenn", "komme", "kommen"]], "Meus colegas sempre parecem muito bravos quando eu chego."],
 ["Wir müssen handeln, bevor es zu spät ist.", "wt:handeln", [["Wir müssen handeln", "p", None, "müssen", "müssen"], ["bevor es zu spät ist", "s", "bevor", "ist", "sein"]], "Temos de agir antes que seja tarde demais."],
 ["Wasch dir die Hände, bevor du zu Tisch gehst.", "wt:waschen", [["Wasch dir die Hände", "p", None, "Wasch", "waschen"], ["bevor du zu Tisch gehst", "s", "bevor", "gehst", "gehen"]], "Lave as mãos antes de ir para a mesa."],
 ["Ich war im Wald wandern, als ich das Reh sah.", "wt:wandern", [["Ich war im Wald wandern", "p", None, "war", "sein"], ["als ich das Reh sah", "s", "als", "sah", "sehen"]], "Eu estava caminhando na floresta quando vi o corço."],
 ["Er fiel die Treppe hinunter, als sie ihm ein Buch an den Kopf warf.", "wt:Kopf", [["Er fiel die Treppe hinunter", "p", None, "fiel", "fallen"], ["als sie ihm ein Buch an den Kopf warf", "s", "als", "warf", "werfen"]], "Ele caiu escada abaixo quando ela jogou um livro na cabeça dele."],
 ["Sie hat gerade erfahren, dass sie schwanger ist.", "wt:erfahren", [["Sie hat gerade erfahren", "p", None, "hat", "haben"], ["dass sie schwanger ist", "s", "dass", "ist", "sein"]], "Ela acabou de saber que está grávida."],
 ["Ich habe dir erzählt, dass meine Mutter gestorben ist.", "wt:erzählen", [["Ich habe dir erzählt", "p", None, "habe", "haben"], ["dass meine Mutter gestorben ist", "s", "dass", "ist", "sein"]], "Eu te contei que minha mãe morreu."],
 ["Ich freue mich riesig, dass du mich gefunden hast.", "wt:freuen", [["Ich freue mich riesig", "p", None, "freue", "freuen"], ["dass du mich gefunden hast", "s", "dass", "hast", "haben"]], "Fico felicíssimo por você ter me encontrado."],
 ["Er glaubte, dass es auf dem Mars Kanäle gibt.", "wt:glauben", [["Er glaubte", "p", None, "glaubte", "glauben"], ["dass es auf dem Mars Kanäle gibt", "s", "dass", "gibt", "geben"]], "Ele acreditava que há canais em Marte."],
 ["Ich möchte, dass du gehst.", "wt:mögen", [["Ich möchte", "p", None, "möchte", "mögen"], ["dass du gehst", "s", "dass", "gehst", "gehen"]], "Eu gostaria que você fosse embora."],
 ["Ich will, dass du gehst.", "wt:wollen", [["Ich will", "p", None, "will", "wollen"], ["dass du gehst", "s", "dass", "gehst", "gehen"]], "Eu quero que você vá."],
 ["Ich weiß, dass ich nichts weiß.", "wt:nichts", [["Ich weiß", "p", None, "weiß", "wissen"], ["dass ich nichts weiß", "s", "dass", "weiß", "wissen"]], "Sei que nada sei."],
 ["Sie hat mir gesagt, dass sie später kommt.", "wt:sagen", [["Sie hat mir gesagt", "p", None, "hat", "haben"], ["dass sie später kommt", "s", "dass", "kommt", "kommen"]], "Ela me disse que vem mais tarde."],
 ["Das heißt, dass wir nur noch wenig Zeit haben.", "wt:heißen", [["Das heißt", "p", None, "heißt", "heißen"], ["dass wir nur noch wenig Zeit haben", "s", "dass", "haben", "haben"]], "Isso quer dizer que só temos pouco tempo."],
 ["Findest du nicht, dass der Typ wie Mick Jagger aussieht?", "wt:aussehen", [["Findest du nicht", "p", None, "Findest", "finden"], ["dass der Typ wie Mick Jagger aussieht", "s", "dass", "aussieht", "aussehen"]], "Você não acha que o cara se parece com o Mick Jagger?"],
 ["Das Feuer war verheerend, da nahezu jede Pflanze im Feuer verbrannte.", "wt:verbrennen", [["Das Feuer war verheerend", "p", None, "war", "sein"], ["da nahezu jede Pflanze im Feuer verbrannte", "s", "da", "verbrannte", "verbrennen"]], "O incêndio foi devastador, já que quase toda planta queimou no fogo."],
 ["Wir sind eine Stunde durch die Stadt geirrt, weil wir das Hotel nicht gefunden haben.", "wt:irren", [["Wir sind eine Stunde durch die Stadt geirrt", "p", None, "sind", "sein"], ["weil wir das Hotel nicht gefunden haben", "s", "weil", "haben", "haben"]], "Vagamos uma hora pela cidade porque não achamos o hotel."],
 ["Sie wartete mit großer Geduld, bis sie endlich an der Reihe war.", "wt:Geduld", [["Sie wartete mit großer Geduld", "p", None, "wartete", "warten"], ["bis sie endlich an der Reihe war", "s", "bis", "war", "sein"]], "Ela esperou com muita paciência, até que finalmente chegou a vez dela."],
 ["Das zeigt wieder mal, dass du keine Ahnung hast.", "wt:zeigen", [["Das zeigt wieder mal", "p", None, "zeigt", "zeigen"], ["dass du keine Ahnung hast", "s", "dass", "hast", "haben"]], "Isso mostra mais uma vez que você não faz ideia."],
 ["Ich gebe dir mein Wort, dass ich pünktlich da bin.", "wt:Wort", [["Ich gebe dir mein Wort", "p", None, "gebe", "geben"], ["dass ich pünktlich da bin", "s", "dass", "bin", "sein"]], "Dou-te a minha palavra de que estarei lá na hora."],
]
def fin17(x, tok, pal, tipo, prim):
    """o token é forma conjugada (ou imperativo) do verbo? devolve (ok, junto, partícula)"""
    fs = set(finitas16(x, False)) | set(finitas16(x, True))
    cands = [tok] + ([tok[0].lower() + tok[1:]] if prim else [])
    if x.get("sep"):
        juntas = {f.split(" ")[1] + f.split(" ")[0] for f in fs if len(f.split(" ")) == 2}
        if any(c in juntas for c in cands): return True, True, None
        if any(c + " " + pal[-1] in fs for c in cands): return True, False, pal[-1]
        return False, False, None
    return any(c in fs or any(f.startswith(c + " ") for f in fs) for c in cands), False, None
FRU = []
LET17 = r"[A-Za-zÄÖÜäöüß]"
for it in FRU_PT:
    fr, fonte, cls, pt = it[:4]; en_wp = it[4] if len(it) > 4 else None
    okf, url, en = na_fonte(fr, fonte)
    if not okf and fonte.startswith("wt:") and fonte15(fr, fonte[3:]) is not None: okf, url, en = True, WT + fonte[3:], fonte15(fr, fonte[3:])
    if not okf: erros.append("FRU_PT: frase fora da fonte: %s (%s)" % (fr, fonte)); continue
    if fonte.startswith("wp:"):
        if not en_wp or not any(en_wp in l for l in CW["paginas"][fonte[3:]]): erros.append("FRU_PT: tradução inglesa fora da página: %s" % fr); continue
        en = en_wp.strip("'")
    cur = 0; C17 = []; ruim = False
    for k, (txt, tp, con, vb, lema) in enumerate(cls):
        i = fr.find(txt, cur)
        if i < 0 or re.search(LET17, fr[cur:i]): erros.append("FRU_PT: oração '%s' fora de ordem em: %s" % (txt, fr)); ruim = True; break
        sep = fr[cur:i]; cur = i + len(txt); pal = txt.split(" ")
        if tp not in "psca": erros.append("FRU_PT: tipo desconhecido em " + fr); ruim = True; break
        if (tp == "p") != (con is None): erros.append("FRU_PT: principal com conector (ou o contrário) em: " + fr); ruim = True; break
        if con and (pal[0].lower() != con or (con, tp) not in CONJ_T): erros.append("FRU_PT: o conector '%s' (%s) não abre a oração ou não está na lista: %s" % (con, tp, fr)); ruim = True; break
        if pal.count(vb) != 1: erros.append("FRU_PT: o verbo '%s' não aparece uma só vez em: %s" % (vb, txt)); ruim = True; break
        x = TV7.get(lema)
        if not x: erros.append("FRU_PT: verbo %s fora das tabelas (%s)" % (lema, fr)); ruim = True; break
        iv = pal.index(vb); okv, junto, part = fin17(x, vb, pal, tp, iv == 0)
        if not okv: erros.append("FRU_PT: '%s' não é forma conjugada de %s em: %s" % (vb, lema, fr)); ruim = True; break
        if x.get("sep") and tp == "s" and not junto: erros.append("FRU_PT: separável não está junto na subordinada: " + fr); ruim = True; break
        C17.append({"t": txt, "i": i, "tipo": tp, "con": con, "v": vb, "lema": lema, "sep": bool(x.get("sep")), "part": part, "antes": sep})
    if ruim: continue
    if re.search(LET17, fr[cur:]): erros.append("FRU_PT: sobrou texto em: " + fr); continue
    FRU.append({"f": fr, "fonte": ("Wikipedia (en): German sentence structure" if fonte.startswith("wp:") else "Wiktionary (en): " + fonte[3:]), "url": url, "en": en, "pt": pt, "wp": fonte.startswith("wp:"), "cl": C17})
conf.append(("DG17: pelo menos 60 frases com as orações conferidas", len(FRU) >= 60 or bool(erros)))
conf.append(("DG17: a frase da fonte sobre outras conjunções cita während, bevor, nachdem, obwohl, wenn/falls", all(w in NOTAS.get("sb_outras", "") for w in ("während", "bevor", "nachdem", "obwohl", "wenn/falls"))))
conf.append(("DG17: a frase da fonte chama weil e da de subordinativas, ao contrário de denn", "subordinating weil/da" in NOTAS.get("or_denn", "")))
L_COND = next((l for l in OW["linhas"].get("dep", []) if l.startswith("Ist alles klar")), None)
conf.append(("DG17: a linha do exemplo sem a conjunção condicional está na página", bool(L_COND)))
SUB = {"conj": CONJ17, "frases": FRU, "cond": L_COND, "url": WP + "German_sentence_structure"}

# ================= DG18: orações relativas =================
# Frase nova: lista FRL_PT [frase, fonte ("wp:página", "wt:verbete" ou "wl:verbete" = linha da seção alemã de dessen, deren, denen), tipo
# (der | welcher | was | wo), antecedente como está na frase (ou None), lema do antecedente (substantivo do banco), número, texto
# da oração relativa, caso do pronome, verbo conjugado da relativa, infinitivo, tradução do site, extras {en: trecho inglês da Wikipedia;
# sent: trecho da definição do dicionário, para was e wo}]. O gerador confere: a frase na fonte; a oração na frase; em der e welcher, que o
# antecedente é forma do substantivo naquele número e que o pronome está, na tabela do dicionário, na casa (caso dito × gênero e número do
# antecedente); depois de preposição, que o dicionário dá aquele caso a ela; no nominativo, que o verbo está, no indicativo, na 3ª pessoa do número do
# antecedente; que o verbo é forma conjugada do verbo dito. A POSIÇÃO do verbo, a vírgula e a distância até o antecedente NÃO são exigidas:
# são medidas no site.
RW = D["relativas"]
CW["paginas"]["German_sentence_structure"] = CW["paginas"]["German_sentence_structure"] + OW["linhas"].get("rel", [])
N8_PT = [["Kaiser", "Noun", "emperor", "imperador"], ["Landhaus", "Noun", "country house", "casa de campo"], ["Laden", "Noun", "shop", "loja"], ["Aufrührer", "Noun", "rebel", "rebelde, agitador"]]
BANCO7 = dict(BANCO6); BANCO7.update(NOM7)
NOM8 = {}
for w, cl, en_, pt_ in N8_PT:
    if w in BANCO7: erros.append("N8_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en_, pt_, exige_ipa=False)
    if not x: continue
    if not x["ipa"]: del x["ipa"]
    NOM8[w] = x
BANCO8 = dict(BANCO7); BANCO8.update(NOM8)
V8_PT = [["abdanken", "resign", "abdicar, renunciar"], ["liegen", "lie", "estar (deitado, pousado)"], ["erkennen", "recognize", "reconhecer"], ["bewundern", "admire", "admirar"]]
VERB8 = {}
for w, en_, pt_ in V8_PT:
    if w in TV7: erros.append("V8_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERB8[w] = x
TV8 = dict(TV7); TV8.update(VERB8)
def tab18(w, exige):
    """tabela de quatro casos (m, f, n, plural) da entrada Pronoun de w que tem tabela e 'exige' no cabeçalho ou numa definição"""
    p = D["palavras"].get(w)
    es = [e for e in (p["entradas"] if p else []) if e["classe"] == "Pronoun" and e.get("det") and (exige in e.get("cabeca", "") or any(exige in d for d in e["defs"]))]
    if not es: erros.append("DG18: %s sem entrada de pronome com tabela e '%s'" % (w, exige)); return None, None
    t = {}; var = {}
    for k_en, k in K4:
        linha = [celula(v) for v in es[0]["det"][k_en]]; t[k] = [c[0] for c in linha]
        for i, c in enumerate(linha):
            if c[1]: var[k + "." + "mfnp"[i]] = c[1]
    return {"t": t, "var": var, "url": WT + w, "fonte": "Wiktionary (en): " + w}, es[0]
RELT, e_der = tab18("der", "relative"); WELT, e_wel = tab18("welcher", "relative")
RELWP = reord(PW["rel"]) if PW.get("rel") else None
conf.append(("DG18: a tabela do pronome relativo da Wikipedia é igual à do dicionário (primeira forma de cada casa)", bool(RELT and RELWP) and all(RELT["t"][k] == RELWP[k] for k in ("nom", "acc", "dat", "gen"))))
dif18 = [k + "." + "mfnp"[j] for k in ("nom", "acc", "dat", "gen") for j in range(4) if RELT and RELT["t"][k][j] != DET["der"]["t"][k][j]]
conf.append(("DG18: o pronome relativo difere do artigo definido em cinco casas: o genitivo inteiro e o dativo plural", dif18 == ["dat.p", "gen.m", "gen.f", "gen.n", "gen.p"]))
conf.append(("DG18: a frase da fonte cita as formas próprias dessen, deren e denen", all(w in NOTAS.get("rl_der", "") for w in ("dessen", "deren", "denen"))))
conf.append(("DG18: o dicionário marca welcher relativo como literário", bool(e_wel) and any(d.startswith("(relative, literary)") for d in e_wel["defs"])))
def casas18(T, f): return [[k, j] for k in ("nom", "acc", "dat", "gen") for j in range(4) if T["t"][k][j] == f or f in T["var"].get(k + "." + "mfnp"[j], [])]
def def18(w, classes, trecho):
    for e in D["palavras"].get(w, {"entradas": []})["entradas"]:
        if e["classe"] in classes:
            for d in e["defs"]:
                if trecho in d and d.startswith("(relative"): return d, e["classe"]
    return None, None
GS18 = "wp:German_sentence_structure"; GP18 = "wp:German_pronouns"
S_ALLES = "referring to das, alles, etwas, nichts"; S_ONDE = "where (at or in which place or situation)"
FRL_PT = [
 ["Der Kaiser, der abdankte!", GS18, "der", "Kaiser", "Kaiser", "sg", "der abdankte", "nom", "abdankte", "abdanken", "O imperador que abdicou!", {"en": "'The emperor who abdicated (lit. \"thanked off\")!'"}],
 ["Das Landhaus, in dem ich auf der Alm wohne, ist alt.", GS18, "der", "Landhaus", "Landhaus", "sg", "in dem ich auf der Alm wohne", "dat", "wohne", "wohnen", "A casa de campo em que eu moro, no pasto da montanha, é velha.", {"en": "'The chalet (lit. country house) in which I live on the alp is old.'"}],
 ["Alles, was Jakob macht, gelingt ihm.", GS18, "was", "Alles", None, None, "was Jakob macht", None, "macht", "machen", "Tudo o que Jakob faz dá certo para ele.", {"en": "'Everything Jakob does (lit. \"makes\") is a success (lit. \"turns out well to him\").'", "sent": S_ALLES}],
 ["Die junge Frau, die ich gestern zum Kaffee eingeladen habe, ist die Verlobte meines Cousins.", GP18, "der", "Frau", "Frau", "sg", "die ich gestern zum Kaffee eingeladen habe", "acc", "habe", "haben", "A moça que eu convidei ontem para o café é a noiva do meu primo.", {"en": "The young woman I invited for coffee yesterday is my cousin's fiancée."}],
 ["Der Mann, der gerade um die Ecke kommt, ist ein Dieb.", GP18, "der", "Mann", "Mann", "sg", "der gerade um die Ecke kommt", "nom", "kommt", "kommen", "O homem que está virando a esquina é um ladrão.", {"en": "The man coming round the corner is a thief."}],
 ["Ich kenne einen Mann, der das kann.", "wt:der", "der", "Mann", "Mann", "sg", "der das kann", "nom", "kann", "können", "Conheço um homem que sabe fazer isso."],
 ["Ich kenne eine Frau, die das kann.", "wt:die", "der", "Frau", "Frau", "sg", "die das kann", "nom", "kann", "können", "Conheço uma mulher que sabe fazer isso."],
 ["Ich kenne ein Mädchen, das das kann.", "wt:das", "der", "Mädchen", "Mädchen", "sg", "das das kann", "nom", "kann", "können", "Conheço uma menina que sabe fazer isso."],
 ["Gib mir mal das Buch, das da liegt.", "wt:das", "der", "Buch", "Buch", "sg", "das da liegt", "nom", "liegt", "liegen", "Me dá aí o livro que está ali."],
 ["Ich liebe den neuen Laden, der kürzlich aufgemacht hat.", "wt:aufmachen", "der", "Laden", "Laden", "sg", "der kürzlich aufgemacht hat", "nom", "hat", "haben", "Adoro a loja nova que abriu há pouco."],
 ["Er ist ein Aufrührer, der sich nicht an Ihre Regeln hält.", "wt:halten", "der", "Aufrührer", "Aufrührer", "sg", "der sich nicht an Ihre Regeln hält", "nom", "hält", "halten", "Ele é um rebelde que não segue as regras do senhor."],
 ["Im Deutschen gibt es wenig Wörter, die mit y geschrieben werden.", "wt:Wort", "der", "Wörter", "Wort", "pl", "die mit y geschrieben werden", "nom", "werden", "werden", "Em alemão há poucas palavras que se escrevem com y."],
 ["Wir fahren nach Hamburg. Meine Frau hat eine Freundin, die da wohnt.", "wt:da", "der", "Freundin", "Freundin", "sg", "die da wohnt", "nom", "wohnt", "wohnen", "Vamos para Hamburgo. Minha mulher tem uma amiga que mora lá."],
 ["Eine Aktiengesellschaft ist eine Firma, die an der Börse gehandelt wird.", "wt:handeln", "der", "Firma", "Firma", "sg", "die an der Börse gehandelt wird", "nom", "wird", "werden", "Uma sociedade anônima é uma empresa que é negociada na bolsa."],
 ["Das sind die Leute, denen ich Geld gebe.", "wl:denen", "der", "Leute", "Leute", "pl", "denen ich Geld gebe", "dat", "gebe", "geben", "Essas são as pessoas a quem eu dou dinheiro."],
 ["Der Mann, welchen sie als ihren Nachbarn erkannte, lag tot auf dem Bürgersteig.", "wt:welcher", "welcher", "Mann", "Mann", "sg", "welchen sie als ihren Nachbarn erkannte", "acc", "erkannte", "erkennen", "O homem, que ela reconheceu como seu vizinho, estava caído morto na calçada.", {"sent": "that; which; who; whom"}],
 ["Kinder, deren Eltern getrennt leben", "wl:deren", "der", "Kinder", "Kind", "pl", "deren Eltern getrennt leben", "gen", "leben", "leben", "Crianças cujos pais vivem separados"],
 ["Das ist alles, was ich weiß.", "wt:was", "was", "alles", None, None, "was ich weiß", None, "weiß", "wissen", "Isso é tudo o que eu sei.", {"sent": S_ALLES}],
 ["Das ist das Beste, was mir passieren konnte.", "wt:was", "was", "Beste", None, None, "was mir passieren konnte", None, "konnte", "können", "Isso é o melhor que podia me acontecer.", {"sent": S_ALLES}],
 ["Sie tanzte gut, was er bewunderte.", "wt:was", "was", None, None, None, "was er bewunderte", None, "bewunderte", "bewundern", "Ela dançava bem, o que ele admirava.", {"sent": "referring to the entire preceding clause"}],
 ["Siehst du das weiße Haus, was renoviert wird?", "wt:was", "was", "Haus", None, None, "was renoviert wird", None, "wird", "werden", "Você está vendo a casa branca que está sendo reformada?", {"sent": "referring to neuter singular nouns, instead of standard das"}],
 ["Er tat das, was man ihm gesagt hat.", "wt:tun", "was", "das", None, None, "was man ihm gesagt hat", None, "hat", "haben", "Ele fez o que lhe disseram.", {"sent": S_ALLES}],
 ["Das einzige, was er je tat, war arbeiten.", "wt:tun", "was", "einzige", None, None, "was er je tat", None, "tat", "tun", "A única coisa que ele fez na vida foi trabalhar.", {"sent": S_ALLES}],
 ["Mein Großvater starb in dem Haus, wo ich geboren wurde.", "wt:Haus", "wo", "Haus", None, None, "wo ich geboren wurde", None, "wurde", "werden", "Meu avô morreu na casa onde eu nasci.", {"sent": S_ONDE}],
 ["Ich kenne einen Laden, wo solche Sachen verkauft werden.", "wt:wo", "wo", "Laden", None, None, "wo solche Sachen verkauft werden", None, "werden", "werden", "Conheço uma loja onde se vendem coisas assim.", {"sent": S_ONDE}],
 ["Das war der Tag, wo wir uns kennen gelernt haben.", "wt:wo", "wo", "Tag", None, None, "wo wir uns kennen gelernt haben", None, "haben", "haben", "Esse foi o dia em que nos conhecemos.", {"sent": "when, that (on which; at which time)"}],
 ["Hier am Knie ist eine Stelle, wo die Hose schon gerissen ist.", "wt:Stelle", "wo", "Stelle", None, None, "wo die Hose schon gerissen ist", None, "ist", "sein", "Aqui no joelho há um ponto onde a calça já rasgou.", {"sent": S_ONDE}],
 ["Ich versuche die Stelle wiederzufinden, wo wir uns das erste Mal getroffen haben.", "wt:Stelle", "wo", "Stelle", None, None, "wo wir uns das erste Mal getroffen haben", None, "haben", "haben", "Estou tentando reencontrar o lugar onde nos encontramos pela primeira vez.", {"sent": S_ONDE}],
 ["Wir haben sie ins Krankenhaus gebracht, wo sie einen Gips angelegt bekommen hat.", "wt:bekommen", "wo", "Krankenhaus", None, None, "wo sie einen Gips angelegt bekommen hat", None, "hat", "haben", "Nós a levamos para o hospital, onde puseram um gesso nela.", {"sent": S_ONDE}],
 ["Ich bin der, wo das kann.", "wt:wo", "wo", "der", None, None, "wo das kann", None, "kann", "können", "Eu sou aquele que sabe fazer isso.", {"sent": "who, whom, which, that"}],
]
def pess18(x, vb, ind=False):
    """pessoas (0 a 5) em que vb é forma conjugada de x; separável conta junto; ind = só presente e pretérito do indicativo"""
    out = set()
    for f, l in finitas16(x, False).items():
        p = f.split(" ")
        if f == vb or (len(p) == 2 and (p[1] + p[0] == vb or (not x.get("sep") and p[0] == vb))):
            out |= {i for t_, i in l if not ind or t_ in ("pres", "pret")}
    return out
FRL = []
for it in FRL_PT:
    fr, fonte, tipo, ant, lema, num, orc, caso, vb, vlema, pt = it[:11]; ex = it[11] if len(it) > 11 else {}
    if fonte.startswith("wl:"):
        l_ = next((l for l in RW["wt"][fonte[3:]]["linhas"] if l.startswith(fr + " ― ")), None)
        okf, url, en = bool(l_), WT + fonte[3:], (l_.split(" ― ", 1)[1] if l_ else None)
        if en and en.startswith("(please add"): en = None
    else:
        okf, url, en = na_fonte(fr, fonte)
        if not okf and fonte.startswith("wt:") and fonte15(fr, fonte[3:]) is not None: okf, url, en = True, WT + fonte[3:], fonte15(fr, fonte[3:])
    if not okf: erros.append("FRL_PT: frase fora da fonte: %s (%s)" % (fr, fonte)); continue
    if fonte.startswith("wp:"):
        if not ex.get("en") or not any(ex["en"] in l for l in CW["paginas"][fonte[3:]]): erros.append("FRL_PT: tradução inglesa fora da página: %s" % fr); continue
        en = ex["en"].strip("'")
    if fr.count(orc) != 1: erros.append("FRL_PT: a oração não aparece uma só vez em: " + fr); continue
    i = fr.index(orc); antes, depois = fr[:i], fr[i + len(orc):]
    if depois and not re.match(r"^[,.!?]", depois): erros.append("FRL_PT: a oração não termina em pontuação: " + fr); continue
    pal = orc.split(" "); prep = pal[0] if pal[0] in PRLISTA and tipo in ("der", "welcher") else None; rel = pal[1] if prep else pal[0]
    r = {"f": fr, "fonte": {"wp:German_sentence_structure": "Wikipedia (en): German sentence structure", "wp:German_pronouns": "Wikipedia (en): German pronouns"}.get(fonte, "Wiktionary (en): " + fonte[3:]), "url": url, "en": en, "pt": pt,
         "wp": fonte.startswith("wp:"), "frag": not re.search(r"[.!?]$", fr), "tipo": tipo, "ant": ant, "t": orc, "i": i, "prep": prep, "rel": rel, "caso": caso}
    if tipo in ("der", "welcher"):
        T = RELT if tipo == "der" else WELT
        if caso not in ("nom", "acc", "dat", "gen") or not ant or num not in ("sg", "pl"): erros.append("FRL_PT: falta caso, antecedente ou número em: " + fr); continue
        x = BANCO8.get(lema)
        if not x or x.get("g") not in ("m", "f", "n", "pl"): erros.append("FRL_PT: antecedente %s fora do banco de substantivos (%s)" % (lema, fr)); continue
        g = x["g"]
        if g == "pl" and (num != "pl" or ant != lema): erros.append("FRL_PT: %s só tem plural: %s" % (lema, fr)); continue
        if g != "pl" and not any(ant in variantes(x["decl"][c][0 if num == "sg" else 1]) for c in ("nom", "acc", "dat", "gen")): erros.append("FRL_PT: '%s' não é forma de %s no %s (%s)" % (ant, lema, num, fr)); continue
        col = 3 if num == "pl" else "mfn".index(g)
        if [caso, col] not in casas18(T, rel): erros.append("FRL_PT: o pronome '%s' não está na casa %s × %s da tabela (%s)" % (rel, caso, "mfnp"[col], fr)); continue
        if prep and caso not in PRLISTA[prep]["casos"]: erros.append("FRL_PT: o dicionário não dá %s a %s (%s)" % (caso, prep, fr)); continue
        r.update({"lema": lema, "g": g, "num": num, "col": col, "casos": [k for k, j in casas18(T, rel) if j == col]})
        if tipo == "welcher":
            d_, _c = def18("welcher", ["Pronoun"], ex.get("sent", "\0"))
            if not d_: erros.append("FRL_PT: sentido de welcher fora do verbete: " + fr); continue
            r["sent"] = d_
    else:
        if rel != tipo or caso or prep: erros.append("FRL_PT: %s mal marcado em: %s" % (tipo, fr)); continue
        d_, cl_ = def18(tipo, ["Pronoun", "Adverb"], ex.get("sent", "\0"))
        if not d_: erros.append("FRL_PT: o sentido '%s' não está numa definição relativa de %s (%s)" % (ex.get("sent"), tipo, fr)); continue
        r["sent"] = d_; r["classe"] = cl_
    if r.get("sent"): r["marca"] = [m_.strip() for m_ in re.match(r"^\(([^)]*)\)", r["sent"]).group(1).split(",") if m_.strip() != "relative"]
    if ant:
        ia = antes.rfind(ant)
        if ia < 0 or (ia > 0 and re.match(LET17, antes[ia - 1])) or re.match(LET17, antes[ia + len(ant):ia + len(ant) + 1] or " "): erros.append("FRL_PT: antecedente '%s' não está antes da oração em: %s" % (ant, fr)); continue
        r["ai"] = ia
    x = TV8.get(vlema)
    if not x: erros.append("FRL_PT: verbo %s fora das tabelas (%s)" % (vlema, fr)); continue
    if pal.count(vb) != 1: erros.append("FRL_PT: o verbo '%s' não aparece uma só vez em: %s" % (vb, orc)); continue
    ps = pess18(x, vb)
    if not ps: erros.append("FRL_PT: '%s' não é forma conjugada de %s em: %s" % (vb, vlema, fr)); continue
    if tipo in ("der", "welcher") and caso == "nom" and (5 if num == "pl" else 2) not in pess18(x, vb, True): erros.append("FRL_PT: pronome no nominativo, mas '%s' não é 3ª pessoa do %s: %s" % (vb, num, fr)); continue
    r.update({"v": vb, "vlema": vlema, "sep": bool(x.get("sep"))})
    FRL.append(r)
conf.append(("DG18: pelo menos 30 frases com a oração relativa conferida", len(FRL) >= 30 or bool(erros)))
conf.append(("DG18: há frases com o pronome nos quatro casos", {r_.get("caso") for r_ in FRL} >= {"nom", "acc", "dat", "gen"} or bool(erros)))
# moldes das frases montadas pelo site: o pedaço de cada caso é o resto de uma oração relativa da fonte
MOLDE18 = {"nom": "Ich kenne einen Mann, der das kann.", "acc": "Die junge Frau, die ich gestern zum Kaffee eingeladen habe, ist die Verlobte meines Cousins.", "dat": "Das sind die Leute, denen ich Geld gebe.", "gen": "Kinder, deren Eltern getrennt leben"}
MOLDE = {}
for k_, fr_ in MOLDE18.items():
    r_ = next((r for r in FRL if r["f"] == fr_ and r["caso"] == k_ and not r["prep"]), None)
    if not r_: erros.append("DG18: molde do %s sem frase conferida" % k_); continue
    MOLDE[k_] = {"resto": r_["t"].split(" ", 1)[1], "f": fr_, "fonte": r_["fonte"]}
if "nom" in MOLDE:
    MOLDE["nom"]["restoPl"] = MOLDE["nom"]["resto"].replace("kann", TV8["können"]["pres"][5][0])
    conf.append(("DG18: o molde do nominativo usa kann (3ª do singular) e können (3ª do plural) da tabela", TV8["können"]["pres"][2][0] == "kann" and MOLDE["nom"]["restoPl"] == "das können"))
PS18 = ["Mann", "Frau", "Mädchen", "Kind", "Freund", "Freundin", "Lehrer", "Lehrerin", "Bruder", "Schwester", "Sohn", "Tochter", "Junge", "Schüler", "Arzt", "Ärztin", "Kollege", "Student"]
for w in PS18:
    x = BANCO7.get(w)
    if not x or x.get("g") not in ("m", "f", "n") or not x.get("decl") or not variantes(x["decl"]["nom"][1]): erros.append("DG18: %s não serve de antecedente montado (sem gênero ou sem plural no banco)" % w)
GEN_EX = []
for l in RW["wt"]["deren"]["linhas"]:
    if " ― " in l and ("deren" in l.split(" ― ")[0] or "derer" in l.split(" ― ")[0]): GEN_EX.append(l.split(" ― ", 1))
conf.append(("DG18: as notas de uso de deren trazem pelo menos seis exemplos com tradução", len(GEN_EX) >= 6))
uso_deren = next((l for l in RW["wt"]["deren"]["linhas"] if l.startswith("Among unexercised users")), None); uso_dessen = next((l for l in RW["wt"]["dessen"]["linhas"] if l.startswith("Since dessen and deren are rare")), None)
conf.append(("DG18: as notas de uso de dessen e de deren estão nos verbetes", bool(uso_deren and uso_dessen)))
L_PART = [l for l in OW["linhas"].get("rel", []) if l.startswith("Die von ihr in jenem") or l.startswith("'The pictures painted by her")]
conf.append(("DG18: o exemplo de particípio no lugar da relativa está na página, com a tradução", len(L_PART) == 2))
REL = {"tab": RELT, "welcher": WELT, "wp": RELWP, "dif": dif18, "frases": FRL, "molde": MOLDE, "pessoas": PS18, "genEx": GEN_EX, "usoDeren": uso_deren, "usoDessen": uso_dessen, "part": L_PART,
       "defs": {"was": [d for d in D["palavras"]["was"]["entradas"][0]["defs"] if d.startswith("(relative")], "wo": [d for e in D["palavras"]["wo"]["entradas"] for d in e["defs"] if d.startswith("(relative")], "welcher": [d for d in (e_wel or {"defs": []})["defs"] if d.startswith("(relative")]},
       "urlWp": WP + "German_sentence_structure", "urlGp": WP + "German_pronouns"}
# ================= DG19: voz passiva =================
# Frase nova: lista FRPV_PT [frase, fonte ("wp:página" ou "wt:verbete"), tipo (pres | pret | perf | plus | fut | k2 | modal | est), pessoa
# (0 a 5) do auxiliar, auxiliar conjugado como está na frase, particípio como está na frase, infinitivo do verbo, tradução do site, extras
# {nf: "worden" | "werden" | "geworden"; modal: infinitivo do modal; ag: [preposição, complemento] = quem faz a ação; sub: texto da oração
# subordinada em que a passiva está; imp: True = passiva sem sujeito; marca: rótulo da fonte; ativa: frase ativa da mesma fonte}].
# O gerador confere: a frase na fonte (a Wikipedia põe trechos opcionais entre parênteses: vale a frase sem eles ou com o conteúdo deles);
# o particípio na tabela do verbo; o auxiliar na tabela de werden (pres, pret, fut, k2), de sein (perf, plus, est) ou do modal, na pessoa
# dita; worden / werden na frase quando o tipo pede, e fora dela quando não pede; o agente logo depois da preposição, e a definição "agent
# in passive voice" no verbete de von. A POSIÇÃO de cada peça NÃO é exigida: é medida no site.
PVW = D["passiva"]
for k_, ls_ in PVW["linhas"].items(): CW["paginas"][k_] = CW["paginas"].get(k_, []) + ls_
V9_PT = [["mähen", "mow", "cortar (grama), ceifar"], ["bedecken", "cover", "cobrir"], ["veröffentlichen", "publish", "publicar"], ["verpfuschen", "botch", "estragar (por malfeito)"], ["nennen", "name", "chamar, nomear"],
         ["gebären", "give birth", "dar à luz"], ["schlagen", "beat", "bater"], ["verschleppen", "abduct", "levar à força, arrastar"], ["nachgeben", "give in", "ceder"], ["verurteilen", "condemn", "condenar"],
         ["renovieren", "renovate", "reformar"], ["verletzen", "injure", "ferir"], ["rasieren", "shave", "barbear; arrasar"], ["stören", "disturb", "incomodar, perturbar"], ["passieren", "happen", "acontecer; coar, passar"]]
VERB9 = {}
for w, en_, pt_ in V9_PT:
    if w in TV8: erros.append("V9_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERB9[w] = x
TV9 = dict(TV8); TV9.update(VERB9)
def _semp(l): return re.sub(r"\s+", " ", re.sub(r"\s*\([^)]*\)", "", l))
def _comp(l): return re.sub(r"[()]", "", l)
def na_fonte19(fr, fonte):
    tipo, nome = fonte.split(":")
    if tipo != "wp":
        r_ = na_fonte(fr, fonte)
        if r_[0]: return r_
        p_ = D["palavras"].get(nome)   # exemplo preso a uma definição (defs_ex), que a lista geral de exemplos do verbete não repete
        ex_ = next((x_ for e_ in (p_["entradas"] if p_ else []) for d_ in e_.get("defs_ex", []) for x_ in d_[1] if x_[0] == fr), None)
        return bool(ex_), WT + nome, ex_[1] if ex_ and len(ex_) > 1 else None
    nu = fr.rstrip(".!?")
    return any(nu in l or nu in _semp(l) or nu in _comp(l) or nu[0].lower() + nu[1:] in l for l in CW["paginas"][nome]), WP + nome, None
GC19 = "wp:German_conjugation"; PA19 = "wp:Passive_voice"; IM19 = "wp:Impersonal_passive_voice"
FRPV_PT = [
 ["Der Rasen wird gemäht.", GC19, "pres", 2, "wird", "gemäht", "mähen", "A grama está sendo cortada.", {"en": "The lawn is being mowed"}],
 ["Der Rasen wurde gemäht.", GC19, "pret", 2, "wurde", "gemäht", "mähen", "A grama foi cortada.", {"en": "The lawn was mowed"}],
 ["Der Rasen wird gemäht werden.", GC19, "fut", 2, "wird", "gemäht", "mähen", "A grama será cortada.", {"nf": "werden", "en": "The lawn will be mowed"}],
 ["Der Rasen würde gemäht werden.", GC19, "k2", 2, "würde", "gemäht", "mähen", "A grama seria cortada.", {"nf": "werden", "en": "The lawn would be mowed"}],
 ["Der Rasen ist gemäht geworden.", GC19, "perf", 2, "ist", "gemäht", "mähen", "A grama foi cortada.", {"nf": "geworden", "en": "The lawn has been mowed", "marca": "a página escreve geworden; o dicionário dá worden para o auxiliar"}],
 ["Der Rasen ist schon gemäht.", PA19, "est", 2, "ist", "gemäht", "mähen", "A grama já está cortada.", {"en": "The lawn is [already] mown."}],
 ["Die Erde ist mit Schnee bedeckt.", PA19, "est", 2, "ist", "bedeckt", "bedecken", "O chão está coberto de neve.", {"en": "The ground is covered with snow", "ativa": "Schnee bedeckt die Erde"}],
 ["Die Straße ist mit Trümmern bedeckt.", PA19, "est", 2, "ist", "bedeckt", "bedecken", "A rua está coberta de escombros.", {"en": "The street is covered with rubble."}],
 ["Die Erde wird durch Schnee bedeckt.", PA19, "pres", 2, "wird", "bedeckt", "bedecken", "O chão está sendo coberto pela neve.", {"ag": ["durch", "Schnee"], "en": "The ground is being covered with snow", "marca": "rare, poetic"}],
 ["Es wird gespielt.", IM19, "pres", 2, "wird", "gespielt", "spielen", "Alguém está brincando. (ao pé da letra: é brincado)", {"imp": True, "en": "Someone is playing.", "ativa": "Die Kinder spielen."}],
 ["Heute wird gespielt.", IM19, "pres", 2, "wird", "gespielt", "spielen", "Hoje se brinca.", {"imp": True, "en": "Someone is playing today."}],
 ["Dort wird gespielt.", IM19, "pres", 2, "wird", "gespielt", "spielen", "Lá se brinca.", {"imp": True, "en": "Someone is playing there."}],
 ["Viele Bücher werden jedes Jahr veröffentlicht.", "wt:Bücher", "pres", 5, "werden", "veröffentlicht", "veröffentlichen", "Muitos livros são publicados todo ano."],
 ["Die Bildung des Staates wurde verpfuscht.", "wt:Bildung", "pret", 2, "wurde", "verpfuscht", "verpfuschen", "A formação do Estado foi malfeita."],
 ["Alle Glückwünsche wurden vom Jubilar herzlich bedankt.", "wt:bedanken", "pret", 5, "wurden", "bedankt", "bedanken", "Todos os parabéns foram agradecidos de coração pelo homenageado.", {"ag": ["vom", "Jubilar"]}],
 ["Sie wurde zur neuen Pressesprecherin bestellt.", "wt:bestellen", "pret", 2, "wurde", "bestellt", "bestellen", "Ela foi nomeada a nova porta-voz."],
 ["Dachziegel werden im Brennofen gebrannt.", "wt:brennen", "pres", 5, "werden", "gebrannt", "brennen", "Telhas são queimadas no forno."],
 ["Nach drei Tagen kann die Vase gebrannt werden.", "wt:brennen", "modal", 2, "kann", "gebrannt", "brennen", "Depois de três dias o vaso pode ser queimado.", {"nf": "werden", "modal": "können"}],
 ["Er wird als der nächste Superstar gehandelt.", "wt:handeln", "pres", 2, "wird", "gehandelt", "handeln", "Ele é cotado como o próximo superastro."],
 ["Ich werde Lutz genannt, aber ich heiße Ludger.", "wt:heißen", "pres", 0, "werde", "genannt", "nennen", "Sou chamado de Lutz, mas me chamo Ludger."],
 ["Die Verbrecher wurden in Gewahrsam genommen.", "wt:nehmen", "pret", 5, "wurden", "genommen", "nehmen", "Os criminosos foram postos sob custódia."],
 ["Die Hälfte der Abteilungen wurde rasiert.", "wt:rasieren", "pret", 2, "wurde", "rasiert", "rasieren", "Metade dos departamentos foi cortada."],
 ["Nach ihrer Einnahme wurden die feindlichen Festungsanlagen rasiert.", "wt:rasieren", "pret", 5, "wurden", "rasiert", "rasieren", "Depois de tomadas, as fortificações inimigas foram arrasadas."],
 ["Dann wurden wir alle einzeln auf die Bühne gerufen.", "wt:rufen", "pret", 3, "wurden", "gerufen", "rufen", "Então fomos todos chamados ao palco, um a um."],
 ["Die Schutzbekleidung muss vom Arbeitgeber gestellt werden.", "wt:stellen", "modal", 2, "muss", "gestellt", "stellen", "A roupa de proteção tem de ser fornecida pelo empregador.", {"nf": "werden", "modal": "müssen", "ag": ["vom", "Arbeitgeber"]}],
 ["Das Hotel wird von der Firma bezahlt.", "wt:von", "pres", 2, "wird", "bezahlt", "bezahlen", "O hotel é pago pela empresa.", {"ag": ["von", "der Firma"]}],
 ["Das Buch wird gerade gelesen.", "wt:werden", "pres", 2, "wird", "gelesen", "lesen", "O livro está sendo lido."],
 ["Ich wurde in Europa geboren.", "wt:werden", "pret", 0, "wurde", "geboren", "gebären", "Eu nasci na Europa."],
 ["Er war geschlagen worden.", "wt:werden", "plus", 2, "war", "geschlagen", "schlagen", "Ele tinha sido espancado.", {"nf": "worden"}],
 ["Der Wal wird nicht zu den Fischen gezählt.", "wt:zählen", "pres", 2, "wird", "gezählt", "zählen", "A baleia não é contada entre os peixes."],
 ["Wobei ist er gestört worden?", "wt:wobei", "perf", 2, "ist", "gestört", "stören", "Em que ele foi interrompido?", {"nf": "worden"}],
 ["Als nächstes muss die Brühe durch das Sieb passiert werden.", "wt:passieren", "modal", 2, "muss", "passiert", "passieren", "Em seguida o caldo tem de ser passado pela peneira.", {"nf": "werden", "modal": "müssen"}],
 ["Saatgut und Pollen können dabei über weite Distanzen verschleppt werden.", "wt:dabei", "modal", 5, "können", "verschleppt", "verschleppen", "Sementes e pólen podem, com isso, ser levados por grandes distâncias.", {"nf": "werden", "modal": "können"}],
 ["Der Müll wird zweimal pro Woche abgefahren.", "wt:abfahren", "pres", 2, "wird", "abgefahren", "abfahren", "O lixo é recolhido duas vezes por semana."],
 ["Der Angeklagte wurde verurteilt.", "wt:verurteilen", "pret", 2, "wurde", "verurteilt", "verurteilen", "O réu foi condenado."],
 ["Der Angeklagte wurde zu einer Geldstrafe verurteilt.", "wt:verurteilen", "pret", 2, "wurde", "verurteilt", "verurteilen", "O réu foi condenado a uma multa."],
 ["Kurz, das Projekt ist zum Scheitern verurteilt.", "wt:kurz", "est", 2, "ist", "verurteilt", "verurteilen", "Em resumo, o projeto está condenado ao fracasso."],
 ["Ich habe dafür gesorgt, dass wir nicht gestört werden.", "wt:sorgen", "pres", 3, "werden", "gestört", "stören", "Eu cuidei para que não sejamos incomodados.", {"sub": "dass wir nicht gestört werden"}],
 ["Er besteht darauf, dass dem Druck nicht nachgegeben wird.", "wt:bestehen", "pres", 2, "wird", "nachgegeben", "nachgeben", "Ele insiste em que não se ceda à pressão.", {"sub": "dass dem Druck nicht nachgegeben wird", "imp": True}],
 ["Wenn er verurteilt wird, hängen sie ihn.", "wt:hängen", "pres", 2, "wird", "verurteilt", "verurteilen", "Se ele for condenado, vão enforcá-lo.", {"sub": "Wenn er verurteilt wird"}],
 ["Diese Änderungen funktionieren nur, wenn die entsprechenden Prozesse auch gelebt werden.", "wt:leben", "pres", 5, "werden", "gelebt", "leben", "Essas mudanças só funcionam se os processos correspondentes forem de fato postos em prática.", {"sub": "wenn die entsprechenden Prozesse auch gelebt werden"}],
 ["Mein Großvater starb in dem Haus, wo ich geboren wurde.", "wt:Haus", "pret", 0, "wurde", "geboren", "gebären", "Meu avô morreu na casa onde eu nasci.", {"sub": "wo ich geboren wurde"}],
 ["Eine Aktiengesellschaft ist eine Firma, die an der Börse gehandelt wird.", "wt:handeln", "pres", 2, "wird", "gehandelt", "handeln", "Uma sociedade anônima é uma empresa que é negociada na bolsa.", {"sub": "die an der Börse gehandelt wird"}],
 ["Im Deutschen gibt es wenig Wörter, die mit y geschrieben werden.", "wt:Wort", "pres", 5, "werden", "geschrieben", "schreiben", "Em alemão há poucas palavras que se escrevem com y.", {"sub": "die mit y geschrieben werden"}],
 ["Ich kenne einen Laden, wo solche Sachen verkauft werden.", "wt:wo", "pres", 5, "werden", "verkauft", "verkaufen", "Conheço uma loja onde se vendem coisas assim.", {"sub": "wo solche Sachen verkauft werden"}],
 ["Siehst du das weiße Haus, was renoviert wird?", "wt:was", "pres", 2, "wird", "renoviert", "renovieren", "Você está vendo a casa branca que está sendo reformada?", {"sub": "was renoviert wird"}],
 ["Das Auto prallte gegen einen Baum, wobei der Fahrer schwer verletzt wurde.", "wt:wobei", "pret", 2, "wurde", "verletzt", "verletzen", "O carro bateu numa árvore, e nisso o motorista ficou gravemente ferido.", {"sub": "wobei der Fahrer schwer verletzt wurde"}],
]
W19 = TV9["werden"]; S19 = TV9["sein"]
def _pal19(t): return re.findall(r"[\wäöüÄÖÜß]+", t)
if "worden" not in W19["part2"] or "geworden" not in W19["part2"]: erros.append("DG19: particípios de werden")
PV_DEF = next((d_ for e in D["palavras"]["werden"]["entradas"] if e["classe"] == "Verb" for d_ in e["defs"] if "forms the passive voice" in d_), None)
PV_VON = next((d_ for e in D["palavras"]["von"]["entradas"] if e["classe"] == "Preposition" for d_ in e["defs"] if "agent in passive voice" in d_), None)
PV_DURCH = next((d_ for e in D["palavras"]["durch"]["entradas"] if e["classe"] == "Preposition" for d_ in e["defs"] if d_.startswith("by means of")), None)
if not PV_DEF or "past participle worden" not in PV_DEF: erros.append("DG19: definição de werden como auxiliar da passiva")
if not PV_VON or not PV_DURCH: erros.append("DG19: definições de von e durch")
FRPV = []
for it in FRPV_PT:
    fr, fonte, tipo, pes, aux, part, inf, pt = it[:8]; ex = it[8] if len(it) > 8 else {}
    okf, url, en = na_fonte19(fr, fonte)
    if not okf: erros.append("FRPV_PT: frase fora da fonte %s: %s" % (fonte, fr)); continue
    if fonte.startswith("wp:"):
        en = ex.get("en")
        if not en or not any(en in l for l in CW["paginas"][fonte[3:]]): erros.append("FRPV_PT: tradução inglesa fora da página: %s" % fr); continue
    x = TV9.get(inf)
    if not x: erros.append("FRPV_PT: verbo fora do banco: %s" % inf); continue
    if part not in x["part2"]: erros.append("FRPV_PT: %s não é particípio de %s (%s)" % (part, inf, fr)); continue
    P = _pal19(fr); nf = ex.get("nf"); bom = True
    if aux not in P and aux[0].upper() + aux[1:] not in P: erros.append("FRPV_PT: auxiliar fora da frase: %s" % fr); continue
    if part not in P: erros.append("FRPV_PT: particípio fora da frase: %s" % fr); continue
    tab = {"pres": (W19, "pres", None), "pret": (W19, "pret", None), "fut": (W19, "pres", "werden"), "k2": (W19, "sub2", "werden"), "perf": (S19, "pres", "worden"), "plus": (S19, "pret", "worden"), "est": (S19, "pres", None)}.get(tipo)
    if tipo == "modal":
        mo = TV9.get(ex.get("modal"))
        if not mo or not (aux in mo["pres"][pes] or aux in mo["pret"][pes]): erros.append("FRPV_PT: %s não é o modal %s na pessoa %d (%s)" % (aux, ex.get("modal"), pes, fr)); continue
        esp_nf = "werden"
    else:
        vb, tempo, esp_nf = tab
        if aux not in vb[tempo][pes]: erros.append("FRPV_PT: %s não é %s na pessoa %d do tipo %s (%s)" % (aux, "werden" if vb is W19 else "sein", pes, tipo, fr)); continue
    if nf == "geworden" and tipo == "perf" and ex.get("marca"): esp_nf = "geworden"   # a divergência da Wikipedia, mostrada como tal
    if nf != esp_nf: erros.append("FRPV_PT: o tipo %s pede %s e a marca diz %s (%s)" % (tipo, esp_nf, nf, fr)); continue
    rest = list(P); 
    for q in (aux, part): 
        if q in rest: rest.remove(q)
    if nf and nf not in rest: erros.append("FRPV_PT: %s fora da frase: %s" % (nf, fr)); continue
    if not nf and any(q in rest for q in ("worden", "geworden")): erros.append("FRPV_PT: frase com worden marcada sem ele: %s" % fr); continue
    if tipo in ("pres", "pret", "est") and not ex.get("sub") and "werden" in rest and aux != "werden": erros.append("FRPV_PT: werden sobrando: %s" % fr); continue
    ag = ex.get("ag")
    if ag:
        if ag[0] not in ("von", "vom", "durch") or (ag[0] + " " + ag[1]) not in fr: erros.append("FRPV_PT: agente: %s" % fr); continue
    if ex.get("sub") and ex["sub"] not in fr: erros.append("FRPV_PT: oração fora da frase: %s" % fr); continue
    if ex.get("ativa") and not any(ex["ativa"] in l for l in CW["paginas"][fonte[3:]]): erros.append("FRPV_PT: frase ativa fora da página: %s" % fr); continue
    FRPV.append({"f": fr, "fonte": ("Wikipedia (en): " if fonte.startswith("wp:") else "Wiktionary (en): ") + fonte[3:].replace("_", " "), "url": url, "en": en, "pt": pt, "wp": fonte.startswith("wp:"), "tipo": tipo, "pes": pes, "aux": aux, "part": part, "inf": inf,
                 "nf": nf, "modal": ex.get("modal"), "ag": ag, "sub": ex.get("sub"), "imp": bool(ex.get("imp")), "marca": ex.get("marca"), "ativa": ex.get("ativa")})
conf.append(("DG19: todas as frases da lista passaram", len(FRPV) == len(FRPV_PT)))
# os infinitivos da passiva e as frases-modelo da Wikipedia
L_GV = CW["paginas"]["German_verbs"]; L_PA = PVW["linhas"]["Passive_voice"]
def _lin(ls, com):
    a = [l for l in ls if l.startswith(com)]
    if len(a) != 1: erros.append("DG19: linha não encontrada: " + com); return ""
    return a[0]
PASSV = {"frases": FRPV, "defWerden": PV_DEF, "defVon": PV_VON, "defDurch": PV_DURCH,
        "inf": [_lin(L_GV, "sehen – gesehen sein – gesehen werden"), _lin(L_GV, "gesehen worden sein"), _lin(L_GV, "gesehen geworden sein")],
        "dativo": [_lin(L_GV, "mir den Schlüssel geben"), _lin(L_GV, "NOT mir den Schlüssel gegeben werden"), _lin(L_GV, "mir gegeben werden")],
        "din": [_lin(L_PA, "dynamic: Der Rasen wird (einmal pro Woche) gemäht."), _lin(L_PA, "stative: Der Rasen ist gemäht (also")],
        "errada": _lin(L_PA, "- but not: *Die Straße wird mit Trümmern bedeckt."), "rodape": next((l for l in L_PA if "der Rasen ist gemäht worden" in l), ""),
        "man": [l for l in PVW["linhas"]["German_conjugation"] if l.startswith("It is possible to; Man kann")][0] if any(l.startswith("It is possible to; Man kann") for l in PVW["linhas"]["German_conjugation"]) else "",
        "urlGc": WP + "German_conjugation", "urlGv": WP + "German_verbs", "urlPa": WP + "Passive_voice", "urlIm": WP + "Impersonal_passive_voice"}
conf.append(("DG19: a nota de rodapé da Wikipedia escreve 'ist gemäht worden'", "der Rasen ist gemäht worden" in PASSV["rodape"]))

# ================= DG20: Konjunktiv I e discurso indireto =================
# Frase nova: lista FRK_PT [frase, fonte ("wp:página" ou "wt:verbete"), tipo (ind = discurso indireto | form = fórmula ou desejo),
# [[forma como está na frase, infinitivo, modo k1 | k2 | ind, pessoa 0 a 5, oração em que a forma está, conector da oração (dass, ob,
# damit, welche… ou None), composto: None | ["perf", particípio, verbo do particípio]]], tradução do site, {intro: verbo de dizer, en}].
# O gerador confere: a frase na fonte; a oração dentro da frase e a forma dentro da oração; a forma na tabela do verbo (k1 = Konjunktiv I,
# k2 = Konjunktiv II, ind = presente do indicativo) na pessoa dita; o conector como primeira palavra da oração; o particípio na tabela do
# verbo dele e o auxiliar que o dicionário dá; o verbo de dizer na frase. A POSIÇÃO do verbo NÃO é exigida: é medida no site.
KJW = D["konj1"]
for k_, ls_ in KJW["linhas"].items(): CW["paginas"][k_] = CW["paginas"].get(k_, []) + ls_
V10_PT = [["treiben", "to do", "praticar; impelir"], ["aufsuchen", "visit", "ir a, procurar (um lugar)"], ["angeben", "to state", "declarar, indicar"], ["vorziehen", "prefer", "preferir"], ["trainieren", "to train", "treinar"],
          ["aufnehmen", "accept", "acolher, admitir"], ["ankündigen", "announce", "anunciar"], ["behaupten", "claim", "afirmar, alegar"], ["berichten", "report", "relatar, informar"], ["meinen", "opine", "achar, opinar; querer dizer"]]
VERB10 = {}
for w, en_, pt_ in V10_PT:
    if w in TV9: erros.append("V10_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERB10[w] = x
TV10 = dict(TV9); TV10.update(VERB10)
SM20 = "wp:Subjunctive_mood"; IS20 = "wp:Indirect_speech"
FRK_PT = [
 ["Es lebe der König!", SM20, "form", [["lebe", "leben", "k1", 2, "Es lebe der König", None, None]], "Viva o rei!", {"en": "Long live the king!"}],
 ["Er sagte, er sei Arzt.", SM20, "ind", [["sei", "sein", "k1", 2, "er sei Arzt", None, None]], "Ele disse que é médico.", {"intro": "sagen", "en": "He said he was a physician"}],
 ["Er sagte, er wäre Arzt.", SM20, "ind", [["wäre", "sein", "k2", 2, "er wäre Arzt", None, None]], "Ele disse que é médico.", {"intro": "sagen"}],
 ["Er sagte, er ist Arzt.", SM20, "ind", [["ist", "sein", "ind", 2, "er ist Arzt", None, None]], "Ele disse que é médico.", {"intro": "sagen"}],
 ["Er sagte, er habe keine Zeit.", SM20, "ind", [["habe", "haben", "k1", 2, "er habe keine Zeit", None, None]], "Ele disse que não tem tempo.", {"intro": "sagen", "en": "He said he had no time"}],
 ["Er sagte, er hätte keine Zeit.", SM20, "ind", [["hätte", "haben", "k2", 2, "er hätte keine Zeit", None, None]], "Ele disse que não tem tempo.", {"intro": "sagen"}],
 ["Er sagte, er hat keine Zeit.", SM20, "ind", [["hat", "haben", "ind", 2, "er hat keine Zeit", None, None]], "Ele disse que não tem tempo.", {"intro": "sagen"}],
 ["Er sagte, er sei da gewesen.", SM20, "ind", [["sei", "sein", "k1", 2, "er sei da gewesen", None, ["perf", "gewesen", "sein"]]], "Ele disse que esteve lá.", {"intro": "sagen"}],
 ["Hans gibt an, dass er täglich Sport treibe.", IS20, "ind", [["treibe", "treiben", "k1", 2, "dass er täglich Sport treibe", "dass", None]], "Hans declara que pratica esporte todo dia.", {"intro": "angeben", "en": "Hans states he practices sport daily."}],
 ["Darauf will Michael wissen, welche Sportart er bevorzuge.", IS20, "ind", [["bevorzuge", "bevorzugen", "k1", 2, "welche Sportart er bevorzuge", "welche", None]], "Então Michael quer saber que esporte ele prefere.", {"intro": "wissen", "en": "Michael consequently wants to know which kind of sports he prefers."}],
 ["Markus hingegen interessiert sich mehr dafür, ob er dazu ein Fitness-Studio aufsuche.", IS20, "ind", [["aufsuche", "aufsuchen", "k1", 2, "ob er dazu ein Fitness-Studio aufsuche", "ob", None]], "Já Markus se interessa mais por saber se ele vai a uma academia para isso.", {"intro": "interessieren", "en": "whether he goes to a gym for doing so."}],
 ["Hans gibt an, er treibe täglich Sport.", IS20, "ind", [["treibe", "treiben", "k1", 2, "er treibe täglich Sport", None, None]], "Hans declara que pratica esporte todo dia.", {"intro": "angeben", "en": "Hans states he practices sport daily."}],
 ["Er habe zuerst mit Dauerlauf begonnen.", IS20, "ind", [["habe", "haben", "k1", 2, "Er habe zuerst mit Dauerlauf begonnen", None, ["perf", "begonnen", "beginnen"]]], "(Ele diz que) começou com corrida.", {"en": "At first he began with jogging"}],
 ["Mittlerweile ziehe er aber den Mannschaftssport vor.", IS20, "ind", [["ziehe", "vorziehen", "k1", 2, "Mittlerweile ziehe er aber den Mannschaftssport vor", None, None]], "(Ele diz que) agora, porém, prefere o esporte de equipe.", {"en": "but now he prefers team sports"}],
 ["Er spiele Fußball im Verein SC Oberhügelhausen und trainiere fleißig, damit man ihn bald in die erste Mannschaft aufnehme; darauf habe er gute Chancen.", IS20, "ind",
  [["spiele", "spielen", "k1", 2, "Er spiele Fußball im Verein SC Oberhügelhausen", None, None], ["trainiere", "trainieren", "k1", 2, "und trainiere fleißig", "und", None],
   ["aufnehme", "aufnehmen", "k1", 2, "damit man ihn bald in die erste Mannschaft aufnehme", "damit", None], ["habe", "haben", "k1", 2, "darauf habe er gute Chancen", None, None]],
  "(Ele diz que) joga futebol no clube SC Oberhügelhausen e treina com afinco, para que logo o aceitem no primeiro time; para isso, tem boas chances.", {"en": "he has [according to him] good chances for that."}],
 ["Hans gibt an, dass er täglich Sport treibt.", IS20, "ind", [["treibt", "treiben", "ind", 2, "dass er täglich Sport treibt", "dass", None]], "Hans declara que pratica esporte todo dia.", {"intro": "angeben", "en": "Hans states he practices sport daily."}],
 ["Der Personaler sagte mir, beim Gehalt sei noch Spiel nach oben.", "wt:Spiel", "ind", [["sei", "sein", "k1", 2, "beim Gehalt sei noch Spiel nach oben", None, None]], "O rapaz do RH me disse que, no salário, ainda há margem para cima.", {"intro": "sagen"}],
 ["Es wurde angekündigt, dass der Zug ein paar Minuten Verspätung habe.", "wt:ankündigen", "ind", [["habe", "haben", "k1", 2, "dass der Zug ein paar Minuten Verspätung habe", "dass", None]], "Foi anunciado que o trem tem alguns minutos de atraso.", {"intro": "ankündigen"}],
 ["Ich hatte Gott sei Dank einen Regenschirm im Auto.", "wt:Gott sei Dank", "form", [["sei", "sein", "k1", 2, "Gott sei Dank", None, None]], "Graças a Deus, eu tinha um guarda-chuva no carro.", {}],
 ["Du hast bestanden? Na, Gott sei Dank!", "wt:Gott sei Dank", "form", [["sei", "sein", "k1", 2, "Gott sei Dank", None, None]], "Você passou? Ah, graças a Deus!", {}],
]
MODO20 = {"k1": "sub1", "k2": "sub2", "ind": "pres"}
FRK = []
for fr_, fonte_, tipo_, fs_, pt_, x_ in FRK_PT:
    okf, url_, en_ = na_fonte19(fr_, fonte_)
    if not okf: erros.append("FRK_PT: frase fora da fonte: " + fr_); continue
    if x_.get("en") and fonte_.startswith("wp:") and not any(x_["en"] in l for l in CW["paginas"][fonte_[3:]]): erros.append("FRK_PT: trecho em inglês fora da página: " + fr_)
    formas = []
    for forma, inf, modo, pes, ora, con, comp in fs_:
        v = TV10.get(inf)
        if not v: erros.append("FRK_PT: verbo fora do banco: %s (%s)" % (inf, fr_)); continue
        if ora not in fr_: erros.append("FRK_PT: oração fora da frase: %s (%s)" % (ora, fr_))
        pal = re.findall(r"[\wÄÖÜäöüß-]+", ora)
        if forma not in pal: erros.append("FRK_PT: forma fora da oração: %s (%s)" % (forma, fr_))
        cel = v[MODO20[modo]][pes]; base = [c.split(" ")[0] for c in cel]
        junto = [(c.split(" ")[1] + c.split(" ")[0]) for c in cel if " " in c]     # separável no fim da oração: partícula + verbo
        if forma not in base and forma not in junto: erros.append("FRK_PT: %s não é %s de %s na pessoa %d (%s)" % (forma, modo, inf, pes, fr_))
        sep = bool(junto)
        if sep and forma in base and (cel[0].split(" ")[1] not in pal): erros.append("FRK_PT: partícula do separável fora da oração: " + fr_)
        if con and pal[0] != con: erros.append("FRK_PT: a oração não começa pelo conector %s (%s)" % (con, fr_))
        if not con and pal[0] in ("dass", "ob", "damit", "weil", "wenn"): erros.append("FRK_PT: oração com conector não marcado (%s)" % fr_)
        it = {"t": forma, "inf": inf, "modo": modo, "pes": pes, "or": ora, "con": con, "junto": forma in junto and forma not in base, "sep": sep, "part": cel[0].split(" ")[1] if sep and forma in base else None}
        if comp:
            tp, part, vp = comp; vv = TV10.get(vp)
            if tp != "perf" or not vv or part not in vv["part2"] or part not in pal: erros.append("FRK_PT: particípio não conferido: %s (%s)" % (part, fr_))
            elif inf not in vv["aux"]: erros.append("FRK_PT: o dicionário não dá %s como auxiliar de %s (%s)" % (inf, vp, fr_))
            it["comp"] = {"tipo": tp, "part": part, "verbo": vp}
        formas.append(it)
    it = {"f": fr_, "tipo": tipo_, "formas": formas, "pt": pt_, "fonte": ("Wikipedia (en): " + fonte_[3:].replace("_", " ")) if fonte_.startswith("wp:") else "Wiktionary (en): " + fonte_[3:], "url": url_}
    if en_ and not x_.get("en"): it["en"] = en_
    if x_.get("en"): it["en"] = x_["en"]
    if x_.get("intro"):
        vi = TV10.get(x_["intro"]); it["intro"] = x_["intro"]
        todas = set(sum([c for t_ in ("pres", "pret") for c in vi[t_]], [])) | set(vi["part2"]) | {x_["intro"]} if vi else set()
        if not vi or not any(all(p_ in re.findall(r"[\wÄÖÜäöüß-]+", fr_) for p_ in c.split(" ")) for c in todas): erros.append("FRK_PT: verbo de dizer fora da frase: %s (%s)" % (x_["intro"], fr_))
    FRK.append(it)
def _lit(pag, txt, nome):
    ach = [l for l in CW["paginas"][pag] if txt in l]
    if not ach: erros.append("DG20: trecho fora da página (%s): %s" % (nome, txt)); return None
    return {"valor": txt, "trecho": ach[0][:600], "url": WP + pag}
KJ_TEMPOS = [dict(_lit("Subjunctive_mood", a, "tempos") or {}, tempo=t_, en=e_, pt=p_) for a, t_, e_, p_ in [["er sei da gewesen", "perf", "he has [apparently] been there", "(dizem que) ele esteve lá"], ["er werde da sein", "fut", "he will be there", "(dizem que) ele estará lá"]]]
for a, e_ in [["er sei da gewesen", "'he has [apparently] been there'"], ["er werde da sein", "'he will be there'"]]:
    if not any(a + " " + e_ in l for l in CW["paginas"]["Subjunctive_mood"]): erros.append("DG20: glosa do tempo fora da página: " + a)
KJ_PAR = {"direta": _lit("Subjunctive_mood", "Er sagte: \"Ich war da.\"", "par"), "indireta": _lit("Subjunctive_mood", "Er sagte, er sei da gewesen.", "par")}
KJ_PLUS = {"de": _lit("Indirect_speech", "Er sagte, das Fußballspiel habe gestern nicht stattfinden können, weil ein Gewitter den Platz überschwemmt gehabt habe.", "plus"),
           "en": _lit("Indirect_speech", "He said, the football match could not [lit. has not been able to] take place yesterday, because a thunderstorm had flooded [lit. has had flooded] the field.", "plus")}
KJ_LONGO = {"de": _lit("Indirect_speech", "Hans gibt an, dass er täglich Sport treibe. Er habe zuerst mit Dauerlauf begonnen. Mittlerweile ziehe er aber den Mannschaftssport vor.", "longo"),
            "en": _lit("Indirect_speech", "Hans states he practices sport daily. At first he began with jogging, but now he prefers team sports.", "longo")}
KJ_EX = [dict(_lit("Indirect_speech", a, "ex") or {}, pt=p_) for a, p_ in [["ich zog → ich zöge", "eu puxei → (que) eu puxasse"], ["ich stand, older ich stund → ich stünde", "eu fiquei de pé (forma antiga: stund) → (que) eu ficasse"], ["ich würde machen", "eu faria"], ["\"du seist\" for \"du seiest\"", "du seist no lugar de du seiest"]]]
# terminações do Konjunktiv I, como a fonte as escreve
_tm = re.search(r"by adding (-e, -est, -e, -en, -et, -en) to the stem of the infinitive", D["notas"]["kj_forma"]["valor"])
if not _tm: erros.append("DG20: terminações do Konjunktiv I não achadas na frase da fonte")
KJ_FINS = [x.strip().lstrip("-") for x in _tm.group(1).split(",")] if _tm else []
conf.append(("DG20: seis terminações do Konjunktiv I na frase da fonte", KJ_FINS == ["e", "est", "e", "en", "et", "en"]))
# linha "Konjunktiv I" dos 11 verbos-modelo da Wikipedia × tabela do dicionário (forma por forma; a página escreve duas formas com barra ou com parênteses)
KJ_MOD = {}; kj_cruz = [0, 0, []]
for w, m_ in D["verbos"]["modelos"].items():
    l_ = m_["linhas"].get("sub1")
    if not l_ or w not in TV10: erros.append("DG20: verbo-modelo sem linha Konjunktiv I ou fora do banco: " + w); continue
    KJ_MOD[w] = {"celulas": l_["celulas"], "trecho": l_["trecho"], "url": l_["url"]}
    for i_, c_ in enumerate(l_["celulas"]):
        alts = set()
        for a_ in c_.split("/"):
            a_ = a_.strip(); alts.add(re.sub(r"\(\w+\)", "", a_)); alts.add(re.sub(r"[()]", "", a_))
        kj_cruz[1] += 1
        if alts & set(TV10[w]["sub1"][i_]): kj_cruz[0] += 1
        else: kj_cruz[2].append("%s %d: %s × %s" % (w, i_, c_, "/".join(TV10[w]["sub1"][i_])))
# expressões fixas com Konjunktiv I: a definição vem do verbete; cada forma é conferida na tabela do verbo
EXPR_PT = [["Gott sei Dank", "Adverb", "fortunately; luckily", [["sei", "sein", 2]], "graças a Deus, felizmente"], ["Gott sei Dank", "Interjection", "thank goodness; thank God", [["sei", "sein", 2]], "graças a Deus!"],
           ["es sei denn", "Conjunction", "unless", [["sei", "sein", 2]], "a não ser que"], ["wie dem auch sei", "Phrase", "be that as it may", [["sei", "sein", 2]], "seja como for"]]
KJ_EXPR = []
for nome, cl_, def_, fs_, pt_ in EXPR_PT:
    p_ = D["palavras"].get(nome); e_ = next((e for e in (p_["entradas"] if p_ else []) if e["classe"] == cl_ and any(def_ in d for d in e["defs"])), None)
    if not e_: erros.append("EXPR_PT: definição não achada no verbete: %s (%s)" % (nome, def_)); continue
    for forma, inf, pes in fs_:
        if forma not in nome.split(" ") or forma not in TV10[inf]["sub1"][pes]: erros.append("EXPR_PT: %s não é Konjunktiv I de %s em %s" % (forma, inf, nome))
    KJ_EXPR.append({"w": nome, "classe": cl_, "def": next(d for d in e_["defs"] if def_ in d), "formas": [{"t": a, "inf": b, "pes": c} for a, b, c in fs_], "pt": pt_, "url": WT + nome.replace(" ", "_"), "ex": [x[0] for x in e_["exemplos"]][:1]})
_dsei = next((e for e in D["palavras"]["sei"]["entradas"] if e["classe"] == "Verb"), None)
KJ_SEI = _dsei["defs"][:3] if _dsei else []
conf.append(("DG20: o verbete sei diz 'subjunctive I of sein'", any("third-person singular subjunctive I of sein" in d for d in KJ_SEI)))
conf.append(("DG20: frases conferidas", len(FRK) == len(FRK_PT)))
KONJ1 = {"frases": FRK, "tempos": KJ_TEMPOS, "par": KJ_PAR, "plus": KJ_PLUS, "longo": KJ_LONGO, "ex": KJ_EX, "fins": KJ_FINS, "modelos": KJ_MOD, "cruz": {"ok": kj_cruz[0], "n": kj_cruz[1], "fora": kj_cruz[2]},
         "expr": KJ_EXPR, "sei": KJ_SEI, "urls": {"Subjunctive_mood": WP + "Subjunctive_mood", "Indirect_speech": WP + "Indirect_speech"}}

# ================= DG21: numerais, horas e datas =================
# Fontes: a caixa "German numbers" de cada verbete de numeral do Wiktionary (cardinal, ordinal, -mal, -fach, fração), uma frase da
# Wikipedia "German grammar" (unidade antes da dezena) e a seção "Austria, Germany, Switzerland" de "Date and time notation in Europe"
# (data em algarismos, abreviações de dias e meses, tabela das horas). A Wikipedia em inglês não tem página de numerais alemães.
NUM_PT = [[0, "null"], [1, "eins"], [2, "zwei"], [3, "drei"], [4, "vier"], [5, "fünf"], [6, "sechs"], [7, "sieben"], [8, "acht"], [9, "neun"], [10, "zehn"], [11, "elf"], [12, "zwölf"],
          [13, "dreizehn"], [14, "vierzehn"], [15, "fünfzehn"], [16, "sechzehn"], [17, "siebzehn"], [18, "achtzehn"], [19, "neunzehn"], [20, "zwanzig"], [21, "einundzwanzig"], [22, "zweiundzwanzig"],
          [30, "dreißig"], [40, "vierzig"], [50, "fünfzig"], [60, "sechzig"], [70, "siebzig"], [80, "achtzig"], [90, "neunzig"], [100, "hundert"], [1000, "tausend"], [1000000, "Million"], [1000000000, "Milliarde"]]
NM_EN = {1000000: "million", 1000000000: "billion"}
def _cx(c, rot): return c.get(rot) or c.get(rot + " (Germany, Austria)") or ""
NM_CARD = []; NM_EIN = None
for n_, w in NUM_PT:
    p_ = D["palavras"].get(w); cx_ = (p_ or {}).get("numbox")
    if not p_ or not cx_: erros.append("NUM_PT: verbete sem a caixa 'German numbers': " + w); continue
    e_ = next((e for e in p_["entradas"] if any("(cardinal number)" in d for d in e["defs"])), None)
    if not e_: erros.append("NUM_PT: %s sem definição '(cardinal number)'" % w); continue
    c_ = cx_["campos"]; card = [re.sub(r"^\(before a noun\) ", "", x.strip()) for x in _cx(c_, "Cardinal").split(", ")]
    if n_ == 1:
        if "(before a noun) ein" not in _cx(c_, "Cardinal"): erros.append("NUM_PT: a caixa de eins não traz 'ein' antes de substantivo")
        NM_EIN = "ein"; card = ["eins"]
    if n_ >= 1000000: card = [re.sub(r"^eine ", "", x) for x in card]
    if card[0] != w: erros.append("NUM_PT: a caixa de %s dá outro cardinal: %s" % (w, card))
    ab_ = c_.get("Ordinal abbreviation", "")
    if ab_ and re.sub(r"[. ]", "", ab_.split(",")[0]) != str(n_): erros.append("NUM_PT: %s não vale %d na caixa (%s)" % (w, n_, ab_))
    if not ab_ and NM_EN.get(n_, "?") not in " ".join(e_["defs"]): erros.append("NUM_PT: %s sem valor conferido" % w)
    d_ = next(d for d in e_["defs"] if "(cardinal number)" in d)
    if n_ < 1000000 and not ab_: erros.append("NUM_PT: %s sem abreviação do ordinal" % w)
    x = {"n": n_, "w": w, "alt": card[1:], "ord": _cx(c_, "Ordinal"), "seq": _cx(c_, "Sequence adverb"), "adv": _cx(c_, "Adverbial"), "mult": _cx(c_, "Multiplier"), "frac": _cx(c_, "Fractional"), "en": d_[:70], "cl": CL_PT.get(e_["classe"], e_["classe"]), "url": WT + w}
    if e_["generos"]: x["g"] = G_PT[e_["generos"][0]]
    if p_["pronuncia"]: x["ipa"] = re.match(r"^(/[^/]+/|\[[^\]]+\]|.*)", p_["pronuncia"][0]["valores"][0]).group(1)
    if not x["ord"]: erros.append("NUM_PT: %s sem ordinal na caixa" % w)
    NM_CARD.append(x)
NMW = {x["n"]: x for x in NM_CARD}
# os verbetes dos ordinais confirmam a caixa do cardinal
NM_ORDV = {}
for w in ["erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte", "zehnte", "zwanzigste"]:
    p_ = D["palavras"].get(w); e_ = next((e for e in (p_ or {"entradas": []})["entradas"] if any("(ordinal number)" in d for d in e["defs"])), None)
    n_ = next((x["n"] for x in NM_CARD if x["ord"] == w), None)
    if not e_ or n_ is None: erros.append("DG21: ordinal sem verbete ou sem cardinal que aponte para ele: " + w); continue
    if _cx(p_.get("numbox", {"campos": {}})["campos"], "Ordinal") != w: erros.append("DG21: a caixa do verbete %s não o dá como ordinal" % w)
    NM_ORDV[w] = {"n": n_, "en": next(d for d in e_["defs"] if "(ordinal number)" in d)[:60]}
conf.append(("DG21: 34 numerais com caixa e 11 ordinais com verbete", len(NM_CARD) == 34 and len(NM_ORDV) == 11))

# a regra de escrita de 0 a 99 (a mesma do site, em assets/sims/alemao/numeros.js): caixa até 20 e nas dezenas; unidade + und + dezena, com "ein"
def nm_nome(n, antes=False):
    if n in NMW and n <= 20 or (n in NMW and n % 10 == 0 and n < 100): return NM_EIN if (n == 1 and antes) else NMW[n]["w"]
    u, d = n % 10, n - n % 10
    return (NM_EIN if u == 1 else NMW[u]["w"]) + "und" + NMW[d]["w"]
def nm_h12(h): return nm_nome(h % 12 or 12)
def nm_h24(h, m): return nm_nome(h, True) + " Uhr" + (" " + nm_nome(m) if m else "")
def nm_rel(h, m):
    a, b = nm_h12(h), nm_h12(h + 1)
    return {0: [a + " Uhr", a, "um " + a], 5: ["fünf nach " + a], 10: ["zehn nach " + a], 15: ["viertel nach " + a], 20: ["zwanzig nach " + a, "zehn vor halb " + b], 25: ["fünf vor halb " + b], 30: ["halb " + b],
            35: ["fünf nach halb " + b], 40: ["zwanzig vor " + b, "zehn nach halb " + b], 45: ["viertel vor " + b], 50: ["zehn vor " + b], 55: ["fünf vor " + b]}.get(m, [])
def nm_abs(h, m): b = nm_h12(h + 1); return {15: "viertel " + b, 30: "halb " + b, 45: "dreiviertel " + b}.get(m)
def _alts(cel_):
    r = []
    for p in re.findall(r'"([^"]+)"', cel_):
        if "Uhr/" in p: r += p.split("/")
        elif "/" in p:
            tk = p.split(" "); k = next(i for i, t in enumerate(tk) if "/" in t)
            r += [" ".join(tk[:k] + [a] + tk[k + 1:]) for a in tk[k].split("/")]
        else: r.append(p)
    return r
NM_HORAS = []
for l_ in D["numerais"]["horas"]:
    h_, m_ = [int(v) for v in l_["hora"].split(":")]
    x = {"h": l_["hora"], "abs": _alts(l_["abs"]), "rel": _alts(l_["rel"]), "h24": _alts(l_["h24"]), "en": {k: re.findall(r"\(([^)]+)\)", l_[k]) for k in ("abs", "rel", "h24")}}
    if not x["h24"] or x["h24"][0] != nm_h24(h_, m_): erros.append("DG21: a regra das 24 horas não dá a linha %s: %s × %s" % (l_["hora"], nm_h24(h_, m_), x["h24"]))
    if not nm_rel(h_, m_) or any(v not in x["rel"] for v in nm_rel(h_, m_)): erros.append("DG21: a regra relativa não bate com a linha %s: %s × %s" % (l_["hora"], nm_rel(h_, m_), x["rel"]))
    if m_ in (15, 30, 45) and nm_abs(h_, m_) not in x["abs"]: erros.append("DG21: a forma absoluta não bate na linha " + l_["hora"])
    if m_ not in (0, 15, 30, 45) and x["abs"]: erros.append("DG21: forma absoluta inesperada na linha " + l_["hora"])
    NM_HORAS.append(x)
conf.append(("DG21: 13 linhas da tabela das horas refeitas pelas regras", len(NM_HORAS) == 13))
_rd = re.search(r'"Es ist jetzt ([a-zäöüß ]+ Uhr [a-zäöüß]+); ([a-zäöüß]+ Minuten vor [a-zäöüß]+)"', NOTAS.get("nm_radio", ""))
if not _rd or _rd.group(1) != nm_h24(14, 51): erros.append("DG21: a frase do rádio não dá 'vierzehn Uhr einundfünfzig'")
NM_RADIO = {"h": "14:51", "h24": _rd.group(1), "rel": _rd.group(2), "frase": "Es ist jetzt %s; %s" % (_rd.group(1), _rd.group(2))} if _rd else None
# compostos que as fontes escrevem (para medir a regra de 21 a 99)
NM_COMP = [[21, "einundzwanzig", "caixa do verbete"], [22, "zweiundzwanzig", "caixa do verbete"]]
for x in NM_HORAS:
    u_ = x["h24"][0].split(" ")[-1]; m_ = int(x["h"].split(":")[1])
    if m_ > 20 and m_ % 10: NM_COMP.append([m_, u_, "tabela das horas (%s)" % x["h"]])
if NM_RADIO: NM_COMP.append([51, NM_RADIO["h24"].split(" ")[-1], "frase do rádio"])
if "einundzwanzig" not in NOTAS.get("nm_unid", ""): erros.append("DG21: a frase da German grammar não traz einundzwanzig")
conf.append(("DG21: sete compostos das fontes refeitos pela regra", len(NM_COMP) == 7 and all(nm_nome(n) == w for n, w, _ in NM_COMP)))
_dts = re.findall(r'"(\d[\d.]+)"', NOTAS.get("nm_data", ""))
conf.append(("DG21: as duas datas de exemplo da fonte", _dts == ["15.04.1974", "15.4.74"]))

# dias e meses: verbetes do dicionário; abreviações na frase da Wikipedia, na ordem
DIAS_PT = [["Montag", "Monday", "segunda-feira"], ["Dienstag", "Tuesday", "terça-feira"], ["Mittwoch", "Wednesday", "quarta-feira"], ["Donnerstag", "Thursday", "quinta-feira"], ["Freitag", "Friday", "sexta-feira"], ["Samstag", "Saturday", "sábado"], ["Sonntag", "Sunday", "domingo"]]
MESES_PT = [["Januar", "January", "janeiro"], ["Februar", "February", "fevereiro"], ["März", "March", "março"], ["April", "April", "abril"], ["Mai", "May", "maio"], ["Juni", "June", "junho"], ["Juli", "July", "julho"], ["August", "August", "agosto"],
            ["September", "September", "setembro"], ["Oktober", "October", "outubro"], ["November", "November", "novembro"], ["Dezember", "December", "dezembro"]]
_ab = re.findall(r"\(([A-Z][a-z]+(?:, [A-Z][a-z]+)+)\)", NOTAS.get("nm_abrev", ""))
_ab = [a.split(", ") for a in _ab]
if [len(a) for a in _ab] != [7, 12]: erros.append("DG21: abreviações de dias e meses não achadas na frase da fonte: %s" % _ab); _ab = [[""] * 7, [""] * 12]
def nm_cal(lista, abrs, nome):
    r = []
    for (w, en_, pt_), ab in zip(lista, abrs):
        p_ = D["palavras"].get(w); e_ = next((e for e in (p_ or {"entradas": []})["entradas"] if e["classe"] == "Noun" and palavra_en(e["defs"], en_)), None)
        if not e_ or not e_["generos"]: erros.append("%s: %s sem verbete de substantivo com '%s'" % (nome, w, en_)); continue
        if ab[0] != w[0]: erros.append("%s: a abreviação %s não é de %s" % (nome, ab, w))
        r.append({"w": w, "abr": ab, "g": G_PT[e_["generos"][0]], "gen": e_["genitivo"], "pl": e_["plural"], "en": en_, "pt": pt_, "ipa": p_["pronuncia"][0]["valores"][0] if p_["pronuncia"] else "", "url": WT + w})
    return r
NM_DIAS = nm_cal(DIAS_PT, _ab[0], "DIAS_PT"); NM_MESES = nm_cal(MESES_PT, _ab[1], "MESES_PT")
conf.append(("DG21: 7 dias e 12 meses com verbete e abreviação", len(NM_DIAS) == 7 and len(NM_MESES) == 12))
TEMPO_PT = [["Uhr", "Noun", "o'clock", "hora do relógio (vier Uhr = quatro horas); relógio"], ["Stunde", "Noun", "hour", "hora (duração de 60 minutos)"], ["Minute", "Noun", "minute", "minuto"], ["Sekunde", "Noun", "second", "segundo"],
            ["Tag", "Noun", "day", "dia"], ["Woche", "Noun", "week", "semana"], ["Monat", "Noun", "month", "mês"], ["Jahr", "Noun", "year", "ano"], ["Datum", "Noun", "date", "data"], ["Viertel", "Noun", "quarter", "quarto (a quarta parte)"],
            ["heute", "Adverb", "today", "hoje"], ["morgen", "Adverb", "tomorrow", "amanhã"], ["gestern", "Adverb", "yesterday", "ontem"], ["halb", "Adverb", "half-hour before", "meia hora antes de (halb zwei = uma e meia)"], ["wann", "Adverb", "when", "quando"]]
NM_TEMPO = []
for w, cl, en_, pt_ in TEMPO_PT:
    p_ = D["palavras"].get(w); e_ = next((e for e in (p_ or {"entradas": []})["entradas"] if e["classe"] == cl and any(en_ in d for d in e["defs"])), None)
    if not e_: erros.append("TEMPO_PT: %s sem entrada %s com '%s'" % (w, cl, en_)); continue
    x = {"w": w, "cl": CL_PT[cl], "en": next(d for d in e_["defs"] if en_ in d)[:110], "pt": pt_, "url": WT + w}
    if e_["generos"]: x["g"] = G_PT[e_["generos"][0]]
    if e_["plural"]: x["pl"] = e_["plural"]
    NM_TEMPO.append(x)

# frases das fontes (exemplos dos verbetes), com cada número, hora, dia, mês e ordinal marcado e conferido
# [frase, verbete, [[trecho, tipo, valor]], tradução]   tipo: n cardinal (valor = número) · h hora por extenso ("H:MM") · hd hora em algarismos ("H:MM")
#   d dia da semana · ms mês · o ordinal (valor = número) · t advérbio de tempo
FRZ_PT = [
    ["Es ist vier Uhr.", "Uhr", [["vier Uhr", "h", "4:00"]], "São quatro horas."],
    ["Es ist vier Uhr zwölf.", "Uhr", [["vier Uhr zwölf", "h", "4:12"]], "São quatro e doze."],
    ["Wir treffen uns um halb zwei.", "halb", [["halb zwei", "h", "1:30"]], "Nós nos encontramos à uma e meia."],
    ["Es ist eins.", "eins", [["eins", "h", "1:00"]], "É uma hora."],
    ["Viertel nach sechs", "nach", [["Viertel nach sechs", "h", "6:15"]], "seis e quinze"],
    ["Ihr Zug fährt um fünf Uhr ab.", "abfahren", [["fünf Uhr", "h", "5:00"]], "O trem dela parte às cinco horas."],
    ["Ich war um sechs Uhr auf.", "auf", [["sechs Uhr", "h", "6:00"]], "Às seis horas eu já estava de pé."],
    ["Um acht Uhr reisen wir ab", "um", [["acht Uhr", "h", "8:00"]], "Às oito horas nós partimos."],
    ["Meine Tochter ist bis zwei Uhr in der Schule.", "bis", [["zwei Uhr", "h", "2:00"]], "Minha filha fica na escola até as duas horas."],
    ["Die Sitzung geht bis ein Uhr.", "gehen", [["ein Uhr", "h", "1:00"]], "A sessão vai até a uma hora."],
    ["Es ist acht Uhr durch.", "durch", [["acht Uhr", "h", "8:00"]], "Já passa das oito horas."],
    ["kurz vor fünf Uhr", "kurz", [["fünf Uhr", "h", "5:00"]], "pouco antes das cinco horas"],
    ["Er verließ das Haus um 7 Uhr.", "verlassen", [["7 Uhr", "hd", "7:00"]], "Ele saiu de casa às 7 horas."],
    ["Das Geschäft schließt um 18.00 Uhr.", "schließen", [["18.00 Uhr", "hd", "18:00"]], "A loja fecha às 18 horas."],
    ["Es ist 15 Uhr.", "sein", [["15 Uhr", "hd", "15:00"]], "São 15 horas."],
    ["Kannst du es um 9 Uhr schaffen?", "schaffen", [["9 Uhr", "hd", "9:00"]], "Você consegue chegar às 9 horas?"],
    ["Heute ist Montag", "heute", [["Heute", "t", None], ["Montag", "d", None]], "Hoje é segunda-feira"],
    ["Es ist Freitag.", "sein", [["Freitag", "d", None]], "É sexta-feira."],
    ["Es ist April.", "sein", [["April", "ms", None]], "É abril."],
    ["Es ist der 30. (dreißigste) April.", "sein", [["dreißigste", "o", 30], ["April", "ms", None]], "É dia 30 (trigésimo) de abril."],
    ["Der Wettbewerb findet am Mittwoch statt.", "stattfinden", [["Mittwoch", "d", None]], "A competição acontece na quarta-feira."],
    ["Wir fahren am Sonntag zum Kaffee zur Oma.", "Kaffee", [["Sonntag", "d", None]], "No domingo vamos tomar café na casa da vovó."],
    ["Der CEO erklärte am Freitag seinen Rücktritt.", "erklären", [["Freitag", "d", None]], "O CEO anunciou a renúncia na sexta-feira."],
    ["Müssen wir am Sonntag wieder die Uhren stellen?", "stellen", [["Sonntag", "d", None]], "Temos de acertar os relógios de novo no domingo?"],
    ["Ich war von Montag bis Freitag krank.", "bis", [["Montag", "d", None], ["Freitag", "d", None]], "Fiquei doente de segunda a sexta-feira."],
    ["Die Aufgabe muss bis Donnerstag fertig sein.", "bis", [["Donnerstag", "d", None]], "A tarefa tem de estar pronta até quinta-feira."],
    ["Neujahr fällt dieses Jahr auf einen Montag.", "fallen", [["Montag", "d", None]], "O Ano-Novo cai numa segunda-feira este ano."],
    ["Er will einkaufen gehen. Dabei ist heute Sonntag.", "dabei", [["heute", "t", None], ["Sonntag", "d", None]], "Ele quer ir às compras. Só que hoje é domingo."],
    ["Diese Spielzeuge verkaufen sich im Dezember gut.", "verkaufen", [["Dezember", "ms", None]], "Estes brinquedos vendem bem em dezembro."],
    ["Mein Vater erklärt mir jeden Sonntag unsere neun Planeten.", "Planet", [["Sonntag", "d", None], ["neun", "n", 9]], "Meu pai me explica todo domingo os nossos nove planetas."],
    ["Mein Bruder hat zwei Katzen.", "Bruder", [["zwei", "n", 2]], "Meu irmão tem dois gatos."],
    ["Ein Dreieck hat drei Seiten.", "Seite", [["drei", "n", 3]], "Um triângulo tem três lados."],
    ["Ein Würfel hat sechs identische Seiten.", "Seite", [["sechs", "n", 6]], "Um cubo tem seis faces idênticas."],
    ["Der Film dauert drei Stunden.", "Stunde", [["drei", "n", 3]], "O filme dura três horas."],
    ["Ich habe nur noch fünf Euro in meinem Portmonee.", "Euro", [["fünf", "n", 5]], "Só me restam cinco euros na carteira."],
    ["Ein Tisch für zwei Personen, bitte!", "Person", [["zwei", "n", 2]], "Uma mesa para duas pessoas, por favor!"],
    ["Er ist noch unter dreißig Jahre alt.", "dreißig", [["dreißig", "n", 30]], "Ele ainda tem menos de trinta anos."],
    ["Ich wohne seit gut zwanzig Jahren in Berlin.", "gut", [["zwanzig", "n", 20]], "Moro em Berlim há uns bons vinte anos."],
    ["Eichen können über tausend Jahre alt werden.", "Eiche", [["tausend", "n", 1000]], "Carvalhos podem passar dos mil anos de idade."],
    ["Er hat mit fünf Jahren lesen gelernt.", "mit", [["fünf", "n", 5]], "Ele aprendeu a ler com cinco anos."],
    ["Das ist schon zwei Jahre aus.", "aus", [["zwei", "n", 2]], "Isso já faz dois anos."],
    ["vor drei Tagen", "vor", [["drei", "n", 3]], "há três dias"],
    ["bis zehn zählen", "zählen", [["zehn", "n", 10]], "contar até dez"],
    ["Sieben plus fünf macht zwölf.", "machen", [["Sieben", "n", 7], ["fünf", "n", 5], ["zwölf", "n", 12]], "Sete mais cinco dá doze."],
    ["Null mal null ist null.", "null", [["Null", "n", 0], ["null", "n", 0], ["null", "n", 0]], "Zero vezes zero é zero."],
    ["Zwei ist größer als eins.", "als", [["Zwei", "n", 2], ["eins", "n", 1]], "Dois é maior que um."],
    ["eins plus zwei", "eins", [["eins", "n", 1], ["zwei", "n", 2]], "um mais dois"],
    ["fünf hoch vier", "hoch", [["fünf", "n", 5], ["vier", "n", 4]], "cinco elevado a quatro"],
    ["Meine Schwester kommt morgen.", "Schwester", [["morgen", "t", None]], "Minha irmã vem amanhã."],
    ["Wir treffen uns morgen.", "treffen", [["morgen", "t", None]], "Nós nos encontramos amanhã."],
    ["Gestern habe ich zwei Euro gefunden.", "Euro", [["Gestern", "t", None], ["zwei", "n", 2]], "Ontem achei dois euros."],
    ["jede zweite Woche", "Woche", [["zweite", "o", 2]], "uma semana sim, outra não (cada segunda semana)"],
    ["Das erste Getränk geht aufs Haus.", "auf", [["erste", "o", 1]], "A primeira bebida é por conta da casa."],
    ["Frau Lehrerin! Die zweite Aufgabe verstehe ich nicht.", "Aufgabe", [["zweite", "o", 2]], "Professora! A segunda tarefa eu não entendo."],
]
def fonte21(frase, verbete):
    p = D["palavras"].get(verbete)
    for e in (p["entradas"] if p else []):
        for x in e["exemplos"] + [y for d_, xs in e.get("defs_ex", []) for y in xs]:
            if x[0] == frase or re.sub(r"\s*\((?:Audio:\(file\)|file)\)$", "", x[0]) == frase: return x[1] or ""
    return None
NM_T = {x["w"] for x in NM_TEMPO if x["cl"] == CL_PT["Adverb"]} - {"halb", "wann"}
def nm_hora_ok(tr, val):
    h, m = [int(v) for v in val.split(":")]
    ac = {nm_h24(h, m)} | set(nm_rel(h, m)) | ({nm_abs(h, m)} if nm_abs(h, m) else set())
    return tr[0].lower() + tr[1:] in ac
NM_FR = []
for fr, vb, ms, pt_ in FRZ_PT:
    en_ = fonte21(fr, vb)
    if en_ is None: erros.append("FRZ_PT: frase fora dos exemplos do verbete %s: %s" % (vb, fr)); continue
    pos = 0; mk = []; bom = True
    for tr, tp, val in ms:
        m_ = re.search(r"(?<![\wäöüÄÖÜß])%s(?![\wäöüÄÖÜß])" % re.escape(tr), fr[pos:])
        if not m_: erros.append("FRZ_PT: trecho '%s' não achado (na ordem) em: %s" % (tr, fr)); bom = False; break
        a = pos + m_.start(); pos = pos + m_.end(); okk = False
        if tp == "n": okk = val in NMW and tr.lower() in [NMW[val]["w"].lower()] + [v.lower() for v in NMW[val]["alt"]]
        elif tp == "h": okk = nm_hora_ok(tr, val)
        elif tp == "hd": h_, m2 = val.split(":"); okk = bool(re.match(r"^%s(?:[.:]%s)? Uhr$" % (h_, m2), tr)) and (m2 == "00" or "." in tr or ":" in tr)
        elif tp == "d": okk = tr in [x["w"] for x in NM_DIAS]
        elif tp == "ms": okk = tr in [x["w"] for x in NM_MESES]
        elif tp == "o": okk = val in NMW and tr in [NMW[val]["ord"][:-1] + f for f in ("e", "en", "er", "es", "em")]
        elif tp == "t": okk = tr.lower() in NM_T
        if not okk: erros.append("FRZ_PT: marca errada [%s, %s, %s] em: %s" % (tr, tp, val, fr)); bom = False; break
        mk.append({"t": tr, "a": a, "tipo": tp, "v": val})
    if bom: NM_FR.append({"f": fr, "m": mk, "pt": pt_, "en": en_, "fonte": "Wiktionary (en): " + vb, "url": WT + vb})
conf.append(("DG21: frases conferidas", len(NM_FR) == len(FRZ_PT)))
NUMS = {"card": NM_CARD, "ein": NM_EIN, "ordv": NM_ORDV, "dias": NM_DIAS, "meses": NM_MESES, "tempo": NM_TEMPO, "horas": NM_HORAS, "radio": NM_RADIO, "comp": NM_COMP, "datas": _dts, "frases": NM_FR,
        "urls": {"data": D["numerais"]["horas"][0]["url"] if D["numerais"]["horas"] else "", "gram": WP + "German_grammar"}}


# ================= ABA LEITURA (DL01 a DL08) =================
# Fontes à parte, em tools/alemao/dadosDL.json (monta-leitura.py): frases do Tatoeba (licença e autor em cada frase), o apêndice de falsos
# amigos do Wiktionary e um conto dos irmãos Grimm (1857) com a tradução inglesa de Margaret Hunt (1884). Os verbetes continuam em dadosD.json.
DL = json.load(open(os.path.join(R, "dadosDL.json"), encoding="utf-8"))

# ---- palavrinhas sem tabela: [palavra, classes aceitas, palavra em inglês que tem de estar numa definição, tradução] ----
MI_PT = [
 ["nicht", ["Adverb", "Particle"], "not", "não"], ["wie", ["Adverb", "Conjunction"], "how", "como"], ["gern", ["Adverb"], "gladly", "com gosto (gern + verbo: gostar de)"], ["gerne", ["Adverb"], "gern", "com gosto (o mesmo que gern)"],
 ["gerade", ["Adverb"], "now", "agora mesmo, neste momento"], ["jetzt", ["Adverb"], "now", "agora"], ["immer", ["Adverb"], "always", "sempre"], ["weg", ["Adverb"], "away", "embora, fora"], ["so", ["Adverb"], "so", "assim; tão"], ["wieder", ["Adverb"], "again", "de novo"],
 ["viel", ["Adverb", "Determiner", "Pronoun", "Adjective"], "much", "muito"], ["nur", ["Adverb"], "only", "só, apenas"], ["noch", ["Adverb"], "still", "ainda"], ["sehr", ["Adverb"], "very", "muito (antes de adjetivo)"],
 ["dort", ["Adverb"], "there", "lá"], ["hier", ["Adverb"], "here", "aqui"], ["schon", ["Adverb"], "already", "já"], ["nie", ["Adverb"], "never", "nunca"], ["warum", ["Adverb"], "why", "por que"],
 ["früh", ["Adjective", "Adverb"], "early", "cedo"], ["fertig", ["Adjective"], "ready", "pronto"], ["nein", ["Adverb", "Interjection", "Particle"], "no", "não (resposta)"], ["ja", ["Adverb", "Interjection", "Particle"], "yes", "sim"],
 ["auch", ["Adverb"], "also", "também"], ["oft", ["Adverb"], "often", "muitas vezes"], ["zusammen", ["Adverb"], "together", "junto"], ["vielleicht", ["Adverb"], "perhaps", "talvez"], ["zuerst", ["Adverb"], "first", "primeiro"],
 ["beide", ["Determiner", "Pronoun", "Adjective"], "both", "ambos, os dois"], ["alle", ["Determiner", "Pronoun", "Adjective"], "all", "todos"],
 ["mehr", ["Adverb", "Determiner", "Pronoun"], "more", "mais"], ["bitte", ["Adverb", "Interjection", "Particle"], "please", "por favor"],
 ["danke", ["Interjection"], "thank", "obrigado"], ["genau", ["Adjective", "Adverb"], "exact", "exato; exatamente"], ["lange", ["Adverb"], "long", "por muito tempo"], ["wann", ["Adverb", "Conjunction"], "when", "quando (pergunta)"],
 ["spät", ["Adjective"], "late", "tarde"], ["langsam", ["Adjective"], "slow", "lento; devagar"], ["richtig", ["Adjective"], "correct", "certo, correto"], ["wichtig", ["Adjective"], "important", "importante"],
 ["möglich", ["Adjective"], "possible", "possível"], ["leicht", ["Adjective"], "easy", "fácil; leve"], ["schwer", ["Adjective"], "heavy", "pesado; difícil"], ["weit", ["Adjective"], "far", "longe; largo"],
 ["manchmal", ["Adverb"], "sometimes", "às vezes"], ["ungefähr", ["Adverb", "Adjective"], "approximately", "aproximadamente"], ["etwa", ["Adverb"], "approximately", "cerca de, aproximadamente"], ["sogar", ["Adverb"], "even", "até mesmo"],
 ["besonders", ["Adverb"], "especially", "especialmente"], ["wirklich", ["Adjective", "Adverb"], "really", "realmente; real"], ["leider", ["Adverb"], "unfortunately", "infelizmente"], ["endlich", ["Adverb", "Adjective"], "finally", "finalmente"],
 ["zurück", ["Adverb"], "back", "de volta"], ["nun", ["Adverb"], "now", "agora; pois bem"], ["ganz", ["Adjective", "Adverb"], "whole", "inteiro; totalmente"], ["fast", ["Adverb"], "almost", "quase"], ["kaum", ["Adverb"], "hardly", "mal, quase não"],
 ["mindestens", ["Adverb"], "at least", "no mínimo"], ["höchstens", ["Adverb"], "at most", "no máximo"], ["insgesamt", ["Adverb"], "altogether", "ao todo"], ["jeweils", ["Adverb"], "each", "em cada caso, respectivamente"],
 ["daher", ["Adverb"], "therefore", "por isso; de lá"], ["somit", ["Adverb"], "therefore", "portanto, assim"], ["folglich", ["Adverb"], "consequently", "logo, por conseguinte"], ["nämlich", ["Adverb"], "namely", "a saber; é que"],
 ["sowie", ["Conjunction"], "as well as", "bem como"],
]
MIUDAS = {}
for w, cls, en_, pt_ in MI_PT:
    p = D["palavras"].get(w)
    if not p: erros.append("Leitura, palavrinha sem verbete baixado: " + w); continue
    es = [e for e in p["entradas"] if e["classe"] in cls and palavra_en(e["defs"], en_)]
    if not es: erros.append("Leitura, palavrinha %s: nenhuma entrada %s com '%s' na definição (%s)" % (w, cls, en_, [(e["classe"], e["defs"][:3]) for e in p["entradas"]][:4])); continue
    MIUDAS[w] = {"cl": CL_PT[es[0]["classe"]], "pt": pt_, "en": next(d for d in es[0]["defs"] if palavra_en([d], en_))[:90], "url": p["url"]}


# ---- vocabulário de matemática (DL05) e de física (DL04): [palavra, classe, trecho em inglês que tem de estar numa definição, tradução, grupo] ----
# A tradução é do site; o grupo também. "rot" = o rótulo de domínio que a definição escolhida traz no dicionário (ou None).
VM_PT = [
 ["Zahl", "Noun", "number", "número", "números e operações"], ["Summe", "Noun", "sum", "soma", "números e operações"], ["Differenz", "Noun", "difference", "diferença", "números e operações"],
 ["Produkt", "Noun", "(mathematics) product", "produto", "números e operações"], ["Quotient", "Noun", "quotient", "quociente", "números e operações"], ["Bruch", "Noun", "(mathematics) fraction", "fração", "números e operações"],
 ["Zähler", "Noun", "numerator", "numerador", "números e operações"], ["Nenner", "Noun", "denominator", "denominador", "números e operações"], ["Potenz", "Noun", "power (maths)", "potência", "números e operações"],
 ["Wurzel", "Noun", "(mathematics) root", "raiz", "números e operações"], ["Logarithmus", "Noun", "logarithm", "logaritmo", "números e operações"], ["Primzahl", "Noun", "prime number", "número primo", "números e operações"],
 ["Teiler", "Noun", "divisor", "divisor", "números e operações"], ["Vielfaches", "Noun", "multiple", "múltiplo", "números e operações"], ["Wert", "Noun", "value", "valor", "números e operações"],
 ["Gleichung", "Noun", "equation", "equação", "álgebra e análise"], ["Ungleichung", "Noun", "inequality", "desigualdade, inequação", "álgebra e análise"], ["Funktion", "Noun", "function", "função", "álgebra e análise"],
 ["Variable", "Noun", "variable", "variável", "álgebra e análise"], ["Konstante", "Noun", "constant", "constante", "álgebra e análise"], ["Menge", "Noun", "(mathematics) set", "conjunto", "álgebra e análise"],
 ["Lösung", "Noun", "solution", "solução", "álgebra e análise"], ["Ableitung", "Noun", "(mathematics) derivative", "derivada", "álgebra e análise"], ["Integral", "Noun", "integral", "integral", "álgebra e análise"],
 ["Grenzwert", "Noun", "limit", "limite", "álgebra e análise"], ["Reihe", "Noun", "(mathematics) series", "série", "álgebra e análise"], ["Folge", "Noun", "sequence", "sequência", "álgebra e análise"],
 ["Vektor", "Noun", "vector", "vetor", "álgebra e análise"], ["Matrix", "Noun", "matrix", "matriz", "álgebra e análise"], ["Graph", "Noun", "graph", "grafo; gráfico", "álgebra e análise"],
 ["Wahrscheinlichkeit", "Noun", "probability", "probabilidade", "álgebra e análise"], ["Mittelwert", "Noun", "average", "média", "álgebra e análise"], ["Betrag", "Noun", "magnitude", "módulo (de um vetor); montante", "álgebra e análise"],
 ["Punkt", "Noun", "point", "ponto", "geometria"], ["Gerade", "Noun", "line", "reta", "geometria"], ["Strecke", "Noun", "line segment", "segmento de reta", "geometria"], ["Ebene", "Noun", "(mathematics) plane", "plano", "geometria"],
 ["Winkel", "Noun", "(geometry) angle", "ângulo", "geometria"], ["Dreieck", "Noun", "triangle", "triângulo", "geometria"], ["Viereck", "Noun", "quadrilateral", "quadrilátero", "geometria"], ["Quadrat", "Noun", "square", "quadrado", "geometria"],
 ["Rechteck", "Noun", "rectangle", "retângulo", "geometria"], ["Kreis", "Noun", "circle", "círculo", "geometria"], ["Kugel", "Noun", "(geometry) sphere", "esfera", "geometria"], ["Würfel", "Noun", "cube", "cubo; dado", "geometria"],
 ["Fläche", "Noun", "surface", "superfície", "geometria"], ["Flächeninhalt", "Noun", "area", "área", "geometria"], ["Umfang", "Noun", "perimeter", "perímetro", "geometria"], ["Volumen", "Noun", "volume", "volume", "geometria"],
 ["Länge", "Noun", "length", "comprimento", "geometria"], ["Breite", "Noun", "width", "largura", "geometria"], ["Höhe", "Noun", "height", "altura", "geometria"], ["Seite", "Noun", "side", "lado; página", "geometria"],
 ["Durchmesser", "Noun", "diameter", "diâmetro", "geometria"], ["Radius", "Noun", "radius (line segment)", "raio", "geometria"], ["Achse", "Noun", "axis", "eixo", "geometria"],
 ["Beweis", "Noun", "proof", "prova, demonstração", "demonstrar e resolver"], ["Satz", "Noun", "theorem", "teorema; frase", "demonstrar e resolver"], ["Aufgabe", "Noun", "exercise", "exercício, problema; tarefa", "demonstrar e resolver"],
 ["Formel", "Noun", "formula", "fórmula", "demonstrar e resolver"], ["Ergebnis", "Noun", "result", "resultado", "demonstrar e resolver"],
 ["rechnen", "Verb", "calculate", "calcular, fazer contas", "demonstrar e resolver"], ["addieren", "Verb", "to add", "somar", "demonstrar e resolver"], ["subtrahieren", "Verb", "subtract", "subtrair", "demonstrar e resolver"],
 ["multiplizieren", "Verb", "multiply", "multiplicar", "demonstrar e resolver"], ["dividieren", "Verb", "divide", "dividir", "demonstrar e resolver"], ["lösen", "Verb", "problem", "resolver; soltar", "demonstrar e resolver"],
 ["beweisen", "Verb", "prove", "provar, demonstrar", "demonstrar e resolver"], ["berechnen", "Verb", "calculate", "calcular", "demonstrar e resolver"], ["bestimmen", "Verb", "determine", "determinar", "demonstrar e resolver"],
 ["zeigen", "Verb", "show", "mostrar", "demonstrar e resolver"],
 ["gerade", "Adjective", "even", "par (número)", "adjetivos"], ["ungerade", "Adjective", "odd", "ímpar", "adjetivos"], ["gleich", "Adjective", "equal", "igual", "adjetivos"], ["parallel", "Adjective", "parallel", "paralelo", "adjetivos"],
 ["senkrecht", "Adjective", "perpendicular", "vertical; perpendicular", "adjetivos"],
]
VF_PT = [
 ["Kraft", "Noun", "(physics) force", "força", "mecânica"], ["Masse", "Noun", "mass", "massa", "mecânica"], ["Geschwindigkeit", "Noun", "velocity", "velocidade", "mecânica"], ["Beschleunigung", "Noun", "acceleration", "aceleração", "mecânica"],
 ["Energie", "Noun", "energy", "energia", "mecânica"], ["Arbeit", "Noun", "(physics) work", "trabalho", "mecânica"], ["Leistung", "Noun", "(physics) power", "potência", "mecânica"], ["Impuls", "Noun", "(physics) momentum", "quantidade de movimento", "mecânica"],
 ["Drehimpuls", "Noun", "angular momentum", "momento angular", "mecânica"], ["Druck", "Noun", "pressure", "pressão", "mecânica"], ["Dichte", "Noun", "density", "densidade", "mecânica"], ["Reibung", "Noun", "friction", "atrito", "mecânica"],
 ["Schwerkraft", "Noun", "gravity", "gravidade", "mecânica"], ["Gewicht", "Noun", "weight", "peso", "mecânica"], ["Bewegung", "Noun", "motion", "movimento", "mecânica"], ["Ruhe", "Noun", "rest", "repouso; calma", "mecânica"],
 ["Weg", "Noun", "path", "caminho, percurso", "mecânica"], ["Körper", "Noun", "(physics) body", "corpo", "mecânica"], ["Feder", "Noun", "spring", "mola; pena", "mecânica"], ["Pendel", "Noun", "pendulum", "pêndulo", "mecânica"],
 ["Stoß", "Noun", "push", "empurrão, batida", "mecânica"], ["Gleichgewicht", "Noun", "equilibrium", "equilíbrio", "mecânica"], ["Trägheit", "Noun", "inertia", "inércia", "mecânica"], ["Drehmoment", "Noun", "torque", "torque", "mecânica"],
 ["Auftrieb", "Noun", "buoyancy", "empuxo; sustentação", "mecânica"],
 ["Temperatur", "Noun", "temperature", "temperatura", "calor e matéria"], ["Wärme", "Noun", "(physics) heat", "calor", "calor e matéria"], ["Gas", "Noun", "gas", "gás", "calor e matéria"], ["Flüssigkeit", "Noun", "liquid", "líquido", "calor e matéria"],
 ["Festkörper", "Noun", "solid", "sólido", "calor e matéria"], ["Teilchen", "Noun", "(physics) particle", "partícula", "calor e matéria"], ["Atom", "Noun", "atom", "átomo", "calor e matéria"], ["Elektron", "Noun", "electron", "elétron", "calor e matéria"],
 ["Kern", "Noun", "chemistry) nucleus", "núcleo", "calor e matéria"], ["Strahlung", "Noun", "radiation", "radiação", "calor e matéria"], ["Quant", "Noun", "quantum", "quantum", "calor e matéria"], ["Molekül", "Noun", "molecule", "molécula", "calor e matéria"],
 ["Strom", "Noun", "electric current", "corrente elétrica", "eletricidade"], ["Spannung", "Noun", "voltage", "tensão", "eletricidade"], ["Widerstand", "Noun", "opposition of a body to the flow of current", "resistência", "eletricidade"], ["Ladung", "Noun", "charge", "carga", "eletricidade"],
 ["Feld", "Noun", "field", "campo", "eletricidade"], ["Stromkreis", "Noun", "electric circuit", "circuito elétrico", "eletricidade"], ["Kondensator", "Noun", "capacitor", "capacitor", "eletricidade"], ["Spule", "Noun", "coil", "bobina", "eletricidade"],
 ["Magnet", "Noun", "magnet", "ímã", "eletricidade"], ["Magnetfeld", "Noun", "magnetic field", "campo magnético", "eletricidade"],
 ["Welle", "Noun", "wave", "onda", "ondas e luz"], ["Schwingung", "Noun", "oscillation", "oscilação", "ondas e luz"], ["Frequenz", "Noun", "periodic phenomenon", "frequência", "ondas e luz"], ["Wellenlänge", "Noun", "wavelength", "comprimento de onda", "ondas e luz"],
 ["Licht", "Noun", "light", "luz", "ondas e luz"], ["Schall", "Noun", "(physics) sound", "som", "ondas e luz"], ["Linse", "Noun", "lens", "lente", "ondas e luz"], ["Spiegel", "Noun", "mirror", "espelho", "ondas e luz"], ["Brechung", "Noun", "refraction", "refração", "ondas e luz"],
 ["Versuch", "Noun", "experiment", "experimento; tentativa", "medir"], ["Messung", "Noun", "measurement", "medição", "medir"], ["Einheit", "Noun", "unit of measurement", "unidade", "medir"], ["Gesetz", "Noun", "law of nature", "lei", "medir"],
 ["Größe", "Noun", "quantity", "grandeza; tamanho", "medir"], ["Raum", "Noun", "(physics) space", "espaço", "medir"], ["Zeit", "Noun", "time", "tempo", "medir"],
 ["messen", "Verb", "to measure", "medir", "verbos"], ["fallen", "Verb", "to fall", "cair", "verbos"], ["ziehen", "Verb", "to pull", "puxar", "verbos"], ["schieben", "Verb", "to push", "empurrar", "verbos"],
 ["bewegen", "Verb", "to move", "mover", "verbos"], ["beschleunigen", "Verb", "accelerate", "acelerar", "verbos"], ["schwingen", "Verb", "to swing", "oscilar, balançar", "verbos"],
]
ROT_DOM = re.compile(r"\b(mathematics|maths|geometry|arithmetic|number theory|physics|optics|electronics|electricity|algebra|graph theory|chemistry|astronomy|astrophysics)\b")
def rotulo(df):
    """o rótulo de domínio da definição: o primeiro parêntese que traz o nome de uma área"""
    for g in re.findall(r"\(([^()]{1,80})\)", df):
        if ROT_DOM.search(g): return g.split(":")[0].strip()  # "physics: opposition of ..." vira "physics"
    return None
NOML = {}; VERBL = {}
def faz_voc(lista, nome):
    out = []; vistos = set()
    for w, cl, en_, pt_, grupo in lista:
        if w in vistos: erros.append("%s: %s repetida" % (nome, w)); continue
        vistos.add(w)
        p = D["palavras"].get(w)
        if not p: erros.append("%s: sem verbete baixado: %s" % (nome, w)); continue
        es = [e for e in p["entradas"] if e["classe"] == cl and palavra_en(e["defs"], en_)]
        if not es: erros.append("%s, %s: nenhuma entrada %s com '%s' na definição (%s)" % (nome, w, cl, en_, [(e["classe"], e["defs"][:6]) for e in p["entradas"]][:3])); continue
        df = next(d for d in es[0]["defs"] if palavra_en([d], en_)); _rt = rotulo(df)
        it = {"w": w, "cl": CL_PT[cl], "pt": pt_, "en": df[:110], "rot": _rt, "grupo": grupo, "url": p["url"]}
        if cl == "Noun":
            x = BANCO8.get(w) or NOML.get(w) or faz(w, "Noun", en_, pt_, exige_ipa=False)
            if not x: continue
            if x.get("cl") != "substantivo" or "decl" not in x: x = faz(w, "Noun", en_, pt_, exige_ipa=False)
            if not x: continue
            for k in ("g", "gen", "pl"):
                if x.get(k): it[k] = x[k]
            if w not in BANCO8 and w not in NOML: NOML[w] = dict(x, pt=pt_)
        elif cl == "Verb":
            x = TV10.get(w) or VERBL.get(w) or faz_verbo(w, en_, pt_)
            if not x: continue
            if w not in TV10 and w not in VERBL: VERBL[w] = x
            it["part2"] = list(x.get("part2", [])); it["er"] = list((x.get("pres") or [[], [], []])[2])  # todas as variantes que o dicionário dá (winken: gewunken, gewinkt)
        if (p.get("etimologia") or [None])[0] and "+‎" in p["etimologia"][0]: it["et"] = p["etimologia"][0][:160]
        out.append(it)
    return out
VOCM = faz_voc(VM_PT, "VM_PT"); VOCF = faz_voc(VF_PT, "VF_PT")
conf.append(("Leitura: vocabulário de matemática com %d termos e de física com %d" % (len(VOCM), len(VOCF)), len(VOCM) == len(VM_PT) and len(VOCF) == len(VF_PT)))

# ---- substantivos e verbos só das frases de leitura: [palavra, classe, palavra em inglês, tradução] e [verbo, palavra em inglês, tradução] ----
NL_PT = [
]
VL_PT = [["aufschlagen", "open", "abrir (livro); bater"], ["anmachen", "turn on", "ligar, acender"], ["ausmachen", "turn off", "desligar, apagar"], ["aufschreiben", "write down", "anotar"],
]
for w, cl, en_, pt_ in NL_PT:
    if w in BANCO8 or w in NOML: erros.append("NL_PT: %s já está no banco" % w); continue
    x = faz(w, cl, en_, pt_, exige_ipa=False)
    if x: NOML[w] = x
for w, en_, pt_ in VL_PT:
    if w in TV10 or w in VERBL: erros.append("VL_PT: %s já está no banco" % w); continue
    x = faz_verbo(w, en_, pt_)
    if x: VERBL[w] = x

# ---- frases do Tatoeba: [frase literal, palavra em inglês que tem de estar na tradução da fonte, tradução do site] ----
# O nível sai do número de palavras (até 4: A1; 5 a 7: A2; 8 ou mais: B1): é classificação do site, nenhuma fonte dá o nível.
LT_PT = [
 # até 4 palavras (A1)
 ["Wir arbeiten.", "working", "Estamos trabalhando."], ["Arbeiten Sie?", "working", "O senhor está trabalhando?"], ["Sie kann arbeiten.", "can", "Ela pode trabalhar."], ["Wir suchen Arbeit.", "looking", "Estamos procurando trabalho."],
 ["Ich muss Montag arbeiten.", "Monday", "Tenho de trabalhar na segunda-feira."], ["Seine Arbeit ist leicht.", "easy", "O trabalho dele é fácil."], ["Er läuft zur Arbeit.", "walking", "Ele vai a pé para o trabalho."],
 ["Ich löse die Aufgabe.", "solve", "Eu resolvo o exercício."], ["Diese Aufgabe ist schwer.", "difficult", "Este exercício é difícil."], ["Ein Auto kommt.", "coming", "Vem vindo um carro."], ["Autos sind teuer.", "expensive", "Carros são caros."],
 ["Wir kauften ein Auto.", "bought", "Compramos um carro."], ["Sie braucht kein Auto.", "need", "Ela não precisa de carro."], ["Ich bleibe im Auto.", "stay", "Eu fico no carro."], ["Wer braucht Brot?", "needs", "Quem precisa de pão?"],
 ["Ich habe Brot bestellt.", "ordered", "Pedi pão."], ["Wir müssen Brot kaufen.", "buy", "Temos de comprar pão."], ["Wie macht man Brot?", "make", "Como se faz pão?"], ["Wo ist dein Buch?", "book", "Onde está o teu livro?"],
 ["Gib mir die Bücher!", "books", "Dá-me os livros!"], ["Schlag das Buch auf!", "Open", "Abre o livro!"], ["Ich mag seine Bücher.", "like", "Gosto dos livros dele."], ["Kinder sind voller Energie.", "energy", "Crianças são cheias de energia."],
 ["Die Frau arbeitet nicht.", "work", "A mulher não trabalha."], ["Bücher sind meine Freunde.", "friends", "Os livros são meus amigos."], ["Diese Gleichung hat Lösungen.", "solutions", "Esta equação tem soluções."],
 ["Geh nach Hause.", "home", "Vai para casa."], ["Du warst zu Hause.", "home", "Você estava em casa."], ["Sie hat zwei Häuser.", "two", "Ela tem duas casas."], ["Ist der Hund schwarz?", "black", "O cachorro é preto?"],
 ["Kinder lieben Hunde.", "dogs", "Crianças adoram cachorros."], ["Sein Haus ist groß.", "big", "A casa dele é grande."],
 # de 5 a 7 palavras (A2)
 ["Du machst deine Arbeit sehr gut.", "very well", "Você faz o seu trabalho muito bem."], ["Ich konnte die Aufgabe leicht lösen.", "solve", "Consegui resolver o problema com facilidade."], ["Er hat ein kleines Auto gekauft.", "small", "Ele comprou um carro pequeno."],
 ["Wir haben vergessen, Brot zu kaufen.", "forgot", "Esquecemos de comprar pão."], ["Ich habe noch kein Brot gekauft.", "yet", "Ainda não comprei pão."], ["Nimm dir ein Buch und lies!", "read", "Pega um livro e lê!"],
 ["Für Bücher interessiert sie sich nicht.", "interested", "Por livros ela não se interessa."], ["Männer und Frauen sind gleich wichtig.", "important", "Homens e mulheres são igualmente importantes."], ["Ich finde die Gleichung nicht.", "equation", "Não acho a equação."],
 ["Sie sagte, sie sei zu Hause.", "said", "Ela disse que estava em casa."], ["Am See steht ein blaues Haus.", "lake", "À beira do lago há uma casa azul."], ["Du solltest jetzt nach Hause fahren.", "now", "Você deveria ir para casa agora."],
 ["Wer kümmert sich um den Hund?", "care", "Quem cuida do cachorro?"], ["Bring die Katze in mein Zimmer.", "room", "Leva o gato para o meu quarto."], ["Wo hat er seine Katze gefunden?", "find", "Onde ele achou o gato dele?"],
 ["Sogar kleine Kinder kennen dieses Wort.", "Even", "Até crianças pequenas conhecem esta palavra."], ["Die Lichter waren sehr weit weg.", "far", "As luzes estavam muito longe."], ["Er will in der Stadt leben.", "live", "Ele quer morar na cidade."],
 ["Ich möchte ihnen die Stadt zeigen.", "show", "Quero mostrar a cidade a eles."], ["Es liegen Briefe auf dem Tisch.", "letters", "Há cartas em cima da mesa."], ["Das Mädchen hat die Tür aufgemacht.", "opened", "A menina abriu a porta."],
 ["Am Montag habe ich Zeit dafür.", "time", "Na segunda-feira tenho tempo para isso."], ["Kommen Sie so schnell wie möglich!", "possible", "Venha o mais rápido possível!"], ["Wem hat sie diesen Brief geschrieben?", "letter", "A quem ela escreveu esta carta?"],
 ["Ich kam, weil ich es wollte.", "because", "Vim porque quis."], ["Ich wohne jetzt bei meinem Onkel.", "uncle", "Agora moro com o meu tio."], ["Warum schreibst du das nicht auf?", "writing", "Por que você não anota isso?"],
 ["Wenn das doch nur möglich wäre!", "possible", "Se ao menos isso fosse possível!"], ["Er sucht immer die besten Lösungen.", "solutions", "Ele sempre procura as melhores soluções."], ["Sie will ihn nie wieder sehen!", "never", "Ela não quer vê-lo nunca mais!"],
 # 8 palavras ou mais (B1)
 ["Sie müssen etwas essen, bevor Sie zur Arbeit gehen.", "before", "O senhor precisa comer alguma coisa antes de ir para o trabalho."], ["Ich glaube, ich weiß, wie man die Aufgabe löst.", "solve", "Acho que sei como se resolve o problema."],
 ["Es ist keine leichte Aufgabe, einen Brief zu schreiben.", "letter", "Não é tarefa fácil escrever uma carta."], ["Das ist nicht nur deine, sondern auch unsere Aufgabe.", "ours", "Essa não é só a sua tarefa; é a nossa também."],
 ["Ich gehe in die Stadt, um Brot zu kaufen.", "buy bread", "Vou à cidade para comprar pão."], ["Dieses Buch ist nicht so schwer wie das dort.", "heavy", "Este livro não é tão pesado quanto aquele ali."],
 ["Das Mädchen spielt gerne mit ihren Freunden im Park.", "park", "A menina gosta de brincar no parque com os amigos."], ["Wenn ihr fertig seid, könnt ihr nach Hause gehen.", "finished", "Quando vocês terminarem, podem ir para casa."],
 ["Ich wohne schon seit dreißig Jahren in diesem Haus.", "thirty", "Moro nesta casa já há uns trinta anos."], ["Ich frage mich, was in hundert Jahren sein wird.", "hundred", "Eu me pergunto como será daqui a cem anos."],
 ["Die Katze ist sehr viel größer als die Maus.", "larger", "O gato é muito maior que o rato."], ["Mach das Licht an, sonst kann ich nicht arbeiten.", "otherwise", "Acende a luz, senão não consigo trabalhar."],
 ["Mach bitte das Licht aus, bevor du schlafen gehst!", "before", "Por favor, apaga a luz antes de ir dormir!"], ["Ich bin gestern mit dem Bus zur Schule gefahren.", "bus", "Ontem fui de ônibus para a escola."],
 ["Ich kann Ihnen die Stadt zeigen, wenn Sie wollen.", "show", "Posso mostrar a cidade ao senhor, se quiser."], ["Sie sagt, dass sie es eines Tages tun wird.", "someday", "Ela diz que um dia vai fazer isso."],
 ["Macht bitte die Tür auf und sprecht mit mir!", "door", "Por favor, abram a porta e falem comigo!"], ["Wasser und Tee sind gesünder als Kaffee und Bier.", "healthier", "Água e chá são mais saudáveis que café e cerveja."],
 ["Weil ich Sonntag gearbeitet habe, hatte ich Montag frei.", "Sunday", "Como trabalhei no domingo, tive folga na segunda-feira."], ["Schön, dass du auch angefangen hast, Deutsch zu lernen.", "German", "Que bom que você também começou a aprender alemão."],
 ["Falls ich nicht kommen kann, rufe ich Sie an.", "call", "Se eu não puder ir, ligo para o senhor."], ["Die Sprache, die ich gerade lerne, ist sehr schwer.", "language", "A língua que estou aprendendo é muito difícil."],
 ["Man muss sich anstrengen, um eine Sprache zu lernen.", "effort", "É preciso se esforçar para aprender uma língua."], ["Sie freut sich darauf, in diesem Film zu spielen.", "looking forward", "Ela está ansiosa para atuar neste filme."],
 ["Ich antworte nicht, weil das eine dumme Frage ist.", "stupid", "Não respondo, porque é uma pergunta boba."], ["Du hast mir noch nicht gesagt, wo du wohnst.", "where you live", "Você ainda não me disse onde mora."],
 ["Wo bist du geboren, und wie alt bist du?", "born", "Onde você nasceu, e quantos anos você tem?"],
]
TAT = {f["de"]: f for f in DL["tatoeba"]["frases"]}
def n_pal(fr): return len(re.findall(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*", fr))
LT_FR = []
for de_, en_, pt_ in LT_PT:
    f = TAT.get(de_)
    if not f: erros.append("Leitura: frase fora do Tatoeba baixado: %r" % de_); continue
    if f["lic"] not in ("CC BY 2.0 FR", "CC0 1.0"): erros.append("Leitura: licença não prevista em %r: %s" % (de_, f["lic"])); continue
    if not palavra_en([f["en"]], en_): erros.append("Leitura: '%s' não está na tradução da fonte de %r (%s)" % (en_, de_, f["en"])); continue
    if any(x["de"] == de_ for x in LT_FR): erros.append("Leitura: frase repetida: %r" % de_); continue
    n = n_pal(de_)
    LT_FR.append({"id": f["id"], "de": de_, "en": f["en"], "pt": pt_, "niv": "A1" if n <= 4 else "A2" if n <= 7 else "B1", "autor": f["autor"], "lic": f["lic"]})
conf.append(("Leitura: %d frases do Tatoeba, todas com licença e autor" % len(LT_FR), len(LT_FR) == len(LT_PT) and all(x["autor"] and x["lic"] for x in LT_FR)))

# ---- conto: "Der süße Brei" (Grimm, 1857) cortado em trechos; cada trecho: [alemão, inglês de Hunt, tradução do site] ----
# cortes do conto: [fim do trecho em alemão, fim do trecho em inglês, tradução do site (feita da inglesa de Hunt)]
FB_CORTES = [
 ["zu essen.", "to eat.", "Era uma vez uma menina pobre mas boa, que vivia sozinha com a mãe, e elas já não tinham nada para comer."],
 ["auf zu kochen.", "it ceased to cook.", "Então a criança foi para a floresta, e lá a encontrou uma mulher idosa, que sabia da sua aflição e lhe deu de presente uma panelinha; quando ela dizia \"Cozinha, panelinha, cozinha\", a panelinha cozinhava um bom mingau doce, e quando dizia \"Para, panelinha\", ela parava de cozinhar."],
 ["sie wollten.", "they chose.", "A menina levou a panela para casa, para a mãe, e agora estavam livres da pobreza e da fome, e comiam mingau doce quantas vezes queriam."],
 ["das Wort nicht.", "know the word.", "Certa vez, quando a menina tinha saído, a mãe disse: \"Cozinha, panelinha, cozinha.\" E ela cozinhou, e a mãe comeu até ficar satisfeita; depois quis que a panela parasse de cozinhar, mas não sabia a palavra."],
 ["zu helfen.", "how to stop it.", "Então ela continuou cozinhando, e o mingau subiu acima da borda, e ela cozinhava sem parar, até a cozinha e a casa inteira ficarem cheias, e depois a casa vizinha, e depois a rua inteira, como se quisesse matar a fome do mundo inteiro; e era a maior aflição, mas ninguém sabia como fazê-la parar."],
 ["durchessen.", "his way back.", "Por fim, quando só restava uma única casa, a criança voltou para casa e disse apenas: \"Para, panelinha\", e ela parou e deixou de cozinhar; e quem quisesse voltar à cidade tinha de abrir caminho comendo."],
]
FB_PT = []
_b = DL["textos"].get("brei")
if _b:
    _d, _e = _b["de"], _b["en"]
    for fd, fe, pt_ in FB_CORTES:
        i, j = _d.find(fd), _e.find(fe)
        if i < 0 or j < 0: erros.append("Leitura, conto: corte não achado: %s / %s" % (fd, fe)); break
        FB_PT.append([_d[:i + len(fd)].strip(), _e[:j + len(fe)].strip(), pt_]); _d = _d[i + len(fd):]; _e = _e[j + len(fe):]
    if _d.strip() or _e.strip(): erros.append("Leitura, conto: sobrou texto depois do último corte")
LT_TX = []
if FB_PT:
    if not _b: erros.append("Leitura: conto não baixado")
    else:
        _n = lambda t: re.sub(r"\s+", " ", t).strip()
        if _n(" ".join(x[0] for x in FB_PT)) != _n(_b["de"]): erros.append("Leitura: os trechos do conto não refazem o texto da fonte")
        if _n(" ".join(x[1] for x in FB_PT)) != _n(_b["en"]): erros.append("Leitura: os trechos em inglês não refazem a tradução de Hunt")
        LT_TX.append({"id": "brei", "tit": _b["titulo"], "titEn": _b["titulo_en"], "niv": "B1", "de": [x[0] for x in FB_PT], "en": [x[1] for x in FB_PT], "pt": [x[2] for x in FB_PT],
                      "cred": "irmãos Grimm, Kinder- und Haus-Märchen, 7ª edição, 1857 (Wikisource em alemão); inglês: tradução de Margaret Hunt, 1884 (Wikisource em inglês)", "urlDe": _b["url_de"], "urlEn": _b["url_en"], "grafia": _b["grafia"]})
LEIT = {"miudas": MIUDAS, "frases": LT_FR, "textos": LT_TX, "urlTat": "https://tatoeba.org/en/sentences/show/"}

# =====================================================================================================================
# DL06: PALAVRAS COMPOSTAS. O corte de cada palavra é o que a ETIMOLOGIA do verbete escreve ("A +‎ B", "A +‎ -es- +‎ B"), nunca
# um corte feito pelo site. ETIM traz o corte de toda palavra baixada que o tenha; NOMC é o banco dos compostos só deste tema
# (lista CP_PT: [palavra, palavra em inglês que tem de estar numa definição, tradução]); todo item de CP_PT precisa ter corte.
# =====================================================================================================================
def et_partes(et):
    """o primeiro corte 'A + B (+ C)' no COMEÇO da etimologia ("From A + B", "Compound of A + B"…); glosas entre parênteses saem"""
    t = re.sub(r"\s*\([^)]*\)", "", (et or "").replace("‎", ""))
    m = re.match(r"^(?:From |(?:[A-Z][a-z]+ )?[Cc]ompound (?:word )?(?:of|from) |A dvandva compound of )?([^\s+,.;]+) \+ ([^\s+,.;]+)(?: \+ ([^\s+,.;]+))?", t)
    return [x for x in m.groups() if x] if m else None
CP_PT = [
    ["Arbeitsplatz", "workplace", "local de trabalho"], ["Arbeitszeit", "working hours", "horário de trabalho"], ["Atomkern", "nucleus", "núcleo atômico"],
    ["Blutdruck", "blood pressure", "pressão arterial"], ["Eigentumswohnung", "condominium", "apartamento próprio"], ["Einheitskreis", "unit circle", "círculo unitário"],
    ["Erdbeben", "earthquake", "terremoto"], ["Feiertag", "holiday", "feriado"], ["Fugenelement", "linking element", "elemento de ligação"],
    ["Geschwindigkeitsbegrenzung", "speed limit", "limite de velocidade"], ["Hausnummer", "house number", "número da casa"], ["Haustier", "domestic animal", "animal doméstico"],
    ["Höhenlinie", "contour line", "curva de nível"], ["Jahrhundert", "century", "século"], ["Kernenergie", "nuclear energy", "energia nuclear"],
    ["Kernkraftwerk", "nuclear power plant", "usina nuclear"], ["Kraftfeld", "force field", "campo de força"], ["Kraftwerk", "power plant", "usina de energia"],
    ["Kreisbahn", "orbit", "órbita circular"], ["Kreisfläche", "area of a circle", "área do círculo"], ["Ladungsträger", "charge carrier", "portador de carga"],
    ["Lehrbuch", "textbook", "livro didático"], ["Lichtjahr", "light year", "ano-luz"], ["Lichtquelle", "source of light", "fonte de luz"],
    ["Lichtstrahl", "ray of light", "raio de luz"], ["Lieblingsbuch", "favorite book", "livro preferido"], ["Luftdruck", "air pressure", "pressão do ar"],
    ["Lösungsmenge", "solution set", "conjunto solução"], ["Maßeinheit", "unit of measure", "unidade de medida"], ["Mengenlehre", "set theory", "teoria dos conjuntos"],
    ["Naturgesetz", "law of nature", "lei da natureza"], ["Naturwissenschaft", "natural science", "ciência natural"], ["Nullpunkt", "zero point", "ponto zero"],
    ["Quadratwurzel", "square root", "raiz quadrada"], ["Rathaus", "town hall", "prefeitura (o prédio)"], ["Raumzeit", "spacetime", "espaço-tempo"],
    ["Schallgeschwindigkeit", "speed of sound", "velocidade do som"], ["Schnittpunkt", "intersection", "ponto de interseção"], ["Sonnenenergie", "solar energy", "energia solar"],
    ["Stromstärke", "current", "intensidade da corrente"], ["Stundenplan", "timetable", "horário de aulas"],
    ["Tagebuch", "diary", "diário"], ["Taschenbuch", "paperback", "livro de bolso"], ["Teilchenbeschleuniger", "particle accelerator", "acelerador de partículas"],
    ["Tierarzt", "veterinarian", "veterinário"], ["Universitätsstadt", "university town", "cidade universitária"], ["Wahrscheinlichkeitsrechnung", "probability theory", "cálculo de probabilidades"],
    ["Wasserdruck", "water pressure", "pressão da água"], ["Wasserkraft", "hydropower", "energia hidráulica"], ["Weltraum", "space", "espaço sideral"],
    ["Wendepunkt", "turning point", "ponto de virada; ponto de inflexão"], ["Windkraft", "wind power", "energia eólica"], ["Wirkungsgrad", "efficiency", "rendimento, eficiência"],
    ["Wochentag", "weekday", "dia da semana"], ["Wohnungstür", "apartment door", "porta do apartamento"], ["Zahlentheorie", "number theory", "teoria dos números"],
    ["Zahnarzt", "dentist", "dentista"], ["Zeitpunkt", "point in time", "instante, momento"], ["Zeitungsartikel", "newspaper article", "artigo de jornal"],
    ["Übungsbuch", "book of exercises", "livro de exercícios"], ["Lichtgeschwindigkeit", "speed of light", "velocidade da luz"],
]
# as PARTES dos cortes que não estão em nenhum outro banco: [palavra, classe do dicionário, palavra em inglês da definição, tradução]
CPP_PT = [
    ["Artikel", "Noun", "article", "artigo"], ["Beben", "Noun", "quake", "tremor"], ["Begrenzung", "Noun", "limit", "limite"], ["Beschleuniger", "Noun", "accelerator", "acelerador"],
    ["Blei", "Noun", "lead", "chumbo"], ["Blut", "Noun", "blood", "sangue"], ["Bund", "Noun", "federation", "federação, união"], ["Eck", "Noun", "Ecke", "canto (forma regional de Ecke)"],
    ["Ecke", "Noun", "corner", "canto, esquina"], ["Feier", "Noun", "celebration", "festa, celebração"], ["Flug", "Noun", "flight", "voo"], ["Fuge", "Noun", "joint", "junta (entre tijolos)"],
    ["Grad", "Noun", "degree", "grau"], ["Grenze", "Noun", "border", "fronteira, limite"], ["Inhalt", "Noun", "content", "conteúdo"], ["Kohle", "Noun", "coal", "carvão"],
    ["Kranker", "Noun", "sick person", "doente (a pessoa)"], ["Liebling", "Noun", "favorite", "preferido, querido"], ["Linie", "Noun", "line", "linha"], ["Mittel", "Noun", "means", "meio"],
    ["Nummer", "Noun", "number", "número"], ["Platz", "Noun", "space", "lugar, praça"], ["Rechnung", "Noun", "calculation", "conta, cálculo"], ["Schein", "Noun", "note", "nota, cédula; brilho"],
    ["Schnitt", "Noun", "cut", "corte"], ["Strahl", "Noun", "ray", "raio (de luz), feixe"], ["Stärke", "Noun", "strength", "força, intensidade"], ["System", "Noun", "system", "sistema"],
    ["Tier", "Noun", "animal", "animal"], ["Träger", "Noun", "carrier", "portador"], ["Wende", "Noun", "turn", "virada"], ["Werk", "Noun", "factory", "obra; fábrica"],
    ["Wind", "Noun", "wind", "vento"], ["Wirkung", "Noun", "effect", "efeito"], ["Zahn", "Noun", "tooth", "dente"], ["Stift", "Noun", "pencil", "lápis, pino"],
    ["Schirm", "Noun", "screen", "anteparo, tela; guarda-chuva"], ["Zeug", "Noun", "gear", "coisas, equipamento"], ["Dieb", "Noun", "thief", "ladrão"], ["Hof", "Noun", "yard", "pátio"],
    ["Garten", "Noun", "garden", "jardim"], ["Zimmer", "Noun", "room", "quarto, sala"], ["Lösung", "Noun", "solution", "solução"], ["Ladung", "Noun", "charge", "carga"],
    ["Wahrscheinlichkeit", "Noun", "probability", "probabilidade"], ["Zeitung", "Noun", "newspaper", "jornal"], ["Wohnung", "Noun", "apartment", "apartamento, moradia"], ["Übung", "Noun", "exercise", "exercício"],
    ["Universität", "Noun", "university", "universidade"], ["Eigentum", "Noun", "ownership", "propriedade"], ["Luft", "Noun", "air", "ar"], ["Impuls", "Noun", "momentum", "quantidade de movimento"],
    ["Aufgabe", "Noun", "task", "tarefa"], ["Gewicht", "Noun", "weight", "peso"], ["Wurzel", "Noun", "root", "raiz"], ["Quadrat", "Noun", "square", "quadrado"],
    ["Welt", "Noun", "world", "mundo"], ["Raum", "Noun", "space", "espaço"], ["Erde", "Noun", "earth", "terra"], ["Tasche", "Noun", "pocket", "bolso; bolsa"],
    ["Stunde", "Noun", "hour", "hora; aula"], ["Plan", "Noun", "plan", "plano"], ["Rat", "Noun", "council", "conselho"], ["Arzt", "Noun", "doctor", "médico"],
    ["Woche", "Noun", "week", "semana"], ["Quelle", "Noun", "source", "fonte"], ["Lehre", "Noun", "doctrine", "doutrina, ensino"], ["Höhe", "Noun", "height", "altura"],
    ["Maß", "Noun", "measure", "medida"], ["Atom", "Noun", "atom", "átomo"], ["Schall", "Noun", "sound", "som"], ["Sonne", "Noun", "sun", "sol"],
    ["Stadt", "Noun", "city", "cidade"], ["Tür", "Noun", "door", "porta"], ["Stelle", "Noun", "spot", "lugar, posição"], ["Menge", "Noun", "quantity", "quantidade; conjunto"],
    ["Null", "Noun", "zero", "zero"], ["Dreh", "Noun", "turn", "giro"],
    ["drehen", "Verb", "turn", "girar"], ["lehren", "Verb", "teach", "ensinar"], ["recht", "Adjective", "right", "direito; reto"], ["sauer", "Adjective", "sour", "azedo, ácido"],
]
NOMC = {}; NOMP = {}; CPARTES = {}
_tem = lambda w: w in BANCO8 or w in NOML or w in NOMC or w in NOMP
for w, en_, pt_ in CP_PT:
    if _tem(w): erros.append("CP_PT: %s já está no banco" % w); continue
    x = faz(w, "Noun", en_, pt_, exige_ipa=False)
    if x: NOMC[w] = x
for w, cl_, en_, pt_ in CPP_PT:
    if cl_ == "Noun":
        if _tem(w): continue                                   # a parte já está noutro banco: vale a entrada de lá
        x = faz(w, "Noun", en_, pt_, exige_ipa=False)
        if x: NOMP[w] = x
    else:
        p_ = D["palavras"].get(w)
        es = [e for e in (p_ or {"entradas": []})["entradas"] if e["classe"] == cl_ and palavra_en(e["defs"], en_)]
        if not es: erros.append("CPP_PT: %s sem entrada %s com '%s' na definição" % (w, cl_, en_)); continue
        CPARTES[w] = {"cl": CL_PT[cl_], "pt": pt_, "en": next(d for d in es[0]["defs"] if palavra_en([d], en_))[:90], "url": p_["url"]}
ETIM = {}
for w, p_ in D["palavras"].items():
    _e = (p_.get("etimologia") or [""])[0]; _c = et_partes(_e)
    if _c: ETIM[w] = {"partes": _c, "et": _e[:220]}
for w in NOMC:
    if w not in ETIM: erros.append("CP_PT: %s não tem corte na etimologia do verbete" % w)
    elif any(re.match(r"^-|-$", q) for q in (ETIM[w]["partes"][0], ETIM[w]["partes"][-1])): erros.append("CP_PT: o corte de %s não começa e termina em palavra: %s" % (w, ETIM[w]["partes"]))
# toda parte escrita no corte aparece, tal qual, na etimologia do verbete
conf.append(("DL06: %d cortes de etimologia lidos; cada parte está no texto da etimologia" % len(ETIM), all(q in ETIM[w]["et"].replace("‎", "") for w in ETIM for q in ETIM[w]["partes"])))
conf.append(("DL06: os %d compostos de CP_PT têm corte" % len(NOMC), all(w in ETIM for w in NOMC)))
# parte cujo verbete tem OUTRA entrada, de outro gênero, que é a que entra no composto: [palavra, palavra em inglês da definição dessa entrada, tradução]
CPO_PT = [["Moment", "momentum", "momento (grandeza física)"]]
CPOUTRA = {}
for w, en_, pt_ in CPO_PT:
    es = [e for e in D["palavras"][w]["entradas"] if e["classe"] == "Noun" and palavra_en(e["defs"], en_)]
    gs = [G_PT[g] for g in (es[0]["generos"] if es else []) if g in G_PT]
    if not gs: erros.append("CPO_PT: %s sem entrada de substantivo com '%s'" % (w, en_)); continue
    CPOUTRA[w] = {"g": gs[0], "pt": pt_, "en": next(d for d in es[0]["defs"] if palavra_en([d], en_))[:90]}
CPS = {"etim": ETIM, "partes": CPARTES, "outra": CPOUTRA}

# =====================================================================================================================
# DL07: FALSOS AMIGOS E ARMADILHAS. A única lista das fontes é inglês × alemão: o apêndice do Wiktionary
# "False friends between English and German" (dadosDL.json, 4 colunas: palavra alemã, tradução inglesa, palavra inglesa parecida,
# tradução alemã dela). Não há lista português × alemão entre as fontes. Cada falso amigo usado é conferido duas vezes: a chave em
# inglês tem de estar na coluna 2 da linha do apêndice E numa definição do verbete da palavra.
#   FA_PT: [palavra, classe, chave em inglês, tradução (do site), palavra inglesa parecida (tem de estar na coluna 3), tradução dela (do site)]
#   DS_PT: palavras de dois sentidos, comum e técnico, os dois exigidos no verbete:
#          [palavra, chave do sentido comum, tradução, chave do sentido técnico, tradução]
# Substantivos e verbos novos ficam em NOMF e VERBF, fora dos bancos que o leitor e as medidas dos outros temas usam.
# =====================================================================================================================
FA_PT = [
    ["aktuell", "Adjective", "current", "atual", "actual", "real, de fato"], ["Allee", "Noun", "avenue", "alameda, avenida com árvores", "alley", "beco, viela"],
    ["Art", "Noun", "type", "tipo, espécie", "art", "arte"], ["Bad", "Noun", "bath", "banho; banheiro", "bad", "ruim"],
    ["bald", "Adverb", "soon", "logo, em breve", "bald", "careca"], ["bekommen", "Verb", "get", "receber, ganhar", "become", "tornar-se"],
    ["Billion", "Noun", "trillion", "trilhão", "billion", "bilhão"], ["Boot", "Noun", "boat", "barco", "boot", "bota"],
    ["Brand", "Noun", "fire", "incêndio", "brand", "marca"], ["Brief", "Noun", "letter", "carta", "brief", "breve, curto"],
    ["Chef", "Noun", "boss", "chefe", "chef", "cozinheiro-chefe"], ["Fabrik", "Noun", "factory", "fábrica", "fabric", "tecido"],
    ["Gift", "Noun", "poison", "veneno", "gift", "presente"], ["Gymnasium", "Noun", "grammar school", "escola secundária que prepara para a universidade", "gymnasium", "ginásio de esportes"],
    ["Handy", "Noun", "mobile phone", "celular", "handy", "prático, à mão"], ["Mist", "Noun", "manure", "esterco; porcaria", "mist", "névoa"],
    ["Note", "Noun", "grade", "nota (da escola)", "note", "anotação, bilhete"], ["Pest", "Noun", "plague", "peste", "pest", "praga, bicho que dá prejuízo"],
    ["Rat", "Noun", "advice", "conselho", "rat", "rato"], ["spenden", "Verb", "donate", "doar", "spend", "gastar"],
    ["Tag", "Noun", "day", "dia", "tag", "etiqueta"], ["Tier", "Noun", "animal", "animal", "tier", "nível, camada"],
    ["Wand", "Noun", "wall", "parede", "wand", "varinha"], ["wandern", "Verb", "hike", "fazer trilha, caminhar", "wander", "vagar, perambular"],
    ["wer", "Pronoun", "who", "quem", "where", "onde"], ["wo", "Adverb", "where", "onde", "who", "quem"], ["wie", "Adverb", "how", "como", "we", "nós"],
    ["besiegen", "Verb", "defeat", "derrotar, vencer", "besiege", "sitiar, cercar"], ["Hut", "Noun", "hat", "chapéu", "hut", "cabana"],
    ["Korn", "Noun", "kernel", "grão; cereal", "corn", "milho"], ["Rente", "Noun", "pension", "aposentadoria (o pagamento)", "rent", "aluguel"],
    ["Stab", "Noun", "rod", "bastão, vara", "stab", "facada; esfaquear"], ["Strand", "Noun", "beach", "praia", "strand", "fio, mecha"],
    ["Tal", "Noun", "valley", "vale", "tall", "alto"], ["Taste", "Noun", "key", "tecla", "taste", "gosto, sabor"], ["Teil", "Noun", "part", "parte", "tile", "azulejo, ladrilho"],
    ["übersehen", "Verb", "overlook", "deixar passar, não ver", "oversee", "supervisionar"], ["winken", "Verb", "wave", "acenar", "wink", "piscar um olho"],
    ["Bürger", "Noun", "citizen", "cidadão", "burger", "hambúrguer"], ["Mörder", "Noun", "murderer", "assassino", "murder", "assassinato"],
    ["Unternehmer", "Noun", "entrepreneur", "empresário", "undertaker", "agente funerário"], ["locken", "Verb", "lure", "atrair, seduzir", "lock", "trancar"],
    ["Konzern", "Noun", "business group", "grupo de empresas", "concern", "preocupação"],
]
DS_PT = [
    ["Strom", "a large river", "rio grande, correnteza", "electric current", "corrente elétrica"], ["Spannung", "suspense", "suspense, tensão de quem espera", "voltage", "tensão elétrica"],
    ["Leistung", "achievement", "desempenho, realização", "power", "potência"], ["Arbeit", "job", "trabalho, tarefa", "energy transmitted", "trabalho (grandeza física)"],
    ["Menge", "crowd", "multidão", "set", "conjunto"], ["Bruch", "breaking", "quebra, ruptura", "fraction", "fração"],
    ["Körper", "body (of a person", "corpo (de pessoa, de animal)", "algebraic structure", "corpo (estrutura algébrica)"], ["Folge", "consequence", "consequência", "sequence", "sequência"],
    ["Widerstand", "act of resisting", "resistência (a alguma coisa)", "resistor", "resistor"], ["Ladung", "cargo", "carga (de transporte)", "electrical", "carga elétrica"],
    ["Impuls", "stimulus", "estímulo", "(physics) momentum", "quantidade de movimento"], ["Wirkung", "effect", "efeito", "action", "ação (grandeza física)"],
    ["Ableitung", "derivation", "derivação", "(mathematics) derivative", "derivada"], ["Satz", "sentence", "frase", "theorem", "teorema"],
    ["Kern", "pit", "caroço", "(physics, chemistry) nucleus", "núcleo"], ["Welle", "wave (of water)", "onda", "shaft", "eixo (peça de máquina)"],
    ["Ebene", "layer", "nível, camada", "(mathematics) plane", "plano"], ["Seite", "page", "página", "bounding straight edge", "lado (de uma figura)"],
    ["Raum", "chamber", "sala, cômodo", "(physics) space", "espaço"], ["Größe", "size", "tamanho", "quantity", "grandeza"],
    ["Zug", "train", "trem", "pull (force", "tração (força que puxa)"], ["Reihe", "row", "fila, fileira", "(mathematics) series", "série"],
]
_apx = DL["falsos_amigos"]; _lin = {r["de"]: r for r in _apx["linhas"]}
_nl0, _vl0 = set(NOML), set(VERBL)
_fa = faz_voc([[w, cl, en_, pt_, "falsos amigos"] for w, cl, en_, pt_, ing, ingpt in FA_PT] + [[w, "Noun", enB, ptB, "dois sentidos"] for w, enA, ptA, enB, ptB in DS_PT], "DL07")
NOMF = {w: NOML.pop(w) for w in list(NOML) if w not in _nl0}; VERBF = {w: VERBL.pop(w) for w in list(VERBL) if w not in _vl0}
ARMA = []; _porw = {x["w"]: x for x in _fa}
for w, cl, en_, pt_, ing, ingpt in FA_PT:
    x = _porw.get(w); r = _lin.get(w)
    if not x: continue
    if not r: erros.append("FA_PT: %s não está no apêndice" % w); continue
    if not palavra_en([r["en_de"]], en_): erros.append("FA_PT: %s: '%s' não está na coluna 2 do apêndice (%s)" % (w, en_, r["en_de"])); continue
    if not palavra_en([r["en"]], ing): erros.append("FA_PT: %s: '%s' não está na coluna 3 do apêndice (%s)" % (w, ing, r["en"])); continue
    ARMA.append(dict(x, tipo="falso", ing=ing, ingPt=ingpt, ingDe=r["de_en"], apx=r["en_de"]))
for w, enA, ptA, enB, ptB in DS_PT:
    x = _porw.get(w); p_ = D["palavras"].get(w)
    if not x or not p_: continue
    dA = [d for e in p_["entradas"] if e["classe"] == "Noun" for d in e["defs"] if palavra_en([d], enA)]
    dB = [d for e in p_["entradas"] if e["classe"] == "Noun" for d in e["defs"] if palavra_en([d], enB)]
    if not dA or not dB: erros.append("DS_PT: %s sem os dois sentidos no verbete ('%s': %d, '%s': %d)" % (w, enA, len(dA), enB, len(dB))); continue
    if dA[0] == dB[0]: erros.append("DS_PT: %s: as duas chaves caem na mesma definição (%s)" % (w, dA[0][:60])); continue
    ARMA.append(dict(x, tipo="dois", en=dB[0][:110], rot=rotulo(dB[0]), comum=ptA, comumEn=dA[0][:110], comumRot=rotulo(dA[0])))
# a divergência: o apêndice dá schmal como falso amigo de "small"; o verbete de schmal traz "small" numa definição
_rs = _lin.get("schmal"); _ps = D["palavras"].get("schmal")
_ds = [d for e in (_ps or {"entradas": []})["entradas"] for d in e["defs"] if palavra_en([d], "small")]
if not _rs or not _ds or not palavra_en([_rs["en"]], "small"): erros.append("DL07: a divergência de schmal não está como esperado")
FALS = {"url": _apx.get("url", ""), "fonte": _apx.get("fonte", ""), "cab": _apx.get("cab", []), "n": len(_apx["linhas"]),
        "diverg": {"w": "schmal", "apx": _rs["en_de"], "ing": _rs["en"], "ingDe": _rs["de_en"], "verbete": _ds[0][:110]} if _rs and _ds else None,
        "resto": [{"de": r["de"], "en_de": r["en_de"], "en": r["en"], "de_en": r["de_en"]} for r in _apx["linhas"] if r["de"] not in {x["w"] for x in ARMA} and r["de"] != "schmal"]}
conf.append(("DL07: %d falsos amigos (apêndice e verbete) e %d palavras de dois sentidos; o apêndice tem %d linhas" % (sum(1 for x in ARMA if x["tipo"] == "falso"), sum(1 for x in ARMA if x["tipo"] == "dois"), FALS["n"]), len(ARMA) == len(FA_PT) + len(DS_PT) and FALS["n"] == 64))

# =====================================================================================================================
# DL08: LER UM TEXTO CIENTÍFICO. Texto: A. Einstein, "Zur Elektrodynamik bewegter Körper" (1905), introdução e começo do § 1
# (Wikisource em alemão, grafia do original), com a tradução inglesa de Meghnad Saha (1920, Wikisource em inglês); as duas em
# domínio público, como a própria página da tradução declara (dadosDL.json, textos.einstein.dominio).
# CI_FR: [frase alemã literal (tem de estar no trecho da fonte), frase inglesa de Saha (idem), tradução do site (feita do
#         alemão), [[verbo conjugado, infinitivo, papel p | c | r | s, conector ou None, partícula separada ou None]]]
#   papel: p = oração principal; c = condição com o verbo na frente (sem wenn); r = relativa; s = subordinada com conjunção.
#   O gerador confere: o verbo é forma conjugada do infinitivo (tabela do dicionário); a partícula está na frase depois dele;
#   o conector está na frase antes dele.
# CI_PT: glossário das palavras que os outros bancos não têm: [palavra do dicionário, classe, palavra em inglês que tem de
#         estar numa definição, tradução do site]. CI_FORMAS: [forma como está no texto, palavra do dicionário]; conferida
#         contra a tabela (substantivo, verbo) ou pela regra de letras "adjetivo + terminação" (adjetivo).
CI_FR = [
 ["Man denke z. B. an die elektrodynamische Wechselwirkung zwischen einem Magneten und einem Leiter.", "Let us think of the mutual action between a magnet and a conductor.",
  "Pense-se, por exemplo, na interação eletrodinâmica entre um ímã e um condutor.", [["denke", "denken", "p", None, None]]],
 ["Bewegt sich nämlich der Magnet und ruht der Leiter, so entsteht in der Umgebung des Magneten ein elektrisches Feld von gewissem Energiewerte, welches an den Orten, wo sich Teile des Leiters befinden, einen Strom erzeugt.",
  "If, for example, the magnet moves and the conductor is at rest, then an electric field of certain energy-value is produced in the neighbourhood of the magnet, which excites a current in those parts of the field where a conductor exists.",
  "Pois, se o ímã se move e o condutor está em repouso, surge na vizinhança do ímã um campo elétrico de certo valor de energia, que produz uma corrente nos lugares onde há partes do condutor.",
  [["Bewegt", "bewegen", "c", None, None], ["ruht", "ruhen", "c", None, None], ["entsteht", "entstehen", "p", None, None], ["befinden", "befinden", "s", "wo", None], ["erzeugt", "erzeugen", "r", "welches", None]]],
 ["Die zu entwickelnde Theorie stützt sich — wie jede andere Elektrodynamik — auf die Kinematik des starren Körpers, da die Aussagen einer jeden Theorie Beziehungen zwischen starren Körpern (Koordinatensystemen), Uhren und elektromagnetischen Prozessen betreffen.",
  "Like every other theory in electrodynamics, the theory is based on the kinematics of rigid bodies; in the enunciation of every theory, we have to do with relations between rigid bodies (co-ordinate system), clocks, and electromagnetic processes.",
  "A teoria a ser desenvolvida apoia-se, como qualquer outra eletrodinâmica, na cinemática do corpo rígido, pois as afirmações de toda teoria dizem respeito a relações entre corpos rígidos (sistemas de coordenadas), relógios e processos eletromagnéticos.",
  [["stützt", "stützen", "p", None, None], ["betreffen", "betreffen", "s", "da", None]]],
 ["Es liege ein Koordinatensystem vor, in welchem die Newtonschen mechanischen Gleichungen gelten.", "Let us have a co-ordinate system, in which the Newtonian equations hold.",
  "Seja dado um sistema de coordenadas no qual valem as equações mecânicas de Newton.", [["liege", "vorliegen", "p", None, "vor"], ["gelten", "gelten", "r", "welchem", None]]],
 ["Wollen wir die Bewegung eines materiellen Punktes beschreiben, so geben wir die Werte seiner Koordinaten in Funktion der Zeit.", "If we wish to describe the motion of a material point, the values of its coordinates must be expressed as functions of time.",
  "Se queremos descrever o movimento de um ponto material, damos os valores de suas coordenadas em função do tempo.", [["Wollen", "wollen", "c", None, None], ["geben", "geben", "p", None, None]]],
 ["Wir haben zu berücksichtigen, daß alle unsere Urteile, in welchen die Zeit eine Rolle spielt, immer Urteile über gleichzeitige Ereignisse sind.", "We have to take into consideration the fact that those of our conceptions, in which time plays a part, are always conceptions of synchronism.",
  "Temos de levar em conta que todos os nossos juízos em que o tempo desempenha um papel são sempre juízos sobre acontecimentos simultâneos.", [["haben", "haben", "p", None, None], ["spielt", "spielen", "r", "welchen", None], ["sind", "sein", "s", "daß", None]]],
 ["Wenn ich z. B. sage: „Jener Zug kommt hier um 7 Uhr an,“ so heißt dies etwa: „Das Zeigen des kleinen Zeigers meiner Uhr auf 7 und das Ankommen des Zuges sind gleichzeitige Ereignisse.“",
  "For example, we say that a train arrives here at 7 o'clock ; this means that the exact pointing of the little hand of my watch to 7, and the arrival of the train are synchronous events.",
  "Quando digo, por exemplo, \"aquele trem chega aqui às 7 horas\", isso quer dizer mais ou menos: \"o ponteiro pequeno do meu relógio apontar para o 7 e o trem chegar são acontecimentos simultâneos\".",
  [["sage", "sagen", "s", "Wenn", None], ["kommt", "ankommen", "p", None, "an"], ["heißt", "heißen", "p", None, None], ["sind", "sein", "p", None, None]]],
]
CI_PT = [
 ["Wechselwirkung", "Noun", "interaction", "interação"], ["Leiter", "Noun", "conductor", "condutor"], ["Umgebung", "Noun", "vicinity", "vizinhança, arredores"], ["Ort", "Noun", "place", "lugar"],
 ["Elektrodynamik", "Noun", "electrodynamics", "eletrodinâmica"], ["Aussage", "Noun", "statement", "afirmação"], ["Beziehung", "Noun", "relation", "relação"], ["Koordinatensystem", "Noun", "coordinate system", "sistema de coordenadas"],
 ["Prozess", "Noun", "process", "processo"], ["Koordinate", "Noun", "coordinate", "coordenada"], ["Urteil", "Noun", "judgement", "juízo, julgamento"], ["Rolle", "Noun", "role", "papel (eine Rolle spielen: desempenhar um papel)"],
 ["Ereignis", "Noun", "event", "acontecimento, evento"], ["Zeiger", "Noun", "hand (of a clock or watch)", "ponteiro"],
 ["ruhen", "Verb", "to rest", "repousar, estar em repouso"], ["befinden", "Verb", "to be located", "sich befinden: encontrar-se, estar"], ["erzeugen", "Verb", "to produce", "produzir, gerar"], ["stützen", "Verb", "to support", "apoiar (sich stützen auf: apoiar-se em)"],
 ["betreffen", "Verb", "to concern", "dizer respeito a"], ["vorliegen", "Verb", "to be present", "estar presente, haver"], ["entwickeln", "Verb", "to develop", "desenvolver"], ["berücksichtigen", "Verb", "take into account", "levar em conta"], ["zeigen", "Verb", "to point", "apontar; mostrar"], ["gelten", "Verb", "to be valid", "valer, ser válido"], ["beschreiben", "Verb", "to describe", "descrever"], ["ankommen", "Verb", "to arrive", "chegar"], ["Teil", "Noun", "part", "parte"], ["jeder", "Determiner", "every", "cada, todo"], ["jener", "Pronoun", "that", "aquele"],
 ["elektrodynamisch", "Adjective", "electrodynamic", "eletrodinâmico"], ["elektrisch", "Adjective", "electric", "elétrico"], ["gewiss", "Adjective", "certain", "certo, determinado"], ["mechanisch", "Adjective", "mechanical", "mecânico"],
 ["materiell", "Adjective", "material", "material"], ["gleichzeitig", "Adjective", "simultaneous", "simultâneo"], ["starr", "Adjective", "rigid", "rígido"], ["elektromagnetisch", "Adjective", "electromagnetic", "eletromagnético"], ["anderer", "Adjective", "other", "outro"],
 ["daß", "Conjunction", "spelling of dass", "que (grafia antiga de dass)"],
]
CI_FORMAS = [["elektrodynamische", "elektrodynamisch"], ["Wechselwirkung", "Wechselwirkung"], ["Leiter", "Leiter"], ["Leiters", "Leiter"], ["ruht", "ruhen"], ["Umgebung", "Umgebung"], ["elektrisches", "elektrisch"], ["gewissem", "gewiss"],
 ["Orten", "Ort"], ["befinden", "befinden"], ["erzeugt", "erzeugen"], ["entwickelnde", "entwickeln"], ["stützt", "stützen"], ["andere", "anderer"], ["Elektrodynamik", "Elektrodynamik"], ["starren", "starr"], ["Aussagen", "Aussage"],
 ["Beziehungen", "Beziehung"], ["Koordinatensystemen", "Koordinatensystem"], ["Koordinatensystem", "Koordinatensystem"], ["Prozessen", "Prozess"], ["betreffen", "betreffen"], ["liege", "vorliegen"], ["mechanischen", "mechanisch"],
 ["materiellen", "materiell"], ["Koordinaten", "Koordinate"], ["berücksichtigen", "berücksichtigen"], ["daß", "daß"], ["Urteile", "Urteil"], ["Rolle", "Rolle"], ["gleichzeitige", "gleichzeitig"], ["Ereignisse", "Ereignis"],
 ["Zeigers", "Zeiger"], ["Zeigen", "zeigen"], ["gelten", "gelten"], ["beschreiben", "beschreiben"], ["Ankommen", "ankommen"], ["Teile", "Teil"], ["jede", "jeder"], ["jeden", "jeder"], ["Jener", "jener"], ["elektromagnetischen", "elektromagnetisch"]]
CI_PAPEL = {"p": "oração principal", "c": "condição com o verbo na frente", "r": "oração relativa", "s": "subordinada com conjunção"}
_e8 = DL["textos"].get("einstein"); CIEN = None; NOMT = {}; VERBT = {}
if not _e8: erros.append("DL08: texto de Einstein não baixado")
else:
    _nl0, _vl0 = set(NOML), set(VERBL)
    _gl = faz_voc([[w, cl, en_, pt_, CL_PT[cl]] for w, cl, en_, pt_ in CI_PT], "DL08")
    NOMT = {w: NOML.pop(w) for w in list(NOML) if w not in _nl0}; VERBT = {w: VERBL.pop(w) for w in list(VERBL) if w not in _vl0}
    _tv8 = dict(TV10); _tv8.update(VERBL); _tv8.update(VERBF); _tv8.update(VERBT)
    _nm8 = dict(BANCO8); _nm8.update(NOML); _nm8.update(NOMT)
    _glw = {x["w"]: x for x in _gl}; GLOS8 = {}
    def _fin8(x): return set(finitas16(x, False))
    for forma, lema in CI_FORMAS:
        g = _glw.get(lema)
        if not g: erros.append("CI_FORMAS: %s sem entrada em CI_PT" % lema); continue
        como = None
        if g["cl"] == "substantivo":
            cel = {re.sub(r"\d+$", "", v.strip()) for c in _nm8[lema]["decl"].values() for t in c if t for v in t.split(",")}
            if forma in cel: como = "forma da tabela de declinação"
        elif g["cl"] == "verbo":
            x = _tv8[lema]; fs = _fin8(x)
            if forma in fs or any(f.split(" ")[0] == forma for f in fs if " " in f): como = "forma conjugada (tabela do dicionário)"
            elif forma == lema: como = "infinitivo"
            elif forma[0].isupper() and forma.lower() == lema: como = "infinitivo escrito com maiúscula, usado como substantivo (leitura do site)"
            elif any(forma.startswith(p1) and forma[len(p1):] in ("e", "en", "em", "er", "es") for p1 in x.get("part1", [])): como = "particípio I (%s) + terminação de adjetivo" % x["part1"][0]
        elif g["cl"] == "adjetivo":
            base = lema[:-2] if lema == "anderer" else lema
            if forma.lower().startswith(base) and forma.lower()[len(base):] in ("", "e", "en", "em", "er", "es"): como = "adjetivo + terminação (regra de letras do site)" if forma.lower() != lema else "forma do dicionário"
        elif g["cl"] in ("determinante", "pronome") and lema.endswith("er"):
            if forma.lower().startswith(lema[:-2]) and forma.lower()[len(lema) - 2:] in ("e", "en", "em", "er", "es"): como = "forma do dicionário" if forma.lower() == lema else "mesma palavra com outra terminação (regra de letras do site)"
        else:
            if forma == lema: como = "forma do dicionário"
        if not como: erros.append("CI_FORMAS: '%s' não conferida como forma de %s" % (forma, lema)); continue
        GLOS8[forma] = {"lema": lema, "cl": g["cl"], "pt": g["pt"], "en": g["en"], "como": como, "url": g["url"]}
        if g.get("g"): GLOS8[forma]["g"] = g["g"]
    CIF = []; _pal8 = lambda s: re.findall(r"[A-Za-zÄÖÜäöüß]+", s)
    for fr, en_, pt_, vbs in CI_FR:
        if fr not in _e8["de"]: erros.append("CI_FR: frase alemã fora do trecho da fonte: " + fr[:50]); continue
        if en_ not in _e8["en"]: erros.append("CI_FR: frase inglesa fora da tradução de Saha: " + en_[:50]); continue
        toks = _pal8(fr); V8 = []; cur = 0; ruim = False
        for vb, lema, papel, con, part in vbs:
            x = _tv8.get(lema)
            if not x: erros.append("CI_FR: verbo %s fora das tabelas" % lema); ruim = True; break
            if vb not in toks[cur:]: erros.append("CI_FR: '%s' fora de ordem em: %s" % (vb, fr[:40])); ruim = True; break
            i = toks.index(vb, cur); fs = _fin8(x); cands = [vb, vb[0].lower() + vb[1:]] if i == 0 else [vb]
            if part: okv = any(c + " " + part in fs for c in cands) and part in toks[i + 1:]
            else: okv = any(c in fs for c in cands) and not x.get("sep")
            if not okv: erros.append("CI_FR: '%s'%s não é forma conjugada de %s" % (vb, " … " + part if part else "", lema)); ruim = True; break
            if papel not in CI_PAPEL or (papel in "pc") != (con is None): erros.append("CI_FR: papel ou conector de '%s'" % vb); ruim = True; break
            if con and con not in toks[:i]: erros.append("CI_FR: conector '%s' não vem antes de '%s'" % (con, vb)); ruim = True; break
            V8.append({"t": vb, "i": i, "lema": lema, "pt": x.get("pt") or (_glw.get(lema) or {}).get("pt"), "papel": papel, "con": con, "part": part, "ip": (len(toks) - 1 - toks[::-1].index(part)) if part else None}); cur = i + 1
        if ruim: continue
        CIF.append({"de": fr, "en": en_, "pt": pt_, "verbos": V8, "n": len(toks)})
    conf.append(("DL08: 7 frases do texto de Einstein, com alemão e inglês literais da fonte e %d verbos conjugados conferidos" % sum(len(f["verbos"]) for f in CIF), len(CIF) == len(CI_FR) or bool(erros)))
    conf.append(("DL08: glossário com %d formas conferidas de %d palavras" % (len(GLOS8), len(_gl)), len(GLOS8) == len(CI_FORMAS) or bool(erros)))
    CIEN = {"tit": _e8["titulo"], "titEn": _e8["titulo_en"], "fonteDe": _e8["fonte_de"], "fonteEn": _e8["fonte_en"], "urlDe": _e8["url_de"], "urlEn": _e8["url_en"], "grafia": _e8["grafia"], "notaEn": _e8["nota_en"], "dominio": _e8["dominio"],
            "nDe": len(_e8["de"].split()), "frases": CIF, "glos": GLOS8, "papeis": CI_PAPEL, "cond": L_COND}

# uma chave repetida no dicionário de saída apaga a outra sem aviso (aconteceu com "PASS": a passiva apagou o passado; quem acusou foi o gera-indice)
_ls = [l for l in open(os.path.abspath(__file__), encoding="utf-8").read().split("\n") if l.startswith("sai = {")]
_ks = re.findall(r'(?:\{|, )"([A-Z][A-Z0-9_]*)": ', _ls[0]) if len(_ls) == 1 else []
conf.append(("chaves de dados.js sem repetição: %s" % sorted(k for k in set(_ks) if _ks.count(k) > 1), len(_ls) == 1 and len(_ks) == len(set(_ks)) and len(_ks) > 20))

for msg, okk in conf:
    if not okk: erros.append("conferência falhou: " + msg)

if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit("%d erros: dados.js NÃO foi gravado" % len(erros))
sai = {"ALF": ALF, "CONS": CONS, "VOG": VOG, "SONS": SONS, "NOTAS": NOTAS, "PAL": PAL, "NOM": NOM, "GENERO": GENERO, "CLASSES": CLASSES, "COMP": COMP, "DERIV": DERIV, "FORMAS": FORMAS, "ART": ART, "DET": DET, "NOM2": NOM2, "NOM3": NOM3, "NOM4": NOM4, "NOM5": NOM5, "NOM6": NOM6, "PREPS": PREPS, "VERB5": VERB5, "NOM7": NOM7, "RFX": RFX, "ORDEM": ORDEM, "VERB6": VERB6, "SUB": SUB, "VERB7": VERB7, "REL": REL, "VERB8": VERB8, "NOM8": NOM8, "PASSV": PASSV, "VERB9": VERB9, "KONJ1": KONJ1, "NUMS": NUMS, "VERB10": VERB10, "LEIT": LEIT, "VOCM": VOCM, "VOCF": VOCF, "NOML": NOML, "VERBL": VERBL, "NOMC": NOMC, "NOMP": NOMP, "CPS": CPS, "ARMA": ARMA, "FALS": FALS, "NOMF": NOMF, "VERBF": VERBF, "CIEN": CIEN, "NOMT": NOMT, "VERBT": VERBT, "ADJ": ADJ, "ADJS": ADJS, "PRONS": PRONS, "VERB": VERB, "VERBS": VERBS, "VERB2": VERB2, "SEPS": SEPS, "VERB3": VERB3, "PASS": PASS, "VERB4": VERB4, "FUT": FUT, "MODS": MODS, "CASOS": CASOS, "gerado": D["gerado"]}
dest = os.path.join(RAIZ, "assets", "sims", "alemao", "dados.js"); os.makedirs(os.path.dirname(dest), exist_ok=True)
open(dest, "w", encoding="utf-8").write("/* GERADO por tools/alemao/gera-alemao.py a partir de tools/alemao/dadosD.json. NÃO editar à mão: corrigir no gerador e rodar de novo.\n   Fontes: Wikipedia em inglês (German orthography; Help:IPA/Standard German) e Wiktionary em inglês (um verbete por palavra). CC BY-SA 4.0.\n   A tradução para o português é do site; o resto é cópia da fonte. */\n(function () { const SIM = (window.SIM = window.SIM || {}); SIM.DE = " + json.dumps(sai, ensure_ascii=False, separators=(",", ":")) + "; })();\n")
print("dados.js gravado: %d letras, %d linhas de consoantes, %d de vogais, %d sons, %d frases, %d palavras e mais %d substantivos (%d compostos, %d derivados); %d conferências cruzadas sem falha" % (len(ALF), len(CONS), len(VOG), len(SONS), len(NOTAS), len(PAL), len(NOM), len(COMP), len(DERIV), len(conf)))
