/* Ábaco U11 · Números com vírgula.
   Fonte (SIM.ABL.NOTAS; Wikipedia "Soroban" e Wikibooks "Traditional Abacus and Bead Arithmetic"; CC BY-SA 4.0): os algarismos à direita
   das unidades são décimos, centésimos (wp_decimais); 8036 vira 80,36 pondo o 0 numa haste com ponto (wp_8036b); o que fica à direita
   da haste escolhida é decimal, "a menos que faça parte de uma divisão ou multiplicação" (wp_decimal_md); "isso é tudo o que é preciso
   para fazer contas com números decimais" (in_basta). Tradução do site.
   Do site: as regras de onde fica a vírgula no produto e no quociente (contas de valor posicional, demonstradas aqui), as somas com
   vírgula guiadas (unidades na haste J) e o laboratório da vírgula do produto. */
F.registrar("abaco/U11", {
  retoma: ["abaco/U02", "abaco/U09", "abaco/U10"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, L = Z.LET;
    const vt = (v, c) => (c == null ? String(Math.round(v * 1e6) / 1e6) : v.toFixed(c)).replace(".", ",");
    const pyv = (v) => String(Math.round(v * 1e6) / 1e6);
    const figD = (txt, o = {}) => Z.fig(Z.estadoDec(txt.replace(",", "."), 9), Object.assign({ D, letras: true, pontos: [0, 3, 6, 9, 12], unidade: 9 }, o));
    const somaDec = (r, op, cx, cy) => { for (;;) { const x = T.sorteio(r, 100, 99999), y = cy === 1 ? 10 * T.sorteio(r, 1, 999) : T.sorteio(r, 10, 9999); if (op === "-" && y > x) continue; const X = vt(x / 100, cx), Y = vt(y / 100, cy); const c = Z.conta(Z.estadoDec(X.replace(",", "."), 9), Y.replace(",", "."), 9, op); if (c.ok) return { x: x / 100, y: y / 100, X, Y, c, v: op === "+" ? (x + y) / 100 : (x - y) / 100 }; } };
    const exSoma = (n, nivel, op) => F.exercicio({ n, nivel, gerar: (p) => { const r = T.rnd(p, n), k = somaDec(r, op, 2, p ? 1 : T.sorteio(r, 1, 2)), ps = [{ estado: Z.estadoDec(k.X.replace(",", "."), 9), nota: `${k.X} no ábaco` }].concat(k.c.passos.map((q) => ({ estado: q.estado, nota: Z.textoPasso(q) })));
      return { enun: R`<p>Com as unidades na haste J, o ábaco mostra ${k.X}. ${op === "+" ? "Some" : "Tire"} ${k.Y}. Quanto fica?</p>`, fig: figD(k.X), num: { v: k.v, tol: 1e-9, un: "use vírgula" },
        dicas: [R`<p>Ponha as unidades de ${k.Y} na haste J também: os décimos vão em K, os centésimos em L.</p>`, R`<p>Depois, é uma ${op === "+" ? "soma" : "subtração"} como as do U03 ao U08.</p>`], resp: `${vt(k.v)}`, sol: R`<p>Passo a passo:</p>${T.tabPassos(ps, { de: 6 })}<p>Fica ${vt(k.v)}.</p>`, py: `round(${k.x} ${op} ${k.y}, 6)` }; } });

    const exemplos = F.exemplo({ titulo: "A vírgula no ábaco", casos: [
      { nome: "Somar com vírgula: 3,25 + 1,8", gerar: (p) => { const r = T.rnd(p, 1), k = p ? { X: "3,25", Y: "1,8", v: 5.05 } : (() => { const q = somaDec(r, "+", 2, 1); return q; })(), c = Z.conta(Z.estadoDec(k.X.replace(",", "."), 9), k.Y.replace(",", "."), 9, "+");
        return { enun: R`<p>Faça ${k.X} + ${k.Y} com as unidades na haste J.</p>`, fig: figD(k.X),
          passos: [R`<p>(i) ${nota("wp_decimais")}</p>`, R`<p>(ii) As unidades das duas parcelas vão na mesma haste (J); os décimos de ${k.Y} somam-se em K, os centésimos em L.</p>`, R`<p>(iii) Os passos:</p>${T.tabPassos([{ estado: Z.estadoDec(k.X.replace(",", "."), 9), nota: k.X }].concat(c.passos.map((q) => ({ estado: q.estado, nota: Z.textoPasso(q) }))), { de: 6 })}`, R`<p>(iv) Fica <b>${vt(Z.valor(c.estado, 9))}</b>.</p>`], resp: vt(Z.valor(c.estado, 9)) }; } },
      { nome: "Multiplicar com vírgula: 2,4 × 0,35", gerar: (p) => ({ enun: R`<p>Faça 2,4 × 0,35.</p>`, fig: Z.fig(Z.estadoDe(840, 12), { D, letras: true, digitos: true, uni: 12 }),
        passos: [R`<p>(i) ${nota("wp_decimal_md")}</p>`, R`<p>(ii) Multiplica-se como inteiros: 24 × 35 = 840 (U09).</p>`, R`<p>(iii) 2,4 tem 1 casa depois da vírgula e 0,35 tem 2: o produto tem 1 + 2 = 3. A vírgula fica 3 hastes à esquerda do fim: a haste das unidades passa de M para J.</p>`, R`<p>(iv) 2,4 × 0,35 = <b>0,840 = 0,84</b>.</p>`], resp: "0,84" }) },
      { nome: "Dividir com vírgula: 7 ÷ 4", gerar: (p) => { const c = Z.divide(700, 4);
        return { enun: R`<p>Faça 7 ÷ 4 até os centésimos.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }),
          passos: [R`<p>(i) 7 não dá quociente inteiro exato. Põem-se zeros depois do 7, nas hastes da direita (7,00), e divide-se 700 por 4.</p>`, R`<p>(ii) A divisão moderna (U10):</p>${T.tabPassos(c.passos)}`, R`<p>(iii) 700 ÷ 4 = ${c.q}; como foram postas 2 casas, o quociente é <b>1,75</b>.</p>`], resp: "1,75" }; } },
    ] });

    const exs = [
      exSoma(1, "Físico", "+"),
      exSoma(2, "Físico", "-"),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 3), n = T.sorteio(r, 1000, 99999), c = T.sorteio(r, 1, 3), txt = vt(n / Math.pow(10, c), c);
        return { enun: R`<p>As unidades estão na haste J (triângulo). Que número o ábaco mostra? (Use vírgula.)</p>`, fig: figD(txt), num: { v: n / Math.pow(10, c), tol: 1e-9 },
          dicas: [R`<p>${nota("wp_decimais")}</p>`, R`<p>K são os décimos.</p>`], resp: `${txt}`, sol: R`<p>Resolução: até J é a parte inteira; K, L, M são décimos, centésimos, milésimos: ${txt}.</p>`, py: pyv(n / Math.pow(10, c)) }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 4), a = T.sorteio(r, 11, 99), b = T.sorteio(r, 11, 99), pa = T.sorteio(r, 1, 2), pb = T.sorteio(r, 1, 2);
        return { enun: R`<p>Para fazer ${vt(a / Math.pow(10, pa), pa)} × ${vt(b / Math.pow(10, pb), pb)}, faz-se ${a} × ${b} no ábaco. Quantas casas o produto tem depois da vírgula?</p>`, fig: Z.fig(Z.estadoDe(a * b, 12), { D, letras: true, digitos: true, uni: 12 }), num: { v: pa + pb, tol: 0 },
          dicas: [R`<p>Conte as casas de cada fator.</p>`, R`<p>Some.</p>`], resp: `${pa + pb}.`, sol: R`<p>Resolução: ${pa} + ${pb} = ${pa + pb} casas.</p>`, py: `${pa} + ${pb}` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 5), a = T.sorteio(r, 11, 99), b = T.sorteio(r, 2, 9), pa = T.sorteio(r, 1, 2), v = a * b / Math.pow(10, pa);
        return { enun: R`<p>Faça ${vt(a / Math.pow(10, pa), pa)} × ${b}.</p>`, fig: Z.fig(Z.multiplica(a, b).passos[0].estado, { D, letras: true, digitos: true }), num: { v, tol: 1e-9, un: "use vírgula" },
          dicas: [R`<p>${a} × ${b} = ${a * b}.</p>`, R`<p>${pa} ${pa === 1 ? "casa" : "casas"} depois da vírgula.</p>`], resp: `${vt(v)}`, sol: R`<p>Resolução: ${a} × ${b} = ${a * b}; com ${pa} ${pa === 1 ? "casa" : "casas"}: ${vt(v)}.</p>`, py: `round(${a / Math.pow(10, pa)} * ${b}, 6)` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>A Wikipedia diz que o que fica à direita da haste das unidades é parte decimal, com uma exceção. Qual?</p>`, fig: figD("80,36"), ...Z.alts("quando o número faz parte de uma divisão ou multiplicação", ["quando a haste tem ponto", "quando o número é negativo", "quando há mais de três casas", "nunca há exceção"], p),
        dicas: [R`<p>Nas contas do U09 e do U10 há números arrumados em vários lugares do ábaco ao mesmo tempo.</p>`, R`<p>${nota("wp_decimal_md")}</p>`], resp: "quando o número faz parte de uma divisão ou multiplicação", sol: R`<p>${nota("wp_decimal_md")} No meio de uma multiplicação, as hastes à direita guardam produtos parciais, não decimais: a vírgula só se decide no fim.</p>` }) }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 7), y = T.sorteio(r, 2, 9), q = T.sorteio(r, 101, 999), x = q * y, k = T.sorteio(r, 1, 2), X = vt(x / Math.pow(10, k), k), v = q / Math.pow(10, k);
        return { enun: R`<p>Faça ${X} ÷ ${y}.</p>`, fig: Z.fig(Z.divide(x, y).passos[0].estado, { D, letras: true, digitos: true }), num: { v, tol: 1e-9, un: "use vírgula" },
          dicas: [R`<p>Divida ${x} por ${y} como inteiros.</p>`, R`<p>O dividendo tinha ${k} ${k === 1 ? "casa" : "casas"}; o divisor, nenhuma.</p>`], resp: `${vt(v)}`, sol: R`<p>Resolução: ${x} ÷ ${y} = ${q}; com ${k} ${k === 1 ? "casa" : "casas"}: ${vt(v)}.</p>`, py: `round(${x / Math.pow(10, k)} / ${y}, 6)` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 8), a = T.sorteio(r, 11, 999), pa = T.sorteio(r, 1, 3), txt = vt(a / Math.pow(10, pa), pa), d = a.toString().length, h = 9 - (pa - 0) + 0;
        return { enun: R`<p>Para pôr ${txt} no ábaco com as unidades em J, em que haste vai o último algarismo (${String(a).slice(-1)})?</p>`, fig: Z.fig(Z.vazio(13), { D, letras: true, pontos: [0, 3, 6, 9, 12], unidade: 9 }), ...Z.alts(L[9 + pa], L.slice(7, 13).split("").filter((c) => c !== L[9 + pa]), p),
          dicas: [R`<p>${txt} tem ${pa} ${pa === 1 ? "casa" : "casas"} depois da vírgula.</p>`, R`<p>Cada casa decimal é uma haste à direita de J.</p>`], resp: L[9 + pa], sol: R`<p>${pa} ${pa === 1 ? "haste" : "hastes"} à direita de J: ${L[9 + pa]}.</p>` }; } }),
      exSoma(9, "Físico", "+"),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para o livro, o que mais é preciso para fazer contas com números decimais no ábaco, além do que já se viu para os inteiros?</p>`, fig: figD("3,14"), ...Z.alts("nada: basta escolher a haste das unidades e fazer as contas como com inteiros", ["um ábaco com uma barra a mais para a vírgula", "novas regras de somar para os décimos", "converter tudo para frações", "usar só as hastes com ponto"], p),
        dicas: [R`<p>O livro, logo no começo, descreve o ábaco 4 + 1 e diz…</p>`, R`<p>${nota("in_basta")}</p>`], resp: "nada: basta escolher a haste das unidades e fazer as contas como com inteiros", sol: R`<p>${nota("in_41")}${nota("in_basta")}</p>` }) }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 11), a = T.sorteio(r, 11, 99), b = T.sorteio(r, 11, 99), pa = T.sorteio(r, 1, 3), pb = T.sorteio(r, 1, 2), v = a * b / Math.pow(10, pa + pb);
        return { enun: R`<p>Faça ${vt(a / Math.pow(10, pa), pa)} × ${vt(b / Math.pow(10, pb), pb)}.</p>`, fig: Z.fig(Z.multiplica(a, b).passos[0].estado, { D, letras: true, digitos: true }), num: { v, tol: 1e-9, un: "use vírgula" },
          dicas: [R`<p>${a} × ${b} = ${a * b}.</p>`, R`<p>${pa} + ${pb} casas.</p>`], resp: `${vt(v)}`, sol: R`<p>Resolução: ${a} × ${b} = ${a * b}; com ${pa + pb} casas: ${vt(v)}.</p>`, py: `round(${a} * ${b} / 10**${pa + pb}, 9)` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12), y = [2, 4, 5, 8][T.sorteio(r, 0, 3)], x = T.sorteio(r, 1, 9) * 10 + T.sorteio(r, 1, 9); const k = { 2: 1, 4: 2, 5: 1, 8: 3 }[y], q = x / y;
        return { enun: R`<p>Faça ${x} ÷ ${y} até a divisão dar exata, pondo zeros nas hastes depois da vírgula. Quanto dá?</p>`, fig: Z.fig(Z.divide(x * Math.pow(10, k), y).passos[0].estado, { D, letras: true, digitos: true }), num: { v: q, tol: 1e-9, un: "use vírgula" },
          dicas: [R`<p>Divida ${x}0…0 por ${y}, com zeros suficientes.</p>`, R`<p>Com divisor ${y}, ${k} ${k === 1 ? "zero basta" : "zeros bastam"}.</p>`], resp: `${vt(q)}`, sol: R`<p>Resolução: ${x * Math.pow(10, k)} ÷ ${y} = ${x * Math.pow(10, k) / y}; voltando ${k} ${k === 1 ? "casa" : "casas"}: ${vt(q)}.</p>`, py: `round(${x} / ${y}, 9)` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13), x = T.sorteio(r, 1, 9), y = [3, 6, 7, 9][T.sorteio(r, 0, 3)], k = 3, q = Math.floor(x * 1000 / y) / 1000;
        return { enun: R`<p>Faça ${x} ÷ ${y} até os milésimos (sem arredondar: pare no terceiro algarismo depois da vírgula). Quanto dá?</p>`, fig: Z.fig(Z.divide(x * 1000, y).passos[0].estado, { D, letras: true, digitos: true }), num: { v: q, tol: 1e-9, un: "use vírgula" },
          dicas: [R`<p>Divida ${x}000 por ${y}.</p>`, R`<p>O quociente inteiro, com 3 casas depois da vírgula.</p>`], resp: `${vt(q, 3)}`, sol: R`<p>Resolução: ${x * 1000} ÷ ${y} = ${Math.floor(x * 1000 / y)} (resto ${x * 1000 % y}); com 3 casas: ${vt(q, 3)}. A divisão não termina: o resto nunca zera.</p>`, py: `${x} * 1000 // ${y} / 1000` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 14), a = T.sorteio(r, 101, 999), b = T.sorteio(r, 11, 99), pa = 2, pb = 1, v = (a / 100) / (b / 10);
        const casas = pa - pb; return { enun: R`<p>Em ${vt(a / 100, 2)} ÷ ${vt(b / 10, 1)}, multiplicando os dois por 10 a divisão não muda. Que divisão de divisor inteiro fica?</p>`, fig: Z.fig(Z.vazio(13), { D, letras: true }), ...Z.alts(`${vt(a / 10, 1)} ÷ ${b}`, [`${a} ÷ ${b}`, `${vt(a / 100, 2)} ÷ ${b}`, `${a} ÷ ${vt(b / 10, 1)}`, `${vt(a / 1000, 3)} ÷ ${b}`], p),
          dicas: [R`<p>Quociente não muda se dividendo e divisor são multiplicados pelo mesmo número.</p>`, R`<p>× 10 tira a vírgula do divisor.</p>`], resp: `${vt(a / 10, 1)} ÷ ${b}`, sol: R`<p>${vt(a / 100, 2)} × 10 = ${vt(a / 10, 1)} e ${vt(b / 10, 1)} × 10 = ${b}: fica ${vt(a / 10, 1)} ÷ ${b} (que dá ${vt(Math.round(v * 1e6) / 1e6)}…).</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), k = somaDec(r, "+", 2, 2), n = k.c.passos.filter((q) => q.vai).length;
        return { enun: R`<p>Fazendo ${k.X} + ${k.Y} com as unidades em J, quantos vai-uns há (contando os em cadeia)?</p>`, fig: figD(k.X), num: { v: n, tol: 0 },
          dicas: [R`<p>Os vai-uns atravessam a vírgula como qualquer outro: dos décimos para as unidades.</p>`, R`<p>Haste por haste.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${k.c.passos.map((q) => `${L[q.k]}: ${q.a} + ${q.d}${q.vai ? " (vai-um)" : ""}`).join("; ")}. Vai-uns: ${n}. Fica ${vt(k.v)}.</p>`, py: String(n) }; } }),
      exSoma(16, "Máximo", "-"),
    ];
    const chefao = F.chefao({ titulo: "Onde fica a vírgula, sempre",
      enun: R`<p>Sejam $x = a/10^{p}$ e $y = b/10^{q}$, com $a$, $b$ inteiros. (a) Mostre que somar $x$ e $y$ no ábaco com as unidades na mesma haste é somar $a\cdot 10^{k-p}$ e $b\cdot 10^{k-q}$ (com $k = \max(p, q)$) e pôr a vírgula $k$ hastes antes do fim. (b) Mostre que $xy$ tem a vírgula $p + q$ casas antes do fim de $ab$. (c) Mostre que, para $x \div y$, basta dividir $a\cdot 10^{q + s}$ por $b$ e pôr a vírgula $p + s$ casas antes do fim do quociente, para quantas casas $s$ se quiser.</p>`,
      fig: figD("2,45"),
      dicas: [R`<p>Escreva cada número como inteiro dividido por uma potência de 10.</p>`, R`<p>Em (c): $\dfrac{a/10^{p}}{b/10^{q}} = \dfrac{a\cdot 10^{q}}{b}\cdot \dfrac{1}{10^{p}}$.</p>`],
      sol: R`<p><b>(a)</b> $x = a\cdot 10^{k-p}/10^{k}$ e $y = b\cdot 10^{k-q}/10^{k}$: com $k$ casas nos dois, as hastes se alinham e a soma é $(a\cdot 10^{k-p} + b\cdot 10^{k-q})/10^{k}$.</p><p><b>(b)</b> $xy = ab/10^{p+q}$.</p><p><b>(c)</b> $x/y = \dfrac{a\cdot 10^{q}}{b\cdot 10^{p}} = \dfrac{a\cdot 10^{q+s}}{b}\cdot\dfrac{1}{10^{p+s}}$: divide-se o inteiro $a\cdot 10^{q+s}$ por $b$ (zeros postos nas hastes da direita) e o quociente tem a vírgula $p + s$ casas antes do fim. Por exemplo, 7 ÷ 4 com $s = 2$: 700 ÷ 4 = 175, vírgula 2 casas antes: 1,75.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · A vírgula</div>
        <p class="q">O ábaco não tem vírgula. Então como se faz 3,25 + 1,8, ou 2,4 × 0,35?</p></div>
        ${F.chute({ q: "Para somar 3,25 + 1,8 no ábaco, o importante é:", ops: ["pôr as unidades dos dois números na mesma haste", "pôr os dois números terminando na mesma haste", "trocar 1,8 por 18"], certa: 0, exp: "Se as unidades ficam na mesma haste, os décimos também se alinham (K), e os centésimos (L). Terminar na mesma haste alinharia o 5 de 3,25 com o 8 de 1,8: errado." })}`),
      F.secao("somar", "Somar e tirar com vírgula", R`
        ${nota("wp_decimais")}${nota("wp_8036b")}
        ${F.demo("Com as unidades na mesma haste, somar decimais é somar inteiros", R`<p><b>Com números primeiro.</b> 3,25 + 1,8 com unidades em J: o ábaco guarda 3|25 e soma 1|80. Sem olhar a vírgula, é 325 + 180 = 505, com a vírgula 2 hastes antes do fim: 5,05.</p>
          <p><b>Em geral.</b> O valor do ábaco é $\sum a_i\,10^{u-i}$ (U02). Duas parcelas com as unidades na mesma haste $u$ somam-se haste por haste, e a soma vale $\sum (a_i + b_i)\,10^{u-i}$, exatamente a soma dos valores, com vai-uns que atravessam a vírgula como em qualquer outra haste.</p>`)}
        ${F.formula(R`\sum_i a_i\,10^{\,u-i} + \sum_i b_i\,10^{\,u-i} = \sum_i (a_i + b_i)\,10^{\,u-i}`, "Mesma haste das unidades")}
        ${F.caixa("pegadinha", R`<p>Alinhar pelo fim (como se fossem inteiros) é o erro clássico: 3,25 + 1,8 "dá" 3,43. No ábaco é fácil acertar: as unidades vão na haste com o triângulo, e o resto se arruma sozinho.</p>`, "Alinhe a vírgula, não o fim")}`),
      F.secao("multdiv", "Multiplicar e dividir com vírgula", R`
        ${nota("wp_decimal_md")}${nota("in_basta")}
        ${F.demo("As casas do produto e do quociente", R`<p><b>Com números primeiro.</b> 2,4 × 0,35 = (24/10)(35/100) = 840/1000 = 0,84. E 7 ÷ 4: 7 = 700/100, e 700 ÷ 4 = 175, então 7 ÷ 4 = 1,75.</p>
          <p><b>Em geral.</b> Com $x = a/10^{p}$ e $y = b/10^{q}$: $xy = ab/10^{p+q}$ (as casas se somam). Para dividir, põem-se $s$ zeros: $x/y = (a\cdot 10^{q+s}/b)/10^{p+s}$. O ábaco faz só a parte inteira, e a vírgula é uma escolha da haste das unidades no fim (U02).</p>`)}
        ${F.formula(R`\frac{a}{10^{p}}\cdot\frac{b}{10^{q}} = \frac{ab}{10^{\,p+q}}`, "Casas do produto")}
        ${F.caixa("fisico", R`<p>Quem calcula faz a multiplicação sem vírgula e decide a vírgula no fim, de cabeça (ou contando as casas). No meio da conta, como diz a Wikipedia, as hastes da direita não são decimais: guardam pedaços da conta.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Somas e subtrações com vírgula guiadas (unidades em J) e o laboratório da vírgula do produto: o ábaco mostra o produto sem vírgula, e você escolhe a haste das unidades.</p><div id="lab-guia-dec"></div><div id="lab-guia-dec2"></div><div id="lab-virg"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>"Quando a divisão a ÷ b dá número decimal exato?" Só quando b, depois de simplificar a fração, tem apenas os fatores 2 e 5 (como os divisores 2, 4, 5, 8 do exercício 12). Com 3, 7, 9 (exercício 13), o resto nunca zera e os algarismos se repetem: é dízima periódica.</p>`)}
        ${F.caixa("ponte", R`<p>Os computadores guardam números com vírgula como "inteiro × potência" (ponto flutuante), exatamente como aqui: algarismos de um lado, a posição da vírgula de outro. Em base 2, 0,1 é dízima: por isso 0,1 + 0,2 não dá exatamente 0,3 num computador.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Somar e tirar: unidades na mesma haste; os decimais se alinham sozinhos.</li><li>Multiplicar: como inteiros; casas do produto = soma das casas.</li><li>Dividir: zeros nas hastes da direita; casas do quociente = as postas.</li><li>No meio de × e ÷, as hastes da direita não são decimais.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-guia-dec"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-dec"); SIM.abGuia(document.getElementById("lab-guia-dec"), F, { gera: SIM.abGeraConta.dec({ op: "+" }) });
    e = document.getElementById("lab-guia-dec2"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-dec2"); SIM.abGuia(document.getElementById("lab-guia-dec2"), F, { semente: 8, gera: SIM.abGeraConta.dec({ op: "-" }) });
    e = document.getElementById("lab-virg"); e.outerHTML = F.lab("Onde fica a vírgula do produto?", "lab-virg"); SIM.ablVirgula(document.getElementById("lab-virg"), F);
  },
});
