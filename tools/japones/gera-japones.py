#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gera assets/sims/japones/dados.js (SIM.JA) a partir de tools/japones/dadosJA.json. Só grava sem erro.
À mão ficam só: a tradução para o português das frases de regra (NOTAS_PT, declarada na tela como tradução do site)
e os nomes em português das linhas. Letra, leitura e pronúncia vêm das tabelas das fontes.
Conferências que impedem a gravação:
  1. katakana = hiragana + 0x60 no Unicode, letra por letra (confere o par que a tabela da fonte dá);
  2. toda letra com marca se decompõe (Unicode, NFD) em letra da tabela + dakuten (U+3099) ou handakuten (U+309A);
  3. todo som combinado é letra da coluna i + ゃ, ゅ ou ょ pequeno, e a regra de leitura do site refaz a leitura da fonte;
  4. a leitura (Hepburn) da tabela de romanização é igual à da tabela do hiragana, e toda letra tem pronúncia;
  5. a vogal de cada coluna (a, i, u, e, o) é a última letra da leitura; contagens 46 + 2 antigas, 25, 36."""
import json, os, sys, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
D = json.load(open(os.path.join(AQUI, "dadosJA.json"), encoding="utf-8"))
erros = []
def exige(c, msg):
    if not c: erros.append(msg)

VOG = "aiueo"
PEQ = {"ゃ": "a", "ゅ": "u", "ょ": "o"}
ipa = D["kana"]["ipa"]

# tradução do site das frases de regra (a frase em inglês da fonte vai ao lado, na tela)
NOTAS_PT = {
 "mora": "Com poucas exceções, cada mora do japonês é representada por um caractere (ou por um dígrafo) em cada sistema.",
 "dakuten": "Com a marca dakuten ( ゛), uma consoante surda vira sonora: k→g, ts/s→z, t→d, h/f→b e ch/sh→j (e também u→v(u)).",
 "handakuten": "O hiragana que começa com som de h (ou f) também pode receber a marca handakuten ( ゜), que troca o h (f) por p.",
 "yoon": "Uma versão pequena do hiragana de ya, yu ou yo (ゃ, ゅ ou ょ) pode ser acrescentada ao hiragana que termina em i.",
 "yoon2": "Isso troca o som da vogal i por um deslize (palatalização) para a, u ou o.",
 "sokuon": "Um tsu pequeno, っ, chamado sokuon, indica que a consoante seguinte é geminada (dobrada).",
 "sokuon_n": "Mas ele não serve para dobrar um n: para isso põe-se o n sozinho (ん) antes da sílaba, como em みんな (minna, \"todos\").",
 "ha": "は é pronunciado [wa] quando usado como partícula (nos outros casos, [ha]).",
 "he": "へ é pronunciado [e] quando usado como partícula (nos outros casos, [he]).",
 "wo": "を é transliterado como o no Hepburn modificado e no Kunrei, e como wo no Hepburn tradicional e no Nippon-shiki.",
 "grade": "Elas são pensadas como uma grade de 5 × 10 (gojūon, 五十音, \"cinquenta sons\").",
 "kata_parecidas": "Os caracteres shi シ, tsu ツ, so ソ e n ン são muito parecidos na letra impressa, a não ser pela inclinação e pela forma do traço.",
 "hep_wo": "Os caracteres em azul (na tabela da fonte: を e ヲ) raramente são usados fora do papel de partícula no japonês moderno.",
 "hep_antigas": "Os caracteres em vermelho (na tabela da fonte: ゐ, ゑ, ヰ, ヱ) são históricos e estão obsoletos no japonês moderno.",
}
for k in D["notas"]: exige(k in NOTAS_PT, "nota sem tradução: " + k)
for k in NOTAS_PT: exige(k in D["notas"], "tradução sem nota: " + k)

def comb_regra(base_rom, peq):
    """regra de leitura do site para letra em -i + ゃ/ゅ/ょ: depois de sh, ch e j some o i; nos outros, o i vira y"""
    v = PEQ[peq]
    raiz = base_rom[:-1]
    return raiz + v if raiz in ("sh", "ch", "j") else raiz + "y" + v

KANA, LINHAS = [], []
por_h = {}
for li, L in enumerate(D["kana"]["linhas"]):
    mono = L["mono"]
    cons = "n'" if mono[0]["h"] == "ん" else mono[0]["r"][:-1]
    LINHAS.append({"c": cons if cons != "n'" else "n", "so": mono[0]["h"] == "ん", "marca": bool(L["bloco"])})
    for c in mono:
        so = c["h"] == "ん"
        exige(len(c["h"]) == 1 and len(c["k"]) == 1 and ord(c["k"]) == ord(c["h"]) + 0x60, "par hiragana/katakana: " + c["h"] + c["k"])
        exige(so or c["r"][-1] == VOG[c["col"]], "vogal da coluna: " + c["h"])
        exige(c["h"] in ipa, "sem pronúncia: " + c["h"])
        exige(c["h"] not in ipa or ipa[c["h"]]["rom"] == c["r"], "leitura difere entre as tabelas: " + c["h"])
        dec = unicodedata.normalize("NFD", c["h"])
        if L["bloco"]:
            exige(len(dec) == 2 and dec[1] in "\u3099\u309a" and dec[0] in por_h, "marca: " + c["h"])
        else:
            exige(len(dec) == 1, "letra sem marca que se decompõe: " + c["h"])
        e = {"h": c["h"], "k": c["k"], "r": c["r"], "ipa": ipa.get(c["h"], {}).get("ipa", ""), "lin": li, "col": None if so else c["col"],
             "tipo": "marca" if L["bloco"] else "base"}
        if L["bloco"] and len(dec) == 2: e["de"] = dec[0]; e["sinal"] = "dakuten" if dec[1] == "\u3099" else "handakuten"
        if c.get("marca"): e["obs"] = c["marca"]
        KANA.append(e); por_h[c["h"]] = e
    for c in L["comb"]:
        h = c["h"]
        exige(len(h) == 2 and h[1] in PEQ and h[0] in por_h and por_h[h[0]]["col"] == 1, "som combinado: " + h)
        exige(all(ord(b) == ord(a) + 0x60 for a, b in zip(h, c["k"])), "par do combinado: " + h)
        exige(h in ipa and ipa[h]["rom"] == c["r"], "combinado sem pronúncia ou com leitura diferente: " + h)
        if h[0] in por_h: exige(comb_regra(por_h[h[0]]["r"], h[1]) == c["r"], "regra do combinado não refaz a fonte: " + h + " " + c["r"])
        KANA.append({"h": h, "k": c["k"], "r": c["r"], "ipa": ipa.get(h, {}).get("ipa", ""), "lin": li, "col": 5 + c["col"], "tipo": "comb", "de": h[0], "peq": h[1], "marcada": bool(L["bloco"])})

base = [x for x in KANA if x["tipo"] == "base"]
exige(len([x for x in base if not x.get("obs") == "antiga"]) == 46, "letras de hoje: %d" % len(base))
exige(len([x for x in base if x.get("obs") == "antiga"]) == 2, "letras antigas")
exige(len([x for x in KANA if x["tipo"] == "marca"]) == 25, "letras com marca")
exige(len([x for x in KANA if x["tipo"] == "comb"]) == 36, "sons combinados")
exige([x["h"] for x in base if x.get("obs") == "rara"] == ["を"], "letra rara")

NOTAS = {k: {"en": v["en"], "pt": NOTAS_PT.get(k, ""), "pagina": v["pagina"]} for k, v in D["notas"].items()}
sai = {
    "FONTES": [[f["nome"], f["url"], f["lic"]] for f in D["fontes"]],
    "KANA": KANA, "LINHAS": LINHAS, "NOTAS": NOTAS,
    "MEDIDA": {"base": 46, "antigas": 2, "marca": 25, "comb": 36, "regraComb": [36, 36]},
}
chaves = list(sai)
exige(len(chaves) == len(set(chaves)), "chave repetida")
if erros:
    print("\n".join("ERRO " + e for e in erros)); print("NADA GRAVADO"); sys.exit(1)
dest = os.path.join(RAIZ, "assets", "sims", "japones", "dados.js")
with open(dest, "w", encoding="utf-8") as f:
    f.write("/* GERADO por tools/japones/gera-japones.py a partir de tools/japones/dadosJA.json. NÃO EDITAR À MÃO.\n   Letras, leituras e pronúncia: tabelas da Wikipedia em inglês (CC BY-SA 4.0); ver SIM.JA.FONTES. */\n")
    f.write("window.SIM = window.SIM || {};\nwindow.SIM.JA = " + json.dumps(sai, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("ok: %d entradas (%d base, 25 com marca, 36 combinadas), %d notas; regra dos combinados 36 de 36" % (len(KANA), len(base), len(NOTAS)))
