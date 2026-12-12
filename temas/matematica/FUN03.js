/* Matemática FUN03 · Problemas de olimpíada (equações funcionais; aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico". Nenhum problema de prova real foi copiado.
   Gabaritos conferidos em Python (python3 tools/matematica/confere-olim.py):
   P1: f(x) = 2x + 3, f(5) = 13. P3: 6. P4: 10 involuções em 4 elementos (enumeração das 256 funções). P5: f(0) = 2 e f(f(n)) = n + 6: cadeia 0 → 2 → 6 → 8 → 12 → 14 → 18 → 20 → 24, f(20) = 24.
   P6: 4. P8: 10. P9: f(y) = 5y − 6, f(4) = 14. P10: 8. P11: 76 involuções em 6 elementos (enumeração das 46 656 funções). P13: 30 (busca: até 16, com valores até 40, a única função crescente e multiplicativa com f(2) = 2 é a identidade).
   P15: 196 funções com f(f(x)) = f(x) em 5 elementos (enumeração das 3125).
   Exemplos: f(f(x)) = 9x + 8 afim: 3x + 2 e −3x − 4; f injetora com f(x + f(y)) = f(x + 2y + 5): f(y) = 2y + 5; f(f(n)) = n + 2 com f(0) = 1: f(n) = n + 1 para n ≥ 0.
   Chefão: f(f(x) + f(y)) = x + y nos racionais: só x e −x (busca entre as afins de coeficientes racionais numa grade; conferência das duas).
   Laboratórios (tests/ol/FUN03.js): as 3125 funções de {1..5} conferidas com contas à parte; as soluções afins substituídas de volta. */
