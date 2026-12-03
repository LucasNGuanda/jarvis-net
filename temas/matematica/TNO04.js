/* Matemática TNO04 · Teorema de Wilson (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos com o fatorial calculado por extenso (python3 tools/matematica/confere-olim.py):
   P1: 10! mod 11 = 10. P2: 9! mod 11 = 1. P3: 14! mod 17 = 8. P4: 11! mod 12 = 0. P5: 2 · 16! mod 17 = 15. P8: 20! mod 23 = 11. P9: 7 · 8 = 56 ≡ 1 (mod 11). P10: (5!)² mod 11 = 1.
   P11: (8!)² mod 17 = 16. P13: os n de 2 a 50 com n | (n − 1)! + 1 são os 15 primos. P15: 18! mod 437 = 436 (437 = 19 · 23).
   Exemplos: 28! mod 31 = 15; 2 · 26! mod 29 = 28; ((p − 1)/2)!² ≡ (−1)^((p+1)/2) (primos até 200). 6! + 1 = 721 = 7 · 103.
   Demonstrações testadas em massa: Wilson e a recíproca (n até 400); (n − 1)! ≡ 0 para composto n > 4; x² ≡ −1 com x = ((p − 1)/2)! para p = 4k + 1; produto dos ímpares ao quadrado; (p − 1)! ≡ p − 1 módulo p(p − 1)/2; chefão: (k − 1)!(p − k)! ≡ (−1)^k e C(p − 1, k) ≡ (−1)^k.
   Laboratórios (tests/ol/TNO04.js): pares de inversos e restos refeitos com inteiros grandes para todo n até 31 e até 40. */
