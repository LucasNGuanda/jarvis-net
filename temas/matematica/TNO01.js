/* Matemática TNO01 · Congruências avançadas (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por força bruta (python3 tools/matematica/confere-olim.py):
   P1: 7 · 15 = 105 = 4 · 26 + 1: inverso 15. P2: 5x ≡ 3 (mod 11): x = 5. P3: 8x ≡ 4 (mod 12): 2, 5, 8, 11 (4 soluções). P4: 6x ≡ 4 (mod 9) não tem solução (as outras têm).
   P5: resto 2 por 5 e 3 por 7: 17. P6: restos 1, 2, 4, 0 por 2, 3, 5, 7: 119. P7: quadrados módulo 8: 0, 1, 4. P9: x² ≡ 1 (mod 100): 1, 49, 51, 99 (4). P10: 17 · 53 = 901: 53.
   P11: x ≡ 3 (mod 6), x ≡ 7 (mod 10): 27. P13: x² ≡ x (mod 30): 0, 1, 6, 10, 15, 16, 21, 25 (8). P15: restos 3, 4, 5 por 7, 9, 11, entre 1000 e 1692: 1039.
   Exemplos: 14x ≡ 10 (mod 18): x = 2 e 11; x ≡ 1, 2, 3 (mod 4, 5, 7): 17 (mod 140). Chefão: caso 2 × 2 com os primos 2, 3, 5, 7: (174, 20).
   Demonstrações testadas em massa: inverso existe se e só se mdc = 1; número de soluções de ax ≡ b (mod m); teorema chinês para todos os pares de módulos até 40; 4k + 3 não é soma de dois quadrados; 8k + 7 não é soma de três; x² ≡ 1 (mod p).
   Laboratórios (tests/ol/TNO01.js): todas as congruências com a e m até 24; todos os sistemas com módulos de 2 a 9. */
