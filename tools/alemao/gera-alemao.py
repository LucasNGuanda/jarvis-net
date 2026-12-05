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

for msg, okk in conf:
    if not okk: erros.append("conferência falhou: " + msg)

if erros:
    print("\n".join("ERRO " + e for e in erros)); sys.exit("%d erros: dados.js NÃO foi gravado" % len(erros))
sai = {"ALF": ALF, "CONS": CONS, "VOG": VOG, "SONS": SONS, "NOTAS": NOTAS, "PAL": PAL, "NOM": NOM, "GENERO": GENERO, "CLASSES": CLASSES, "COMP": COMP, "DERIV": DERIV, "FORMAS": FORMAS, "ART": ART, "DET": DET, "gerado": D["gerado"]}
dest = os.path.join(RAIZ, "assets", "sims", "alemao", "dados.js"); os.makedirs(os.path.dirname(dest), exist_ok=True)
open(dest, "w", encoding="utf-8").write("/* GERADO por tools/alemao/gera-alemao.py a partir de tools/alemao/dadosD.json. NÃO editar à mão: corrigir no gerador e rodar de novo.\n   Fontes: Wikipedia em inglês (German orthography; Help:IPA/Standard German) e Wiktionary em inglês (um verbete por palavra). CC BY-SA 4.0.\n   A tradução para o português é do site; o resto é cópia da fonte. */\n(function () { const SIM = (window.SIM = window.SIM || {}); SIM.DE = " + json.dumps(sai, ensure_ascii=False, separators=(",", ":")) + "; })();\n")
print("dados.js gravado: %d letras, %d linhas de consoantes, %d de vogais, %d sons, %d frases, %d palavras e mais %d substantivos (%d compostos, %d derivados); %d conferências cruzadas sem falha" % (len(ALF), len(CONS), len(VOG), len(SONS), len(NOTAS), len(PAL), len(NOM), len(COMP), len(DERIV), len(conf)))
