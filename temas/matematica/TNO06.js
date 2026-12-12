/* Matemática TNO06 · Equações diofantinas (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por busca exaustiva em faixas largas (python3 tools/matematica/confere-olim.py):
   P1: 3x + 5y = 47 com x, y > 0: 3 soluções. P2: 6x + 9y = 20 não tem solução (mdc 3). P3: menor x > 0 em 7x + 11y = 1: 8. P4: xy = x + y + 5: 4 pares. P5: x² − y² = 15: 2 pares.
   P6: x² − 3y² = 2 é impossível módulo 3 (e possível módulo 2, 5 e 7). P8: 1/x + 1/y = 1/6: 9 pares. P9: cateto 9, maior hipotenusa 41. P10: com 4 e 7, o maior valor impossível é 17.
   P11: x² + xy + y² = 7 tem 12 soluções inteiras. P13: 2^x + 1 = 3^y: (1, 1) e (3, 2), 2 soluções (busca até expoentes 60 e 40). P15: x² − 2y² = 1: (3, 2), (17, 12), (99, 70).
   Exemplos: 5x + 3y = 31 → (2, 7) e (5, 2); xy − 2x − 3y = 2 → (4, 10), (5, 6), (7, 4), (11, 3); x² − 7y² = 3 impossível módulo 7.
   Demonstrações testadas em massa: solução geral da linear; cubos módulo 9; x² + y² = 3z² só na origem (até 60); abc múltiplo de 60 nos ternos (catetos até 300); y² = x³ + 7 sem solução (|x| até 2000); parametrização dos ternos primitivos (hipotenusa até 500).
   Laboratórios (tests/ol/TNO06.js): pontos da reta conferidos um a um; ternos conferidos pela identidade e pelo mdc. */
