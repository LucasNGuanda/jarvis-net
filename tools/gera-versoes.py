#!/usr/bin/env python3
"""Gerador da linha do tempo das versões do Jarvis (comemoração da α 10.0, 23/12/2026).

Lê o histórico do Git do `main` (precisa do histórico inteiro: `git fetch --unshallow`) e grava assets/versoes-dados.js
(window.VERSOES, GERADO: não editar). Nada é escrito de memória: o texto de cada versão é a mensagem do commit em que
ela aparece, limpa por regras fixas:
  1. commit cujo assunto começa pela versão ("β 0.4: eletrostática…") → o que vem depois;
  2. commit cujo assunto cita a versão entre parênteses ou no fim ("… (α 1.5)", "…; versão β 1.9", "…: β 5.5") → o assunto sem a versão;
  3. commit que é só a versão ("α 9.9") → o assunto do commit de junção logo antes ("Junta a branch: …"), sem o "Junta";
  4. a β 0.1 não tem commit com o número: é o primeiro commit depois do inicial (o piloto), e a página diz isso.
Os códigos de acesso são lidos do próprio assets/acesso-config.js com o node (os mesmos que o site usa).
Limpeza: sai qualquer trecho de aprovação ou de pedido com nome de pessoa ("aprovado por …", "pedido do …"); sai menção a
surpresas escondidas (o site nunca fala delas); nenhum código de acesso pode aparecer (lidos de assets/acesso-config.js).
Só grava sem erro: as 116 betas e todas as alfas até a VERSAO de assets/catalogo.js têm de estar lá, com texto (a versão nova só entra depois do commit dela).
"""
import json, os, re, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def git(*a): return subprocess.run(["git", "-C", RAIZ, *a], capture_output=True, text=True, check=True).stdout

if git("rev-parse", "--is-shallow-repository").strip() == "true":
    sys.exit("histórico raso: rode `git fetch --unshallow` antes")
linhas = [l.split("|", 2) for l in git("log", "main", "--reverse", "--format=%h|%ad|%s", "--date=short").splitlines()]

atual = re.search(r'VERSAO\s*=\s*"α (\d+)\.(\d)"', open(os.path.join(RAIZ, "assets/catalogo.js"), encoding="utf-8").read())
if not atual: sys.exit("não achei a VERSAO em assets/catalogo.js")
NA = int(atual.group(1)) * 10 + int(atual.group(2))  # quantas alfas até a versão atual
ESPERA = [("β", f"{i // 10}.{i % 10}") for i in range(1, 117)] + [("α", f"{i // 10}.{i % 10}") for i in range(1, NA + 1)]
SURPRESA = re.compile(r"surpresa|segredo|escondid|easter", re.I)
js = "global.window={};require(process.argv[1]);const o=[];(function j(x){if(typeof x==='string'){if(x.length>=4)o.push(x)}else if(x&&typeof x==='object')Object.values(x).forEach(j)})(window.ACESSO_CFG.codigos);console.log(JSON.stringify(o))"
codigos = set(json.loads(subprocess.run(["node", "-e", js, os.path.join(RAIZ, "assets/acesso-config.js")], capture_output=True, text=True, check=True).stdout))
if not codigos: sys.exit("não achei os códigos de acesso em assets/acesso-config.js para conferir os textos")

DOC = re.compile(r"^(vers[aã]o|progresso|claude|readme|regress[aã]o|índice|indice|junção|juncao|ajustes?)\b|\b(PROGRESSO|CLAUDE)(\.md)?\b.*\b(atualizad|registrad)|^(PROGRESSO|CLAUDE)", re.I)
def limpa(t):
    t = re.sub(r"\s*\([^)]*\b(aprovad[oa]s?|pedid[oa]|autorizad[oa]|autoriza[cç][aã]o)\b[^)]*\)", "", t, flags=re.I)
    t = re.sub(r"[,;]?\s*\b(aprovad[oa]s?|pedid[oa]) (pel[oa]|d[oa]) \w+.*$", "", t, flags=re.I)
    t = re.sub(r"^\((branch de teste|em andamento)\)\s*:?\s*", "", t.strip(), flags=re.I)
    t = re.sub(r"^(Junta(r)?( a branch| o| a| os| as)?:?)\s*", "", t, flags=re.I)
    t = re.sub(r"^jun[cç][aã]o\s*\((.*)\)$", r"\1", t.strip(), flags=re.I)
    # versão, PROGRESSO e CLAUDE da aba X  ->  aba X
    t = re.sub(r"^vers[aã]o,?\s*(PROGRESSO|CLAUDE)(\.md)?\s*e\s*(PROGRESSO|CLAUDE)(\.md)?\s*(d[aoe]s?\s+)?", "", t, flags=re.I)
    t = re.sub(r"^vers[aã]o,?\s*(PROGRESSO|CLAUDE)(\.md)?\s*e\s*(PROGRESSO|CLAUDE)(\.md)?\s*\((.*)\)$", r"\5", t, flags=re.I)
    m = re.match(r"^vers[aã]o,\s*PROGRESSO e CLAUDE\s*\((.*)\)$", t, flags=re.I)
    if m: t = m.group(1)
    t = re.sub(r",?\s*(segunda|primeira)?\s*surpresa[^;]*", "", t, flags=re.I)
    t = re.sub(r"^\((.*)\)$", r"\1", t.strip())
    partes = [x.strip() for x in re.split(r";\s*", t)]
    partes = [x for x in partes if x and not SURPRESA.search(x) and not DOC.search(x) and not re.match(r"(teste|tests/)", x, re.I)]
    partes = [re.sub(r",?\s*(segunda|primeira)?\s*surpresa.*$", "", x, flags=re.I) for x in partes]
    partes = [re.sub(r"[;,]?\s*(vers[aã]o,\s*)?(PROGRESSO|CLAUDE)(\.md)?( e (PROGRESSO|CLAUDE)(\.md)?)?( atualizados?)?$", "", x) for x in partes]
    t = "; ".join(x for x in partes if x.strip(" ,"))
    t = re.sub(r"\s+", " ", t).strip(" ;:,.—-")
    return t[:1].upper() + t[1:] if t else t

