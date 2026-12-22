#!/usr/bin/env python3
"""Gera assets/sims/abaco/dados.js (SIM.ABL) a partir de tools/abaco/dadosAB.json. Só grava sem erro.
Confere:
  - cada linha da tabela de regras da fonte, lida palavra por palavra, aplicada CONTA POR CONTA (conta de 5 e contas de 1) em todo
    algarismo em que ela é a regra a usar: nenhuma conta pode ser tirada se não estiver lá, nem posta se não houver lugar, e o
    resultado tem de ser a conta certa (com o vai-um ou o empresta-um); e toda situação não trivial tem uma linha da fonte;
  - os métodos do site (divisão, multiplicação, raiz quadrada) refazem os estados do ábaco das tabelas da fonte, na ordem;
  - a tabela da teoria da raiz (x, y, r) e o exemplo 345 × 6789;
  - as traduções: toda nota tem tradução, e toda tradução tem nota.
As traduções para o português são do site."""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
D = json.load(open(os.path.join(AQUI, "dadosAB.json"), encoding="utf-8"))
erros = []

NOTAS_PT = {
  "wp_cinco": "uma conta separada, que vale cinco, chamada",
  "wp_um": "quatro contas, cada uma valendo um, chamadas",
  "wp_nomes": "go-dama (a conta de cinco)",
  "wp_nomes2": "ichi-dama (as contas de um)",
  "wp_barra": "As contas de cada haste são separadas por uma barra, chamada barra de contagem.",
  "wp_impar": "O número de hastes de um soroban é sempre ímpar e nunca menor que sete.",
  "wp_13": "Os modelos básicos costumam ter treze hastes.",
  "wp_bicone": "As contas costumam ser bicônicas (com a forma de dois cones juntos).",
  "wp_ponto": "um ponto marcando a cada três hastes do soroban",
  "wp_grupos": "As hastes de unidade à esquerda da escolhida também ajudam no valor posicional, marcando os grupos do número (milhares, milhões etc.).",
  "wp_digito": "cada haste pode representar um único algarismo, de 0 a 9",
  "wp_liga": "Movendo as contas em direção à barra, elas ficam na posição \"ligada\", isto é, passam a valer.",
  "wp_liga2": "Para a conta de cinco, isso quer dizer descer; para as contas de um, subir.",
  "wp_casas": "o algarismo mais à direita representa as unidades, o da esquerda dele as dezenas etc.",
  "wp_8036": "O número 8036, por exemplo, é representado pela configuração a seguir.",
  "wp_unidade": "Quem usa o soroban escolhe livremente qual haste é a das unidades; em geral é uma das hastes marcadas com um ponto.",
  "wp_decimais": "Os algarismos à direita das unidades são decimais: décimos, centésimos etc.",
  "wp_8036b": "Para transformar 8036 em 80,36, por exemplo, põem-se os algarismos de modo que o 0 caia numa haste com ponto.",
  "wp_decimal_md": "Todo número que fica nas hastes à direita da haste escolhida é parte decimal da resposta, a menos que o número faça parte de uma divisão ou de uma multiplicação.",
  "wp_complemento": "a soma e a subtração básicas usam um número complementar para somar ou tirar dez no vai-um.",
  "wp_tabuada": "recomendou métodos chamados padrão, tanto para multiplicar quanto para dividir, que só exigem a tabuada.",
  "wp_varios": "o que permite calcular com mais algarismos ou mostrar vários números diferentes ao mesmo tempo",
  "wp_biquinario": "O soroban usa um sistema decimal codificado em bi-quinário (dois e cinco).",
  "wp_anzan": "Pede-se aos alunos que resolvam contas de cabeça, imaginando o soroban e mexendo as contas em pensamento.",
  "in_41": "O ábaco moderno é do tipo 4+1, isto é, tem quatro contas na parte de baixo e uma na de cima.",
  "in_basta": "Isso é tudo o que é preciso para fazer contas com números decimais no ábaco.",
  "so_juntar": "a soma é feita juntando os grupos de contas que representam as duas parcelas, e a subtração tirando, do grupo que representa o minuendo, um grupo que representa o subtraendo.",
  "so_so": "Somar e subtrair são as duas únicas operações possíveis em qualquer tipo de ábaco. Todo o resto tem de ser decomposto numa sequência de somas e subtrações.",
  "so_esquerda": "Quem já estudou o ábaco moderno sabe muito bem por que é melhor fazer a conta da esquerda para a direita.",
  "so_triviais": "A tabela acima não traz as regras triviais, por exemplo \"para somar dois, ligue duas contas de baixo\" ou \"para tirar 6, desligue uma conta de cima e uma de baixo\".",
  "so_naotriv": "Quando não dá para usar essas regras porque não temos as contas necessárias, aí usamos as regras não triviais da tabela.",
  "so_versos": "em vez disso, decoravam uma série de regras, versos ou rimas, frases curtas em chinês que diziam que contas mexer para somar ou tirar um algarismo de outro",
  "so_150": "Ao todo, aprender o básico do ábaco exigia decorar cerca de 150 regras, recitadas ou cantadas enquanto se aplicavam.",
  "so_livreto": "Aqui estão regras, rimas e versos que aparecem nele, e cuja interpretação fica para o leitor.",
  "ex_123": "somar esse número nove vezes num ábaco zerado até chegar a 1111111101 e depois tirá-lo nove vezes até o ábaco ficar zerado de novo",
  "ex_erro": "se não voltarmos ao valor inicial (zero), é sinal de que erramos",
  "ex_pares": "ele não usa todos os pares de algarismos (por exemplo, nunca se soma 3 a um 5)",
  "ex_fundo": "Em vez de começar com o ábaco zerado, podemos encher 9 hastes com um algarismo (111111111, 222222222 etc.); isso multiplica por 10 o número de exercícios à nossa disposição.",
  "mu_parciais": "Fazemos essa multiplicação somando os 12 produtos parciais que saem da expansão.",
  "mu_inversas": "Somar e subtrair são operações inversas, no sentido de que uma desfaz o efeito da outra, devolvendo o resultado ao primeiro número.",
  "mu_inversas2": "Por sua vez, multiplicar e dividir também são operações inversas.",
  "di_md": "é o que se ensina hoje porque é o mais parecido com a divisão no papel. Esse método de divisão se baseia na tabuada.",
  "dm_corrige": "Um dos pontos-chave de aprender o ábaco é perceber que ele deixa corrigir algumas coisas muito depressa e sem deixar rastro, e isso é especialmente útil na divisão.",
  "dm_provisorio": "escolhemos um algarismo provisório aproximado, simplificando o problema original para 63 ÷ 7",
  "dm_certo": "O algarismo provisório do quociente está certo.",
  "dm_baixa": "Ele é grande demais, e temos de baixá-lo.",
  "dm_sobe": "Ele é pequeno demais, e temos de subi-lo.",
  "dm_escrita": "A divisão moderna é o mais perto da divisão longa escrita que se pode fazer no ábaco.",
  "ra_pares": "Separemos os algarismos em grupos de dois, a partir da vírgula, desta maneira.",
  "ra_maior": "isto é, y é o maior inteiro cujo quadrado não passa de x",
  "ra_tabela": "usando a tabela de quadrados a seguir, fácil de guardar de cabeça, porque é só um pedaço da tabuada",
  "ra_b": "Para achar b, temos de escolher o maior algarismo de 0 a 9 tal que",
  "ra_le": "O lado esquerdo da expressão pode ser visto simplesmente como o resto anterior com o grupo de dois algarismos seguinte colado nele, e o parêntese do último termo como o dobro da raiz anterior com o algarismo b colado nele.",
  "ra_aprox": "mas, como ainda não sabemos b, aproximamos usando só a parte principal do divisor",
  "ra_verifica": "Conferir se o valor assim obtido está certo, ou, quando for o caso, corrigi-lo para cima ou para baixo.",
}
for k in D["notas"]:
  if k not in NOTAS_PT: erros.append("nota sem tradução: " + k)
