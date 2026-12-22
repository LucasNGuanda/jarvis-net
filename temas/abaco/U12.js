/* Ábaco U12 · Potências e raiz quadrada.
   Fonte (SIM.ABL; Wikibooks "Traditional Abacus and Bead Arithmetic", capítulos "Roots" e "Roots/Square root"; CC BY-SA 4.0): grupos de
   dois algarismos a partir da vírgula (ra_pares), raiz inteira = maior y com y² ≤ x (ra_maior), tabela dos quadrados de 1 a 9 (SIM.ABL.QUAD,
   ra_tabela), a escolha de b pelo maior algarismo com (20y + b)·b ≤ resto (ra_b, ra_le), a estimativa pela parte principal (ra_aprox) e a
   correção (ra_verifica); a tabela teórica de √456,7890123 (SIM.ABL.RAIZ) e a tabela no ábaco dos três primeiros algarismos ("preparando o
   divisor": as hastes da raiz guardam o dobro). O gerador refaz a tabela da fonte e confere a raiz de 1 a 9999.
   Do site: a arrumação (primeiro grupo em CD, algarismo i da raiz na haste i, deslocar o radicando uma haste quando o primeiro algarismo da
   raiz é 5 ou mais), as demonstrações; potência = multiplicação repetida (definição), feita com o método do U09. */