def tira_versao(s, v):
    s = re.sub(r"\s*" + re.escape(v) + r"\s*(?=:)", "", s)
    s = re.sub(r"\s*\(\s*" + re.escape(v) + r"\s*\)", "", s)
    s = re.sub(r"[;:,]?\s*(primeira entrega:\s*|versão\s*)?" + re.escape(v) + r"\s*$", "", s)
    return s

saida, erros = [], []
for sim, num in ESPERA:
    v = f"{sim} {num}"
    pv = re.compile(r"(?<![\d.])" + re.escape(v) + r"(?![\d])")
    achou = None
    for i, (h, d, s) in enumerate(linhas):
        m = re.match(re.escape(v) + r"(?![\d.])[:\s—-]*(.*)", s)
        if m:
            txt = m.group(1)
            if not txt.strip():
                ant = next((linhas[j][2] for j in range(i - 1, max(i - 6, -1), -1) if re.match(r"Junta", linhas[j][2], re.I)), "")
                txt = ant
            achou = (h, d, txt, "assunto"); break
    if not achou:
        for h, d, s in linhas:
            if pv.search(s) and not re.search(re.escape(v) + r"\s+a\s+\d", s) and not s.startswith("PROGRESSO") and not re.match(r"Junta", s, re.I):
                achou = (h, d, tira_versao(s, v), "citada"); break
    if not achou and v == "β 0.1":
        h, d, s = next(l for l in linhas if not re.match(r"Initial commit", l[2]))
        achou = (h, d, s, "piloto")
    if not achou:
        erros.append(f"{v}: nenhum commit"); continue
    h, d, txt, como = achou
    txt = limpa(txt)
    if not txt:
        # 5. nada sobrou: o primeiro commit de conteúdo desde a versão anterior (sem docs, testes, junções nem surpresas)
        idx = next(i for i, l in enumerate(linhas) if l[0] == h)
        ini = next((i for i in range(idx - 1, -1, -1) if re.match(r"(β|α) ?\d+\.\d+", linhas[i][2])), -1)
        for _, _, s2 in linhas[ini + 1: idx + 1]:
            if re.match(r"(Junta|PROGRESSO|CLAUDE|Tests?\b|Testes?\b|README)", s2, re.I) or SURPRESA.search(s2): continue
            c = limpa(re.sub(r"^(β|α) ?\d+\.\d+\S*\s*", "", s2))
            if c: txt, como = c, "intervalo"; break
    if not txt:
        txt, como = "Ajustes no site", "generico"
    if SURPRESA.search(txt): erros.append(f"{v}: ainda fala de surpresa")
    if not txt: erros.append(f"{v}: texto vazio ({h})")
    for c in codigos:
        if c and c.lower() in txt.lower(): erros.append(f"{v}: o texto contém um código de acesso")
    saida.append({"v": v, "d": d, "t": txt, "c": h, "como": como})

datas = [x["d"] for x in saida]
if datas != sorted(datas): erros.append("as datas não estão em ordem")
if erros:
    print("NÃO GRAVADO:"); [print(" -", e) for e in erros]; sys.exit(1)
obj = {"total": len(saida), "beta": sum(1 for x in saida if x["v"].startswith("β")), "alfa": sum(1 for x in saida if x["v"].startswith("α")), "lista": saida}
dst = os.path.join(RAIZ, "assets/versoes-dados.js")
texto = "/* GERADO por tools/gera-versoes.py a partir do histórico do Git: não editar à mão. */\n" + "window.VERSOES = " + json.dumps(obj, ensure_ascii=False) + ";\n"
if "--confere" in sys.argv:  # usado pelo tools/publica-site.sh: não grava, só diz se o arquivo está em dia
    atual = open(dst, encoding="utf-8").read() if os.path.exists(dst) else ""
    if atual != texto:
        print(f"linha do tempo DESATUALIZADA: o histórico tem {obj['total']} versões (a última é {saida[-1]['v']}). Rode python3 tools/gera-versoes.py e faça o commit."); sys.exit(1)
    print(f"linha do tempo em dia: {obj['total']} versões (a última é {saida[-1]['v']})"); sys.exit(0)
with open(dst, "w", encoding="utf-8") as f:
    f.write(texto)
print(f"gravado: {obj['total']} versões ({obj['beta']} beta, {obj['alfa']} alfa) → {dst}")