F.registrar("matematica/TNO01", {
  retoma: ["TN03", "TN01", "DM05"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO01", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Uma congruência linear, um sistema e um argumento de quadrados", casos: [
      { nome: "Resolver 14x ≡ 10 (mod 18)", gerar: () => ({
        enun: R`<p>Encontre todos os $x$ entre $0$ e $17$ tais que $14x \equiv 10 \pmod{18}$.</p>`,
        fig: L(["14x ≡ 10 (mod 18)", "mdc(14, 18) = 2, e 2 divide 10", "divida tudo por 2: 7x ≡ 5 (mod 9)"]),
        passos: [R`<p>(i) <b>Tem solução?</b> $d = \operatorname{mdc}(14, 18) = 2$ e $2$ divide $10$: tem, e serão $2$ soluções módulo $18$.</p>`,
          R`<p>(ii) <b>Divida os três números por $d$</b> (inclusive o módulo): $7x \equiv 5 \pmod{9}$.</p>`,
          R`<p>(iii) <b>Inverso de $7$ módulo $9$:</b> $7 \cdot 4 = 28 = 27 + 1$. O inverso é $4$.</p>`,
          R`<p>(iv) <b>Multiplique por $4$:</b> $x \equiv 20 \equiv 2 \pmod{9}$.</p>`,
          R`<p>(v) <b>Volte ao módulo $18$:</b> os números de $0$ a $17$ que valem $2$ módulo $9$ são $2$ e $2 + 9$. Confira: $14 \cdot 2 = 28 = 18 + 10$.</p>`],
        resp: R`$x = 2$ e $x = 2 + 9$, isto é, $x \equiv 2 \pmod{9}$.` }) },
      { nome: "Três restos ao mesmo tempo", gerar: () => ({
        enun: R`<p>Encontre o menor inteiro positivo que deixa resto $3$ na divisão por $7$, resto $2$ na divisão por $5$ e resto $1$ na divisão por $4$.</p>`,
        fig: M.tabela(["resto por 7", "resto por 5", "resto por 4"], [[3, 2, 1]], D, { w: 90 }),
        passos: [R`<p>(i) <b>Comece pelo maior módulo.</b> Resto $3$ por $7$: os candidatos são $3, 10, 17, 24, 31, \dots$</p>`,
          R`<p>(ii) <b>Imponha o segundo resto.</b> Entre eles, resto $2$ por $5$: o $17$ serve. As duas condições juntas valem para os números $17 + 35t$ (módulo $7 \cdot 5 = 35$).</p>`,
          R`<p>(iii) <b>Imponha o terceiro.</b> Entre $17, 52, 87, 122$, qual deixa resto $1$ por $4$? O $17$ já serve ($17 = 4 \cdot 4 + 1$).</p>`,
          R`<p>(iv) <b>Resposta geral:</b> $17 + 140t$, pois $4$, $5$ e $7$ são primos entre si dois a dois e $4 \cdot 5 \cdot 7 = 140$.</p>`],
        resp: R`o menor é $17$; todas as soluções são $17 + 140t$.` }) },
      { nome: "Um número que não é soma de dois quadrados", gerar: () => ({
        enun: R`<p>Prove que não existem inteiros $a$ e $b$ com $a^2 + b^2 = 2023$.</p>`,
        fig: M.tabela(["n mod 4", "n² mod 4"], [[0, 0], [1, 1], [2, 0], [3, 1]], D, { w: 70 }),
        passos: [R`<p>(i) <b>Quadrados módulo $4$.</b> Se $n$ é par, $n = 2t$ e $n^2 = 4t^2$: resto $0$. Se $n$ é ímpar, $n = 2t + 1$ e $n^2 = 4t^2 + 4t + 1 = 4(t^2 + t) + 1$: resto $1$. É o que a tabela mostra.</p>`,
          R`<p>(ii) <b>Somas possíveis.</b> Cada quadrado deixa resto $0$ ou $1$; a soma de dois deixa resto $0$, $1$ ou $2$. Nunca $3$.</p>`,
          R`<p>(iii) <b>O número dado.</b> $2023 = 4 \cdot 505 + 3$: resto $3$.</p>`],
        resp: R`$2023$ deixa resto $3$ por $4$, e uma soma de dois quadrados nunca deixa. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Qual é o inverso de $7$ módulo $26$? (O número $x$ entre $0$ e $25$ com $7x \equiv 1 \pmod{26}$.)</p>`,
        fig: L(["7 · x = 26 · k + 1", "x entre 0 e 25"]), num: 15,
        d1: `Procure um múltiplo de 26 que, somado com 1, dê um múltiplo de 7: 27, 53, 79, 105…`, d2: `105 = 7 · 15.`,
        resp: `15.`, sol: R`<p>Como $7 \cdot 15 = 105 = 4 \cdot 26 + 1$, o inverso é $15$ (e existe porque $\operatorname{mdc}(7, 26) = 1$).</p>` }),
      P(2, "Físico", { enun: R`<p>Qual é o menor inteiro positivo $x$ com $5x \equiv 3 \pmod{11}$?</p>`,
        fig: L(["5x ≡ 3 (mod 11)", "inverso de 5 módulo 11: ?"]), num: 5,
        d1: `Ache o inverso de 5 módulo 11 e multiplique os dois lados por ele.`, d2: `5 · 9 = 45 = 44 + 1: o inverso é 9. Então x ≡ 27 (mod 11).`,
        resp: `5.`, sol: R`<p>O inverso de $5$ módulo $11$ é $9$ ($45 = 4 \cdot 11 + 1$). Multiplicando: $x \equiv 27 \equiv 5 \pmod{11}$. Confira: $5 \cdot 5 = 25 = 2 \cdot 11 + 3$.</p>` }),
      P(3, "Físico", { enun: R`<p>Quantos inteiros $x$, de $0$ a $11$, satisfazem $8x \equiv 4 \pmod{12}$?</p>`,
        fig: L(["8x ≡ 4 (mod 12)", "mdc(8, 12) = ?"]),
        alts: [`Um só.`, `Quatro.`, `Dois.`, `Nenhum.`, `Doze.`], certa: "B",
        d1: `Calcule d = mdc(8, 12). Ele divide 4?`, d2: `d = 4 divide 4: há d soluções módulo 12. Para achá-las, divida tudo por 4: 2x ≡ 1 (mod 3).`,
        resp: `B.`, sol: R`<p>$d = \operatorname{mdc}(8, 12) = 4$, que divide $4$: são $4$ soluções. Dividindo por $4$: $2x \equiv 1 \pmod{3}$, isto é, $x \equiv 2 \pmod{3}$. De $0$ a $11$: $2, 5, 8$ e $11$.</p>` }),
      P(4, "Físico", { enun: R`<p>Qual das congruências abaixo <b>não</b> tem solução?</p>`,
        fig: L(["ax ≡ b (mod m)", "tem solução ⇔ mdc(a, m) divide b"]),
        alts: [R`$3x \equiv 5 \pmod{7}$`, R`$4x \equiv 2 \pmod{6}$`, R`$6x \equiv 3 \pmod{9}$`, R`$6x \equiv 4 \pmod{9}$`, R`$5x \equiv 0 \pmod{10}$`], certa: "D",
        d1: `Em cada uma, calcule d = mdc(a, m) e veja se d divide b.`, d2: `Em D: mdc(6, 9) = 3, e 3 não divide 4.`,
        resp: `D.`, sol: R`<p>A: $d = 1$, sempre tem. B: $d = 2$ divide $2$. C: $d = 3$ divide $3$. E: $d = 5$ divide $0$. D: $d = 3$ não divide $4$; de fato $6x - 4$ nunca é múltiplo de $3$, muito menos de $9$.</p>` }),
      P(5, "Físico", { enun: R`<p>Qual é o menor inteiro positivo que deixa resto $2$ na divisão por $5$ e resto $3$ na divisão por $7$?</p>`,
        fig: M.tabela(["resto por 5", "resto por 7"], [[2, 3]], D, { w: 90 }), num: 17,
        d1: `Liste os números com resto 3 por 7 e procure o primeiro com resto 2 por 5.`, d2: `3, 10, 17, …`,
        resp: `17.`, sol: R`<p>Os números com resto $3$ por $7$ são $3, 10, 17, 24, \dots$; o primeiro com resto $2$ por $5$ é $17$. Como $5$ e $7$ são primos entre si, as soluções são $17 + 35t$.</p>` }),
      P(6, "Físico", { enun: R`<p>Uma cesta tem ovos. Contando de $2$ em $2$ sobra $1$; de $3$ em $3$ sobram $2$; de $5$ em $5$ sobram $4$; de $7$ em $7$ não sobra nenhum. Qual é o menor número possível de ovos?</p>`,
        fig: M.tabela(["de 2 em 2", "de 3 em 3", "de 5 em 5", "de 7 em 7"], [["sobra 1", "sobram 2", "sobram 4", "sobra 0"]], D, { w: 110 }), num: 119,
        d1: `Nas três primeiras contagens, falta exatamente um ovo para completar o grupo.`, d2: `Então o número de ovos mais 1 é múltiplo de 2, 3 e 5, isto é, de 30: os candidatos são 29, 59, 89, 119, …`,
        resp: `119.`, sol: R`<p>Seja $n$ o número de ovos. $n + 1$ é múltiplo de $2$, $3$ e $5$, logo de $30$: $n = 29, 59, 89, 119, \dots$ O primeiro múltiplo de $7$ é $119 = 7 \cdot 17$.</p>` }),
      P(7, "Físico", { enun: R`<p>Quais são os restos possíveis de um quadrado perfeito na divisão por $8$?</p>`,
        fig: L(["0², 1², 2², …, 7²", "restos por 8: ?"]),
        alts: [`0, 1, 2, 4`, `0, 1, 4, 6`, `0, 1, 4`, `0, 1`, `todos os restos de 0 a 7`], certa: "C",
        d1: `Basta testar n de 0 a 7: o resto de n² por 8 só depende do resto de n por 8.`, d2: `0, 1, 4, 9, 16, 25, 36, 49: reduza cada um.`,
        resp: `C.`, sol: R`<p>$0, 1, 4, 9, 16, 25, 36, 49$ deixam restos $0, 1, 4, 1, 0, 1, 4, 1$. Só aparecem $0$, $1$ e $4$; e todo ímpar ao quadrado deixa resto $1$.</p>` }),
      P(8, "Físico", { enun: R`<p>Prove que nenhum número da forma $4k + 3$ é soma de dois quadrados perfeitos.</p>`,
        fig: L(["3, 7, 11, 15, 19, 23, …", "a² + b² = 4k + 3 ?"]),
        d1: `Que restos um quadrado pode deixar na divisão por 4?`, d2: `Só 0 (número par) ou 1 (número ímpar). Some dois desses restos de todas as maneiras.`,
        resp: `demonstração abaixo.`, sol: R`<p>Se $n = 2t$, então $n^2 = 4t^2$ deixa resto $0$ por $4$. Se $n = 2t + 1$, então $n^2 = 4(t^2 + t) + 1$ deixa resto $1$. Somando dois quadrados, os restos possíveis são $0 + 0 = 0$, $0 + 1 = 1$ e $1 + 1 = 2$. Nunca $3$. $\blacksquare$</p>` }),
      P(9, "Físico", { enun: R`<p>Quantos inteiros $x$, de $0$ a $99$, têm quadrado terminado em $01$, isto é, $x^2 \equiv 1 \pmod{100}$?</p>`,
        fig: L(["x² termina em 01", "100 = 4 · 25"]), num: 4,
        d1: `Separe em duas condições: x² ≡ 1 (mod 4) e x² ≡ 1 (mod 25).`, d2: `Módulo 4: x ímpar (2 restos). Módulo 25: x ≡ 1 ou x ≡ 24 (2 restos). Pelo teorema chinês, cada combinação dá um x módulo 100.`,
        resp: `4.`, sol: R`<p>$x^2 \equiv 1 \pmod{4}$ vale para os dois restos ímpares. Módulo $25$: $25$ divide $(x - 1)(x + 1)$; os dois fatores diferem de $2$, então $5$ não divide ambos, e $25$ divide um deles: dois restos. Como $4$ e $25$ são primos entre si, cada uma das $2 \cdot 2 = 4$ combinações dá um único $x$ módulo $100$. (São eles: $1$, $49$, $51$ e $99$.)</p>` }),
      P(10, "Físico", { enun: R`<p>Qual é o menor inteiro positivo $n$ tal que $17n$ termina em $01$?</p>`,
        fig: L(["17 · n = …01", "17n ≡ 1 (mod 100)"]), num: 53,
        d1: `É o inverso de 17 módulo 100. Comece pelo último algarismo: 7 vezes quanto termina em 1?`, d2: `n termina em 3. Teste 3, 13, 23, 33, 43, 53: 17 · 53 = 901.`,
        resp: `53.`, sol: R`<p>Para o produto terminar em $1$, $n$ termina em $3$ ($7 \cdot 3 = 21$). Testando em ordem os números terminados em $3$, o primeiro que funciona é $53$: $17 \cdot 53 = 901$. O inverso é único módulo $100$ porque $\operatorname{mdc}(17, 100) = 1$.</p>` }),
      P(11, "Máximo", { enun: R`<p>Qual é o menor inteiro positivo $x$ com $x \equiv 3 \pmod{6}$ e $x \equiv 7 \pmod{10}$? (Atenção: os módulos <b>não</b> são primos entre si.)</p>`,
        fig: M.tabela(["resto por 6", "resto por 10"], [[3, 7]], D, { w: 90 }), num: 27,
        d1: `Primeiro confira se as condições são compatíveis: as duas dizem alguma coisa sobre o resto de x por 2.`, d2: `As duas dizem "ímpar": compatíveis. Agora liste 7, 17, 27, … e procure resto 3 por 6. As soluções se repetem a cada mmc(6, 10) = 30.`,
        resp: `27.`, sol: R`<p>$\operatorname{mdc}(6, 10) = 2$. A primeira condição diz que $x$ é ímpar, a segunda também: não há conflito. Entre $7, 17, 27$, o primeiro com resto $3$ por $6$ é $27$. As soluções são $27 + 30t$. (Se fosse $x \equiv 3 \pmod 6$ e $x \equiv 4 \pmod{10}$, uma pediria ímpar e a outra par: sem solução.)</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove que existem $100$ inteiros positivos <b>consecutivos</b>, cada um deles divisível pelo quadrado de algum primo.</p>`,
        fig: L(["x + 1 múltiplo de 4", "x + 2 múltiplo de 9", "x + 3 múltiplo de 25", "…"], { tit: "a ideia, para 3 consecutivos" }),
        d1: `Caso pequeno: ache x com x + 1 múltiplo de 4 e x + 2 múltiplo de 9 (por exemplo, x = 7: 8 e 9). Que teorema garante que o sistema tem solução?`, d2: `Tome 100 primos diferentes e peça x + i ≡ 0 módulo o quadrado do i-ésimo primo. Os módulos são primos entre si dois a dois.`,
        resp: `demonstração abaixo.`, sol: R`<p>Sejam $p_1, p_2, \dots, p_{100}$ primos diferentes (existem infinitos primos). Considere o sistema $x \equiv -i \pmod{p_i^2}$, para $i$ de $1$ a $100$. Os módulos $p_i^2$ são primos entre si dois a dois; pelo teorema chinês dos restos, existe solução $x$, e somando múltiplos do produto dos módulos podemos tomá-la positiva. Então $x + i$ é múltiplo de $p_i^2$ para cada $i$: os consecutivos $x + 1, x + 2, \dots, x + 100$ servem. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Quantos inteiros $x$, de $0$ a $29$, satisfazem $x^2 \equiv x \pmod{30}$?</p>`,
        fig: L(["x² ≡ x (mod 30)", "30 = 2 · 3 · 5", "30 divide x(x − 1)"]), num: 8,
        d1: `Módulo um primo p: p divide x(x − 1) quando x ≡ 0 ou x ≡ 1 (mod p). Dois restos para cada primo.`, d2: `Pelo teorema chinês, cada escolha (resto por 2, resto por 3, resto por 5) corresponde a um único x módulo 30.`,
        resp: `8.`, sol: R`<p>O número $30$ divide $x(x - 1)$ exatamente quando $2$, $3$ e $5$ dividem. Para cada primo $p$, como $p$ é primo, $p$ divide $x$ ou $x - 1$: dois restos possíveis. Pelo teorema chinês, as $2 \cdot 2 \cdot 2 = 8$ combinações dão $8$ valores de $x$ módulo $30$ (são eles $0, 1, 6, 10, 15, 16, 21, 25$).</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Prove que nenhum número da forma $8k + 7$ é soma de três quadrados perfeitos.</p>`,
        fig: L(["7, 15, 23, 31, 39, …", "a² + b² + c² = 8k + 7 ?"]),
        d1: `Use os restos de um quadrado por 8 (problema 7).`, d2: `Com três parcelas tiradas de {0, 1, 4}, liste as somas possíveis módulo 8.`,
        resp: `demonstração abaixo.`, sol: R`<p>Um quadrado deixa resto $0$, $1$ ou $4$ por $8$. Somando três desses restos: com zero, um, dois ou três "quatros", e completando com zeros e uns, as somas são $0, 1, 2, 3$ (sem quatros), $4, 5, 6$ (um quatro), $8, 9$ (dois quatros) e $12$ (três). Reduzindo por $8$: $0, 1, 2, 3, 4, 5, 6$. O resto $7$ não aparece. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Um desfile tem entre $1000$ e $1692$ pessoas. Em filas de $7$ sobram $3$; em filas de $9$ sobram $4$; em filas de $11$ sobram $5$. Quantas pessoas há?</p>`,
        fig: M.tabela(["filas de 7", "filas de 9", "filas de 11"], [["sobram 3", "sobram 4", "sobram 5"]], D, { w: 110 }), num: 1039,
        d1: `Dobre o número de pessoas e some 1: o que acontece com os três restos?`, d2: `2n + 1 é múltiplo de 7, de 9 e de 11, logo de 693. E 2n + 1 é ímpar.`,
        resp: `1039.`, sol: R`<p>Se $n$ deixa restos $3, 4, 5$, então $2n + 1$ deixa restos $7, 9, 11$, isto é, zero: $2n + 1$ é múltiplo de $7 \cdot 9 \cdot 11 = 693$. Sendo ímpar, $2n + 1 = 693, 2079, 3465, \dots$, o que dá $n = 346, 1039, 1732, \dots$ No intervalo, só $1039$. (O intervalo tem menos de $693$ números de largura, como o teorema chinês exige para a resposta ser única.)</p>` }),
      P(16, "Máximo", { enun: R`<p>Seja $p$ um primo. (a) Prove que, se $x^2 \equiv 1 \pmod{p}$, então $x \equiv 1$ ou $x \equiv -1 \pmod{p}$. (b) Mostre, com um exemplo, que isso <b>falha</b> quando o módulo não é primo.</p>`,
        fig: M.tabela(["módulo", "x com x² ≡ 1"], [[7, "1, 6"], [11, "1, 10"], [8, "1, 3, 5, 7"]], D, { w: 110 }),
        d1: `x² − 1 fatora.`, d2: `p divide (x − 1)(x + 1). O que um primo faz quando divide um produto?`,
        resp: `demonstração abaixo.`, sol: R`<p>(a) $p$ divide $x^2 - 1 = (x - 1)(x + 1)$. Como $p$ é primo, divide um dos fatores: $x \equiv 1$ ou $x \equiv -1 \pmod{p}$. $\blacksquare$</p><p>(b) Módulo $8$: $3^2 = 9$, $5^2 = 25$ e $7^2 = 49$ deixam todos o mesmo resto que $1^2$; são quatro soluções, não duas. O passo que falha é "divide um dos fatores": $8$ divide $(3 - 1)(3 + 1) = 8$ sem dividir $2$ nem $4$.</p>` }),
    ];

    const chefao = F.chefao({ titulo: "A floresta que esconde tudo",
      enun: R`<p>(Clássico.) Um ponto $(x, y)$ de coordenadas inteiras é <b>visível</b> da origem quando $\operatorname{mdc}(x, y) = 1$ (não há outro ponto inteiro no segmento que o liga à origem). Prove que existe um quadrado de $10 \times 10$ pontos inteiros vizinhos, isto é, os $100$ pontos $(a + i, b + j)$ com $0 \le i, j \le 9$, em que <b>nenhum</b> ponto é visível.</p>`,
      fig: M.tabela(["", "b + 0 = 20", "b + 1 = 21"], [["a + 0 = 174", "mdc 2", "mdc 3"], ["a + 1 = 175", "mdc 5", "mdc 7"]], D, { w: 120 }),
      dicas: [`Caso 2 × 2 (figura): quatro primos, 2, 3, 5, 7, um para cada ponto. Que condições a e b têm de cumprir para o primo de cada ponto dividir as duas coordenadas?`, `Dê a cada um dos 100 pontos um primo próprio. Para cada i, a + i tem de ser múltiplo dos 10 primos da linha i; para cada j, b + j tem de ser múltiplo dos 10 primos da coluna j. São dois sistemas de congruências com módulos primos entre si.`],
      sol: R`<p>Escolha $100$ primos diferentes $p_{ij}$, um para cada par $(i, j)$ com $0 \le i, j \le 9$. Sejam $L_i$ o produto dos $10$ primos da linha $i$ e $C_j$ o produto dos $10$ primos da coluna $j$. Os números $L_0, \dots, L_9$ são primos entre si dois a dois (não compartilham primo), e o mesmo vale para $C_0, \dots, C_9$. Pelo teorema chinês, existem inteiros positivos $a$ e $b$ com $a \equiv -i \pmod{L_i}$ para todo $i$ e $b \equiv -j \pmod{C_j}$ para todo $j$. Então $p_{ij}$ divide $a + i$ (pois divide $L_i$) e divide $b + j$ (pois divide $C_j$): $\operatorname{mdc}(a + i, b + j) \ge p_{ij} \gt 1$, e o ponto não é visível. $\blacksquare$</p><p>No caso $2 \times 2$ da figura: $a \equiv 0 \pmod{6}$ e $a \equiv -1 \pmod{35}$ dão $a = 174$; $b \equiv 0 \pmod{10}$ e $b \equiv -1 \pmod{21}$ dão $b = 20$.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">Dá para "dividir" numa congruência?</div><p>Somar, subtrair e multiplicar congruências você já sabe. Dividir é outra história: $2 \\cdot 4 \\equiv 2 \\cdot 1$ módulo $6$, mas $4$ e $1$ não são congruentes módulo $6$. Este tema responde exatamente quando se pode dividir, resolve a equação $ax \\equiv b$ por completo, junta várias congruências numa só (o teorema chinês dos restos) e usa restos de quadrados para provar que certas equações não têm solução.</p></div>${F.chute({ q: "A congruência 6x ≡ 4 (mod 9) tem quantas soluções entre 0 e 8?", ops: ["Uma.", "Três.", "Nenhuma.", "Nove."], certa: 2, exp: "6x é sempre múltiplo de 3, e módulo 9 isso dá só os restos 0, 3 e 6. O 4 nunca aparece." })}`),
      F.secao("laboratorio", "Laboratório: a congruência linear", R`<p>Escolha $a$, $b$ e $m$ e veja a linha inteira de valores de $ax$ módulo $m$. Repare em quantos valores diferentes aparecem.</p><div id="lab-linear"></div>`),
      F.secao("inverso", "Inverso: quando se pode dividir", R`<p>As operações básicas com congruências estão em ${F.ret("matematica/TN03")}. "Dividir por $a$" módulo $m$ quer dizer multiplicar pelo <b>inverso</b> de $a$: um número $a'$ com $a \cdot a' \equiv 1 \pmod{m}$.</p>
        ${F.demo("Com números primeiro: módulo 7 e módulo 6", R`<p>Módulo $7$: $2 \cdot 4 = 8$, $3 \cdot 5 = 15$ e $6 \cdot 6 = 36$ deixam todos resto $1$. Todo resto de $1$ a $6$ tem inverso. Módulo $6$: os múltiplos de $2$ deixam restos $0, 2, 4, 0, 2, 4$; nunca $1$. O $2$ não tem inverso módulo $6$ (nem o $3$, nem o $4$). Têm inverso só o $1$ e o $5$.</p>`)}
        ${F.caixa("ideia", R`<p>O número $a$ tem inverso módulo $m$ <b>se, e somente se,</b> $\operatorname{mdc}(a, m) = 1$. Nesse caso o inverso é único módulo $m$.</p>`, "Enunciado")}
        ${F.demo("Em geral", R`<p><b>Se o mdc é $1$:</b> olhe os $m$ números $0, a, 2a, \dots, (m - 1)a$. Se dois deles, $ia$ e $ja$, deixassem o mesmo resto, $m$ dividiria $a(i - j)$; como $m$ não tem fator comum com $a$, dividiria $i - j$ (${F.ret("matematica/TN01")}), o que é impossível para $0 \lt |i - j| \lt m$. São $m$ restos diferentes em $m$ casas: todos os restos aparecem (${F.ret("matematica/DM05")}, ao contrário), inclusive o resto $1$. <b>Se existe inverso:</b> $a a' - km = 1$; um divisor comum de $a$ e $m$ dividiria $1$. $\blacksquare$</p>`)}
        ${F.formula(R`a \text{ tem inverso módulo } m \iff \operatorname{mdc}(a, m) = 1`, "quando existe o inverso")}
        ${F.caixa("pegadinha", R`<p><b>Cancelar sem olhar o mdc.</b> De $ac \equiv bc \pmod{m}$ só se conclui $a \equiv b \pmod{m}$ quando $\operatorname{mdc}(c, m) = 1$. No caso geral, com $d = \operatorname{mdc}(c, m)$, o que sai é $a \equiv b \pmod{m/d}$: o <b>módulo também é dividido</b>. Exemplo: $2 \cdot 4 \equiv 2 \cdot 7 \pmod{6}$ dá $4 \equiv 7 \pmod{3}$, verdadeiro, e não módulo $6$.</p>`, "Pegadinha")}`),
      F.secao("linear", "A congruência ax ≡ b (mod m)", R`${F.demo("Com números primeiro", R`<p>$6x \equiv 3 \pmod{9}$: testando $x$ de $0$ a $8$, $6x$ deixa restos $0, 6, 3, 0, 6, 3, 0, 6, 3$. O $3$ aparece três vezes ($x = 2, 5, 8$). Já $6x \equiv 4 \pmod{9}$ não tem solução: o $4$ não está na lista. Note que $\operatorname{mdc}(6, 9) = 3$: só aparecem múltiplos de $3$, cada um $3$ vezes.</p>`)}
        ${F.demo("Em geral", R`<p>Seja $d = \operatorname{mdc}(a, m)$. <b>Se $d$ não divide $b$:</b> $ax - b = km$ faria $d$ dividir $b$; não há solução. <b>Se $d$ divide $b$:</b> escreva $a = d a_1$, $b = d b_1$, $m = d m_1$. A congruência equivale a $a_1 x \equiv b_1 \pmod{m_1}$, e agora $a_1$ tem inverso módulo $m_1$: há uma única solução $x_0$ módulo $m_1$. Módulo $m$, ela se desdobra em $d$ soluções: $x_0, x_0 + m_1, \dots, x_0 + (d - 1) m_1$. $\blacksquare$</p>`)}
        ${F.formula(R`ax \equiv b \pmod{m} \text{ tem solução} \iff d \mid b, \quad d = \operatorname{mdc}(a, m); \text{ nesse caso, } d \text{ soluções módulo } m`, "congruência linear")}
        ${F.caixa("fisico", R`<p>Roteiro fixo: (1) calcule $d$; (2) se $d$ não divide $b$, acabou; (3) divida $a$, $b$ <b>e $m$</b> por $d$; (4) ache o inverso do novo $a$ (por tentativa, quando o módulo é pequeno: procure um múltiplo do módulo, mais um, que seja múltiplo de $a$); (5) multiplique e reduza; (6) se pedirem as soluções módulo $m$, desdobre.</p>`, "Pense como matemático")}`),
      F.secao("chines", "O teorema chinês dos restos", R`<p>Um número que deixa resto $2$ por $3$ e resto $3$ por $5$: existe? É único? No laboratório, cada número é guardado na casa dos seus dois restos.</p><div id="lab-chines"></div>
        ${F.demo("Com números primeiro: módulos 3 e 5", R`<p>Os números de $0$ a $14$ e seus pares (resto por $3$, resto por $5$): $0 \to (0, 0)$, $7 \to (1, 2)$, $8 \to (2, 3)$, $14 \to (2, 4)$… Os $15$ pares são todos diferentes, e são $3 \cdot 5 = 15$ pares possíveis: cada par aparece exatamente uma vez. O par $(2, 3)$ é do $8$; depois dele, só $8 + 15$, $8 + 30$, …</p>`)}
        ${F.caixa("ideia", R`<p>Se $m$ e $n$ são primos entre si, então para quaisquer $r$ e $s$ o sistema $x \equiv r \pmod{m}$, $x \equiv s \pmod{n}$ tem solução, e ela é <b>única módulo $mn$</b>. O mesmo vale para vários módulos primos entre si dois a dois (junte de dois em dois).</p>`, "Enunciado")}
        ${F.demo("Em geral", R`<p><b>Unicidade:</b> se $x$ e $y$ têm os mesmos dois restos, $x - y$ é múltiplo de $m$ e de $n$; como são primos entre si, é múltiplo de $mn$. <b>Existência:</b> pelos $mn$ números $0, 1, \dots, mn - 1$ passam $mn$ pares de restos, todos diferentes (pela unicidade), e só existem $mn$ pares: todos aparecem. <b>Como achar:</b> escreva $x = r + mt$ e resolva $mt \equiv s - r \pmod{n}$, que tem solução porque $m$ tem inverso módulo $n$. $\blacksquare$</p>`)}
        ${F.formula(R`\operatorname{mdc}(m, n) = 1: \quad \begin{cases} x \equiv r \pmod{m} \\ x \equiv s \pmod{n} \end{cases} \iff x \equiv x_0 \pmod{mn}`, "teorema chinês dos restos")}
        ${F.caixa("pegadinha", R`<p><b>Módulos com fator comum.</b> Com $d = \operatorname{mdc}(m, n) \gt 1$, o sistema só tem solução quando $r$ e $s$ deixam o mesmo resto por $d$; e aí a solução é única módulo $\operatorname{mmc}(m, n)$, não módulo $mn$. No laboratório, ponha $m = 6$ e $n = 4$ e veja as casas vazias.</p>`, "Pegadinha")}`),
      F.secao("quadrados", "Restos de quadrados", R`<p>Para mostrar que uma equação em inteiros <b>não tem solução</b>, olhe-a módulo um número pequeno. Os quadrados deixam poucos restos:</p>
        <table class="tb"><tr><th>módulo</th><th>restos possíveis de um quadrado</th></tr><tr><td>$3$</td><td>$0$ e $1$</td></tr><tr><td>$4$</td><td>$0$ (pares) e $1$ (ímpares)</td></tr><tr><td>$5$</td><td>$0$, $1$ e $4$</td></tr><tr><td>$8$</td><td>$0$, $1$ e $4$; todo ímpar ao quadrado deixa resto $1$</td></tr></table>
        ${F.demo("Com números primeiro, e em geral", R`<p>$3^2 = 9$, $5^2 = 25$, $7^2 = 49$, $9^2 = 81$: todos da forma $8k + 1$. Em geral, se $n = 2t + 1$ é ímpar, então $n^2 - 1 = 4t^2 + 4t = 4t(t + 1)$, e um dos números $t$, $t + 1$ é par: $n^2 - 1$ é múltiplo de $8$. $\blacksquare$</p>`)}
        ${F.caixa("olimpiada", R`<p>Módulos que valem a pena testar numa equação: $3$ e $4$ para quadrados; $8$ para quadrados de ímpares e somas de três quadrados; $7$ e $9$ para cubos (um cubo deixa resto $0$, $1$ ou $8$ por $9$); $5$, $11$ e $16$ para potências maiores. A escolha do módulo é a parte criativa: procure um em que <b>um lado</b> da equação tenha poucos restos. O teorema chinês aparece em problemas de "prove que existe um número com tais e tais propriedades", sempre fabricando o número por congruências.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Na universidade, os restos módulo $m$ formam o anel $\mathbb{Z}/m\mathbb{Z}$. Os que têm inverso formam um grupo; quando $m$ é primo, todos os não nulos têm inverso, e o anel é um corpo. O teorema chinês vira uma frase: se $m$ e $n$ são primos entre si, $\mathbb{Z}/mn\mathbb{Z}$ "é o mesmo que" o produto $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ (a tabela do laboratório é essa correspondência).</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Inverso módulo $m$:</b> existe exatamente quando o mdc com $m$ é $1$.</li><li><b>Cancelar:</b> $ac \equiv bc \pmod{m}$ dá $a \equiv b \pmod{m/d}$, com $d = \operatorname{mdc}(c, m)$.</li><li><b>$ax \equiv b \pmod{m}$:</b> tem solução quando $d = \operatorname{mdc}(a, m)$ divide $b$; então são $d$ soluções módulo $m$.</li><li><b>Teorema chinês:</b> módulos primos entre si dois a dois: solução única módulo o produto.</li><li><b>Módulos com fator comum:</b> conferir a compatibilidade; solução única módulo o mmc.</li><li><b>Quadrados:</b> módulo $4$, só dois restos; módulo $8$, três.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-linear"); e.outerHTML = F.lab("A congruência ax ≡ b (mod m), casa a casa", "lab-linear"); SIM.olLinear(document.getElementById("lab-linear"), F);
    e = document.getElementById("lab-chines"); e.outerHTML = F.lab("Teorema chinês dos restos: a tabela dos pares de restos", "lab-chines"); SIM.olChines(document.getElementById("lab-chines"), F);
  },
});