for k in NOTAS_PT:
  if k not in D["notas"]: erros.append("tradução sem nota: " + k)

# ---------- regras da fonte ----------
NUM = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10}
def le_regra(txt, op):
  """'Six ; raise one, cancel five, forward ten' → (6, [('raise',1),('cancel',5),('forward',10)])"""
  t = re.sub(r"\s*\([^)]*\)", "", txt).strip().rstrip(".")
  cab, resto = t.split(";", 1)
  d = NUM[cab.strip().lower()]
  acoes = []
  for parte in resto.split(","):
    w = parte.strip().lower().rstrip(".").split()
    if len(w) != 2 or w[0] not in ("lower", "cancel", "forward", "raise", "return") or w[1] not in NUM: erros.append("ação desconhecida: " + parte); continue
    acoes.append((w[0], NUM[w[1]]))
  return d, acoes

PT_ACAO = {("lower", 5): "desça a conta de 5", ("forward", 10): "passe 1 para a haste da esquerda (vai-um)", ("cancel", 10): "tire 1 da haste da esquerda (empresta-um)"}
def pt_acao(v, n):
  if (v, n) in PT_ACAO: return PT_ACAO[(v, n)]
  if v == "cancel": return "tire %d desta haste" % n
  if v == "raise": return "suba %d %s de 1" % (n, "conta" if n == 1 else "contas")
  if v == "return": return "devolva %d a esta haste" % n
  erros.append("sem tradução: %s %d" % (v, n)); return ""

