/* Ábaco U07 · Subtrair sem trocas.
   Fonte (SIM.ABL.NOTAS; Wikibooks "Traditional Abacus and Bead Arithmetic", "Addition and subtraction" e "Multiplication"; CC BY-SA 4.0):
   subtrair = tirar do grupo do minuendo o grupo do subtraendo (so_juntar); as regras triviais ("para tirar 6, desligue uma conta de cima
   e uma de baixo", so_triviais); somar e subtrair são inversas (mu_inversas). Tradução do site.
   Do site: a condição exata da subtração direta (c' ≤ c e u' ≤ u), a contagem dos 35 pares, as demonstrações e as contas sorteadas. */
F.registrar("abaco/U07", {
  retoma: ["abaco/U03"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, N = SIM.ABL.NOTAS;
    const TRIV = ["trivial"], OP = "-";
    let nTriv = 0; for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) if (Z.tipoRegra(a, d, OP) === null) nTriv++;
    const pyTriv = "len([1 for a in range(10) for d in range(1,10) if d//5 <= a//5 and d%5 <= a%5])";

    const exemplos = F.exemplo({ titulo: "Tirar contas", casos: [
      { nome: "Uma subtração de três algarismos", gerar: (p) => { const r = T.rnd(p, 1), k = T.achaConta(r, { tipos: TRIV, alg: 3, op: OP }), ps = T.passosConta(k.x, k.y, OP);
        return { enun: R`<p>Faça ${k.x} − ${k.y} no ábaco.</p>`, fig: T.figN(k.x, D),
          passos: [R`<p>(i) Ponha ${k.x}. Da esquerda para a direita, tire de cada haste as contas do algarismo de ${k.y}.</p>`, R`<p>(ii) Os passos:</p>${T.tabPassos(ps, { de: 9 })}`, R`<p>(iii) Resultado: <b>${k.v}</b>.</p>`], resp: String(k.v) }; } },
      { nome: "Dá ou não dá direto?", gerar: (p) => { const a = p ? 7 : 5 + Math.floor(Math.random() * 4), d1 = a - 5, d2 = a - 5 + 1;
        return { enun: R`<p>Uma haste tem ${a}. Dá para tirar ${d1} direto? E ${d2}?</p>`, fig: Z.fig([a], { D, larg: 140 }),
          passos: [R`<p>(i) ${a} = a de 5 e ${a - 5} de 1 encostadas.</p>`, R`<p>(ii) Tirar ${d1}: precisa de ${d1} de 1 encostadas; há ${a - 5}: ${d1 ? "dá direto" : "não tira nada"}.</p>`, R`<p>(iii) Tirar ${d2}: precisa de ${d2} de 1, e só há ${a - 5}. Não dá direto, mesmo ${a} sendo maior que ${d2}: é o caso da conta de 5 (U08).</p>`], resp: `${d1}: dá; ${d2}: não dá` }; } },
      { nome: "Desfazer uma soma", gerar: (p) => { const r = T.rnd(p, 3), k = T.achaConta(r, { tipos: TRIV, alg: 4, op: "+" });
        return { enun: R`<p>Fez-se ${k.x} + ${k.y} sem trocas e ficou ${k.v}. Tire ${k.y} de novo.</p>`, fig: T.figN(k.v, D),
          passos: [R`<p>(i) ${N.mu_inversas.pt}</p>`, R`<p>(ii) Em cada haste, a soma pôs contas que estavam livres; tirar o mesmo algarismo tira exatamente essas contas, então é direto.</p>`, R`<p>(iii) Volta a <b>${k.x}</b>.</p>`], resp: String(k.x) }; } },
    ] });

    const exs = [
      T.exConta(F, 1, "Físico", { tipos: TRIV, alg: 2, op: OP }),
      T.exConta(F, 2, "Físico", { tipos: TRIV, alg: 3, op: OP }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const a = p ? 8 : Math.floor(Math.random() * 10), ds = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => Z.tipoRegra(a, d, OP) === null);
        return { enun: R`<p>Uma haste tem ${a}. Quantos algarismos d, de 1 a 9, podem ser tirados direto?</p>`, fig: Z.fig([a], { D, larg: 140 }), num: { v: ds.length, tol: 0 },
          dicas: [R`<p>Tirar direto: a de 5 só sai se estiver encostada; as de 1, se houver tantas encostadas.</p>`, R`<p>Em ${a}: ${a >= 5 ? "a de 5 encostada" : "a de 5 longe"} e ${a % 5} de 1.</p>`], resp: `${ds.length}.`, sol: R`<p>Resolução: servem ${ds.join(", ") || "nenhum"}: ${ds.length}.</p>`, py: `len([d for d in range(1,10) if d//5 <= ${a}//5 and d%5 <= ${a}%5])` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const a = p ? 8 : 6 + Math.floor(Math.random() * 4), d = p ? 6 : 5 + Math.floor(Math.random() * (a - 5 + 1)), certo = Z.trivialPt(a, d, OP);
        return { enun: R`<p>Uma haste tem ${a}. Para tirar ${d}, que contas se mexem?</p>`, fig: Z.fig([a], { D, larg: 140 }), ...Z.alts(certo, [Z.trivialPt(9, d, "+"), `tire ${d} contas de 1`, "suba a conta de 5", `tire a conta de 5 e suba ${d - 5} de 1`, "tire a conta de 5"], p),
          dicas: [R`<p>${d} = 5 + ${d - 5}.</p>`, R`<p>${N.so_triviais.pt}</p>`], resp: certo, sol: R`<p>${a} − ${d} = ${a - d}: ${certo}.</p>` }; } }),
      T.exConta(F, 5, "Físico", { tipos: TRIV, alg: 4, op: OP }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a fonte, subtrair no ábaco é:</p>`, fig: T.figN(987, D), ...Z.alts("tirar, do grupo de contas do minuendo, o grupo que representa o subtraendo", ["juntar as contas das duas parcelas", "trocar o minuendo de haste", "contar as contas longe da barra", "descer todas as contas de 5"], p),
        dicas: [R`<p>É o contrário de somar.</p>`, R`<p>Minuendo é o número de onde se tira.</p>`], resp: "tirar, do grupo de contas do minuendo, o grupo que representa o subtraendo", sol: R`<p>${nota("so_juntar")}</p>` }) }),
      T.exMexe(F, 7, "Físico", { tipos: TRIV, alg: 3, op: OP }),
      T.exRegra(F, 8, "Físico", { ops: [OP], tipos: TRIV }),
      T.exConta(F, 9, "Físico", { tipos: TRIV, alg: 5, op: OP }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 10), k = T.achaConta(r, { tipos: TRIV, alg: 4, op: OP });
        return { enun: R`<p>Do número da figura tirou-se um número sem nenhuma troca e ficou ${k.v}. Que número foi tirado?</p>`, fig: T.figN(k.x, D), num: { v: k.y, tol: 0 },
          dicas: [R`<p>Sem trocas, cada haste é uma conta separada.</p>`, R`<p>Compare haste por haste.</p>`], resp: `${k.y}.`, sol: R`<p>Resolução: ${String(k.x).split("").map((c, i) => `${c} − ${String(k.v).padStart(String(k.x).length, "0")[i]}`).join("; ")}: ${k.y}.</p>`, py: `${k.x} - ${k.v}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Entre os 90 pares (algarismo da haste a de 0 a 9, algarismo tirado d de 1 a 9), em quantos a subtração é direta?</p>`, fig: Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true }), num: { v: nTriv, tol: 0 },
        dicas: [R`<p>Direto: c' ≤ c e u' ≤ u (a = 5c + u, d = 5c' + u').</p>`, R`<p>Conte os pares (u', u) com u' ≤ u e os pares (c', c) com c' ≤ c, e multiplique; depois tire os casos d = 0.</p>`], resp: `${nTriv}.`, sol: R`<p>Resolução: pares de contas de 1 com u' ≤ u: 15; de contas de 5 com c' ≤ c: 3. São 45 pares (a, d) com d de 0 a 9, menos os 10 com d = 0: ${nTriv}. É o mesmo número do U03, e não por acaso: tirar d direto de a é desfazer a soma direta de d a a − d.</p>`, py: pyTriv }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12), k = T.achaConta(r, { tipos: TRIV, alg: 4, op: OP }), v = k.v; const ce = String(v).split("").reduce((t, c) => t + Math.floor(+c / 5) + (+c % 5), 0);
        return { enun: R`<p>O ábaco mostra ${k.x}. Depois de tirar ${k.y} (sem trocas), quantas contas ficam encostadas na barra, ao todo?</p>`, fig: T.figN(k.x, D), num: { v: ce, tol: 0 },
          dicas: [R`<p>Faça a subtração e escreva cada algarismo como 5c + u.</p>`, R`<p>Cada algarismo tem c + u contas encostadas.</p>`], resp: `${ce}.`, sol: R`<p>Resolução: fica ${v}; contas encostadas: ${String(v).split("").map((c) => `${c} → ${Math.floor(+c / 5) + (+c % 5)}`).join(", ")}; total ${ce}.</p>`, py: `sum([(${v}//10**j%10)//5 + (${v}//10**j%10)%5 for j in range(6)])` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13); let x; do { x = T.sorteio(r, 1000, 9999); } while (String(x).includes("0"));
        const por = String(x).split("").map((d) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((e) => Z.tipoRegra(+d, e, OP) === null).length + 1), tot = por.reduce((a, b) => a * b, 1) - 1;
        return { enun: R`<p>O ábaco mostra ${x}. Quantos números y, de 1 a ${x}, podem ser tirados dele sem nenhuma troca?</p>`, fig: T.figN(x, D), num: { v: tot, tol: 0 },
          dicas: [R`<p>Haste por haste, conte os algarismos que saem direto, contando o 0.</p>`, R`<p>Multiplique e tire o y = 0.</p>`], resp: `${tot}.`, sol: R`<p>Resolução: ${por.join(" × ")} − 1 = ${tot}. (Todo y desses é menor ou igual a ${x}, porque cada algarismo dele é menor ou igual ao de ${x}.)</p>`,
          py: `len([y for y in range(1,${x + 1}) if min([1 if (y//10**j%10)//5 <= (${x}//10**j%10)//5 and (y//10**j%10)%5 <= (${x}//10**j%10)%5 else 0 for j in range(4)]) == 1])` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Uma haste tem 6 e é preciso tirar 2. O algarismo 6 é maior que 2. Mesmo assim, por que não é direto?</p>`, fig: Z.fig([6], { D, larg: 140 }), ...Z.alts("porque só há uma conta de 1 encostada, e tirar 2 contas de 1 exige duas", ["porque 6 − 2 passa de 9", "porque a conta de 5 não pode ficar encostada", "porque é direto, sim: tira-se a de 5", "porque é preciso emprestar da haste da esquerda"], p),
        dicas: [R`<p>Olhe as contas, não o número.</p>`, R`<p>6 = 5 + 1.</p>`], resp: "porque só há uma conta de 1 encostada, e tirar 2 contas de 1 exige duas", sol: R`<p>6 tem a de 5 e uma de 1. Tirar 2 pede duas contas de 1: falta uma. É o caso da conta de 5, no U08: "tire 5 desta haste, devolva 3".</p>` }) }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const k = p ? 2 : 1 + Math.floor(Math.random() * 2); let c = 0; const M = Math.pow(10, k); for (let x = 0; x < M; x++) for (let y = 1; y <= x; y++) { const s = Z.conta(Z.estadoDe(x, 12), y, 12, OP); if (s.ok && s.passos.every((q) => q.tipo === "trivial")) c++; }
        return { enun: R`<p>Com ${k} ${k === 1 ? "haste" : "hastes"} (x de 0 a ${"9".repeat(k)}) e y de 1 a x, em quantos pares x − y sai sem nenhuma troca?</p>`, fig: T.figN(0, D), num: { v: c, tol: 0 },
          dicas: [R`<p>Por haste, 45 pares (a, d) com d de 0 a 9 são diretos.</p>`, R`<p>Os pares diretos já têm cada algarismo de y menor ou igual ao de x.</p>`], resp: `${c}.`, sol: R`<p>Resolução: 45^${k} pares por haste, menos os 10^${k} com y = 0: ${c}.</p>`, py: `45**${k} - 10**${k}` }; } }),
      T.exMexe(F, 16, "Máximo", { tipos: TRIV, alg: 5, op: OP }),
    ];
    const chefao = F.chefao({ titulo: "Tirar sem trocas até onde der",
      enun: R`<p>O ábaco começa com 9999. Tira-se sempre o mesmo número y, de quatro algarismos, sem nunca fazer uma troca. (a) Quantas vezes dá para tirar 1111 assim? (b) E 2222? (c) Qual y permite mais vezes, e quantas? Justifique.</p>`,
      fig: T.figN(9999, D),
      dicas: [R`<p>9 = a de 5 e quatro de 1. Tirar 1 de novo e de novo gasta as de 1; e quando elas acabam?</p>`, R`<p>É o espelho do chefão do U03.</p>`],
      sol: R`<p><b>(a)</b> 9 → 8 → 7 → 6 → 5, tirando uma de 1 por vez. Em 5 não há conta de 1: o próximo −1 pede a conta de 5 (U08). São 4 vezes.</p><p><b>(b)</b> 9 → 7 → 5: 2 vezes.</p><p><b>(c)</b> Numa haste com algarismo e tirado k vezes direto: as contas de 1 de e saem das quatro de 1 do 9, e a de 5 só sai uma vez. Com e de 1 a 4: k·e ≤ 4, então k ≤ 4. Com e de 5 a 9: a de 5 sai na primeira vez e não pode sair de novo: 1 vez. O máximo é 4, com y = 1111.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Tirar contas</div>
        <p class="q">Somar é pôr contas. Subtrair é tirar. Quando tirar é tão simples assim?</p></div>
        ${F.chute({ q: "A haste mostra 8. Dá para tirar 6 direto?", ops: ["Dá: sobe a conta de 5 e desce uma de 1.", "Não dá: 8 − 6 precisa de troca.", "Não dá: precisa emprestar da esquerda."], certa: 0, exp: "8 = 5 + 3 e 6 = 5 + 1. A de 5 está encostada e há três de 1: tira-se a de 5 e uma de 1, e fica 2." })}`),
      F.secao("tirar", "Subtrair é tirar contas", R`
        ${nota("so_juntar")}${nota("so_triviais")}
        ${F.demo("Quando a subtração numa haste é direta", R`<p><b>Com números primeiro.</b> Haste com 7 (a de 5 e duas de 1). Tirar 2: duas de 1 encostadas, dá direto: fica 5. Tirar 3: precisa de três de 1, há duas: não dá direto, embora 7 &gt; 3.</p>
          <p><b>Em geral.</b> Com $a = 5c + u$ e $d = 5c' + u'$: tirar direto pede a de 5 encostada se $c' = 1$ ($c' \le c$) e $u'$ contas de 1 encostadas ($u' \le u$). Aí sobra $5(c - c') + (u - u') = a - d$: a haste mostra a diferença certa.</p>`)}
        ${F.formula(R`a - d \text{ é direta} \iff c' \le c \;\text{ e }\; u' \le u\qquad (a = 5c + u,\; d = 5c' + u')`, "Subtração direta numa haste")}
        ${F.caixa("pegadinha", R`<p>"a maior que d" não basta. Numa haste com 6, tirar 2 não é direto (só uma conta de 1). E o contrário também engana: tirar 5 de 9 é direto (sobe a de 5) mesmo sendo "metade" do número.</p>`, "Maior não basta")}`),
      F.secao("inversa", "Tirar desfaz somar", R`
        ${nota("mu_inversas")}
        ${F.demo("Os pares diretos de tirar são os de somar, ao contrário", R`<p><b>Com números primeiro.</b> 3 + 4 não é direto (falta conta de 1), e 7 − 4 também não (7 tem duas de 1, tirar 4 pede quatro). Já 2 + 7 = 9 é direto (a de 5 desce, sobem duas), e 9 − 7 = 2 também.</p>
          <p><b>Em geral.</b> A soma $b + d$ é direta exatamente quando as contas de $d$ estão livres em $b$; depois dela, essas mesmas contas estão encostadas em $a = b + d$, e tirá-las é tirar $d$ direto de $a$. Então $(a, d)$ é direto na subtração se, e só se, $(a - d, d)$ é direto na soma: os dois têm 35 pares.</p>`)}
        ${F.formula(R`(a,\ d)\ \text{direto em } a - d \iff (a - d,\ d)\ \text{direto em } (a - d) + d`, "Ida e volta")}
        ${F.caixa("fisico", R`<p>Quem calcula confere uma subtração somando de volta, e no ábaco isso custa pouco: tire, veja o resultado, some o mesmo número e confira que voltou. É a ideia do exercício 123456789 do U06.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Primeiro, decidir se dá para tirar direto; depois, subtrações inteiras no ábaco 3D.</p><div id="lab-dirm"></div><div id="lab-guia-m"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>A correspondência "(a, d) direto em tirar ⇔ (a − d, d) direto em somar" é uma bijeção: um jeito de contar sem contar, mostrando que dois conjuntos têm o mesmo tamanho porque um vira o outro. É um dos truques favoritos das olimpíadas de combinatória.</p>`)}
        ${F.caixa("ponte", R`<p>Na física, um processo "reversível" é aquele que se pode desfazer passo a passo, voltando ao estado de antes. A subtração direta é a soma direta passada de trás para a frente, conta por conta: o ábaco é um pequeno sistema reversível.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Subtrair = tirar contas; direto quando elas estão encostadas.</li><li>Direto ⇔ a de 5 encostada (se precisar) e contas de 1 suficientes.</li><li>35 pares diretos, os mesmos da soma, ao contrário.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-dirm"); e.outerHTML = F.lab("Dá para tirar direto?", "lab-dirm"); SIM.ablDiretoMenos(document.getElementById("lab-dirm"), F);
    e = document.getElementById("lab-guia-m"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-m"); SIM.abGuia(document.getElementById("lab-guia-m"), F, { gera: SIM.abGeraConta.soma({ tipos: ["trivial"], alg: 3, op: "-" }) });
  },
});
