/* Matemática PRI03 · Meu caderno de investigação (projeto números primos; aba Olimpíada e demonstrações).
   Este tema NÃO traz as fórmulas do autor do site: traz o método, a bancada para testar qualquer fórmula em n e um caderno salvo no navegador (chave mat:caderno-primos) para ele registrar as dele.
   Problemas originais; os resultados conhecidos aparecem marcados como "clássico". Nenhum problema de prova real foi copiado. Sem história sem fonte.
   Números conferidos em Python (python3 tools/matematica/confere-olim.py):
   P1: n² + n + 11 falha em n = 10 (121). P2: 6n − 1 falha em n = 6 (35). P3: 6n + 1 falha em n = 4 (25). P4: 2ⁿ + 3 falha em n = 5 (35). P6: n⁴ + 4 só é primo em n = 1 (5).
   P7: n² − 79n + 1601 dá 80 primos para n de 0 a 79, mas só 40 diferentes (é f(n − 40), com f = n² + n + 41); em n = 80 vale 1681 = 41².
   P8: n! + 1 falha em n = 4 (25). P9: 2p + 1 falha no primo 7 (15). P11: 33 valores de n, de 0 a 99, com n² + n + 7 múltiplo de 3. P13: 5 primos entre 100 e 121.
   P15: n² + n + c atinge a fila máxima c − 1 para c = 2, 3, 5, 11, 17, 41 (seis valores até 60). P16: 4ⁿ + n⁴ = (n² + 2n·2ᵏ + 2·4ᵏ)(n² − 2n·2ᵏ + 2·4ᵏ) para n = 2k + 1, conferido até n = 59.
   Exemplos: n² + n + 7 em n = 1, 4, 7 dá 9, 27, 63; 5⁴ + 4 = 629 = 17 · 37; 2ⁿ + 3 é múltiplo de 5 quando n deixa resto um por 4, e de 7 quando n deixa resto 2 por 3.
   Chefão: em toda progressão de n primos com primeiro termo maior que n, a razão é múltipla de todo primo até n (busca com primeiro termo e razão até 150). 5, 11, 17, 23, 29 (razão 6) e 7, 37, 67, 97, 127, 157 (razão 30).
   Laboratórios (tests/ol/PRI03.js): a bancada contra contas feitas à parte; a espiral contra uma espiral montada de outro jeito; o caderno gravando, relendo e sem tocar em outra chave. */