F.registrar("matematica/FUN03", {
  retoma: ["FUN01", "FUN02", "FX01"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("FUN03", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Injetividade, f(f(x)) e cadeias", casos: [
      { nome: "Compor uma função afim com ela mesma", gerar: () => ({
        enun: R`<p>Ache todas as funções afins $f(x) = mx + n$ com $f(f(x)) = 9x + 8$ para todo real $x$.</p>`,
        fig: L(["f(x) = mx + n", "f(f(x)) = 9x + 8", "m = ?  n = ?"]),
        passos: [R`<p>(i) <b>Componha:</b> $f(f(x)) = m(mx + n) + n = m^{2}x + n(m + 1)$.</p>`,
          R`<p>(ii) <b>Compare os coeficientes:</b> $m^{2} = 9$ e $n(m + 1) = 8$.</p>`,
          R`<p>(iii) <b>Caso $m = 3$:</b> $4n = 8$, então $n = 2$. <b>Caso $m = -3$:</b> $-2n = 8$, então $n = -4$.</p>`,
          R`<p>(iv) <b>Confira a segunda:</b> $-3(-3x - 4) - 4 = 9x + 12 - 4 = 9x + 8$. Vale.</p>`],
        resp: R`$f(x) = 3x + 2$ e $f(x) = -3x - 4$.` }) },
      { nome: "Usar a injetividade para tirar o f de fora", gerar: () => ({
        enun: R`<p>A função $f$, dos reais nos reais, é injetora e satisfaz $f(x + f(y)) = f(x + 2y + 5)$ para todos os reais $x$ e $y$. Ache $f$.</p>`,
        fig: L(["f injetora", "f(x + f(y)) = f(x + 2y + 5)", "f de coisas iguais ⇒ coisas iguais"]),
        passos: [R`<p>(i) <b>Injetora quer dizer:</b> se $f(A) = f(B)$, então $A = B$.</p>`,
          R`<p>(ii) <b>Aplique:</b> de $f(x + f(y)) = f(x + 2y + 5)$ vem $x + f(y) = x + 2y + 5$.</p>`,
          R`<p>(iii) <b>Simplifique:</b> $f(y) = 2y + 5$ para todo $y$.</p>`,
          R`<p>(iv) <b>Confira:</b> $f(y) = 2y + 5$ é injetora, e os dois lados da equação ficam $f(x + 2y + 5)$. Vale.</p>`],
        resp: R`$f(y) = 2y + 5$.` }) },
      { nome: "Seguir a cadeia nos inteiros", gerar: () => ({
        enun: R`<p>A função $f$, dos inteiros nos inteiros, satisfaz $f(f(n)) = n + 2$ para todo inteiro $n$, e $f(0)$ vale um. Calcule $f(3)$ e $f(4)$.</p>`,
        fig: L(["f(f(n)) = n + 2", "f(0) vale um", "0 → f(0) → f(f(0)) → …"]),
        passos: [R`<p>(i) <b>Aplique a equação em $n = 0$:</b> $f(f(0)) = 2$. Como $f(0)$ vale um, isso diz que $f$ leva o número um em $2$.</p>`,
          R`<p>(ii) <b>Agora em $n$ igual a um:</b> $f(f(n)) = 3$, e o $f(n)$ de dentro vale $2$: logo $f(2) = 3$.</p>`,
          R`<p>(iii) <b>Em $n = 2$:</b> $f(f(2)) = 4$, isto é, $f(3) = 4$. <b>Em $n = 3$:</b> $f(f(3)) = 5$, isto é, $f(4) = 5$.</p>`,
          R`<p>(iv) <b>Leitura:</b> cada valor conhecido entrega o seguinte. A cadeia $0 \to 1 \to 2 \to 3 \to 4 \to 5 \to \ldots$ mostra $f(n) = n + 1$ para os valores alcançados.</p>`],
        resp: R`$f(3) = 4$ e $f(4) = 5$.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>A função afim crescente $f(x) = mx + n$ satisfaz $f(f(x)) = 4x + 9$ para todo real $x$. Quanto vale $f(5)$?</p>`, fig: L(["f(x) = mx + n, crescente", "f(f(x)) = 4x + 9", "f(5) = ?"]), num: 13,
        d1: `f(f(x)) = m²x + n(m + 1).`, d2: `m = 2 (crescente) e 3n = 9.`,
        resp: `13.`, sol: R`<p>Compondo: $m^{2}x + n(m + 1) = 4x + 9$. Como $f$ é crescente, $m = 2$, e $3n = 9$ dá $n = 3$. Logo $f(x) = 2x + 3$ e o valor pedido é $13$.</p>` }),
      P(2, "Físico", { enun: R`<p>Uma função $f$, dos reais nos reais, satisfaz $f(f(x)) = x + 1$ para todo real $x$. O que se pode garantir?</p>`, fig: L(["f(f(x)) = x + 1", "injetora?  sobrejetora?"]),
        alts: [`$f$ é injetora, mas pode não ser sobrejetora.`, `$f$ é sobrejetora, mas pode não ser injetora.`, `$f$ é injetora e sobrejetora.`, `$f$ pode não ser nem injetora nem sobrejetora.`, `$f$ é constante.`], certa: "C",
        d1: `Se f(a) = f(b), aplique f aos dois lados.`, d2: `Para a sobrejetividade: todo real t é igual a f(f(t − 1)).`,
        resp: `C.`, sol: R`<p><b>Injetora:</b> se $f(a) = f(b)$, então $f(f(a)) = f(f(b))$, isto é, $a + 1 = b + 1$ e $a = b$. <b>Sobrejetora:</b> dado um real $t$, vale $t = f(f(t - 1))$: $t$ é o valor de $f$ no ponto $f(t - 1)$.</p>` }),
      P(3, "Físico", { enun: R`<p>A função $f$ é injetora. Qual é a solução da equação $f(2x + 1) = f(x + 7)$?</p>`, fig: L(["f injetora", "f(2x + 1) = f(x + 7)", "x = ?"]), num: 6,
        d1: `Injetora: valores iguais só em pontos iguais.`, d2: `2x + 1 = x + 7.`,
        resp: `6.`, sol: R`<p>Como $f$ é injetora, $f(2x + 1) = f(x + 7)$ obriga $2x + 1 = x + 7$. A solução é $6$.</p>` }),
      P(4, "Físico", { enun: R`<p>Quantas funções $f$ do conjunto $\{1, 2, 3, 4\}$ nele mesmo satisfazem $f(f(x)) = x$ para todo $x$?</p>`, fig: L(["f: {1, 2, 3, 4} → {1, 2, 3, 4}", "f(f(x)) = x", "quantas?"]), num: 10,
        d1: `Cada elemento ou fica parado (ponto fixo) ou troca de lugar com um parceiro.`, d2: `Nenhuma troca: 1. Uma troca: 6 pares. Duas trocas: 3 jeitos.`,
        resp: `10.`, sol: R`<p>Se $f(a) = b$ com $b \neq a$, então $f(b) = f(f(a)) = a$: os elementos que se movem formam pares que trocam de lugar. <b>Nenhum par:</b> a identidade, $1$ função. <b>Um par:</b> $\binom42 = 6$. <b>Dois pares:</b> $3$ jeitos de dividir os quatro em duas duplas. Total: $10$.</p>` }),
      P(5, "Físico", { enun: R`<p>A função $f$, dos inteiros nos inteiros, satisfaz $f(f(n)) = n + 6$ para todo inteiro $n$, e $f(0) = 2$. Quanto vale $f(20)$?</p>`, fig: L(["f(f(n)) = n + 6", "f(0) = 2", "f(20) = ?"]), num: 24,
        d1: `n = 0: f(f(0)) = 6, isto é, f(2) = 6. Depois n = 2.`, d2: `Cadeia: 0 → 2 → 6 → 8 → 12 → 14 → 18 → 20 → ?`,
        resp: `24.`, sol: R`<p>De $f(0) = 2$: $f(2) = f(f(0)) = 6$; $f(6) = f(f(2)) = 8$; $f(8) = 12$; $f(12) = 14$; $f(14) = 18$; $f(18) = 20$; e $f(20) = f(f(18)) = 24$. (A cadeia alterna os saltos $+2$ e $+4$.)</p>` }),
      P(6, "Físico", { enun: R`<p>Um <b>ponto fixo</b> de $f$ é um número $x$ com $f(x) = x$. Qual é o ponto fixo de $f(x) = 3x - 8$?</p>`, fig: L(["f(x) = 3x − 8", "f(x) = x", "x = ?"]), num: 4,
        d1: `Resolva 3x − 8 = x.`, d2: `2x = 8.`,
        resp: `4.`, sol: R`<p>De $3x - 8 = x$ vem $2x = 8$: o ponto fixo é $4$. (Confira: $3 \cdot 4 - 8 = 4$.)</p>` }),
      P(7, "Físico", { enun: R`<p>Uma função $f$, dos reais nos reais, satisfaz $f(x + f(y)) = f(x) + y$ para todos os reais. Qual argumento prova que $f$ é injetora?</p>`, fig: L(["f(x + f(y)) = f(x) + y", "suponha f(a) = f(b)"]),
        alts: [`Pôr $x = 0$ e $y = 0$: $f(f(0)) = f(0)$.`, `Trocar $x$ com $y$ e somar as duas equações.`, `Derivar os dois lados em relação a $x$.`, `Usar a equação com $y = a$ e com $y = b$: os lados esquerdos são iguais, logo $f(x) + a = f(x) + b$.`, `Observar que o lado direito é crescente em $y$.`], certa: "D",
        d1: `Para provar injetividade: suponha f(a) = f(b) e chegue a a = b.`, d2: `Onde f(y) aparece na equação? Lá, f(a) e f(b) são intercambiáveis.`,
        resp: `D.`, sol: R`<p>Suponha $f(a) = f(b)$. Então $x + f(a) = x + f(b)$, e os lados esquerdos da equação com $y = a$ e com $y = b$ coincidem: $f(x) + a = f(x) + b$, logo $a = b$. O padrão geral: procure um lugar em que $y$ só aparece dentro de $f(y)$ e outro em que aparece "solto".</p>` }),
      P(8, "Físico", { enun: R`<p>(Clássico.) A função $f$, dos inteiros positivos nos inteiros positivos, é estritamente crescente e satisfaz $f(f(n)) = n$ para todo $n$. Quanto vale $f(10)$?</p>`, fig: L(["f estritamente crescente", "f(f(n)) = n", "f(10) = ?"]), num: 10,
        d1: `Suponha f(n) > n e aplique f aos dois lados (f é crescente).`, d2: `f(f(n)) > f(n) > n contradiz f(f(n)) = n. O caso f(n) < n é igual.`,
        resp: `10.`, sol: R`<p>Se $f(n) > n$, aplicando $f$ (crescente): $f(f(n)) > f(n) > n$, contra $f(f(n)) = n$. Se $f(n) < n$: $f(f(n)) < f(n) < n$, também impossível. Logo $f(n) = n$ para todo $n$, e o valor pedido é $10$.</p>` }),
      P(9, "Físico", { enun: R`<p>A função $f$, dos reais nos reais, é <b>sobrejetora</b> e satisfaz $f(f(x)) = 5f(x) - 6$ para todo real $x$. Quanto vale $f(4)$?</p>`, fig: L(["f sobrejetora", "f(f(x)) = 5 f(x) − 6", "f(4) = ?"]), num: 14,
        d1: `Chame y = f(x). A equação diz f(y) = 5y − 6 para todo y que é valor de f.`, d2: `Sobrejetora: todo real é valor de f.`,
        resp: `14.`, sol: R`<p>Para todo $y$ da forma $f(x)$, a equação dá $f(y) = 5y - 6$. Como $f$ é sobrejetora, <b>todo</b> real é dessa forma. Logo $f(y) = 5y - 6$ para todo real, e o valor pedido é $20 - 6 = 14$. (Sem a sobrejetividade haveria outras soluções, como a constante $\tfrac32$.)</p>` }),
      P(10, "Físico", { enun: R`<p>Uma função $f$, dos reais nos reais, satisfaz $f(x + f(y)) = f(x) + y$ para todos os reais. Quanto vale $f(f(8))$?</p>`, fig: L(["f(x + f(y)) = f(x) + y", "f(f(8)) = ?"]), num: 8,
        d1: `x = 0 dá f(f(y)) = f(0) + y. Falta achar f(0).`, d2: `y = 0 dá f(x + f(0)) = f(x); f é injetora (problema 7).`,
        resp: `8.`, sol: R`<p>Com $x = 0$: $f(f(y)) = f(0) + y$. Com $y = 0$: $f(x + f(0)) = f(x)$, e como $f$ é injetora (problema 7), $x + f(0) = x$, isto é, $f(0) = 0$. Logo $f(f(y)) = y$ para todo $y$, e o valor pedido é $8$.</p>` }),
      P(11, "Máximo", { enun: R`<p>Quantas funções $f$ do conjunto $\{1, 2, 3, 4, 5, 6\}$ nele mesmo satisfazem $f(f(x)) = x$ para todo $x$?</p>`, fig: L(["f: {1, …, 6} → {1, …, 6}", "f(f(x)) = x", "quantas?"]), num: 76,
        d1: `Como no problema 4: os elementos que se movem formam pares. Conte por número de pares: 0, 1, 2 ou 3.`, d2: `Ou use a recorrência: o elemento 6 fica fixo (sobram 5) ou troca com um dos outros 5 (sobram 4): a₆ = a₅ + 5·a₄.`,
        resp: `76.`, sol: R`<p>Seja $a_n$ o número dessas funções em $n$ elementos. O elemento $n$ ou é ponto fixo ($a_{n-1}$ jeitos para o resto) ou troca com um dos outros $n - 1$ ($a_{n-2}$ jeitos para o resto): $a_n = a_{n-1} + (n - 1)a_{n-2}$. Casos pequenos: $a_1 = 1$, $a_2 = 2$, $a_3 = 4$, $a_4 = 10$ (problema 4), $a_5 = 10 + 4 \cdot 4 = 26$, $a_6 = 26 + 5 \cdot 10 = 76$. (Direto: $1 + 15 + 45 + 15$, por número de pares.)</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) A função $f$, dos reais nos reais, é estritamente crescente e satisfaz $f(f(x)) = x$ para todo real $x$. Prove que $f(x) = x$ para todo $x$.</p>`, fig: L(["f estritamente crescente", "f(f(x)) = x", "prove: f(x) = x"]),
        d1: `Suponha que exista a com f(a) ≠ a. Dois casos: f(a) > a e f(a) < a.`, d2: `Aplique f à desigualdade; f crescente conserva o sentido.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha, por absurdo, que $f(a) \neq a$ para algum $a$.</p><p><b>Caso $f(a) > a$.</b> Como $f$ é estritamente crescente, aplicar $f$ conserva a desigualdade: $f(f(a)) > f(a)$. Mas $f(f(a)) = a$, então $a > f(a)$: contradição com $f(a) > a$.</p><p><b>Caso $f(a) < a$.</b> Do mesmo modo, $f(f(a)) < f(a)$, isto é, $a < f(a)$: contradição.</p><p>Logo $f(a) = a$ para todo $a$. $\blacksquare$</p><p>(Sem a monotonia há muitas outras: $f(x) = -x$, $f(x) = 5 - x$, e para $x \neq 0$ também $\tfrac{2}{x}$.)</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) A função $f$, dos inteiros positivos nos inteiros positivos, é estritamente crescente, satisfaz $f(mn) = f(m) \cdot f(n)$ para todos $m$, $n$, e $f(2) = 2$. Quanto vale $f(30)$?</p>`, fig: L(["f estritamente crescente", "f(mn) = f(m) · f(n),  f(2) = 2", "f(30) = ?"]), num: 30,
        d1: `Casos pequenos: f(4) = 4, e f(3) está estritamente entre f(2) e f(4).`, d2: `f(2ᵏ) = 2ᵏ. Entre 2ᵏ e 2ᵏ⁺¹ há 2ᵏ − 1 inteiros, e os valores de f neles são 2ᵏ − 1 inteiros distintos, em ordem, estritamente entre 2ᵏ e 2ᵏ⁺¹.`,
        resp: `30.`, sol: R`<p><b>Potências de 2.</b> $f(4) = f(2)^{2} = 4$, $f(8) = 8$, e em geral $f(2^{k}) = 2^{k}$. <b>Casos pequenos.</b> $2 = f(2) < f(3) < f(4) = 4$ obriga $f(3) = 3$; $4 < f(5) < f(6) < f(7) < 8$ obriga $f(5) = 5$, $f(6) = 6$, $f(7) = 7$. <b>Em geral.</b> Entre $2^{k}$ e $2^{k+1}$ há $2^{k} - 1$ inteiros; os valores de $f$ neles são $2^{k} - 1$ inteiros em ordem crescente, todos estritamente entre $2^{k}$ e $2^{k+1}$: só cabe $f(n) = n$. Logo o valor pedido é $30$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Prove que não existe função $f$, dos inteiros nos inteiros, com $f(f(n)) = n + 1$ para todo inteiro $n$.</p>`, fig: L(["f: inteiros → inteiros", "f(f(n)) = n + 1", "prove: não existe"]),
        d1: `Calcule f(f(f(n))) de dois jeitos: agrupando os dois f de fora e os dois de dentro.`, d2: `f(n + 1) = f(n) + 1. Então f(n) = n + c, com c = f(0) inteiro. Substitua.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que exista. <b>Dois jeitos de ler $f(f(f(n)))$.</b> Agrupando por fora: é $f(f(m))$ com $m = f(n)$, logo vale $f(n) + 1$. Agrupando por dentro: é $f$ aplicada a $f(f(n)) = n + 1$, logo vale $f(n + 1)$. Então $f(n + 1) = f(n) + 1$ para todo inteiro $n$.</p><p><b>Forma de $f$.</b> Indo de um em um, para a frente e para trás, $f(n) = n + c$, com $c = f(0)$ inteiro.</p><p><b>Contradição.</b> Então $f(f(n)) = n + 2c$, e a equação pede $2c = 1$, impossível para $c$ inteiro. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Quantas funções $f$ do conjunto $\{1, 2, 3, 4, 5\}$ nele mesmo satisfazem $f(f(x)) = f(x)$ para todo $x$?</p>`, fig: L(["f: {1, …, 5} → {1, …, 5}", "f(f(x)) = f(x)", "quantas?"]), num: 196,
        d1: `A condição diz: todo valor da função é ponto fixo. Escolha primeiro o conjunto dos pontos fixos.`, d2: `Com k pontos fixos: C(5, k) jeitos de escolhê-los, e cada um dos outros 5 − k elementos vai para um dos k. Some de k = 1 a 5.`,
        resp: `196.`, sol: R`<p>$f(f(x)) = f(x)$ diz que todo valor $y = f(x)$ cumpre $f(y) = y$: a imagem de $f$ é exatamente o conjunto dos pontos fixos. Escolhidos os $k$ pontos fixos ($\binom5k$ jeitos), cada um dos outros $5 - k$ elementos pode ir para qualquer um deles ($k^{5-k}$ jeitos). Total: $5 \cdot 1 + 10 \cdot 8 + 10 \cdot 9 + 5 \cdot 4 + 1 \cdot 1 = 196$. (Caso pequeno para conferir a ideia: em $\{1, 2\}$ são $2 \cdot 1 + 1 = 3$.)</p>` }),
      P(16, "Máximo", { enun: R`<p>Ache todas as funções <b>injetoras</b> $f$, dos reais nos reais, com $f(f(x) + y) = f(x + y) + 1$ para todos os reais $x$ e $y$.</p>`, fig: L(["f injetora", "f(f(x) + y) = f(x + y) + 1", "todas as funções"]),
        d1: `Escolha y para que o lado direito não dependa de x.`, d2: `y = −x: f(f(x) − x) = f(0) + 1, uma constante. Use a injetividade.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>(1) Uma constante.</b> Com $y = -x$: $f(f(x) - x) = f(0) + 1$ para todo $x$. O lado direito não depende de $x$.</p><p><b>(2) Injetividade.</b> A função $f$ assume o mesmo valor em todos os pontos $f(x) - x$; como é injetora, esses pontos são um só: $f(x) - x = k$, constante. Logo $f(x) = x + k$.</p><p><b>(3) Qual $k$.</b> Substituindo: o lado esquerdo é $f(x + k + y) = x + y + 2k$; o direito é $x + y + k + 1$. Logo $k$ vale um.</p><p><b>Resposta.</b> $f(x) = x + 1$, que é injetora e cumpre a equação (os dois lados ficam $x + y + 2$). $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Todas as ferramentas de uma vez",
      enun: R`<p>Ache todas as funções $f$, dos <b>racionais</b> nos racionais, tais que, para todos os racionais $x$ e $y$,</p>$$f(f(x) + f(y)) = x + y.$$`,
      fig: L(["f(f(x) + f(y)) = x + y", "dos racionais nos racionais", "todas as funções"]),
      dicas: [R`Mostre que $f$ é injetora e sobrejetora. Depois escreva $a = f(x)$, $b = f(y)$: a equação vira $f(a + b) = g(a) + g(b)$, onde $g$ é a função inversa de $f$.`, R`Isso é uma equação do tipo de Pexider (tema ${F.ret("matematica/FUN02")}, problema 14): $f(a + b) = f(a) + f(b) - f(0)$. Então $f(x) - f(0)$ é aditiva, e nos racionais é $kx$.`],
      sol: R`<p><b>(1) Injetora.</b> Se $f(a) = f(b)$, então $a + y = f(f(a) + f(y)) = f(f(b) + f(y)) = b + y$, logo $a = b$.</p><p><b>(2) Sobrejetora.</b> Todo racional $t$ é um valor de $f$: $t = t + 0 = f(f(t) + f(0))$.</p><p><b>(3) A inversa.</b> Por (1) e (2), $f$ tem inversa $g$. Dados racionais $a$, $b$, ponha $x = g(a)$, $y = g(b)$ na equação: $f(a + b) = g(a) + g(b)$.</p><p><b>(4) Eliminar $g$.</b> Com $b = 0$: $f(a) = g(a) + g(0)$, isto é, $g(a) = f(a) - d$, com $d = g(0)$. Então $f(a + b) = f(a) + f(b) - 2d$. Com $a = b = 0$: $f(0) = 2f(0) - 2d$, logo $2d = f(0)$. Chame $c = f(0)$:</p>$$f(a + b) = f(a) + f(b) - c.$$<p><b>(5) Cauchy.</b> A função $h(x) = f(x) - c$ é aditiva: $h(a + b) = f(a) + f(b) - 2c = h(a) + h(b)$. Nos racionais, a escada dá $h(x) = kx$, com $k$ racional. Logo $f(x) = kx + c$.</p><p><b>(6) Quais constantes.</b> Substituindo na equação original: $f(kx + ky + 2c) = k^{2}(x + y) + 2kc + c$, que tem de ser $x + y$. Então $k^{2}$ vale um e $c(2k + 1) = 0$; como $2k + 1$ é $3$ ou $-1$, $c = 0$.</p><p><b>(7) Conferência.</b> $f(x) = x$: $f(x + y) = x + y$. $f(x) = -x$: $f(-x - y) = x + y$. As duas servem.</p><p><b>Resposta.</b> $f(x) = x$ e $f(x) = -x$. $\blacksquare$</p><p>O roteiro inteiro do módulo está aqui: injetividade e sobrejetividade tiradas da própria equação, uma troca que revela uma equação conhecida, a escada de Cauchy (que basta porque o domínio é o dos racionais) e a conferência final, que elimina constantes.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · equações funcionais</div><div class="q">Quando a incógnita aparece dentro dela mesma, f(f(x)), por onde começar?</div><p>Nos problemas de olimpíada, a função costuma aparecer aplicada a expressões que contêm a própria função. Substituir números já não basta: é preciso descobrir <b>propriedades</b> de $f$ (injetora, sobrejetora, crescente, pontos fixos) a partir da equação, e usá-las como ferramentas. Este tema reúne essas ferramentas e um roteiro de ataque.</p></div>${F.chute({ q: "Uma função f, dos reais nos reais, satisfaz f(f(x)) = x para todo x. Ela tem de ser f(x) = x?", ops: ["Sim", "Não: há outras, como f(x) = −x", "Não existe função assim"], certa: 1, exp: "f(x) = −x, f(x) = 5 − x e muitas outras também desfazem a si mesmas. Com a hipótese extra de ser estritamente crescente, aí sim só sobra f(x) = x (problema 12)." })}`),
      F.secao("inj", "Injetora e sobrejetora, tiradas da equação", R`<p><b>Injetora:</b> valores iguais só em pontos iguais ($f(a) = f(b) \Rightarrow a = b$). <b>Sobrejetora:</b> todo elemento do contradomínio é valor de $f$. As definições estão no tema ${F.ret("matematica/FX01")}; aqui interessa <b>como provar</b> essas propriedades a partir de uma equação funcional, e <b>para que servem</b>.</p>
        ${F.demo("Com números primeiro", R`<p>Suponha $f(f(x)) = 2x + 3$ para todo real. <b>Injetora:</b> se $f(a) = f(b)$, aplicando $f$: $2a + 3 = 2b + 3$, logo $a = b$. <b>Sobrejetora:</b> o número $10$ é valor de $f$? Resolva $2x + 3 = 10$: $x = 3{,}5$. Então $10 = f(f(3{,}5))$: é o valor de $f$ no ponto $f(3{,}5)$. O mesmo vale para qualquer número no lugar de $10$.</p>`)}
        ${F.formula(R`f(\text{expressão com } f) = \text{(função injetora de } x) \Rightarrow f \text{ injetora}; \qquad f(\ldots) = \text{(algo que percorre todos os reais)} \Rightarrow f \text{ sobrejetora}`, "os dois padrões de reconhecimento")}
        ${F.demo("Em geral", R`<p><b>Padrão da injetividade.</b> Suponha que a equação tenha a forma $f(E(f(x), y)) = G(x, y)$, em que $x$ só entra no lado esquerdo através de $f(x)$, e que $G$ seja injetora em $x$ para algum $y$ fixo. Se $f(a) = f(b)$, os lados esquerdos com $x = a$ e $x = b$ são iguais, logo $G(a, y) = G(b, y)$ e $a = b$. $\blacksquare$</p><p><b>Padrão da sobrejetividade.</b> Se a equação tem a forma $f(\text{algo}) = H(x, y)$ e $H$ assume todos os valores reais quando $x$, $y$ variam, então todo real é um valor de $f$. $\blacksquare$</p>`)}
        <table class="tb"><thead><tr><th>ferramenta</th><th>como se usa</th></tr></thead><tbody>
        <tr><td>injetora</td><td>de $f(A) = f(B)$ conclui-se $A = B$: "tira-se o $f$ de fora"</td></tr>
        <tr><td>sobrejetora</td><td>pode-se escolher $a$ com $f(a) = 0$ (ou qualquer valor); pode-se trocar $f(x)$ por uma variável livre $t$</td></tr>
        <tr><td>bijetora</td><td>existe a inversa; a troca $x = g(a)$ transforma a equação</td></tr>
        <tr><td>monótona</td><td>aplicar $f$ conserva (ou inverte) desigualdades; aditiva e monótona é linear</td></tr>
        <tr><td>ponto fixo</td><td>em $f(a) = a$ a equação costuma simplificar; às vezes prova-se que só há um</td></tr>
        </tbody></table>
        <div id="lab-setas"></div>`),
      F.secao("ff", "A função dentro dela mesma", R`<p>Quando aparece $f(f(x))$, três ideias resolvem a maior parte dos problemas.</p>
        <p><b>1. Tentar uma função afim</b> para descobrir candidatas (depois é preciso provar que não há outras, ou o enunciado restringe a classe).</p>
        ${F.formula(R`f(x) = mx + n \;\Longrightarrow\; f(f(x)) = m^{2}x + n(m + 1)`, "compor uma função afim com ela mesma")}
        <p><b>2. Ler $f(f(f(x)))$ de dois jeitos.</b> Se $f(f(x)) = E(x)$, então $f(E(x)) = E(f(x))$: os dois lados são $f(f(f(x)))$, agrupando por dentro ou por fora.</p>
        ${F.demo("Com números primeiro", R`<p>Se $f(f(x)) = x + 2$ para todo inteiro $x$, então $f(x + 2) = f(f(f(x))) = f(x) + 2$. Sabendo $f(0)$ e $f(1)$, todos os outros valores saem de dois em dois: $f(2) = f(0) + 2$, $f(3) = f(1) + 2$, e assim por diante.</p>`)}
        <p><b>3. Seguir a cadeia.</b> Um valor conhecido $f(a) = b$ entrega $f(b) = E(a)$, que entrega $f(E(a)) = E(b)$, e assim por diante (exemplo 3, problema 5).</p>
        ${F.demo("Uma função monótona composta com ela mesma", R`<p><b>Afirmação.</b> Se $f$ é monótona (não decrescente ou não crescente), então $f(f(x))$ é não decrescente.</p><p><b>Demonstração.</b> Sejam $a \leq b$. Se $f$ é não decrescente: $f(a) \leq f(b)$, e de novo $f(f(a)) \leq f(f(b))$. Se $f$ é não crescente: $f(a) \geq f(b)$, e aplicar $f$ inverte outra vez: $f(f(a)) \leq f(f(b))$. $\blacksquare$</p><p><b>Consequência.</b> Não existe função monótona com $f(f(x)) = -x$, nem com $f(f(x)) = ax + b$ para $a$ negativo: o lado direito é estritamente decrescente.</p>`)}
        <div id="lab-afim"></div>`),
      F.secao("classico", "Um problema completo, passo a passo", R`${F.caixa("ideia", R`<p>(Clássico.) Ache todas as funções $f$, dos racionais nos racionais, com $f(x + f(y)) = f(x) + y$ para todos os racionais $x$ e $y$.</p>`, "Enunciado")}
        ${F.demo("Resolução", R`<p><b>(1) Injetora.</b> Se $f(a) = f(b)$, a equação com $y = a$ e com $y = b$ tem o mesmo lado esquerdo: $f(x) + a = f(x) + b$, logo $a = b$.</p><p><b>(2) $f(0) = 0$.</b> Com $y = 0$: $f(x + f(0)) = f(x)$; pela injetividade, $x + f(0) = x$.</p><p><b>(3) $f(f(y)) = y$.</b> Com $x = 0$: $f(f(y)) = f(0) + y = y$.</p><p><b>(4) Aditiva.</b> Troque $y$ por $f(y)$ na equação: $f(x + f(f(y))) = f(x) + f(y)$, isto é, $f(x + y) = f(x) + f(y)$.</p><p><b>(5) Cauchy nos racionais.</b> $f(x) = kx$ (tema ${F.ret("matematica/FUN02")}). De $f(f(y)) = y$: $k^{2}y = y$, e $k^{2}$ vale um.</p><p><b>(6) Conferência.</b> $f(x) = x$: $x + y = x + y$. $f(x) = -x$: $-(x - y) = -x + y$. As duas servem. $\blacksquare$</p>`)}
        <p>Nos reais, os passos (1) a (4) valem do mesmo jeito; o passo (5) pediria uma hipótese extra.</p>`),
      F.secao("uso", "Roteiro de ataque", R`<ol><li><b>Valores especiais:</b> $x = 0$, $y = 0$, $x = y$. Anote $f(0)$ ou os casos possíveis.</li><li><b>Propriedades:</b> a equação dá injetividade? sobrejetividade? Procure os dois padrões.</li><li><b>Simplifique com as propriedades:</b> tire o $f$ de fora (injetora), escolha um zero de $f$ (sobrejetora), troque $y$ por $f(y)$.</li><li><b>Reconheça uma equação conhecida:</b> aditiva, Jensen, Pexider, $f(f(x)) = x$.</li><li><b>Feche:</b> escada de Cauchy e hipótese extra, ou indução se o domínio for de inteiros.</li><li><b>Confira</b> cada candidata na equação original, e diga quais constantes são permitidas.</li></ol>
        ${F.caixa("pegadinha", R`<p><b>Supor o formato.</b> "Seja $f(x) = mx + n$" só acha as soluções afins. Serve para descobrir candidatas, não para provar que são as únicas, a menos que o enunciado diga que $f$ é afim.</p><p><b>Usar a inversa sem ter provado que existe.</b> Antes de escrever $f^{-1}$, prove injetora e sobrejetora.</p><p><b>Finito não é infinito.</b> Num conjunto finito, de um conjunto nele mesmo, injetora e sobrejetora são equivalentes. Nos reais e nos inteiros, não: $f(n) = 2n$ é injetora nos inteiros e não é sobrejetora.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Uma equação funcional difícil raramente se resolve "de frente". O trabalho é <b>acumular fatos</b> sobre $f$, cada um pequeno: um valor, uma simetria, a injetividade. Em algum momento os fatos se combinam e a equação desmorona numa conhecida. Por isso vale escrever, numa lista à parte, tudo o que já foi provado sobre $f$.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>O formato típico: uma equação em duas variáveis, com $f$ aplicada a expressões que contêm $f$, pedindo "todas as funções". Quase sempre a resposta é curta ($x$, $-x$, $x + c$, $cx$, constante), e os pontos vão para a demonstração de que <b>não há outras</b>. Em domínios de inteiros, entram indução, o menor elemento e argumentos de ordem (problemas 8 e 13).</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Uma função com $f(f(x)) = x$ chama-se involução; as com $f(f(x)) = f(x)$, idempotentes (as projeções da álgebra linear são assim). Procurar $f$ com $f(f(x)) = g(x)$ é procurar uma "raiz quadrada" de $g$ para a composição: um problema de sistemas dinâmicos, em que a estrutura das órbitas de $g$ decide se a raiz existe.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Injetora</b> pela equação: suponha $f(a) = f(b)$ e use um lugar em que a variável só aparece dentro de $f$. Uso: tirar o $f$ de fora.</li><li><b>Sobrejetora</b> pela equação: o outro lado percorre todos os valores. Uso: escolher $a$ com $f(a)$ dado.</li><li><b>$f(f(x))$:</b> tentar afim ($m^{2}x + n(m + 1)$); ler $f(f(f(x)))$ de dois jeitos; seguir a cadeia.</li><li><b>Monótona:</b> $f(f(x))$ é não decrescente; crescente com $f(f(x)) = x$ é a identidade.</li><li><b>Roteiro:</b> valores → propriedades → simplificar → reconhecer → fechar → conferir.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" e "ache todas" sem campo de resposta não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-setas"); e.outerHTML = F.lab("Setas: injetora, sobrejetora, pontos fixos e f(f(x))", "lab-setas"); SIM.olSetas(document.getElementById("lab-setas"), F);
    e = document.getElementById("lab-afim"); e.outerHTML = F.lab("f(f(x)) = ax + b: quais funções afins servem?", "lab-afim"); SIM.olAfimDupla(document.getElementById("lab-afim"), F);
  },
});
