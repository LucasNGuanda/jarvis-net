/* Matemática PRI02 · Fórmulas e tentativas históricas (projeto números primos; aba Olimpíada e demonstrações).
   Problemas originais; os resultados conhecidos aparecem marcados como "clássico". Nenhum problema de prova real foi copiado.
   Os nomes (números de Fermat, de Mersenne, teorema de Wilson) são só os nomes usuais dos objetos: o texto não traz datas, biografias nem quem conjecturou o quê, porque nada disso foi conferido em fonte.
   Números conferidos em Python (python3 tools/matematica/confere-olim.py):
   n² + n + 41: primo para n de 0 a 39; f(40) = 1681 = 41²; f(41) = 41 · 43; f(44) = 43 · 47; f(82) = 6847 = 41 · 167; múltiplo de 41 para n = 0, 40, 41, 81, 82 (de 0 a 100).
   n² + n + 17: primo para n de 0 a 15; f(16) = 289 = 17²; f(1) = 19 e f(20) = 437 = 19 · 23. n² − n + 41: primo de 1 a 40; em n = 41 vale 41².
   2ⁿ − 1 primo, n até 31: n = 2, 3, 5, 7, 13, 17, 19, 31. 2¹¹ − 1 = 2047 = 23 · 89. 2¹⁵ − 1 = 32 767 = 7 · 31 · 151. 2⁶ − 1 = 63 = 3 · 21. 2⁶ + 1 = 65 = 5 · 13.
   Fermat: 3, 5, 17, 257, 65 537 primos; F₅ = 4 294 967 297 = 641 · 6 700 417; 641 = 5 · 2⁷ + 1 = 5⁴ + 2⁴. F₀F₁F₂F₃ + 2 = 65 537. F₁₀ deixa resto 2 por 257. 2ᵐ + 1 primo, m de 1 a 20: 1, 2, 4, 8, 16.
   Produto dos k primeiros primos menos um: 1, 5, 29, 209 = 11 · 19. n² + 1 primo, n de 1 a 20: 1, 2, 4, 6, 10, 14, 16, 20 (oito).
   Chefão: a parcela vale 1 nos primos e 0 nos compostos, conferida de j = 2 a 200; a soma dá π(n).
   Laboratórios (tests/ol/PRI02.js): valores, primalidade e fatorações refeitos à parte. */
