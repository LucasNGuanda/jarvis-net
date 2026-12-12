/* Matemática DM02 · Demonstração por absurdo (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por força bruta (python3 tools/matematica/confere-olim.py):
   P3: de 1 a 100 há 10 quadrados perfeitos, logo 90 inteiros com raiz irracional. P8: 2·3·5·7·11·13 + 1 = 30031 = 59 · 509 (menor fator primo 59).
   P11: de 1 a 100, não são diferença de dois quadrados os 25 números que deixam resto 2 por 4. P14: sete inteiros positivos distintos de soma 100: a menor soma possível dos três maiores é 50 (11, 12, 13, 14, 15, 16, 19).
   Laboratórios (tests/ol/DM02.js): a sobra p² − n·q² só zera quando n é quadrado perfeito (n de 2 a 30, q até 500); produto dos k primeiros primos mais 1: primo para k = 1 a 5 e k = 11, composto nos outros até 13, sempre com fatores fora da lista. */
F.registrar("matematica/DM02", {
  retoma: ["DM01", "TN01", "MB03"],
  html(F) {
    const R = String.raw, M = SIM.mb, Z = SIM.ar, O = SIM.ol, D = window.D, P = O.tema("DM02", F);
    const L = (ls, o) => O.linhas(ls, D, o), fichas = (v, o) => Z.fichas(v, D, o);

    const exemplos = F.exemplo({ titulo: "Três absurdos, passo a passo", casos: [
      { nome: "A raiz de 6 é irracional", gerar: () => ({
        enun: R`<p>Prove que $\sqrt{6}$ é irracional.</p>`,
        fig: L(["suponha  √6 = p/q ,  fração irredutível", "então  p² = 6·q²", "…  p é par  …  q é par  …", "contradição: a fração era irredutível"], { dest: [3] }),
        passos: [R`<p>(i) <b>Negue o que se quer provar.</b> Suponha, por absurdo, que $\sqrt{6}$ é racional: $\sqrt{6} = \dfrac{p}{q}$, com $p$ e $q$ inteiros positivos <b>sem fator comum</b> (toda fração pode ser simplificada até ficar assim).</p>`,
          R`<p>(ii) <b>Tire a raiz do caminho.</b> Elevando ao quadrado: $p^2 = 6\,q^2$. O lado direito é par; logo $p^2$ é par, e então $p$ é par (tema anterior). Escreva $p = 2k$.</p>`,
          R`<p>(iii) <b>Substitua.</b> $4k^2 = 6\,q^2$, isto é, $2k^2 = 3\,q^2$. O lado esquerdo é par; logo $3\,q^2$ é par, e como $3$ é ímpar, $q^2$ é par, e $q$ é par.</p>`,
          R`<p>(iv) <b>A contradição.</b> $p$ e $q$ são os dois pares: têm o fator comum $2$. Mas foram escolhidos sem fator comum. Isso não pode acontecer; logo a suposição era falsa.</p>`],
        resp: R`$\sqrt{6}$ não é racional. $\blacksquare$` }) },
      { nome: "Um logaritmo irracional", gerar: () => ({
        enun: R`<p>Prove que $\log_{10} 2$ é irracional.</p>`,
        fig: fichas([2, 4, 8, 16, 32, 64, 10, 100, 1000], { marca: [10, 100, 1000] }),
        passos: [R`<p>(i) <b>Suponha o contrário:</b> $\log_{10} 2 = \dfrac{p}{q}$, com $p$ e $q$ inteiros positivos (o logaritmo é positivo, pois $2 \gt 1$).</p>`,
          R`<p>(ii) <b>Desfaça o logaritmo.</b> $10^{p/q} = 2$. Elevando à potência $q$: $10^p = 2^q$.</p>`,
          R`<p>(iii) <b>Procure algo que um lado tem e o outro não.</b> $10^p = 2^p \cdot 5^p$ é múltiplo de $5$, porque $p \ge 1$ (na figura: toda potência de $10$ termina em $0$). Já $2^q$ só tem o fator primo $2$: nunca é múltiplo de $5$ (termina em $2$, $4$, $8$ ou $6$).</p>`,
          R`<p>(iv) <b>Contradição:</b> um mesmo número seria e não seria múltiplo de $5$. Logo a suposição era falsa.</p>`],
        resp: R`$\log_{10} 2$ é irracional. $\blacksquare$` }) },
      { nome: "Uma equação sem solução inteira", gerar: () => ({
        enun: R`<p>Prove que não existem inteiros $a$ e $b$ com $a^2 = 4b + 3$.</p>`,
        fig: M.tabela(["a", "a²", "resto de a² por 4"], [[0, 0, 0], [3, 9, 1], [4, 16, 0], [5, 25, 1], [6, 36, 0], [7, 49, 1]], D),
        passos: [R`<p>(i) <b>Suponha que existem.</b> Então $a^2$ deixaria resto $3$ na divisão por $4$.</p>`,
          R`<p>(ii) <b>Separe em casos, pela paridade de $a$.</b> Se $a = 2k$: $a^2 = 4k^2$, resto $0$. Se $a = 2k + 1$: $a^2 = 4\,(k^2 + k) + 1$, resto $1$ (a tabela mostra os dois restos que aparecem).</p>`,
          R`<p>(iii) <b>Contradição nos dois casos:</b> o resto de $a^2$ por $4$ nunca é $3$. Logo não há tais inteiros.</p>`,
          R`<p>(iv) <b>Observação:</b> quando a prova se divide em casos, a contradição tem de aparecer em <b>todos</b> eles.</p>`],
        resp: R`não existem. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Quer-se provar, por absurdo, que "não existem inteiros $a$ e $b$ com $6a + 9b = 100$". Qual é a frase que abre a demonstração?</p>`,
        fig: L(["quero:  não existem inteiros a, b com 6a + 9b = 100", "por absurdo, suponha que  …"], { dest: [1] }),
        alts: [R`Suponha que $6a + 9b \ne 100$ para todos os inteiros $a$ e $b$.`, R`Suponha que existem inteiros $a$ e $b$ com $6a + 9b = 100$.`, R`Suponha que $a$ e $b$ não são inteiros.`, R`Suponha que $100$ é múltiplo de $3$.`, R`Suponha que $6a + 9b = 100$ para todos os inteiros $a$ e $b$.`], certa: "B",
        d1: `No absurdo supõe-se a negação exata do que se quer provar.`, d2: `A negação de "não existem" é "existem" (pelo menos um par), e não "todos".`,
        resp: `alternativa B.`, sol: R`<p>A negação de "não existem inteiros $a$, $b$ com $6a + 9b = 100$" é "existem inteiros $a$, $b$ com $6a + 9b = 100$". A alternativa A repete a tese; a E nega demais (não é preciso que todos sirvam); a D seria a contradição a que se chega, e não o ponto de partida.</p>` }),
      P(2, "Físico", { enun: R`<p>Complete a demonstração do problema anterior: prove que não existem inteiros $a$ e $b$ com $6a + 9b = 100$.</p>`,
        fig: fichas([6, 9, 15, 21, 24, 30, "…", 100], { marca: [100] }),
        d1: R`Ponha um fator comum em evidência no lado esquerdo.`, d2: R`$6a + 9b = 3\,(2a + 3b)$. E $100$?`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que existem. Então $100 = 6a + 9b = 3\,(2a + 3b)$ seria múltiplo de $3$. Mas $100 = 3 \cdot 33 + 1$ não é múltiplo de $3$. Contradição; logo não existem tais inteiros. $\blacksquare$</p>` }),
      P(3, "Físico", { enun: R`<p>Sabe-se (e a teoria deste tema prova) que, para $n$ inteiro positivo, $\sqrt{n}$ é racional <b>somente</b> quando $n$ é um quadrado perfeito. Quantos inteiros $n$ de $1$ a $100$ têm $\sqrt{n}$ irracional?</p>`,
        fig: fichas([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], { marca: [1, 4, 9] }), num: 90,
        d1: `Conte os que têm raiz racional e tire do total.`, d2: R`Os quadrados perfeitos até $100$ são $1^2, 2^2, \dots, 10^2$.`,
        resp: `90.`, sol: R`<p>Há $10$ quadrados perfeitos de $1$ a $100$ (de $1^2$ a $10^2$). Os outros $100 - 10 = 90$ inteiros têm raiz irracional.</p>` }),
      P(4, "Físico", { enun: R`<p>(Clássico.) Prove que $\sqrt{3}$ é irracional.</p>`,
        fig: L(["suponha  √3 = p/q ,  irredutível", "p² = 3·q²   ⇒   3 divide p   ⇒   …"], { dest: [1] }),
        d1: R`Imite a prova da raiz de $2$, trocando "par" por "múltiplo de $3$".`, d2: R`Você vai precisar de: se $p^2$ é múltiplo de $3$, então $p$ é múltiplo de $3$ (provado no tema anterior).`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha $\sqrt{3} = p/q$, com $p$, $q$ inteiros positivos sem fator comum. Então $p^2 = 3\,q^2$, múltiplo de $3$; logo $p$ é múltiplo de $3$: $p = 3k$. Substituindo: $9k^2 = 3\,q^2$, isto é, $q^2 = 3k^2$; logo $q$ também é múltiplo de $3$. Então $p$ e $q$ têm o fator comum $3$: contradição. $\blacksquare$</p>` }),
      P(5, "Físico", { enun: R`<p>Prove: a soma de um número racional com um número irracional é irracional.</p>`,
        fig: L(["r racional ,  t irracional", "suponha  r + t = s  racional", "então  t = s − r  …"], { dest: [2] }),
        d1: `Suponha que a soma é racional e isole o irracional.`, d2: `A diferença de dois racionais é racional (subtraia as frações).`,
        resp: `demonstração abaixo.`, sol: R`<p>Sejam $r = \dfrac{a}{b}$ racional e $t$ irracional, e suponha que $s = r + t$ é racional, $s = \dfrac{c}{d}$. Então $t = s - r = \dfrac{c}{d} - \dfrac{a}{b} = \dfrac{cb - ad}{db}$, quociente de inteiros com denominador não nulo: $t$ seria racional. Contradição. $\blacksquare$</p>` }),
      P(6, "Físico", { enun: R`<p>Uma das afirmações abaixo é <b>falsa</b>. Qual?</p>`,
        fig: fichas(["√2", "−√2", "√3", "1/2", "√2 + √3"]),
        alts: [`A soma de um racional com um irracional é irracional.`, `O produto de um racional não nulo por um irracional é irracional.`, R`O número $\sqrt{2} + \sqrt{3}$ é irracional.`, `A soma de dois irracionais é sempre irracional.`, `Se o quadrado de um número é irracional, o número é irracional.`], certa: "D",
        d1: `Procure um contraexemplo simples para uma delas: dois irracionais cuja soma seja um inteiro.`, d2: R`Some $\sqrt{2}$ com o seu oposto.`,
        resp: `alternativa D.`, sol: R`<p>$\sqrt{2} + (-\sqrt{2}) = 0$, racional: a D é falsa. As outras são verdadeiras: A é o problema 5; B prova-se do mesmo jeito (dividindo pelo racional); C é o problema 13; E é a contrapositiva de "o quadrado de um racional é racional".</p>` }),
      P(7, "Físico", { enun: R`<p>Prove que não existe o <b>menor</b> número racional positivo.</p>`,
        fig: L(["suponha que m é o menor racional positivo", "olhe para  m/2"], { dest: [1] }),
        d1: `Suponha que existe e fabrique, a partir dele, um racional positivo ainda menor.`, d2: R`Se $m \gt 0$ é racional, então $\dfrac{m}{2}$ também é racional e positivo.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que $m = \dfrac{a}{b}$ é o menor racional positivo. Então $\dfrac{m}{2} = \dfrac{a}{2b}$ é racional, é positivo e é menor que $m$. Isso contradiz a escolha de $m$. Logo não existe tal número. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Seja $N = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30\,031$. Esse número não é primo. Qual é o seu <b>menor fator primo</b>?</p>`,
        fig: fichas([2, 3, 5, 7, 11, 13, "+1", 30031], { marca: [30031] }), num: 59,
        d1: R`Nenhum dos primos $2, 3, 5, 7, 11, 13$ pode dividir $N$: por quê? Então comece a testar do $17$ em diante.`, d2: R`Teste $17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, \dots$ Basta ir até $\sqrt{30\,031} \approx 173$.`,
        resp: `59.`, sol: R`<p>Como $N$ deixa resto $1$ na divisão por cada um dos primos de $2$ a $13$, nenhum deles divide $N$. Testando os seguintes, o primeiro que divide é $59$: $30\,031 = 59 \cdot 509$. O exemplo mostra o cuidado necessário na prova de que há infinitos primos: "produto mais um" não precisa ser primo; o que se garante é que os seus fatores primos são <b>novos</b>.</p>` }),
      P(9, "Físico", { enun: R`<p>Prove que $\log_2 3$ é irracional.</p>`,
        fig: fichas([2, 4, 8, 16, 32, 3, 9, 27, 81, 243]),
        d1: R`Suponha $\log_2 3 = \dfrac{p}{q}$, com $p$, $q$ inteiros positivos, e desfaça o logaritmo.`, d2: R`Chega-se a $2^p = 3^q$. Olhe a paridade dos dois lados.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha $\log_2 3 = \dfrac{p}{q}$ com $p, q$ inteiros positivos. Então $2^{p/q} = 3$, e elevando a $q$: $2^p = 3^q$. O lado esquerdo é par (pois $p \ge 1$) e o direito é ímpar (produto de ímpares). Contradição. $\blacksquare$</p>` }),
      P(10, "Físico", { enun: R`<p>Prove que não existem inteiros positivos $a$ e $b$ com $a^2 - b^2 = 2026$.</p>`,
        fig: L(["a² − b² = (a − b)·(a + b)", "(a + b) − (a − b) = 2b :  os dois fatores têm a mesma paridade"], { dest: [1] }),
        d1: R`Fatore: $a^2 - b^2 = (a - b)(a + b)$. O que os dois fatores têm em comum?`, d2: R`A diferença entre os fatores é $2b$, par: ou os dois são ímpares, ou os dois são pares. Veja o que acontece com o produto em cada caso.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que existem. $(a - b)(a + b) = 2026$, e os fatores diferem de $2b$: têm a mesma paridade. Se os dois são ímpares, o produto é ímpar, mas $2026$ é par. Se os dois são pares, o produto é múltiplo de $4$, mas $2026 = 4 \cdot 506 + 2$ não é. Contradição nos dois casos. $\blacksquare$</p>` }),
      P(11, "Máximo", { enun: R`<p>Quantos inteiros de $1$ a $100$ <b>não</b> podem ser escritos como diferença de dois quadrados de inteiros (o zero vale: $9 = 3^2 - 0^2$)?</p>`,
        fig: M.tabela(["n", "como a² − b²"], [[1, "1 − 0"], [3, "4 − 1"], [4, "4 − 0"], [5, "9 − 4"], [8, "9 − 1"], [2, "?"]], D), num: 25,
        d1: `O problema anterior mostra quem com certeza não pode. Falta mostrar que todos os outros podem.`, d2: R`Ímpar: $2k + 1 = (k + 1)^2 - k^2$. Múltiplo de $4$: $4k = (k + 1)^2 - (k - 1)^2$.`,
        resp: `25.`, sol: R`<p>Como no problema 10, $a^2 - b^2$ é ímpar ou múltiplo de $4$; então os números que deixam resto $2$ na divisão por $4$ não podem. Todos os outros podem: $2k + 1 = (k + 1)^2 - k^2$ e $4k = (k + 1)^2 - (k - 1)^2$. Os que não podem são $2, 6, 10, \dots, 98$: ao todo $25$ números.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove que existem infinitos primos da forma $4k + 3$ (como $3, 7, 11, 19, 23, \dots$).</p>`,
        fig: fichas([3, 7, 11, 19, 23, 31, 43, 47, "…"]),
        d1: R`Suponha que são só $p_1, \dots, p_r$ e monte um número da forma $4k + 3$ que nenhum deles divide: $N = 4\,p_1 p_2 \cdots p_r - 1$.`, d2: R`O produto de números da forma $4k + 1$ é da forma $4k + 1$ (primeiro exemplo do tema anterior). Então $N$ não pode ter só fatores primos dessa forma.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que há só um número finito deles: $p_1, p_2, \dots, p_r$. Seja $N = 4\,p_1 p_2 \cdots p_r - 1$, que deixa resto $3$ por $4$ e é ímpar. Todo fator primo de $N$ é ímpar, logo é da forma $4k + 1$ ou $4k + 3$. Se todos fossem da forma $4k + 1$, o produto deles, que é $N$, seria da forma $4k + 1$: não é. Então $N$ tem um fator primo $p$ da forma $4k + 3$, e $p$ é algum $p_i$ da lista. Mas $p_i$ divide $4\,p_1 \cdots p_r$; dividindo também $N$, dividiria a diferença, que é $1$. Contradição. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Prove que $\sqrt{2} + \sqrt{3}$ é irracional.</p>`,
        fig: L(["suponha  √2 + √3 = r  racional", "eleve ao quadrado:  5 + 2·√6 = r²"], { dest: [1] }),
        d1: R`Suponha que a soma é um racional $r$ e eleve ao quadrado.`, d2: R`Isole $\sqrt{6}$ e use o primeiro exemplo deste tema.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha $\sqrt{2} + \sqrt{3} = r$, racional. Elevando ao quadrado: $2 + 2\sqrt{6} + 3 = r^2$, logo $\sqrt{6} = \dfrac{r^2 - 5}{2}$, que é racional (contas com racionais dão racionais). Mas $\sqrt{6}$ é irracional (primeiro exemplo). Contradição. $\blacksquare$</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico, em versão numérica.) Sete inteiros positivos <b>distintos</b> têm soma $100$. Qual é o <b>menor</b> valor possível para a soma dos três maiores? (Saiba provar que menos que isso é impossível.)</p>`,
        fig: fichas(["a", "b", "c", "d", "e", "f", "g", "=", 100], { marca: ["e", "f", "g"] }), num: 50,
        d1: R`Ordene: $a \lt b \lt c \lt d \lt e \lt f \lt g$. Suponha, por absurdo, $e + f + g \le 49$ e descubra o que isso força sobre $e$.`, d2: R`Se $e + f + g \le 49$, então $e \le 15$ (senão $e \ge 16$, $f \ge 17$, $g \ge 18$ e a soma passaria de $49$). Daí $d \le 14$, $c \le 13$, …`,
        resp: `50.`, sol: R`<p>Ordene $a \lt b \lt c \lt d \lt e \lt f \lt g$ e suponha $e + f + g \le 49$. Se fosse $e \ge 16$, teríamos $e + f + g \ge 16 + 17 + 18 = 51$; logo $e \le 15$. Então $d \le 14$, $c \le 13$, $b \le 12$, $a \le 11$, e $a + b + c + d \le 50$. A soma total seria no máximo $50 + 49 = 99$, menor que $100$: contradição. Logo $e + f + g \ge 50$. E $50$ é atingido: $11, 12, 13, 14, 15, 16, 19$.</p>` }),
      P(15, "Máximo", { enun: R`<p>(Clássico.) Sejam $a$, $b$, $c$ inteiros <b>ímpares</b>. Prove que a equação $a\,t^2 + b\,t + c = 0$ não tem solução <b>racional</b>.</p>`,
        fig: L(["suponha  t = p/q  irredutível", "a·p² + b·p·q + c·q² = 0", "p e q não são os dois pares:  restam três casos"], { dest: [2] }),
        d1: R`Suponha $t = \dfrac{p}{q}$ irredutível, substitua e multiplique por $q^2$.`, d2: R`Em $a\,p^2 + b\,p\,q + c\,q^2 = 0$, veja a paridade de cada parcela nos casos: $p$, $q$ ímpares; $p$ par e $q$ ímpar; $p$ ímpar e $q$ par.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha a solução $t = p/q$, com $p$, $q$ inteiros sem fator comum. Multiplicando a equação por $q^2$: $a\,p^2 + b\,p\,q + c\,q^2 = 0$. Como $p$ e $q$ não são os dois pares, há três casos. <b>Os dois ímpares:</b> três parcelas ímpares, soma ímpar. <b>$p$ par, $q$ ímpar:</b> par + par + ímpar, soma ímpar. <b>$p$ ímpar, $q$ par:</b> ímpar + par + par, soma ímpar. Em todos, o lado esquerdo é ímpar e não pode valer $0$. Contradição. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove que não existe triângulo equilátero com os três vértices em pontos de coordenadas inteiras do plano.</p>`,
        fig: O.rede(8, 4, [[1, 0], [6, 1], [3, 4]], D, { rot: ["A", "B", "C"], leg: "um triângulo com vértices na rede: a área é sempre racional" }),
        d1: R`Calcule a área de dois jeitos. Pela fórmula das coordenadas (${F.ret("matematica/GA01")}), a área de um triângulo com vértices inteiros é metade de um inteiro.`, d2: R`Se o lado é $\ell$, então $\ell^2$ é inteiro (Pitágoras nas coordenadas) e a área do equilátero é $\dfrac{\ell^2 \sqrt{3}}{4}$.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que existe, com vértices $A$, $B$, $C$ de coordenadas inteiras. (1) A área, pela fórmula $\tfrac{1}{2}\,|x_A (y_B - y_C) + x_B (y_C - y_A) + x_C (y_A - y_B)|$, é metade de um inteiro: é racional. (2) O quadrado do lado, $\ell^2 = (x_B - x_A)^2 + (y_B - y_A)^2$, é um inteiro positivo, e a área do triângulo equilátero é $\dfrac{\ell^2 \sqrt{3}}{4}$. Igualando, $\sqrt{3} = \dfrac{4 \cdot \text{área}}{\ell^2}$ seria racional. Contradição com o problema 4. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Nenhum polinômio fabrica só primos",
      enun: R`<p>(Clássico.) No tema anterior, $n^2 + n + 41$ parecia dar sempre primo e falhou em $n = 40$. Prove que isso é inevitável: não existe polinômio $f$ de coeficientes inteiros, <b>não constante</b>, tal que $f(n)$ seja primo para todo inteiro $n \ge 0$.</p>`,
      fig: M.tabela(["n", "n² + n + 41"], [[0, 41], [41, 1763], [82, 6847], [123, 15293]], D),
      dicas: [R`Seja $q = f(0)$, que é primo. Olhe $f(q)$, $f(2q)$, $f(3q)$, … (na tabela, $q = 41$: todos os valores são múltiplos de $41$).`, R`Se $f(n) = c_d n^d + \dots + c_1 n + c_0$, então $f(kq) - f(0)$ é múltiplo de $q$. Um primo múltiplo de $q$ só pode ser o próprio $q$. Quantas vezes um polinômio não constante pode assumir o mesmo valor?`],
      sol: R`<p>Suponha que tal $f$ existe, $f(n) = c_d n^d + \dots + c_1 n + c_0$. Então $q = f(0) = c_0$ é primo. Para todo inteiro $k \ge 1$, cada parcela $c_j (kq)^j$ com $j \ge 1$ é múltipla de $q$; logo $f(kq)$ é múltiplo de $q$. Mas $f(kq)$ é primo, e o único primo múltiplo de $q$ é $q$. Assim $f(kq) = q$ para todo $k \ge 1$: o polinômio $f(x) - q$ teria infinitas raízes ($q, 2q, 3q, \dots$). Um polinômio não nulo de grau $d$ tem no máximo $d$ raízes (${F.ret("matematica/PL02")}); logo $f(x) - q$ é o polinômio nulo e $f$ é constante. Contradição. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · técnicas de demonstração</div><div class="q">Como provar que uma coisa não existe, se não dá para olhar todos os casos?</div><p>Ninguém consegue testar todas as frações para ver se alguma, ao quadrado, dá 2. A saída é supor que a fração existe e seguir as consequências até bater numa impossibilidade. Se uma suposição leva a algo impossível, a suposição é falsa.</p></div>${F.chute({ q: R`Entre as frações de denominador até $12$, a que mais se aproxima de $\sqrt{2}$ é $\dfrac{17}{12}$. Quanto vale $17^2 - 2 \cdot 12^2$?`, ops: ["0: a fração é exatamente a raiz.", "1: passa por pouco, mas não é zero.", "−1", "Não é um inteiro."], certa: 1, exp: R`$289 - 288 = 1$. A sobra é pequena, mas é um inteiro diferente de zero; no laboratório dá para ver que ela nunca zera.` })}`),
      F.secao("laboratorio", "Laboratório: a fração que nunca chega", R`<p>Se $\sqrt{n} = \dfrac{p}{q}$, então $p^2 - n\,q^2 = 0$. O laboratório procura essa sobra zero entre as melhores frações de cada denominador.</p><div id="lab-raiz"></div>`),
      F.secao("metodo", "O método", R`<p>Para provar uma afirmação $A$ por absurdo:</p><ol><li>suponha que $A$ é <b>falsa</b> (escreva a negação por extenso);</li><li>tire consequências, com passos justificados;</li><li>chegue a uma <b>contradição</b>: algo que nega um fato conhecido, a própria suposição ou uma hipótese do problema;</li><li>conclua: a suposição era falsa, logo $A$ é verdadeira.</li></ol>
        ${F.demo("Com números primeiro: 6a + 10b nunca dá 2025", R`<p>Tente: $6 \cdot 1 + 10 \cdot 1 = 16$, $6 \cdot 5 + 10 \cdot 7 = 100$, $6 \cdot 300 + 10 \cdot 22 = 2020$… sempre par. Agora o argumento: suponha $6a + 10b = 2025$ com $a$, $b$ inteiros. O lado esquerdo é $2\,(3a + 5b)$, par; o direito é ímpar. Um número não pode ser par e ímpar: contradição. Logo não existem tais $a$, $b$.</p>`)}
        ${F.caixa("ideia", R`<p>O absurdo dá de presente uma <b>hipótese a mais</b>: a negação da tese. É por isso que ele funciona tão bem para afirmações negativas ("não existe", "é irracional", "é infinito"): a negação delas é positiva e concreta ("existe um", "é igual a $p/q$", "a lista é $p_1, \dots, p_r$").</p>`, "Enunciado")}
        ${F.caixa("fisico", R`<p>Absurdo ou contrapositiva? Na contrapositiva de "$P \Rightarrow Q$" você parte de "não $Q$" e tem de chegar exatamente a "não $P$". No absurdo você parte de "$P$ e não $Q$" e pode chegar a <b>qualquer</b> contradição. O absurdo é mais livre; a contrapositiva, quando funciona, deixa a prova mais limpa. Se a sua prova por absurdo nunca usou $P$, ela era uma contrapositiva disfarçada: reescreva.</p>`, "Pense como matemático")}`),
      F.secao("raiz2", "A raiz de 2 é irracional", R`${F.demo("Com números primeiro", R`<p>$\dfrac{7}{5}$ ao quadrado dá $\dfrac{49}{25}$: quase $2$, porque $49$ é quase $50$. $\dfrac{17}{12}$: $289$ contra $288$. $\dfrac{99}{70}$: $9801$ contra $9800$. Sempre "quase". Para a igualdade, seria preciso $p^2 = 2\,q^2$ exatamente.</p>`)}
        ${F.demo("Em geral (clássico)", R`<p>Suponha $\sqrt{2} = \dfrac{p}{q}$, com $p$, $q$ inteiros positivos <b>sem fator comum</b>. Então $p^2 = 2\,q^2$ é par; logo $p$ é par (tema anterior): $p = 2k$. Substituindo, $4k^2 = 2\,q^2$, isto é, $q^2 = 2k^2$, par; logo $q$ é par. Então $2$ é fator comum de $p$ e $q$: contradição com a escolha da fração. $\blacksquare$</p>`)}
        ${F.formula(R`\sqrt{n} \text{ racional} \iff n \text{ é quadrado perfeito} \quad (n \text{ inteiro positivo})`, "raiz de inteiro: ou é inteira, ou é irracional")}
        ${F.demo("Por que vale para todo n", R`<p>Suponha $\sqrt{n} = \dfrac{p}{q}$ irredutível, com $q \gt 1$. Então $p^2 = n\,q^2$. Tome um primo $r$ que divide $q$. Ele divide $n\,q^2 = p^2$, logo divide $p$ (um primo que divide um produto divide um dos fatores, ${F.ret("matematica/TN01")}). Então $r$ divide $p$ e $q$: contradição. Portanto $q = 1$ e $n = p^2$ é quadrado perfeito. $\blacksquare$</p>`)}
        ${F.caixa("pegadinha", R`<p>Esquecer o "sem fator comum". Sem essa escolha no começo, concluir que $p$ e $q$ são pares não contradiz nada. A contradição precisa bater em algo que foi <b>dito antes</b>.</p><p>Outra: supor a negação errada. A negação de "$\sqrt{2}$ é irracional" é "$\sqrt{2}$ é racional", e não "$\sqrt{2}$ é inteiro".</p>`, "Pegadinha")}`),
      F.secao("primos", "Existem infinitos primos", R`${F.demo("Com números primeiro", R`<p>Finja que os únicos primos são $2$, $3$ e $5$. Monte $N = 2 \cdot 3 \cdot 5 + 1 = 31$. Dividido por $2$, por $3$ ou por $5$, sobra sempre $1$. Então $31$ não tem nenhum dos "únicos primos" como fator; mas todo inteiro maior que $1$ tem algum fator primo. A lista estava incompleta.</p>`)}
        ${F.demo("Em geral (clássico)", R`<p>Suponha que os primos são só $p_1, p_2, \dots, p_r$. Seja $N = p_1 p_2 \cdots p_r + 1$. Como $N \gt 1$, algum primo $p$ divide $N$. Esse $p$ está na lista (ela tem todos); então $p$ divide o produto $p_1 \cdots p_r$. Dividindo $N$ e o produto, $p$ divide a diferença, que é $1$. Nenhum primo divide $1$: contradição. $\blacksquare$</p>`)}
        <p>Atenção ao que a prova <b>não</b> diz: ela não diz que $N$ é primo. No laboratório, com os seis primeiros primos, $N = 30\,031 = 59 \cdot 509$.</p><div id="lab-euclides"></div>
        ${F.formula(R`N = p_1 p_2 \cdots p_r + 1 \;\Rightarrow\; N \text{ deixa resto } 1 \text{ na divisão por cada } p_i`, "o número que escapa de qualquer lista")}`),
      F.secao("minimo", "O menor elemento como arma", R`<p>Muitos absurdos começam assim: "se existisse algum, existiria o <b>menor</b>". Todo conjunto não vazio de inteiros positivos tem um menor elemento; se a partir dele se constrói um menor ainda, há contradição.</p>
        ${F.demo("A raiz de 2, de outro jeito", R`<p>Suponha que existem inteiros positivos com $p^2 = 2\,q^2$ e escolha o par com o <b>menor</b> $q$. Como $q \lt p \lt 2q$ (pois $q^2 \lt 2q^2 = p^2 \lt 4q^2$), os números $p' = 2q - p$ e $q' = p - q$ são inteiros positivos, com $q' \lt q$. E eles também servem: $p'^2 - 2\,q'^2 = (4q^2 - 4pq + p^2) - 2\,(p^2 - 2pq + q^2) = 2q^2 - p^2 = 0$. Um par com denominador menor que o menor: contradição. $\blacksquare$</p><p>Com números: de um suposto $\tfrac{17}{12}$ sairia $\tfrac{2 \cdot 12 - 17}{17 - 12} = \tfrac{7}{5}$, depois $\tfrac{3}{2}$, depois $\tfrac{1}{1}$… uma descida que não pode continuar para sempre.</p>`)}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, o absurdo aparece muito em três situações: provar que algo <b>não existe</b> (uma solução inteira, uma configuração num tabuleiro); provar que um conjunto é <b>infinito</b>; e provar um <b>mínimo</b> ou <b>máximo</b> ("se a soma fosse menor que $50$…", como no problema 14). Nessas questões costuma-se cobrar também o exemplo que atinge o valor: a cota sem o exemplo fica incompleta.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>O argumento do "menor contraexemplo" é a outra face da indução (tema seguinte) e, na universidade, vira o <b>princípio da boa ordenação</b>. A descida da raiz de $2$ é o primeiro exemplo de um método inteiro, a descida infinita, que reaparece nas equações diofantinas (${F.ret("matematica/TNO06")}).</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Absurdo:</b> suponha a negação, deduza, chegue a uma contradição, conclua.</li><li>Escreva a negação <b>por extenso</b> ("existe…", "é igual a $p/q$ irredutível", "a lista completa é…").</li><li><b>Irracionalidade:</b> suponha $p/q$ sem fator comum e mostre que há fator comum.</li><li><b>Infinitude:</b> suponha a lista finita e construa um elemento fora dela.</li><li><b>Menor elemento:</b> pegue o menor contraexemplo e fabrique um menor.</li><li>Em prova com casos, a contradição tem de aparecer em todos.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-raiz"); e.outerHTML = F.lab("A fração que nunca chega: p² − n·q² para a raiz de n", "lab-raiz"); SIM.olRaiz(document.getElementById("lab-raiz"), F);
    e = document.getElementById("lab-euclides"); e.outerHTML = F.lab("O produto dos primos mais um: sempre aparece primo novo", "lab-euclides"); SIM.olEuclides(document.getElementById("lab-euclides"), F);
  },
});
