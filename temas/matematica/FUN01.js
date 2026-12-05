/* Matemática FUN01 · Técnicas básicas de substituição (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos em Python (python3 tools/matematica/confere-olim.py), com frações exatas: cada função encontrada é testada na equação em centenas de pontos,
   e os valores pedidos saem também de um sistema linear resolvido à parte, sem usar a fórmula da função.
   P1: 15. P2: 9. P3: 4. P4: f(x) = 2 − 3x, f(−4) = 14. P5: f(x) = 2/x − x, f(1/2) = 3,5. P7: 19. P8: 36. P10: 23. P11: f(x) = x² + 2x − 1, f(3) = 14.
   P12: f(x) = 1 + x ou 1 − x; valores de f(3): 4 e −2, soma 2. P13: f(2) = 0,75. P15: f(n) = n² + 2n, f(10) = 120.
   Exemplos: f(3x − 2) = 6x + 5 dá f(t) = 2t + 9; f(x) + 3f(−x) = 4x + 8 dá f(x) = 2 − 2x; f(x + y) = f(x) + y² + 2xy dá f(x) = x² + c.
   Chefão: x·f(y) + y·f(x) = (x + y)·f(x)·f(y): a função nula e as funções com f(x) = 1 para x ≠ 0 e f(0) qualquer (testado; mistura de 0 e 1 fora do zero falha).
   Laboratórios (tests/ol/FUN01.js): cada equação e cada candidata refeitas à parte; o sistema conferido substituindo de volta. */