REGRAS = []
for lin in D["regras"]:
  for col, op in ((0, "+"), (1, "-")):
    d, ac = le_regra(lin[col], op)
    REGRAS.append({"op": op, "d": d, "en": lin[col].strip(), "acoes": [list(a) for a in ac], "pt": ", ".join(pt_acao(*a) for a in ac)})

# ---------- modelo das contas (o mesmo do site, reescrito aqui à parte) ----------
def cu(x): return (1 if x >= 5 else 0, x % 5)
def pode_por(a, n):  # trivial: ligar contas
  c, u = cu(a); cn, un = cu(n); return c + cn <= 1 and u + un <= 4
def pode_tirar(a, n):
  c, u = cu(a); cn, un = cu(n); return cn <= c and un <= u
def regra_usada(a, d, op):
  """que linha da fonte vale para somar (ou tirar) d de uma haste com a; None = regra trivial"""
  if op == "+":
    if a + d <= 9: return None if pode_por(a, d) else ("+", d, "cinco")
    return ("+", d, "dez") if pode_tirar(a, 10 - d) else ("+", d, "dez+cinco")
  if a >= d: return None if pode_tirar(a, d) else ("-", d, "cinco")
  return ("-", d, "dez") if pode_por(a, 10 - d) else ("-", d, "dez+cinco")
def tipo_linha(r):
  v = [a[0] for a in r["acoes"]]
  if "forward" in v or ["cancel", 10] in r["acoes"]: return "dez+cinco" if len(v) == 3 else "dez"
  return "cinco"
def aplica(a, r):
  """aplica a linha conta por conta; devolve (algarismo, vai) ou None se alguma ação for impossível"""
  c, u = cu(a); vai = 0
  for v, n in r["acoes"]:
    if v == "lower":
      if c: return None
      c = 1
    elif v == "forward": vai += 1
    elif v == "cancel" and n == 10: vai -= 1
    elif v == "cancel":
      cn, un = cu(n)
      if cn > c or un > u: return None
      c -= cn; u -= un
    elif v in ("raise", "return"):
      cn, un = cu(n)
      if c + cn > 1 or u + un > 4: return None
      c += cn; u += un
  return 5 * c + u, vai
