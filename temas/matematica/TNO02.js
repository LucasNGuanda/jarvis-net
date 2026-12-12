/* Matemática TNO02 · Pequeno Teorema de Fermat (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos com potenciação modular direta (python3 tools/matematica/confere-olim.py):
   P1: 2^100 mod 11 = 1. P2: 3^50 mod 7 = 2. P3: 2^2024 mod 19 = 9. P4: inverso de 3 módulo 11 é 3^9 (= 4). P5: 1^6 + … + 7^6 mod 7 = 6. P8: 3^(4^5) mod 11 = 4.
   P9: filas de 7 contas com 3 cores, por rotação: (3^7 − 3)/7 + 3 = 315 classes (contadas uma a uma). P10: 2^340 mod 341 = 1 e 341 = 11 · 31. P11: primos p com p | 29^p + 1: só 2, 3, 5 (testados os primos até 3000).
   P13: 5^(5^5) mod 23 = 5. P15: 2^1000 mod 77 = 23. Exemplos: 3^100 mod 7 = 4; 7^222 mod 11 = 5; n^5 − n múltiplo de 30 (n de −200 a 200).
   Demonstrações testadas em massa: o teorema para todos os primos até 200; rearranjo dos restos; n^7 − n múltiplo de 42; repunits; p | a^p − b^p ⇒ p² | a^p − b^p; a^((p−1)/2) ≡ ±1; chefão (primos 4k + 3 e somas de dois quadrados).
   Laboratórios (tests/ol/TNO02.js): potências refeitas com inteiros grandes para todo m até 40; classes de rotação conferidas pela fórmula de contagem por simetria. */
