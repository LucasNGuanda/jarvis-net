/* Ábaco U03 · Somar sem passar de uma conta para outra.
   Fonte (SIM.ABL.NOTAS; Wikibooks "Traditional Abacus and Bead Arithmetic", capítulo "Addition and subtraction", e Wikipedia "Soroban";
   CC BY-SA 4.0): somar = juntar contas; as regras "triviais" (somar dois = ligar duas contas de baixo); da esquerda para a direita.
   Do site: a condição exata da regra trivial (escrita em contas: c + c' ≤ 1 e u + u' ≤ 4) e as demonstrações; as contas sorteadas
   (só as que usam regras triviais em todas as hastes) e a conta guiada.
   Contas: py nas respostas numéricas; contagens de pares por força bruta no py. */
F.registrar("abaco/U03", {
  retoma: ["abaco/U01", "abaco/U02"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, N = SIM.ABL.NOTAS;
    const TRIV = ["trivial"], pyTriv = "len([1 for a in range(10) for d in range(1,10) if a//5 + d//5 <= 1 and a%5 + d%5 <= 4])";
    let nTriv = 0; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if (Z.tipoRegra(a, d, "+") === null) nTriv++;

    const exemplos = F.exemplo({ titulo: "Somas sem trocas, passo a passo", casos: [
      { nome: "Uma soma de três algarismos", gerar: (p) => { const r = T.rnd(p, 1), k = T.achaConta(r, { tipos: TRIV, alg: 3 }), ps = T.passosConta(k.x, k.y, "+");
        return { enun: R`<p>Faça ${k.x} + ${k.y} no ábaco.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Ponha ${k.x} com as unidades em M. ${N.so_esquerda.pt} Comece pelas centenas de ${k.y}.</p>`, R`<p>(ii) Em cada haste, as contas de ${k.y} cabem direto: ${k.c.passos.map((q) => Z.textoPasso(q)).join("; ")}.</p>`, R`<p>(iii) Como ficou cada passo:</p>${T.tabPassos(ps, { de: 9 })}`, R`<p>(iv) Lendo: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
      { nome: "Dá ou não dá direto?", gerar: (p) => { const a = p ? 3 : 1 + Math.floor(Math.random() * 3), d1 = 1, d2 = 5 - a + 1;
        return { enun: R`<p>Uma haste tem ${a}. Dá para somar ${d1} direto? E ${d2}?</p>`, fig: Z.fig([a], { D, larg: 140 }),
          passos: [R`<p>(i) ${a} = ${a} contas de 1 encostadas, a de 5 longe. Livres: ${4 - a} contas de 1 e a de 5.</p>`, R`<p>(ii) Somar ${d1}: precisa de 1 conta de 1 livre. Há ${4 - a}: dá direto.</p>`, R`<p>(iii) Somar ${d2}: ${d2 >= 5 ? `precisa da de 5 e de ${d2 - 5} de 1` : `precisa de ${d2} contas de 1, e só há ${4 - a}`}. ${Z.tipoRegra(a, d2, "+") === null ? "Dá direto." : "Não dá direto: é o caso da regra com a conta de 5, do U04."}</p>`], resp: `${d1}: dá; ${d2}: ${Z.tipoRegra(a, d2, "+") === null ? "dá" : "não dá"}` }; } },
      { nome: "Uma soma de cinco algarismos", gerar: (p) => { const r = T.rnd(p, 3), k = T.achaConta(r, { tipos: TRIV, alg: 5 });
        return { enun: R`<p>Faça ${k.x} + ${k.y}.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Da esquerda para a direita, haste por haste: ${String(k.y).split("").map((c, i) => `${Z.LET[8 + i]}: ${String(k.x)[i]} + ${c} = ${+String(k.x)[i] + +c}`).join("; ")}.</p>`, R`<p>(ii) Nenhuma haste passa de 9 e nenhuma pede conta que não está livre: cada haste é uma soma de um algarismo, sozinha.</p>`, R`<p>(iii) Resultado: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
    ] });

    const exs = [
      T.exConta(F, 1, "Físico", { tipos: TRIV, alg: 2 }),
      T.exConta(F, 2, "Físico", { tipos: TRIV, alg: 3 }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const a = p ? 2 : Math.floor(Math.random() * 10), ds = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => Z.tipoRegra(a, d, "+") === null);
        return { enun: R`<p>Uma haste tem ${a}. Quantos algarismos d, de 1 a 9, podem ser somados a ela direto, sem regra nenhuma?</p>`, fig: Z.fig([a], { D, larg: 140 }), num: { v: ds.length, tol: 0 },
          dicas: [R`<p>Direto quer dizer: a de 5 só pode ser posta se estiver longe da barra, e as de 1 só se houver contas livres.</p>`, R`<p>Livres em ${a}: ${a >= 5 ? "nenhuma de 5" : "a de 5"} e ${4 - (a % 5)} de 1.</p>`], resp: `${ds.length}.`, sol: R`<p>Resolução: servem ${ds.join(", ") || "nenhum"}: ${ds.length}.</p>`, py: `len([d for d in range(1,10) if ${a}//5 + d//5 <= 1 and ${a}%5 + d%5 <= 4])` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const a = p ? 1 : 1 + Math.floor(Math.random() * 3), d = p ? 6 : 5 + Math.floor(Math.random() * (4 - a + 1)), certo = Z.trivialPt(a, d, "+");
        return { enun: R`<p>Uma haste tem ${a}. Para somar ${d}, que contas se mexem?</p>`, fig: Z.fig([a], { D, larg: 140 }), ...Z.alts(certo, [Z.trivialPt(0, d, "+"), Z.mexe(a, a + d - 5).join(" e ") || "nada", "desça a conta de 5", `suba ${d} contas de 1`, "desça a conta de 5 e desça " + (d - 5) + " de 1"], p),
          dicas: [R`<p>${d} = 5 + ${d - 5}.</p>`, R`<p>${N.so_triviais.pt}</p>`], resp: certo, sol: R`<p>${a} + ${d} = ${a + d}: ${certo}. É uma regra trivial, como as da fonte: ${nota("so_triviais")}</p>` }; } }),
      T.exConta(F, 5, "Físico", { tipos: TRIV, alg: 4 }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a fonte, somar no ábaco é:</p>`, fig: T.figN(123, D), ...Z.alts("juntar as contas que representam as duas parcelas", ["tirar contas de uma parcela", "trocar as contas de 1 pela de 5", "mudar a haste das unidades", "escrever o resultado ao lado"], p),
        dicas: [R`<p>Pense no que acontece com as contas encostadas.</p>`, R`<p>${N.so_juntar.pt.slice(0, 60)}…</p>`], resp: "juntar as contas que representam as duas parcelas", sol: R`<p>${nota("so_juntar")}</p>` }) }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => ({ enun: R`<p>A fonte recomenda fazer a soma em que ordem, no ábaco moderno?</p>`, fig: T.figN(4321, D), ...Z.alts("da esquerda para a direita", ["da direita para a esquerda", "das hastes com ponto para as sem ponto", "em qualquer ordem, sempre", "primeiro a conta de 5 de todas as hastes"], p),
        dicas: [R`<p>É o contrário da conta no papel.</p>`, R`<p>Começa-se pelo algarismo de maior valor.</p>`], resp: "da esquerda para a direita", sol: R`<p>${nota("so_esquerda")}</p>` }) }),
      T.exMexe(F, 8, "Físico", { tipos: TRIV, alg: 3 }),
      T.exConta(F, 9, "Físico", { tipos: TRIV, alg: 5 }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 10), k = T.achaConta(r, { tipos: TRIV, alg: 4 });
        return { enun: R`<p>No ábaco estava um número; somou-se ${k.y} sem nenhuma troca e ficou o que a figura mostra. Que número estava antes?</p>`, fig: T.figN(k.v, D), num: { v: k.x, tol: 0 },
          dicas: [R`<p>Sem trocas, cada haste é uma conta separada.</p>`, R`<p>Tire, haste por haste, o algarismo de ${k.y}.</p>`], resp: `${k.x}.`, sol: R`<p>Resolução: ${String(k.v).split("").map((c, i) => `${c} − ${String(k.y)[i]} = ${+c - +String(k.y)[i]}`).join("; ")}: ${k.x}.</p>`, py: `${k.v} - ${k.y}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Entre os pares (algarismo da haste a de 0 a 9, algarismo somado d de 1 a 9), em quantos a soma é direta, sem regra nenhuma?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: nTriv, tol: 0 },
        dicas: [R`<p>Escreva a = 5c + u e d = 5c' + u'. Direto quer dizer c + c' ≤ 1 e u + u' ≤ 4.</p>`, R`<p>Conte separado: a parte das contas de 1 (pares u, u' com soma até 4) e a parte da de 5.</p>`], resp: `${nTriv}.`, sol: R`<p>Resolução: pares de contas de 1 com u + u' ≤ 4: 15 (u + u' = 0, 1, 2, 3, 4 dá 1 + 2 + 3 + 4 + 5). Pares de contas de 5 com c + c' ≤ 1: 3. São 15 × 3 = 45 pares (a, d) com d de 0 a 9; tirando os 10 com d = 0 (um para cada a), ficam ${nTriv}.</p>`, py: pyTriv }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12), x = p ? 2413 : T.sorteio(r, 1000, 4444); const lim = String(x).split("").map((c) => { const [cc, u] = Z.cu(+c); return (cc ? 0 : 5) + (4 - u); });
        const v = Number(lim.join(""));
        return { enun: R`<p>O ábaco mostra ${x}. Qual é o maior número de ${String(x).length} algarismos que se pode somar a ele sem nenhuma troca?</p>`, fig: T.figN(x, D), num: { v, tol: 0 },
          dicas: [R`<p>Haste por haste: o maior algarismo que cabe direto é o que encosta todas as contas livres.</p>`, R`<p>Numa haste com u contas de 1 e a de 5 longe, cabem 5 + (4 − u).</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${String(x).split("").map((c, i) => `${c} aceita até ${lim[i]}`).join("; ")}. Maior parcela: ${v}, e o ábaco fica com tudo encostado onde podia.</p>`,
          py: `sum([(9 - (${x}//10**j%10)) * 10**j for j in range(${String(x).length})])` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const k = p ? 2 : 1 + Math.floor(Math.random() * 2); let c = 0; for (let x = 0; x < Math.pow(10, k); x++) for (let y = 1; y < Math.pow(10, k); y++) { const s = Z.conta(Z.estadoDe(x, 12), y, 12, "+"); if (s.ok && s.passos.every((q) => q.tipo === "trivial")) c++; }
        return { enun: R`<p>Com ${k} ${k === 1 ? "haste" : "hastes"} (x de 0 a ${"9".repeat(k)}) e y de 1 a ${"9".repeat(k)}, em quantos pares a soma x + y sai sem nenhuma troca?</p>`, fig: T.figN(0, D), num: { v: c, tol: 0 },
          dicas: [R`<p>Cada haste é independente: o par de algarismos de cada haste tem de ser direto (ou o algarismo de y ser 0).</p>`, R`<p>Numa haste, contando d = 0, há 45 pares diretos (exercício 11). Depois tire o caso y = 0.</p>`], resp: `${c}.`, sol: R`<p>Resolução: por haste, 45 pares (a, d) com d de 0 a 9 servem. Com ${k} hastes: 45^${k} pares, menos os 10^${k} com y = 0 (sobra x qualquer): ${c}.</p>`, py: `45**${k} - 10**${k}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Por que, numa soma sem trocas, tanto faz começar pela esquerda ou pela direita?</p>`, fig: T.figN(1234, D), ...Z.alts("porque cada haste muda sozinha: nenhuma soma mexe na haste vizinha", ["porque a soma é sempre feita da direita para a esquerda", "porque a conta de 5 vale o mesmo em todas as hastes", "porque o resultado é lido da esquerda para a direita", "porque não tanto faz: só dá certo começando pela esquerda"], p),
        dicas: [R`<p>O que faria uma haste interferir na outra?</p>`, R`<p>Só o vai-um (U05) passa de uma haste para outra.</p>`], resp: "porque cada haste muda sozinha: nenhuma soma mexe na haste vizinha", sol: R`<p>Sem trocas, a soma de cada haste fica nela mesma; as hastes não se influenciam, e a ordem não importa. A recomendação da fonte (da esquerda para a direita) faz diferença quando há vai-um.</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15); let x; do { x = T.sorteio(r, 1000, 8888); } while (!String(x).split("").every((c) => +c !== 4 && +c !== 9));
        let c = 0; for (let y = 1; y < 10000; y++) { const s = Z.conta(Z.estadoDe(x, 12), y, 12, "+"); if (s.ok && s.passos.every((q) => q.tipo === "trivial")) c++; }
        const por = String(x).split("").map((d) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((e) => Z.tipoRegra(+d, e, "+") === null).length + 1);
        return { enun: R`<p>O ábaco mostra ${x}. Quantos números y, de 1 a 9999, podem ser somados a ele sem nenhuma troca?</p>`, fig: T.figN(x, D), num: { v: c, tol: 0 },
          dicas: [R`<p>Para cada haste, conte os algarismos que cabem direto, incluindo o 0.</p>`, R`<p>Multiplique as quatro contagens e tire o caso y = 0.</p>`], resp: `${c}.`, sol: R`<p>Resolução: por haste (contando o 0): ${por.join(" × ")} = ${por.reduce((a, b) => a * b, 1)}; menos o y = 0: ${c}.</p>`,
          py: `len([y for y in range(1,10000) if min([1 if (${x}//10**j%10)//5 + (y//10**j%10)//5 <= 1 and (${x}//10**j%10)%5 + (y//10**j%10)%5 <= 4 else 0 for j in range(4)]) == 1])` }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TRIV, alg: 5 }),
    ];
    const chefao = F.chefao({ titulo: "Somar sem trocas até onde der",
      enun: R`<p>O ábaco começa zerado. Soma-se sempre o mesmo número y, de quatro algarismos, sem nunca fazer uma troca. (a) Qual é o maior número de vezes que dá para somar y = 1111 assim? (b) E y = 2121? (c) Para que y de quatro algarismos esse número de vezes é o maior possível, e qual é ele? Justifique.</p>`,
      fig: T.figN(0, D),
      dicas: [R`<p>Uma haste com algarismo e recebe e de novo: depois de k vezes tem k·e. Quando é que a soma deixa de ser direta?</p>`, R`<p>Somar 1 direto a uma haste vai até 4 (aí falta conta de 1 livre); somar 2 vai até…</p>`],
      sol: R`<p><b>(a)</b> Somando 1: 0 → 1 → 2 → 3 → 4; o próximo +1 em 4 pede a conta de 5 (regra do U04). São 4 vezes.</p><p><b>(b)</b> Nas hastes com 2: 0 → 2 → 4; o +2 em 4 já não é direto. Nas com 1, dariam 4 vezes. Vale o menor: 2 vezes.</p><p><b>(c)</b> Numa haste com algarismo e ≥ 1 somado k vezes direto, as contas de 1 de e se acumulam e a de 5 só pode entrar uma vez. Com e de 1 a 4: k·e ≤ 4, então k ≤ 4 (e = 1). Com e = 5: só 1 vez. Com e de 6 a 9: a de 5 entra na primeira vez e não pode entrar de novo: 1 vez. O máximo é 4 vezes, com todas as hastes iguais a 1: y = 1111.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Somar 1: a primeira regra</div>
        <p class="q">Somar no ábaco é só "pôr mais contas"? Quando é que isso funciona e quando é que não dá?</p></div>
        ${F.chute({ q: "A haste mostra 3. Dá para somar 1 só subindo uma conta de 1?", ops: ["Dá: há uma conta de 1 livre.", "Não dá: precisa da conta de 5.", "Não dá: 3 + 1 passa de 4."], certa: 0, exp: "O 3 usa três das quatro contas de 1; sobra uma livre, e subir essa conta faz 4. (Já somar 2 ao 3 não dá direto: falta conta de 1.)" })}`),
      F.secao("juntar", "Somar é juntar contas", R`
        ${nota("so_juntar")}${nota("so_so")}
        <p>Quando as contas da parcela cabem na haste, basta pô-las: é o que a fonte chama de regra trivial.</p>${nota("so_triviais")}
        ${F.demo("Quando a soma numa haste é direta", R`<p><b>Com números primeiro.</b> Haste com 6 (a de 5 encostada e uma de 1). Somar 2: precisa de duas contas de 1 livres; há três (4 − 1): dá direto, e fica 8. Somar 5: precisa da conta de 5 livre, e ela já está encostada: não dá direto.</p>
          <p><b>Em geral.</b> Escreva o algarismo da haste como a = 5c + u e o que se soma como d = 5c' + u' (U01). Pôr as contas de d direto quer dizer: pôr a de 5 se c' = 1, e só dá se ela estiver livre (c = 0); pôr u' contas de 1, e só dá se houver u' livres (4 − u ≥ u'). Então a soma é direta exatamente quando $c + c' \le 1$ e $u + u' \le 4$. E aí o novo algarismo é $5(c + c') + (u + u') = a + d$: a haste mostra a soma certa.</p>`)}
        ${F.formula(R`a + d \text{ é direta} \iff c + c' \le 1 \;\text{ e }\; u + u' \le 4\qquad (a = 5c + u,\; d = 5c' + u')`, "Soma direta numa haste")}
        ${F.caixa("pegadinha", R`<p>"Cabe" não é "fica até 9". Numa haste com 3, somar 2 dá 5, que é menor que 9, mas não é direto: faltam contas de 1 livres (só há uma). Esses casos são os do U04, com a conta de 5.</p>`, "Fica até 9 não basta")}`),
      F.secao("varias", "Somas de vários algarismos, sem trocas", R`
        ${nota("so_esquerda")}
        ${F.demo("Sem trocas, cada haste é uma conta separada", R`<p><b>Com números primeiro.</b> 3412 + 1051: J 3 + 1, K 4 + 0, L 1 + 5, M 2 + 1, todas diretas. Nenhuma passa de 9, então nenhuma mexe na vizinha, e o resultado é lido haste por haste: 4463.</p>
          <p><b>Em geral.</b> Se em toda haste a soma do algarismo do ábaco com o da parcela é direta, nenhuma haste passa de 9 e nenhuma conta muda de haste. O valor final é $\sum (a_i + d_i)\cdot 10^{u-i} = \sum a_i\cdot 10^{u-i} + \sum d_i\cdot 10^{u-i}$, a soma dos dois números. A ordem das hastes não muda nada.</p>`)}
        ${F.formula(R`\sum_i (a_i + d_i)\,10^{\,u-i} = \sum_i a_i\,10^{\,u-i} + \sum_i d_i\,10^{\,u-i}`, "Sem trocas, as hastes não se misturam")}
        ${F.caixa("fisico", R`<p>Antes de mexer, quem calcula olha a haste e a parcela juntas e pergunta: as contas cabem? Se cabem, mexe numa só tacada (polegar sobe as de 1, indicador desce a de 5). Se não cabem, é hora de uma regra dos próximos temas. Essa pergunta, feita sem pensar, é o que dá velocidade.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Primeiro, decidir se dá direto; depois, fazer somas inteiras no ábaco 3D, passo a passo (o laboratório anda sozinho quando você chega em cada passo).</p><div id="lab-dir"></div><div id="lab-guia"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>Os exercícios 11 a 13 e o chefão são de contagem: quantos pares, quantos números, quantas vezes. O truque é sempre o mesmo, separar a conta de 5 das contas de 1 e contar cada parte, e depois usar que as hastes são independentes (produto das contagens). É o princípio multiplicativo.</p>`)}
        ${F.caixa("ponte", R`<p>Uma soma "sem vai-um" é o que os circuitos de computador fazem com a operação OU EXCLUSIVO quando os bits não se encontram: cada posição se resolve sozinha. O vai-um, que liga uma posição à seguinte, é o que torna somadores rápidos um problema de engenharia (por isso existem circuitos só para antecipar o vai-um).</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Somar = juntar contas; direto quando as contas cabem.</li><li>Direto ⇔ a de 5 livre (se precisar) e contas de 1 livres suficientes.</li><li>Sem trocas, cada haste é uma conta separada.</li><li>Ordem recomendada pela fonte: da esquerda para a direita.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-dir"); e.outerHTML = F.lab("Dá para somar direto?", "lab-dir"); SIM.ablDireto(document.getElementById("lab-dir"), F);
    e = document.getElementById("lab-guia"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia"); SIM.abGuia(document.getElementById("lab-guia"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial"], alg: 3 }) });
  },
});