F.registrar("matematica/FUN01", {
  retoma: ["FX01", "MB05", "DM01"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("FUN01", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Três substituições", casos: [
      { nome: "Mudar a variável", gerar: () => ({
        enun: R`<p>A função $f$ satisfaz $f(3x - 2) = 6x + 5$ para todo real $x$. Ache $f(t)$ para todo $t$ e calcule $f(10)$.</p>`,
        fig: L(["f(3x − 2) = 6x + 5", "chame t = 3x − 2", "f(t) = ?"]),
        passos: [R`<p>(i) <b>Dê nome ao que está dentro:</b> $t = 3x - 2$. Quando $x$ percorre todos os reais, $t$ também percorre todos.</p>`,
          R`<p>(ii) <b>Escreva $x$ em função de $t$:</b> $x = \dfrac{t + 2}{3}$.</p>`,
          R`<p>(iii) <b>Substitua no lado direito:</b> $f(t) = 6 \cdot \dfrac{t + 2}{3} + 5 = 2t + 9$.</p>`,
          R`<p>(iv) <b>Confira na equação original:</b> $f(3x - 2) = 2(3x - 2) + 9 = 6x + 5$. Vale.</p>`],
        resp: R`$f(t) = 2t + 9$ e $f(10) = 29$.` }) },
      { nome: "Trocar e montar um sistema", gerar: () => ({
        enun: R`<p>Ache todas as funções $f$ dos reais nos reais com $f(x) + 3f(-x) = 4x + 8$ para todo $x$.</p>`,
        fig: L(["f(x) + 3 f(−x) = 4x + 8", "troque x por −x", "duas equações, duas incógnitas: f(x) e f(−x)"]),
        passos: [R`<p>(i) <b>A equação vale para todo real</b>, então vale também com $-x$ no lugar de $x$: $f(-x) + 3f(x) = -4x + 8$.</p>`,
          R`<p>(ii) <b>Sistema</b> nas incógnitas $f(x)$ e $f(-x)$. Multiplique a segunda por $3$ e subtraia a primeira: $9f(x) - f(x) = 3(-4x + 8) - (4x + 8)$.</p>`,
          R`<p>(iii) <b>Resolva:</b> $8f(x) = -16x + 16$, isto é, $f(x) = 2 - 2x$.</p>`,
          R`<p>(iv) <b>Confira:</b> $f(x) + 3f(-x) = (2 - 2x) + 3(2 + 2x) = 4x + 8$. Vale: a função existe e é única.</p>`],
        resp: R`$f(x) = 2 - 2x$, e só ela.` }) },
      { nome: "Zerar uma variável", gerar: () => ({
        enun: R`<p>Ache todas as funções $f$ dos reais nos reais com $f(x + y) = f(x) + y^{2} + 2xy$ para todos os reais $x$ e $y$.</p>`,
        fig: L(["f(x + y) = f(x) + y² + 2xy", "ponha x = 0", "sobra uma equação só com y"]),
        passos: [R`<p>(i) <b>Ponha $x = 0$:</b> $f(y) = f(0) + y^{2}$. Chame $c = f(0)$: toda solução tem a forma $f(y) = y^{2} + c$.</p>`,
          R`<p>(ii) <b>Isso ainda não é a resposta:</b> só mostramos que não há outras candidatas. Falta ver quais valores de $c$ servem.</p>`,
          R`<p>(iii) <b>Confira:</b> $f(x + y) = (x + y)^{2} + c = x^{2} + 2xy + y^{2} + c$ e $f(x) + y^{2} + 2xy = x^{2} + c + y^{2} + 2xy$. Iguais, para qualquer $c$.</p>`],
        resp: R`$f(x) = x^{2} + c$, com $c$ uma constante real qualquer.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + 3) = 2x + 1$ para todo real $x$. Quanto vale $f(10)$?</p>`, fig: L(["f(x + 3) = 2x + 1", "f(10) = ?"]), num: 15,
        d1: `Que valor de x faz x + 3 ser 10?`, d2: `x = 7.`,
        resp: `15.`, sol: R`<p>Com $x = 7$: $f(10) = 2 \cdot 7 + 1 = 15$. (Em geral, $f(t) = 2(t - 3) + 1 = 2t - 5$.)</p>` }),
      P(2, "Físico", { enun: R`<p>A função $f$ satisfaz $f(2x - 1) = x^{2}$ para todo real $x$. Quanto vale $f(5)$?</p>`, fig: L(["f(2x − 1) = x²", "f(5) = ?"]), num: 9,
        d1: `Resolva 2x − 1 = 5.`, d2: `x = 3.`,
        resp: `9.`, sol: R`<p>De $2x - 1 = 5$ vem $x = 3$, e $f(5) = 3^{2} = 9$.</p>` }),
      P(3, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x) + f(y) = f(x + y) + 4$ para todos os reais $x$ e $y$. Quanto vale $f(0)$?</p>`, fig: L(["f(x) + f(y) = f(x + y) + 4", "f(0) = ?"]), num: 4,
        d1: `Escolha valores de x e y que só deixem f(0) na equação.`, d2: `x = y = 0.`,
        resp: `4.`, sol: R`<p>Com $x = y = 0$: $2f(0) = f(0) + 4$, logo o valor pedido é $4$.</p>` }),
      P(4, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x) + 2f(-x) = 3x + 6$ para todo real $x$. Quanto vale $f(-4)$?</p>`, fig: L(["f(x) + 2 f(−x) = 3x + 6", "f(−4) = ?"]), num: 14,
        d1: `Use a equação em x = 4 e em x = −4: duas equações com f(4) e f(−4).`, d2: `f(4) + 2f(−4) = 18 e f(−4) + 2f(4) = −6.`,
        resp: `14.`, sol: R`<p>Em $x = 4$: $f(4) + 2f(-4) = 18$. Em $x = -4$: $f(-4) + 2f(4) = -6$. Multiplicando a primeira por $2$ e subtraindo a segunda: $3f(-4) = 36 + 6 = 42$, e o valor pedido é $14$. (Em geral, $f(x) = 2 - 3x$.)</p>` }),
      P(5, "Físico", { enun: R`<p>A função $f$, definida para todo real $x \neq 0$, satisfaz $f(x) + 2f\!\left(\dfrac{1}{x}\right) = 3x$. Quanto vale $f\!\left(\dfrac12\right)$?</p>`, fig: L(["f(x) + 2 f(1/x) = 3x", "f(1/2) = ?"]), num: 3.5,
        d1: `Use a equação em x = 1/2 e em x = 2.`, d2: `f(1/2) + 2f(2) = 3/2 e f(2) + 2f(1/2) = 6.`,
        resp: `3,5.`, sol: R`<p>Em $x = \tfrac12$: $f(\tfrac12) + 2f(2) = \tfrac32$. Em $x = 2$: $f(2) + 2f(\tfrac12) = 6$. Multiplicando a segunda por $2$ e subtraindo a primeira: $3f(\tfrac12) = 12 - \tfrac32 = \tfrac{21}{2}$, e o valor pedido é $3{,}5$. (Em geral, $f(x) = \dfrac{2}{x} - x$.)</p>` }),
      P(6, "Físico", { enun: R`<p>A função $f$, dos reais nos reais, satisfaz $f(xy) = f(x) + f(y)$ para <b>todos</b> os reais $x$ e $y$, inclusive o zero. Então:</p>`, fig: L(["f(xy) = f(x) + f(y)", "para todos os reais, inclusive 0"]),
        alts: [`$f$ pode ser um logaritmo.`, `$f(x) = x$ para todo $x$.`, `$f(x) = 0$ para todo $x$.`, `$f(0) = 1$.`, `não existe nenhuma função assim.`], certa: "C",
        d1: `Ponha y = 0.`, d2: `f(0) = f(x) + f(0).`,
        resp: `C.`, sol: R`<p>Com $y = 0$: $f(0) = f(x) + f(0)$, logo $f(x) = 0$ para todo $x$. A função nula satisfaz a equação ($0 = 0 + 0$). O logaritmo satisfaz a mesma equação só para números positivos: o domínio faz parte do problema.</p>` }),
      P(7, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + 2y$ para todos os reais $x$ e $y$, e $f(0) = 5$. Quanto vale $f(7)$?</p>`, fig: L(["f(x + y) = f(x) + 2y", "f(0) = 5", "f(7) = ?"]), num: 19,
        d1: `Ponha x = 0.`, d2: `f(y) = 5 + 2y.`,
        resp: `19.`, sol: R`<p>Com $x = 0$: $f(y) = f(0) + 2y = 5 + 2y$. Logo o valor pedido é $5 + 14 = 19$.</p>` }),
      P(8, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) + f(x - y) = 2x^{2} + 2y^{2}$ para todos os reais $x$ e $y$. Quanto vale $f(6)$?</p>`, fig: L(["f(x + y) + f(x − y) = 2x² + 2y²", "f(6) = ?"]), num: 36,
        d1: `Escolha y para que os dois termos da esquerda fiquem iguais.`, d2: `y = 0: 2f(x) = 2x².`,
        resp: `36.`, sol: R`<p>Com $y = 0$: $2f(x) = 2x^{2}$, isto é, $f(x) = x^{2}$. (Confira: $(x + y)^{2} + (x - y)^{2} = 2x^{2} + 2y^{2}$.) O valor pedido é $36$.</p>` }),
      P(9, "Físico", { enun: R`<p>Quais são todas as funções $f$, dos reais nos reais, com $f(x) \cdot f(y) = f(x) + f(y)$ para todos os reais $x$ e $y$?</p>`, fig: L(["f(x) · f(y) = f(x) + f(y)", "com x = y:  f(x)² = 2 f(x)"]),
        alts: [`Só a função constante $0$.`, `Só as funções constantes $0$ e $2$.`, `Toda função que só assume os valores $0$ e $2$.`, `$f(x) = 2x$.`, `Nenhuma função.`], certa: "B",
        d1: `Com x = y: f(x)² = 2f(x). Então, para cada x, f(x) é 0 ou 2. Isso quer dizer que qualquer mistura serve?`, d2: `Suponha f(a) = 0 e f(b) = 2 e use a equação com x = a, y = b.`,
        resp: `B.`, sol: R`<p>Com $x = y$: $f(x)^{2} = 2f(x)$, então <b>para cada $x$</b> o valor $f(x)$ é $0$ ou $2$. Isso não diz que a função é constante: é preciso descartar as misturas. Se $f(a) = 0$ e $f(b) = 2$, a equação com $x = a$, $y = b$ dá $0 = 2$. Logo $f$ é constante: sempre $0$ ou sempre $2$, e as duas servem ($0 = 0$ e $4 = 4$).</p>` }),
      P(10, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x) - f(y) = (x - y)(x + y + 1)$ para todos os reais $x$ e $y$, e $f(0) = 3$. Quanto vale $f(4)$?</p>`, fig: L(["f(x) − f(y) = (x − y)(x + y + 1)", "f(0) = 3", "f(4) = ?"]), num: 23,
        d1: `Ponha y = 0.`, d2: `f(x) = 3 + x(x + 1).`,
        resp: `23.`, sol: R`<p>Com $y = 0$: $f(x) - 3 = x(x + 1)$. Em $x = 4$: $3 + 20 = 23$.</p>` }),
      P(11, "Máximo", { enun: R`<p>A função $f$ satisfaz $2f(x) + f(1 - x) = 3x^{2}$ para todo real $x$. Quanto vale $f(3)$?</p>`, fig: L(["2 f(x) + f(1 − x) = 3x²", "f(3) = ?"]), num: 14,
        d1: `Troque x por 1 − x: aparece outra equação com f(x) e f(1 − x).`, d2: `Em x = 3: 2f(3) + f(−2) = 27. Em x = −2: 2f(−2) + f(3) = 12.`,
        resp: `14.`, sol: R`<p>Em $x = 3$: $2f(3) + f(-2) = 27$. Em $x = -2$ (que é $1 - 3$): $2f(-2) + f(3) = 12$. Multiplicando a primeira por $2$ e subtraindo a segunda: $3f(3) = 54 - 12 = 42$, e o valor pedido é $14$. (Em geral: $3f(x) = 6x^{2} - 3(1 - x)^{2}$, isto é, $f(x) = x^{2} + 2x - 1$.)</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) As funções $f$, dos reais nos reais, com $f(x) \cdot f(y) = f(x + y) + xy$ para todos os reais $x$ e $y$ são exatamente duas. Qual é a soma dos dois valores possíveis de $f(3)$?</p>`, fig: L(["f(x) · f(y) = f(x + y) + xy", "duas soluções", "soma dos valores de f(3) = ?"]), num: 2,
        d1: `x = y = 0 dá f(0) = 0 ou 1; descarte o 0. Depois use x = 1, y = −1.`, d2: `f(1) · f(−1) = 0. Se f(1) = 0, ponha y = 1; se f(−1) = 0, ponha y = −1.`,
        resp: `2.`, sol: R`<p><b>$f(0)$.</b> Com $x = y = 0$: $f(0)^{2} = f(0)$. Se $f(0) = 0$, então $y = 0$ dá $0 = f(x)$ para todo $x$, mas a função nula não serve ($0 = xy$ é falso). Logo $f(0) = 1$.</p><p><b>Um zero da função.</b> Com $x = 1$, $y = -1$: $f(1) f(-1) = f(0) - 1 = 0$.</p><p><b>Caso $f(1) = 0$.</b> Com $y = 1$: $0 = f(x + 1) + x$, isto é, $f(t) = 1 - t$. <b>Caso $f(-1) = 0$.</b> Com $y = -1$: $0 = f(x - 1) - x$, isto é, $f(t) = 1 + t$.</p><p><b>Conferência.</b> $(1 - x)(1 - y) = 1 - (x + y) + xy$ e $(1 + x)(1 + y) = 1 + (x + y) + xy$: as duas servem. Os valores em $3$ são $-2$ e $4$, de soma $2$.</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) A função $f$, definida para todo real diferente de $0$ e de $1$, satisfaz $f(x) + f\!\left(\dfrac{x - 1}{x}\right) = 1 + x$. Quanto vale $f(2)$?</p>`, fig: L(["f(x) + f((x − 1)/x) = 1 + x", "2 → 1/2 → −1 → 2", "f(2) = ?"]), num: 0.75,
        d1: `Aplique x ↦ (x − 1)/x repetidamente a partir de 2: 2 → 1/2 → −1 → 2. O ciclo fecha em três passos.`, d2: `Três equações: f(2) + f(1/2) = 3; f(1/2) + f(−1) = 3/2; f(−1) + f(2) = 0.`,
        resp: `0,75.`, sol: R`<p>A troca $x \mapsto \dfrac{x - 1}{x}$ leva $2$ em $\tfrac12$, $\tfrac12$ em $-1$ e $-1$ de volta em $2$. Usando a equação nos três pontos: $f(2) + f(\tfrac12) = 3$; $f(\tfrac12) + f(-1) = \tfrac32$; $f(-1) + f(2) = 0$. Somando a primeira com a terceira e subtraindo a segunda: $2f(2) = 3 + 0 - \tfrac32 = \tfrac32$. O valor pedido é $0{,}75$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Ache todas as funções $f$, dos reais nos reais, com $f(x - f(y)) = 1 - x - y$ para todos os reais $x$ e $y$.</p>`, fig: L(["f(x − f(y)) = 1 − x − y", "escolha x para que o que está dentro de f seja 0"]),
        d1: `Ponha x = f(y): o lado esquerdo vira f(0).`, d2: `f(y) = c − y para alguma constante c. Substitua de volta para achar c.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>Forma da função.</b> Com $x = f(y)$: $f(0) = 1 - f(y) - y$, isto é, $f(y) = c - y$, onde $c = 1 - f(0)$ é uma constante.</p><p><b>Qual constante.</b> Substituindo $f(t) = c - t$ na equação: o lado esquerdo é $f(x - c + y) = c - (x - c + y) = 2c - x - y$. Para ser igual a $1 - x - y$ para todos $x$, $y$, é preciso $2c = 1$.</p><p><b>Resposta.</b> $f(x) = \dfrac12 - x$, e só ela. A conta acima já é a conferência: com $c = \tfrac12$ os dois lados coincidem. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>A função $f$, dos <b>inteiros</b> nos inteiros, satisfaz $f(x + y) = f(x) + f(y) + 2xy$ para todos os inteiros $x$ e $y$, e $f(1) = 3$. Quanto vale $f(10)$?</p>`, fig: L(["f(x + y) = f(x) + f(y) + 2xy", "x, y inteiros;  f(1) = 3", "f(10) = ?"]), num: 120,
        d1: `Ponha y = 1: f(x + 1) = f(x) + 3 + 2x. Calcule f(2), f(3), f(4) e procure a regra.`, d2: `f(2) = 8, f(3) = 15, f(4) = 24: parece n² + 2n. Prove por indução.`,
        resp: `120.`, sol: R`<p>Com $y = 1$: $f(x + 1) = f(x) + 2x + 3$. Casos pequenos: $f(1) = 3$, $f(2) = 8$, $f(3) = 15$, $f(4) = 24$. Conjectura: $f(n) = n^{2} + 2n$. <b>Indução:</b> vale em $n = 1$; se vale em $n$, então $f(n + 1) = n^{2} + 2n + 2n + 3 = (n + 1)^{2} + 2(n + 1)$. Logo o valor pedido é $100 + 20 = 120$. (Aqui o domínio inteiro é o que permite ir de um em um; nos reais, só essa equação não bastaria: tema ${F.ret("matematica/FUN02")}.)</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Ache todas as funções $f$, dos reais nos reais, com $f(x) \cdot f(y) - f(xy) = x + y$ para todos os reais $x$ e $y$.</p>`, fig: L(["f(x) · f(y) − f(xy) = x + y", "comece por x = y = 0"]),
        d1: `x = y = 0: f(0)² − f(0) = 0. Dois casos.`, d2: `Em cada caso, ponha y = 0.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>$f(0)$.</b> Com $x = y = 0$: $f(0)^{2} - f(0) = 0$, então $f(0) = 0$ ou $f(0) = 1$.</p><p><b>Caso $f(0) = 0$.</b> Com $y = 0$: $0 - 0 = x$ para todo $x$, falso. Caso impossível.</p><p><b>Caso $f(0) = 1$.</b> Com $y = 0$: $f(x) - 1 = x$, isto é, $f(x) = x + 1$.</p><p><b>Conferência.</b> $(x + 1)(y + 1) - (xy + 1) = x + y$. Vale.</p><p><b>Resposta.</b> $f(x) = x + 1$, e só ela. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Zero ou um, mas não qualquer mistura",
      enun: R`<p>(Clássico.) Ache todas as funções $f$, dos reais nos reais, tais que, para todos os reais $x$ e $y$,</p>$$x\,f(y) + y\,f(x) = (x + y)\,f(x)\,f(y).$$`,
      fig: L(["x · f(y) + y · f(x) = (x + y) · f(x) · f(y)", "todas as funções dos reais nos reais"]),
      dicas: [R`Ponha $y = x$. Para $x \neq 0$, o valor $f(x)$ só pode ser $0$ ou $1$. Cuidado: isso é uma informação ponto a ponto.`, R`Suponha $f(a) = 1$ e $f(b) = 0$ com $a$ e $b$ diferentes de zero e use a equação. Depois trate $f(0)$ à parte, com $x = 0$.`],
      sol: R`<p><b>(1) Ponto a ponto.</b> Com $y = x$: $2x f(x) = 2x f(x)^{2}$. Para $x \neq 0$: $f(x) = f(x)^{2}$, logo $f(x) \in \{0, 1\}$.</p><p><b>(2) Não há mistura fora do zero.</b> Suponha $a, b \neq 0$ com $f(a) = 1$ e $f(b) = 0$. A equação com $x = a$, $y = b$ dá $a \cdot 0 + b \cdot 1 = (a + b) \cdot 0$, isto é, $b = 0$: absurdo. Logo, nos reais não nulos, $f$ vale sempre $0$ ou vale sempre $1$.</p><p><b>(3) O valor em zero.</b> Com $x = 0$ e $y \neq 0$: $y f(0) = y f(0) f(y)$, isto é, $f(0)\,(1 - f(y)) = 0$. Se $f$ vale $0$ fora do zero, então $f(0) = 0$. Se $f$ vale $1$ fora do zero, a condição é vazia: $f(0)$ pode ser qualquer número $c$.</p><p><b>(4) Conferência.</b> A função nula: $0 = 0$. A função com $f(x) = 1$ para $x \neq 0$ e $f(0) = c$: se $x, y \neq 0$, os dois lados valem $x + y$; se $x = 0$ e $y \neq 0$, os dois lados valem $yc$; se $x = y = 0$, os dois valem $0$.</p><p><b>Resposta.</b> A função nula, e as funções com $f(x) = 1$ para todo $x \neq 0$ e $f(0)$ um real qualquer. $\blacksquare$</p><p>O que este problema ensina: uma substituição dá informação sobre cada ponto; passar de "cada valor é $0$ ou $1$" para "a função é uma dessas" exige outro argumento. E a resposta pode ser uma família inteira de funções estranhas, que só a conferência caso a caso legitima.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · equações funcionais</div><div class="q">Numa equação comum, a incógnita é um número. E quando a incógnita é a função inteira?</div><p>Uma equação funcional é uma condição que a função tem de cumprir <b>para todos</b> os valores das variáveis, e a pergunta é: quais funções cumprem? Não há fórmula geral. Há um punhado de técnicas, e a primeira delas é a mais simples: como a equação vale para todos os valores, você pode escolher os valores que quiser.</p></div>${F.chute({ q: "Uma função f satisfaz f(x) + 2 f(−x) = 3x + 6 para todo x. Dá para descobrir f(4) sem conhecer a fórmula de f?", ops: ["Não: há infinitas funções possíveis", "Sim: usando a equação em x = 4 e em x = −4", "Só chutando o formato da função"], certa: 1, exp: "Em x = 4 e em x = −4 a equação dá duas igualdades com as mesmas duas incógnitas, f(4) e f(−4). Resolvendo o sistema, f(4) = −10." })}`),
      F.secao("oque", "O que é resolver uma equação funcional", R`<p>Resolver é dar <b>todas</b> as funções que satisfazem a condição, com prova. A prova tem sempre duas metades:</p>
        <ol><li><b>Só estas podem servir.</b> A partir da equação, deduz-se que a função tem de ter certa forma (as candidatas).</li><li><b>Estas servem mesmo.</b> Substitui-se cada candidata na equação original e confere-se, com letras.</li></ol>
        <p>Esquecer a segunda metade é o erro mais comum. As substituições produzem condições <b>necessárias</b>: mostram o que a função tem de ser, se existir. Pode acontecer de nenhuma candidata servir, ou de só algumas servirem.</p>
        ${F.demo("Com números primeiro: uma candidata que não passa", R`<p>Procure $f$ com $f(x + y) = f(x) + y$ e $f(x^{2}) = x$, para todos os reais. Da primeira, com $x = 0$: $f(y) = f(0) + y$; as candidatas são $f(y) = y + c$. Da segunda: $x^{2} + c = x$ para todo $x$. Em $x = 0$ isso dá $c = 0$; em $x = 2$ dá $c = -2$. Contradição: <b>não existe</b> função que cumpra as duas condições. Quem parasse nas candidatas teria "resolvido" um problema sem solução.</p>`)}
        <p><b>O domínio faz parte do problema.</b> "Para todos os reais" não é o mesmo que "para todos os reais positivos" ou "para todos os inteiros": a mesma equação pode ter respostas diferentes (problemas 6 e 15).</p>
        <div id="lab-testa"></div>`),
      F.secao("tecnicas", "As substituições básicas", R`<table class="tb"><thead><tr><th>técnica</th><th>o que fazer</th><th>para que serve</th></tr></thead><tbody>
        <tr><td>valores especiais</td><td>$x = 0$, $y = 0$, $x = y$, $y = -x$, $x = 1$</td><td>achar $f(0)$, $f(1)$; reduzir a uma variável</td></tr>
        <tr><td>zerar um termo</td><td>escolher $y$ para que um argumento vire $0$ ou dois argumentos fiquem iguais</td><td>simplificar a equação até sobrar $f(x)$ sozinho</td></tr>
        <tr><td>mudar a variável</td><td>chamar de $t$ o que está dentro de $f$</td><td>equações do tipo $f(\text{expressão}) = \ldots$</td></tr>
        <tr><td>trocar e montar sistema</td><td>substituir $x$ por $-x$, por $\tfrac{1}{x}$, por $1 - x$…</td><td>equações com $f(x)$ e $f(g(x))$</td></tr>
        <tr><td>simetria</td><td>trocar $x$ com $y$ e comparar</td><td>quando um lado é simétrico e o outro não</td></tr>
        </tbody></table>
        ${F.formula(R`a\,f(x) + b\,f(g(x)) = h(x), \quad g(g(x)) = x \;\Longrightarrow\; (a^{2} - b^{2})\,f(x) = a\,h(x) - b\,h(g(x))`, "trocar x por g(x) dá uma segunda equação; o sistema entrega f(x) quando a² ≠ b²")}
        ${F.demo("Com números primeiro", R`<p>$f(x) + 2f\!\left(\dfrac{1}{x}\right) = 3x$, para $x \neq 0$. Em $x = 2$: $f(2) + 2f(\tfrac12) = 6$. Em $x = \tfrac12$: $f(\tfrac12) + 2f(2) = \tfrac32$. Duas equações, duas incógnitas. Multiplicando a segunda por $2$ e subtraindo a primeira: $3f(2) = 3 - 6 = -3$, logo $f(2) = -1$ e $f(\tfrac12) = \tfrac72$. Nada foi suposto sobre o formato de $f$.</p>`)}
        ${F.demo("Em geral", R`<p>Seja $g$ uma troca que, feita duas vezes, volta ao começo: $g(g(x)) = x$ (como $-x$, $\tfrac1x$, $1 - x$, $\tfrac{c}{x}$, $c - x$). A equação $a f(x) + b f(g(x)) = h(x)$ vale para todo $x$ do domínio; então vale também em $g(x)$: $a f(g(x)) + b f(x) = h(g(x))$.</p><p>Multiplique a primeira por $a$, a segunda por $b$ e subtraia: $(a^{2} - b^{2}) f(x) = a\,h(x) - b\,h(g(x))$. Se $a^{2} \neq b^{2}$, isso dá $f(x)$, e a única candidata é essa. Substituindo de volta, ela sempre serve (a conta é a mesma, lida ao contrário). $\blacksquare$</p><p>Se $a^{2} = b^{2}$, o sistema não tem solução única: ou não existe função, ou existem muitas (depende de $h$).</p>`)}
        <p><b>Ciclos mais longos.</b> Às vezes a troca só volta ao começo depois de três passos, como $x \mapsto \dfrac{x - 1}{x}$: aí são três equações e três incógnitas (problema 13).</p>
        <div id="lab-sistema"></div>`),
      F.secao("uso", "Como atacar um problema", R`<p><b>1. Valores pequenos primeiro:</b> $x = y = 0$ quase sempre dá $f(0)$ ou uma lista curta de possibilidades. Separe em casos.</p>
        <p><b>2. Reduza a uma variável:</b> fixe $y$ num valor que simplifique ($0$, $1$, $-x$, $x$, ou o valor que zera um argumento).</p>
        <p><b>3. Escreva as candidatas</b> com as constantes livres ($c = f(0)$, por exemplo).</p>
        <p><b>4. Volte à equação original</b> com as candidatas e descubra quais constantes servem.</p>
        ${F.caixa("pegadinha", R`<p><b>"Para cada $x$" não é "para todo $x$ ao mesmo tempo".</b> De $f(x)^{2} = 2f(x)$ sai que cada valor é $0$ ou $2$, não que a função é constante. É preciso outro argumento para descartar as misturas (problema 9 e chefão).</p><p><b>Dividir por algo que pode ser zero.</b> De $x f(x) = x f(x)^{2}$ só se tira $f(x) = f(x)^{2}$ quando $x \neq 0$: o valor $f(0)$ fica para ser tratado à parte.</p><p><b>Testar pontos não prova.</b> Uma candidata que funciona em mil pares pode falhar no seguinte; a conferência é com letras.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>A equação é uma infinidade de igualdades, uma para cada escolha de $x$ e $y$. Substituir é <b>escolher quais delas ler</b>. A pergunta de trabalho é sempre: "que escolha faz desaparecer o que me atrapalha?". Se atrapalha o $f(x + y)$, zere um dos dois. Se atrapalha o $f$ de uma expressão complicada, escolha as variáveis para que ela vire um número conhecido.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Nas olimpíadas, as questões só de substituição costumam ter este formato: "ache todas as funções tais que…", com resposta curta (uma função ou uma família com uma constante) e nota cheia apenas para quem (1) deduz a forma, (2) confere e (3) diz claramente quais constantes são permitidas. Soluções "estranhas", como as do chefão, aparecem de propósito para punir quem pula casos.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>As mesmas ideias aparecem na universidade com outros nomes: uma equação a diferenças como $f(x + 1) = f(x) + 2x + 3$ é uma recorrência; a condição $f(x + y) = f(x) + f(y)$ define as funções aditivas (tema ${F.ret("matematica/FUN02")}); e trocar $x$ por $g(x)$ até fechar um ciclo é usar que as trocas formam um grupo finito.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Resolver</b> = achar todas as funções e provar: (1) só essas podem servir; (2) essas servem.</li><li><b>Substituições básicas:</b> valores especiais; zerar um termo; mudar a variável; trocar $x$ por $g(x)$ e montar um sistema; trocar $x$ com $y$.</li><li><b>Sistema:</b> se $g(g(x)) = x$, então $(a^{2} - b^{2}) f(x) = a\,h(x) - b\,h(g(x))$.</li><li><b>Cuidados:</b> domínio; divisão por zero; informação ponto a ponto; conferir sempre.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "ache todas" sem campo de resposta não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-testa"); e.outerHTML = F.lab("Testador de candidatas: esta função satisfaz a equação?", "lab-testa"); SIM.olFuncTesta(document.getElementById("lab-testa"), F);
    e = document.getElementById("lab-sistema"); e.outerHTML = F.lab("Trocar x por 1 − x: o sistema que entrega f(x)", "lab-sistema"); SIM.olFuncSistema(document.getElementById("lab-sistema"), F);
  },
});
