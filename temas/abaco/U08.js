/* Ábaco U08 · Subtrair com a conta de 5 e com o empresta-um.
   Fonte: as linhas de subtrair da tabela do Wikibooks "Traditional Abacus and Bead Arithmetic" ("Addition and subtraction"): "One; cancel
   five, return four" … "Nine; cancel ten, return five, cancel four" (a fonte explica "cancel ten" como "borrow one from the left column"),
   e o exercício 123456789 com as nove subtrações (SIM.ABL.NOTAS.ex_123, ex_erro). CC BY-SA 4.0. Tradução do site.
   Do site: as condições exatas de cada regra, as contagens (10, 35, 10), as demonstrações e a correspondência entre as regras de tirar
   e as de somar (conferida pelo motor nos 90 pares e no teste). */
F.registrar("abaco/U08", {
  retoma: ["abaco/U04", "abaco/U05", "abaco/U06", "abaco/U07"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, RG = SIM.ABL.REGRAS, OP = "-";
    const TIP = ["trivial", "cinco", "dez", "dez+cinco"], NT = Z.NOME_TIPO;
    const pares = (t) => { const v = []; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if ((Z.tipoRegra(a, d, OP) || "trivial") === t) v.push([a, d]); return v; };
    const PC = pares("cinco"), PD = pares("dez"), PDC = pares("dez+cinco");
    let iguais = 0; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if ((Z.tipoRegra(a, d, OP) || "t") === (Z.tipoRegra((a - d + 10) % 10, d, "+") || "t")) iguais++;
    const tab = (t) => `<table class="tb"><tr><th>tirar</th><th>na fonte</th><th>tradução do site</th><th>vale com a haste em</th></tr>${RG.filter((r) => r.op === OP && r.tipo === t).map((r) => `<tr><td>${r.d}</td><td lang="en">${r.en}</td><td>${r.pt}</td><td>${pares(t).filter((c) => c[1] === r.d).map((c) => c[0]).join(", ")}</td></tr>`).join("")}</table>`;
    let st = Z.vazio(13); const cnt = { trivial: 0, cinco: 0, dez: 0, "dez+cinco": 0 };
    for (let k = 0; k < 9; k++) st = Z.conta(st, 123456789, 12, "+").estado;
    for (let k = 0; k < 9; k++) { const c = Z.conta(st, 123456789, 12, OP); c.passos.forEach((q) => cnt[q.tipo]++); st = c.estado; }

    const exemplos = F.exemplo({ titulo: "As três trocas de tirar", casos: [
      { nome: "Conta de 5: 6 − 3", gerar: (p) => { const [a, d] = p ? [6, 3] : PC[Math.floor(Math.random() * PC.length)], L = Z.linha(d, OP, "cinco");
        return { enun: R`<p>Uma haste tem ${a}. Tire ${d}.</p>`, fig: Z.figPar([0, a], [0, a - d], { letras: true, digitos: true }),
          passos: [R`<p>(i) Faltam contas de 1: há ${a - 5}, precisa de ${d}.</p>`, R`<p>(ii) A fonte: "<span lang="en">${L.en}</span>": ${L.pt}.</p>`, R`<p>(iii) Por quê: tirar ${d} = tirar 5 e devolver ${5 - d}.</p>`, R`<p>(iv) Fica ${a} − 5 + ${5 - d} = <b>${a - d}</b>.</p>`], resp: String(a - d) }; } },
      { nome: "Empresta-um: 12 − 5", gerar: (p) => { const [a, d] = p ? [2, 5] : PD[Math.floor(Math.random() * PD.length)], L = Z.linha(d, OP, "dez");
        return { enun: R`<p>A haste A tem 1 e a B tem ${a}. Tire ${d} da haste B.</p>`, fig: Z.figPar([1, a], [0, a + 10 - d], { letras: true, digitos: true }),
          passos: [R`<p>(i) ${a} &lt; ${d}: não há o que tirar aqui.</p>`, R`<p>(ii) A fonte: "<span lang="en">${L.en}</span>": ${L.pt}.</p>`, R`<p>(iii) Por quê: tirar 1 da esquerda tira 10; devolver ${10 - d} acerta: −10 + ${10 - d} = −${d}.</p>`, R`<p>(iv) B fica com ${a + 10 - d}: <b>${10 + a - d}</b>.</p>`], resp: String(10 + a - d) }; } },
      { nome: "Empresta-um em cadeia: 2000 − 3", gerar: (p) => { const ps = T.passosConta(2000, 3, OP);
        return { enun: R`<p>Faça 2000 − 3.</p>`, fig: T.figN(2000, D),
          passos: [R`<p>(i) Unidades: 0 − 3, empresta-um. Mas as dezenas têm 0: tirar 1 delas pede outro empresta-um, e o das centenas também.</p>`, R`<p>(ii) Os passos:</p>${T.tabPassos(ps, { de: 8 })}`, R`<p>(iii) Fica <b>1997</b>.</p>`], resp: "1997" }; } },
    ] });

    const exs = [
      T.exRegra(F, 1, "Físico", { ops: [OP], tipos: ["cinco"] }),
      T.exRegra(F, 2, "Físico", { ops: [OP], tipos: ["dez"] }),
      T.exConta(F, 3, "Físico", { tipos: TIP, alg: 3, op: OP, precisa: "cinco" }),
      T.exConta(F, 4, "Físico", { tipos: TIP, alg: 3, op: OP, precisa: "dez" }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const d = p ? 7 : 1 + Math.floor(Math.random() * 9);
        return { enun: R`<p>No empresta-um, para tirar ${d}, quanto se devolve à haste?</p>`, fig: Z.fig([1, 3], { D, letras: true, digitos: true, larg: 220 }), num: { v: 10 - d, tol: 0 },
          dicas: [R`<p>Tirar 1 da esquerda tira 10.</p>`, R`<p>10 − ${d}.</p>`], resp: `${10 - d}.`, sol: R`<p>Resolução: −10 + ${10 - d} = −${d}: devolve-se ${10 - d}.</p>`, py: `10 - ${d}` }; } }),
      T.exRegra(F, 6, "Físico", { ops: [OP], tipos: ["dez+cinco"] }),
      T.exConta(F, 7, "Físico", { tipos: TIP, alg: 3, op: OP, precisa: "dez+cinco" }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 8), k = p ? 3 : 2 + Math.floor(r() * 4), x = Math.pow(10, k);
        return { enun: R`<p>O ábaco mostra ${x}. Tirando 1, quantas hastes mudam de algarismo?</p>`, fig: T.figN(x, D), num: { v: k + 1, tol: 0 },
          dicas: [R`<p>As unidades têm 0: empresta-um.</p>`, R`<p>Cada 0 vira 9 e empresta de novo, até o 1.</p>`], resp: `${k + 1}.`, sol: R`<p>Resolução: os ${k} zeros viram 9 e o 1 vira 0: ${k + 1} hastes. Fica ${x - 1}.</p>`, py: `len([j for j in range(15) if (${x}//10**j%10) != (${x - 1}//10**j%10)])` }; } }),
      T.exMexe(F, 9, "Físico", { tipos: TIP, alg: 3, op: OP, precisa: "dez" }),
      T.exConta(F, 10, "Físico", { tipos: TIP, alg: 4, op: OP, precisa: "dez", quantos: 2 }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const t = p ? "dez" : ["cinco", "dez", "dez+cinco"][Math.floor(Math.random() * 3)], n = pares(t).length;
        const py = { cinco: "len([1 for a in range(10) for d in range(1,10) if a >= d and not (d//5 <= a//5 and d%5 <= a%5)])", dez: "len([1 for a in range(10) for d in range(1,10) if a < d and a//5 + (10-d)//5 <= 1 and a%5 + (10-d)%5 <= 4])", "dez+cinco": "len([1 for a in range(10) for d in range(1,10) if a < d and not (a//5 + (10-d)//5 <= 1 and a%5 + (10-d)%5 <= 4)])" }[t];
        return { enun: R`<p>Entre os 90 pares (algarismo da haste a, algarismo tirado d), em quantos se usa a regra "${NT[t]}" de tirar?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>Separe: a ≥ d (sem empréstimo) ou a &lt; d (com empréstimo); depois, "sai direto" ou não.</p>`, R`<p>O chefão deste tema dá um atalho: cada regra de tirar tem tantos pares quanto a de somar de mesmo nome.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${n} pares (o site contou na tabela das regras; é o mesmo número da regra de somar correspondente).</p>`, py }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Nas nove subtrações do exercício 123456789 (partindo de 1111111101), quantos empresta-uns (regra "${NT.dez}" com empréstimo, sem a conta de 5) aparecem, contando os em cadeia?</p>`, fig: T.figN(1111111101, D), num: { v: cnt.dez, tol: 0 },
        dicas: [R`<p>Faça no laboratório, no modo com as subtrações.</p>`, R`<p>Ele conta os passos de cada tipo.</p>`], resp: `${cnt.dez}.`, sol: R`<p>Resolução: o site fez as nove subtrações com as regras: direta ${cnt.trivial}, conta de 5 ${cnt.cinco}, empresta-um ${cnt.dez}, duas trocas ${cnt["dez+cinco"]}. No fim, o ábaco volta a zero.</p>`, py: String(cnt.dez) }) }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13), k = T.achaConta(r, { tipos: TIP, alg: 4, op: OP, precisa: "dez", quantos: 2 }), n = k.c.passos.filter((q) => q.vai).length;
        return { enun: R`<p>Fazendo ${k.x} − ${k.y}, quantas vezes se tira 1 da haste da esquerda?</p>`, fig: T.figN(k.x, D), num: { v: n, tol: 0 },
          dicas: [R`<p>Cada haste com algarismo menor que o tirado pede um empréstimo; um empréstimo num 0 pede outro.</p>`, R`<p>Haste por haste, da esquerda para a direita.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${k.c.passos.filter((q) => q.vai).map((q) => `${Z.LET[q.k]} (${q.a} − ${q.d})`).join("; ")}: ${n}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Na regra "${Z.linha(7, OP, "dez+cinco").pt}" (tirar 7), por que se tiram 2 contas de 1 no fim?</p>`, fig: Z.fig([1, 5], { D, letras: true, digitos: true, larg: 220 }), ...Z.alts("porque é preciso devolver 3 = 5 − 2, e não há 3 contas de 1 livres", ["porque 7 − 5 = 2 e a de 5 já saiu", "porque a haste da esquerda tinha 2", "porque tirar 7 é tirar 2 vezes 5 menos 3", "porque a fonte errou e deveria ser 3"], p),
        dicas: [R`<p>No empresta-um, devolve-se 10 − 7 = 3.</p>`, R`<p>Devolver 3 numa haste com a de 5 longe e poucas de 1 é o caso da conta de 5 de somar.</p>`], resp: "porque é preciso devolver 3 = 5 − 2, e não há 3 contas de 1 livres", sol: R`<p>Empresta-se 1 (−10) e devolve-se 3. Se não há três contas de 1 livres, soma-se 3 como 5 − 2 (U04): desce a de 5 e tiram-se 2.</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), x = T.sorteio(r, 100, 999) * 10, y = T.sorteio(r, 11, 99); const c = Z.conta(Z.estadoDe(x, 12), y, 12, OP);
        return { enun: R`<p>Fazendo ${x} − ${y} com as regras, quantos passos há (contando cada empresta-um, inclusive os em cadeia, como passo)?</p>`, fig: T.figN(x, D), num: { v: c.passos.length, tol: 0 },
          dicas: [R`<p>Comece pelas dezenas de ${y}.</p>`, R`<p>As unidades de ${x} são 0: o empréstimo vai para as dezenas, que podem já ter mudado.</p>`], resp: `${c.passos.length}.`, sol: R`<p>Resolução: ${c.passos.map((q) => `${Z.LET[q.k]}: ${q.a} − ${q.d}`).join("; ")}: ${c.passos.length} passos. Fica ${x - y}.</p>`, py: String(c.passos.length) }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TIP, alg: 3, op: OP, precisa: "dez+cinco" }),
    ];
    const chefao = F.chefao({ titulo: "Tirar é somar ao contrário, regra por regra",
      enun: R`<p>Mostre que, para todo par (a, d), a regra usada para tirar d de uma haste com a é a regra de mesmo nome usada para somar d a uma haste com b = (a − d) mod 10. (Por exemplo: tirar 3 de 6 usa a conta de 5, e somar 3 a 3 também.) Conclua que as regras de tirar têm 35, 10, 35 e 10 pares.</p>`,
      fig: Z.figPar([0, 6], [0, 3], { letras: true, digitos: true }),
      dicas: [R`<p>Somar d a b e tirar d de a = b + d (mod 10) são o mesmo movimento ao contrário: as contas que entram numa vão sair na outra.</p>`, R`<p>Com empréstimo: a &lt; d corresponde a b + d ≥ 10 (vai-um). Sem: a ≥ d corresponde a b + d ≤ 9.</p>`],
      sol: R`<p>Sem empréstimo ($a \ge d$): $b = a - d$ e $b + d = a \le 9$. Tirar $d$ direto de $a$ ⇔ as contas de $d$ estão encostadas em $a$ ⇔ estavam livres em $b$ ⇔ somar $d$ a $b$ é direto (U07). Se não é direto, os dois usam a conta de 5. Com empréstimo ($a \lt d$): $b = a + 10 - d$ e $b + d \ge 10$. Tirar $d$ é tirar 1 da esquerda e devolver $10 - d$ a $a$, que dá $b$; somar $d$ a $b$ é passar 1 e tirar $10 - d$ de $b$, que dá $a$. Devolver $10 - d$ a $a$ é direto ⇔ tirar $10 - d$ de $b$ é direto: os dois são "empresta-um/vai-um" ou os dois são "duas trocas". Como $a \mapsto (a - d) \bmod 10$ é uma bijeção dos algarismos para cada $d$, as contagens são as da soma: 35, 10, 35, 10. (O site conferiu os 90 pares: ${iguais} de 90 iguais.)</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Quando faltam contas para tirar</div>
        <p class="q">Haste com 2, é preciso tirar 5. Não há o que tirar. De onde vem a diferença?</p></div>
        ${F.chute({ q: "Para tirar 5 de uma haste com 2 (e 1 na haste da esquerda), a fonte manda:", ops: ["tirar 1 da haste da esquerda e devolver 5 a esta", "tirar a conta de 5 e devolver 3", "subir 3 contas de 1"], certa: 0, exp: "12 − 5: tirar 1 da esquerda tira 10, devolver 5 acerta (−10 + 5 = −5). A haste fica 2 + 5 = 7." })}`),
      F.secao("cinco", "Tirar com a conta de 5", R`${tab("cinco")}
        ${F.demo("Por que a regra dá a diferença certa", R`<p><b>Com números primeiro.</b> 6 − 3: há uma conta de 1, precisa de três. Tirar 5 (a de 5 está encostada) e devolver 2: 6 − 5 + 2 = 3.</p>
          <p><b>Em geral.</b> Com $a = 5 + u$, $d$ de 1 a 4 e $u \lt d$ (senão seria direto): tirar 5 e devolver $5 - d$, que cabe porque há $4 - u \ge 5 - d$ contas de 1 livres. Fica $u + 5 - d = a - d$.</p>`)}
        ${F.formula(R`a - d = (a - 5) + (5 - d),\qquad a = 5 + u,\ u \lt d \le 4`, "Conta de 5 para tirar")}`),
      F.secao("empresta", "O empresta-um e as duas trocas", R`${tab("dez")}${tab("dez+cinco")}
        ${F.demo("O empresta-um dá a diferença certa, e pode ir em cadeia", R`<p><b>Com números primeiro.</b> 12 − 5: tirar 1 das dezenas tira 10; devolver 5 às unidades: 12 − 10 + 5 = 7. Em 2000 − 3, as dezenas e as centenas têm 0: tirar 1 delas é outro empresta-um, até os milhares.</p>
          <p><b>Em geral.</b> Se $a \lt d$: $a - d = -10 + (a + 10 - d)$, e $a + 10 - d$ fica entre 1 e 9. Tirar 1 da haste da esquerda é tirar 1 dela pela mesma tabela: direto se ela tem algo, empresta-um de novo se tem 0. Devolver $10 - d$ é somar: direto, ou pela conta de 5 (as duas trocas: devolva 5, tire $d - 5$).</p>`)}
        ${F.formula(R`a - d = -\underbrace{1}_{\text{haste da esquerda}}\cdot 10 + \bigl(a + (10 - d)\bigr),\qquad a \lt d`, "Empresta-um")}
        ${F.caixa("pegadinha", R`<p>Devolve-se 10 − d, não d. Para tirar 8 de 3 (com 1 na esquerda): tire 1 da esquerda e devolva <b>2</b>; fica 5. E com 0 na esquerda o empréstimo vai mais longe: esquecer isso deixa a haste da esquerda "negativa", o que o ábaco nem consegue mostrar.</p>`, "Devolver quanto?")}
        ${F.caixa("fisico", R`<p>No exercício 123456789 da fonte, as nove subtrações desfazem as nove somas: ${nota("ex_erro")} No laboratório, faça as dezoito contas e veja as linhas de tirar da tabela aparecerem todas.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>A tabela das regras no modo "tirar", o exercício 123456789 com as subtrações, o "qual regra?" e subtrações guiadas.</p><div id="lab-tab8"></div><div id="lab-123m"></div><div id="lab-qual8"></div><div id="lab-guia8"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>O chefão é um exemplo de "involução" escondida: o mapa (a, d) ↦ ((a − d) mod 10, d) transforma o problema de tirar no de somar. Achar um mapa assim é o coração de muitas demonstrações de olimpíada.</p>`)}
        ${F.caixa("ponte", R`<p>Os computadores quase não têm circuito de subtrair: tiram somando o complemento. O ábaco faz o contrário em cada haste, mas a ideia é a mesma, e é por isso que a tabela de tirar espelha a de somar.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Conta de 5: tire 5, devolva 5 − d.</li><li>Empresta-um: tire 1 da esquerda, devolva 10 − d (em cadeia pelos zeros).</li><li>Duas trocas: tire 1 da esquerda, devolva 5, tire d − 5.</li><li>Cada regra de tirar é a de somar ao contrário: 35, 10, 35, 10 pares.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-tab8"); e.outerHTML = F.lab("Tabela das regras: algarismo da haste × algarismo somado", "lab-tab8"); SIM.abRegras(document.getElementById("lab-tab8"), F, { op: "-" });
    e = document.getElementById("lab-123m"); e.outerHTML = F.lab("O exercício 123456789", "lab-123m"); SIM.ab123(document.getElementById("lab-123m"), F, { tirar: true });
    e = document.getElementById("lab-qual8"); e.outerHTML = F.lab("Qual regra usar?", "lab-qual8"); SIM.abQualRegra(document.getElementById("lab-qual8"), F, { ops: ["-"] });
    e = document.getElementById("lab-guia8"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia8"); SIM.abGuia(document.getElementById("lab-guia8"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial", "cinco", "dez", "dez+cinco"], precisa: "dez", alg: 3, op: "-" }) });
  },
});