F.registrar("matematica/PRI03", {
  retoma: ["PRI01", "PRI02", "DM01"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("PRI03", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Três jeitos de derrubar uma conjectura", casos: [
      { nome: "A arma dos restos", gerar: () => ({
        enun: R`<p>Conjectura: "$n^{2} + n + 7$ é primo para todo $n \geq 0$". Derrube-a e diga para quais $n$ ela falha com certeza.</p>`,
        fig: L(["n² + n + 7", "7, 9, 13, 19, 27, 37, 49, 63, …", "onde falha, e por quê?"]),
        passos: [R`<p>(i) <b>Casos pequenos:</b> $7, 9, 13, 19, 27, 37, 49, 63$. Já falha em $n$ igual a um ($9$), e de novo em $4$ ($27$) e em $7$ ($63$).</p>`,
          R`<p>(ii) <b>O padrão:</b> as falhas $9, 27, 63$ são múltiplos de $3$ e aparecem de $3$ em $3$.</p>`,
          R`<p>(iii) <b>O motivo:</b> se $n$ deixa resto um na divisão por $3$, então $n^{2} + n + 7$ deixa o resto de $1 + 1 + 7 = 9$, que é zero.</p>`,
          R`<p>(iv) <b>Conclusão:</b> para todo $n = 3k + 1$ o valor é múltiplo de $3$ e maior que $3$: composto. A fórmula falha infinitas vezes.</p>`],
        resp: R`Falha em todo $n$ da forma $3k + 1$: o valor é múltiplo de $3$.` }) },
      { nome: "A arma da fatoração", gerar: () => ({
        enun: R`<p>Conjectura: "$n^{4} + 4$ é primo para infinitos $n$". Teste $n = 5$ e explique o que acontece em geral.</p>`,
        fig: L(["n⁴ + 4", "n = 5: 629", "primo?"]),
        passos: [R`<p>(i) <b>Complete o quadrado:</b> $n^{4} + 4 = (n^{4} + 4n^{2} + 4) - 4n^{2} = (n^{2} + 2)^{2} - (2n)^{2}$.</p>`,
          R`<p>(ii) <b>Diferença de quadrados:</b> $n^{4} + 4 = (n^{2} + 2n + 2)(n^{2} - 2n + 2)$.</p>`,
          R`<p>(iii) <b>Em $n = 5$:</b> $(25 + 10 + 2)(25 - 10 + 2) = 37 \cdot 17 = 629$.</p>`,
          R`<p>(iv) <b>Em geral:</b> o fator menor é $(n - 1)^{2}$ mais um, que só vale um quando $n$ vale um. Para $n \geq 2$ os dois fatores são maiores que um.</p>`],
        resp: R`$629 = 17 \cdot 37$. A fórmula só dá primo em $n$ igual a um (o primo $5$).` }) },
      { nome: "A arma dos restos em potências", gerar: () => ({
        enun: R`<p>Conjectura: "$2^{n} + 3$ é primo para todo $n \geq 1$". Os primeiros valores são $5, 7, 11, 19, 35$. Ache uma família infinita de falhas.</p>`,
        fig: L(["2ⁿ + 3", "5, 7, 11, 19, 35, 67, 131, …", "família de falhas?"]),
        passos: [R`<p>(i) <b>A primeira falha:</b> $n = 5$ dá $35 = 5 \cdot 7$.</p>`,
          R`<p>(ii) <b>Restos das potências de $2$ por $5$:</b> $2, 4, 3, 1$ e repete, de $4$ em $4$ (porque $2^{4} = 16$ deixa resto um).</p>`,
          R`<p>(iii) <b>Quando $2^{n} + 3$ é múltiplo de $5$:</b> quando $2^{n}$ deixa resto $2$, isto é, quando $n$ deixa resto um na divisão por $4$: $n = 5, 9, 13, \ldots$ (em $n$ igual a um o valor é o próprio $5$).</p>`,
          R`<p>(iv) <b>Confira um:</b> $2^{9} + 3 = 515 = 5 \cdot 103$.</p>`],
        resp: R`Para $n = 4k + 1$ com $k \geq 1$, o valor é múltiplo de $5$ e maior que $5$.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Conjectura: "$n^{2} + n + 11$ é primo para todo $n \geq 0$". Qual é o menor contraexemplo?</p>`, fig: L(["n² + n + 11", "11, 13, 17, 23, 31, …", "menor n que falha = ?"]), num: 10,
        d1: `n² + n + 11 = n(n + 1) + 11.`, d2: `Quando n(n + 1) é múltiplo de 11 pela primeira vez (com n > 0)?`,
        resp: `10.`, sol: R`<p>Em $n = 10$: $10 \cdot 11 + 11 = 11^{2} = 121$. Antes disso os valores $11, 13, 17, 23, 31, 41, 53, 67, 83, 101$ são primos. O menor contraexemplo é $10$.</p>` }),
      P(2, "Físico", { enun: R`<p>Conjectura: "$6n - 1$ é primo para todo $n \geq 1$". Qual é o menor contraexemplo?</p>`, fig: L(["6n − 1", "5, 11, 17, 23, 29, …", "menor n que falha = ?"]), num: 6,
        d1: `Continue a lista.`, d2: `6 · 6 − 1 = 35.`,
        resp: `6.`, sol: R`<p>Os valores são $5, 11, 17, 23, 29$ e depois $35 = 5 \cdot 7$. O menor contraexemplo é $6$. (Todo primo maior que $3$ tem a forma $6n \pm 1$, mas a volta é falsa.)</p>` }),
      P(3, "Físico", { enun: R`<p>Conjectura: "$6n + 1$ é primo para todo $n \geq 1$". Qual é o menor contraexemplo?</p>`, fig: L(["6n + 1", "7, 13, 19, …", "menor n que falha = ?"]), num: 4,
        d1: `Continue a lista.`, d2: `6 · 4 + 1 = 25.`,
        resp: `4.`, sol: R`<p>Os valores são $7, 13, 19$ e depois $25 = 5^{2}$. O menor contraexemplo é $4$.</p>` }),
      P(4, "Físico", { enun: R`<p>Conjectura: "$2^{n} + 3$ é primo para todo $n \geq 1$". Qual é o menor contraexemplo?</p>`, fig: L(["2ⁿ + 3", "5, 7, 11, 19, …", "menor n que falha = ?"]), num: 5,
        d1: `Calcule até 2⁵ + 3.`, d2: `32 + 3 = 35.`,
        resp: `5.`, sol: R`<p>Os valores são $5, 7, 11, 19$ e depois $35 = 5 \cdot 7$. O menor contraexemplo é $5$.</p>` }),
      P(5, "Físico", { enun: R`<p>Qual das fórmulas abaixo dá um número primo para <b>infinitos</b> valores inteiros $n \geq 0$?</p>`, fig: L(["quatro delas caem por um", "argumento de divisibilidade", "qual sobra?"]),
        alts: [`$n^{2} + n + 2$`, `$9n + 6$`, `$n^{3} - n + 3$`, `$4n + 3$`, `$n^{4} + 4$`], certa: "D",
        d1: `Procure, em cada uma, um fator que aparece sempre: 2, 3, ou uma fatoração.`, d2: `n² + n é par; 9n + 6 é múltiplo de 3; n³ − n é múltiplo de 3; n⁴ + 4 fatora.`,
        resp: `D.`, sol: R`<p>$n^{2} + n + 2$ é sempre par (só vale $2$ em $n = 0$). $9n + 6$ é múltiplo de $3$ e maior que $3$. $n^{3} - n = (n - 1)n(n + 1)$ é múltiplo de $3$, então $n^{3} - n + 3$ também (só vale $3$ em $n = 0$ e em $n$ igual a um). $n^{4} + 4$ fatora (exemplo 2). Já os primos da forma $4n + 3$ são infinitos (tema ${F.ret("matematica/PRI01")}, problema 13).</p>` }),
      P(6, "Físico", { enun: R`<p>Existe um único inteiro $n \geq 1$ para o qual $n^{4} + 4$ é primo. Qual é esse primo?</p>`, fig: L(["n⁴ + 4 = (n² + 2n + 2)(n² − 2n + 2)", "primo só uma vez", "qual primo?"]), num: 5,
        d1: `Um produto de dois inteiros positivos só é primo se um dos fatores vale um.`, d2: `n² − 2n + 2 = (n − 1)² + 1.`,
        resp: `5.`, sol: R`<p>Pela fatoração, o número só pode ser primo se o fator menor, $(n - 1)^{2} + 1$, valer um: isso pede $n$ igual a um. Aí o valor é $1 + 4 = 5$, primo.</p>` }),
      P(7, "Físico", { enun: R`<p>O polinômio $g(n) = n^{2} - 79n + 1601$ dá um primo para cada $n$ de $0$ a $79$: oitenta acertos seguidos. Quantos primos <b>diferentes</b> aparecem nessa lista?</p>`, fig: L(["g(n) = n² − 79n + 1601", "primo para n = 0, 1, …, 79", "quantos primos diferentes?"]), num: 40,
        d1: `Compare g(0) com g(79), e g(1) com g(78).`, d2: `g(n) = g(79 − n): a lista vai e volta.`,
        resp: `40.`, sol: R`<p>Vale $g(79 - n) = g(n)$ (a parábola é simétrica em torno de $39{,}5$). Então os valores de $n = 40$ a $79$ repetem os de $n = 39$ a $0$. Mais que isso: $g(n) = f(n - 40)$, com $f(m) = m^{2} + m + 41$; a lista é a dos $40$ primos de $f$, cada um duas vezes. Aparecem $40$ primos diferentes.</p>` }),
      P(8, "Físico", { enun: R`<p>Conjectura: "$n! + 1$ é primo para todo $n \geq 1$". Qual é o menor contraexemplo?</p>`, fig: L(["n! + 1", "2, 3, 7, …", "menor n que falha = ?"]), num: 4,
        d1: `Calcule 4! + 1.`, d2: `25 = 5².`,
        resp: `4.`, sol: R`<p>Os valores são $2, 3, 7$ e depois $4! + 1 = 25 = 5^{2}$. O menor contraexemplo é $4$. (Pelo teorema de Wilson, $5$ divide $4! + 1$: tema ${F.ret("matematica/TNO04")}.)</p>` }),
      P(9, "Físico", { enun: R`<p>Conjectura: "se $p$ é primo, então $2p + 1$ é primo". Qual é o menor primo $p$ que serve de contraexemplo?</p>`, fig: L(["p primo ⇒ 2p + 1 primo?", "2 → 5, 3 → 7, 5 → 11, …", "menor p que falha = ?"]), num: 7,
        d1: `Continue: p = 7.`, d2: `2 · 7 + 1 = 15.`,
        resp: `7.`, sol: R`<p>Os casos $2 \to 5$, $3 \to 7$, $5 \to 11$ dão primos; $7 \to 15 = 3 \cdot 5$. O menor contraexemplo é $7$.</p>` }),
      P(10, "Físico", { enun: R`<p>A conjectura "$f(n)$ é primo para todo $n \geq 0$" foi testada no computador de $n = 0$ a $n = 1000$, sem nenhuma falha. O que isso demonstra?</p>`, fig: L(["testado de 0 a 1000", "nenhuma falha", "o que está demonstrado?"]),
        alts: [`Nada sobre os $n$ maiores que $1000$: só uma demonstração cobre todos.`, `Que a conjectura vale para todo $n$.`, `Que a conjectura vale para quase todo $n$.`, `Que a conjectura é falsa, porque nenhuma fórmula dá só primos.`, `Que $f$ não é um polinômio.`], certa: "A",
        d1: `Lembre de n² + n + 41 e de n² − 79n + 1601.`, d2: `Um teste é uma lista finita de casos; "para todo" fala de infinitos.`,
        resp: `A.`, sol: R`<p>O teste mostra exatamente o que foi testado: os $1001$ casos. Não demonstra o "para todo" (uma falha pode estar em $1001$), nem a falsidade (o enunciado não diz que tipo de fórmula $f$ é). No caderno, isso se anota como "em teste, sem falha até $1000$", e não como "demonstrada".</p>` }),
      P(11, "Máximo", { enun: R`<p>Para quantos valores de $n$, de $0$ a $99$, o número $n^{2} + n + 7$ é múltiplo de $3$?</p>`, fig: L(["n² + n + 7", "n de 0 a 99", "múltiplo de 3: quantas vezes?"]), num: 33,
        d1: `Só importa o resto de n por 3: teste os restos 0, 1 e 2.`, d2: `Resto 0 dá 7; resto um dá 9; resto 2 dá 13. Conte os n = 3k + 1 até 99.`,
        resp: `33.`, sol: R`<p>O resto de $n^{2} + n + 7$ por $3$ só depende do resto de $n$: com resto $0$, é o de $7$; com resto um, o de $9$, que é zero; com resto $2$, o de $13$. Então é múltiplo de $3$ exatamente quando $n = 3k + 1$: $n = 1, 4, 7, \ldots, 97$, que são $33$ valores.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove que $n^{4} + 4$ é composto para todo inteiro $n \geq 2$.</p>`, fig: L(["n⁴ + 4", "n ≥ 2", "prove: composto"]),
        d1: `Some e subtraia 4n² para completar um quadrado.`, d2: `Depois, diferença de quadrados; mostre que os dois fatores são maiores que um.`,
        resp: `demonstração abaixo.`, sol: R`<p>$n^{4} + 4 = (n^{2} + 2)^{2} - (2n)^{2} = (n^{2} + 2n + 2)(n^{2} - 2n + 2)$.</p><p>O segundo fator é $(n - 1)^{2} + 1$; para $n \geq 2$ ele vale pelo menos $2$. O primeiro é ainda maior. Logo $n^{4} + 4$ é produto de dois inteiros maiores que um: composto. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Uma conjectura em aberto diz que entre dois quadrados consecutivos, $n^{2}$ e $(n + 1)^{2}$, há sempre pelo menos um primo. Quantos primos há entre $10^{2}$ e $11^{2}$?</p>`, fig: L(["entre n² e (n + 1)² há primo?", "n = 10: entre 100 e 121", "quantos primos?"]), num: 5,
        d1: `Um composto menor que 121 tem fator primo 2, 3, 5 ou 7.`, d2: `Teste os ímpares de 101 a 119 que não terminam em 5.`,
        resp: `5.`, sol: R`<p>Entre $100$ e $121$: $101, 103, 107, 109, 113$ são primos; caem $111 = 3 \cdot 37$, $117 = 9 \cdot 13$, $119 = 7 \cdot 17$. São $5$. (O site conferiu a conjectura para $n$ até $2000$; conferir não é demonstrar, e quando este tema foi escrito o site não conhecia demonstração.)</p>` }),
      P(14, "Máximo", { enun: R`<p>Seja $c \geq 2$ um inteiro. Prove que a fila inicial de primos de $n^{2} + n + c$ (os valores em $n = 0, 1, 2, \ldots$ até a primeira falha) tem no máximo $c - 1$ termos.</p>`, fig: L(["n² + n + c, com c ≥ 2", "fila inicial de primos", "prove: no máximo c − 1 termos"]),
        d1: `Procure um n, não maior que c − 1, em que o valor é com certeza composto.`, d2: `Calcule o valor em n = c − 1.`,
        resp: `demonstração abaixo.`, sol: R`<p>Em $n = c - 1$: $(c - 1)^{2} + (c - 1) + c = (c - 1) \cdot c + c = c^{2}$.</p><p>Como $c \geq 2$, $c^{2}$ é composto. Então a fila quebra em $n = c - 1$ ou antes: os valores primos seguidos são, no máximo, os de $n = 0, 1, \ldots, c - 2$, que são $c - 1$ termos. $\blacksquare$</p><p>(Com $c = 41$ a fila atinge o máximo, $40$; com $c = 7$ ela para logo, em $n$ igual a um.)</p>` }),
      P(15, "Máximo", { enun: R`<p>Pelo problema 14, a fila inicial de $n^{2} + n + c$ tem no máximo $c - 1$ primos. Para quantos valores de $c$, de $2$ a $60$, a fila atinge exatamente esse máximo? (Investigação: use o laboratório dos polinômios do tema anterior ou a bancada deste tema.)</p>`, fig: L(["n² + n + c, com c de 2 a 60", "fila = c − 1 (o máximo)", "quantos valores de c?"]), num: 6,
        d1: `c precisa ser primo (o valor em n = 0 é c). Se c é par e maior que 2, já falha.`, d2: `Teste os primos até 60. Os que servem começam com 2, 3, 5, …`,
        resp: `6.`, sol: R`<p>Testando cada $c$ (o valor em $n = 0$ é $c$, então só primos têm chance): a fila chega a $c - 1$ para $c = 2, 3, 5, 11, 17$ e $41$, e para nenhum outro até $60$. São $6$ valores. Por exemplo, $c = 7$ falha em $n$ igual a um ($9$), $c = 13$ também ($15$), $c = 19$ também ($21$). (Resultado de busca feita pelo site, não de demonstração.)</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove que $4^{n} + n^{4}$ é composto para todo inteiro $n \geq 2$.</p>`, fig: L(["4ⁿ + n⁴", "n ≥ 2", "prove: composto"]),
        d1: `Separe: n par e n ímpar. O caso par é imediato.`, d2: `n ímpar: n = 2k + 1 e 4ⁿ = 4 · (2ᵏ)⁴. Use a⁴ + 4b⁴ = (a² + 2ab + 2b²)(a² − 2ab + 2b²).`,
        resp: `demonstração abaixo.`, sol: R`<p><b>$n$ par.</b> As duas parcelas são pares e a soma é maior que $2$: composto.</p><p><b>$n$ ímpar, $n = 2k + 1$ com $k \geq 1$.</b> Então $4^{n} = 4 \cdot 4^{2k} = 4 \cdot (2^{k})^{4}$. Com $a = n$ e $b = 2^{k}$, vale a identidade (a mesma do problema 12, com $b$ no lugar do número um)</p>$$a^{4} + 4b^{4} = (a^{2} + 2b^{2})^{2} - (2ab)^{2} = (a^{2} + 2ab + 2b^{2})(a^{2} - 2ab + 2b^{2}).$$<p>O fator menor é $(a - b)^{2} + b^{2}$, que vale pelo menos $b^{2} \geq 4$. Os dois fatores são maiores que um: composto. $\blacksquare$</p><p>(Em $n$ igual a um o valor é $5$, primo: aí $b$ vale um e o fator menor também.)</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Primos em fila: por que as razões são 6, 30, 210…",
      enun: R`<p>Os primos $5, 11, 17, 23, 29$ estão em progressão aritmética de razão $6$; os primos $7, 37, 67, 97, 127, 157$, de razão $30$. Investigue e prove:</p><p><b>Se $n$ primos estão em progressão aritmética de razão $d \gt 0$ e o primeiro termo é maior que $n$, então $d$ é múltiplo de todo primo $q \leq n$.</b></p><p>Depois explique por que não existe progressão aritmética infinita (de razão positiva) formada só por primos.</p>`,
      fig: L(["5, 11, 17, 23, 29 (razão 6)", "7, 37, 67, 97, 127, 157 (razão 30)", "prove: a razão é múltipla de todo primo ≤ n"]),
      dicas: [R`Fixe um primo $q \leq n$ e suponha que $q$ não divide $d$. Olhe os restos por $q$ dos $q$ primeiros termos.`, R`Se $q$ não divide $d$, os termos $a, a + d, \ldots, a + (q - 1)d$ têm restos todos diferentes: um deles é múltiplo de $q$.`],
      sol: R`<p><b>Casos pequenos.</b> Três primos maiores que $3$ em progressão: a razão é múltipla de $2$ (senão haveria um par) e de $3$ (senão um dos três seria múltiplo de $3$). De fato, $5, 11, 17$ e $7, 13, 19$ têm razão $6$.</p><p><b>Demonstração.</b> Sejam $a, a + d, \ldots, a + (n - 1)d$ os primos, com $a \gt n$, e seja $q \leq n$ um primo. Suponha que $q$ não divide $d$.</p><p><b>(1)</b> Os $q$ primeiros termos, $a + id$ com $i = 0, 1, \ldots, q - 1$, existem (porque $q \leq n$) e têm restos diferentes na divisão por $q$: se $a + id$ e $a + jd$ tivessem o mesmo resto, $q$ dividiria $(i - j)d$; como $q$ é primo e não divide $d$, dividiria $i - j$, impossível para $0 \lt |i - j| \lt q$.</p><p><b>(2)</b> São $q$ restos diferentes, logo todos os restos aparecem, inclusive o zero: algum termo é múltiplo de $q$.</p><p><b>(3)</b> Esse termo é primo, logo é o próprio $q$. Mas todo termo é pelo menos $a \gt n \geq q$. Contradição.</p><p>Logo $q$ divide $d$. $\blacksquare$</p><p><b>Sem progressão infinita.</b> Se $a, a + d, a + 2d, \ldots$ fossem todos primos, o termo de índice $a$ seria $a + a \cdot d = a(1 + d)$, produto de dois números maiores que um. $\blacksquare$</p><p><b>Leitura para o caderno.</b> O resultado explica o padrão antes de qualquer busca: filas de $5$ ou $6$ primos pedem razão múltipla de $2 \cdot 3 \cdot 5 = 30$ (a de razão $6$ só existe porque começa no próprio $5$); filas de $7$ a $10$ primos, razão múltipla de $210$. Saber onde <b>não</b> procurar poupa quase todo o trabalho.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Projeto números primos · o caderno</div><div class="q">Tenho uma fórmula que parece dar primos. Como investigar direito?</div><p>Este tema é uma bancada de trabalho. Ele não traz fórmulas prontas do autor do site: traz o <b>método</b> (conjecturar, tentar derrubar, só então tentar demonstrar), uma bancada que testa qualquer fórmula em $n$, uma espiral para enxergar padrões e um caderno, salvo neste navegador, para registrar cada conjectura e o que aconteceu com ela.</p></div>${F.chute({ q: "n² + n + 41 dá 40 primos seguidos. Já n² − 79n + 1601 dá 80 primos seguidos (n de 0 a 79). A segunda fórmula é melhor?", ops: ["Sim: acerta o dobro", "Não: são os mesmos 40 primos, cada um duas vezes", "Não dá para comparar"], certa: 1, exp: "n² − 79n + 1601 é a primeira fórmula deslocada: g(n) = f(n − 40). A lista desce de 1601 até 41 e sobe de volta. Antes de comemorar um recorde, conte os primos diferentes." })}`),
      F.secao("metodo", "O método: cinco passos", R`<ol><li><b>Escrever com precisão.</b> "Para todo $n \geq 0$" ou "para infinitos $n$"? Qual é a fórmula, exatamente? Uma conjectura vaga não pode ser derrubada nem demonstrada.</li><li><b>Casos pequenos.</b> Calcular os primeiros valores à mão. Metade das conjecturas morre aqui.</li><li><b>Tentar derrubar.</b> Usar as armas da próxima seção: restos, fatoração, valores especiais, repetição.</li><li><b>Se resistir, perguntar por quê.</b> Uma conjectura que sobrevive aos ataques merece uma tentativa de demonstração, e o motivo da resistência costuma ser a ideia da demonstração.</li><li><b>Registrar.</b> Anotar o estado honesto: em teste (até onde), derrubada (com o contraexemplo) ou demonstrada (com a demonstração escrita).</li></ol>
        <div id="lab-bancada"></div>
        <p><b>Como escrever na bancada:</b> potência com <b>^</b> (n^2), multiplicação colada ou com <b>*</b> (6n, 2*n), parênteses à vontade, divisão com <b>/</b>. A letra é sempre $n$. Fatorial não é aceito.</p>`),
      F.secao("armas", "Armas para derrubar", R`<table class="tb"><thead><tr><th>arma</th><th>o que procurar</th><th>exemplo</th></tr></thead><tbody>
        <tr><td>restos</td><td>uma classe de $n$ que dá sempre múltiplo de um primo pequeno</td><td>$n^{2} + n + 7$ com $n = 3k + 1$</td></tr>
        <tr><td>paridade</td><td>a fórmula é sempre par?</td><td>$n^{2} + n + 2$</td></tr>
        <tr><td>fatoração</td><td>a expressão é um produto disfarçado</td><td>$n^{4} + 4$</td></tr>
        <tr><td>valor especial</td><td>$n$ igual ao termo constante, ou vizinho dele</td><td>$n^{2} + n + c$ em $n = c - 1$ dá $c^{2}$</td></tr>
        <tr><td>repetição</td><td>os acertos são primos diferentes?</td><td>$n^{2} - 79n + 1601$</td></tr>
        <tr><td>tamanho</td><td>a fórmula cresce rápido demais para ser testada?</td><td>$2^{2^{n}} + 1$: só cinco valores cabem na conta à mão</td></tr>
        </tbody></table>
        ${F.demo("A arma dos restos, com números primeiro", R`<p>$f(n) = n^{2} + n + 7$. Basta testar um representante de cada resto por $3$: $f(0) = 7$, $f(1) = 9$, $f(2) = 13$. O do meio é múltiplo de $3$. Então $f(4), f(7), f(10), \ldots$ também são: $27, 63, 117$.</p>`)}
        ${F.formula(R`f \text{ polinômio de coeficientes inteiros},\; q \text{ divide } f(r) \;\Longrightarrow\; q \text{ divide } f(r + kq) \text{ para todo } k`, "a arma dos restos: testar r = 0, 1, …, q − 1 decide todos os n")}
        ${F.demo("Em geral", R`<p>Se $n$ e $r$ têm o mesmo resto na divisão por $q$, então somas e produtos feitos com $n$ têm o mesmo resto que os feitos com $r$ (tema ${F.ret("matematica/TN03")}). Um polinômio de coeficientes inteiros só faz somas e produtos; logo $f(n)$ e $f(r)$ têm o mesmo resto por $q$. Se $q$ divide $f(r)$, divide $f(r + kq)$ para todo $k$. $\blacksquare$</p><p>Para potências, o período muda: os restos de $2^{n}$ por $5$ repetem de $4$ em $4$, e por $7$ de $3$ em $3$ (exemplo 3). A bancada procura as duas coisas.</p>`)}
        ${F.formula(R`a^{4} + 4b^{4} = (a^{2} + 2ab + 2b^{2})(a^{2} - 2ab + 2b^{2})`, "uma fatoração que não se vê à primeira vista")}
        ${F.demo("A fatoração escondida", R`<p><b>Com números primeiro.</b> $3^{4} + 4 = 85 = 17 \cdot 5$, e $17 = 9 + 6 + 2$, $5 = 9 - 6 + 2$.</p><p><b>Em geral.</b> $a^{4} + 4b^{4} = (a^{4} + 4a^{2}b^{2} + 4b^{4}) - 4a^{2}b^{2} = (a^{2} + 2b^{2})^{2} - (2ab)^{2}$, e a diferença de quadrados fatora. $\blacksquare$</p>`)}`),
      F.secao("espiral", "Enxergar padrões: a espiral", R`<p>Escreva os inteiros em espiral a partir de um centro e pinte os primos. Aparecem trechos de diagonais cheios de primos. O motivo é aritmético: ao longo de uma diagonal, o número é um polinômio do 2º grau na distância ao centro. Uma diagonal rica em primos é um polinômio rico em primos, e os campeões do tema ${F.ret("matematica/PRI02")} aparecem ao trocar o número do centro.</p>
        <div id="lab-espiral"></div>
        ${F.caixa("pegadinha", R`<p><b>Um desenho não é uma demonstração.</b> O olho acha linhas até em pontos sorteados. A espiral serve para <b>sugerir</b> conjecturas ("esta diagonal é boa"); a bancada e as armas é que decidem.</p>`, "Pegadinha")}`),
      F.secao("caderno", "O caderno", R`<p>Cada anotação tem a conjectura, uma observação e um de três estados. A regra é a da honestidade: <b>em teste</b> (diga até onde testou), <b>derrubada</b> (anote o contraexemplo ou o argumento) e <b>demonstrada</b> (só quando a demonstração está escrita).</p>
        <div id="lab-caderno"></div>
        <p>O caderno fica guardado só neste navegador, junto com o progresso do site, e entra no arquivo de exportar e importar. O site não manda essas anotações para lugar nenhum.</p>`),
      F.secao("uso", "Como usar", R`<ol><li>Anote a conjectura no caderno <b>antes</b> de testar, com o "para todo" ou o "para infinitos" escrito.</li><li>Passe na bancada. Olhe a primeira falha, os primos diferentes e o aviso da arma dos restos.</li><li>Se a bancada não derrubar, mude o começo ($n$ inicial) e tente as outras armas à mão.</li><li>Atualize o estado no caderno, com a observação.</li></ol>
        ${F.caixa("pegadinha", R`<p><b>Recorde de acertos não é qualidade.</b> $n^{2} - 79n + 1601$ acerta $80$ vezes repetindo $40$ primos.</p><p><b>"Não achei contraexemplo" não é "não existe".</b> A bancada testa $60$ valores e para em um trilhão.</p><p><b>Fórmula que usa os próprios primos.</b> Uma fórmula que precisa da lista dos primos para funcionar não descobre primos: devolve o que recebeu.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Quem investiga de verdade passa mais tempo tentando <b>destruir</b> a própria ideia do que defendendo. Cada conjectura derrubada deixa uma ferramenta: a queda de $n^{2} + n + 7$ ensina a olhar restos por $3$; a de $n^{4} + 4$, a desconfiar de somas que são diferenças de quadrados disfarçadas. O caderno de derrubadas vale tanto quanto o de demonstradas.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Problemas do tipo "prove que tal expressão nunca é prima" ou "ache todos os $n$ para os quais é prima" são exatamente este tema em miniatura: casos pequenos, um padrão (resto ou fatoração) e a demonstração. O treino de investigar por conta própria é o que faz o padrão aparecer rápido na prova.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Na pesquisa em teoria dos números, o computador faz o papel da bancada: gera dados, sugere conjecturas e derruba as falsas. Mas o resultado só entra na matemática com demonstração. Várias perguntas simples de enunciar continuam em aberto, como a dos primos entre quadrados consecutivos (problema 13) e a dos primos gêmeos (tema ${F.ret("matematica/PRI01")}).</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Método:</b> escrever com precisão → casos pequenos → tentar derrubar → procurar o porquê → registrar.</li><li><b>Restos:</b> para polinômio de coeficientes inteiros, testar $r = 0, \ldots, q - 1$ decide todos os $n$ (demonstrado).</li><li><b>Fatoração:</b> $a^{4} + 4b^{4} = (a^{2} + 2ab + 2b^{2})(a^{2} - 2ab + 2b^{2})$.</li><li><b>Valor especial:</b> $n^{2} + n + c$ vale $c^{2}$ em $n = c - 1$: a fila tem no máximo $c - 1$ primos.</li><li><b>Repetição:</b> contar primos diferentes, não acertos.</li><li><b>Estados:</b> em teste, derrubada, demonstrada. Teste não é demonstração.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil: conjecturas para derrubar e para provar. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-bancada"); e.outerHTML = F.lab("Bancada de testes: a sua fórmula contra os primos", "lab-bancada"); SIM.olBancada(document.getElementById("lab-bancada"), F);
    e = document.getElementById("lab-espiral"); e.outerHTML = F.lab("Espiral dos primos: mude o número do centro", "lab-espiral"); SIM.olEspiral(document.getElementById("lab-espiral"), F);
    e = document.getElementById("lab-caderno"); e.outerHTML = F.lab("Caderno de conjecturas (fica salvo neste navegador)", "lab-caderno"); SIM.olCaderno(document.getElementById("lab-caderno"), F);
  },
});