F.registrar("abaco/U12", {
  retoma: ["abaco/U09", "abaco/U10"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, RZ = SIM.ABL.RAIZ, QD = SIM.ABL.QUAD, L = Z.LET;
    const isq = (n) => { let r = Math.floor(Math.sqrt(n)); while (r * r > n) r--; while ((r + 1) * (r + 1) <= n) r++; return r; };
    const tabRaizFonte = `<table class="tb"><tr><th>passo</th><th>grupo</th><th>número até aqui</th><th>raiz y</th><th>resto</th></tr>${RZ.slice(1).map((l) => `<tr><td>${l[0]}</td><td>${l[1]}</td><td>${l[2]}</td><td>${l[3]}</td><td>${l[4]}</td></tr>`).join("")}</table>`;
    const tabQuad = `<table class="tb"><tr><th>n</th>${QD.map((q) => `<td>${q[0]}</td>`).join("")}</tr><tr><th>n²</th>${QD.map((q) => `<td>${q[1]}</td>`).join("")}</tr></table>`;
    const c1225 = Z.raiz("1225", 2);
    const grupos = (n) => { const s = String(n); const g = []; let i = s.length % 2 ? 1 : 2; g.push(s.slice(0, i)); for (; i < s.length; i += 2) g.push(s.slice(i, i + 2)); return g; };

    const exemplos = F.exemplo({ titulo: "Raiz quadrada no ábaco", casos: [
      { nome: "√1225, passo a passo", gerar: (p) => ({ enun: R`<p>Ache √1225.</p>`, fig: Z.fig(c1225.passos[0].estado, { D, letras: true, digitos: true }),
        passos: [R`<p>(i) ${nota("ra_pares")} 12|25: dois grupos, dois algarismos na raiz.</p>`, R`<p>(ii) Maior quadrado até 12: 3² = 9 (tabela). Tira-se 9; sobra 3.</p>`, R`<p>(iii) As hastes da raiz passam a guardar o dobro (6). Com o grupo 25: 325 ÷ 60 ≈ 5; tira-se 5 × 6 e 5 × 5 = (60 + 5) × 5 = 325.</p>${T.tabPassos(c1225.passos)}`, R`<p>(iv) Resto 0; as hastes guardam 70, o dobro da raiz: √1225 = <b>35</b>.</p>`], resp: "35" }) },
      { nome: "Um quadrado sorteado", gerar: (p) => { const r = T.rnd(p, 2), y = T.sorteio(r, 11, 49), c = Z.raiz(String(y * y), 2);
        return { enun: R`<p>Ache √${y * y}.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }),
          passos: [R`<p>(i) Grupos: ${grupos(y * y).join("|")}.</p>`, R`<p>(ii) Os passos:</p>${T.tabPassos(c.passos)}`, R`<p>(iii) As hastes da raiz guardam ${c.dobro}: a raiz é <b>${y}</b>.</p>`], resp: String(y) }; } },
      { nome: "Um quadrado e um cubo", gerar: (p) => { const r = T.rnd(p, 3), x = T.sorteio(r, 12, 99), c = Z.multiplica(x, x);
        return { enun: R`<p>Calcule ${x}² e ${x % 10 + 2}³ no ábaco.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }),
          passos: [R`<p>(i) Potência é multiplicação repetida: ${x}² = ${x} × ${x}, pelo método do U09.</p>${T.tabPassos(c.passos)}`, R`<p>(ii) ${x}² = ${x * x}.</p>`, R`<p>(iii) ${x % 10 + 2}³ = ${x % 10 + 2} × ${x % 10 + 2} × ${x % 10 + 2}: primeiro ${(x % 10 + 2) ** 2}, depois × ${x % 10 + 2} = <b>${(x % 10 + 2) ** 3}</b>.</p>`], resp: `${x * x} e ${(x % 10 + 2) ** 3}` }; } },
    ] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 1), x = T.sorteio(r, 12, 99), c = Z.multiplica(x, x);
        return { enun: R`<p>Calcule ${x}² no ábaco (${x} × ${x}).</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: x * x, tol: 0 },
          dicas: [R`<p>Multiplicação do U09, com o mesmo número nos dois lugares.</p>`, R`<p>4 produtos parciais.</p>`], resp: `${x * x}.`, sol: R`<p>Passo a passo:</p>${T.tabPassos(c.passos)}<p>${x}² = ${x * x}.</p>`, py: `${x} ** 2` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 2), x = T.sorteio(r, 3, 19);
        return { enun: R`<p>Calcule ${x}³.</p>`, fig: Z.fig(Z.estadoDe(x * x, 12), { D, letras: true, digitos: true, uni: 12 }), num: { v: x ** 3, tol: 0 },
          dicas: [R`<p>Primeiro ${x}² = ${x * x} (a figura).</p>`, R`<p>Depois ${x * x} × ${x}.</p>`], resp: `${x ** 3}.`, sol: R`<p>Resolução: ${x * x} × ${x} = ${x ** 3}.</p>`, py: `${x} ** 3` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 3), n = T.sorteio(r, 100, 99999999), g = grupos(n);
        return { enun: R`<p>Separando ${n} em grupos de dois a partir da vírgula (como a fonte manda), quantos algarismos tem a raiz inteira?</p>`, fig: Z.fig(Z.estadoDe(n, 12), { D, letras: true, digitos: true }), num: { v: g.length, tol: 0 },
          dicas: [R`<p>${nota("ra_pares")}</p>`, R`<p>Um grupo por algarismo da raiz; o primeiro grupo pode ter um algarismo só.</p>`], resp: `${g.length}.`, sol: R`<p>Resolução: ${g.join("|")}: ${g.length} grupos, ${g.length} algarismos (√${n} ≈ ${isq(n)}).</p>`, py: `len([j for j in range(10) if ${isq(n)} >= 10**j])` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 4), g = T.sorteio(r, 1, 99), y = isq(g);
        return { enun: R`<p>O primeiro grupo do radicando é ${g}. Qual é o primeiro algarismo da raiz?</p>`, fig: Z.fig(Z.estadoDe(g, 3), { D, letras: true, digitos: true }), num: { v: y, tol: 0 },
          dicas: [R`<p>O maior n com n² ≤ ${g}.</p>`, R`<p>A tabela dos quadrados de 1 a 9.</p>`], resp: `${y}.`, sol: R`<p>Resolução: ${y}² = ${y * y} ≤ ${g} &lt; ${(y + 1) ** 2} = ${y + 1}².</p>`, py: `int(sqrt(${g}))` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a fonte, a raiz quadrada inteira y de x é:</p>`, fig: Z.fig(Z.estadoDe(50, 12), { D, letras: true, digitos: true }), ...Z.alts("o maior inteiro cujo quadrado não passa de x", ["o menor inteiro cujo quadrado passa de x", "metade de x", "o número que somado a si mesmo dá x", "o maior divisor de x"], p),
        dicas: [R`<p>√50 não é inteira; a parte inteira é 7.</p>`, R`<p>7² = 49 ≤ 50 &lt; 64 = 8².</p>`], resp: "o maior inteiro cujo quadrado não passa de x", sol: R`<p>${nota("ra_maior")}</p>` }) }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 6), y = T.sorteio(r, 11, 49), c = Z.raiz(String(y * y), 2);
        return { enun: R`<p>Ache √${y * y} no ábaco.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: y, tol: 0 },
          dicas: [R`<p>Grupos ${grupos(y * y).join("|")}.</p>`, R`<p>Primeiro algarismo: ${Math.floor(y / 10)}.</p>`], resp: `${y}.`, sol: R`<p>Passo a passo:</p>${T.tabPassos(c.passos)}<p>As hastes guardam ${c.dobro}: √${y * y} = ${y}.</p>`, py: `int(sqrt(${y * y}))` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 7), y = T.sorteio(r, 1, 30), b = T.sorteio(r, 1, 9);
        return { enun: R`<p>Com raiz até aqui y = ${y}, quanto vale (20y + b)·b para b = ${b}?</p>`, fig: Z.fig(Z.estadoDe(2 * y, 3), { D, letras: true, digitos: true }), num: { v: (20 * y + b) * b, tol: 0 },
          dicas: [R`<p>20 × ${y} = ${20 * y}.</p>`, R`<p>(${20 * y} + ${b}) × ${b}.</p>`], resp: `${(20 * y + b) * b}.`, sol: R`<p>Resolução: ${20 * y + b} × ${b} = ${(20 * y + b) * b}.</p>`, py: `(20 * ${y} + ${b}) * ${b}` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 8), y = T.sorteio(r, 1, 30), bb = T.sorteio(r, 0, 9), R0 = (20 * y + bb) * bb + T.sorteio(r, 0, 20 * y + 2 * bb); let b = 0; while (b < 9 && (20 * y + b + 1) * (b + 1) <= R0) b++;
        return { enun: R`<p>Raiz até aqui y = ${y}; resto com o próximo grupo colado: ${R0}. Qual é o próximo algarismo b da raiz?</p>`, fig: Z.fig(Z.estadoDe(2 * y, 3), { D, letras: true, digitos: true }), num: { v: b, tol: 0 },
          dicas: [R`<p>${nota("ra_b")} (20y + b)·b ≤ resto.</p>`, R`<p>Estimativa: ${R0} ÷ ${20 * y} ≈ ${Math.min(9, Math.floor(R0 / (20 * y)))}; confira e baixe se passar.</p>`], resp: `${b}.`, sol: R`<p>Resolução: (${20 * y} + ${b}) × ${b} = ${(20 * y + b) * b} ≤ ${R0}${b < 9 ? ` e (${20 * y} + ${b + 1}) × ${b + 1} = ${(20 * y + b + 1) * (b + 1)} &gt; ${R0}` : ""}: b = ${b}.</p>`, py: `max([d for d in range(10) if (20 * ${y} + d) * d <= ${R0}])` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 9), a = T.sorteio(r, 2, 99), k = T.sorteio(r, 2, 6);
        return { enun: R`<p>Calcule ${a} × 10^${k} no ábaco, sem fazer conta nenhuma (só escolhendo a haste das unidades).</p>`, fig: Z.fig(Z.estadoDe(a, 6), { D, letras: true, digitos: true, uni: 6 }), num: { v: a * 10 ** k, tol: 0 },
          dicas: [R`<p>U02: andar k hastes com as unidades multiplica por 10^k.</p>`, R`<p>Unidades de G para ${L[6 + k]}.</p>`], resp: `${a * 10 ** k}.`, sol: R`<p>Resolução: ${a} seguido de ${k} zeros: ${Z.fmt(a * 10 ** k)}.</p>`, py: `${a} * 10**${k}` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Por que a fonte estima b usando "só a parte principal do divisor"?</p>`, fig: Z.fig(c1225.passos[4].estado, { D, letras: true, digitos: true }), ...Z.alts("porque b ainda não é conhecido: estima-se e depois confere-se, corrigindo se precisar", ["porque a parte principal sempre dá b exato", "porque o resto é sempre zero", "porque b é sempre 9", "porque o ábaco não guarda o divisor inteiro"], p),
        dicas: [R`<p>O divisor é 20y + b, e b é o que se procura.</p>`, R`<p>${nota("ra_aprox")}</p>`], resp: "porque b ainda não é conhecido: estima-se e depois confere-se, corrigindo se precisar", sol: R`<p>${nota("ra_aprox")}${nota("ra_verifica")}</p>` }) }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 11), y = T.sorteio(r, 101, 999);
        return { enun: R`<p>Ache √${y * y}.</p>`, fig: Z.fig(Z.estadoDe(y * y, 12), { D, letras: true, digitos: true }), num: { v: y, tol: 0 },
          dicas: [R`<p>Grupos ${grupos(y * y).join("|")}: três algarismos na raiz.</p>`, R`<p>Primeiro algarismo: o maior com quadrado até ${grupos(y * y)[0]}.</p>`], resp: `${y}.`, sol: R`<p>Resolução: grupo a grupo, ${String(y).split("").join(", ")}: √${y * y} = ${y}.</p>`, py: `int(sqrt(${y * y}))` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12); let n; do { n = T.sorteio(r, 200, 9999); } while (isq(n) ** 2 === n); const y = isq(n);
        return { enun: R`<p>Qual é a raiz quadrada inteira de ${n} (no sentido da fonte), e qual é o resto ${n} − y²? Responda a raiz.</p>`, fig: Z.fig(Z.estadoDe(n, 12), { D, letras: true, digitos: true }), num: { v: y, tol: 0 },
          dicas: [R`<p>${nota("ra_maior")}</p>`, R`<p>${y}² = ${y * y}.</p>`], resp: `${y}.`, sol: R`<p>Resolução: ${y}² = ${y * y} ≤ ${n} &lt; ${(y + 1) ** 2}: y = ${y}, resto ${n - y * y} (que não passa de 2y = ${2 * y}).</p>`, py: `int(sqrt(${n}))` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>A fonte calcula √456,7890123. Quanto dão os três primeiros algarismos da raiz (com a vírgula no lugar, sem arredondar)?</p>`, fig: Z.fig(Z.estadoDe(4567890123, 12), { D, letras: true, digitos: true }), num: { v: 21.3, tol: 1e-9, un: "use vírgula" },
        dicas: [R`<p>Grupos a partir da vírgula: 4|56,78|90|12|3…</p>`, R`<p>Dois grupos antes da vírgula: dois algarismos inteiros.</p>`], resp: "21,3", sol: R`<p>Resolução: a tabela da fonte dá y = 2, 21, 213, 2137, 21372 grupo a grupo; com dois algarismos inteiros, 21,3.</p>${tabRaizFonte}`, py: `int(sqrt(456.7890123) * 10) / 10` }) }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 14), k = T.sorteio(r, 2, 6), x = T.sorteio(r, 10 ** (k - 1), 10 ** k - 1), n = String(x * x).length;
        return { enun: R`<p>${x} tem ${k} algarismos. Quantos algarismos tem ${x}²?</p>`, fig: Z.fig(Z.estadoDe(x, 12), { D, letras: true, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>Um quadrado de número de k algarismos tem 2k − 1 ou 2k algarismos.</p>`, R`<p>Depende de x ser menor ou maior que √10 × 10^(k−1) ≈ ${Math.round(Math.sqrt(10) * 10 ** (k - 1))}.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${x}² = ${x * x}: ${n} algarismos.</p>`, py: `len([j for j in range(20) if ${x} ** 2 >= 10**j])` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), y = T.sorteio(r, 11, 49), c = Z.raiz(String(y * y), 2);
        return { enun: R`<p>Depois de achar √${y * y} pelo método deste tema, que número fica nas hastes da raiz?</p>`, fig: Z.fig(c.estado, { D, letras: true, digitos: true }), num: { v: 2 * y, tol: 0 },
          dicas: [R`<p>A fonte "prepara o divisor": as hastes guardam o dobro.</p>`, R`<p>2 × a raiz.</p>`], resp: `${2 * y}.`, sol: R`<p>Resolução: as hastes guardam ${c.dobro} = 2 × ${y}; a raiz é a metade.</p>`, py: `2 * ${y}` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 16), k = T.sorteio(r, 10, 20);
        return { enun: R`<p>Comece com 1 no ábaco e dobre ${k} vezes (some o número a ele mesmo). Que número fica?</p>`, fig: T.figN(1, D), num: { v: 2 ** k, tol: 0 },
          dicas: [R`<p>Dobrar k vezes é multiplicar por 2^k.</p>`, R`<p>2^10 = 1024.</p>`], resp: `${2 ** k}.`, sol: R`<p>Resolução: 2^${k} = ${Z.fmt(2 ** k)}.</p>`, py: `2 ** ${k}` }; } }),
    ];
    const chefao = F.chefao({ titulo: "Por que o método da raiz funciona",
      enun: R`<p>(a) Mostre que $(10y + b)^2 = 100y^2 + (20y + b)\,b$. (b) Seja $N_i$ o número formado pelos $i$ primeiros grupos e $y_i$ a raiz até eles. Mostre que, escolhendo $b$ como o maior algarismo com $(20y_i + b)\,b \le 100(N_i - y_i^2) + g_{i+1}$ (o resto com o grupo seguinte colado), $y_{i+1} = 10y_i + b$ é a raiz inteira de $N_{i+1}$. (c) Mostre que a estimativa $b \approx$ resto ÷ $(20y_i)$ nunca é menor que o $b$ certo.</p>`,
      fig: Z.fig(c1225.passos[4].estado, { D, letras: true, digitos: true }),
      dicas: [R`<p>(a) É o quadrado da soma.</p>`, R`<p>(b) $N_{i+1} = 100N_i + g_{i+1}$; use (a) e $N_{i+1} - y_{i+1}^2 = $ resto novo.</p>`],
      sol: R`<p><b>(a)</b> $(10y + b)^2 = 100y^2 + 20yb + b^2 = 100y^2 + (20y + b)b$.</p><p><b>(b)</b> $N_{i+1} = 100N_i + g_{i+1}$, então $N_{i+1} - (10y_i + b)^2 = 100(N_i - y_i^2) + g_{i+1} - (20y_i + b)b$, que é o resto com o grupo colado menos o que se tira. A escolha de $b$ faz isso ser $\ge 0$ ($(10y_i + b)^2 \le N_{i+1}$) e o próximo algarismo passar ($(10y_i + b + 1)^2 \gt N_{i+1}$). Falta ver que $b$ não precisa passar de 9: como $y_i$ é a raiz inteira de $N_i$, $N_i \lt (y_i + 1)^2$, logo $N_{i+1} \lt 100(y_i + 1)^2 = (10y_i + 10)^2$. Então $y_{i+1}$ é o maior inteiro com quadrado até $N_{i+1}$: a raiz inteira (a definição da fonte).</p><p><b>(c)</b> Para o $b$ certo, $20y_i\,b \le (20y_i + b)b \le$ resto, então $b \le$ resto ÷ $(20y_i)$: a estimativa só pode passar, e aí se baixa (como na divisão do U10). O site conferiu o método no ábaco de 1 a 9999.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Potências e raízes</div>
        <p class="q">Potência é multiplicação repetida, e o ábaco multiplica. Mas a raiz quadrada é o caminho de volta: como se acha √1225 só com somas, subtrações e a tabuada?</p></div>
        ${F.chute({ q: "Quantos algarismos tem √1225 (que é inteira)?", ops: ["2, porque 12|25 tem dois grupos de dois", "4, como 1225", "3"], certa: 0, exp: "Cada grupo de dois algarismos (a partir da vírgula) dá um algarismo da raiz: 12|25 → 35." })}`),
      F.secao("potencias", "Potências", R`
        <p>Potência é multiplicação repetida: $x^2 = x\cdot x$, $x^3 = x\cdot x\cdot x$. No ábaco, faz-se com o método do U09, uma multiplicação de cada vez. Potências de 10 não pedem conta: é mudar a haste das unidades (U02). A tabela dos quadrados que a fonte manda guardar de cabeça:</p>${tabQuad}${nota("ra_tabela")}
        ${F.demo("Quantos algarismos tem um quadrado", R`<p><b>Com números primeiro.</b> 31² = 961 (3 algarismos), 32² = 1024 (4): números de 2 algarismos têm quadrado de 3 ou 4 algarismos.</p>
          <p><b>Em geral.</b> Se $10^{k-1} \le x \lt 10^{k}$, então $10^{2k-2} \le x^2 \lt 10^{2k}$: o quadrado tem $2k - 1$ ou $2k$ algarismos. Por isso, ao contrário, um número de $n$ algarismos tem raiz inteira de $\lceil n/2 \rceil$ algarismos: um por grupo de dois.</p>`)}
        ${F.formula(R`10^{k-1} \le x \lt 10^{k} \ \Rightarrow\ 10^{2k-2} \le x^2 \lt 10^{2k}`, "Algarismos de um quadrado")}`),
      F.secao("raiz", "A raiz quadrada, algarismo por algarismo", R`
        ${nota("ra_pares")}${nota("ra_maior")}
        <p>Em cada passo já se tem a raiz $y$ dos primeiros grupos; o próximo algarismo $b$ sai da conta abaixo. ${nota("ra_b")} ${nota("ra_le")}</p>
        ${F.demo("A identidade por trás do método", R`<p><b>Com números primeiro.</b> 35² = (30 + 5)² = 900 + (60 + 5) × 5 = 900 + 325 = 1225. É exatamente o que se tira no segundo passo de √1225: 9 (centenas) no primeiro e 325 no segundo.</p>
          <p><b>Em geral.</b> $(10y + b)^2 = 100y^2 + (20y + b)b$. Juntar um grupo multiplica o número por 100 e soma o grupo; a raiz ganha um algarismo $b$; o que se tira a mais é $(20y + b)b$. Escolher o maior $b$ que cabe mantém o resto entre 0 e $2(10y + b)$ (chefão).</p>`)}
        ${F.formula(R`(10y + b)^2 = 100y^2 + (20y + b)\,b`, "A identidade da raiz")}
        <p>A tabela teórica da fonte para √456,7890123 (grupos 4|56,78|90|12|3…):</p>${tabRaizFonte}
        <p>No ábaco, a fonte "prepara o divisor": as hastes da raiz guardam o dobro de y, e então $(20y + b)b$ vira "tirar $b$ vezes cada algarismo do dobro, e $b \times b$". (Arrumação deste tema, lida pelo site da tabela da fonte: primeiro grupo em CD, algarismo i da raiz na haste i; quando o primeiro algarismo da raiz é 5 ou mais, o dobro tem dois algarismos e o radicando anda uma haste para a direita.)</p>
        ${F.caixa("pegadinha", R`<p>O divisor é <b>20y + b</b>, não 2y + b nem 20y: esquecer o b colado no dobro faz tirar menos que o necessário, e o próximo algarismo sai errado. No ábaco isso aparece como esquecer o "b × b" depois de tirar b vezes o dobro.</p>`, "20y + b")}
        ${F.caixa("fisico", R`<p>${nota("ra_aprox")} ${nota("ra_verifica")} É o mesmo jeito da divisão: chutar, conferir, corrigir com poucas contas.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Achar o próximo algarismo b, e raízes guiadas no ábaco 3D.</p><div id="lab-achab"></div><div id="lab-guia-r"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>A identidade $(10y + b)^2 = 100y^2 + (20y + b)b$ resolve problemas como "qual é o menor quadrado que começa com 2025?" ou "quantos quadrados perfeitos há entre dois números": basta trabalhar com os grupos de dois.</p>`)}
        ${F.caixa("ponte", R`<p>Calculadoras e computadores costumam achar raízes pelo método de Newton (chutar e melhorar com uma divisão), que dobra o número de algarismos certos a cada passo. O método do ábaco ganha um algarismo por passo, mas cada passo é exato: é o que se usa para raízes em precisão arbitrária, algarismo por algarismo.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Potência = multiplicação repetida; potência de 10 = mudar a haste das unidades.</li><li>Raiz: grupos de dois a partir da vírgula; um algarismo por grupo.</li><li>Próximo b: o maior com (20y + b)·b ≤ resto com o grupo colado; a estimativa só passa, nunca falta.</li><li>No ábaco, as hastes da raiz guardam o dobro.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-achab"); e.outerHTML = F.lab("Achar o próximo algarismo da raiz", "lab-achab"); SIM.ablAchaB(document.getElementById("lab-achab"), F);
    e = document.getElementById("lab-guia-r"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-r"); SIM.abGuia(document.getElementById("lab-guia-r"), F, { gera: SIM.abGeraConta.raiz({ y0: 11, y1: 99 }) });
  },
});