F.registrar("matematica/TNO06", {
  retoma: ["TN01", "TNO01", "TNO05"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO06", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Três métodos: linear, fatoração e módulo", casos: [
      { nome: "Linear: a solução geral", gerar: () => ({
        enun: R`<p>Ache todas as soluções em inteiros <b>positivos</b> de $5x + 3y = 31$.</p>`,
        fig: L(["5x + 3y = 31", "x, y inteiros positivos"]),
        passos: [R`<p>(i) <b>Existe?</b> $\text{mdc}(5, 3)$ divide $31$: existe solução inteira.</p>`,
          R`<p>(ii) <b>Uma solução:</b> testando $x = 2$: $31 - 10 = 21 = 3 \cdot 7$. Serve $(2, 7)$.</p>`,
          R`<p>(iii) <b>Todas:</b> somar $3$ a $x$ e tirar $5$ de $y$ não muda a soma. Então $x = 2 + 3t$ e $y = 7 - 5t$, com $t$ inteiro.</p>`,
          R`<p>(iv) <b>Positivas:</b> $2 + 3t \gt 0$ e $7 - 5t \gt 0$ dão $t = 0$ ou $t = 1$.</p>`],
        resp: R`$(2, 7)$ e $(5, 2)$.` }) },
      { nome: "Fatoração: completar o retângulo", gerar: () => ({
        enun: R`<p>Ache todos os pares de inteiros positivos com $xy - 2x - 3y = 2$.</p>`,
        fig: L(["xy − 2x − 3y = 2", "(x − 3)(y − 2) = ?"]),
        passos: [R`<p>(i) <b>Complete:</b> $(x - 3)(y - 2) = xy - 2x - 3y + 6$. Somando $6$ aos dois lados: $(x - 3)(y - 2) = 8$.</p>`,
          R`<p>(ii) <b>Liste os fatores:</b> $8 = 1 \cdot 8 = 2 \cdot 4 = 4 \cdot 2 = 8 \cdot 1$, e as versões com dois negativos.</p>`,
          R`<p>(iii) <b>Positivos:</b> $(x - 3, y - 2) = (1, 8), (2, 4), (4, 2), (8, 1)$ dão $(4, 10), (5, 6), (7, 4), (11, 3)$.</p>`,
          R`<p>(iv) <b>Negativos:</b> $y - 2 \le -2$ exigiria $y \le 0$ nos casos $(-1, -8)$, $(-2, -4)$, $(-4, -2)$; e $(-8, -1)$ daria $x = -5$. Nenhum serve.</p>`],
        resp: R`$(4, 10)$, $(5, 6)$, $(7, 4)$ e $(11, 3)$.` }) },
      { nome: "Módulo: provar que não há solução", gerar: () => ({
        enun: R`<p>Prove que a equação $a^{2} - 7b^{2} = 3$ não tem solução em inteiros.</p>`,
        fig: M.tabela(["r", "r² mod 7"], [[0, 0], [1, 1], [2, 4], [3, 2], [4, 2], [5, 4], [6, 1]], D, { w: 44 }),
        passos: [R`<p>(i) <b>Escolha o módulo:</b> o $7$ apaga o termo $7b^{2}$. Módulo $7$, a equação vira $a^{2} \equiv 3$.</p>`,
          R`<p>(ii) <b>Tabele os quadrados:</b> módulo $7$, um quadrado só deixa resto $0$, $1$, $2$ ou $4$ (figura).</p>`,
          R`<p>(iii) <b>Conclua:</b> o $3$ não está na lista.</p>`],
        resp: R`não existe solução. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Uma papelaria vende canetas de $3$ reais e cadernos de $5$ reais. De quantas maneiras se podem gastar exatamente $47$ reais comprando pelo menos um item de cada tipo?</p>`, fig: L(["3x + 5y = 47", "x ≥ 1, y ≥ 1"]), num: 3,
        d1: `Ache uma solução e ande de 5 em 5 no x (e de 3 em 3 no y).`, d2: `47 − 5y tem de ser múltiplo de 3: y = 1, 4, 7.`,
        resp: `3.`, sol: R`<p>Procuram-se inteiros positivos com $3x + 5y = 47$. Para $47 - 5y$ ser múltiplo de $3$: $y = 1$ ($x = 14$), $y = 4$ ($x = 9$), $y = 7$ ($x = 4$); $y = 10$ já passa de $47$. São $3$ maneiras.</p>` }),
      P(2, "Físico", { enun: R`<p>Qual das equações abaixo <b>não</b> tem solução em inteiros?</p>`, fig: L(["ax + by = c", "olhe mdc(a, b)"]),
        alts: [R`$4x + 6y = 10$`, R`$6x + 9y = 20$`, R`$5x + 7y = 1$`, R`$3x + 12y = 9$`, R`$2x + 4y = 6$`], certa: "B",
        d1: `O lado esquerdo é sempre múltiplo de mdc(a, b).`, d2: `mdc(6, 9) = 3, e 20 não é múltiplo de 3.`,
        resp: `B.`, sol: R`<p>$ax + by = c$ tem solução inteira exatamente quando $\text{mdc}(a, b)$ divide $c$. Em B, $\text{mdc}(6, 9) = 3$ não divide $20$. Nas outras: $2 \mid 10$, $1 \mid 1$, $3 \mid 9$, $2 \mid 6$.</p>` }),
      P(3, "Físico", { enun: R`<p>Entre as soluções inteiras de $7x + 11y = 1$, qual é o menor valor <b>positivo</b> de $x$?</p>`, fig: L(["7x + 11y = 1", "7x ≡ 1 (mod 11)"]), num: 8,
        d1: `É pedir o inverso de 7 módulo 11.`, d2: `7 · 8 = 56 = 55 + 1.`,
        resp: `8.`, sol: R`<p>A equação pede $7x \equiv 1 \pmod{11}$, e o menor $x$ positivo é $8$: $7 \cdot 8 = 56 = 1 + 11 \cdot 5$, com $y = -5$.</p>` }),
      P(4, "Físico", { enun: R`<p>Quantos pares ordenados de inteiros positivos $(x, y)$ satisfazem $xy = x + y + 5$?</p>`, fig: L(["xy − x − y = 5", "(x − 1)(y − 1) = ?"]), num: 4,
        d1: `Passe tudo para um lado e complete o retângulo.`, d2: `(x − 1)(y − 1) = 6.`,
        resp: `4.`, sol: R`<p>Reescrevendo: $xy - x - y + 1 = 6$, isto é, $(x - 1)(y - 1) = 6$. Com $x, y \ge 1$ os fatores são não negativos: $(1, 6), (2, 3), (3, 2), (6, 1)$, que dão $(2, 7), (3, 4), (4, 3), (7, 2)$. São $4$ pares.</p>` }),
      P(5, "Físico", { enun: R`<p>Quantos pares de inteiros positivos $(x, y)$ satisfazem $x^{2} - y^{2} = 15$?</p>`, fig: L(["(x − y)(x + y) = 15", "15 = 1 · 15 = 3 · 5"]), num: 2,
        d1: `Fatore a diferença de quadrados.`, d2: `x − y < x + y, e os dois são divisores de 15: (1, 15) ou (3, 5).`,
        resp: `2.`, sol: R`<p>Como $(x - y)(x + y) = 15$ e $0 \lt x - y \lt x + y$: ou $x - y = 1$, $x + y = 15$, que dá $(8, 7)$; ou $x - y = 3$, $x + y = 5$, que dá $(4, 1)$. São $2$ pares.</p>` }),
      P(6, "Físico", { enun: R`<p>A equação $x^{2} - 3y^{2} = 2$ não tem solução em inteiros. Olhar os restos por qual dos módulos abaixo prova isso?</p>`, fig: L(["x² − 3y² = 2", "que módulo apaga um termo?"]),
        alts: ["2", "5", "7", "3", "nenhum desses"], certa: "D",
        d1: `Escolha o módulo que faz o termo 3y² sumir.`, d2: `Módulo 3: x² ≡ 2. Um quadrado deixa resto 0 ou 1 por 3.`,
        resp: `D.`, sol: R`<p>Módulo $3$ a equação vira $x^{2} \equiv 2$, impossível: quadrados deixam resto $0$ ou $1$ por $3$. Os outros módulos não bastam: módulo $2$, $5$ e $7$ existem restos que satisfazem a congruência (por exemplo, módulo $5$: $x = 0$, $y = 1$ dá $-3 \equiv 2$).</p>` }),
      P(7, "Físico", { enun: R`<p>Prove que não existem inteiros $x$, $y$, $z$ com $x^{3} + y^{3} = 9z + 4$.</p>`, fig: M.tabela(["r", "r³ mod 9"], [[0, 0], [1, 1], [2, 8], [3, 0], [4, 1], [5, 8], [6, 0], [7, 1], [8, 8]], D, { w: 40 }),
        d1: `Olhe módulo 9. Que restos um cubo pode deixar?`, d2: `Só 0, 1 e 8. Some dois deles de todos os jeitos.`,
        resp: `demonstração abaixo.`, sol: R`<p>Módulo $9$, um cubo deixa resto $0$, $1$ ou $8$ (tabela). A soma de dois cubos deixa então resto $0, 1, 2, 7$ ou $8$ (as somas possíveis são $0, 1, 8, 2, 9, 16$). O lado direito deixa resto $4$, que não está na lista. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Quantos pares ordenados de inteiros positivos $(x, y)$ satisfazem $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{1}{6}$?</p>`, fig: L(["6(x + y) = xy", "(x − 6)(y − 6) = ?"]), num: 9,
        d1: `Multiplique por 6xy e complete o retângulo.`, d2: `(x − 6)(y − 6) = 36, e x, y > 6. Conte os divisores de 36.`,
        resp: `9.`, sol: R`<p>Multiplicando por $6xy$: $6y + 6x = xy$, ou $(x - 6)(y - 6) = 36$. Como $\dfrac1x \lt \dfrac16$, temos $x \gt 6$ e $y \gt 6$: os dois fatores são positivos. Cada divisor positivo de $36 = 2^{2} \cdot 3^{2}$ dá um par, e são $3 \cdot 3 = 9$ divisores.</p>` }),
      P(9, "Físico", { enun: R`<p>Um triângulo retângulo tem os três lados inteiros e um cateto igual a $9$. Qual é o maior valor possível da hipotenusa?</p>`, fig: L(["81 + b² = c²", "(c − b)(c + b) = 81"]), num: 41,
        d1: `Passe b² para o outro lado e fatore.`, d2: `Os fatores de 81 com c − b < c + b: (1, 81) e (3, 27).`,
        resp: `41.`, sol: R`<p>De $c^{2} - b^{2} = 81$: $(c - b)(c + b) = 81$ com $c - b \lt c + b$. Opções: $(1, 81)$, que dá $c = 41$, $b = 40$; e $(3, 27)$, que dá $c = 15$, $b = 12$. O maior valor é $41$.</p>` }),
      P(10, "Físico", { enun: R`<p>(Clássico.) Numa cantina só se compra com fichas de $4$ e de $7$ pontos, sem troco. Qual é o <b>maior</b> valor inteiro que não pode ser pago exatamente?</p>`, fig: M.tabela(["valor", "dá?"], [[15, "sim"], [16, "sim"], [17, "?"], [18, "sim"], [19, "sim"], [20, "sim"], [21, "sim"]], D, { w: 48 }), num: 17,
        d1: `Ache quatro valores consecutivos que dão; daí para a frente basta somar fichas de 4.`, d2: `18 = 4 + 14, 19 = 12 + 7, 20 = 5 · 4, 21 = 3 · 7. E o 17?`,
        resp: `17.`, sol: R`<p>Os valores $18 = 4 + 2 \cdot 7$, $19 = 3 \cdot 4 + 7$, $20 = 5 \cdot 4$ e $21 = 3 \cdot 7$ dão; somando fichas de $4$, todos os maiores também. O $17$ não dá: $17 - 7b$ teria de ser múltiplo de $4$, e $17$, $10$, $3$ não são. Logo o maior valor impossível é $17$. (Em geral, com fichas $a$ e $b$ sem fator comum, é $ab - a - b$.)</p>` }),
      P(11, "Máximo", { enun: R`<p>Quantos pares de inteiros $(x, y)$, positivos, negativos ou nulos, satisfazem $x^{2} + xy + y^{2} = 7$?</p>`, fig: L(["x² + xy + y² = 7", "limite o tamanho de x"]), num: 12,
        d1: `Multiplique por 4: (2x + y)² + 3y² = 28. Isso limita y.`, d2: `3y² ≤ 28: y de −3 a 3. Para cada y, (2x + y)² = 28 − 3y² tem de ser um quadrado: 28, 25, 16, 1.`,
        resp: `12.`, sol: R`<p>Multiplicando por $4$: $(2x + y)^{2} + 3y^{2} = 28$, logo $|y| \le 3$ e $28 - 3y^{2}$ vale $28, 25, 16, 1$ para $|y| = 0, 1, 2, 3$. Só $28$ não é quadrado. Para cada um dos seis valores $y = \pm 1, \pm 2, \pm 3$, $2x + y = \pm\sqrt{28 - 3y^{2}}$ dá dois valores de $x$, ambos inteiros (a paridade bate: $5$ com $y$ ímpar, $4$ com $y$ par, $1$ com $y$ ímpar). Total: $6 \cdot 2 = 12$ pares.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove que a única solução inteira de $x^{2} + y^{2} = 3z^{2}$ é $x = y = z = 0$.</p>`, fig: M.tabela(["x² mod 3", "y² mod 3", "soma"], [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 2]], D, { w: 70 }),
        d1: `Módulo 3: x² + y² ≡ 0 obriga x e y a serem múltiplos de 3.`, d2: `Escreva x = 3x', y = 3y'. Então z também é múltiplo de 3, e (x', y', z') é outra solução, menor. Descida infinita.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha uma solução diferente da nula e escolha uma com $|x| + |y| + |z|$ mínimo. Módulo $3$, $x^{2} + y^{2} \equiv 0$ só acontece com $x \equiv y \equiv 0$ (tabela). Escreva $x = 3x'$, $y = 3y'$: $9x'^{2} + 9y'^{2} = 3z^{2}$, logo $z^{2} = 3(x'^{2} + y'^{2})$ e $3$ divide $z$; com $z = 3z'$ vem $x'^{2} + y'^{2} = 3z'^{2}$. Então $(x', y', z')$ é solução não nula com soma de módulos menor: contradição. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Quantos pares de inteiros positivos $(x, y)$ satisfazem $2^{x} + 1 = 3^{y}$?</p>`, fig: M.tabela(["x", "2ˣ + 1"], [[1, 3], [2, 5], [3, 9], [4, 17], [5, 33]], D, { w: 50 }), num: 2,
        d1: `Separe y par e y ímpar. Se y = 2k, fatore 3^(2k) − 1.`, d2: `(3ᵏ − 1)(3ᵏ + 1) = 2ˣ: duas potências de 2 que diferem de 2. Se y é ímpar, olhe 3ʸ − 1 módulo 4.`,
        resp: `2.`, sol: R`<p>Reescreva $2^{x} = 3^{y} - 1$. Se $y$ é ímpar, $3^{y} \equiv 3 \pmod{4}$ e $3^{y} - 1 \equiv 2$: é par mas não múltiplo de $4$, logo $x = 1$ e $y = 1$. Se $y = 2k$, então $2^{x} = (3^{k} - 1)(3^{k} + 1)$: os dois fatores são potências de $2$ que diferem de $2$, isto é, $2$ e $4$. Daí $k = 1$, $y = 2$, $x = 3$. As soluções são $(1, 1)$ e $(3, 2)$: $2$ pares.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Sejam $a$, $b$, $c$ inteiros positivos com $a^{2} + b^{2} = c^{2}$. Prove que o produto $abc$ é múltiplo de $60$.</p>`, fig: M.tabela(["terno", "abc"], [["3, 4, 5", "60"], ["5, 12, 12 + 1", "780"], ["8, 15, 17", "2040"]], D, { w: 110 }),
        d1: `60 = 3 · 4 · 5. Trate cada fator com os restos dos quadrados: módulo 3 (0, 1), módulo 5 (0, 1, 4) e módulo 8 (0, 1, 4).`, d2: `Módulo 3: se nem a nem b é múltiplo de 3, a² + b² ≡ 2, que não é quadrado. Módulo 5: 1 + 1, 1 + 4, 4 + 4 ≡ 2, 0, 3. Módulo 8 para o fator 4.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>Fator 3.</b> Quadrados deixam resto $0$ ou $1$ por $3$. Se $3$ não dividisse $a$ nem $b$, $c^{2} \equiv 2$: impossível. <b>Fator 5.</b> Quadrados deixam $0$, $1$ ou $4$ por $5$. Se $5$ não divide $a$ nem $b$, $a^{2} + b^{2} \equiv 2$, $0$ ou $3$; só $0$ é resto de quadrado, e aí $5$ divide $c$. <b>Fator 4.</b> Se $a$ e $b$ fossem ímpares, $c^{2} \equiv 2 \pmod 4$: impossível. Se os dois são pares, $4 \mid ab$. Se só um é par, digamos $b$, então $a$ e $c$ são ímpares, $a^{2} \equiv c^{2} \equiv 1 \pmod{8}$ e $b^{2} \equiv 0 \pmod 8$, o que obriga $4 \mid b$. Como $3$, $4$ e $5$ são primos entre si dois a dois, $60$ divide $abc$. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>As soluções em inteiros positivos de $x^{2} - 2y^{2} = 1$, em ordem crescente de $x$, começam por $(3, 2)$. Qual é o valor de $x$ na <b>segunda</b> solução?</p>`, fig: L(["x² − 2y² = 1", "(3, 2), ( ? , ? ), …"]), num: 17,
        d1: `Teste y = 3, 4, …: 2y² + 1 tem de ser quadrado. Ou use a identidade (x² − 2y²)² = (x² + 2y²)² − 2(2xy)².`, d2: `De (3, 2): x' = 9 + 8 e y' = 2 · 3 · 2.`,
        resp: `17.`, sol: R`<p>Pela identidade $(x^{2} + 2y^{2})^{2} - 2(2xy)^{2} = (x^{2} - 2y^{2})^{2}$, de $(3, 2)$ sai $(9 + 8, 12) = (17, 12)$: $289 - 288 = 1$. Não há solução entre as duas: para $y = 3, \dots, 11$, os números $2y^{2} + 1 = 19, 33, 51, 73, 99, 129, 163, 201, 243$ não são quadrados. Resposta: $17$.</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove que a equação $y^{2} = x^{3} + 7$ não tem solução em inteiros.</p>`, fig: L(["y² + 1 = x³ + 8", "x³ + 8 = (x + 2)(x² − 2x + 4)"]),
        d1: `Primeiro mostre que x é ímpar (módulo 8). Depois some 1 aos dois lados e fatore.`, d2: `x² − 2x + 4 = (x − 1)² + 3 deixa resto 3 por 4 quando x é ímpar: tem um fator primo 4k + 3, que dividiria y² + 1.`,
        resp: `demonstração abaixo.`, sol: R`<p>Se $x$ fosse par, $y^{2} \equiv 7 \pmod{8}$: impossível (quadrados deixam $0$, $1$ ou $4$). Logo $x$ é ímpar. Some $1$: $y^{2} + 1 = x^{3} + 8 = (x + 2)(x^{2} - 2x + 4)$. O segundo fator é $(x - 1)^{2} + 3$: positivo e, como $x - 1$ é par, congruente a $3$ módulo $4$. Um número positivo congruente a $3$ módulo $4$ tem algum fator primo da forma $4k + 3$ (se todos fossem $4k + 1$, o produto seria $4k + 1$). Esse primo dividiria $y^{2} + 1$, contrariando o exemplo 3 do tema ${F.ret("matematica/TNO05")}: os divisores primos ímpares de $y^{2} + 1$ são da forma $4k + 1$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Todos os ternos pitagóricos primitivos",
      enun: R`<p>(Clássico.) Sejam $a$, $b$, $c$ inteiros positivos sem fator comum, com $a^{2} + b^{2} = c^{2}$ e $b$ par. Prove que existem inteiros $m \gt n \gt 0$, sem fator comum e de paridades diferentes, tais que $a = m^{2} - n^{2}$, $b = 2mn$ e $c = m^{2} + n^{2}$.</p>`,
      fig: M.tabela(["m, n", "a, b, c"], [["2, 1", "3, 4, 5"], ["3, 2", "5, 12, 12 + 1"], ["4, 1", "15, 8, 17"], ["4, 3", "7, 24, 25"]], D, { w: 100 }),
      dicas: [R`Escreva $b^{2} = c^{2} - a^{2} = (c - a)(c + a)$. Como $a$ e $c$ são ímpares, ponha $u = \dfrac{c + a}{2}$ e $v = \dfrac{c - a}{2}$: então $\left(\dfrac{b}{2}\right)^{2} = uv$.`, R`Mostre que $\text{mdc}(u, v) = 1$ (um fator comum dividiria $u + v = c$ e $u - v = a$). Se o produto de dois números sem fator comum é um quadrado, cada um é um quadrado.`],
      sol: R`<p>Como não há fator comum e $b$ é par, $a$ é ímpar (se fosse par, $c$ também seria) e $c$ é ímpar. Sejam $u = \dfrac{c + a}{2}$ e $v = \dfrac{c - a}{2}$, inteiros positivos com $uv = \left(\dfrac{b}{2}\right)^{2}$. Um fator primo comum de $u$ e $v$ dividiria $u + v = c$ e $u - v = a$, e então $b$: não existe. Num quadrado, cada primo aparece com expoente par; como $u$ e $v$ não têm fator primo comum, cada primo de $uv$ está inteiro em $u$ ou inteiro em $v$, com expoente par: $u = m^{2}$ e $v = n^{2}$. Daí $c = m^{2} + n^{2}$, $a = m^{2} - n^{2}$ e $b = 2mn$, com $m \gt n \gt 0$. $\text{mdc}(m, n) = 1$ porque $\text{mdc}(u, v) = 1$; e as paridades são diferentes porque $c$ é ímpar. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">Dá para pagar 17 com fichas de 4 e de 7?</div><p>Uma equação diofantina é uma equação em que só interessam as soluções <b>inteiras</b>. Isso muda tudo: a reta $4x + 7y = 17$ tem infinitos pontos, mas nenhum deles com as duas coordenadas inteiras e não negativas. Não há um método único; há uma caixa de ferramentas, e este tema junta as cinco que mais aparecem.</p></div>${F.chute({ q: "A equação 6x + 9y = 20 tem alguma solução com x e y inteiros?", ops: ["Sim, uma só", "Sim, infinitas", "Não, nenhuma", "Só com x negativo"], certa: 2, exp: "O lado esquerdo é sempre múltiplo de 3, e 20 não é. Nenhuma solução inteira, nem com negativos." })}`),
      F.secao("linear", "Ferramenta 1: a equação linear", R`<div id="lab-dioflin"></div>
        ${F.caixa("ideia", R`<p>A equação $ax + by = c$ tem solução inteira <b>se, e somente se,</b> $d = \text{mdc}(a, b)$ divide $c$. Nesse caso, a partir de uma solução $(x_0, y_0)$, todas as outras são $x = x_0 + \dfrac{b}{d}\,t$, $y = y_0 - \dfrac{a}{d}\,t$, com $t$ inteiro.</p>`, "Enunciado")}
        ${F.demo("Com números primeiro: 3x + 5y = 7", R`<p>Uma solução: $(4, -1)$. Somando $5$ ao $x$ e tirando $3$ do $y$, a conta não muda: $(9, -4)$, $(14, -7)$, e para o outro lado $(-1, 2)$, $(-6, 5)$. No laboratório, são os pontos verdes, igualmente espaçados sobre a reta.</p>`)}
        ${F.demo("Em geral", R`<p><b>Existência:</b> o lado esquerdo é sempre múltiplo de $d$; e, pelo teorema de Bézout (${F.ret("matematica/TN01")}), existem $u, v$ com $au + bv = d$, que multiplicados por $\dfrac{c}{d}$ dão uma solução. <b>Todas:</b> se $(x, y)$ e $(x_0, y_0)$ são soluções, subtraindo: $a(x - x_0) = -b(y - y_0)$. Dividindo por $d$, os números $\dfrac{a}{d}$ e $\dfrac{b}{d}$ não têm fator comum; logo $\dfrac{b}{d}$ divide $x - x_0$. Pondo $x - x_0 = \dfrac{b}{d}t$, sai $y - y_0 = -\dfrac{a}{d}t$. $\blacksquare$</p>`)}
        ${F.formula(R`x = x_0 + \frac{b}{d}\,t, \qquad y = y_0 - \frac{a}{d}\,t \qquad (t \in \mathbb{Z})`, "solução geral de ax + by = c, com d = mdc(a, b)")}`),
      F.secao("fatoracao", "Ferramenta 2: fatorar", R`<p>Um produto de inteiros igual a um número conhecido deixa poucas possibilidades: os pares de divisores. O trabalho é <b>fabricar</b> o produto.</p>
        ${F.formula(R`xy + ax + by = c \;\Longleftrightarrow\; (x + b)(y + a) = c + ab`, "completar o retângulo")}
        <p>Os outros produtos úteis: $x^{2} - y^{2} = (x - y)(x + y)$ (os dois fatores têm a mesma paridade); soma e diferença de cubos; e $\dfrac1x + \dfrac1y = \dfrac1n$, que vira $(x - n)(y - n) = n^{2}$.</p>
        ${F.caixa("pegadinha", R`<p><b>Não esqueça os fatores negativos.</b> $8 = (-2)(-4)$ também. Eles só saem se o enunciado pedir positivos, e mesmo assim é preciso conferir, porque $x - 3$ negativo ainda pode dar $x$ positivo.</p><p><b>"Pares ordenados":</b> $(2, 7)$ e $(7, 2)$ contam separados, a menos que o enunciado diga o contrário.</p>`, "Pegadinha")}`),
      F.secao("modulo", "Ferramenta 3: olhar módulo alguma coisa", R`<p>Se uma equação tem solução inteira, ela continua valendo quando se olham só os restos. Então, se os restos <b>não fecham</b> em algum módulo, não há solução. A arte é escolher o módulo.</p>
        ${M.tabela(["potência", "módulo", "restos possíveis"], [["quadrado", "3", "0, 1"], ["quadrado", "4", "0, 1"], ["quadrado", "5", "0, 1, 4"], ["quadrado", "8", "0, 1, 4"], ["cubo", "7", "0, 1, 6"], ["cubo", "9", "0, 1, 8"]], D, { w: 110 })}
        ${F.caixa("fisico", R`<p>Como escolher o módulo: (1) um que <b>apague</b> um termo (o $7$ em $a^{2} - 7b^{2}$); (2) para quadrados, $3$, $4$, $5$ e $8$; para cubos, $7$ e $9$: são os módulos em que essas potências deixam poucos restos. E atenção ao sentido da lógica: módulo serve para provar que <b>não</b> há solução. Os restos fecharem num módulo não prova que a solução exista.</p>`, "Pense como matemático")}`),
      F.secao("descida", "Ferramentas 4 e 5: limitar e descer", R`<p><b>Limitar.</b> Se a equação obriga as incógnitas a ficarem num intervalo, basta testar. Em $x^{2} + xy + y^{2} = 7$, completar quadrado mostra que $|y| \le 3$ (problema 11).</p>
        <p><b>Descida infinita.</b> Mostra-se que de uma solução se fabrica outra, <b>menor</b>, do mesmo tipo. Como inteiros positivos não descem para sempre, não havia solução nenhuma.</p>
        ${F.demo("Com números primeiro: x² = 2y²", R`<p>Se houvesse inteiros positivos com $x^{2} = 2y^{2}$, então $x$ seria par, $x = 2x'$; daí $4x'^{2} = 2y^{2}$, $y^{2} = 2x'^{2}$, e $y$ seria par, $y = 2y'$, com $x'^{2} = 2y'^{2}$. O par $(x', y')$ é outra solução, com metade do tamanho. Repetindo, os números nunca parariam de diminuir. Absurdo. $\blacksquare$ (É a prova de que $\sqrt2$ não é uma fração.)</p>`)}`),
      F.secao("pitagoras", "Ternos pitagóricos", R`<p>As soluções em inteiros positivos de $a^{2} + b^{2} = c^{2}$ chamam-se ternos pitagóricos. Todos saem de uma fórmula.</p><div id="lab-terno"></div>
        ${F.formula(R`(m^{2} - n^{2})^{2} + (2mn)^{2} = (m^{2} + n^{2})^{2}`, "identidade dos ternos pitagóricos")}
        <p>A identidade se confere abrindo os quadrados: os dois lados dão $m^{4} + 2m^{2}n^{2} + n^{4}$. O que não é óbvio é a volta: <b>todo</b> terno primitivo (sem fator comum) tem essa forma, com $m$ e $n$ sem fator comum e de paridades diferentes. É o chefão.</p>
        ${F.caixa("olimpiada", R`<p>Num problema de olimpíada, o enunciado raramente diz qual ferramenta usar. Um roteiro que funciona: (1) teste valores pequenos e procure soluções; (2) se não aparecer nenhuma, tente módulos ($3$, $4$, $8$, e os coeficientes do enunciado); (3) se aparecerem poucas, procure uma fatoração ou uma desigualdade que limite; (4) se aparecerem infinitas, procure a fórmula que as gera. E "ache todas as soluções" exige duas coisas: mostrar que as suas funcionam e que não há outras.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Equações como $x^{2} - 2y^{2} = 1$ (equações de Pell) têm infinitas soluções, geradas por potências de $3 + 2\sqrt{2}$; estudá-las leva à aritmética de números como $a + b\sqrt{2}$. E a pergunta "quais primos são soma de dois quadrados?" tem resposta exata, os da forma $4k + 1$ (e o $2$), que usa as ferramentas dos temas anteriores.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Linear $ax + by = c$:</b> tem solução se, e só se, $\text{mdc}(a, b) \mid c$; anda-se de $\dfrac{b}{d}$ em $x$ e $\dfrac{a}{d}$ em $y$.</li><li><b>Fatorar:</b> $(x + b)(y + a) = c + ab$; diferença de quadrados; listar pares de divisores (com os negativos).</li><li><b>Módulo:</b> quadrados: $3$, $4$, $5$, $8$; cubos: $7$, $9$. Serve para provar que não há solução.</li><li><b>Limitar:</b> desigualdade que deixa poucos casos.</li><li><b>Descida infinita:</b> de uma solução, outra menor.</li><li><b>Ternos pitagóricos:</b> $(m^{2} - n^{2},\ 2mn,\ m^{2} + n^{2})$.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-dioflin"); e.outerHTML = F.lab("Reta diofantina: as soluções inteiras de ax + by = c", "lab-dioflin"); SIM.olDiofLin(document.getElementById("lab-dioflin"), F);
    e = document.getElementById("lab-terno"); e.outerHTML = F.lab("Ternos pitagóricos: de m e n aos três lados", "lab-terno"); SIM.olTerno(document.getElementById("lab-terno"), F);
  },
});
