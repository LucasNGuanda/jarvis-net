/* Ábaco U06 · Somar com as duas trocas juntas.
   Fonte: linhas "Six ; raise one, cancel five, forward ten" a "Nine; raise four, cancel five, forward ten" da tabela do Wikibooks
   "Traditional Abacus and Bead Arithmetic" ("Addition and subtraction") e o exercício 123456789 do capítulo "Extending the 123456789
   exercise" (SIM.ABL.NOTAS.ex_123, ex_erro, ex_pares, ex_fundo). CC BY-SA 4.0. Tradução do site.
   Do site: a condição exata (complemento de 1 a 4 maior que as contas de 1, com a de 5 encostada), a contagem dos 10 pares e as
   demonstrações; as contagens do exercício 123456789 são do motor do site (Z.conta), refeitas no teste. */
F.registrar("abaco/U06", {
  retoma: ["abaco/U04", "abaco/U05"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, RG = SIM.ABL.REGRAS;
    const DC = RG.filter((r) => r.op === "+" && r.tipo === "dez+cinco"), TIP = ["trivial", "cinco", "dez", "dez+cinco"];
    const P = []; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if (Z.tipoRegra(a, d, "+") === "dez+cinco") P.push([a, d]);
    const pyDC = "len([1 for a in range(10) for d in range(1,10) if a+d >= 10 and not ((10-d)//5 <= a//5 and (10-d)%5 <= a%5)])";
    const tabFonte = `<table class="tb"><tr><th>somar</th><th>na fonte</th><th>tradução do site</th><th>vale com a haste em</th></tr>${DC.map((r) => `<tr><td>${r.d}</td><td lang="en">${r.en}</td><td>${r.pt}</td><td>${P.filter((c) => c[1] === r.d).map((c) => c[0]).join(", ")}</td></tr>`).join("")}</table>`;
    /* exercício 123456789: contagens do motor */
    let st = Z.vazio(13); const tot = []; const cnt = { trivial: 0, cinco: 0, dez: 0, "dez+cinco": 0 }, pares = new Set();
    for (let k = 0; k < 9; k++) { const c = Z.conta(st, 123456789, 12, "+"); c.passos.forEach((q) => { cnt[q.tipo]++; pares.add(q.a + "," + q.d); }); st = c.estado; tot.push(Z.valor(st, 12)); }

    const exemplos = F.exemplo({ titulo: "Vai-um com a conta de 5", casos: [
      { nome: "Uma haste: 6 + 8", gerar: (p) => { const [a, d] = p ? [6, 8] : P[Math.floor(Math.random() * P.length)], L = Z.linha(d, "+", "dez+cinco"), k = 10 - d;
        return { enun: R`<p>A haste B tem ${a} e a A tem 0. Some ${d} em B.</p>`, fig: Z.figPar([0, a], [1, a + d - 10], { letras: true, digitos: true }),
          passos: [R`<p>(i) ${a} + ${d} passa de 9: vai-um. Seria preciso tirar o complemento ${k}.</p>`, R`<p>(ii) Mas ${a} tem a de 5 e só ${a - 5} de 1: não dá para tirar ${k} contas de 1. Tira-se o ${k} como 5 − ${5 - k}.</p>`, R`<p>(iii) A fonte: "<span lang="en">${L.en}</span>": ${L.pt}.</p>`, R`<p>(iv) B: ${a} + ${5 - k} − 5 = ${a + d - 10}; A recebe 1: <b>${a + d}</b>.</p>`], resp: String(a + d) }; } },
      { nome: "Uma soma de três algarismos", gerar: (p) => { const r = T.rnd(p, 2), k = T.achaConta(r, { tipos: TIP, alg: 3, precisa: "dez+cinco" }), ps = T.passosConta(k.x, k.y, "+");
        return { enun: R`<p>Faça ${k.x} + ${k.y}.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Haste por haste, da esquerda para a direita, escolhendo a regra pela situação das contas.</p>`, R`<p>(ii) Os passos:</p>${T.tabPassos(ps, { de: 8 })}`, R`<p>(iii) Resultado: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
      { nome: "O começo do exercício 123456789", gerar: (p) => { const ps = T.passosConta(123456789, 123456789, "+");
        return { enun: R`<p>Com 123456789 no ábaco, some 123456789 de novo.</p>`, fig: T.figN(123456789, D),
          passos: [R`<p>(i) A fonte propõe: ${nota("ex_123")}</p>`, R`<p>(ii) A segunda soma, passo a passo:</p>${T.tabPassos(ps, { de: 3 })}`, R`<p>(iii) Fica <b>246913578</b>: e já apareceram as regras direta, da conta de 5 e do vai-um.</p>`], resp: "246913578" }; } },
    ] });

    const exs = [
      T.exRegra(F, 1, "Físico", { tipos: ["dez+cinco"] }),
      T.exConta(F, 2, "Físico", { tipos: TIP, alg: 2, precisa: "dez+cinco" }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const [a, d] = p ? [7, 9] : P[Math.floor(Math.random() * P.length)];
        return { enun: R`<p>A haste tem ${a}; soma-se ${d} com a regra das duas trocas. Quantas contas de 1 se sobem nesta haste?</p>`, fig: Z.fig([0, a], { D, letras: true, digitos: true, larg: 220 }), num: { v: d - 5, tol: 0 },
          dicas: [R`<p>O complemento de ${d} é ${10 - d}, e ${10 - d} = 5 − ${d - 5}.</p>`, R`<p>Tirar ${10 - d} = tirar a de 5 e devolver ${d - 5} de 1.</p>`], resp: `${d - 5}.`, sol: R`<p>Resolução: sobem ${d - 5} de 1, sai a de 5 e passa 1 para a esquerda. Fica ${a + d - 10} nesta haste.</p>`, py: `${d} - 5` }; } }),
      T.exConta(F, 4, "Físico", { tipos: TIP, alg: 3, precisa: "dez+cinco" }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const d = p ? 7 : 6 + Math.floor(Math.random() * 4), as = P.filter((c) => c[1] === d).map((c) => c[0]);
        return { enun: R`<p>Em quantos algarismos de haste (0 a 9) somar ${d} pede a regra das duas trocas?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: as.length, tol: 0 },
          dicas: [R`<p>Precisa de vai-um (a + ${d} ≥ 10) e de não dar para tirar ${10 - d} contas de 1.</p>`, R`<p>a com a de 5 encostada e menos de ${10 - d} de 1.</p>`], resp: `${as.length}.`, sol: R`<p>Resolução: hastes com ${as.join(", ")}: ${as.length}.</p>`, py: `len([a for a in range(5,10) if a + ${d} >= 10 and a % 5 < 10 - ${d}])` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a fonte, para que serve somar 123456789 nove vezes e depois tirar nove vezes?</p>`, fig: T.figN(123456789, D), ...Z.alts("é um exercício que confere o próprio resultado: se o ábaco não voltar a zero, houve erro", ["é o jeito de multiplicar por 9 no ábaco moderno", "serve para achar a raiz quadrada de 123456789", "serve para decorar a tabuada do 9", "é a prova de que o ábaco tem 13 hastes"], p),
        dicas: [R`<p>O que deve acontecer no fim?</p>`, R`<p>Somar e tirar o mesmo número deixa o ábaco como estava.</p>`], resp: "é um exercício que confere o próprio resultado: se o ábaco não voltar a zero, houve erro", sol: R`<p>${nota("ex_123")}${nota("ex_erro")}</p>` }) }),
      T.exMexe(F, 7, "Físico", { tipos: TIP, alg: 2, precisa: "dez+cinco" }),
      T.exRegra(F, 8, "Físico", { tipos: TIP }),
      T.exConta(F, 9, "Físico", { tipos: TIP, alg: 4, precisa: "dez+cinco", quantos: 2 }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const k = p ? 3 : 2 + Math.floor(Math.random() * 6);
        return { enun: R`<p>Com o ábaco zerado, soma-se 123456789 ${k} vezes. Que número fica?</p>`, fig: T.figN(0, D), num: { v: tot[k - 1], tol: 0 },
          dicas: [R`<p>Somar ${k} vezes é multiplicar por ${k}.</p>`, R`<p>123456789 × ${k}.</p>`], resp: `${tot[k - 1]}.`, sol: R`<p>Resolução: o site fez as ${k} somas com as regras e o ábaco mostra ${Z.fmt(tot[k - 1])} = 123456789 × ${k}.</p>`, py: `123456789 * ${k}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Entre os 90 pares (algarismo da haste a de 0 a 9, algarismo somado d de 1 a 9), em quantos se usa a regra das duas trocas?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: P.length, tol: 0 },
        dicas: [R`<p>Vai-um (a + d ≥ 10), a de 5 encostada (a ≥ 5) e complemento k = 10 − d de 1 a 4 maior que as contas de 1 (u &lt; k).</p>`, R`<p>Para cada u de 0 a 3, os k de u + 1 a 4.</p>`], resp: `${P.length}.`, sol: R`<p>Resolução: u = 0: k de 1 a 4 (4 pares); u = 1: 3; u = 2: 2; u = 3: 1. Total 10. (E a + d ≥ 10 vale sempre aí: a + d = 5 + u + 10 − k ≥ 10 porque k ≤ 5 + u.)</p>`, py: pyDC }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Nas nove somas do exercício 123456789 (ábaco zerado), quantas vezes, contando os vai-uns como passos, se usa a regra das duas trocas?</p>`, fig: T.figN(0, D), num: { v: cnt["dez+cinco"], tol: 0 },
        dicas: [R`<p>Faça as somas no laboratório deste tema: ele conta os passos de cada tipo.</p>`, R`<p>As duas trocas aparecem quando uma haste com 5, 6, 7 ou 8 recebe 6, 7, 8 ou 9 com poucas contas de 1.</p>`], resp: `${cnt["dez+cinco"]}.`, sol: R`<p>Resolução: o site fez as nove somas com as regras e contou: direta ${cnt.trivial}, conta de 5 ${cnt.cinco}, vai-um ${cnt.dez}, duas trocas ${cnt["dez+cinco"]}.</p>`, py: String(cnt["dez+cinco"]) }) }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>A fonte diz que o exercício 123456789 não usa todos os pares de algarismos, "por exemplo, nunca se soma 3 a um 5". Nas nove somas, quantos pares (algarismo da haste, algarismo somado) diferentes aparecem, dos 90?</p>`, fig: T.figN(123456789, D), num: { v: pares.size, tol: 0 },
        dicas: [R`<p>${nota("ex_pares")}</p>`, R`<p>O laboratório conta os pares diferentes enquanto você soma.</p>`], resp: `${pares.size}.`, sol: R`<p>Resolução: contando os vai-uns (que somam 1), aparecem ${pares.size} pares diferentes; o par (5, 3) ${pares.has("5,3") ? "aparece" : "não aparece"}, como a fonte diz.</p>`, py: String(pares.size) }) }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Por que a regra das duas trocas nunca é usada para somar 1 a 5?</p>`, fig: Z.fig([0, 9], { D, letras: true, digitos: true, larg: 220 }), ...Z.alts("porque ela pede vai-um com a de 5 encostada, e com d de 1 a 5 o complemento é 5 ou mais, que sai direto quando há vai-um", ["porque somar de 1 a 5 nunca tem vai-um", "porque a fonte esqueceu essas linhas", "porque a conta de 5 não pode subir", "porque ela só vale nas hastes com ponto"], p),
        dicas: [R`<p>Quando há vai-um somando d ≤ 5, quanto a haste tinha?</p>`, R`<p>a + d ≥ 10 com d ≤ 5 obriga a ≥ 5 + (5 − d), e o complemento 10 − d ≥ 5.</p>`], resp: "porque ela pede vai-um com a de 5 encostada, e com d de 1 a 5 o complemento é 5 ou mais, que sai direto quando há vai-um", sol: R`<p>Com d ≤ 5, o complemento k = 10 − d vai de 5 a 9, e a ≥ k. Tirar k de a direto: a de 5 está lá (a ≥ 5) e as de 1 também (a − 5 ≥ k − 5). Então é sempre a regra do U05.</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), base = T.sorteio(r, 1, 8), x = Number(String(base).repeat(9)); const c = Z.conta(Z.estadoDe(x, 12), 123456789, 12, "+"); const n = c.passos.filter((q) => q.tipo === "dez+cinco").length;
        return { enun: R`<p>A fonte sugere começar o exercício com as hastes cheias de um algarismo: ${nota("ex_fundo")} Com ${x} no ábaco, quantas vezes a primeira soma de 123456789 usa a regra das duas trocas?</p>`, fig: T.figN(x, D), num: { v: n, tol: 0 },
          dicas: [R`<p>Haste por haste, da esquerda para a direita, com o vai-um.</p>`, R`<p>Lembre que um vai-um pode cair numa haste e mudar a regra dela.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${c.passos.map((q) => `${Z.LET[q.k]}: ${q.a} + ${q.d} (${Z.NOME_TIPO[q.tipo]})`).join("; ")}. Duas trocas: ${n}. Fica ${Z.fmt(x + 123456789)}.</p>`, py: String(n) }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TIP, alg: 3, precisa: "dez+cinco" }),
    ];
    const chefao = F.chefao({ titulo: "As quatro regras de somar, inteiras",
      enun: R`<p>(a) Mostre que, para todo par (a, d) com a de 0 a 9 e d de 1 a 9, exatamente uma das quatro regras de somar vale (direta, conta de 5, vai-um, duas trocas). (b) Conte quantos pares tem cada uma. (c) Mostre que a regra das duas trocas sempre pode ser feita (há contas a subir e a conta de 5 a tirar).</p>`,
      fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }),
      dicas: [R`<p>Divida primeiro por a + d ≤ 9 ou ≥ 10; depois, em cada metade, por "sai direto" ou não.</p>`, R`<p>Em (c): a regra vale com a = 5 + u, k = 10 − d de 1 a 4 e u &lt; k. Quantas contas de 1 há livres?</p>`],
      sol: R`<p><b>(a)</b> Se a + d ≤ 9, ou as contas de d cabem (direta) ou não (conta de 5): uma das duas, nunca as duas. Se a + d ≥ 10, ou o complemento sai direto (vai-um) ou não (duas trocas). Os dois casos de cima e os de baixo não se misturam.</p><p><b>(b)</b> Direta 35, conta de 5 10, vai-um 35, duas trocas 10: soma 90 (o site contou na tabela das regras).</p><p><b>(c)</b> A conta de 5 está encostada (a ≥ 5). Sobem 5 − k contas de 1; livres há 4 − u, e 5 − k ≤ 4 − u porque u ≤ k − 1. Fica 5 + u + (5 − k) − 5 = u + 5 − k = a + d − 10, com o 1 na haste da esquerda.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · O último caso de somar</div>
        <p class="q">Haste com 6 (a de 5 e uma de 1), somar 8. Passa de 9, então é vai-um e é preciso tirar 2. Mas só há uma conta de 1. E agora?</p></div>
        ${F.chute({ q: "Para somar 8 numa haste com 6, a fonte manda:", ops: ["subir 3 de 1, tirar a de 5 e passar 1 para a esquerda", "tirar 2 de 1 e passar 1 para a esquerda", "descer a conta de 5 e tirar 2"], certa: 0, exp: "Tirar 2 = tirar 5 e devolver 3. Com o vai-um: suba 3, tire a de 5, passe 1. A haste fica 6 + 3 − 5 = 4; com o 1 da esquerda, 14 = 6 + 8." })}`),
      F.secao("regra", "As duas trocas", R`
        <p>As linhas da tabela da fonte (tradução do site; a coluna da direita é contada pelo site):</p>${tabFonte}
        ${F.demo("Por que a regra dá a soma certa", R`<p><b>Com números primeiro.</b> 6 + 8: passar 1 para a esquerda soma 10, e é preciso tirar 2 aqui. 2 = 5 − 3: subir 3 contas de 1 e tirar a de 5 tira 2. Fica 6 + 3 − 5 = 4, e 10 + 4 = 14.</p>
          <p><b>Em geral.</b> Com $a = 5 + u$ e o complemento $k = 10 - d$ de 1 a 4, maior que $u$: $a + d = 10 + (a - k)$ e $-k = (5 - k) - 5$. Subir $5 - k$ contas de 1 e tirar a de 5 tira $k$; o 1 da esquerda põe o 10. O valor final é $a + d$.</p>`)}
        ${F.formula(R`a + d = 1\cdot 10 + \bigl(a + (5 - k) - 5\bigr),\qquad k = 10 - d,\ \ a = 5 + u,\ \ u \lt k \le 4`, "As duas trocas")}
        ${F.caixa("pegadinha", R`<p>Aqui sobem contas de 1, e sobem 5 − k, que é d − 5: para somar 8, sobem <b>3</b>. Quem decora "tirar o complemento" sem olhar as contas trava neste caso, porque o complemento (2) não está lá para tirar.</p>`, "Subir, não tirar")}`),
      F.secao("quatro", "As quatro regras de somar", R`
        <p>Com este caso, a tabela de somar está completa: direta (U03), conta de 5 (U04), vai-um (U05) e duas trocas.</p>
        ${F.demo("Exatamente 10 pares pedem as duas trocas", R`<p><b>Com números primeiro.</b> Haste com 5 (u = 0): somar 6, 7, 8, 9 (complementos 4, 3, 2, 1, todos maiores que 0): 4 pares. Haste com 6: somar 7, 8, 9: 3 pares. Com 7: 8 e 9. Com 8: 9. Total 10.</p>
          <p><b>Em geral.</b> A regra vale com a de 5 encostada, vai-um e $u \lt k \le 4$. Para cada $u$ de 0 a 3 há $4 - u$ valores de $k$: $4 + 3 + 2 + 1 = 10$. E o vai-um vale sempre aí, porque $a + d = 15 + u - k \ge 10$.</p>`)}
        ${F.formula(R`35 + 10 + 35 + 10 = 90 = 10 \times 9`, "Direta, conta de 5, vai-um, duas trocas")}
        ${F.caixa("fisico", R`<p>A fonte conta que se aprendiam essas regras de cor: ${nota("so_150")} Com elas na mão, quem calcula não pensa em complemento: vê "6 mais 8" e a mão já sobe 3, tira 5 e sobe 1 na esquerda.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino: o exercício 123456789", R`${nota("ex_123")}<p>No laboratório, você faz as nove somas (o ábaco anda quando mostra o total certo) e ele conta quantas vezes cada regra apareceu e quantas linhas da tabela da fonte já foram usadas. Depois, "qual regra?" com as quatro e somas guiadas.</p><div id="lab-123"></div><div id="lab-qual6"></div><div id="lab-guia-dc"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>123456789 × 9 = 1111111101: o exercício tem uma conta bonita no fim, e conferir "voltou a zero?" depois de tirar nove vezes é uma prova dos nove do próprio ábaco. Pergunta de olimpíada parecida: por que 12345679 × 9 = 111111111 (sem o 8)?</p>`)}
        ${F.caixa("ponte", R`<p>Exercício que confere a si mesmo (fazer e desfazer, e ver se volta ao começo) é a ideia dos testes de "ida e volta" em programação: codificar e decodificar, comprimir e descomprimir, e exigir que o resultado seja o original.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Vai-um com a de 5 encostada e poucas contas de 1: suba d − 5, tire a de 5, passe 1.</li><li>Vale em 10 pares; com os outros três casos, cobre os 90.</li><li>O exercício 123456789 (nove somas e nove subtrações) usa as 34 linhas da tabela e confere a si mesmo.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-123"); e.outerHTML = F.lab("O exercício 123456789", "lab-123"); SIM.ab123(document.getElementById("lab-123"), F);
    e = document.getElementById("lab-qual6"); e.outerHTML = F.lab("Qual regra usar?", "lab-qual6"); SIM.abQualRegra(document.getElementById("lab-qual6"), F, { ops: ["+"] });
    e = document.getElementById("lab-guia-dc"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-dc"); SIM.abGuia(document.getElementById("lab-guia-dc"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial", "cinco", "dez", "dez+cinco"], precisa: "dez+cinco", alg: 3 }) });
  },
});
