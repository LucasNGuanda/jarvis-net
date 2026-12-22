/* Ábaco U04 · Somar usando a conta de 5.
   Fonte: a tabela de regras do Wikibooks "Traditional Abacus and Bead Arithmetic" (capítulo "Addition and subtraction", tirada pelo livro
   de um livreto de Kwa Tak Ming), linhas "One; lower five, cancel four" a "Four; lower five, cancel one" (SIM.ABL.REGRAS, com o inglês da
   fonte e a tradução do site); a frase sobre quando usar as regras não triviais (SIM.ABL.NOTAS.so_naotriv). CC BY-SA 4.0.
   O gerador (tools/abaco/gera-abaco.py) aplica cada linha conta por conta em todo algarismo em que ela vale; o teste refaz isso.
   Do site: o nome "complemento de 5" (a fonte chama de número complementar o de 10), a condição exata de quando a regra vale e as
   demonstrações. Contagens (10 situações etc.) calculadas na página e conferidas no py. */
F.registrar("abaco/U04", {
  retoma: ["abaco/U03"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, N = SIM.ABL.NOTAS, RG = SIM.ABL.REGRAS;
    const CINCO = RG.filter((r) => r.op === "+" && r.tipo === "cinco"), TIP = ["trivial", "cinco"];
    const casos5 = []; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if (Z.tipoRegra(a, d, "+") === "cinco") casos5.push([a, d]);
    const tabFonte = `<table class="tb"><tr><th>somar</th><th>na fonte</th><th>tradução do site</th><th>quando vale</th></tr>${CINCO.map((r) => `<tr><td>${r.d}</td><td lang="en">${r.en}</td><td>${r.pt}</td><td>haste com ${casos5.filter((c) => c[1] === r.d).map((c) => c[0]).join(", ")}</td></tr>`).join("")}</table>`;
    const pyN5 = "len([1 for a in range(10) for d in range(1,10) if a+d <= 9 and not (a//5 + d//5 <= 1 and a%5 + d%5 <= 4)])";

    const exemplos = F.exemplo({ titulo: "A conta de 5 entra em cena", casos: [
      { nome: "Uma haste: 3 + 4", gerar: (p) => { const c = p ? [3, 4] : casos5[Math.floor(Math.random() * casos5.length)], [a, d] = c, L = Z.linha(d, "+", "cinco");
        return { enun: R`<p>Uma haste tem ${a}. Some ${d}.</p>`, fig: Z.figPar([0, a], [0, a + d], { letras: true, digitos: true }),
          passos: [R`<p>(i) Direto não dá: ${a} usa ${a} contas de 1, sobram ${4 - a}, e ${d} precisa de ${d}.</p>`, R`<p>(ii) A fonte: "<span lang="en">${L.en}</span>", isto é, ${L.pt}.</p>`, R`<p>(iii) Por quê: ${d} = 5 − ${5 - d}. Pôr 5 e tirar ${5 - d} é o mesmo que pôr ${d}.</p>`, R`<p>(iv) A haste fica com 5 + ${a - (5 - d)} = <b>${a + d}</b>. A figura mostra antes e depois (com borda, as contas que mexeram).</p>`], resp: String(a + d) }; } },
      { nome: "Uma soma de três algarismos", gerar: (p) => { const r = T.rnd(p, 2), k = T.achaConta(r, { tipos: TIP, alg: 3, precisa: "cinco" }), ps = T.passosConta(k.x, k.y, "+");
        return { enun: R`<p>Faça ${k.x} + ${k.y}.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Da esquerda para a direita, cada haste: veja se cabe direto; se não, use a conta de 5.</p>`, R`<p>(ii) Os passos:</p>${T.tabPassos(ps, { de: 9 })}`, R`<p>(iii) Resultado: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
      { nome: "Qual regra, sem fazer a conta", gerar: (p) => { const a = p ? 7 : 5 + Math.floor(Math.random() * 4), d = p ? 1 : 1 + Math.floor(Math.random() * (9 - a));
        return { enun: R`<p>Uma haste tem ${a}. Somar ${d} pede a regra da conta de 5?</p>`, fig: Z.fig([a], { D, larg: 140 }),
          passos: [R`<p>(i) A regra da conta de 5 só serve quando a de 5 está <b>longe</b> da barra: é preciso descê-la.</p>`, R`<p>(ii) Em ${a}, a de 5 já está encostada. ${Z.tipoRegra(a, d, "+") === null ? `E as contas de 1 cabem: ${Z.trivialPt(a, d, "+")}, direto.` : "Então não é esse o caso."}</p>`, R`<p>(iii) Resposta: ${Z.tipoRegra(a, d, "+") === null ? "não; é direta" : "não; é outro caso"}.</p>`], resp: "não" }; } },
    ] });

    const exs = [
      T.exRegra(F, 1, "Físico", { tipos: ["cinco"] }),
      T.exConta(F, 2, "Físico", { tipos: TIP, alg: 2, precisa: "cinco" }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const [a, d] = p ? [4, 2] : casos5[Math.floor(Math.random() * casos5.length)];
        return { enun: R`<p>Uma haste tem ${a}; soma-se ${d} com a regra da conta de 5. Quantas contas de 1 se tiram?</p>`, fig: Z.fig([a], { D, larg: 140 }), num: { v: 5 - d, tol: 0 },
          dicas: [R`<p>${d} = 5 − ?</p>`, R`<p>Põe-se 5 e tira-se o que passou.</p>`], resp: `${5 - d}.`, sol: R`<p>Resolução: ${d} = 5 − ${5 - d}: desce a de 5 e tiram-se ${5 - d} de 1. Fica ${a + d}.</p>`, py: `5 - ${d}` }; } }),
      T.exConta(F, 4, "Físico", { tipos: TIP, alg: 3, precisa: "cinco" }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const d = p ? 3 : 1 + Math.floor(Math.random() * 4), as = casos5.filter((c) => c[1] === d).map((c) => c[0]);
        return { enun: R`<p>Em quantos algarismos de haste (de 0 a 9) somar ${d} pede a regra da conta de 5?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: as.length, tol: 0 },
          dicas: [R`<p>A de 5 tem de estar longe (haste de 0 a 4) e as contas de 1 livres não podem bastar.</p>`, R`<p>Livres numa haste com u: 4 − u. Precisa-se de ${d}.</p>`], resp: `${as.length}.`, sol: R`<p>Resolução: são as hastes com ${as.join(", ")}: ${as.length}. Nelas a de 5 está livre e faltam contas de 1.</p>`, py: `len([a for a in range(5) if 4 - a < ${d}])` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a fonte, quando se usa uma regra da tabela (não trivial)?</p>`, fig: Z.fig([4], { D, larg: 140 }), ...Z.alts("quando não dá para usar a regra trivial porque faltam as contas necessárias", ["sempre que o número somado for maior que 2", "só nas hastes com ponto", "quando a soma passa de 9", "nunca no ábaco moderno"], p),
        dicas: [R`<p>As regras da tabela são o plano B.</p>`, R`<p>${N.so_naotriv.pt.slice(0, 50)}…</p>`], resp: "quando não dá para usar a regra trivial porque faltam as contas necessárias", sol: R`<p>${nota("so_naotriv")}</p>` }) }),
      T.exMexe(F, 7, "Físico", { tipos: TIP, alg: 3, precisa: "cinco" }),
      T.exRegra(F, 8, "Físico", { tipos: ["trivial", "cinco"] }),
      T.exConta(F, 9, "Físico", { tipos: TIP, alg: 4, precisa: "cinco", quantos: 2 }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const [a, d] = p ? [2, 4] : casos5[Math.floor(Math.random() * casos5.length)];
        return { enun: R`<p>Na haste há ${a}. Depois de somar ${d}, a conta de 5 está encostada na barra?</p>`, fig: Z.fig([a], { D, larg: 140 }), ...Z.alts("sim, e ficam " + (a + d - 5) + " de 1 encostadas", ["não, ficam " + (a + d) + " de 1 encostadas", "sim, e ficam " + (a + d) + " de 1 encostadas", "não, a haste fica vazia", "sim, e nenhuma de 1 fica encostada"], p),
          dicas: [R`<p>${a} + ${d} = ${a + d}, que é 5 + ${a + d - 5}.</p>`, R`<p>Algarismo de 5 a 9: a de 5 encostada.</p>`], resp: "sim, e ficam " + (a + d - 5) + " de 1 encostadas", sol: R`<p>${a} + ${d} = ${a + d} = 5 + ${a + d - 5}: a de 5 desce e ficam ${a + d - 5} de 1.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Entre os 90 pares (algarismo da haste a de 0 a 9, algarismo somado d de 1 a 9), em quantos a regra da conta de 5 é a que se usa?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: casos5.length, tol: 0 },
        dicas: [R`<p>Precisa-se: a soma até 9 (sem vai-um), mas não direta.</p>`, R`<p>Com a de 5 livre (a de 0 a 4) e d de 1 a 4, conte os pares com a + d ≥ 5.</p>`], resp: `${casos5.length}.`, sol: R`<p>Resolução: com d ≥ 5 a soma é direta ou passa de 9; com a ≥ 5 a de 5 já está encostada. Sobram a de 0 a 4 e d de 1 a 4 com a + d ≥ 5: (1,4), (2,3), (2,4), (3,2), (3,3), (3,4), (4,1), (4,2), (4,3), (4,4): ${casos5.length}.</p>`, py: pyN5 }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12); let x, v; do { x = T.sorteio(r, 1000, 4444); v = 0; } while (!String(x).split("").every((c) => +c >= 1 && +c <= 4));
        const ds = String(x).split("").map((c) => [1, 2, 3, 4].filter((d) => Z.tipoRegra(+c, d, "+") === "cinco").length); const tot = ds.reduce((a, b) => a * b, 1);
        return { enun: R`<p>O ábaco mostra ${x}. Quantos números y de quatro algarismos, todos de 1 a 4, podem ser somados a ele usando a regra da conta de 5 em <b>todas</b> as quatro hastes?</p>`, fig: T.figN(x, D), num: { v: tot, tol: 0 },
          dicas: [R`<p>Em cada haste com u, servem os d de 1 a 4 com u + d ≥ 5.</p>`, R`<p>Multiplique as quatro contagens.</p>`], resp: `${tot}.`, sol: R`<p>Resolução: por haste, ${String(x).split("").map((c, i) => `${c}: ${ds[i]}`).join("; ")}. Total: ${ds.join(" × ")} = ${tot}.</p>`,
          py: `len([y for y in range(1111,4445) if min([1 if 1 <= y//10**j%10 <= 4 and (${x}//10**j%10) + (y//10**j%10) >= 5 else 0 for j in range(4)]) == 1])` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13), k = T.achaConta(r, { tipos: TIP, alg: 4, precisa: "cinco", quantos: 3 }); const n5 = k.c.passos.filter((q) => q.tipo === "cinco").length;
        return { enun: R`<p>Fazendo ${k.x} + ${k.y} no ábaco, em quantas hastes se usa a regra da conta de 5?</p>`, fig: T.figN(k.x, D), num: { v: n5, tol: 0 },
          dicas: [R`<p>Haste por haste: a de 5 está livre e faltam contas de 1?</p>`, R`<p>Para cada par (algarismo do ábaco, algarismo de ${k.y}), compare com a tabela da seção "quando".</p>`], resp: `${n5}.`, sol: R`<p>Resolução: ${k.c.passos.map((q) => `${Z.LET[q.k]}: ${q.a} + ${q.d}, ${Z.NOME_TIPO[q.tipo]}`).join("; ")}. Com a conta de 5: ${n5}.</p>`, py: String(n5) }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Por que a regra "${CINCO[0].pt}" (somar 1) nunca falha quando é ela a que vale?</p>`, fig: Z.fig([4], { D, larg: 140 }), ...Z.alts("porque ela só vale com a haste em 4: a de 5 está livre e há quatro contas de 1 para tirar", ["porque a conta de 5 vale 1 nessa regra", "porque ela também passa 1 para a haste da esquerda", "porque ela só vale em hastes com ponto", "porque somar 1 nunca pede regra"], p),
        dicas: [R`<p>Em que haste somar 1 não é direto?</p>`, R`<p>Somar 1 só falha direto quando as quatro contas de 1 já estão encostadas e a de 5 está longe.</p>`], resp: "porque ela só vale com a haste em 4: a de 5 está livre e há quatro contas de 1 para tirar", sol: R`<p>Somar 1 é direto em toda haste com conta de 1 livre. Só falha em 4 (todas as de 1 encostadas, a de 5 livre) e em 9 (aí é o vai-um do U05). Em 4: desce a de 5 (livre) e tiram-se as quatro de 1 (estão lá): fica 5.</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const k = p ? 3 : 2 + Math.floor(Math.random() * 3); let c = 0; for (let y = 1; y <= 4; y++) { let a = 0, ok = true; for (let i = 0; i < k && ok; i++) { if (a + y > 9) ok = false; else a += y; } }
        const seq = []; let a = 0, usa = 0; while (a + k <= 9) { if (Z.tipoRegra(a, k, "+") === "cinco") usa++; seq.push(a + k); a += k; }
        return { enun: R`<p>Uma haste começa em 0 e recebe ${k} de novo e de novo, enquanto a soma não passar de 9. Em quantas dessas somas se usa a regra da conta de 5?</p>`, fig: Z.fig([0], { D, larg: 140 }), num: { v: usa, tol: 0 },
          dicas: [R`<p>Escreva a sequência: 0, ${k}, ${2 * k}, …</p>`, R`<p>Em cada passo, pergunte: a de 5 está livre e faltam contas de 1?</p>`], resp: `${usa}.`, sol: R`<p>Resolução: 0 → ${seq.join(" → ")}. A regra da conta de 5 aparece ${usa} ${usa === 1 ? "vez" : "vezes"} (quando a soma cruza o 5 com a de 5 ainda longe).</p>`, py: `len([j for j in range(0,10) if (j+1)*${k} <= 9 and j*${k} < 5 <= (j+1)*${k} and j*${k} % 5 + ${k} > 4])` }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TIP, alg: 4, precisa: "cinco", quantos: 2 }),
    ];
    const chefao = F.chefao({ titulo: "A tabela da conta de 5, inteira",
      enun: R`<p>(a) Mostre que, sempre que a regra "somar d: desça a conta de 5, tire 5 − d" é a que vale, há contas de 1 suficientes para tirar. (b) Mostre que, nesses casos, a haste acaba com a de 5 encostada e a + d − 5 contas de 1. (c) A fonte não traz linha para "somar 5" com a conta de 5. Por quê?</p>`,
      fig: Z.fig([1, 2, 3, 4], { D, digitos: true, larg: 260 }),
      dicas: [R`<p>A regra vale quando a de 5 está longe (a = u, de 0 a 4), d vai de 1 a 4 e u + d ≥ 5.</p>`, R`<p>Tirar 5 − d contas de 1 precisa de u ≥ 5 − d. Compare com u + d ≥ 5.</p>`],
      sol: R`<p><b>(a)</b> A regra vale com a = u ≤ 4, d ≤ 4 e u + d ≥ 5 (senão seria direta). Então u ≥ 5 − d: as contas a tirar estão lá.</p><p><b>(b)</b> Depois: a de 5 encostada e u − (5 − d) = a + d − 5 contas de 1; algarismo 5 + (a + d − 5) = a + d.</p><p><b>(c)</b> Somar 5 numa haste com a de 5 longe é direto (desce a de 5); com ela encostada, a soma passa de 9: é o caso do vai-um (U05), "Five; cancel five, forward ten" na tabela.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Quando faltam contas de 1</div>
        <p class="q">A haste mostra 3 e é preciso somar 4. Só há uma conta de 1 livre. Como fazer?</p></div>
        ${F.chute({ q: "Para somar 4 numa haste com 3, a fonte manda:", ops: ["passar 1 para a haste da esquerda", "descer a conta de 5 e tirar uma conta de 1", "subir a conta de 5"], certa: 1, exp: "4 = 5 − 1: desce a conta de 5 (soma 5) e tira-se uma de 1 (tira 1). A haste fica com 5 + 2 = 7." })}`),
      F.secao("regra", "A regra da conta de 5", R`
        ${nota("so_naotriv")}
        <p>As linhas da tabela da fonte para somar com a conta de 5. O livro diz que a tabela vem de um livreto antigo, com regras "cuja interpretação fica para o leitor"; a tradução de cada linha é do site.</p>${tabFonte}
        ${F.demo("Por que a regra dá a conta certa, e sempre dá para fazê-la", R`<p><b>Com números primeiro.</b> Haste com 3, somar 4. A de 5 está longe; descê-la soma 5. Passou 1: tira-se uma conta de 1, e há três encostadas. Fica 5 + 2 = 7 = 3 + 4.</p>
          <p><b>Em geral.</b> Sem conta de 5 encostada, a haste tem $a = u$ ($0 \le u \le 4$). Somar $d$ de 1 a 4 não é direto quando $u + d > 4$, isto é, $u \ge 5 - d$. A regra põe 5 (a conta de 5 está livre) e tira $5 - d$ contas de 1, que existem porque $u \ge 5 - d$. O algarismo final é $5 + u - (5 - d) = u + d$.</p>`)}
        ${F.formula(R`d = 5 - (5 - d):\qquad u + d = 5 + \bigl(u - (5 - d)\bigr),\quad \text{válido quando } u \ge 5 - d`, "A conta de 5")}
        ${F.caixa("pegadinha", R`<p>Os pares que pedem a conta de 5 somam 5, 6, 7 ou 8 com a de 5 longe. Muita gente tenta "subir mais contas de 1" e trava: não existem. Outro tropeço é tirar d em vez de 5 − d: para somar 4, tira-se <b>uma</b> conta de 1, não quatro.</p>`, "Tirar quanto?")}`),
      F.secao("quando", "Quando cada caso aparece", R`
        <p>Somando um algarismo d a uma haste com a, há quatro casos (o site os conta na tabela abaixo, clicável): direto, com a conta de 5, com a haste da esquerda (U05) e com as duas (U06).</p>
        ${F.demo("A conta de 5 aparece em exatamente 10 pares", R`<p><b>Com números primeiro.</b> Somar 1 pede a conta de 5 só na haste 4; somar 2, nas hastes 3 e 4; somar 3, em 2, 3, 4; somar 4, em 1, 2, 3, 4. São 1 + 2 + 3 + 4 = 10.</p>
          <p><b>Em geral.</b> Precisa-se: a de 5 longe ($a = u \le 4$), $d \le 4$ (com $d \ge 5$ a soma é direta ou passa de 9) e $u + d \ge 5$ com $u + d \le 8$. Para cada $d$ de 1 a 4, os $u$ de $5 - d$ a 4 são $d$ valores. Total $1 + 2 + 3 + 4 = 10$.</p>`)}
        ${F.formula(R`\#\{(a, d)\ \text{com a conta de 5}\} = \sum_{d=1}^{4} d = 10`, "Contagem")}
        ${F.caixa("fisico", R`<p>Quem calcula decora a tabela como pares: "somar 4 é descer 5 e tirar 1", "somar 3 é descer 5 e tirar 2". A fonte conta que era assim que se aprendia: ${N.so_versos.pt}. Com o par na cabeça, a mão faz o movimento sem conta nenhuma.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>A tabela das regras: cada casa é um par (algarismo da haste, algarismo somado), com a cor do caso; clique para ver a linha da fonte e as contas antes e depois. Depois, o "qual regra?" e somas inteiras no ábaco 3D.</p><div id="lab-tab"></div><div id="lab-qual"></div><div id="lab-guia5"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>O "complemento de 5" (o que falta a um número para chegar a 5) é a primeira das duas ideias de todo o capítulo; a segunda é o complemento de 10, do U05. Em prova de cálculo mental, trocar "somar 4" por "somar 5 e tirar 1" é o mesmo truque: o número redondo é fácil, o ajuste é pequeno.</p>`)}
        ${F.caixa("ponte", R`<p>Representar um número como "base menos complemento" é o que os computadores fazem com os números negativos (o complemento de dois). Lá, tirar vira somar o complemento; aqui, somar vira descer a de 5 e tirar o complemento. A ideia é a mesma: trocar uma operação difícil por uma fácil mais um ajuste.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Faltam contas de 1 e a de 5 está longe: desça a de 5 e tire 5 − d.</li><li>Vale em 10 pares: somas de 5 a 8 com a de 5 longe.</li><li>Sempre dá para fazer: as contas a tirar estão lá.</li><li>As regras da tabela são o plano B, quando a trivial não dá.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("Tabela das regras: algarismo da haste × algarismo somado", "lab-tab"); SIM.abRegras(document.getElementById("lab-tab"), F, { op: "+" });
    e = document.getElementById("lab-qual"); e.outerHTML = F.lab("Qual regra usar?", "lab-qual"); SIM.abQualRegra(document.getElementById("lab-qual"), F, { ops: ["+"], tipos: ["trivial", "cinco"] });
    e = document.getElementById("lab-guia5"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia5"); SIM.abGuia(document.getElementById("lab-guia5"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial", "cinco"], precisa: "cinco", alg: 3 }) });
  },
});