usadas = set()
for op in "+-":
  for a in range(10):
    for d in range(1, 10):
      q = regra_usada(a, d, op)
      certo = (a + d) % 10 if op == "+" else (a - d) % 10
      vai = (1 if a + d >= 10 else 0) if op == "+" else (-1 if a < d else 0)
      if q is None: continue
      cand = [i for i, r in enumerate(REGRAS) if r["op"] == op and r["d"] == d and tipo_linha(r) == q[2]]
      if len(cand) != 1: erros.append("sem linha única para %d %s %d (%s): %s" % (a, op, d, q[2], cand)); continue
      res = aplica(a, REGRAS[cand[0]])
      if res != (certo, vai): erros.append("linha %s não dá certo em %d %s %d: %s" % (REGRAS[cand[0]]["en"], a, op, d, res))
      usadas.add(cand[0])
nao = [REGRAS[i]["en"] for i in range(len(REGRAS)) if i not in usadas]
if nao: erros.append("linhas da fonte nunca usadas: %s" % nao)
for r in REGRAS: r["tipo"] = tipo_linha(r)

# ---------- métodos do site (os mesmos de assets/sims/abaco/nucleo.js), reescritos aqui ----------
def soma_em(st, k, v, lo):
  """soma v (pode ser negativo) ao número das hastes lo … k (k = a das unidades dele); False, sem mexer, se não der
  (ficaria negativo ou passaria da haste lo)"""
  n = 0
  for x in st[lo:k + 1]: n = n * 10 + x
  n += v
  if n < 0 or n >= 10 ** (k + 1 - lo): return False
  for i in range(k, lo - 1, -1): st[i] = n % 10; n //= 10
  return True