F.registrar("matematica/TNO04", {
  retoma: ["TNO02", "TNO01", "TN03"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO04", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Descer do fatorial de Wilson, e uma identidade com meio fatorial", casos: [
      { nome: "Dois degraus abaixo de (p − 1)!", gerar: () => ({
        enun: R`<p>Qual é o resto de $28!$ na divisão por $31$?</p>`,
        fig: L(["30! ≡ −1 (mod 31)", "30! = 30 · 29 · 28!"]),
        passos: [R`<p>(i) <b>Wilson:</b> $31$ é primo, logo $30! \equiv -1 \pmod{31}$.</p>`,
          R`<p>(ii) <b>Desça:</b> $30! = 30 \cdot 29 \cdot 28!$, e módulo $31$ os dois primeiros fatores são $-1$ e $-2$, com produto $2$.</p>`,
          R`<p>(iii) <b>Equação:</b> $2 \cdot 28! \equiv -1 \equiv 30 \pmod{31}$. Como $2$ tem inverso, pode-se dividir: $28! \equiv 15$.</p>`,
          R`<p>(iv) <b>Confira:</b> $2 \cdot 15 = 30$. ✓</p>`],
        resp: R`o resto é $15$.` }) },
      { nome: "Quando o fator já vem pronto", gerar: () => ({
        enun: R`<p>Qual é o resto de $2 \cdot 26!$ na divisão por $29$?</p>`,
        fig: L(["28! ≡ −1 (mod 29)", "28! = 28 · 27 · 26!"]),
        passos: [R`<p>(i) <b>Wilson:</b> $28! \equiv -1 \pmod{29}$.</p>`,
          R`<p>(ii) <b>Desça:</b> $28 \cdot 27 \equiv (-1)(-2) = 2$. Então $28! \equiv 2 \cdot 26!$.</p>`,
          R`<p>(iii) <b>Leia:</b> o número pedido é o próprio $28!$ módulo $29$: $-1$, isto é, $28$.</p>`],
        resp: R`o resto é $28$.` }) },
      { nome: "O quadrado de meio fatorial", gerar: () => ({
        enun: R`<p>Seja $p$ um primo ímpar e $m = \dfrac{p - 1}{2}$. Prove que $(m!)^{2} \equiv (-1)^{m + 1} \pmod{p}$.</p>`,
        fig: M.tabela(["p", "m!", "(m!)² mod p"], [[5, 2, "4 ≡ −1"], [7, 6, "36 ≡ +1"], [11, 120, "+1"]], D, { w: 90 }),
        passos: [R`<p>(i) <b>Parta ao meio:</b> $(p - 1)! = (1 \cdot 2 \cdots m) \cdot \big((m + 1) \cdots (p - 1)\big)$.</p>`,
          R`<p>(ii) <b>Espelhe a segunda metade:</b> $p - k \equiv -k$. Os fatores $p - 1, p - 2, \dots, p - m$ são congruentes a $-1, -2, \dots, -m$, com produto $(-1)^{m}\, m!$.</p>`,
          R`<p>(iii) <b>Wilson:</b> $-1 \equiv (p - 1)! \equiv (-1)^{m} (m!)^{2}$.</p>`,
          R`<p>(iv) <b>Isole:</b> multiplicando por $(-1)^{m}$: $(m!)^{2} \equiv (-1)^{m + 1}$.</p>`],
        resp: R`$(m!)^{2} \equiv (-1)^{m+1} \pmod{p}$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Qual é o resto de $10!$ na divisão por $11$?</p>`, fig: L(["11 é primo", "10! ≡ ? (mod 11)"]), num: 10,
        d1: `É o teorema de Wilson, direto.`, d2: `(p − 1)! ≡ −1. E −1 corresponde a que resto?`,
        resp: `10.`, sol: R`<p>Por Wilson, $10! \equiv -1 \pmod{11}$, e o resto correspondente a $-1$ é $10$.</p>` }),
      P(2, "Físico", { enun: R`<p>Qual é o resto de $9!$ na divisão por $11$?</p>`, fig: L(["10! = 10 · 9!", "10 ≡ −1 (mod 11)"]), num: 1,
        d1: `Escreva 10! = 10 · 9!.`, d2: `−1 ≡ (−1) · 9!.`,
        resp: `1.`, sol: R`<p>De $10! = 10 \cdot 9!$ e $10 \equiv -1$: $-1 \equiv -9! \pmod{11}$, logo $9! \equiv 1$. Em geral, $(p - 2)! \equiv 1 \pmod{p}$.</p>` }),
      P(3, "Físico", { enun: R`<p>Qual é o resto de $14!$ na divisão por $17$?</p>`, fig: L(["16! ≡ −1 (mod 17)", "16! = 16 · 15 · 14!"]), num: 8,
        d1: `16 ≡ −1 e 15 ≡ −2.`, d2: `2 · 14! ≡ −1 ≡ 16 (mod 17).`,
        resp: `8.`, sol: R`<p>Wilson: $16! \equiv -1 \pmod{17}$. Como $16 \cdot 15 \equiv (-1)(-2) = 2$, temos $2 \cdot 14! \equiv -1 \equiv 16$, e $14! \equiv 8$.</p>` }),
      P(4, "Físico", { enun: R`<p>Qual é o resto de $11!$ na divisão por $12$?</p>`, fig: L(["12 = 3 · 4", "11! = 1 · 2 · 3 · 4 · …"]),
        alts: ["11", "1", "6", "0", "2"], certa: "D",
        d1: `12 não é primo: Wilson não se aplica. Olhe os fatores do fatorial.`, d2: `O 3 e o 4 aparecem como fatores separados de 11!.`,
        resp: `D.`, sol: R`<p>Como $3$ e $4$ são fatores distintos de $11!$, o produto $12$ divide $11!$: o resto é $0$. O resto $11$ (isto é, $-1$) só aparece quando o módulo é primo.</p>` }),
      P(5, "Físico", { enun: R`<p>Qual é o resto de $2 \cdot 16!$ na divisão por $17$?</p>`, fig: L(["16! ≡ −1 (mod 17)", "2 · (−1) = ?"]), num: 15,
        d1: `Wilson dá 16!.`, d2: `2 · (−1) = −2. Que resto é esse?`,
        resp: `15.`, sol: R`<p>Por Wilson, $16! \equiv -1$; então $2 \cdot 16! \equiv -2 \equiv 15 \pmod{17}$.</p>` }),
      P(6, "Físico", { enun: R`<p>Um inteiro $n \gt 1$ satisfaz $(n - 1)! \equiv -1 \pmod{n}$. O que se pode concluir?</p>`, fig: L(["(n − 1)! ≡ −1 (mod n)", "n = ?"]),
        alts: [`Nada: há compostos que também satisfazem, como acontece com Fermat.`, `Que n é ímpar.`, `Que n é composto.`, `Que n é par.`, `Que n é primo.`], certa: "E",
        d1: `No teorema de Wilson, vale a volta?`, d2: `Se n tem um divisor d com 1 < d < n, esse d é um dos fatores de (n − 1)!.`,
        resp: `E.`, sol: R`<p>Se $n$ fosse composto, teria um divisor $d$ com $1 \lt d \lt n$, que aparece em $(n - 1)!$; então $d$ dividiria $(n - 1)!$ e também $(n - 1)! + 1$, logo dividiria $1$. Absurdo: $n$ é primo. Diferentemente de Fermat, em Wilson a recíproca <b>vale</b>. ("Ímpar" não se conclui: $n = 2$ satisfaz.)</p>` }),
      P(7, "Físico", { enun: R`<p>(Clássico.) Prove que, se $n \gt 4$ é composto, então $n$ divide $(n - 1)!$.</p>`, fig: M.tabela(["n", "(n − 1)! mod n"], [[4, 2], [6, 0], [8, 0], [9, 0], [10, 0]], D, { w: 60 }),
        d1: `Escreva n = a · b com 1 < a ≤ b < n. Se a ≠ b, acabou. Por quê?`, d2: `Se a = b, então n = a² com a ≥ 3: os fatores a e 2a são diferentes e menores que n.`,
        resp: `demonstração abaixo.`, sol: R`<p>Escreva $n = ab$ com $1 \lt a \le b \lt n$. Se $a \ne b$, os dois são fatores distintos de $(n - 1)!$, e $ab = n$ divide o fatorial. Se $a = b$, então $n = a^{2}$ e, como $n \gt 4$, $a \ge 3$; daí $2a \lt a^{2} = n$, e os fatores distintos $a$ e $2a$ aparecem em $(n - 1)!$, cujo produto $2a^{2}$ é múltiplo de $n$. $\blacksquare$ (Para $n = 4$ falha: $3! = 6$.)</p>` }),
      P(8, "Físico", { enun: R`<p>Qual é o resto de $20!$ na divisão por $23$?</p>`, fig: L(["22! ≡ −1 (mod 23)", "22! = 22 · 21 · 20!"]), num: 11,
        d1: `22 · 21 ≡ (−1)(−2).`, d2: `2 · 20! ≡ −1 ≡ 22 (mod 23).`,
        resp: `11.`, sol: R`<p>Wilson: $22! \equiv -1 \pmod{23}$; $22 \cdot 21 \equiv 2$; logo $2 \cdot 20! \equiv 22$ e $20! \equiv 11$.</p>` }),
      P(9, "Físico", { enun: R`<p>Na prova do teorema de Wilson para $p = 11$, os números de $2$ a $9$ são agrupados em pares de produto congruente a $1$ módulo $11$. Qual é o par do $7$?</p>`, fig: O.grafo(O.roda(8, (k) => String(k + 2)), [], D, { h: 150, leg: "os números de 2 a 9, módulo 11" }), num: 8,
        d1: `Procure x de 2 a 9 com 7x ≡ 1 (mod 11).`, d2: `7x pode ser 12, 23, 34, 45, 56, …`,
        resp: `8.`, sol: R`<p>Procuro $x$ com $7x \equiv 1 \pmod{11}$: $7 \cdot 8 = 56 = 55 + 1$. O par do $7$ é o $8$. (Os outros pares: $2$ e $6$, $3$ e $4$, $5$ e $9$.)</p>` }),
      P(10, "Físico", { enun: R`<p>Qual é o resto de $(5!)^{2}$ na divisão por $11$?</p>`, fig: L(["10! = (1·2·3·4·5) · (6·7·8·9·10)", "6 ≡ −5, 7 ≡ −4, …"]), num: 1,
        d1: `Módulo 11, a segunda metade de 10! é (−5)(−4)(−3)(−2)(−1).`, d2: `10! ≡ (−1)⁵ · (5!)². Use Wilson.`,
        resp: `1.`, sol: R`<p>Módulo $11$: $6 \cdot 7 \cdot 8 \cdot 9 \cdot 10 \equiv (-5)(-4)(-3)(-2)(-1) = -5!$. Então $10! \equiv -(5!)^{2}$ e, por Wilson, $-(5!)^{2} \equiv -1$: $(5!)^{2} \equiv 1$. (Direto: $120 \equiv 10 \equiv -1$.)</p>` }),
      P(11, "Máximo", { enun: R`<p>Qual é o resto de $(8!)^{2}$ na divisão por $17$?</p>`, fig: L(["16! = (1 · … · 8) · (9 · … · 16)", "9 ≡ −8, …, 16 ≡ −1"]), num: 16,
        d1: `Repita a manobra do problema 10, agora com 8 fatores negativos.`, d2: `16! ≡ (−1)⁸ · (8!)² = (8!)².`,
        resp: `16.`, sol: R`<p>Módulo $17$, $9 \cdot 10 \cdots 16 \equiv (-8)(-7)\cdots(-1) = (-1)^{8}\, 8! = 8!$. Logo $(8!)^{2} \equiv 16! \equiv -1$: o resto é $16$. Repare: $x = 8!$ é uma solução de $x^{2} \equiv -1 \pmod{17}$.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo da forma $4k + 1$. Prove que existe um inteiro $x$ com $x^{2} \equiv -1 \pmod{p}$.</p>`, fig: M.tabela(["p", "x", "x² + 1"], [[5, 2, "5"], [17, 4, "17"], [29, 12, "145 = 5 · 29"]], D, { w: 90 }),
        d1: `Tente x = ((p − 1)/2)!, como nos problemas 10 e 11.`, d2: `(p − 1)! ≡ (−1)^m (m!)², com m = (p − 1)/2 = 2k, que é par.`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $m = \dfrac{p-1}{2} = 2k$ e $x = m!$. Como $p - j \equiv -j$, a segunda metade de $(p-1)!$ é congruente a $(-1)^{m} m! = m!$ (pois $m$ é par). Então $(p - 1)! \equiv (m!)^{2} = x^{2}$, e Wilson dá $x^{2} \equiv -1 \pmod{p}$. $\blacksquare$ (Para $p = 4k + 3$ não existe tal $x$: é o chefão do tema ${F.ret("matematica/TNO02")}.)</p>` }),
      P(13, "Máximo", { enun: R`<p>Quantos inteiros $n$, com $2 \le n \le 50$, são tais que $n$ divide $(n - 1)! + 1$?</p>`, fig: L(["n divide (n − 1)! + 1", "2 ≤ n ≤ 50"]), num: 15,
        d1: `A condição é (n − 1)! ≡ −1 (mod n). Quem a satisfaz?`, d2: `Exatamente os primos (Wilson e a recíproca). Conte os primos até 50.`,
        resp: `15.`, sol: R`<p>Pelo teorema de Wilson e sua recíproca (problema 6), a condição vale exatamente para $n$ primo. Os primos até $50$ são $2, 3, 5, 7, 11, 12 + 1, 17, 19, 23, 29, 31, 37, 41, 43, 47$: são $15$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo ímpar e $m = \dfrac{p-1}{2}$. Prove que $1^{2} \cdot 3^{2} \cdot 5^{2} \cdots (p - 2)^{2} \equiv (-1)^{m+1} \pmod{p}$.</p>`, fig: M.tabela(["p", "produto", "mod p"], [[5, "1² · 3² = 9", "4 ≡ −1"], [7, "1² · 3² · 5² = 225", "1"]], D, { w: 120 }),
        d1: `Em (p − 1)!, troque cada fator PAR 2j por −(p − 2j), que é ímpar.`, d2: `Os números p − 2, p − 4, …, 1 são exatamente os ímpares. Há m fatores pares, logo m sinais.`,
        resp: `demonstração abaixo.`, sol: R`<p>Em $(p-1)!$ há $m$ fatores ímpares ($1, 3, \dots, p - 2$) e $m$ pares ($2, 4, \dots, p - 1$). Cada par $2j$ é congruente a $-(p - 2j)$, e os números $p - 2j$ percorrem exatamente os ímpares $p - 2, p - 4, \dots, 1$. Assim $(p - 1)! \equiv (-1)^{m} \cdot (1 \cdot 3 \cdots (p-2))^{2}$. Por Wilson, o lado esquerdo é $-1$: o quadrado do produto dos ímpares é $(-1)^{m+1}$. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Qual é o resto de $18!$ na divisão por $437$? (Note que $437 = 19 \cdot 23$.)</p>`, fig: L(["módulo 19: Wilson direto", "módulo 23: 22! = 22 · 21 · 20 · 19 · 18!"]), num: 436,
        d1: `Ache o resto por 19 e o resto por 23 e junte.`, d2: `Módulo 23: 22 · 21 · 20 · 19 ≡ (−1)(−2)(−3)(−4) = 24 ≡ 1. Então 18! ≡ 22! ≡ −1 também módulo 23.`,
        resp: `436.`, sol: R`<p>Módulo $19$: Wilson dá $18! \equiv -1$. Módulo $23$: $22! \equiv -1$ e $22 \cdot 21 \cdot 20 \cdot 19 \equiv (-1)(-2)(-3)(-4) = 24 \equiv 1$, logo $18! \equiv -1$ também. Assim $18! + 1$ é múltiplo de $19$ e de $23$, portanto de $437$: o resto é $437 - 1 = 436$.</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo ímpar. Prove que $(p - 1)!$ e $p - 1$ deixam o mesmo resto na divisão por $1 + 2 + \dots + (p - 1)$.</p>`, fig: M.tabela(["p", "soma", "(p − 1)!", "resto"], [[5, 10, 24, 4], [7, 21, 720, 6]], D, { w: 80 }),
        d1: `A soma vale p · (p − 1)/2, e esses dois fatores são primos entre si. Trate cada um.`, d2: `(p − 1)! − (p − 1) = (p − 1) · ((p − 2)! − 1). Um fator cuida de (p − 1)/2; o outro, de p (problema 2).`,
        resp: `demonstração abaixo.`, sol: R`<p>A soma é $S = p \cdot \dfrac{p - 1}{2}$, produto de dois números primos entre si (o segundo é menor que $p$). Considere $N = (p - 1)! - (p - 1) = (p - 1)\big((p - 2)! - 1\big)$. O fator $p - 1$ é múltiplo de $\dfrac{p-1}{2}$. E $(p - 2)! \equiv 1 \pmod{p}$ (problema 2), de modo que $p$ divide o outro fator. Logo $S$ divide $N$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Wilson cortado em dois pedaços",
      enun: R`<p>(Clássico.) Seja $p$ um primo e $k$ um inteiro com $1 \le k \le p$.</p><p>(a) Prove que $(k - 1)! \cdot (p - k)! \equiv (-1)^{k} \pmod{p}$.</p><p>(b) Conclua que, para $0 \le k \le p - 1$, o número binomial $\dbinom{p - 1}{k}$ é congruente a $(-1)^{k}$ módulo $p$.</p>`,
      fig: M.tabela(["linha 6 do triângulo", "mod 7"], [[1, 1], [6, 6], [15, 1], [20, 6], [15, 1], [6, 6], [1, 1]], D, { w: 50 }),
      dicas: [`Escreva (p − 1)! = (p − k)! · (p − k + 1)(p − k + 2) ⋯ (p − 1) e troque cada fator do segundo bloco por um negativo.`, R`O segundo bloco tem $k - 1$ fatores, congruentes a $-(k-1), \dots, -2, -1$. Para (b), use $\dbinom{p-1}{k} \cdot k!\,(p - 1 - k)! = (p - 1)!$ e o item (a) com $k + 1$ no lugar de $k$.`],
      sol: R`<p>(a) $(p - 1)! = (p - k)! \cdot (p - k + 1) \cdots (p - 1)$. O segundo bloco tem $k - 1$ fatores, congruentes a $-(k - 1), \dots, -1$: vale $(-1)^{k-1} (k - 1)!$. Por Wilson, $-1 \equiv (-1)^{k-1} (k-1)!\,(p - k)!$, e multiplicando por $(-1)^{k-1}$: $(k-1)!\,(p-k)! \equiv (-1)^{k}$. $\blacksquare$</p><p>(b) Pelo item (a) com $k + 1$: $k!\,(p - 1 - k)! \equiv (-1)^{k+1}$. Como $\dbinom{p-1}{k} \cdot k!\,(p-1-k)! = (p-1)! \equiv -1$, vem $\dbinom{p-1}{k} \cdot (-1)^{k+1} \equiv -1$, e multiplicando por $(-1)^{k+1}$: $\dbinom{p-1}{k} \equiv (-1)^{k}$. $\blacksquare$ Na figura, $p = 7$: os restos alternam $1, 6, 1, 6, \dots$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">O que sobra quando se divide 6! por 7?</div><p>$6! = 720$ e $721 = 7 \\cdot 103$: falta exatamente $1$ para um múltiplo de $7$. Com $10!$ e $11$ acontece o mesmo, e com $12!$ e o primo seguinte também. Com $5!$ e $6$, não: $120$ é múltiplo de $6$. O teorema de Wilson diz que esse "falta 1" acontece com os primos, e <b>só</b> com eles.</p></div>${F.chute({ q: "Qual é o resto de 4! na divisão por 5?", ops: ["0", "1", "4", "2"], certa: 2, exp: "4! = 24 = 25 − 1: o resto é 4, isto é, −1. É o teorema de Wilson para p = 5." })}`),
      F.secao("laboratorio", "Laboratório: os pares de inversos", R`<p>Deixe $n$ num primo e veja os arcos; depois passe por $n = 8$, $9$, $12$.</p><div id="lab-wilson"></div>`),
      F.secao("teorema", "O teorema", R`${F.caixa("ideia", R`<p>Um inteiro $n \gt 1$ é primo <b>se, e somente se,</b> $(n - 1)! \equiv -1 \pmod{n}$.</p>`, "Enunciado")}
        ${F.formula(R`p \text{ primo} \iff (p - 1)! \equiv -1 \pmod{p}`, "teorema de Wilson")}
        ${F.demo("Com números primeiro: p = 7 e p = 11", R`<p>Módulo $7$: $2 \cdot 4 = 8 \equiv 1$ e $3 \cdot 5 = 15 \equiv 1$. Então $6! = 1 \cdot (2 \cdot 4) \cdot (3 \cdot 5) \cdot 6 \equiv 1 \cdot 1 \cdot 1 \cdot 6 = 6 \equiv -1$.</p><p>Módulo $11$: os pares são $2 \cdot 6 = 12$, $3 \cdot 4 = 12$, $5 \cdot 9 = 45$, $7 \cdot 8 = 56$, todos congruentes a $1$. Sobram $1$ e $10$: $10! \equiv 10 \equiv -1$.</p>`)}
        ${F.demo("Em geral: a ida", R`<p>Seja $p$ primo (para $p = 2$, $1! = 1 \equiv -1$). Cada $a$ de $1$ a $p - 1$ tem um inverso $a'$ nesse mesmo conjunto (${F.ret("matematica/TNO01")}). Quem é inverso de si mesmo? $a^{2} \equiv 1$ significa que $p$ divide $(a - 1)(a + 1)$; sendo primo, divide um dos fatores: $a = 1$ ou $a = p - 1$. Todos os outros se agrupam em pares $\{a, a'\}$ de produto $1$. No produto $(p - 1)!$ sobram só $1$ e $p - 1$: $(p - 1)! \equiv p - 1 \equiv -1$. $\blacksquare$</p>`)}
        ${F.demo("Em geral: a volta", R`<p>Se $n$ é composto, tem um divisor $d$ com $1 \lt d \lt n$. Esse $d$ é um dos fatores de $(n - 1)!$. Se valesse $(n - 1)! \equiv -1 \pmod{n}$, $d$ dividiria $(n - 1)!$ e $(n - 1)! + 1$, logo dividiria $1$. Absurdo. $\blacksquare$ Mais: para composto $n \gt 4$, o resto é exatamente $0$ (problema 7).</p>`)}
        <div id="lab-wilsontab"></div>
        ${F.caixa("pegadinha", R`<p><b>O fatorial é $(p - 1)!$, não $p!$.</b> $p!$ é múltiplo de $p$: resto $0$.</p><p><b>$-1$ não é "resto $1$".</b> O resto é $p - 1$.</p><p><b>Wilson não reduz expoentes.</b> Ele fala de fatoriais; para potências, use Fermat e Euler.</p><p><b>O $4$ é a exceção dos compostos:</b> $3! = 6$ deixa resto $2$, não $0$.</p>`, "Pegadinha")}`),
      F.secao("usos", "Para que serve", R`<p><b>1. Fatoriais perto de $p$.</b> De $(p-1)! \equiv -1$ desce-se um degrau de cada vez, trocando $p - j$ por $-j$:</p>
        ${F.formula(R`(p - 2)! \equiv 1, \qquad 2\,(p - 3)! \equiv -1 \pmod{p}`, "os dois primeiros degraus")}
        <p><b>2. Cortar o fatorial ao meio.</b> A segunda metade de $(p - 1)!$ é a primeira com sinais trocados; daí sai $(m!)^{2} \equiv (-1)^{m+1}$, com $m = \dfrac{p-1}{2}$ (exemplo 3), e uma raiz quadrada de $-1$ quando $p = 4k + 1$ (problema 12).</p>
        <p><b>3. Caracterizar primos.</b> É um "se, e somente se". Na prática o teste é inútil para números grandes, porque exige calcular um fatorial; mas em demonstrações ele transforma "ser primo" numa congruência.</p>
        ${F.caixa("fisico", R`<p>Apareceu um fatorial e um módulo primo? Compare o tamanho do fatorial com $p$. Se for $(p - 1)!$ ou pouco menos, escreva Wilson e desça. Se o fatorial for de $p$ ou mais, o resto é $0$ e acabou. A ideia de emparelhar cada elemento com o seu inverso (ou com o seu oposto) vale ouro também fora deste teorema.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Wilson costuma aparecer escondido: um produto de consecutivos que "quase" é um fatorial, um binomial $\dbinom{p-1}{k}$ ou $\dbinom{2p}{p}$ módulo $p$, um produto só de ímpares ou só de pares. A manobra é sempre a mesma: completar até $(p - 1)!$ e trocar $p - j$ por $-j$, contando os sinais com cuidado.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Num grupo comutativo finito, o produto de todos os elementos é igual ao produto dos elementos que são inversos de si mesmos: os outros cancelam aos pares. Wilson é esse fato no grupo dos restos não nulos módulo $p$, onde só $1$ e $-1$ são seus próprios inversos. A pergunta "para quais $p$ existe $x$ com $x^{2} \equiv -1$?" é o começo da teoria dos resíduos quadráticos.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Wilson:</b> $p$ primo $\iff (p - 1)! \equiv -1 \pmod{p}$.</li><li><b>Prova:</b> pares de inversos; só $1$ e $p - 1$ ficam sozinhos.</li><li><b>Compostos:</b> $(n - 1)! \equiv 0 \pmod{n}$ para $n \gt 4$; em $n = 4$, resto $2$.</li><li><b>Degraus:</b> $(p - 2)! \equiv 1$; para descer mais, $p - j \equiv -j$.</li><li><b>Meio fatorial:</b> $(m!)^{2} \equiv (-1)^{m+1}$, $m = \dfrac{p-1}{2}$.</li><li><b>Binomiais:</b> $\dbinom{p-1}{k} \equiv (-1)^{k} \pmod{p}$.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-wilson"); e.outerHTML = F.lab("Wilson: os pares de inversos dentro de (n − 1)!", "lab-wilson"); SIM.olWilson(document.getElementById("lab-wilson"), F);
    e = document.getElementById("lab-wilsontab"); e.outerHTML = F.lab("Tabela de Wilson: o resto de (n − 1)! por n", "lab-wilsontab"); SIM.olWilsonTab(document.getElementById("lab-wilsontab"), F);
  },
});
