/* Matemática PRI01 · Distribuição dos primos (projeto números primos; aba Olimpíada e demonstrações).
   Problemas originais; os resultados conhecidos aparecem marcados como "clássico". Nenhum problema de prova real foi copiado. Nenhuma afirmação histórica (datas, autores de demonstrações) entra no texto.
   Teoremas ENUNCIADOS e não demonstrados aqui (dito no texto): teorema dos números primos, postulado de Bertrand, teorema de Dirichlet. A conjectura dos primos gêmeos aparece como conjectura.
   Números conferidos em Python (python3 tools/matematica/confere-olim.py), todos por crivo:
   π(10) = 4, π(100) = 25, π(1000) = 168, π(10⁴) = 1229, π(10⁵) = 9592, π(10⁶) = 78 498; x / ln x: 4,3; 21,7; 144,8; 1085,7; 8685,9; 72 382,4; razões 0,921; 1,151; 1,161; 1,132; 1,104; 1,084.
   Até 100 sem fator 2, 3, 5, 7: 22 = 25 − 4 + 1. Até 60 sem fator 2, 3, 5: 16; π(60) = 17. 221 = 13 · 17. 5! + 2, …, 5! + 5 = 122, 123, 124, 125. 7! + 2, …, 7! + 7 = 5042 a 5047.
   P1: 15. P2: 6 (101, 103, 107, 109, 113, 127). P3: 8. P4: 8 pares. P5: 30031 = 59 · 509. P6: 209 = 11 · 19 → 11. P7: 26. P8: 8 (de 89 a 97). P9: 90. P12: 4 (121, 143, 169, 187). P14: 3 + 13 + 17 = 33. P16: 23.
   Chefão: pₙ ≤ 2^(2^(n−1)) conferido para n até 12; π(x) > log₂(log₂ x) conferido até 10⁶.
   Laboratórios (tests/ol/PRI01.js): o crivo contra divisão por tentativa; a contagem contra outra contagem feita à parte. */