F.registrar("matematica/PRI02", {
  retoma: ["PRI01", "TNO04", "DM02"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("PRI02", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Onde cada fórmula quebra", casos: [
      { nome: "Achar a falha de um polinômio", gerar: () => ({
        enun: R`<p>O polinômio $f(n) = n^{2} + n + 17$ dá primos para $n = 0, 1, 2, \ldots, 15$. Sem testar um por um, ache dois valores de $n$ em que $f(n)$ é composto.</p>`,
        fig: L(["f(n) = n² + n + 17", "f(0) = 17 e f(1) = 19", "onde falha?"]),
        passos: [R`<p>(i) <b>Use $f(0) = 17$:</b> se $n$ é múltiplo de $17$, cada parcela de $n^{2} + n + 17$ é múltipla de $17$. Então $f(17) = 289 + 17 + 17 = 323 = 17 \cdot 19$.</p>`,
          R`<p>(ii) <b>Use $f(1) = 19$:</b> somar $19$ a $n$ não muda o resto de $f(n)$ na divisão por $19$. Então $f(20)$ é múltiplo de $19$: $f(20) = 400 + 20 + 17 = 437 = 19 \cdot 23$.</p>`,
          R`<p>(iii) <b>A falha mais cedo:</b> $f(16) = 256 + 16 + 17 = 289 = 17^{2}$, porque $16 \cdot 17$ também é múltiplo de $17$.</p>`,
          R`<p>(iv) <b>Leitura:</b> todo valor primo $p = f(a)$ "contamina" os pontos $a + p$, $a + 2p$, …, que dão múltiplos de $p$.</p>`],
        resp: R`Por exemplo $n = 17$ ($17 \cdot 19$) e $n = 20$ ($19 \cdot 23$); a primeira falha é $n = 16$.` }) },
      { nome: "Fatorar um número da forma 2ⁿ − 1", gerar: () => ({
        enun: R`<p>Fatore $2^{15} - 1 = 32\,767$ usando que $15 = 3 \cdot 5$.</p>`,
        fig: L(["2¹⁵ − 1 = 32 767", "15 = 3 · 5", "2³ − 1 = 7 e 2⁵ − 1 = 31"]),
        passos: [R`<p>(i) <b>A regra:</b> se $d$ divide $n$, então $2^{d} - 1$ divide $2^{n} - 1$.</p>`,
          R`<p>(ii) <b>Dois fatores de graça:</b> $2^{3} - 1 = 7$ e $2^{5} - 1 = 31$ dividem $32\,767$. Eles são primos diferentes, então $7 \cdot 31 = 217$ divide.</p>`,
          R`<p>(iii) <b>Divida:</b> $32\,767 \div 217 = 151$.</p>`,
          R`<p>(iv) <b>O que sobrou é primo?</b> $\sqrt{151}$ é menor que $13$, e $151$ não é múltiplo de $2, 3, 5, 7, 11$. É primo.</p>`],
        resp: R`$2^{15} - 1 = 7 \cdot 31 \cdot 151$.` }) },
      { nome: "Um número 2ᵐ + 1 que não pode ser primo", gerar: () => ({
        enun: R`<p>Sem calcular o número inteiro, mostre que $2^{12} + 1$ é composto e dê um fator.</p>`,
        fig: L(["2¹² + 1", "12 = 4 · 3, e 3 é ímpar", "fator?"]),
        passos: [R`<p>(i) <b>Escreva $12 = 4 \cdot 3$:</b> $2^{12} + 1 = (2^{4})^{3} + 1 = 16^{3} + 1$.</p>`,
          R`<p>(ii) <b>Soma de cubos:</b> $a^{3} + 1 = (a + 1)(a^{2} - a + 1)$. Com $a = 16$: $16^{3} + 1 = 17 \cdot (256 - 16 + 1) = 17 \cdot 241$.</p>`,
          R`<p>(iii) <b>Confira:</b> $17 \cdot 241 = 4097 = 4096 + 1$.</p>`,
          R`<p>(iv) <b>Leitura:</b> um fator ímpar maior que um no expoente sempre permite essa fatoração. Só os expoentes $1, 2, 4, 8, 16, \ldots$ escapam.</p>`],
        resp: R`$2^{12} + 1 = 17 \cdot 241$.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>O polinômio $f(n) = n^{2} + n + 41$ dá primos para $n = 0, 1, 2, \ldots$ durante um bom tempo. Qual é o menor $n \geq 0$ para o qual $f(n)$ é composto?</p>`, fig: L(["f(n) = n² + n + 41", "41, 43, 47, 53, 61, …", "primeira falha: n = ?"]), num: 40,
        d1: `n² + n = n(n + 1). Quando n(n + 1) é múltiplo de 41?`, d2: `O menor n > 0 com n ou n + 1 múltiplo de 41.`,
        resp: `40.`, sol: R`<p>$f(n) = n(n + 1) + 41$. Em $n = 40$: $40 \cdot 41 + 41 = 41 \cdot 41 = 1681$, composto. Para $n$ de $0$ a $39$ os valores são primos (conferido um a um pelo site; o laboratório mostra). A resposta é $40$.</p>` }),
      P(2, "Físico", { enun: R`<p>O polinômio $g(n) = n^{2} - n + 41$ dá primos para $n = 1, 2, \ldots, 40$. Quanto vale a raiz quadrada de $g(41)$?</p>`, fig: L(["g(n) = n² − n + 41", "g(41) = ?", "raiz quadrada = ?"]), num: 41,
        d1: `n² − n = n(n − 1).`, d2: `g(41) = 41 · 40 + 41.`,
        resp: `41.`, sol: R`<p>$g(41) = 41 \cdot 40 + 41 = 41 \cdot 41$. A raiz é $41$. (Note que $g(n) = f(n - 1)$, com $f$ do problema anterior: é a mesma lista de valores, deslocada.)</p>` }),
      P(3, "Físico", { enun: R`<p>Qual é o menor $n \geq 0$ para o qual $n^{2} + n + 17$ é composto?</p>`, fig: L(["n² + n + 17", "17, 19, 23, 29, 37, …", "primeira falha: n = ?"]), num: 16,
        d1: `Mesma ideia do problema 1: n(n + 1) + 17.`, d2: `n = 16: 16 · 17 + 17.`,
        resp: `16.`, sol: R`<p>Em $n = 16$: $16 \cdot 17 + 17 = 17^{2} = 289$. Antes disso os valores $17, 19, 23, 29, 37, 47, 59, 73, 89, 107, 127, 149, 173, 199, 227, 257$ são todos primos. A resposta é $16$.</p>` }),
      P(4, "Físico", { enun: R`<p>Sabe-se que $2^{n} - 1$ é primo, com $n \geq 2$. O que se pode concluir sobre $n$?</p>`, fig: L(["2ⁿ − 1 é primo", "n = ?"]),
        alts: [`$n$ é ímpar.`, `$n$ é uma potência de $2$.`, `$n$ é primo.`, `$n$ é par.`, `Nada.`], certa: "C",
        d1: `Se n = a · b, 2ⁿ − 1 tem o fator 2ᵃ − 1.`, d2: `Cuidado com "ímpar": 2² − 1 = 3 é primo.`,
        resp: `C.`, sol: R`<p>Se $n = ab$ com $a, b \gt 1$, então $2^{a} - 1$ divide $2^{n} - 1$ e é maior que um e menor que o número todo: $2^{n} - 1$ seria composto. Logo $n$ é primo. "Ímpar" falha em $n = 2$ ($2^{2} - 1 = 3$).</p>` }),
      P(5, "Físico", { enun: R`<p>Qual é o menor primo $n$ para o qual $2^{n} - 1$ <b>não</b> é primo?</p>`, fig: L(["n primo", "2ⁿ − 1 composto", "menor n = ?"]), num: 11,
        d1: `Calcule 2ⁿ − 1 para n = 2, 3, 5, 7: 3, 7, 31, 127.`, d2: `2¹¹ − 1 = 2047. Teste o primo 23.`,
        resp: `11.`, sol: R`<p>Os números $3$, $7$, $31$ e $127$ são primos. Já $2^{11} - 1 = 2047 = 23 \cdot 89$. O menor é $11$: ser primo é necessário para o expoente, mas não basta.</p>` }),
      P(6, "Físico", { enun: R`<p>Qual é o menor fator primo de $2^{11} - 1 = 2047$?</p>`, fig: L(["2¹¹ − 1 = 2047", "menor fator primo = ?"]), num: 23,
        d1: `45² = 2025 e 46² = 2116: basta testar os primos até 45.`, d2: `2, 3, 5, 7, 11, 13, 17, 19 não dividem. O seguinte divide.`,
        resp: `23.`, sol: R`<p>Testando os primos em ordem, nenhum até $19$ divide $2047$; e $23 \cdot 89 = 2047$. O menor fator primo é $23$.</p>` }),
      P(7, "Físico", { enun: R`<p>Os números de Fermat são $F_n = 2^{2^{n}} + 1$: $F_0 = 3$, $F_1 = 5$, $F_2 = 17$, $F_3 = 257$. Quanto vale $F_0 \cdot F_1 \cdot F_2 \cdot F_3 + 2$?</p>`, fig: L(["F₀ = 3, F₁ = 5, F₂ = 17, F₃ = 257", "F₀ · F₁ · F₂ · F₃ + 2 = ?"]), num: 65537,
        d1: `Casos pequenos: 3 + 2 = 5; 3 · 5 + 2 = 17; 3 · 5 · 17 + 2 = 257.`, d2: `O padrão dá o número de Fermat seguinte: 2¹⁶ + 1.`,
        resp: `65537.`, sol: R`<p>Vale a identidade $F_0 F_1 \cdots F_{n-1} + 2 = F_n$ (demonstrada no texto). Aqui: $3 \cdot 5 \cdot 17 \cdot 257 = 65\,535$, e somando $2$ dá $65\,537 = 2^{16} + 1 = F_4$.</p>` }),
      P(8, "Físico", { enun: R`<p>Para quantos valores de $m$, de $1$ a $20$, o número $2^{m} + 1$ é primo?</p>`, fig: L(["2ᵐ + 1, com m de 1 a 20", "quantos são primos?"]), num: 5,
        d1: `Se m tem um fator ímpar maior que um, 2ᵐ + 1 é composto.`, d2: `Sobram m = 1, 2, 4, 8, 16. Confira cada um.`,
        resp: `5.`, sol: R`<p>Um fator ímpar maior que um no expoente permite fatorar (exemplo 3). Sobram as potências de $2$: $m = 1, 2, 4, 8, 16$, que dão $3, 5, 17, 257, 65\,537$, todos primos. São $5$ valores.</p>` }),
      P(9, "Físico", { enun: R`<p>Multiplique os $k$ primeiros primos e subtraia um: $2 \cdot 3 - 1 = 5$, $2 \cdot 3 \cdot 5 - 1 = 29$, … Qual é o menor $k \geq 2$ para o qual o resultado é composto?</p>`, fig: L(["2 · 3 − 1 = 5", "2 · 3 · 5 − 1 = 29", "menor k com resultado composto?"]), num: 4,
        d1: `k = 4: 2 · 3 · 5 · 7 − 1 = 209.`, d2: `209 = 11 · 19.`,
        resp: `4.`, sol: R`<p>$k = 2$: $5$, primo. $k = 3$: $29$, primo. $k = 4$: $209 = 11 \cdot 19$, composto. A resposta é $4$. (Os fatores $11$ e $19$ são primos novos, como o argumento de Euclides garante; o número em si não precisa ser primo.)</p>` }),
      P(10, "Físico", { enun: R`<p>Um polinômio $f$ de coeficientes inteiros tem $f(3) = 7$. Qual dos números abaixo é, com certeza, múltiplo de $7$?</p>`, fig: L(["f com coeficientes inteiros", "f(3) = 7", "qual é múltiplo de 7?"]),
        alts: [`$f(7)$`, `$f(4)$`, `$f(21)$`, `$f(0)$`, `$f(10)$`], certa: "E",
        d1: `Se dois números têm o mesmo resto por 7, os valores de f neles também têm.`, d2: `Qual das entradas tem o mesmo resto que 3 na divisão por 7?`,
        resp: `E.`, sol: R`<p>$10$ e $3$ têm o mesmo resto na divisão por $7$; então $f(10)$ e $f(3)$ também, e $f(3) = 7$ deixa resto $0$. As outras não são garantidas: com $f(n) = n + 4$, tem-se $f(7) = 11$, $f(4) = 8$, $f(21) = 25$, $f(0) = 4$.</p>` }),
      P(11, "Máximo", { enun: R`<p>Para quantos valores de $n$, de $0$ a $100$, o número $n^{2} + n + 41$ é múltiplo de $41$?</p>`, fig: L(["n² + n + 41", "n de 0 a 100", "múltiplo de 41: quantas vezes?"]), num: 5,
        d1: `É múltiplo de 41 exatamente quando n(n + 1) é.`, d2: `41 é primo: divide n ou divide n + 1.`,
        resp: `5.`, sol: R`<p>$n^{2} + n + 41$ é múltiplo de $41$ exatamente quando $n(n + 1)$ é. Como $41$ é primo, isso pede $n$ ou $n + 1$ múltiplo de $41$: $n = 0, 41, 82$ ou $n = 40, 81$. São $5$ valores. (Em $n = 0$ o valor é o próprio $41$; nos outros quatro, é composto.)</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove: se $2^{m} + 1$ é primo, com $m \geq 1$, então $m$ é uma potência de $2$.</p>`, fig: L(["2ᵐ + 1 primo", "prove: m = 1, 2, 4, 8, 16, …"]),
        d1: `Suponha que m tenha um fator ímpar q maior que um: m = k · q.`, d2: `Para q ímpar, a + 1 divide a^q + 1. Use a = 2ᵏ.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que $m$ não seja potência de $2$. Então $m$ tem um fator ímpar $q \gt 1$: $m = kq$.</p><p><b>(1)</b> Para $q$ ímpar vale a fatoração $a^{q} + 1 = (a + 1)(a^{q-1} - a^{q-2} + \cdots - a + 1)$ (confira multiplicando: os termos do meio se cancelam, e sobra $a^{q} + 1$ porque $q$ é ímpar).</p><p><b>(2)</b> Com $a = 2^{k}$: $2^{m} + 1 = (2^{k})^{q} + 1$ é múltiplo de $2^{k} + 1$.</p><p><b>(3)</b> Esse fator é próprio: $1 \lt 2^{k} + 1 \lt 2^{m} + 1$, porque $1 \leq k \lt m$.</p><p>Logo $2^{m} + 1$ é composto. Por contraposição, se é primo, $m$ é potência de $2$. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Qual é o resto da divisão de $F_{10} = 2^{1024} + 1$ por $F_3 = 257$?</p>`, fig: L(["F₁₀ = 2¹⁰²⁴ + 1", "F₃ = 257 = 2⁸ + 1", "resto = ?"]), num: 2,
        d1: `Use a identidade F₀ · F₁ · … · F₉ + 2 = F₁₀.`, d2: `F₃ é um dos fatores do produto.`,
        resp: `2.`, sol: R`<p>Pela identidade do texto, $F_{10} = F_0 F_1 \cdots F_9 + 2$. O produto contém $F_3$, então é múltiplo de $257$. O resto é $2$. (Outro caminho: $2^{8}$ deixa resto $-1$ por $257$; $1024 = 8 \cdot 128$, e $(-1)^{128}$ vale um; somando um, resto $2$.)</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Sejam $a \gt 1$ e $n \gt 1$ inteiros. Prove: se $a^{n} - 1$ é primo, então $a = 2$ e $n$ é primo.</p>`, fig: L(["aⁿ − 1 primo", "a > 1, n > 1", "prove: a = 2 e n primo"]),
        d1: `aⁿ − 1 = (a − 1)(aⁿ⁻¹ + … + a + 1). O que acontece se a − 1 > 1?`, d2: `Depois, com a = 2 e n = r · s, o fator 2ʳ − 1.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>(1) $a = 2$.</b> Vale $a^{n} - 1 = (a - 1)(a^{n-1} + \cdots + a + 1)$. O segundo fator é maior que um (tem pelo menos as parcelas $a$ e um). Se $a \gt 2$, o primeiro fator também é maior que um, e $a^{n} - 1$ seria composto. Logo $a = 2$.</p><p><b>(2) $n$ primo.</b> Se $n = rs$ com $r, s \gt 1$, a mesma fatoração com $2^{r}$ no lugar de $a$ dá $2^{n} - 1 = (2^{r} - 1)\big((2^{r})^{s-1} + \cdots + 1\big)$, com os dois fatores maiores que um ($2^{r} - 1 \geq 3$). Então $2^{n} - 1$ seria composto. Logo $n$ é primo. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Para quantos valores de $n$, de $1$ a $20$, o número $n^{2} + 1$ é primo?</p>`, fig: L(["n² + 1, com n de 1 a 20", "quantos primos?"]), num: 8,
        d1: `Se n é ímpar e maior que um, n² + 1 é par e maior que 2.`, d2: `Teste n = 1 e os pares. Atenção aos n terminados em 2 ou 8: n² + 1 termina em 5.`,
        resp: `8.`, sol: R`<p>$n = 1$ dá $2$, primo. Para $n$ ímpar maior que um, $n^{2} + 1$ é par: composto. Entre os pares: $2 \to 5$, $4 \to 17$, $6 \to 37$, $10 \to 101$, $14 \to 197$, $16 \to 257$, $20 \to 401$ são primos; $8 \to 65$, $12 \to 145$, $18 \to 325$ terminam em $5$. Total: $8$.</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove, sem fazer a divisão, que $641$ divide $F_5 = 2^{32} + 1$. Use que $641 = 5 \cdot 2^{7} + 1$ e $641 = 5^{4} + 2^{4}$.</p>`, fig: L(["641 = 5 · 2⁷ + 1", "641 = 5⁴ + 2⁴", "prove: 641 divide 2³² + 1"]),
        d1: `Trabalhe módulo 641: a primeira igualdade diz 5 · 2⁷ ≡ −1; a segunda, 5⁴ ≡ −2⁴.`, d2: `Eleve a primeira à quarta potência e troque 5⁴ por −2⁴.`,
        resp: `demonstração abaixo.`, sol: R`<p>Módulo $641$:</p><p><b>(1)</b> De $641 = 5 \cdot 2^{7} + 1$: $5 \cdot 2^{7} \equiv -1$. Elevando à quarta: $5^{4} \cdot 2^{28} \equiv 1$.</p><p><b>(2)</b> De $641 = 5^{4} + 2^{4}$: $5^{4} \equiv -2^{4}$.</p><p><b>(3)</b> Substituindo (2) em (1): $-2^{4} \cdot 2^{28} \equiv 1$, isto é, $2^{32} \equiv -1$. Logo $641$ divide $2^{32} + 1$. $\blacksquare$</p><p>(De fato $2^{32} + 1 = 641 \cdot 6\,700\,417$: o quinto número de Fermat é composto, embora o expoente seja potência de $2$.)</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Uma fórmula exata para π(n), e por que ela não serve",
      enun: R`<p>Para cada inteiro $j \geq 2$, defina</p>$$c(j) = \left\lfloor \frac{(j-1)! + 1}{j} \right\rfloor - \left\lfloor \frac{(j-1)!}{j} \right\rfloor .$$<p>(a) Prove que $c(j)$ vale um quando $j$ é primo e zero quando $j$ é composto. (b) Conclua que $\pi(n) = c(2) + c(3) + \cdots + c(n)$. (c) Por que essa fórmula, embora exata, é inútil para contar primos?</p>`,
      fig: L(["c(j) = ⌊((j − 1)! + 1) / j⌋ − ⌊(j − 1)! / j⌋", "c(j) = 1 se j é primo; 0 se não", "π(n) = c(2) + c(3) + … + c(n)"]),
      dicas: [R`Dois inteiros consecutivos $N$ e $N + 1$: os pisos de $N/j$ e $(N + 1)/j$ diferem exatamente quando $j$ divide $N + 1$. Aí entra o teorema de Wilson (tema ${F.ret("matematica/TNO04")}).`, R`Wilson e a recíproca: $j$ divide $(j - 1)! + 1$ se, e só se, $j$ é primo.`],
      sol: R`<p><b>(a)</b> Seja $N = (j - 1)!$. Os números $\lfloor N/j \rfloor$ e $\lfloor (N + 1)/j \rfloor$ contam quantos múltiplos positivos de $j$ há até $N$ e até $N + 1$. A diferença é um se $N + 1$ é múltiplo de $j$, e zero se não. Pelo teorema de Wilson e pela sua recíproca (tema ${F.ret("matematica/TNO04")}), $j$ divide $(j - 1)! + 1$ exatamente quando $j$ é primo. Logo $c(j)$ vale um nos primos e zero nos compostos.</p><p><b>Casos pequenos.</b> $j = 4$: $\lfloor 7/4 \rfloor - \lfloor 6/4 \rfloor$, que é zero. $j = 5$: $\lfloor 25/5 \rfloor - \lfloor 24/5 \rfloor = 5 - 4$. $j = 6$: $\lfloor 121/6 \rfloor - \lfloor 120/6 \rfloor = 20 - 20$.</p><p><b>(b)</b> Somando $c(j)$ de $2$ a $n$, cada primo contribui com um e cada composto com zero: a soma é o número de primos até $n$. $\blacksquare$</p><p><b>(c)</b> Para decidir se $31$ é primo, a fórmula pede $30!$, um número de $33$ algarismos; dividir $31$ por $2$, $3$ e $5$ resolve em três contas. A fórmula <b>reescreve</b> a definição de primo com fatoriais, sem trazer informação nova nem atalho. É a lição do tema: "existe uma fórmula para os primos?" tem resposta sim, várias; a pergunta que importa é se a fórmula é mais rápida que testar.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Projeto números primos · fórmulas</div><div class="q">Existe uma fórmula que só produza primos?</div><p>Este tema percorre as tentativas clássicas: polinômios que acertam dezenas de vezes seguidas, potências de 2 mais ou menos um, produtos de primos. Cada uma funciona por um tempo e quebra, e em cada caso dá para <b>demonstrar</b> por que tinha de quebrar. No fim aparece uma fórmula que nunca erra, e que mesmo assim não serve para nada.</p></div>${F.chute({ q: "n² + n + 41 dá um número primo para n = 0, 1, 2, …, 39. E para n = 40?", ops: ["Primo também: a fórmula funciona sempre", "Composto: 41 · 41", "Impossível saber sem um computador"], certa: 1, exp: "40² + 40 + 41 = 40 · 41 + 41 = 41 · 41. Quarenta acertos seguidos não provam nada sobre o seguinte." })}`),
      F.secao("polinomios", "Polinômios que parecem dar só primos", R`<p>(Clássico.) O polinômio $n^{2} + n + 41$ dá primos para $n = 0, 1, \ldots, 39$: $41, 43, 47, 53, 61, 71, \ldots, 1601$. Em $n = 40$ e $n = 41$ ele falha: $41^{2}$ e $41 \cdot 43$.</p>
        <div id="lab-caca"></div>
        ${F.demo("Com números primeiro", R`<p>$f(n) = n^{2} + n + 41$ tem $f(0) = 41$. Se $n$ é múltiplo de $41$, as três parcelas são múltiplas de $41$: $f(41) = 41 \cdot 43$ e $f(82) = 6847 = 41 \cdot 167$. De $41$ em $41$, a fórmula devolve múltiplos de $41$, para sempre.</p>`)}
        ${F.formula(R`f(a) = p \;\Longrightarrow\; p \text{ divide } f(a + kp) \text{ para todo inteiro } k`, "polinômio de coeficientes inteiros: o valor primo se repete como fator")}
        ${F.demo("Nenhum polinômio dá só primos", R`<p><b>Afirmação.</b> Não existe polinômio $f$, de coeficientes inteiros e grau pelo menos um, tal que $f(n)$ seja primo para todo inteiro $n \geq 0$.</p><p><b>Demonstração.</b> Suponha que exista, e seja $p = f(0)$, primo.</p><p><b>(1)</b> Para $k \geq 0$, os números $kp$ e $0$ têm o mesmo resto na divisão por $p$. Somas e produtos conservam restos (tema ${F.ret("matematica/TN03")}), então $f(kp)$ e $f(0)$ têm o mesmo resto: $f(kp)$ é múltiplo de $p$.</p><p><b>(2)</b> Por hipótese $f(kp)$ é primo; um primo múltiplo de $p$ é o próprio $p$. Logo $f(kp) = p$ para todo $k \geq 0$.</p><p><b>(3)</b> Então o polinômio $f(x) - p$ tem infinitas raízes ($0, p, 2p, \ldots$). Um polinômio não nulo de grau $d$ tem no máximo $d$ raízes; logo $f(x) - p$ é o polinômio nulo e $f$ é constante. Contradição com o grau ser pelo menos um. $\blacksquare$</p>`)}`),
      F.secao("potencias", "Potências de 2 mais ou menos um", R`<p>Outra ideia: procurar primos entre os vizinhos das potências de $2$.</p>
        ${F.formula(R`2^{n} - 1 \text{ primo} \;\Longrightarrow\; n \text{ primo} \qquad\qquad 2^{m} + 1 \text{ primo} \;\Longrightarrow\; m \text{ potência de } 2`, "condições necessárias (as voltas são falsas)")}
        ${F.demo("2ⁿ − 1 (números de Mersenne)", R`<p><b>Com números primeiro.</b> $2^{6} - 1 = 63$, e $6 = 2 \cdot 3$: $63 = (2^{2} - 1)(2^{4} + 2^{2} + 1) = 3 \cdot 21$.</p><p><b>Em geral.</b> Se $n = ab$, pondo $x = 2^{a}$: $2^{n} - 1 = x^{b} - 1 = (x - 1)(x^{b-1} + \cdots + x + 1)$. Logo $2^{a} - 1$ divide $2^{n} - 1$. Se $a, b \gt 1$, é um fator próprio, e $2^{n} - 1$ é composto. $\blacksquare$</p><p><b>A volta é falsa:</b> $11$ é primo e $2^{11} - 1 = 2047 = 23 \cdot 89$. Até $n = 31$, os expoentes que dão primo são $2, 3, 5, 7, 13, 17, 19, 31$.</p>`)}
        ${F.demo("2ᵐ + 1 e os números de Fermat", R`<p><b>Com números primeiro.</b> $2^{6} + 1 = 65$, e $6 = 2 \cdot 3$ com $3$ ímpar: $65 = (2^{2} + 1)(2^{4} - 2^{2} + 1) = 5 \cdot 13$.</p><p><b>Em geral:</b> se $m$ tem um fator ímpar maior que um, $2^{m} + 1$ é composto (problema 12). Sobram os expoentes que são potências de $2$: os <b>números de Fermat</b> $F_n = 2^{2^{n}} + 1$. Os cinco primeiros, $3, 5, 17, 257, 65\,537$, são primos. O sexto não é: $F_5 = 641 \cdot 6\,700\,417$ (problema 16).</p>`)}
        ${F.formula(R`F_0 \cdot F_1 \cdots F_{n-1} + 2 = F_n`, "identidade dos números de Fermat")}
        ${F.demo("A identidade, e mais uma prova de que há infinitos primos", R`<p><b>Com números primeiro.</b> $3 + 2 = 5$; $3 \cdot 5 + 2 = 17$; $3 \cdot 5 \cdot 17 + 2 = 257$.</p><p><b>Identidade.</b> $F_n - 2 = 2^{2^{n}} - 1 = \big(2^{2^{n-1}} - 1\big)\big(2^{2^{n-1}} + 1\big) = (F_{n-1} - 2) \cdot F_{n-1}$. Repetindo o passo até $F_0 - 2$, que vale um: $F_n - 2 = F_0 F_1 \cdots F_{n-1}$. $\blacksquare$</p><p><b>Consequência.</b> Se $d$ divide $F_k$ e $F_n$, com $k \lt n$, então $d$ divide o produto $F_0 \cdots F_{n-1}$ e divide $F_n$, logo divide a diferença, $2$. Como os $F$ são ímpares, $d$ vale um: dois números de Fermat diferentes não têm fator primo comum. Tomando um fator primo de cada $F_n$, obtêm-se <b>infinitos primos diferentes</b>. $\blacksquare$</p>`)}
        <div id="lab-pot"></div>`),
      F.secao("exata", "Fórmulas exatas que não ajudam", R`<p>O teorema de Wilson (tema ${F.ret("matematica/TNO04")}) diz que $j$ é primo exatamente quando $j$ divide $(j - 1)! + 1$. Com a função piso, isso vira uma fórmula para $\pi(n)$ (o chefão deste tema a demonstra):</p>
        ${F.formula(R`\pi(n) = \sum_{j=2}^{n} \left( \left\lfloor \frac{(j-1)! + 1}{j} \right\rfloor - \left\lfloor \frac{(j-1)!}{j} \right\rfloor \right)`, "exata para todo n, e inútil para calcular")}
        <p>Ela nunca erra. Mas, para saber se $31$ é primo, pede $30!$, que tem $33$ algarismos. Fórmulas assim existem aos montes; o que <b>não</b> se conhece é uma fórmula simples e rápida. Por isso a pergunta útil não é "existe fórmula?", e sim "a fórmula é mais rápida que testar?".</p>
        <table class="tb"><thead><tr><th>tentativa</th><th>até onde funciona</th><th>por que quebra</th></tr></thead><tbody>
        <tr><td>$n^{2} + n + 41$</td><td>$n$ de $0$ a $39$</td><td>todo valor primo $p$ volta como fator a cada $p$ passos (demonstrado)</td></tr>
        <tr><td>$2^{n} - 1$, $n$ primo</td><td>$n = 2, 3, 5, 7$</td><td>$2^{11} - 1 = 23 \cdot 89$; não há motivo para ser sempre primo</td></tr>
        <tr><td>$2^{2^{n}} + 1$</td><td>$n$ de $0$ a $4$</td><td>$F_5 = 641 \cdot 6\,700\,417$</td></tr>
        <tr><td>produto dos primeiros primos, mais um</td><td>$3, 7, 31, 211, 2311$</td><td>$30\,031 = 59 \cdot 509$; Euclides só garante um fator novo</td></tr>
        <tr><td>fórmula com Wilson</td><td>sempre</td><td>não quebra, mas custa mais que testar</td></tr>
        </tbody></table>`),
      F.secao("uso", "Como usar", R`<ol><li><b>Desconfie de padrões:</b> quarenta casos não são demonstração. Procure o motivo da falha, não mais casos.</li><li><b>Polinômio:</b> um valor $f(a) = p$ entrega múltiplos de $p$ em $a + p$, $a + 2p$, …</li><li><b>$a^{n} - 1$:</b> fatora por $a - 1$ e por $a^{d} - 1$ para $d$ divisor de $n$. <b>$a^{n} + 1$:</b> fatora por $a^{k} + 1$ quando $n / k$ é ímpar.</li><li><b>Números de Fermat:</b> são dois a dois sem fator comum; $F_n$ deixa resto $2$ por qualquer $F_k$ anterior.</li></ol>
        ${F.caixa("pegadinha", R`<p><b>Necessário não é suficiente.</b> "$2^{n} - 1$ primo obriga $n$ primo" não diz que $n$ primo dá $2^{n} - 1$ primo ($n = 11$). O mesmo com as potências de $2$ e $2^{m} + 1$ ($m = 32$).</p><p><b>"Ímpar" não é "primo".</b> $2^{9} - 1 = 511 = 7 \cdot 73$, com $9$ ímpar; e $2^{2} - 1 = 3$ é primo com expoente par.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Uma conjectura que acerta muitas vezes é um convite para duas coisas ao mesmo tempo: tentar demonstrar e tentar derrubar. Derrubar costuma ser mais barato, e o jeito de derrubar raramente é "testar o próximo": é achar a <b>estrutura</b> que obriga a falha, como o $41$ escondido em $n^{2} + n + 41$.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Aparecem em olimpíada: provar que certa expressão nunca (ou quase nunca) é prima, por fatoração; usar que números de Fermat são dois a dois primos entre si; e a identidade $x^{n} - 1 = (x - 1)(x^{n-1} + \cdots + 1)$ aplicada com $x$ igual a uma potência. O argumento do polinômio (valor primo que volta como fator) é cobrado tanto diretamente quanto disfarçado.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Para os números $2^{n} - 1$ existe um teste de primalidade próprio, o de Lucas e Lehmer, que decide com $n - 2$ passos de "elevar ao quadrado e subtrair $2$" (enunciado, não demonstrado aqui). E a pergunta "quantos valores primos um polinômio assume?" continua em aberto em casos simples: não se sabe, por exemplo, se $n^{2} + 1$ é primo infinitas vezes.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Polinômios:</b> nenhum polinômio não constante de coeficientes inteiros dá só primos (demonstrado). $n^{2} + n + 41$ acerta de $0$ a $39$.</li><li><b>$2^{n} - 1$ primo</b> obriga $n$ primo; a volta falha em $n = 11$.</li><li><b>$2^{m} + 1$ primo</b> obriga $m$ potência de $2$; a volta falha em $m = 32$.</li><li><b>Fermat:</b> $F_0 \cdots F_{n-1} + 2 = F_n$; dois a dois sem fator comum; daí, infinitos primos.</li><li><b>Fórmula exata</b> com Wilson: verdadeira e inútil. O critério é a rapidez, não a existência.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-caca"); e.outerHTML = F.lab("Polinômio caça-primos: n² + bn + c", "lab-caca"); SIM.olCacaPrimos(document.getElementById("lab-caca"), F);
    e = document.getElementById("lab-pot"); e.outerHTML = F.lab("2ⁿ − 1 e 2ⁿ + 1: quando dá primo?", "lab-pot"); SIM.olPotDois(document.getElementById("lab-pot"), F);
  },
});
