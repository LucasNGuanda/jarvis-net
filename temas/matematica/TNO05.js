/* Matemática TNO05 · Ordem e raízes primitivas (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por potenciação direta (python3 tools/matematica/confere-olim.py):
   P1: ordem de 2 módulo 7 = 3. P2: de 3 módulo 7 = 6. P3: de 2 módulo 17 = 8. P4: ordens que ocorrem módulo 11: 1, 2, 5, 10 (4 não ocorre). P5: ordem de 2 módulo 9 = 6.
   P6: raízes primitivas módulo 7: 3 e 5. P8: módulo 11 são 4 (2, 6, 7, 8). P9: ordem de 2 módulo 31 = 5. P10: ordem de 10 módulo 37 = 3 (999 = 27 · 37).
   P11: n de 1 a 100 com 7 | 2^n − 1: 33. P13: 2047 = 23 · 89, menor primo 23. P15: ordem de 2 módulo 81 = 54 (2^18 ≡ 28, 2^27 ≡ −1).
   Exemplos: ordem de 3 módulo 11 = 5; 2 é raiz primitiva módulo 19 (2^6 ≡ 7, 2^9 ≡ −1); divisores primos ímpares de n² + 1 são 4k + 1 (n até 3000).
   Demonstrações testadas em massa: a^n ≡ 1 ⟺ ordem | n; ordem | φ(n); divisores primos de 2^p − 1 são ≡ 1 (mod p); n | 2^n − 1 só em n = 1 (até 3000); g^((p−1)/2) ≡ −1; ordem de a^j = k/mdc(j, k); número de restos de ordem d módulo p = φ(d).
   Laboratórios (tests/ol/TNO05.js): ordem refeita com inteiros grandes para todo n até 31; contagem por ordem para os primos até 31. */