F.registrar("matematica/PRI01", {
  retoma: ["TN01", "DM02", "TNO03"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("PRI01", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Testar, contar e construir lacunas", casos: [
      { nome: "Testar se um número é primo", gerar: () => ({
        enun: R`<p>O número $221$ é primo?</p>`,
        fig: L(["221 é primo?", "basta testar os primos até a raiz", "14² = 196 e 15² = 225"]),
        passos: [R`<p>(i) <b>Até onde testar:</b> $14^{2} = 196$ e $15^{2} = 225$, então $\sqrt{221}$ está entre $14$ e $15$. Bastam os primos até $14$: $2, 3, 5, 7, 11, 13$.</p>`,
          R`<p>(ii) <b>Os fáceis:</b> $221$ é ímpar; a soma dos algarismos é $5$ (não é múltiplo de $3$); não termina em $0$ nem em $5$.</p>`,
          R`<p>(iii) <b>Por $7$ e por $11$:</b> $221 = 7 \cdot 31 + 4$ e $221 = 11 \cdot 20 + 1$. Não dividem.</p>`,
          R`<p>(iv) <b>Por $13$:</b> $13 \cdot 17 = 221$. Divide.</p>`],
        resp: R`Não: $221 = 13 \cdot 17$.` }) },
      { nome: "Contar primos sem listar todos", gerar: () => ({
        enun: R`<p>Use a contagem dos números sem fator $2$, $3$ ou $5$ para achar quantos primos há até $60$.</p>`,
        fig: L(["de 1 a 60", "tirar os múltiplos de 2, de 3 e de 5", "quantos primos?"]),
        passos: [R`<p>(i) <b>Inclusão e exclusão:</b> múltiplos de $2$: $30$; de $3$: $20$; de $5$: $12$; de $6$: $10$; de $10$: $6$; de $15$: $4$; de $30$: $2$. Com algum dos três fatores: $30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$.</p>`,
          R`<p>(ii) <b>Sem nenhum dos três:</b> $60 - 44 = 16$ números.</p>`,
          R`<p>(iii) <b>Quem são:</b> o número um (que não é primo), os primos maiores que $5$ e os compostos formados só por primos a partir de $7$. Até $60$, o único composto assim é $7 \cdot 7 = 49$ (o seguinte seria $7 \cdot 11 = 77$).</p>`,
          R`<p>(iv) <b>Conte:</b> primos maiores que $5$: $16 - 2 = 14$. Somando $2$, $3$ e $5$: $17$.</p>`],
        resp: R`Há $17$ primos até $60$.` }) },
      { nome: "Construir uma fila de compostos", gerar: () => ({
        enun: R`<p>Escreva seis números consecutivos, todos compostos, usando $7!$. Depois compare com a primeira fila de seis compostos consecutivos que existe.</p>`,
        fig: L(["7! = 5040", "7! + 2, 7! + 3, …, 7! + 7", "todos compostos?"]),
        passos: [R`<p>(i) <b>A fila:</b> $5042, 5043, 5044, 5045, 5046, 5047$.</p>`,
          R`<p>(ii) <b>Por que são compostos:</b> $7!$ é múltiplo de $2, 3, \ldots, 7$. Então $7! + k$ é múltiplo de $k$, para $k$ de $2$ a $7$, e é maior que $k$.</p>`,
          R`<p>(iii) <b>A primeira fila:</b> depois do primo $89$, o primo seguinte é $97$. Os números de $90$ a $96$ são sete compostos seguidos; os seis primeiros deles já formam uma fila.</p>`,
          R`<p>(iv) <b>Leitura:</b> a construção com fatorial prova que <b>existem</b> filas de qualquer tamanho, mas não acha a primeira: ela aparece muito antes.</p>`],
        resp: R`$5042$ a $5047$ pela construção; a primeira fila de seis compostos começa em $90$.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Quantos primos há até $50$, isto é, quanto vale $\pi(50)$?</p>`, fig: L(["π(50) = ?", "2, 3, 5, 7, 11, …"]), num: 15,
        d1: `Liste por dezenas: até 10, de 11 a 20, e assim por diante.`, d2: `4 + 4 + 2 + 2 + 3.`,
        resp: `15.`, sol: R`<p>Por dezenas: $2, 3, 5, 7$ (quatro); $11, 13, 17, 19$ (quatro); $23, 29$ (dois); $31, 37$ (dois); $41, 43, 47$ (três). Ao todo, $15$.</p>` }),
      P(2, "Físico", { enun: R`<p>Quantos primos há entre $100$ e $130$?</p>`, fig: L(["100 < p < 130", "quantos primos?"]), num: 6,
        d1: `A raiz de 130 é menor que 12: bastam os testes por 2, 3, 5, 7 e 11.`, d2: `Sobram os ímpares que não terminam em 5 e não são múltiplos de 3, 7, 11.`,
        resp: `6.`, sol: R`<p>Como $12^{2} = 144 \gt 130$, um composto nessa faixa tem fator $2$, $3$, $5$, $7$ ou $11$. Tirando esses, sobram $101, 103, 107, 109, 113, 127$: seis primos. (Caíram, por exemplo, $119 = 7 \cdot 17$ e $121 = 11^{2}$.)</p>` }),
      P(3, "Físico", { enun: R`<p>Para decidir se $397$ é primo dividindo só por primos, quantas divisões bastam, no máximo?</p>`, fig: L(["397 é primo?", "19² = 361 e 20² = 400", "quantos primos testar?"]), num: 8,
        d1: `Basta testar os primos até a raiz de 397.`, d2: `A raiz está entre 19 e 20. Conte os primos até 19.`,
        resp: `8.`, sol: R`<p>Como $19^{2} = 361$ e $20^{2} = 400$, bastam os primos até $19$: $2, 3, 5, 7, 11, 13, 17, 19$. São $8$ divisões. (Nenhuma é exata: $397$ é primo.)</p>` }),
      P(4, "Físico", { enun: R`<p>Dois primos que diferem de $2$ chamam-se <b>primos gêmeos</b>, como $11$ e $13$. Quantos pares de primos gêmeos têm os dois números menores que $100$?</p>`, fig: L(["p e p + 2, os dois primos", "os dois menores que 100", "quantos pares?"]), num: 8,
        d1: `Liste os primos até 100 e procure vizinhos com diferença 2.`, d2: `O par (3, 5) e o par (5, 7) contam como dois pares.`,
        resp: `8.`, sol: R`<p>São $(3, 5)$, $(5, 7)$, $(11, 13)$, $(17, 19)$, $(29, 31)$, $(41, 43)$, $(59, 61)$ e $(71, 73)$: oito pares.</p>` }),
      P(5, "Físico", { enun: R`<p>Na demonstração de Euclides, multiplicam-se os primos de uma lista e soma-se um. Para a lista $2, 3, 5, 7, 11, 13$, o resultado é $N = 30\,031 = 59 \cdot 509$. O que o argumento garante sobre $N$?</p>`, fig: L(["N = 2 · 3 · 5 · 7 · 11 · 13 + 1", "N = 30 031 = 59 · 509"]),
        alts: [`$N$ é primo.`, `$N$ tem um fator primo que não está na lista.`, `$N$ é o primo seguinte ao último da lista.`, `$N$ é múltiplo de algum primo da lista.`, `Nada: o argumento só vale quando $N$ é primo.`], certa: "B",
        d1: `Qual é o resto de N na divisão por cada primo da lista?`, d2: `O resto é sempre um. Então nenhum primo da lista divide N, mas algum primo divide.`,
        resp: `B.`, sol: R`<p>$N$ deixa resto um na divisão por cada primo da lista, então nenhum deles divide $N$. Como $N \gt 1$, algum primo divide $N$: esse primo é novo. O argumento <b>não</b> diz que $N$ é primo, e aqui não é: $N = 59 \cdot 509$, com $59$ e $509$ fora da lista.</p>` }),
      P(6, "Físico", { enun: R`<p>Qual é o menor fator primo de $2 \cdot 3 \cdot 5 \cdot 7 - 1$?</p>`, fig: L(["2 · 3 · 5 · 7 − 1 = 209", "menor fator primo = ?"]), num: 11,
        d1: `209 deixa resto −1 na divisão por 2, 3, 5 e 7: nenhum deles divide.`, d2: `Teste o primo seguinte.`,
        resp: `11.`, sol: R`<p>O número é $209$. Ele é um a menos que um múltiplo de $2$, $3$, $5$ e $7$, então nenhum desses divide. O primo seguinte divide: $209 = 11 \cdot 19$. O menor fator primo é $11$.</p>` }),
      P(7, "Físico", { enun: R`<p>Quantos números de $1$ a $100$ não são múltiplos de $2$, nem de $3$, nem de $5$?</p>`, fig: L(["de 1 a 100", "sem fator 2, 3 ou 5", "quantos?"]), num: 26,
        d1: `Inclusão e exclusão com os múltiplos de 2, 3, 5, 6, 10, 15 e 30.`, d2: `50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 têm algum dos fatores.`,
        resp: `26.`, sol: R`<p>Múltiplos de $2$: $50$; de $3$: $33$; de $5$: $20$; de $6$: $16$; de $10$: $10$; de $15$: $6$; de $30$: $3$. Com algum fator: $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$. Sem nenhum: $100 - 74 = 26$.</p>` }),
      P(8, "Físico", { enun: R`<p>Entre os primos menores que $100$, qual é a maior diferença entre dois primos consecutivos?</p>`, fig: L(["primos consecutivos menores que 100", "maior diferença = ?"]), num: 8,
        d1: `Procure a faixa mais comprida sem primos.`, d2: `Olhe o que acontece depois de 89.`,
        resp: `8.`, sol: R`<p>Depois de $89$ o primo seguinte é $97$: os números de $90$ a $96$ são todos compostos. A diferença é $8$, e nenhuma outra abaixo de $100$ passa de $6$.</p>` }),
      P(9, "Físico", { enun: R`<p>Qual é o menor número $n$ tal que $n, n + 1, \ldots, n + 6$ são sete compostos consecutivos?</p>`, fig: L(["n, n + 1, …, n + 6", "todos compostos", "menor n = ?"]), num: 90,
        d1: `Sete compostos seguidos pedem dois primos consecutivos com diferença pelo menos 8.`, d2: `Use o problema 8.`,
        resp: `90.`, sol: R`<p>Sete compostos consecutivos ficam entre dois primos consecutivos com diferença pelo menos $8$. Pelo problema 8, a primeira vez que isso acontece é entre $89$ e $97$. A fila começa em $90$.</p>` }),
      P(10, "Físico", { enun: R`<p>Seja $p$ um primo maior que $3$. Qual afirmação é sempre verdadeira?</p>`, fig: L(["p primo, p > 3", "p = 6k + 1 ou p = 6k − 1"]),
        alts: [`Todo número da forma $6k \pm 1$ é primo.`, `A diferença entre $p$ e o primo seguinte é $2$ ou $4$.`, `$p + 6$ também é primo.`, `$p^{2} - 1$ é múltiplo de $24$.`, `$p^{2} + 2$ é primo.`], certa: "D",
        d1: `Teste as afirmações em p = 5, 7, 23.`, d2: `p² − 1 = (p − 1)(p + 1): dois pares consecutivos, e um deles é múltiplo de 3.`,
        resp: `D.`, sol: R`<p>$p^{2} - 1 = (p - 1)(p + 1)$. Os dois fatores são pares consecutivos, então um deles é múltiplo de $4$: o produto é múltiplo de $8$. Entre $p - 1$, $p$, $p + 1$ há um múltiplo de $3$, e não é $p$. Logo o produto é múltiplo de $24$. As outras falham: $25$ é da forma $6k + 1$; depois de $23$ vem $29$; $19 + 6 = 25$; $5^{2} + 2 = 27$.</p>` }),
      P(11, "Máximo", { enun: R`<p>(Clássico.) Prove que os únicos três primos da forma $p$, $p + 2$, $p + 4$ são $3$, $5$, $7$.</p>`, fig: L(["p, p + 2, p + 4", "os três primos", "prove: só 3, 5, 7"]),
        d1: `Olhe os restos na divisão por 3.`, d2: `p + 4 tem o mesmo resto que p + 1. Os três números têm restos diferentes.`,
        resp: `demonstração abaixo.`, sol: R`<p>Na divisão por $3$, os números $p$, $p + 2$ e $p + 4$ têm os mesmos restos que $p$, $p + 2$ e $p + 1$: três restos diferentes. Logo um deles é múltiplo de $3$. Um primo múltiplo de $3$ só pode ser o próprio $3$.</p><p>Se $p = 3$: a tripla é $3, 5, 7$, que serve. Se $p + 2 = 3$, $p$ valeria um, que não é primo. Se $p + 4 = 3$, $p$ seria negativo. $\blacksquare$</p>` }),
      P(12, "Máximo", { enun: R`<p>Quantos números <b>compostos</b> até $200$ não têm nenhum fator primo menor que $11$?</p>`, fig: L(["compostos até 200", "todos os fatores primos ≥ 11", "quantos?"]), num: 4,
        d1: `Um composto assim é produto de pelo menos dois primos a partir de 11.`, d2: `11 · 11, 11 · 13, 11 · 17, 13 · 13. O que vem depois?`,
        resp: `4.`, sol: R`<p>O número é produto de pelo menos dois primos maiores ou iguais a $11$. Com três fatores já passa: $11^{3} = 1331$. Com dois: $11 \cdot 11 = 121$, $11 \cdot 13 = 143$, $11 \cdot 17 = 187$, $13 \cdot 13 = 169$; os seguintes passam de $200$ ($11 \cdot 19 = 209$, $13 \cdot 17 = 221$). São $4$. (É por isso que o crivo até $200$ só precisa riscar até o $13$.)</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) Prove que existem infinitos primos da forma $4k + 3$.</p>`, fig: L(["3, 7, 11, 19, 23, 31, …", "primos da forma 4k + 3", "prove: infinitos"]),
        d1: `Imite Euclides, mas com um número que deixe resto 3 na divisão por 4.`, d2: `N = 4 · (produto da lista) − 1. Um produto de primos da forma 4k + 1 tem a forma 4k + 1.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que sejam finitos: $p_1, p_2, \ldots, p_r$ (a lista inclui o $3$). Seja $N = 4p_1p_2 \cdots p_r - 1$.</p><p><b>(1)</b> $N$ é ímpar e deixa resto $3$ na divisão por $4$.</p><p><b>(2)</b> O produto de dois números da forma $4k + 1$ tem a forma $4k + 1$: $(4a + 1)(4b + 1) = 4(4ab + a + b) + 1$. Se todos os fatores primos de $N$ fossem dessa forma, $N$ também seria. Não é. Logo $N$ tem um fator primo $q$ da forma $4k + 3$.</p><p><b>(3)</b> $q$ não está na lista: cada $p_i$ divide $N + 1$; se dividisse também $N$, dividiria a diferença, que vale um.</p><p>Contradição com a lista ser completa. $\blacksquare$</p>` }),
      P(14, "Máximo", { enun: R`<p>Existe um único primo $p$ tal que $p + 10$ e $p + 14$ também são primos. Qual é a soma desses três primos?</p>`, fig: L(["p, p + 10, p + 14", "os três primos", "soma = ?"]), num: 33,
        d1: `Restos na divisão por 3: p + 10 tem o resto de p + 1, e p + 14 o de p + 2.`, d2: `Um dos três é múltiplo de 3, logo é o próprio 3.`,
        resp: `33.`, sol: R`<p>Na divisão por $3$, os três números têm os restos de $p$, $p + 1$, $p + 2$: um deles é múltiplo de $3$ e, sendo primo, é o $3$. Só pode ser $p = 3$ (os outros são maiores que $10$). Conferindo: $3$, $13$ e $17$ são primos. A soma é $33$.</p>` }),
      P(15, "Máximo", { enun: R`<p>(Clássico.) Use o postulado de Bertrand (enunciado no texto) para provar: se $n \geq 2$, então $n!$ não é um quadrado perfeito.</p>`, fig: L(["n! = 1 · 2 · 3 · … · n", "Bertrand: há primo entre m e 2m", "prove: n! não é quadrado"]),
        d1: `Num quadrado perfeito, todo primo aparece com expoente par. Procure um primo que apareça uma vez só em n!.`, d2: `Tome o maior primo p ≤ n. Se 2p ≤ n, Bertrand dá um primo entre p e 2p.`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $p$ o maior primo com $p \leq n$ (existe, porque $n \geq 2$).</p><p><b>(1) $2p \gt n$.</b> Se fosse $2p \leq n$, o postulado de Bertrand daria um primo $q$ com $p \lt q \lt 2p \leq n$: um primo maior que $p$ e ainda menor que $n$, contra a escolha de $p$.</p><p><b>(2) $p$ aparece uma vez só.</b> Os múltiplos de $p$ são $p, 2p, 3p, \ldots$ Por (1), entre os fatores $1, 2, \ldots, n$ só o próprio $p$ é múltiplo de $p$, e ele não é múltiplo de $p^{2}$. Logo o expoente de $p$ em $n!$ é exatamente um.</p><p><b>(3)</b> Num quadrado perfeito todo expoente é par. Logo $n!$ não é quadrado perfeito. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>Existe um único primo $p$ tal que $p^{2} + 14$ também é primo. Quanto vale $p^{2} + 14$?</p>`, fig: L(["p primo", "p² + 14 primo", "p² + 14 = ?"]), num: 23,
        d1: `Casos pequenos: p = 2, 3, 5, 7. O que acontece quando p não é 3?`, d2: `Se p não é múltiplo de 3, p² deixa resto um na divisão por 3.`,
        resp: `23.`, sol: R`<p>Casos pequenos: $2^{2} + 14 = 18$, $3^{2} + 14 = 23$, $5^{2} + 14 = 39$, $7^{2} + 14 = 63$. Só o $3$ serviu, e há um motivo: se $p \neq 3$, $p$ deixa resto um ou dois na divisão por $3$, e $p^{2}$ deixa resto um. Então $p^{2} + 14$ é múltiplo de $3$ e maior que $3$: composto. Resta $p = 3$, que dá o primo $23$.</p>` }),
    ];

    const chefao = F.chefao({ titulo: "A primeira cota: quantos primos Euclides garante?",
      enun: R`<p>Seja $p_n$ o $n$-ésimo primo ($p_1 = 2$, $p_2 = 3$, $p_3 = 5$, …). Usando só o argumento de Euclides, prove:</p><p>(a) $p_{n+1} \leq p_1 p_2 \cdots p_n + 1$;</p><p>(b) $p_n \leq 2^{2^{n-1}}$ para todo $n \geq 1$;</p><p>(c) $\pi(x) \gt \log_2(\log_2 x)$ para todo real $x \geq 2$.</p>`,
      fig: L(["p₁ = 2, p₂ = 3, p₃ = 5, …", "pₙ ≤ 2^(2^(n−1))", "π(x) > log₂(log₂ x)"]),
      dicas: [R`(a) O número $p_1 \cdots p_n + 1$ tem um fator primo fora da lista dos $n$ primeiros. (b) Indução forte: use (a) e a soma $1 + 2 + 4 + \cdots + 2^{n-1} = 2^{n} - 1$.`, R`(c) Dado $x$, escolha $n$ com $2^{2^{n-1}} \leq x \lt 2^{2^{n}}$. Por (b), os $n$ primeiros primos são menores ou iguais a $x$.`],
      sol: R`<p><b>(a)</b> $N = p_1 \cdots p_n + 1$ deixa resto um na divisão por cada um dos $n$ primeiros primos. Como $N \gt 1$, tem um fator primo $q$, que não é nenhum deles. Então $q$ é pelo menos o primo seguinte: $p_{n+1} \leq q \leq N$.</p><p><b>(b)</b> Casos pequenos: $p_1 = 2 \leq 2^{1}$, $p_2 = 3 \leq 2^{2}$, $p_3 = 5 \leq 2^{4}$, $p_4 = 7 \leq 2^{8}$. <b>Indução forte.</b> Suponha a desigualdade para $p_1, \ldots, p_n$. Por (a),</p>$$p_{n+1} \leq 2^{1} \cdot 2^{2} \cdot 2^{4} \cdots 2^{2^{n-1}} + 1 = 2^{2^{n} - 1} + 1 \leq 2^{2^{n}},$$<p>porque os expoentes somam $1 + 2 + 4 + \cdots + 2^{n-1} = 2^{n} - 1$, e $2^{2^{n} - 1} + 1 \leq 2 \cdot 2^{2^{n} - 1}$.</p><p><b>(c)</b> Dado $x \geq 2$, seja $n \geq 1$ o inteiro com $2^{2^{n-1}} \leq x \lt 2^{2^{n}}$. Por (b), $p_n \leq 2^{2^{n-1}} \leq x$: há pelo menos $n$ primos até $x$, isto é, $\pi(x) \geq n$. E de $x \lt 2^{2^{n}}$ vem $\log_2(\log_2 x) \lt n$. Logo $\pi(x) \gt \log_2(\log_2 x)$. $\blacksquare$</p><p><b>Quanto vale essa cota.</b> Para $x$ igual a um milhão, ela garante mais de $4{,}3$ primos; existem $78\,498$. A cota é fraquíssima, mas é uma <b>demonstração completa</b>, feita só com a ideia de Euclides: é o primeiro degrau entre "são infinitos" e "quantos são até $x$".</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Projeto números primos · quantos e onde</div><div class="q">Os primos não acabam. Mas quantos há até um número dado, e como eles se espalham?</div><p>Saber que os primos são infinitos é só o começo. Este tema conta primos: com o crivo, com inclusão e exclusão, e comparando a contagem com uma curva simples. Parte do que aparece aqui é demonstrada; parte é só enunciada, e o texto diz qual é qual.</p></div>${F.chute({ q: "Até 100 há 25 primos. Quantos há até 1000?", ops: ["250: a mesma proporção", "168: eles vão rareando", "Mais de 250: eles vão ficando mais frequentes"], certa: 1, exp: "São 168. A proporção cai de 25% para 16,8%: os primos rareiam, devagar. O laboratório da contagem mostra essa queda." })}`),
      F.secao("contar", "Contar primos: π(x) e o crivo", R`<p>Escreve-se $\pi(x)$ para o <b>número de primos menores ou iguais a $x$</b>. (Aqui a letra $\pi$ é só um nome de função; não tem relação com o número $3{,}14\ldots$) Por exemplo, $\pi(10) = 4$, porque os primos até $10$ são $2, 3, 5, 7$.</p>
        <table class="tb"><thead><tr><th>x</th><th>π(x)</th><th>x / ln x</th><th>π(x) ÷ (x / ln x)</th></tr></thead><tbody>
        <tr><td>10</td><td>4</td><td>4,3</td><td>0,921</td></tr><tr><td>100</td><td>25</td><td>21,7</td><td>1,151</td></tr><tr><td>1.000</td><td>168</td><td>144,8</td><td>1,161</td></tr><tr><td>10.000</td><td>1.229</td><td>1.085,7</td><td>1,132</td></tr><tr><td>100.000</td><td>9.592</td><td>8.685,9</td><td>1,104</td></tr><tr><td>1.000.000</td><td>78.498</td><td>72.382,4</td><td>1,084</td></tr>
        </tbody></table>
        <p>(Tabela calculada por crivo para este tema; a terceira coluna é explicada mais abaixo.)</p>
        <p><b>O crivo de Eratóstenes.</b> Escreva os números de $2$ a $N$. O menor número de pé é primo; risque os seus múltiplos (menos ele mesmo). Repita com o menor que sobrou. Quando o primo da vez passa de $\sqrt{N}$, pode parar: quem está de pé é primo.</p>
        ${F.demo("Com números primeiro", R`<p>Para $N = 100$, $\sqrt{100} = 10$: riscam-se os múltiplos de $2$, $3$, $5$ e $7$. Por que basta? Um composto até $100$, como $91$, é um produto $a \cdot b$ com $a \leq b$; se $a$ fosse maior que $10$, o produto passaria de $100$. Então $a \leq 10$, e um fator primo de $a$ ($91 = 7 \cdot 13$) já riscou o número.</p>`)}
        ${F.formula(R`n \text{ composto} \;\Longrightarrow\; n \text{ tem um fator primo } p \text{ com } p \leq \sqrt{n}`, "por que o crivo e o teste de primalidade param na raiz")}
        ${F.demo("Em geral", R`<p>Seja $n$ composto: $n = ab$, com $1 \lt a \leq b$. Então $a^{2} \leq ab = n$, isto é, $a \leq \sqrt{n}$. Como $a \gt 1$, $a$ tem um fator primo $p$, e $p \leq a \leq \sqrt{n}$. Esse $p$ divide $n$. $\blacksquare$</p>`)}
        <div id="lab-crivo"></div>
        <p><b>Contar sem listar.</b> A mesma ideia do crivo, feita com inclusão e exclusão (tema ${F.ret("matematica/CB04")}), conta primos sem escrever nenhum.</p>
        ${F.demo("Quantos primos até 100, por inclusão e exclusão", R`<p>Os números de $1$ a $100$ sem fator $2$, $3$, $5$ ou $7$ são: o número um e os primos entre $11$ e $100$ (um composto até $100$ tem fator primo até $10$). Conte-os:</p><p>$100 - (50 + 33 + 20 + 14) + (16 + 10 + 7 + 6 + 4 + 2) - (3 + 2 + 1 + 0) + 0 = 22.$</p><p>(As parcelas são os múltiplos de um primo; de dois: $6, 10, 14, 15, 21, 35$; de três: $30, 42, 70, 105$; dos quatro: $210$.) Tirando o número um e pondo de volta $2, 3, 5, 7$: $\pi(100) = 22 - 1 + 4 = 25$.</p>`)}`),
      F.secao("infinitos", "Infinitos primos, lacunas enormes", R`<p>A demonstração de Euclides de que os primos são infinitos está no tema ${F.ret("matematica/DM02")}. Variações da mesma ideia dizem mais.</p>
        ${F.demo("Entre n e n! há sempre um primo (n ≥ 3)", R`<p><b>Com números primeiro.</b> $n = 4$: $4! - 1 = 23$, primo, entre $4$ e $24$. $n = 5$: $5! - 1 = 119 = 7 \cdot 17$, e o fator $7$ está entre $5$ e $120$.</p><p><b>Em geral.</b> O número $n! - 1$ é maior que um, então tem um fator primo $q$. Se fosse $q \leq n$, $q$ dividiria $n!$ e também $n! - 1$, logo dividiria a diferença, que vale um: impossível. Então $n \lt q \leq n! - 1 \lt n!$. $\blacksquare$</p>`)}
        ${F.formula(R`n! + 2,\; n! + 3,\; \ldots,\; n! + n \quad \text{são } n - 1 \text{ compostos consecutivos}`, "lacunas tão grandes quanto se queira")}
        ${F.demo("Lacunas de qualquer tamanho", R`<p><b>Com números primeiro.</b> $5! = 120$: os números $122, 123, 124, 125$ são múltiplos de $2$, $3$, $4$ e $5$, nessa ordem.</p><p><b>Em geral.</b> Para $k$ de $2$ a $n$, $k$ divide $n!$, então $k$ divide $n! + k$; e $n! + k \gt k$. Logo cada $n! + k$ é composto. $\blacksquare$</p><p>Assim, há trechos sem primos tão compridos quanto se queira, e mesmo assim os primos nunca acabam.</p>`)}
        ${F.demo("Todo primo maior que 3 é da forma 6k ± 1", R`<p>Divida por $6$. Resto $0$, $2$ ou $4$: o número é par. Resto $3$: é múltiplo de $3$. Sobram os restos um e $5$, isto é, $6k + 1$ e $6k - 1$. $\blacksquare$</p><p>A volta não vale: $25$ e $35$ têm essa forma e são compostos.</p>`)}`),
      F.secao("densidade", "Com que frequência? O que se sabe e o que não se sabe", R`<p>Daqui em diante os resultados são profundos. Eles ficam <b>enunciados</b>, sem demonstração, e os laboratórios permitem conferi-los em números pequenos (conferir não é demonstrar).</p>
        ${F.caixa("ideia", R`<p><b>Teorema dos números primos</b> (clássico; enunciado, não demonstrado aqui). A razão entre $\pi(x)$ e $\dfrac{x}{\ln x}$ tende a um quando $x$ cresce sem limite.</p>`, "Enunciado")}
        ${F.formula(R`\pi(x) \approx \frac{x}{\ln x} \quad (x \text{ grande})`, "teorema dos números primos: a razão entre os dois lados tende a um")}
        <p>Leitura: perto de um número grande $x$, cerca de um a cada $\ln x$ números é primo. A tabela do começo mostra a razão descendo devagar: $1{,}161$, $1{,}132$, $1{,}104$, $1{,}084$.</p>
        ${F.caixa("ideia", R`<p><b>Postulado de Bertrand</b> (clássico; enunciado, não demonstrado aqui). Para todo inteiro $n \geq 2$ existe um primo $p$ com $n \lt p \lt 2n$.</p>`, "Enunciado")}
        ${F.caixa("ideia", R`<p><b>Teorema de Dirichlet</b> (clássico; enunciado, não demonstrado aqui). Se $a$ e $m$ não têm fator comum, existem infinitos primos da forma $mk + a$.</p>`, "Enunciado")}
        <p>Casos particulares do teorema de Dirichlet têm demonstração curta, no estilo de Euclides: a forma $4k + 3$ é o problema 13. E os números $mk + a$ com fator comum entre $a$ e $m$ quase nunca são primos, por um motivo simples: todos são múltiplos desse fator.</p>
        ${F.caixa("ideia", R`<p><b>Conjectura dos primos gêmeos.</b> Existem infinitos pares de primos $p$ e $p + 2$? É uma conjectura: quando este tema foi escrito, o site não conhecia demonstração nem refutação.</p>`, "Conjectura")}
        <div id="lab-conta"></div>`),
      F.secao("uso", "Como usar", R`<ol><li><b>Testar um número:</b> dividir só pelos primos até a raiz.</li><li><b>Listar primos numa faixa:</b> crivo com os primos até a raiz do fim da faixa.</li><li><b>Provar que só um primo serve</b> (problemas 11, 14, 16): olhar os restos por um primo pequeno, quase sempre $3$; um primo múltiplo de $3$ é o $3$.</li><li><b>Provar "infinitos primos da forma tal":</b> montar um número que não pode ter só fatores "da outra forma".</li></ol>
        ${F.caixa("pegadinha", R`<p><b>O produto mais um não é sempre primo.</b> $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 59 \cdot 509$. O argumento de Euclides garante um fator primo novo, não que o número seja primo.</p><p><b>O número um não é primo.</b> Nas contagens por inclusão e exclusão ele sobra junto com os primos e precisa ser tirado.</p><p><b>Conferir não é demonstrar.</b> A razão da tabela desce até $1{,}084$ em um milhão; isso não prova que ela tende a um.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Há duas perguntas diferentes sobre os primos. <b>Individual:</b> este número é primo? Não há padrão simples. <b>Estatística:</b> quantos há até $x$? Aí aparece uma regularidade notável, a curva $x / \ln x$. O mesmo acontece com um gás: ninguém prevê uma molécula, mas a pressão é previsível. Vale separar sempre: estou perguntando sobre um primo ou sobre a multidão?</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, a distribuição dos primos entra de três jeitos: problemas "ache todos os primos tais que", resolvidos por restos; demonstrações no molde de Euclides; e o postulado de Bertrand usado como ferramenta pronta (problema 15), que as provas costumam aceitar citado pelo nome.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>O estudo de $\pi(x)$ é o começo da teoria analítica dos números, que usa cálculo e funções de variável complexa para contar primos. A pergunta "quão perto $\pi(x)$ fica da sua melhor aproximação" leva à hipótese de Riemann, um problema em aberto.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>$\pi(x)$:</b> número de primos até $x$. $\pi(100) = 25$, $\pi(1000) = 168$.</li><li><b>Raiz:</b> composto $n$ tem fator primo até $\sqrt{n}$ (demonstrado). É o que faz o crivo e o teste pararem cedo.</li><li><b>Demonstrados:</b> infinitos primos; primo entre $n$ e $n!$; lacunas de qualquer tamanho ($n! + 2, \ldots, n! + n$); primos maiores que $3$ são $6k \pm 1$; infinitos primos $4k + 3$.</li><li><b>Enunciados:</b> teorema dos números primos ($\pi(x) \approx x / \ln x$), Bertrand (primo entre $n$ e $2n$), Dirichlet.</li><li><b>Em aberto:</b> primos gêmeos.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-crivo"); e.outerHTML = F.lab("Crivo de Eratóstenes, etapa por etapa", "lab-crivo"); SIM.olCrivo(document.getElementById("lab-crivo"), F);
    e = document.getElementById("lab-conta"); e.outerHTML = F.lab("Quantos primos até x? A escada π(x) e a curva x / ln x", "lab-conta"); SIM.olContaPrimos(document.getElementById("lab-conta"), F);
  },
});