def divide(dvd, dvs, N=13):
  """divisão moderna da fonte: divisor em A…, dividendo a partir da haste len(divisor)+3; devolve a lista de estados"""
  st = [0] * N; m = len(str(dvs)); dd = [int(c) for c in str(dvs)]
  for i, c in enumerate(str(dvs)): st[i] = int(c)
  ini = m + 3
  for i, c in enumerate(str(dvd)): st[ini + i] = int(c)
  ests = [st[:]]; fim = ini + len(str(dvd)) - 1; k = None
  def num(a, b):
    n = 0
    for x in st[a:b + 1]: n = n * 10 + x
    return n
  while True:
    L = next((i for i in range(ini if k is None else k + 1, N) if st[i]), None)
    if L is None: break
    # quociente uma haste à esquerda do resto (o divisor não cabe nos primeiros algarismos) ou duas (cabe)
    kk = L - 2 if num(L, L + m - 1) >= dvs else L - 1
    if kk + 1 + m > fim: break
    k = kk
    alvo = num(k + 1, k + 1 + m)
    q = min(9, num(k + 1, k + 2) // dd[0]) if dd[0] else 9
    q = max(q, 1)
    st[k] = q; ests.append(st[:])
    j = 0
    while j < m:
      if not soma_em(st, k + 2 + j, -q * dd[j], k + 1):
        q -= 1; st[k] = q; ests.append(st[:])
        for jj in range(j): soma_em(st, k + 2 + jj, dd[jj], k + 1); ests.append(st[:])
        continue
      ests.append(st[:]); j += 1
    while num(k + 1, k + 1 + m) >= dvs:  # pequeno demais: sobe
      q += 1; st[k] = q; ests.append(st[:])
      for jj in range(m): soma_em(st, k + 2 + jj, -dd[jj], k + 1); ests.append(st[:])
  return ests
def multiplica(st, mlt, pos):
  """multiplicação da fonte: o multiplicador (mlt) em A…, cada algarismo do multiplicando (nas hastes pos), da direita para a
  esquerda: soma algarismo × cada algarismo do multiplicador (dois algarismos, com as unidades na haste p+2+j) e depois zera o algarismo"""
  dd = [int(c) for c in str(mlt)]; ests = [st[:]]
  for p in sorted(pos, reverse=True):
    a = st[p]
    for j, b in enumerate(dd):
      if not soma_em(st, p + 2 + j, a * b, p + 1): erros.append("multiplicação passou da haste do algarismo")
      ests.append(st[:])
    st[p] = 0; ests.append(st[:])
  return ests
def raiz(x_txt, N=13, passos=4):
  """raiz quadrada da fonte ("preparando o divisor"): radicando com o primeiro grupo em CD, algarismos da raiz a partir de B,
  guardando o DOBRO da raiz. Se o primeiro algarismo da raiz passar de 4, o resto pode ter um algarismo a mais e atropelaria a
  raiz: o site põe o radicando uma haste à direita (g = 1; escolha do site, a fonte só mostra um caso com 2). Devolve (estados, g).
  Conta: o algarismo da raiz i fica na haste i (B = 1); o grupo i termina na haste 2i + 1 + g; o produto do algarismo novo b pelo
  algarismo da haste r do dobro da raiz tem as unidades na haste i + 1 + g + r (valor posicional)."""
  inteiro = x_txt.split(".")[0]; dig = x_txt.replace(".", "")
  pre = 1 if len(inteiro) % 2 else 0
  g1 = int(dig[:2 - pre]); y = max(b for b in range(10) if b * b <= g1)
  g = 1 if y >= 5 else 0
  st = [0] * N
  for i, c in enumerate(dig):
    if 2 + g + pre + i < N: st[2 + g + pre + i] = int(c)
  ests = [st[:]]
  st[1] = y; ests.append(st[:]); soma_em(st, 3 + g, -y * y, 2 + g); ests.append(st[:]); soma_em(st, 1, y, 0); ests.append(st[:])
  yy = y
  for i in range(2, passos + 1):
    resto = 0
    for v in st[i + 1:2 * i + 2 + g]: resto = resto * 10 + v
    b = min(9, resto // (20 * yy))
    while (20 * yy + b) * b > resto: b -= 1
    st[i] = b; ests.append(st[:])
    for r in range(0, i + 1):
      v = st[r]
      if not v: continue
      if not soma_em(st, i + 1 + g + r, -b * v, i + 1): erros.append("raiz: subtração impossível em " + x_txt)
      ests.append(st[:])
    soma_em(st, i, b, 0); ests.append(st[:])
    yy = 10 * yy + b
  return ests, g
def le_estado(s, N=13):
  return [int(c) if c.isdigit() else 0 for c in (s + " " * N)[:N]]
def confere_tab(nome, ests, minimo, ate=None):
  tab = D["tabelas"][nome]
  if ate: tab = tab[:[r["nota"] for r in tab].index(ate)]
  linhas = [r["abaco"] for r in tab if not any(ch in r["abaco"] for ch in "+-") and "etc" not in r["abaco"] and len(r["abaco"]) >= minimo]
  i = 0
  for ln in linhas:
    alvo = le_estado(ln)
    while i < len(ests) and ests[i] != alvo: i += 1
    if i == len(ests): erros.append("%s: o método do site não passa pelo estado da fonte [%s]" % (nome, ln)); return 0
  return len(linhas)
med = {}
med["div4727"] = confere_tab("div4727", divide(4727, 72), 6, "Reverting by multiplication")
# a tabela div4727 continua com a volta pela multiplicação (65 × 72 + 47): o estado "72  65 47" e as linhas depois dele
volta = [r["abaco"] for r in D["tabelas"]["div4727"]]
i0 = [r["nota"] for r in D["tabelas"]["div4727"]].index("Reverting by multiplication")
st0 = le_estado(volta[i0]); ests_m = multiplica(st0, 72, [4, 5])
linhas_m = [l for l in volta[i0:] if not any(ch in l for ch in "+-")]
j = 0
for ln in linhas_m:
  alvo = le_estado(ln)
  while j < len(ests_m) and ests_m[j] != alvo: j += 1
  if j == len(ests_m): erros.append("multiplicação: o método do site não passa pelo estado da fonte [%s]" % ln); break
med["mul_volta"] = len(linhas_m)
med["div1225"] = confere_tab("div1225", divide(1225, 35), 6)
med["raiz3"] = confere_tab("raiz3", raiz("456.7890123")[0], 10)
# teoria da raiz: y e r de cada passo
from math import isqrt
for i, a, x, y, r in D["raiz"][1:]:
  x, y, r = int(x), int(y), int(r)
  if isqrt(x) != y or x - y * y != r: erros.append("tabela da raiz: linha %s" % i)
if D["mul"] and D["mul"][0] * D["mul"][1] != D["mul"][2]: erros.append("345 × 6789")
if 9 * 123456789 != 1111111101: erros.append("123456789 × 9")
if [q for _, q in D["quadrados"]] != [b * b for b in range(1, 10)]: erros.append("tabela de quadrados")
# medidas dos métodos em massa: o resultado lido nas hastes tem de ser a conta certa
import random
R = random.Random(7); nd = nm = nr = 0
def num_de(st, a, b):
  n = 0
  for x in st[a:b + 1]: n = n * 10 + x
  return n
for _ in range(3000):
  b = R.randint(2, 99); a = R.randint(b, 999999 if b < 10 else 99999)
  st = divide(a, b)[-1]; m = len(str(b)); ini = m + 3; fim = ini + len(str(a)) - 1
  # quociente e resto ficam nas mesmas hastes do dividendo e logo à esquerda: o quociente termina na haste fim − m
  q = num_de(st, m, fim - m - 1); r = num_de(st, fim - m, fim)
  if q == a // b and r == a % b: nd += 1
  else: erros.append("divisão %d ÷ %d: q %d r %d" % (a, b, q, r)); break
for _ in range(3000):
  x = R.randint(1, 999); y = R.randint(1, 99); m = len(str(y)); st = [0] * 13
  for i, c in enumerate(str(y)): st[i] = int(c)
  pos = list(range(m + 2, m + 2 + len(str(x))))
  for i, c in zip(pos, str(x)): st[i] = int(c)
  st = multiplica(st, y, pos)[-1]
  if num_de(st, m + 2, pos[-1] + m + 1) == x * y and not any(st[pos[-1] + m + 2:]): nm += 1
  else: erros.append("multiplicação %d × %d" % (x, y)); break
for x in range(1, 10000):
  ests, sft = raiz(str(x)); st = ests[-1]
  ng = (len(str(x)) + 1) // 2; y = isqrt(x * 100 ** (4 - ng))
  if num_de(st, 0, 4) == 2 * y: nr += 1
  else: erros.append("raiz de %d: %d (esperado %d)" % (x, num_de(st, 0, 4), 2 * y)); break
med.update({"div_massa": nd, "mul_massa": nm, "raiz_massa": nr})
SAI = {
  "FONTES": D["fontes"],
  "NOTAS": {k: {"pg": v["pg"], "en": v["t"], "pt": NOTAS_PT[k]} for k, v in D["notas"].items()},
  "REGRAS": REGRAS,
  "TAB": D["tabelas"],
  "RAIZ": D["raiz"], "MUL": D["mul"], "QUAD": D["quadrados"],
  "MEDIDA": med,
}
if erros: print("\n".join("ERRO " + e for e in erros)); sys.exit(1)
dst = os.path.join(RAIZ, "assets", "sims", "abaco", "dados.js"); os.makedirs(os.path.dirname(dst), exist_ok=True)
open(dst, "w", encoding="utf-8").write("/* GERADO por tools/abaco/gera-abaco.py a partir de tools/abaco/dadosAB.json: não editar à mão.\n   Fontes: Wikipedia em inglês (\"Soroban\") e Wikibooks em inglês (\"Traditional Abacus and Bead Arithmetic\"), CC BY-SA 4.0.\n   As traduções para o português são do site. */\nwindow.SIM = window.SIM || {};\nSIM.ABL = " + json.dumps(SAI, ensure_ascii=False) + ";\n")
print("gravado:", len(SAI["NOTAS"]), "notas,", len(REGRAS), "regras (todas usadas e conferidas conta por conta), medidas", med)