F.registrar("matematica/TNO05", {
  retoma: ["TNO03", "TNO02", "TNO01"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO05", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Achar uma ordem, testar uma raiz primitiva e usar a ordem numa demonstração", casos: [
      { nome: "A ordem, testando só os divisores", gerar: () => ({
        enun: R`<p>Qual é a ordem de $3$ módulo $11$?</p>`,
        fig: L(["a ordem divide 10", "candidatos: 2, 5, 10"]),
        passos: [R`<p>(i) <b>Candidatos:</b> a ordem divide $\varphi(11) = 10$. Como $3 \not\equiv 1$, sobram $2$, $5$ e $10$.</p>`,
          R`<p>(ii) <b>Teste o $2$:</b> $3^{2} = 9$. Não.</p>`,
          R`<p>(iii) <b>Teste o $5$:</b> $3^{4} = 81 = 77 + 4$, e $3^{5} \equiv 4 \cdot 3 = 12 = 11 + 1$. Sim.</p>`],
        resp: R`a ordem de $3$ módulo $11$ é $5$.` }) },
      { nome: "É raiz primitiva?", gerar: () => ({
        enun: R`<p>O número $2$ é raiz primitiva módulo $19$?</p>`,
        fig: L(["18 = 2 · 3²", "basta testar 2⁹ e 2⁶"]),
        passos: [R`<p>(i) <b>O que testar:</b> a ordem divide $18$. Se não for $18$, divide $\dfrac{18}{2} = 9$ ou $\dfrac{18}{3} = 6$. Basta ver se $2^{9}$ ou $2^{6}$ deixa resto $1$.</p>`,
          R`<p>(ii) <b>$2^{6}$:</b> $64 = 57 + 7$. Resto $7$.</p>`,
          R`<p>(iii) <b>$2^{9}$:</b> $2^{9} = 2^{6} \cdot 8 \equiv 56 = 57 - 1$. Resto $18$.</p>`,
          R`<p>(iv) <b>Conclusão:</b> a ordem não divide $9$ nem $6$; só pode ser $18$.</p>`],
        resp: R`sim: a ordem de $2$ é $18 = \varphi(19)$.` }) },
      { nome: "A ordem numa demonstração", gerar: () => ({
        enun: R`<p>Prove que todo divisor primo ímpar de $n^{2} + 1$ é da forma $4k + 1$.</p>`,
        fig: M.tabela(["n", "n² + 1", "primos ímpares"], [[2, 5, "5"], [3, 10, "5"], [4, 17, "17"], [6, 37, "37"], [7, 50, "5"]], D, { w: 80 }),
        passos: [R`<p>(i) <b>Tradução:</b> se o primo ímpar $p$ divide $n^{2} + 1$, então $n^{2} \equiv -1 \pmod{p}$; em particular $p$ não divide $n$.</p>`,
          R`<p>(ii) <b>Eleve ao quadrado:</b> $n^{4} \equiv 1$. A ordem de $n$ módulo $p$ divide $4$: é $1$, $2$ ou $4$.</p>`,
          R`<p>(iii) <b>Descarte:</b> se fosse $1$ ou $2$, teríamos $n^{2} \equiv 1$; mas $n^{2} \equiv -1$, e $1 \not\equiv -1$ porque $p$ é ímpar. A ordem é $4$.</p>`,
          R`<p>(iv) <b>Feche:</b> a ordem divide $p - 1$ (Fermat). Logo $4$ divide $p - 1$.</p>`],
        resp: R`$p = 4k + 1$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Qual é a ordem de $2$ módulo $7$, isto é, o menor $k \ge 1$ com $2^{k} \equiv 1 \pmod{7}$?</p>`, fig: L(["2, 4, 8, …", "módulo 7"]), num: 3,
        d1: `Calcule as potências uma a uma.`, d2: `2, 4, 8 = 7 + 1.`,
        resp: `3.`, sol: R`<p>As potências são $2$, $4$ e $8 \equiv 1 \pmod{7}$. A ordem é $3$.</p>` }),
      P(2, "Físico", { enun: R`<p>Qual é a ordem de $3$ módulo $7$?</p>`, fig: L(["a ordem divide 6", "candidatos: 2, 3, 6"]), num: 6,
        d1: `Só é preciso testar os divisores de 6.`, d2: `3² = 9 ≡ 2 e 3³ = 27 ≡ 6. Nenhum é 1.`,
        resp: `6.`, sol: R`<p>A ordem divide $6$. Como $3^{2} \equiv 2$ e $3^{3} \equiv 6 \pmod{7}$, não é $2$ nem $3$: é $6$. Assim $3$ é raiz primitiva módulo $7$.</p>` }),
      P(3, "Físico", { enun: R`<p>Qual é a ordem de $2$ módulo $17$?</p>`, fig: L(["a ordem divide 16", "candidatos: 2, 4, 8, 16"]), num: 8,
        d1: `Vá elevando ao quadrado: 2, 4, 16, …`, d2: `2⁴ = 16 ≡ −1. Então 2⁸ ≡ 1.`,
        resp: `8.`, sol: R`<p>Temos $2^{4} = 16 \equiv -1 \pmod{17}$, logo $2^{8} \equiv 1$ e $2^{4} \not\equiv 1$. A ordem divide $8$ e não divide $4$: é $8$.</p>` }),
      P(4, "Físico", { enun: R`<p>Qual dos números abaixo <b>não</b> pode ser a ordem de um inteiro módulo $11$?</p>`, fig: L(["módulo 11", "φ(11) = 10"]),
        alts: ["1", "2", "4", "5", "10"], certa: "C",
        d1: `Toda ordem módulo 11 divide φ(11).`, d2: `Os divisores de 10 são 1, 2, 5 e 10.`,
        resp: `C.`, sol: R`<p>A ordem divide $\varphi(11) = 10$, e $4$ não é divisor de $10$. (Os outros ocorrem: $1$ tem ordem $1$; $10$ tem ordem $2$; $3$ tem ordem $5$; $2$ tem ordem $10$.)</p>` }),
      P(5, "Físico", { enun: R`<p>Qual é a ordem de $2$ módulo $9$?</p>`, fig: L(["φ(9) = 6", "candidatos: 2, 3, 6"]), num: 6,
        d1: `O módulo não é primo: a ordem divide φ(9) = 6.`, d2: `2² = 4 e 2³ = 8. Nenhum é 1.`,
        resp: `6.`, sol: R`<p>A ordem divide $\varphi(9) = 6$. Como $2^{2} = 4$ e $2^{3} = 8 \equiv -1$, não é $2$ nem $3$: é $6$.</p>` }),
      P(6, "Físico", { enun: R`<p>O $3$ é raiz primitiva módulo $7$. Qual dos números abaixo também é?</p>`, fig: O.grafo(O.roda(6, (k) => String(O.potmod(3, k === 0 ? 6 : k, 7))), [0, 1, 2, 3, 4, 5].map((k) => [k, (k + 1) % 6]), D, { h: 150, leg: "as potências de 3 módulo 7, em ordem" }),
        alts: ["5", "2", "4", "6", "1"], certa: "A",
        d1: `Ache a ordem de cada um (divisores de 6).`, d2: `2³ = 8 ≡ 1; 4³ = 64 ≡ 1; 6² = 36 ≡ 1. E o 5?`,
        resp: `A.`, sol: R`<p>$2$ e $4$ têm ordem $3$ ($8 \equiv 1$, $64 \equiv 1$); $6 \equiv -1$ tem ordem $2$; $1$ tem ordem $1$. Para o $5$: $5^{2} = 25 \equiv 4$ e $5^{3} \equiv 20 \equiv 6$, nenhum é $1$: ordem $6$. As raízes primitivas módulo $7$ são $3$ e $5$.</p>` }),
      P(7, "Físico", { enun: R`<p>Seja $k$ a ordem de $a$ módulo $m$. Prove que, se $a^{n} \equiv 1 \pmod{m}$, então $k$ divide $n$.</p>`, fig: L(["n = k · q + r", "0 ≤ r < k"]),
        d1: `Divida n por k, com resto r.`, d2: `aʳ ≡ 1 e r < k. O que a minimalidade de k obriga?`,
        resp: `demonstração abaixo.`, sol: R`<p>Escreva $n = kq + r$ com $0 \le r \lt k$. Então $1 \equiv a^{n} = (a^{k})^{q} \cdot a^{r} \equiv a^{r}$. Se $r \ge 1$, teríamos um expoente positivo menor que $k$ dando $1$, contra a definição de ordem. Logo $r = 0$ e $k$ divide $n$. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Quantas raízes primitivas existem módulo $11$ (entre $1$ e $10$)?</p>`, fig: L(["2 é raiz primitiva módulo 11", "as outras são potências de 2"]), num: 4,
        d1: `A resposta é φ(p − 1).`, d2: `φ(10) = 4. São 2¹, 2³, 2⁷, 2⁹ (expoentes primos com 10).`,
        resp: `4.`, sol: R`<p>Módulo um primo $p$ há $\varphi(p - 1)$ raízes primitivas: aqui $\varphi(10) = 4$. São as potências $2^{j}$ com $\text{mdc}(j, 10) = 1$: $2^{1} = 2$, $2^{3} = 8$, $2^{7} \equiv 7$, $2^{9} \equiv 6$.</p>` }),
      P(9, "Físico", { enun: R`<p>Qual é o menor inteiro $n \ge 1$ tal que $31$ divide $2^{n} - 1$?</p>`, fig: L(["2ⁿ ≡ 1 (mod 31)", "n = ?"]), num: 5,
        d1: `É a ordem de 2 módulo 31.`, d2: `2⁵ = 32.`,
        resp: `5.`, sol: R`<p>Procura-se a ordem de $2$ módulo $31$. Como $2^{5} = 32 = 31 + 1$ e as potências menores ($2, 4, 8, 16$) não deixam resto $1$, a ordem é $5$.</p>` }),
      P(10, "Físico", { enun: R`<p>A dízima de $\dfrac{1}{p}$ (com $p$ primo diferente de $2$ e $5$) tem período de comprimento igual à ordem de $10$ módulo $p$. Qual é o comprimento do período de $\dfrac{1}{37}$?</p>`, fig: L(["10ᵏ ≡ 1 (mod 37)", "999 = 27 · 37"]), num: 3,
        d1: `Procure o menor k com 37 dividindo 10ᵏ − 1, isto é, 9, 99, 999, …`, d2: `999 = 27 · 37.`,
        resp: `3.`, sol: R`<p>Como $37$ não divide $9$ nem $99$, mas $999 = 27 \cdot 37$, a ordem de $10$ módulo $37$ é $3$. De fato $\dfrac{1}{37} = \dfrac{27}{999} = 0{,}027027\dots$</p>` }),
      P(11, "Máximo", { enun: R`<p>Para quantos inteiros $n$, com $1 \le n \le 100$, o número $2^{n} - 1$ é múltiplo de $7$?</p>`, fig: L(["2ⁿ ≡ 1 (mod 7)", "1 ≤ n ≤ 100"]), num: 33,
        d1: `Qual é a ordem de 2 módulo 7?`, d2: `2ⁿ ≡ 1 exatamente quando a ordem, 3, divide n.`,
        resp: `33.`, sol: R`<p>A ordem de $2$ módulo $7$ é $3$; pelo problema 7 (e sua volta, que é imediata), $2^{n} \equiv 1$ exatamente quando $3$ divide $n$. De $1$ a $100$ há $33$ múltiplos de $3$.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo. Prove que todo divisor primo $q$ de $2^{p} - 1$ satisfaz $q \equiv 1 \pmod{p}$.</p>`, fig: M.tabela(["p", "2ᵖ − 1", "divisores primos"], [[5, 31, "31"], [7, 127, "127"], [11, 2047, "23 e 89"]], D, { w: 100 }),
        d1: `Qual é a ordem de 2 módulo q? Ela divide p.`, d2: `p é primo: a ordem é 1 ou p. E ela também divide q − 1.`,
        resp: `demonstração abaixo.`, sol: R`<p>De $2^{p} \equiv 1 \pmod{q}$, a ordem de $2$ módulo $q$ divide $p$; sendo $p$ primo, ela é $1$ ou $p$. Não é $1$ (senão $q$ dividiria $2 - 1$). Logo a ordem é $p$, e como toda ordem módulo $q$ divide $q - 1$, $p$ divide $q - 1$. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>O número $2^{11} - 1 = 2047$ não é primo. Qual é o seu menor divisor primo?</p>`, fig: L(["q divide 2¹¹ − 1", "q ≡ 1 (mod 11)"]), num: 23,
        d1: `Pelo problema 12, só é preciso testar primos da forma 11k + 1.`, d2: `12 não é primo; 23 é. Teste: 2047 ÷ 23.`,
        resp: `23.`, sol: R`<p>Pelo problema 12, um divisor primo de $2047$ é da forma $11k + 1$: os candidatos são $12$ (não é primo), $23$, $34$ (não é primo), … E $2047 = 23 \cdot 89$. O menor é $23$, e nenhum primo menor precisa ser testado.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Prove que o único inteiro $n \ge 1$ tal que $n$ divide $2^{n} - 1$ é $n = 1$.</p>`, fig: M.tabela(["n", "2ⁿ − 1", "n divide?"], [[2, 3, "não"], [3, 7, "não"], [4, 15, "não"], [5, 31, "não"], [6, 63, "não"]], D, { w: 80 }),
        d1: `Suponha n > 1 e tome p, o MENOR primo que divide n. Olhe a ordem de 2 módulo p.`, d2: `A ordem divide n e divide p − 1. Mas todo fator primo de n é pelo menos p: mdc(n, p − 1) = 1.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha $n \gt 1$ com $n \mid 2^{n} - 1$, e seja $p$ o menor primo que divide $n$. Então $2^{n} \equiv 1 \pmod{p}$ ($p$ é ímpar, pois $2^{n} - 1$ é ímpar). A ordem $k$ de $2$ módulo $p$ divide $n$ e divide $p - 1$. Se $k \gt 1$, um fator primo de $k$ dividiria $n$ e seria menor que $p$ (pois $k \le p - 1$), contra a escolha de $p$. Logo $k = 1$, isto é, $p$ divide $2^{1} - 1$. Absurdo. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Qual é a ordem de $2$ módulo $81$?</p>`, fig: L(["φ(81) = 54 = 2 · 3³", "testar 2²⁷ e 2¹⁸"]), num: 54,
        d1: `A ordem divide 54. Se não for 54, divide 54/2 = 27 ou 54/3 = 18.`, d2: `2⁹ = 512 ≡ 26 (mod 81). Daí 2¹⁸ ≡ 26² e 2²⁷ ≡ 26³.`,
        resp: `54.`, sol: R`<p>A ordem divide $\varphi(81) = 54$; se fosse menor, dividiria $27$ ou $18$. Contas: $2^{9} = 512 = 6 \cdot 81 + 26$; $2^{18} \equiv 26^{2} = 676 = 8 \cdot 81 + 28$; $2^{27} \equiv 28 \cdot 26 = 728 = 9 \cdot 81 - 1$. Nem $2^{18}$ nem $2^{27}$ é congruente a $1$ (valem $28$ e $-1$). A ordem é $54$: o $2$ é raiz primitiva módulo $81$.</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Seja $p$ um primo ímpar e $g$ uma raiz primitiva módulo $p$. Prove que $g^{(p-1)/2} \equiv -1 \pmod{p}$.</p>`, fig: M.tabela(["p", "g", "g^((p−1)/2) mod p"], [[7, 3, "27 ≡ 6"], [11, 2, "32 ≡ 10"]], D, { w: 110 }),
        d1: `Chame x = g elevado a (p − 1)/2. Quanto vale x²?`, d2: `x² ≡ 1, então x ≡ 1 ou x ≡ −1. Por que não pode ser 1?`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $x = g^{(p-1)/2}$. Então $x^{2} = g^{p-1} \equiv 1$, e módulo um primo isso dá $x \equiv 1$ ou $x \equiv -1$. Se fosse $x \equiv 1$, a ordem de $g$ dividiria $\dfrac{p-1}{2}$ e seria menor que $p - 1$, contra a hipótese. Logo $x \equiv -1$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "A ordem de uma potência e a contagem das raízes primitivas",
      enun: R`<p>(Clássico.) Seja $a$ um inteiro de ordem $k$ módulo $m$.</p><p>(a) Prove que a ordem de $a^{j}$ é $\dfrac{k}{\text{mdc}(j, k)}$.</p><p>(b) Conclua: se $g$ é uma raiz primitiva módulo um primo $p$, então há exatamente $\varphi(p - 1)$ raízes primitivas módulo $p$, e elas são as potências $g^{j}$ com $\text{mdc}(j, p - 1) = 1$.</p>`,
      fig: M.tabela(["j", "2ʲ mod 11", "ordem"], [[1, 2, 10], [2, 4, 5], [3, 8, 10], [4, 5, 5], [5, 10, 2], [6, 9, 5], [7, 7, 10], [8, 3, 5], [9, 6, 10], [10, 1, 1]], D, { w: 44 }),
      dicas: [R`$(a^{j})^{t} \equiv 1$ exatamente quando $k$ divide $jt$ (problema 7). Escreva $d = \text{mdc}(j, k)$, $j = d j'$, $k = d k'$.`, R`$k \mid jt \iff k' \mid j' t \iff k' \mid t$, pois $\text{mdc}(j', k') = 1$. O menor $t$ positivo é $k'$.`],
      sol: R`<p>(a) Seja $d = \text{mdc}(j, k)$, $j = d j'$, $k = d k'$, com $\text{mdc}(j', k') = 1$. Pelo problema 7, $(a^{j})^{t} = a^{jt} \equiv 1$ exatamente quando $k \mid jt$, isto é, $k' \mid j' t$, isto é, $k' \mid t$. O menor $t \ge 1$ é $k' = \dfrac{k}{d}$. $\blacksquare$</p><p>(b) As potências $g^{1}, g^{2}, \dots, g^{p-1}$ são $p - 1$ restos diferentes (se $g^{i} \equiv g^{j}$ com $i \lt j$, então $g^{j - i} \equiv 1$ com $0 \lt j - i \lt p - 1$), logo são todos os restos não nulos. Por (a), $g^{j}$ tem ordem $\dfrac{p - 1}{\text{mdc}(j, p - 1)}$, que é $p - 1$ exatamente quando $\text{mdc}(j, p - 1) = 1$. Há $\varphi(p - 1)$ expoentes assim. $\blacksquare$ Na figura ($p = 11$, $g = 2$): ordem $10$ nos expoentes $1, 3, 7, 9$.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">Depois de quantos passos as potências voltam a 1?</div><p>Fermat e Euler garantem um expoente em que a potência volta a $1$. Mas esse expoente nem sempre é o primeiro: módulo $7$, o $2$ volta em $3$ passos, e o $3$ só em $6$. O <b>primeiro</b> expoente que funciona chama-se <b>ordem</b>, e saber a ordem é saber tudo sobre as potências daquele número.</p></div>${F.chute({ q: "Módulo 7, as potências de 2 são 2, 4, 1, 2, 4, 1, … Quantos restos diferentes as potências de 2 alcançam?", ops: ["6", "3", "2", "7"], certa: 1, exp: "Só três: 2, 4 e 1. As potências de 2 nunca passam por 3, 5 ou 6. Já as de 3 passam por todos: 3, 2, 6, 4, 5, 1." })}`),
      F.secao("laboratorio", "Laboratório: o ciclo das potências", R`<p>Com $n = 7$, compare $a = 2$ e $a = 3$. Depois tente outros módulos.</p><div id="lab-ordem"></div>`),
      F.secao("ordem", "A ordem", R`${F.caixa("ideia", R`<p>Se $\text{mdc}(a, n) = 1$, a <b>ordem</b> de $a$ módulo $n$ é o menor inteiro $k \ge 1$ com $a^{k} \equiv 1 \pmod{n}$.</p>`, "Enunciado")}
        ${M.tabela(["k", "2ᵏ mod 7", "3ᵏ mod 7"], [[1, 2, 3], [2, 4, 2], [3, 1, 6], [4, 2, 4], [5, 4, 5], [6, 1, 1]], D, { w: 50 })}
        ${F.demo("Com números primeiro", R`<p>Na tabela, o $2$ tem ordem $3$ e o $3$ tem ordem $6$. Repare em duas coisas: $2^{k} \equiv 1$ acontece em $k = 3, 6, 9, \dots$, os múltiplos de $3$; e as duas ordens, $3$ e $6$, dividem $6 = \varphi(7)$.</p>`)}
        ${F.demo("Em geral: a propriedade fundamental", R`<p>Seja $k$ a ordem de $a$ módulo $n$. Então $a^{N} \equiv 1 \pmod{n}$ <b>se, e somente se,</b> $k$ divide $N$. A volta é imediata: $a^{kq} = (a^{k})^{q} \equiv 1$. A ida é o problema 7: divide-se $N$ por $k$ e o resto $r$ tem de ser $0$, senão $a^{r} \equiv 1$ com $r \lt k$. $\blacksquare$</p><p><b>Consequências.</b> (1) Por Euler, $a^{\varphi(n)} \equiv 1$: a ordem divide $\varphi(n)$; módulo um primo $p$, divide $p - 1$. (2) $a^{i} \equiv a^{j}$ exatamente quando $i \equiv j$ módulo $k$: as potências $a^{1}, \dots, a^{k}$ são todas diferentes e depois se repetem.</p>`)}
        ${F.formula(R`a^{N} \equiv 1 \pmod{n} \iff \text{ord}_n(a) \mid N`, "propriedade fundamental da ordem")}
        ${F.caixa("fisico", R`<p>Para achar uma ordem não se testa expoente por expoente: listam-se os <b>divisores</b> de $\varphi(n)$ e testam-se só eles. Para provar que a ordem é o próprio $\varphi(n)$, basta mostrar que $a^{\varphi(n)/q}$ não é $1$ para cada primo $q$ que divide $\varphi(n)$ (exemplo 2).</p>`, "Pense como matemático")}`),
      F.secao("primitivas", "Raízes primitivas", R`<p>Quando a ordem de $g$ módulo $n$ é a maior possível, $\varphi(n)$, as potências de $g$ passam por <b>todos</b> os restos primos com $n$. Um $g$ assim chama-se <b>raiz primitiva</b> módulo $n$.</p><div id="lab-primitivas"></div>
        ${F.caixa("ideia", R`<p>Para todo primo $p$ existe raiz primitiva módulo $p$. Mais precisamente: para cada divisor $d$ de $p - 1$, há exatamente $\varphi(d)$ restos de ordem $d$; em particular, há $\varphi(p - 1)$ raízes primitivas.</p>`, "Enunciado")}
        ${F.demo("Por que existe (roteiro)", R`<p>Seja $\psi(d)$ o número de restos de ordem $d$ módulo $p$. Se existe algum $a$ de ordem $d$, as potências $a, a^{2}, \dots, a^{d}$ são $d$ soluções diferentes de $x^{d} \equiv 1$. Usa-se aqui um fato que este tema <b>não demonstra</b>: módulo um primo, uma equação polinomial de grau $d$ tem no máximo $d$ soluções. Então essas são todas as soluções, os elementos de ordem $d$ estão entre elas, e pelo chefão são $\varphi(d)$. Ou seja: $\psi(d)$ vale $0$ ou $\varphi(d)$. Mas cada um dos $p - 1$ restos tem alguma ordem $d$ divisora de $p - 1$: a soma dos $\psi(d)$ é $p - 1$. E a soma dos $\varphi(d)$ também é $p - 1$ (chefão do tema ${F.ret("matematica/TNO03")}). Se algum $\psi(d)$ fosse $0$, a primeira soma seria menor. Logo $\psi(d) = \varphi(d)$ para todo $d$; em particular $\psi(p - 1) = \varphi(p - 1) \ge 1$. $\blacksquare$</p>`)}
        ${F.caixa("pegadinha", R`<p><b>Ordem só existe com $\text{mdc}(a, n) = 1$.</b></p><p><b>A ordem divide $\varphi(n)$, mas não precisa ser $\varphi(n)$.</b></p><p><b>Nem todo módulo tem raiz primitiva.</b> Módulo $8$, os restos $1, 3, 5, 7$ têm todos ordem $1$ ou $2$, e $\varphi(8) = 4$: nenhum serve. O teorema acima é para módulo primo.</p><p><b>"Menor expoente" é para valer:</b> de $a^{10} \equiv 1$ só se conclui que a ordem <b>divide</b> $10$.</p>`, "Pegadinha")}
        ${F.caixa("olimpiada", R`<p>A ordem é a ferramenta dos problemas do tipo "ache os $n$ tais que $n$ divide $a^{n} - 1$" ou "prove que todo divisor primo de … é da forma …". O roteiro tem dois movimentos: (1) a ordem divide o expoente do enunciado; (2) a ordem divide $p - 1$. Juntando os dois, sai uma relação entre $p$ e o expoente. Quando o enunciado não dá um primo, pega-se o <b>menor</b> divisor primo (problema 14).</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Existir raiz primitiva módulo $p$ quer dizer que o grupo dos restos não nulos, com a multiplicação, é <b>cíclico</b>: todo elemento é potência de um só. Escrever um resto como $g^{j}$ transforma multiplicações em somas de expoentes, como um logaritmo; achar o expoente $j$ a partir do resto é o problema do logaritmo discreto, em que se apoiam vários sistemas de criptografia.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Ordem de $a$ módulo $n$:</b> o menor $k \ge 1$ com $a^{k} \equiv 1$ (exige $\text{mdc}(a, n) = 1$).</li><li><b>Propriedade fundamental:</b> $a^{N} \equiv 1 \iff k \mid N$.</li><li><b>Logo:</b> $k \mid \varphi(n)$; módulo primo, $k \mid p - 1$.</li><li><b>Como achar:</b> testar só os divisores de $\varphi(n)$.</li><li><b>Raiz primitiva:</b> ordem $\varphi(n)$. Módulo $p$ primo existe, e são $\varphi(p - 1)$.</li><li><b>Ordem de $a^{j}$:</b> $\dfrac{k}{\text{mdc}(j, k)}$.</li><li><b>Dízimas:</b> o período de $\dfrac{1}{p}$ é a ordem de $10$ módulo $p$.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-ordem"); e.outerHTML = F.lab("Ordem: o ciclo das potências de a módulo n", "lab-ordem"); SIM.olOrdem(document.getElementById("lab-ordem"), F);
    e = document.getElementById("lab-primitivas"); e.outerHTML = F.lab("Raízes primitivas: a ordem de cada resto módulo p", "lab-primitivas"); SIM.olPrimitivas(document.getElementById("lab-primitivas"), F);
  },
});