F.registrar("matematica/TNO02", {
  retoma: ["TNO01", "TN03", "DM04"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO02", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Reduzir um expoente, reduzir outro e provar uma divisibilidade", casos: [
      { nome: "O resto de uma potência enorme", gerar: () => ({
        enun: R`<p>Qual é o resto de $3^{100}$ na divisão por $7$?</p>`,
        fig: L(["3⁶ ≡ 1 (mod 7)", "100 = 6 · 16 + 4"]),
        passos: [R`<p>(i) <b>Fermat:</b> $7$ é primo e não divide $3$, logo $3^{6} \equiv 1 \pmod{7}$.</p>`,
          R`<p>(ii) <b>Divida o expoente por $6$</b> (e não por $7$): $100 = 6 \cdot 16 + 4$.</p>`,
          R`<p>(iii) <b>Separe:</b> $3^{100} = (3^{6})^{16} \cdot 3^{4} \equiv 3^{4} \pmod{7}$.</p>`,
          R`<p>(iv) <b>Termine à mão:</b> $3^{4} = 81 = 77 + 4$.</p>`],
        resp: R`o resto é $4$.` }) },
      { nome: "Outro módulo, mesmo roteiro", gerar: () => ({
        enun: R`<p>Qual é o resto de $7^{222}$ na divisão por $11$?</p>`,
        fig: L(["7¹⁰ ≡ 1 (mod 11)", "222 = 10 · 22 + 2"]),
        passos: [R`<p>(i) <b>Fermat:</b> $7^{10} \equiv 1 \pmod{11}$.</p>`,
          R`<p>(ii) <b>Expoente módulo $10$:</b> $222 = 10 \cdot 22 + 2$.</p>`,
          R`<p>(iii) <b>Conta final:</b> $7^{222} \equiv 7^{2} = 49 = 44 + 5$.</p>`],
        resp: R`o resto é $5$.` }) },
      { nome: "Um polinômio sempre múltiplo de 30", gerar: () => ({
        enun: R`<p>Prove que $n^5 - n$ é múltiplo de $30$ para todo inteiro $n$.</p>`,
        fig: M.tabela(["n", "n⁵ − n"], [[2, 30], [3, 240], [4, 1020], [5, 3120]], D, { w: 80 }),
        passos: [R`<p>(i) <b>Teste:</b> $30$, $240$, $1020$, $3120$: todos múltiplos de $30$.</p>`,
          R`<p>(ii) <b>Separe os primos:</b> $30 = 2 \cdot 3 \cdot 5$. Basta mostrar que $2$, $3$ e $5$ dividem $n^5 - n$.</p>`,
          R`<p>(iii) <b>O $5$:</b> é o próprio teorema, na forma $n^{5} \equiv n \pmod{5}$, que vale para todo $n$.</p>`,
          R`<p>(iv) <b>O $2$ e o $3$:</b> fatore $n^5 - n = (n - 1)\,n\,(n + 1)(n^2 + 1)$. Entre três inteiros consecutivos há um par e um múltiplo de $3$.</p>`],
        resp: R`$2$, $3$ e $5$ dividem $n^5 - n$; como são primos entre si, $30$ divide. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Qual é o resto de $2^{100}$ na divisão por $11$?</p>`,
        fig: L(["2¹⁰ ≡ ? (mod 11)", "100 = 10 · 10"]), num: 1,
        d1: `11 é primo: quanto vale 2 elevado a 10, módulo 11?`, d2: `2¹⁰ ≡ 1, e 100 é múltiplo de 10.`,
        resp: `1.`, sol: R`<p>Por Fermat, $2^{10} \equiv 1 \pmod{11}$. Então $2^{100} = (2^{10})^{10} \equiv 1$. O resto é $1$.</p>` }),
      P(2, "Físico", { enun: R`<p>Qual é o resto de $3^{50}$ na divisão por $7$?</p>`,
        fig: L(["3⁶ ≡ 1 (mod 7)", "50 = 6 · 8 + 2"]), num: 2,
        d1: `Reduza o expoente módulo 6.`, d2: `50 = 48 + 2. Sobra 3² = 9.`,
        resp: `2.`, sol: R`<p>Como $3^{6} \equiv 1 \pmod{7}$ e $50 = 6 \cdot 8 + 2$, temos $3^{50} \equiv 3^{2} = 9 \equiv 2$. O resto é $2$.</p>` }),
      P(3, "Físico", { enun: R`<p>Qual é o resto de $2^{2024}$ na divisão por $19$?</p>`,
        fig: L(["2¹⁸ ≡ 1 (mod 19)", "2024 = 18 · 112 + ?"]), num: 9,
        d1: `Divida 2024 por 18.`, d2: `2024 = 2016 + 8. Falta calcular 2⁸ = 256 módulo 19.`,
        resp: `9.`, sol: R`<p>Por Fermat, $2^{18} \equiv 1 \pmod{19}$, e $2024 = 18 \cdot 112 + 8$. Logo $2^{2024} \equiv 2^{8} = 256$, e $256 - 247 = 9$ (pois $247$ é múltiplo de $19$). O resto é $9$.</p>` }),
      P(4, "Físico", { enun: R`<p>Pelo teorema de Fermat, qual das potências abaixo é o <b>inverso</b> de $3$ módulo $11$?</p>`,
        fig: L(["3 · ? ≡ 1 (mod 11)", "3¹⁰ ≡ 1 (mod 11)"]),
        alts: [R`$3^{9}$`, R`$3^{10}$`, R`$3^{11}$`, R`$3^{5}$`, R`$3^{8}$`], certa: "A",
        d1: `Escreva 3¹⁰ como 3 vezes alguma coisa.`, d2: `3 · 3⁹ = 3¹⁰ ≡ 1.`,
        resp: `A.`, sol: R`<p>$3 \cdot 3^{9} = 3^{10} \equiv 1 \pmod{11}$: o inverso de $3$ é $3^{9}$. Em geral, o inverso de $a$ módulo um primo $p$ é $a^{p-2}$. (Conferindo: $3^{9} \equiv 4$ e $3 \cdot 4 = 12$.)</p>` }),
      P(5, "Físico", { enun: R`<p>Qual é o resto de $1^{6} + 2^{6} + 3^{6} + 4^{6} + 5^{6} + 6^{6} + 7^{6}$ na divisão por $7$?</p>`,
        fig: L(["1⁶ + 2⁶ + … + 7⁶", "módulo 7"]), num: 6,
        d1: `Use o teorema em cada parcela, menos em uma.`, d2: `Para a de 1 a 6, a⁶ ≡ 1. E 7⁶ ≡ 0.`,
        resp: `6.`, sol: R`<p>Para $a = 1, 2, \dots, 6$, Fermat dá $a^{6} \equiv 1 \pmod{7}$; já $7^{6} \equiv 0$. A soma é congruente a $6 \cdot 1 + 0 = 6$.</p>` }),
      P(6, "Físico", { enun: R`<p>Qual dos números abaixo é múltiplo de $7$ para <b>todo</b> inteiro $n$?</p>`,
        fig: L(["vale para todo n,", "inclusive os múltiplos de 7"]),
        alts: [R`$n^{6} - 1$`, R`$n^{7} - n$`, R`$n^{7} - 1$`, R`$n^{6} - n$`, R`$n^{7} + n$`], certa: "B",
        d1: `O teorema tem duas formas. Qual delas vale sem exigir que 7 não divida n?`, d2: `Teste n = 7 na alternativa A, e n = 2 nas outras.`,
        resp: `B.`, sol: R`<p>A forma $n^{7} \equiv n \pmod{7}$ vale para todo $n$. A forma $n^{6} \equiv 1$ exige que $7$ não divida $n$: com $n = 7$, $n^6 - 1$ não é múltiplo de $7$. As outras falham em $n = 2$: $127$, $62$ e $130$ não são múltiplos de $7$.</p>` }),
      P(7, "Físico", { enun: R`<p>Prove que $n^{7} - n$ é múltiplo de $42$ para todo inteiro $n$.</p>`,
        fig: L(["42 = 2 · 3 · 7", "n⁷ − n = n(n⁶ − 1)"]),
        d1: `Mostre separadamente que 2, 3 e 7 dividem.`, d2: `7: Fermat. 3: n⁷ − n = n(n² − 1)(n⁴ + n² + 1), e n(n² − 1) é produto de três consecutivos. 2: idem.`,
        resp: `demonstração abaixo.`, sol: R`<p>Por Fermat, $7$ divide $n^7 - n$. Além disso $n^7 - n = n(n^6 - 1) = (n - 1)\,n\,(n + 1)(n^4 + n^2 + 1)$, e o produto de três inteiros consecutivos é múltiplo de $2$ e de $3$. Como $2$, $3$ e $7$ são primos entre si dois a dois, o produto $42$ divide $n^7 - n$. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Qual é o resto de $3^{\,4^{5}}$ (três elevado a $4^5$) na divisão por $11$?</p>`,
        fig: L(["expoente: 4⁵ = 1024", "3¹⁰ ≡ 1 (mod 11)"]), num: 4,
        d1: `O expoente é reduzido módulo 10, não módulo 11.`, d2: `1024 termina em 4: 1024 ≡ 4 (mod 10). Sobra 3⁴ = 81.`,
        resp: `4.`, sol: R`<p>Como $3^{10} \equiv 1 \pmod{11}$, só importa o expoente módulo $10$: $4^5 = 1024 \equiv 4$. Então $3^{1024} \equiv 3^{4} = 81 = 77 + 4$. O resto é $4$.</p>` }),
      P(9, "Físico", { enun: R`<p>Com contas de $3$ cores, montam-se filas de $7$ contas. Duas filas são consideradas <b>iguais</b> quando uma é a outra girada (a primeira conta vai para o fim, uma ou mais vezes). Quantas filas diferentes existem?</p>`,
        fig: L(["3⁷ = 2187 filas", "3 de uma cor só", "as outras: grupos de 7"]), num: 315,
        d1: `As filas de uma cor só ficam sozinhas na sua classe. E as outras?`, d2: `Como 7 é primo, cada uma das outras 2184 filas está numa classe de exatamente 7 filas.`,
        resp: `315.`, sol: R`<p>As $3$ filas de uma cor só formam classes de tamanho $1$. Como $7$ é primo, as outras $3^7 - 3 = 2184$ filas ficam em classes de tamanho $7$: são $2184 \div 7 = 312$ classes. Total: $312 + 3 = 315$. (Que $7$ divide $3^7 - 3$ é o teorema de Fermat.)</p>` }),
      P(10, "Físico", { enun: R`<p>(Clássico.) Vale que $2^{340} \equiv 1 \pmod{341}$, e no entanto $341 = 11 \cdot 31$. O que esse exemplo mostra?</p>`,
        fig: L(["2³⁴⁰ ≡ 1 (mod 341)", "341 = 11 · 31"]),
        alts: [`Que o teorema de Fermat é falso para o primo 341.`, `Que 341 é primo, apesar da fatoração.`, `Que o teorema só vale para a base 2.`, `Que a recíproca do teorema é falsa: valer a congruência não garante que o módulo seja primo.`, `Que o teorema falha quando o expoente é par.`], certa: "D",
        d1: `O teorema diz: SE p é primo, ENTÃO a congruência vale. O que o exemplo tem de diferente?`, d2: `Aqui a congruência vale e o módulo não é primo: é a recíproca que está em jogo.`,
        resp: `D.`, sol: R`<p>O teorema afirma "primo $\Rightarrow$ congruência". O exemplo mostra um número <b>composto</b> que satisfaz a congruência na base $2$: a recíproca, "congruência $\Rightarrow$ primo", é falsa. (Por que vale: $2^{10} = 1024 = 3 \cdot 341 + 1$, logo $2^{340} = (2^{10})^{34} \equiv 1$.)</p>` }),
      P(11, "Máximo", { enun: R`<p>Para quantos números primos $p$ o número $29^{p} + 1$ é múltiplo de $p$?</p>`,
        fig: L(["p divide 29ᵖ + 1", "29ᵖ ≡ ? (mod p)"]), num: 3,
        d1: `Use a forma do teorema que vale para todo inteiro: 29ᵖ ≡ 29 (mod p).`, d2: `Então 29ᵖ + 1 ≡ 30 (mod p): p divide 29ᵖ + 1 exatamente quando p divide 30.`,
        resp: `3.`, sol: R`<p>Para todo primo $p$, $29^{p} \equiv 29 \pmod{p}$; logo $29^{p} + 1 \equiv 30$. Assim $p$ divide $29^{p} + 1$ exatamente quando $p$ divide $30$: $p = 2$, $3$ ou $5$. São $3$ primos.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo maior que $5$. Prove que o número $11\dots1$, escrito com $p - 1$ algarismos $1$, é múltiplo de $p$.</p>`,
        fig: M.tabela(["p", "p − 1 uns", "divisão"], [[7, "111111", "7 · 15873"]], D, { w: 110 }),
        d1: `Multiplique o número por 9: o que aparece?`, d2: R`$9 \cdot 11\dots1 = 99\dots9 = 10^{p-1} - 1$. Use Fermat com a base $10$.`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $N$ o número. Então $9N = 10^{p-1} - 1$. Como $p$ é primo e não divide $10$ (pois $p \ne 2, 5$), Fermat dá $10^{p-1} \equiv 1 \pmod{p}$: $p$ divide $9N$. Como $p \ne 3$, $p$ não divide $9$; sendo primo, divide $N$. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Qual é o resto de $5^{\,5^{5}}$ (cinco elevado a $5^5$) na divisão por $23$?</p>`,
        fig: L(["expoente: 5⁵ = 3125", "5²² ≡ 1 (mod 23)"]), num: 5,
        d1: `Reduza o expoente módulo 22.`, d2: `3125 = 22 · 142 + 1.`,
        resp: `5.`, sol: R`<p>Como $5^{22} \equiv 1 \pmod{23}$, importa o expoente módulo $22$: $3125 = 22 \cdot 142 + 1$. Logo $5^{3125} \equiv 5^{1} = 5$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Sejam $p$ um primo e $a$, $b$ inteiros. Prove que, se $p$ divide $a^{p} - b^{p}$, então $p^{2}$ divide $a^{p} - b^{p}$.</p>`,
        fig: M.tabela(["a, b, p", "aᵖ − bᵖ"], [["5, 2, 3", "117 = 9 · (12 + 1)"], ["8, 3, 5", "32525 = 25 · 1301"]], D, { w: 150 }),
        d1: `Use Fermat nos dois: o que a hipótese diz sobre a − b?`, d2: R`$a \equiv b \pmod{p}$. Agora fatore $a^{p} - b^{p} = (a - b)(a^{p-1} + a^{p-2}b + \dots + b^{p-1})$ e olhe o segundo fator módulo $p$.`,
        resp: `demonstração abaixo.`, sol: R`<p>Por Fermat, $a^{p} \equiv a$ e $b^{p} \equiv b \pmod{p}$; a hipótese dá $a \equiv b \pmod{p}$, isto é, $p$ divide $a - b$. Fatore: $a^{p} - b^{p} = (a - b)\,S$, com $S = a^{p-1} + a^{p-2}b + \dots + b^{p-1}$ ($p$ parcelas). Como $b \equiv a$, cada parcela é congruente a $a^{p-1}$, e $S \equiv p\,a^{p-1} \equiv 0 \pmod{p}$. Os dois fatores são múltiplos de $p$: o produto é múltiplo de $p^{2}$. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Qual é o resto de $2^{1000}$ na divisão por $77$?</p>`,
        fig: L(["77 = 7 · 11", "2⁶ ≡ 1 (mod 7)", "2¹⁰ ≡ 1 (mod 11)"]), num: 23,
        d1: `77 não é primo: ache o resto por 7 e o resto por 11, separadamente.`, d2: `Por 7: 1000 = 6 · 166 + 4, resto de 2⁴ = 16, que é 2. Por 11: 1000 é múltiplo de 10, resto 1. Junte com o teorema chinês.`,
        resp: `23.`, sol: R`<p>Módulo $7$: $1000 = 6 \cdot 166 + 4$, e $2^{4} = 16 \equiv 2$. Módulo $11$: $1000 = 10 \cdot 100$, e $2^{1000} \equiv 1$. Procuro $x$ com resto $2$ por $7$ e resto $1$ por $11$: entre $1, 12, 23, \dots$, o $23 = 21 + 2$ serve. Pelo teorema chinês (${F.ret("matematica/TNO01")}), o resto por $77$ é $23$.</p>` }),
      P(16, "Máximo", { enun: R`<p>Seja $p$ um primo ímpar e $a$ um inteiro não divisível por $p$. Prove que $a^{(p-1)/2}$ é congruente a $1$ ou a $-1$ módulo $p$.</p>`,
        fig: M.tabela(["a", "a³ mod 7"], [[2, 1], [3, 6], [4, 1], [5, 6], [6, 6]], D, { w: 80 }),
        d1: `Chame x = a elevado a (p − 1)/2 e eleve ao quadrado.`, d2: `x² ≡ 1 (mod p). Módulo um primo, isso só tem duas soluções (TNO01, problema 16).`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $x = a^{(p-1)/2}$. Então $x^{2} = a^{p-1} \equiv 1 \pmod{p}$, por Fermat. Assim $p$ divide $(x - 1)(x + 1)$ e, sendo primo, divide um dos fatores: $x \equiv 1$ ou $x \equiv -1$. $\blacksquare$ (Na tabela, com $p = 7$: os valores são $1$ e $6 \equiv -1$.)</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Os primos 4k + 3 e as somas de dois quadrados",
      enun: R`<p>(Clássico.) Seja $p$ um primo da forma $4k + 3$.</p><p>(a) Prove que, se $p$ divide $a^{2} + b^{2}$, então $p$ divide $a$ e $p$ divide $b$.</p><p>(b) Conclua que nenhum número da forma $n^{2} + 1$ tem divisor primo da forma $4k + 3$.</p>`,
      fig: M.tabela(["n", "n² + 1", "fatores primos"], [[2, 5, "5"], [3, 10, "2 · 5"], [4, 17, "17"], [5, 26, "2 · (12 + 1)"], [8, 65, "5 · (12 + 1)"]], D, { w: 110 }),
      dicas: [`Suponha que p não divide a. Então a tem inverso módulo p; multiplique a congruência a² + b² ≡ 0 pelo quadrado desse inverso para chegar a c² ≡ −1 (mod p).`, R`Eleve $c^{2} \equiv -1$ ao expoente $\dfrac{p - 1}{2} = 2k + 1$, que é ímpar, e compare com Fermat.`],
      sol: R`<p>(a) Suponha que $p$ não divide $a$, e seja $a'$ o inverso de $a$ módulo $p$. De $a^{2} + b^{2} \equiv 0$ vem $(b a')^{2} \equiv -1 \pmod{p}$. Chame $c = b a'$ e eleve a $\dfrac{p-1}{2} = 2k + 1$: $c^{\,p-1} \equiv (-1)^{2k+1} = -1$. Mas $p$ não divide $c$ (senão $c^2 \equiv 0$), e Fermat dá $c^{\,p-1} \equiv 1$. Teríamos $1 \equiv -1 \pmod{p}$, isto é, $p$ divide $2$: absurdo, pois $p \ge 3$. Logo $p$ divide $a$, e então divide $b^{2}$ e $b$. $\blacksquare$</p><p>(b) Se um primo $p = 4k + 3$ dividisse $n^{2} + 1 = n^{2} + 1^{2}$, por (a) dividiria $1$. Impossível. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">Quanto sobra na divisão de 3¹⁰⁰ por 7?</div><p>O número $3^{100}$ tem $48$ algarismos, e ninguém vai escrevê-lo. Não precisa: quando o módulo é <b>primo</b>, as potências de qualquer base voltam a $1$ num expoente conhecido de antemão. Esse fato, o pequeno teorema de Fermat, é provavelmente o teorema mais usado da teoria dos números de olimpíada.</p></div>${F.chute({ q: "Sem calcular: qual é o resto de 2¹⁰ na divisão por 11?", ops: ["0", "1", "2", "10"], certa: 1, exp: "11 é primo e não divide 2; o teorema garante que 2 elevado a 11 − 1 deixa resto 1. De fato, 1024 = 93 · 11 + 1." })}`),
      F.secao("laboratorio", "Laboratório: potências módulo m", R`<p>Deixe $m$ num primo e mude a base; depois ponha $m$ num número composto. Olhe sempre a última casa.</p><div id="lab-fermat"></div>`),
      F.secao("teorema", "O teorema", R`${F.demo("Com números primeiro: p = 5 e p = 7", R`<p>Módulo $5$: $2^{4} = 16$, $3^{4} = 81$, $4^{4} = 256$: todos terminam em $1$ ou $6$, isto é, deixam resto $1$. Módulo $7$: $2^{6} = 64 = 63 + 1$, $3^{6} = 729 = 728 + 1$, $5^{6} = 15625 = 15624 + 1$ ($15624 = 7 \cdot 2232$).</p>`)}
        ${F.caixa("ideia", R`<p>Seja $p$ um número <b>primo</b>.</p><p><b>Forma 1:</b> se $p$ não divide $a$, então $a^{p-1} \equiv 1 \pmod{p}$.</p><p><b>Forma 2:</b> para todo inteiro $a$, $a^{p} \equiv a \pmod{p}$.</p>`, "Enunciado")}
        ${F.formula(R`p \text{ primo},\; p \nmid a \;\Longrightarrow\; a^{p-1} \equiv 1 \pmod{p}`, "pequeno teorema de Fermat")}
        ${F.demo("Em geral: a prova do rearranjo", R`<p>Com $p = 7$ e $a = 3$: os números $3, 6, 9, 12, 15, 18$ deixam restos $3, 6, 2, 5, 1, 4$, que são $1, 2, \dots, 6$ em outra ordem. Em geral, se $p$ não divide $a$, os números $a, 2a, \dots, (p-1)a$ deixam restos todos diferentes e não nulos (${F.ret("matematica/TNO01")}): são $1, 2, \dots, p - 1$ em alguma ordem. Multiplicando tudo: $a^{p-1} \cdot (p-1)! \equiv (p-1)! \pmod{p}$. Como $p$ não divide $(p-1)!$, pode-se cancelar: $a^{p-1} \equiv 1$. $\blacksquare$ A forma 2 sai multiplicando por $a$; e, quando $p$ divide $a$, os dois lados são $0$.</p>`)}
        ${F.caixa("pegadinha", R`<p><b>O expoente se reduz módulo $p - 1$, não módulo $p$.</b> Para $3^{100}$ módulo $7$, divide-se $100$ por $6$.</p><p><b>O módulo tem de ser primo.</b> Módulo $8$, $3^{7} = 2187$ deixa resto $3$, não $1$. (Para módulos compostos existe outro expoente: é o teorema de Euler, no tema seguinte.)</p><p><b>A forma 1 exige que $p$ não divida $a$.</b> $7^{6}$ deixa resto $0$ por $7$.</p>`, "Pegadinha")}`),
      F.secao("colares", "Outra prova: contando colares", R`<p>A forma 2 diz que $p$ divide $a^{p} - a$. Dá para <b>ver</b> isso contando (${F.ret("matematica/DM04")}): faça filas de $p$ contas com $a$ cores e junte numa classe as filas que são giros umas das outras.</p><div id="lab-colar"></div>
        ${F.demo("Com números primeiro: n = 3, 4, 5", R`<p>$n = 3$ contas, $2$ cores: $8$ filas; $2$ de uma cor só e as outras $6$ em $2$ classes de $3$. $n = 5$: $32$ filas; $2$ de uma cor só e $30$ em $6$ classes de $5$. Mas $n = 4$ (que não é primo): $16$ filas; $2$ de uma cor só, a classe $\{0101, 1010\}$ de tamanho $2$, e $12$ em $3$ classes de $4$. O tamanho intermediário só aparece porque $4$ tem o divisor $2$.</p>`)}
        ${F.demo("Em geral", R`<p>Girar uma fila $p$ vezes devolve a fila; então o tamanho de cada classe é um divisor de $p$ (é o menor número de giros que devolve a fila). Sendo $p$ primo, o tamanho é $1$ ou $p$. Tamanho $1$ quer dizer "girar uma casa não muda nada": todas as contas da mesma cor, $a$ filas. As outras $a^{p} - a$ filas dividem-se em classes de $p$. Logo $p$ divide $a^{p} - a$. $\blacksquare$</p>`)}`),
      F.secao("usos", "Para que serve", R`<p><b>1. Reduzir expoentes.</b> Módulo $p$, o expoente pode ser trocado pelo seu resto na divisão por $p - 1$.</p>
        ${F.formula(R`a^{n} \equiv a^{\,n \bmod (p-1)} \pmod{p} \qquad (p \nmid a)`, "redução do expoente")}
        <p><b>2. Calcular inversos.</b> Como $a \cdot a^{p-2} = a^{p-1} \equiv 1$, o inverso de $a$ módulo $p$ é $a^{p-2}$.</p>
        <p><b>3. Provar que um número não é primo.</b> Se $a^{n-1}$ não deixa resto $1$ por $n$ (com $a$ sem fator comum com $n$), então $n$ é composto, e isso sem exibir divisor nenhum. O contrário não vale: há compostos que passam no teste para alguma base.</p>
        ${F.caixa("fisico", R`<p>Sempre que aparecer uma potência com expoente grande e um módulo primo, escreva logo a linha "$a^{p-1} \equiv 1$" e divida o expoente por $p - 1$. Se o módulo for composto, quebre nos fatores primos, resolva em cada um e junte pelo teorema chinês.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>O teorema aparece em três disfarces: (1) "ache o resto de" uma potência ou torre de potências; (2) "prove que $n^{k} - n$ é múltiplo de…", em que se trata cada primo em separado; (3) problemas com "$p$ divide $a^{p} \pm$ alguma coisa", em que a forma 2 troca $a^{p}$ por $a$ e o problema desaba. A manobra do chefão, elevar uma congruência a $(p-1)/2$, é a porta de entrada para saber quais números são quadrados módulo $p$.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Na universidade, o teorema é um caso do teorema de Lagrange: num grupo finito com $N$ elementos, todo elemento elevado a $N$ dá a identidade. Aqui o grupo são os restos não nulos módulo $p$, com a multiplicação, e $N = p - 1$. O item 3 acima é a ideia dos testes de primalidade usados em computadores, que testam muitas bases e uma condição mais forte que a de Fermat.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Teorema:</b> $p$ primo, $p$ não divide $a$: $a^{p-1} \equiv 1 \pmod{p}$. Para todo $a$: $a^{p} \equiv a$.</li><li><b>Expoente:</b> reduz-se módulo $p - 1$.</li><li><b>Inverso de $a$:</b> $a^{p-2}$.</li><li><b>Módulo composto:</b> o teorema não vale; quebre em primos e use o teorema chinês.</li><li><b>Recíproca:</b> falsa ($341$ passa na base $2$).</li><li><b>Duas provas:</b> rearranjo dos restos; contagem de colares.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-fermat"); e.outerHTML = F.lab("Potências módulo m: o que acontece no expoente m − 1", "lab-fermat"); SIM.olFermat(document.getElementById("lab-fermat"), F);
    e = document.getElementById("lab-colar"); e.outerHTML = F.lab("Colares: as filas de contas agrupadas por rotação", "lab-colar"); SIM.olColar(document.getElementById("lab-colar"), F);
  },
});
