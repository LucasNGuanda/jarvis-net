/* Ábaco U05 · Somar passando para a haste da esquerda (o vai-um).
   Fonte: linhas "One ; cancel nine, forward ten" a "Nine ; cancel one, forward ten" da tabela do Wikibooks "Traditional Abacus and Bead
   Arithmetic" (capítulo "Addition and subtraction"; a própria fonte explica "forward ten" como "carry one to the left column") e a frase
   da Wikipedia "Soroban" sobre o número complementar (SIM.ABL.NOTAS.wp_complemento). CC BY-SA 4.0. Tradução do site.
   Do site: a condição exata da regra (o complemento sai inteiro desta haste), a contagem dos 35 pares e as demonstrações; o vai-um
   que cai numa haste com 9 vira outro passo, pela mesma tabela (o motor aplica a regra de novo na haste da esquerda). */
F.registrar("abaco/U05", {
  retoma: ["abaco/U03", "abaco/U04"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, N = SIM.ABL.NOTAS, RG = SIM.ABL.REGRAS;
    const DEZ = RG.filter((r) => r.op === "+" && r.tipo === "dez"), TIP = ["trivial", "cinco", "dez"];
    const pares = (t) => { const v = []; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if ((Z.tipoRegra(a, d, "+") || "trivial") === t) v.push([a, d]); return v; };
    const P10 = pares("dez"), pyDez = "len([1 for a in range(10) for d in range(1,10) if a+d >= 10 and (10-d)//5 <= a//5 and (10-d)%5 <= a%5])";
    const tabFonte = `<table class="tb"><tr><th>somar</th><th>na fonte</th><th>tradução do site</th><th>vale com a haste em</th></tr>${DEZ.map((r) => `<tr><td>${r.d}</td><td lang="en">${r.en}</td><td>${r.pt}</td><td>${P10.filter((c) => c[1] === r.d).map((c) => c[0]).join(", ")}</td></tr>`).join("")}</table>`;
    /* chefão: somar 1 de 0 até 100, contando os tipos de regra */
    const cont = { trivial: 0, cinco: 0, dez: 0, "dez+cinco": 0 }; { let st = Z.vazio(13); for (let n = 0; n < 100; n++) { const c = Z.conta(st, 1, 12, "+"); c.passos.forEach((q) => cont[q.tipo]++); st = c.estado; } }

    const exemplos = F.exemplo({ titulo: "O vai-um no ábaco", casos: [
      { nome: "Uma haste: 7 + 5", gerar: (p) => { const [a, d] = p ? [7, 5] : P10[Math.floor(Math.random() * P10.length)], L = Z.linha(d, "+", "dez");
        return { enun: R`<p>A haste B tem ${a} e a A tem 0. Some ${d} na haste B.</p>`, fig: Z.figPar([0, a], [1, a + d - 10], { letras: true, digitos: true }),
          passos: [R`<p>(i) ${a} + ${d} = ${a + d} passa de 9: não cabe numa haste.</p>`, R`<p>(ii) A fonte: "<span lang="en">${L.en}</span>": ${L.pt}.</p>`, R`<p>(iii) Por quê: ${d} = 10 − ${10 - d}. Uma conta de 1 na haste da esquerda vale 10; tirar ${10 - d} aqui completa a troca.</p>`, R`<p>(iv) A fica com 1, B com ${a} − ${10 - d} = ${a + d - 10}: <b>${a + d}</b>.</p>`], resp: String(a + d) }; } },
      { nome: "Uma soma de três algarismos", gerar: (p) => { const r = T.rnd(p, 2), k = T.achaConta(r, { tipos: TIP, alg: 3, precisa: "dez" }), ps = T.passosConta(k.x, k.y, "+");
        return { enun: R`<p>Faça ${k.x} + ${k.y}.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Da esquerda para a direita. Quando uma haste passa de 9, tira-se o complemento de 10 e soma-se 1 à haste da esquerda.</p>`, R`<p>(ii) Os passos (o vai-um é um passo à parte, na haste da esquerda):</p>${T.tabPassos(ps, { de: 8 })}`, R`<p>(iii) Resultado: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
      { nome: "Vai-um em cadeia: 1997 + 3", gerar: (p) => { const ps = T.passosConta(1997, 3, "+");
        return { enun: R`<p>Faça 1997 + 3.</p>`, fig: T.figN(1997, D),
          passos: [R`<p>(i) Unidades: 7 + 3, regra do vai-um: tire 7, passe 1 para a esquerda.</p>`, R`<p>(ii) O 1 cai nas dezenas, que têm 9: 9 + 1 também passa de 9, e a mesma tabela manda tirar 9 e passar 1 de novo. Idem nas centenas.</p>${T.tabPassos(ps, { de: 8 })}`, R`<p>(iii) O vai-um para nos milhares (1 + 1 = 2, direto): <b>2000</b>.</p>`], resp: "2000" }; } },
    ] });

    const exs = [
      T.exRegra(F, 1, "Físico", { tipos: ["dez"] }),
      T.exConta(F, 2, "Físico", { tipos: TIP, alg: 2, precisa: "dez" }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const d = p ? 6 : 1 + Math.floor(Math.random() * 9);
        return { enun: R`<p>Na regra do vai-um, para somar ${d}, quanto se tira da haste?</p>`, fig: Z.fig([0, 9], { D, letras: true, digitos: true, larg: 220 }), num: { v: 10 - d, tol: 0 },
          dicas: [R`<p>${d} = 10 − ?</p>`, R`<p>${N.wp_complemento.pt}</p>`], resp: `${10 - d}.`, sol: R`<p>Resolução: o complemento de 10 de ${d} é ${10 - d}: tira-se ${10 - d} aqui e soma-se 1 (que vale 10) na haste da esquerda.</p>`, py: `10 - ${d}` }; } }),
      T.exConta(F, 4, "Físico", { tipos: TIP, alg: 3, precisa: "dez" }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 5), k = p ? 4 : 2 + Math.floor(r() * 5), x = Number("1" + "9".repeat(k)) ;
        return { enun: R`<p>O ábaco mostra ${x}. Somando 1, quantas hastes mudam de algarismo?</p>`, fig: T.figN(x, D), num: { v: k + 1, tol: 0 },
          dicas: [R`<p>O 1 entra nas unidades, que têm 9.</p>`, R`<p>Cada 9 vira 0 e passa 1 adiante; o vai-um para no 1.</p>`], resp: `${k + 1}.`, sol: R`<p>Resolução: os ${k} noves viram 0 e o 1 da frente vira 2: ${k + 1} hastes mudam. Fica ${x + 1}.</p>`, py: `len([j for j in range(15) if (${x}//10**j%10) != (${x + 1}//10**j%10)])` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Na tabela da fonte, "forward ten" quer dizer:</p>`, fig: Z.fig([0, 8], { D, letras: true, digitos: true, larg: 220 }), ...Z.alts("passar 1 para a haste da esquerda (vai-um)", ["somar 10 contas de 1 nesta haste", "tirar 10 desta haste", "mudar a haste das unidades", "descer a conta de 5 da haste da esquerda"], p),
        dicas: [R`<p>Uma conta de 1 na haste da esquerda vale quanto, nesta haste?</p>`, R`<p>A fonte explica a primeira linha entre parênteses.</p>`], resp: "passar 1 para a haste da esquerda (vai-um)", sol: R`<p>A primeira linha da fonte diz: "<span lang="en">${DEZ[0].en}</span>". Uma conta de 1 da haste da esquerda vale 10 nesta.</p>` }) }),
      T.exMexe(F, 7, "Físico", { tipos: TIP, alg: 2, precisa: "dez" }),
      T.exRegra(F, 8, "Físico", { tipos: TIP }),
      T.exConta(F, 9, "Físico", { tipos: TIP, alg: 4, precisa: "dez", quantos: 2 }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 10), k = T.achaConta(r, { tipos: TIP, alg: 4, precisa: "dez", quantos: 2 }), n = k.c.passos.filter((q) => q.vai).length;
        return { enun: R`<p>Fazendo ${k.x} + ${k.y}, quantas vezes se passa 1 para a haste da esquerda?</p>`, fig: T.figN(k.x, D), num: { v: n, tol: 0 },
          dicas: [R`<p>Cada haste que passa de 9 dá um vai-um, e um vai-um que cai num 9 dá outro.</p>`, R`<p>Faça haste por haste, da esquerda para a direita.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${k.c.passos.filter((q) => q.vai).map((q) => `${Z.LET[q.k]} (${q.a} + ${q.d})`).join("; ")}: ${n}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Entre os 90 pares (algarismo da haste a de 0 a 9, algarismo somado d de 1 a 9), em quantos a regra é exatamente a do vai-um ("tire 10 − d, passe 1")?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: P10.length, tol: 0 },
        dicas: [R`<p>Precisa: a + d ≥ 10 e dar para tirar 10 − d desta haste direto.</p>`, R`<p>Escreva a = 5c + u e k = 10 − d = 5c' + u'. Tirar direto: c' ≤ c e u' ≤ u.</p>`], resp: `${P10.length}.`, sol: R`<p>Resolução: com a + d ≥ 10 há 45 pares (a de 1 a 9, d de 10 − a a 9). Em 10 deles tirar o complemento direto não dá (a de 5 a 8 e complemento de 1 a 4 maior que as contas de 1: são os casos do U06). Sobram ${P10.length}.</p>`, py: pyDez }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12), k = T.sorteio(r, 3, 6), x = Number("9".repeat(k)), y = T.sorteio(r, 1, 9);
        const c = Z.conta(Z.estadoDe(x, 12), y, 12, "+"); return { enun: R`<p>Fazendo ${x} + ${y} com as regras, quantos passos há (contando cada vai-um como um passo)?</p>`, fig: T.figN(x, D), num: { v: c.passos.length, tol: 0 },
          dicas: [R`<p>O ${y} entra nas unidades (9 + ${y} passa de 9).</p>`, R`<p>Depois, cada 9 que recebe 1 passa 1 adiante, até a haste vazia da frente.</p>`], resp: `${c.passos.length}.`, sol: R`<p>Resolução: 1 passo nas unidades, ${k - 1} vai-uns pelos outros noves e 1 na haste vazia da frente: ${c.passos.length}. Fica ${x + y}.</p>`, py: `${k} + 1` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13); let x; do { x = T.sorteio(r, 1000, 9999); } while (String(x).includes("9"));
        let c = 0; for (let y = 1; y <= 9; y++) if (Z.conta(Z.estadoDe(x, 12), y, 12, "+").passos.some((q) => q.vai)) c++;
        const u = x % 10;
        return { enun: R`<p>O ábaco mostra ${x}. Para quantos algarismos y de 1 a 9 a soma ${x} + y tem vai-um?</p>`, fig: T.figN(x, D), num: { v: c, tol: 0 },
          dicas: [R`<p>Só as unidades recebem y.</p>`, R`<p>Há vai-um quando ${u} + y ≥ 10.</p>`], resp: `${c}.`, sol: R`<p>Resolução: y de ${10 - u} a 9: ${c} ${c === 1 ? "valor" : "valores"}.</p>`, py: `len([y for y in range(1,10) if ${u} + y >= 10])` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Por que a regra do vai-um dá a soma certa?</p>`, fig: Z.fig([0, 7], { D, letras: true, digitos: true, larg: 220 }), ...Z.alts("porque somar 10 e tirar 10 − d é o mesmo que somar d, e 1 na haste da esquerda vale 10", ["porque a haste da esquerda sempre tem 9", "porque 10 − d é sempre menor que 5", "porque a conta de 5 vale 10 na haste da esquerda", "porque o vai-um só acontece nas hastes com ponto"], p),
        dicas: [R`<p>Quanto vale, nesta haste, uma conta de 1 da haste da esquerda?</p>`, R`<p>a + d = (a − (10 − d)) + 10.</p>`], resp: "porque somar 10 e tirar 10 − d é o mesmo que somar d, e 1 na haste da esquerda vale 10", sol: R`<p>a + d = (a − (10 − d)) + 10: o 10 vai para a haste da esquerda como uma conta de 1, e o que fica aqui é a − (10 − d), que é a + d − 10, entre 0 e 8.</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const k = p ? 3 : 2 + Math.floor(Math.random() * 3); let c = 0; const M = Math.pow(10, k); for (let x = 0; x < M; x++) if (Z.conta(Z.estadoDe(x, 12), 1, 12, "+").passos.length === 1) c++;
        return { enun: R`<p>Entre os números de 0 a ${"9".repeat(k)}, para quantos somar 1 é um passo só (sem vai-um)?</p>`, fig: T.figN(0, D), num: { v: c, tol: 0 },
          dicas: [R`<p>Somar 1 tem vai-um só quando as unidades são 9.</p>`, R`<p>Conte os números que não terminam em 9.</p>`], resp: `${c}.`, sol: R`<p>Resolução: dos ${M} números, ${M / 10} terminam em 9; os outros ${c} recebem o 1 nas unidades, num passo só (direto ou com a conta de 5).</p>`, py: `${M} - ${M} // 10` }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TIP, alg: 3, precisa: "dez", quantos: 2 }),
    ];
    const chefao = F.chefao({ titulo: "Contar até 100 no ábaco",
      enun: R`<p>Comece com o ábaco zerado e some 1, de novo e de novo, até chegar a 100 (cem somas). Contando também os vai-uns como passos, quantas vezes se usa (a) a regra direta, (b) a regra da conta de 5, (c) a regra do vai-um? (d) Alguma vez aparece a regra do U06 (vai-um com a conta de 5)? Por quê?</p>`,
      fig: T.figN(0, D),
      dicas: [R`<p>Nas unidades, o algarismo passa por 0, 1, …, 9 dez vezes. Somar 1 em 4 pede a conta de 5; em 9, o vai-um.</p>`, R`<p>Os vai-uns somam 1 nas dezenas, que passam por 0, 1, …, 9 uma vez.</p>`],
      sol: R`<p>Unidades, nas 100 somas: algarismo 0 a 3 e 5 a 8, direto (80 vezes); 4, conta de 5 (10 vezes); 9, vai-um (10 vezes). Os 10 vai-uns somam 1 nas dezenas, que estão em 0, 1, …, 9: direto 8 vezes, conta de 5 uma vez (dezena 4), vai-um uma vez (dezena 9), e esse último põe 1 nas centenas, direto.</p><p><b>(a)</b> ${cont.trivial}; <b>(b)</b> ${cont.cinco}; <b>(c)</b> ${cont.dez} (o site refez as cem somas com as regras e conferiu esses números). <b>(d)</b> ${cont["dez+cinco"] ? "Sim." : "Não"}: a regra do U06 para somar 1 nunca vale (somar 1 com vai-um só acontece em 9, e tirar o complemento 9 de 9 é direto).</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Quando a haste passa de 9</div>
        <p class="q">Uma haste só vai até 9. Como somar 5 numa haste que já tem 7?</p></div>
        ${F.chute({ q: "Para somar 5 numa haste com 7, a fonte manda:", ops: ["tirar 5 desta haste e passar 1 para a haste da esquerda", "subir 5 contas de 1", "descer a conta de 5 e passar 1 para a esquerda"], certa: 0, exp: "5 = 10 − 5. A conta de 1 que vai para a esquerda vale 10; tirando 5 aqui, a soma fica certa: 7 + 5 = 12." })}`),
      F.secao("regra", "O complemento de 10", R`
        ${nota("wp_complemento")}
        <p>As linhas da tabela da fonte para o vai-um (a tradução é do site; a coluna da direita foi contada pelo site, com a regra da seção seguinte):</p>${tabFonte}
        ${F.demo("A regra do vai-um dá a soma certa", R`<p><b>Com números primeiro.</b> 7 + 5: tirar 5 deixa 2; passar 1 para a esquerda soma 10. Total 10 + 2 = 12 = 7 + 5.</p>
          <p><b>Em geral.</b> Se $a + d \ge 10$, escreva $a + d = 10 + \bigl(a - (10 - d)\bigr)$. O número $a - (10 - d) = a + d - 10$ está entre 0 e 8, cabe na haste; o 10 é uma conta de 1 na haste da esquerda, que vale dez vezes mais. Então "tire $10 - d$, passe 1" deixa no ábaco exatamente o valor de antes mais $d$.</p>`)}
        ${F.formula(R`a + d = \underbrace{1}_{\text{haste da esquerda}}\cdot 10 + \bigl(a - (10 - d)\bigr),\qquad a + d \ge 10`, "O vai-um")}
        ${F.caixa("pegadinha", R`<p>O erro clássico é passar 1 para a esquerda e esquecer de tirar o complemento aqui (dá 10 a mais), ou tirar d em vez de 10 − d. Para somar 8: tire <b>2</b>, não 8.</p>`, "Tirar quanto?")}`),
      F.secao("quando", "Quando a regra vale, e o vai-um em cadeia", R`
        ${F.demo("Quando a regra do vai-um é a que se usa (35 pares)", R`<p><b>Com números primeiro.</b> Haste com 6, somar 8: complemento 2; tirar 2 de 6 (uma conta de 5 e uma de 1) não dá direto, porque só há uma conta de 1. É o caso do U06. Haste com 7, somar 8: tirar 2 de 7 dá direto (duas contas de 1): é a regra deste tema.</p>
          <p><b>Em geral.</b> Com $a = 5c + u$ e o complemento $k = 10 - d = 5c' + u'$, a regra deste tema vale quando $a + d \ge 10$ e o complemento sai direto: $c' \le c$ e $u' \le u$. Dos 45 pares com $a + d \ge 10$, falham os 10 em que $a$ tem a de 5, o complemento é de 1 a 4 e há menos contas de 1 que ele ($u \lt k$). Ficam 35.</p>`)}
        ${F.demo("O vai-um que cai num 9", R`<p><b>Com números primeiro.</b> 1997 + 3: o 1 que vai para as dezenas encontra 9, e 9 + 1 passa de 9 de novo; a tabela manda tirar 9 e passar 1. Idem nas centenas. Só nos milhares (1 + 1) ele para.</p>
          <p><b>Em geral.</b> Passar 1 para a esquerda é somar 1 àquela haste, e somar 1 segue a mesma tabela: direto ou conta de 5 se ela não tem 9, vai-um se tem 9. Com $m$ noves seguidos à esquerda, há $m$ vai-uns a mais, e o último cai numa haste sem 9 (ou vazia).</p>`)}
        ${F.formula(R`\text{passos} = 1 + m\quad (m = \text{noves seguidos à esquerda da haste})`, "Vai-um em cadeia")}
        ${F.caixa("fisico", R`<p>Quem calcula faz o vai-um com a mão já indo para a esquerda: tira o complemento com o polegar ou o indicador e, no mesmo gesto, sobe uma conta da haste vizinha. Por isso a fonte prefere a esquerda para a direita: ${N.so_esquerda.pt.toLowerCase()}</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Na tabela, as casas com * são as que passam 1 para a esquerda. Depois, o "qual regra?" com os três casos e somas inteiras com vai-um no ábaco 3D.</p><div id="lab-tab5"></div><div id="lab-qual5"></div><div id="lab-guia-vai"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>"Quantos vai-uns tem a soma?" é pergunta clássica de olimpíada (contar os vai-uns ao somar dois números numa base dá a potência do primo que divide um coeficiente binomial: é o teorema de Kummer). No ábaco, cada vai-um é um passo à parte, e contá-lo é olhar a conta.</p>`)}
        ${F.caixa("ponte", R`<p>Num computador, o vai-um em cadeia é o caminho mais lento de um somador simples: somar 1 a 0111…1 obriga o vai-um a atravessar todas as posições. Os somadores rápidos calculam de antemão onde haverá vai-um, exatamente para não esperar a cadeia.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Passou de 9: tire o complemento de 10 (10 − d) e passe 1 para a esquerda.</li><li>Vale em 35 pares; nos outros 10 com a + d ≥ 10 entra a conta de 5 (U06).</li><li>O vai-um soma 1 na haste da esquerda pela mesma tabela; num 9, vira outro vai-um.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-tab5"); e.outerHTML = F.lab("Tabela das regras: algarismo da haste × algarismo somado", "lab-tab5"); SIM.abRegras(document.getElementById("lab-tab5"), F, { op: "+" });
    e = document.getElementById("lab-qual5"); e.outerHTML = F.lab("Qual regra usar?", "lab-qual5"); SIM.abQualRegra(document.getElementById("lab-qual5"), F, { ops: ["+"], tipos: ["trivial", "cinco", "dez"] });
    e = document.getElementById("lab-guia-vai"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-vai"); SIM.abGuia(document.getElementById("lab-guia-vai"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial", "cinco", "dez"], precisa: "dez", alg: 3 }) });
  },
});
