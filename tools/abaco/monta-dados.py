#!/usr/bin/env python3
"""Ábaco, capítulo 1 (lições U01 a U12): junta, das páginas baixadas, os trechos LITERAIS que o site usa.
Uso: python3 -I tools/abaco/monta-dados.py <pasta>
A pasta tem Soroban.txt (Wikipedia em inglês, texto bruto) e wb/*.txt (Wikibooks em inglês, "Traditional Abacus and Bead
Arithmetic", texto bruto de cada capítulo). Licença das duas: CC BY-SA 4.0 (lida no rodapé das páginas).
Grava tools/abaco/dadosAB.json com: notas (id → página, trecho literal), regras (a tabela de regras de somar e subtrair, linha a linha),
tabelas de procedimento (ábaco + comentário, como a fonte escreve) e a tabela da raiz quadrada. Qualquer trecho que não esteja na
página impede a gravação."""
import json, os, re, sys

if len(sys.argv) < 2: sys.exit(__doc__)
P = sys.argv[1]
B = "Traditional_Abacus_and_Bead_Arithmetic_"
ARQ = {
  "wp": ("Soroban.txt", "Wikipedia em inglês, \"Soroban\"", "https://en.wikipedia.org/wiki/Soroban"),
  "intro": ("wb/" + B + "Introduction.txt", "Wikibooks, \"Traditional Abacus and Bead Arithmetic/Introduction\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Introduction"),
  "soma": ("wb/" + B + "Addition_and_subtraction.txt", "Wikibooks, \"Traditional Abacus and Bead Arithmetic/Addition and subtraction\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Addition_and_subtraction"),
  "ex123": ("wb/" + B + "Addition_and_subtraction_Extending_the_123456789_exercise.txt", "Wikibooks, \"…/Addition and subtraction/Extending the 123456789 exercise\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Addition_and_subtraction/Extending_the_123456789_exercise"),
  "mul": ("wb/" + B + "Multiplication.txt", "Wikibooks, \"Traditional Abacus and Bead Arithmetic/Multiplication\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Multiplication"),
  "div": ("wb/" + B + "Division.txt", "Wikibooks, \"Traditional Abacus and Bead Arithmetic/Division\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Division"),
  "divmt": ("wb/" + B + "Division_Modern_and_traditional_division;_close_relatives.txt", "Wikibooks, \"…/Division/Modern and traditional division; close relatives\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Division/Modern_and_traditional_division;_close_relatives"),
  "raiz": ("wb/" + B + "Roots_Square_root.txt", "Wikibooks, \"Traditional Abacus and Bead Arithmetic/Roots/Square root\"", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic/Roots/Square_root"),
}
TXT = {}
for k, (f, _, _) in ARQ.items():
  s = open(os.path.join(P, f), encoding="utf-8").read()
  if "Wikimedia Error" in s or len(s) < 2000: sys.exit("página ruim: " + f)
  TXT[k] = s

def limpa(s):
  s = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", s)   # [[alvo|texto]] → texto
  s = s.replace("'''", "").replace("''", "")
  return re.sub(r"\s+", " ", s).strip()

# id → (página, trecho que tem de estar no texto LIMPO da página)
NOTAS = {
  "wp_cinco": ("wp", "one separate bead having a value of five, called"),
  "wp_um": ("wp", "four beads each having a value of one, called"),
  "wp_nomes": ("wp", "go-dama"),
  "wp_nomes2": ("wp", "ichi-dama"),
  "wp_barra": ("wp", "Each set of beads of each rod is divided by a bar known as a reckoning bar."),
  "wp_impar": ("wp", "The number of rods in a soroban is always odd and never fewer than seven."),
  "wp_13": ("wp", "Basic models usually have thirteen rods"),
  "wp_bicone": ("wp", "The beads themselves are usually biconal (shaped like a double-cone)."),
  "wp_ponto": ("wp", "a dot marking every third rod in a soroban"),
  "wp_grupos": ("wp", "Unit rods to the left of the designated one also aid in place value by denoting the groups in the number (such as thousands, millions, etc.)."),
  "wp_digito": ("wp", "each of the rods can represent a single digit from 0 to 9"),
  "wp_liga": ("wp", "By moving beads towards the reckoning bar, they are put in the \"on\" position; i.e., they assume value."),
  "wp_liga2": ("wp", "For the \"five bead\" this means it is moved downwards, while \"one beads\" are moved upwards."),
  "wp_casas": ("wp", "the rightmost digit represents units, the one to the left of it represents tens, etc."),
  "wp_8036": ("wp", "The number 8036, for instance, is represented by the following configuration"),
  "wp_unidade": ("wp", "The soroban user is free to choose which rod is used for the units; typically this will be one of the rods marked with a dot"),
  "wp_decimais": ("wp", "Any digits to the right of the units represent decimals: tenths, hundredths, etc."),
  "wp_8036b": ("wp", "In order to change 8036 into 80.36, for instance, the user places the digits in such a way that the 0 falls on a rod marked with a dot"),
  "wp_decimal_md": ("wp", "Any number that is represented on rods to the right of this designated rod is part of the decimal part of the answer, unless the number is part of a division or multiplication calculation."),
  "wp_complemento": ("wp", "with basic addition and subtraction making use of a complementary number to add or subtract ten in carrying over."),
  "wp_tabuada": ("wp", "has recommended so-called standard methods for both multiplication and division which require only the use of the multiplication table."),
  "wp_varios": ("wp", "thus allowing calculation of more digits or representations of several different numbers at the same time"),
  "wp_biquinario": ("wp", "The soroban uses a bi-quinary coded decimal system"),
  "wp_anzan": ("wp", "Students are asked to solve problems mentally by visualizing the soroban and working out the solution by moving the beads theoretically in one's mind."),
  "in_41": ("intro", "Modern abacus is of the 4+1 type, i.e. it has four beads on the lower deck and one on the upper deck."),
  "in_basta": ("intro", "This is all that is needed to be able to perform decimal arithmetic with the abacus."),
  "so_juntar": ("soma", "addition is simulated by gathering the sets of counters representing the two addends, while subtraction is simulated by removing from the set of counters representing the minuend a set of counters representing the subtrahend."),
  "so_so": ("soma", "Addition and subtraction are the only two possible operations on any type of abacus. Everything else has to be decomposed into a sequence of addition and subtraction."),
  "so_esquerda": ("soma", "If the reader has already studied the modern abacus he knows for sure why it is preferable to operate from left to right"),
  "so_triviais": ("soma", "Clearly, the table above does not contain the trivial rules ; eg. \"to add two, activate two lower beads\" or \"to subtract 6, deactivate both an upper and a lower bead\"."),
  "so_naotriv": ("soma", "In the event that we cannot proceed with such rules because we do not have the necessary beads at our disposal, then, we use the non-trivial rules listed in the table."),
  "so_versos": ("soma", "instead they memorized a series of mnemonic rules, verses or rhymes, short phrases in Chinese that indicated which beads had to be moved to result in the addition or subtraction of one digit to/from another digit"),
  "so_150": ("soma", "In total, learning the basics of the abacus required memorizing about 150 rules that had to be recited or sung while applied."),
  "so_livreto": ("soma", "Here are rules/rhymes/verses that appear on it and whose interpretation is left to the reader"),
  "ex_123": ("ex123", "consisting of adding that number nine times to a cleared abacus until reaching the number 1111111101 and then subtracting it nine times until the abacus is cleared again"),
  "ex_erro": ("ex123", "if we do not return to the initial value (zero) it is a sign that we have made a mistake"),
  "ex_pares": ("ex123", "it does not use all pairs of digits (ex. a 3 is never added to a 5)"),
  "ex_fundo": ("ex123", "Instead of using a cleared abacus, we can fill 9 columns with a digit (111111111, 222222222, etc.), this multiplies by 10 the number of exercises at our disposal."),
  "mu_parciais": ("mul", "We do this multiplication by adding the 12 partial products that result from the expansion"),
  "mu_inversas": ("mul", "Addition and subtraction are inverse operations in the sense that each undoes the effect of the other by reverting the result to the first operand"),
  "mu_inversas2": ("mul", "In turn, multiplication and division are also inverse operations"),
  "di_md": ("div", "it is the one taught today because it is the most similar to the division with paper and pencil. This method of division is based on the use of the multiplication table."),
  "dm_corrige": ("divmt", "One of the key points of learning abacus is to be aware that this instrument allows us to correct some things very quickly and without leaving traces and this is specially useful in the case of division."),
  "dm_provisorio": ("divmt", "we simply choose an approximate provisional or interim figure by simplifying the original problem to 63÷7"),
  "dm_certo": ("divmt", "The interim quotient digit is correct"),
  "dm_baixa": ("divmt", "It is excessive and we must revise it down"),
  "dm_sobe": ("divmt", "It is insufficient and we must revise it up"),
  "dm_escrita": ("divmt", "MD is the closest thing to written long division that can be done on the abacus."),
  "ra_pares": ("raiz", "Let's separate its digits into groups of two around the decimal point in the following way"),
  "ra_maior": ("raiz", "i.e. y_i is the largest integer whose square is not greater than x_i"),
  "ra_tabela": ("raiz", "through the use of the following table of squares that is easily retained in memory as it is only a subset of the multiplication table"),
  "ra_b": ("raiz", "To obtain b we have to choose the greatest digit from 0 to 9 such that"),
  "ra_le": ("raiz", "The left side of the above expression may be seen as simply the previous remainder with the next two-digits group appended to it, and the parenthesis of the last term as twice the previous root with digit b appended to it."),
  "ra_aprox": ("raiz", "but since we don't know b yet, we approximate it using only the main part of the divisor"),
  "ra_verifica": ("raiz", "Verify that the value thus obtained is correct, or, where appropriate, correct it up or down as needed."),
}

def limpa_math(s): return re.sub(r"<math[^>]*>(.*?)</math>", lambda m: m.group(1).replace("\\", "").replace("{", "").replace("}", ""), s)
LIMPO = {k: limpa(limpa_math(re.sub(r"<ref[^>]*/>|<ref[^>]*>.*?</ref>", "", v, flags=re.S))) for k, v in TXT.items()}
erros = []; notas = {}
for i, (pg, t) in NOTAS.items():
  if t not in LIMPO[pg]: erros.append("trecho fora da página: " + i + " · " + t[:70]); continue
  notas[i] = {"pg": pg, "t": t}

def linhas_tab(bloco):
  """linhas de uma tabela wiki: lista de listas de células (texto como a fonte escreve, &nbsp; → espaço)."""
  rows, cur = [], []
  for ln in bloco.split("\n"):
    ln = ln.rstrip()
    if ln.startswith("|-") or ln.startswith("|}"):
      if cur: rows.append(cur); cur = []
      continue
    if ln.startswith("|+") or ln.startswith("{|"): continue
    if ln.startswith("!"): continue
    if ln.startswith("|"):
      for c in re.split(r"\s*\|\|\s*", ln[1:]):
        cur.append(c.replace("&nbsp;", " ").replace("'''", "").rstrip())
  if cur: rows.append(cur)
  return rows

def tabela(pg, legenda, tem=None):
  """a tabela cuja legenda é esta (e, se tem, a que contém esse texto: a mesma legenda aparece em mais de uma tabela)"""
  s = TXT[pg]; i = s.find(legenda)
  while i >= 0:
    ini = s.rfind("{|", 0, i); fim = s.find("|}", i)
    if tem is None or tem in s[ini:fim]: return linhas_tab(s[ini:fim + 2])
    i = s.find(legenda, i + 1)
  erros.append("tabela não achada: " + legenda); return []

# regras de somar e subtrair (a tabela com "Addition rules")
s = TXT["soma"]; i = s.find("! Addition rules"); ini = s.rfind("{|", 0, i); fim = s.find("|}", i)
regras = [r for r in linhas_tab(s[ini:fim + 2]) if len(r) == 2]
if len(regras) != 17: erros.append("tabela de regras: %d linhas (esperado 17)" % len(regras))

def proc(pg, legenda, tem=None):
  """tabela de procedimento: a coluna do ábaco como a fonte escreve (tira só o espaço da sintaxe wiki depois do "|")"""
  rows = tabela(pg, legenda, tem)
  return [{"abaco": (r[0][1:] if r[0].startswith(" ") else r[0]).rstrip(), "nota": (r[1] if len(r) > 1 else "").strip()} for r in rows if r and r[0].strip() not in ("ABCDEFGHI", "ABCDEFGHIJKLM")]

tabs = {
  "div4727": proc("mul", "|+ 4727÷72, modern method"),
  "div1225sub": proc("divmt", "|+ 1225÷35 = 35", "Start, counter in D"),
  "div1225": proc("divmt", "|+ 1225÷35 = 35", "Revising down"),
  "raiz3": proc("raiz", "|+ First 3 digits of"),
}
# tabela da teoria da raiz: i, alfa, x, y, r
s = TXT["raiz"]; i = s.find("!<math>i</math>"); ini = s.rfind("{|", 0, i); fim = s.find("|}", i)
cel = [c.strip() for c in re.findall(r"^\|(?!-|\})([^\n]*)", s[ini:fim], flags=re.M)]
cel = [c for c in cel if not c.startswith(" colspan") and "colspan" not in c]
raiz = [cel[k:k + 5] for k in range(0, len(cel) - len(cel) % 5, 5)]
if len(raiz) != 6 or raiz[2] != ["2", "56", "456", "21", "15"]: erros.append("tabela da raiz: " + json.dumps(raiz))
# exemplo do texto: 345 × 6789 = 2342205
m = re.search(r"<math>(\d+)\\times (\d+)=(\d+)</math>", TXT["mul"])
mul = [int(m.group(1)), int(m.group(2)), int(m.group(3))] if m else None
if not mul: erros.append("exemplo 345 × 6789 não achado")
quad = re.findall(r"^\|(\d)\n\|(\d+)$", TXT["raiz"][TXT["raiz"].find("Squares table"):TXT["raiz"].find("Squares table") + 400], flags=re.M)

if erros: print("\n".join("ERRO " + e for e in erros)); sys.exit(1)
out = {"fontes": {k: {"nome": v[1], "url": v[2], "licenca": "CC BY-SA 4.0"} for k, v in ARQ.items()},
       "notas": notas, "regras": regras, "tabelas": tabs, "raiz": raiz, "mul": mul, "quadrados": [[int(a), int(b)] for a, b in quad]}
dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dadosAB.json")
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("gravado:", len(notas), "notas,", len(regras), "linhas de regras,", {k: len(v) for k, v in tabs.items()}, "raiz", len(raiz), "quadrados", len(quad))
