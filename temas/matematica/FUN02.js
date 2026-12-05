/* Matemática FUN02 · Cauchy e suas variantes (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos em Python (python3 tools/matematica/confere-olim.py), com frações exatas: os valores saem dos degraus (somar, trocar o sinal, dividir), um a um, e não da fórmula f(x) = cx.
   P1: 21. P2: 2,5. P3: 10. P5: 32. P6: 15. P7: 11. P8: 19. P10: 3. P11: 1,75. P13: 2 (2x² + 6x = 20: raízes 2 e −5). P15: 10 (360/7: 3·2 + 2·3 + 5 − 7).
   Exemplos: f(1) = 6 dá f(5/3) = 10; f(x + y) = f(x) + f(y) + 2xy com f(1) = 5 dá f(x) = x² + 4x nos racionais, f(3) = 21; f(x + y) = f(x)·f(y) com f(1) = 3 dá f(2) = 9, f(−2) = 1/9, f(1/2) = √3.
   Testado em massa: funções cx nas seis variantes do laboratório; a troca de cada variante dá função aditiva; Pexider; o chefão (f(1/x) = f(x)/x² e as duas identidades usadas, com f = cx e com valores simbólicos sorteados).
   O que NÃO está demonstrado no tema e é dito no texto: a existência de soluções aditivas não lineares (depende do axioma da escolha).
   Laboratórios (tests/ol/FUN02.js): a escada conferida somando de um em um; as variantes e as trocas reescritas à parte. */
F.registrar("matematica/FUN02", {
  retoma: ["FUN01", "LOG01", "TN02"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("FUN02", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "A escada e duas variantes", casos: [
      { nome: "Subir a escada", gerar: () => ({
        enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais, e $f(1) = 6$. Calcule $f\!\left(\dfrac{5}{3}\right)$.</p>`,
        fig: L(["f(x + y) = f(x) + f(y)", "f(1) = 6", "f(5/3) = ?"]),
        passos: [R`<p>(i) <b>Somar:</b> $f(5) = f(1) + f(1) + f(1) + f(1) + f(1) = 30$.</p>`,
          R`<p>(ii) <b>Dividir:</b> chame $t = f\!\left(\tfrac53\right)$. Somando três parcelas iguais a $\tfrac53$ dá $5$, então $t + t + t = f(5) = 30$.</p>`,
          R`<p>(iii) <b>Conclusão:</b> $t = 10$. Repare que é $6 \cdot \tfrac53$: nos racionais, a função é obrigada a ser "multiplicar por $f(1)$".</p>`],
        resp: R`$f\!\left(\tfrac53\right) = 10$.` }) },
      { nome: "Tirar o termo que sobra", gerar: () => ({
        enun: R`<p>A função $f$, dos racionais nos racionais, satisfaz $f(x + y) = f(x) + f(y) + 2xy$, e $f(1) = 5$. Ache $f(x)$ e calcule $f(3)$.</p>`,
        fig: L(["f(x + y) = f(x) + f(y) + 2xy", "nos racionais;  f(1) = 5", "troca: g(x) = f(x) − x²"]),
        passos: [R`<p>(i) <b>De onde vem o $2xy$:</b> de $(x + y)^{2} = x^{2} + y^{2} + 2xy$. Então $x^{2}$ é uma solução, e o que falta deve ser aditivo. Defina $g(x) = f(x) - x^{2}$.</p>`,
          R`<p>(ii) <b>Confira que $g$ é aditiva:</b> $g(x + y) = f(x) + f(y) + 2xy - (x + y)^{2} = f(x) - x^{2} + f(y) - y^{2} = g(x) + g(y)$.</p>`,
          R`<p>(iii) <b>Escada:</b> nos racionais, $g(x) = g(1) \cdot x$, e $g(1) = f(1) - 1 = 4$.</p>`,
          R`<p>(iv) <b>Desfaça a troca:</b> $f(x) = x^{2} + 4x$. Em $x = 3$: $9 + 12 = 21$.</p>`],
        resp: R`$f(x) = x^{2} + 4x$ e $f(3) = 21$.` }) },
      { nome: "A equação da exponencial", gerar: () => ({
        enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) \cdot f(y)$ para todos os reais, com $f(1) = 3$. Calcule $f(2)$, $f(-2)$ e $f\!\left(\tfrac12\right)$.</p>`,
        fig: L(["f(x + y) = f(x) · f(y)", "f(1) = 3", "f(2), f(−2), f(1/2) = ?"]),
        passos: [R`<p>(i) <b>$f(2)$:</b> $f(2) = f(1) \cdot f(1) = 9$.</p>`,
          R`<p>(ii) <b>$f(0)$:</b> $f(1) = f(1) \cdot f(0)$ e $f(1) \neq 0$, então $f(0)$ vale um.</p>`,
          R`<p>(iii) <b>$f(-2)$:</b> $f(2) \cdot f(-2) = f(0)$, então $f(-2) = \dfrac19$.</p>`,
          R`<p>(iv) <b>$f\!\left(\tfrac12\right)$:</b> $f\!\left(\tfrac12\right)^{2} = f(1) = 3$, e $f\!\left(\tfrac12\right) = f\!\left(\tfrac14\right)^{2} \geq 0$. Logo $f\!\left(\tfrac12\right) = \sqrt{3}$.</p>`,
          R`<p>(v) <b>Leitura:</b> é a escada de novo, com produto no lugar de soma: nos racionais, $f(x) = 3^{x}$.</p>`],
        resp: R`$f(2) = 9$, $f(-2) = \dfrac19$ e $f\!\left(\tfrac12\right) = \sqrt{3}$.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais, e $f(1) = 3$. Quanto vale $f(7)$?</p>`, fig: L(["f(x + y) = f(x) + f(y)", "f(1) = 3", "f(7) = ?"]), num: 21,
        d1: `f(2) = f(1) + f(1). Continue.`, d2: `f(7) = 7 · f(1).`,
        resp: `21.`, sol: R`<p>Somando de um em um: $f(2) = 6$, $f(3) = 9$, …, e em geral $f(n) = n \cdot f(1)$. O valor pedido é $21$.</p>` }),
      P(2, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais, e $f(2) = 10$. Quanto vale $f\!\left(\dfrac12\right)$?</p>`, fig: L(["f(x + y) = f(x) + f(y)", "f(2) = 10", "f(1/2) = ?"]), num: 2.5,
        d1: `Quatro parcelas iguais a 1/2 somam 2.`, d2: `4 · f(1/2) = 10.`,
        resp: `2,5.`, sol: R`<p>Como $\tfrac12 + \tfrac12 + \tfrac12 + \tfrac12 = 2$, vale $4 f\!\left(\tfrac12\right) = f(2) = 10$. O valor pedido é $2{,}5$.</p>` }),
      P(3, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais, e $f(3) = 12$. Quanto vale $f\!\left(\dfrac52\right)$?</p>`, fig: L(["f(x + y) = f(x) + f(y)", "f(3) = 12", "f(5/2) = ?"]), num: 10,
        d1: `Primeiro f(1): três parcelas iguais a 1 somam 3.`, d2: `f(1) = 4, f(5) = 20, e duas parcelas iguais a 5/2 somam 5.`,
        resp: `10.`, sol: R`<p>De $3 f(1) = f(3) = 12$ vem $f(1) = 4$; então $f(5) = 20$; e $2 f\!\left(\tfrac52\right) = f(5)$. O valor pedido é $10$.</p>` }),
      P(4, "Físico", { enun: R`<p>Sabe-se <b>apenas</b> que $f$, dos reais nos reais, satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais. Qual das afirmações <b>não</b> pode ser deduzida só disso?</p>`, fig: L(["f(x + y) = f(x) + f(y)", "nenhuma outra hipótese"]),
        alts: [`$f(0) = 0$.`, `$f(-x) = -f(x)$ para todo $x$.`, `$f(2x) = 2f(x)$ para todo $x$.`, `$f(\sqrt{2}) = \sqrt{2} \cdot f(1)$.`, `$f\!\left(\tfrac{x}{3}\right) = \tfrac13 f(x)$ para todo $x$.`], certa: "D",
        d1: `Os degraus da escada dão f(qx) = q · f(x) para q racional.`, d2: `√2 não é racional.`,
        resp: `D.`, sol: R`<p>As afirmações A, B, C e E são degraus da escada: valem para toda função aditiva. Já $f(\sqrt2) = \sqrt2\,f(1)$ pede um multiplicador irracional, e a equação sozinha não alcança os irracionais: é preciso uma hipótese extra (monotonia, continuidade, um sinal…).</p>` }),
      P(5, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) \cdot f(y)$ para todos os reais, e $f(1) = 2$. Quanto vale $f(5)$?</p>`, fig: L(["f(x + y) = f(x) · f(y)", "f(1) = 2", "f(5) = ?"]), num: 32,
        d1: `f(2) = f(1) · f(1).`, d2: `f(n) = f(1)ⁿ.`,
        resp: `32.`, sol: R`<p>Multiplicando de um em um: $f(2) = 4$, $f(3) = 8$, $f(4) = 16$, e o valor pedido é $32$. Em geral $f(n) = 2^{n}$.</p>` }),
      P(6, "Físico", { enun: R`<p>A função $f$, definida nos reais positivos, satisfaz $f(xy) = f(x) + f(y)$, e $f(2) = 3$. Quanto vale $f(32)$?</p>`, fig: L(["f(xy) = f(x) + f(y)", "f(2) = 3", "f(32) = ?"]), num: 15,
        d1: `32 = 2 · 2 · 2 · 2 · 2.`, d2: `f(32) = 5 · f(2).`,
        resp: `15.`, sol: R`<p>Como $32 = 2^{5}$, aplicando a equação quatro vezes: $f(32) = 5 f(2) = 15$. (É o comportamento de um logaritmo: produto vira soma.)</p>` }),
      P(7, "Físico", { enun: R`<p>A função $f$ satisfaz $f(x + y) = f(x) + f(y) - 3$ para todos os reais, e $f(1) = 5$. Quanto vale $f(4)$?</p>`, fig: L(["f(x + y) = f(x) + f(y) − 3", "f(1) = 5", "f(4) = ?"]), num: 11,
        d1: `A função g(x) = f(x) − 3 é aditiva.`, d2: `g(1) = 2, g(4) = 8.`,
        resp: `11.`, sol: R`<p>Seja $g(x) = f(x) - 3$. Então $g(x + y) = f(x) + f(y) - 6 = g(x) + g(y)$: $g$ é aditiva, com $g(1) = 2$. Logo $g(4) = 8$ e o valor pedido é $8 + 3 = 11$. (Direto: $f(2) = 7$, $f(4) = 7 + 7 - 3$.)</p>` }),
      P(8, "Físico", { enun: R`<p>A função $f$ satisfaz $f\!\left(\dfrac{x + y}{2}\right) = \dfrac{f(x) + f(y)}{2}$ para todos os reais, com $f(0) = 1$ e $f(2) = 7$. Quanto vale $f(6)$?</p>`, fig: L(["f((x + y)/2) = (f(x) + f(y))/2", "f(0) = 1,  f(2) = 7", "f(6) = ?"]), num: 19,
        d1: `Com x = 2 e y = 6, o ponto médio é 4. Com x = 0 e y = 4, o ponto médio é 2.`, d2: `7 = (1 + f(4))/2 dá f(4) = 13. Depois 13 = (7 + f(6))/2.`,
        resp: `19.`, sol: R`<p>Com $x = 0$, $y = 4$: $f(2) = \dfrac{f(0) + f(4)}{2}$, isto é, $7 = \dfrac{1 + f(4)}{2}$ e $f(4) = 13$. Com $x = 2$, $y = 6$: $13 = \dfrac{7 + f(6)}{2}$, e o valor pedido é $19$. (Os valores em $0, 2, 4, 6$ formam uma progressão aritmética: $1, 7, 13, 19$.)</p>` }),
      P(9, "Físico", { enun: R`<p>A função $f$, dos reais nos reais, satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais e $f(x) \geq 0$ sempre que $x \geq 0$. Então:</p>`, fig: L(["f(x + y) = f(x) + f(y)", "f(x) ≥ 0 quando x ≥ 0"]),
        alts: [`$f$ é constante.`, `$f(x) = cx$ para alguma constante $c \geq 0$.`, `$f(x) = x^{2}$.`, `$f$ pode ser uma função aditiva que não é da forma $cx$.`, `$f(x) = c\,|x|$ para alguma constante $c \geq 0$.`], certa: "B",
        d1: `Se a ≤ b, então f(b) − f(a) = f(b − a) ≥ 0: a função é crescente (não decrescente).`, d2: `Aditiva e monótona ⇒ f(x) = f(1) · x (teorema da teoria).`,
        resp: `B.`, sol: R`<p>Se $a \leq b$, então $f(b) = f(a) + f(b - a) \geq f(a)$: $f$ é não decrescente. Pelo teorema da teoria (aditiva e monótona), $f(x) = cx$ com $c = f(1) \geq 0$. As alternativas C e E não são aditivas; a D é excluída justamente pela hipótese do sinal.</p>` }),
      P(10, "Físico", { enun: R`<p>A função $f$, definida nos reais positivos e com valores positivos, satisfaz $f(xy) = f(x) \cdot f(y)$, e $f(2) = 9$. Quanto vale $f(\sqrt{2})$?</p>`, fig: L(["f(xy) = f(x) · f(y),  f > 0", "f(2) = 9", "f(√2) = ?"]), num: 3,
        d1: `√2 · √2 = 2.`, d2: `f(√2)² = 9 e f é positiva.`,
        resp: `3.`, sol: R`<p>Com $x = y = \sqrt2$: $f(\sqrt2)^{2} = f(2) = 9$. Como $f$ só assume valores positivos, o valor pedido é $3$.</p>` }),
      P(11, "Máximo", { enun: R`<p>A função $f$, dos racionais nos racionais, satisfaz $f(x + y) = f(x) + f(y) + 2xy$, e $f(1) = 4$. Quanto vale $f\!\left(\dfrac12\right)$?</p>`, fig: L(["f(x + y) = f(x) + f(y) + 2xy", "nos racionais;  f(1) = 4", "f(1/2) = ?"]), num: 1.75,
        d1: `Direto: ponha x = y = 1/2.`, d2: `f(1) = 2 f(1/2) + 2 · (1/4).`,
        resp: `1,75.`, sol: R`<p><b>Direto:</b> com $x = y = \tfrac12$: $4 = 2f\!\left(\tfrac12\right) + \tfrac12$, e o valor pedido é $1{,}75$. <b>Pela troca:</b> $g(x) = f(x) - x^{2}$ é aditiva, $g(1) = 3$, $g\!\left(\tfrac12\right) = 1{,}5$, e $f\!\left(\tfrac12\right) = 1{,}5 + 0{,}25$.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) A função $f$, dos reais nos reais, satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais, e $|f(x)| \leq 1$ sempre que $|x| \leq 1$. Prove que $f(x) = cx$ para todo real $x$, com $c = f(1)$.</p>`, fig: L(["f(x + y) = f(x) + f(y)", "|f(x)| ≤ 1 quando |x| ≤ 1", "prove: f(x) = f(1) · x"]),
        d1: `Se |t| ≤ 1/n, então |n·t| ≤ 1, e f(n·t) = n·f(t). O que isso diz de |f(t)|?`, d2: `Dado x real e n, escolha um racional q com |x − q| ≤ 1/n. Compare f(x) com f(q) = cq e cq com cx.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>(1) Pequeno entra, pequeno sai.</b> Se $|t| \leq \tfrac1n$ (com $n$ inteiro positivo), então $|nt| \leq 1$, e $|f(nt)| \leq 1$. Como $f(nt) = n f(t)$, vem $|f(t)| \leq \tfrac1n$.</p><p><b>(2) Aproximar por racionais.</b> Fixe $x$ real e $n$. Existe um racional $q$ com $|x - q| \leq \tfrac1n$. Pela escada, $f(q) = cq$. Então</p>$$|f(x) - cx| \leq |f(x) - f(q)| + |cq - cx| = |f(x - q)| + |c|\,|x - q| \leq \frac{1}{n} + \frac{|c|}{n}.$$<p><b>(3) Conclusão.</b> O número $|f(x) - cx|$ não depende de $n$ e é menor ou igual a $\dfrac{1 + |c|}{n}$ para todo $n$: só pode ser $0$. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>A função $f$, dos reais nos reais, é crescente, satisfaz $f(x + y) = f(x) + f(y)$ para todos os reais e tem $f(1) = 2$. Qual é a solução positiva da equação $f(x^{2}) + f(3x) = 20$?</p>`, fig: L(["f aditiva e crescente,  f(1) = 2", "f(x²) + f(3x) = 20", "solução positiva = ?"]), num: 2,
        d1: `Aditiva e crescente: f(t) = 2t para todo real t, não só para os racionais.`, d2: `2x² + 6x = 20.`,
        resp: `2.`, sol: R`<p>Aditiva e monótona dá $f(t) = f(1) \cdot t = 2t$ para <b>todo</b> real (teorema da teoria; sem a monotonia, não poderíamos garantir isso para um $x$ irracional). A equação vira $2x^{2} + 6x = 20$, isto é, $x^{2} + 3x - 10 = 0$, de raízes $2$ e $-5$. A positiva é $2$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) As funções $f$, $g$, $h$, dos reais nos reais, satisfazem $f(x + y) = g(x) + h(y)$ para todos os reais. Prove que a função $F(x) = f(x) - f(0)$ é aditiva.</p>`, fig: L(["f(x + y) = g(x) + h(y)", "F(x) = f(x) − f(0)", "prove: F(x + y) = F(x) + F(y)"]),
        d1: `Ponha y = 0 e depois x = 0: g e h ficam escritas em função de f.`, d2: `g(x) = f(x) − h(0), h(y) = f(y) − g(0), e g(0) + h(0) = f(0).`,
        resp: `demonstração abaixo.`, sol: R`<p>Com $y = 0$: $g(x) = f(x) - h(0)$. Com $x = 0$: $h(y) = f(y) - g(0)$. Com $x = y = 0$: $g(0) + h(0) = f(0)$. Substituindo na equação: $f(x + y) = f(x) + f(y) - (g(0) + h(0)) = f(x) + f(y) - f(0)$. Subtraindo $f(0)$ dos dois lados: $F(x + y) = F(x) + F(y)$. $\blacksquare$</p><p>(Com uma hipótese extra, $F(x) = cx$, e então $f(x) = cx + a + b$, $g(x) = cx + a$, $h(x) = cx + b$.)</p>` }),
      P(15, "Máximo", { enun: R`<p>A função $f$, definida nos racionais positivos, satisfaz $f(xy) = f(x) + f(y)$, e $f(p) = p$ para todo número primo $p$. Quanto vale $f\!\left(\dfrac{360}{7}\right)$?</p>`, fig: L(["f(xy) = f(x) + f(y), nos racionais positivos", "f(p) = p para todo primo p", "f(360/7) = ?"]), num: 10,
        d1: `Primeiro: f(1) = 0 e f(1/x) = −f(x).`, d2: `360 = 2³ · 3² · 5.`,
        resp: `10.`, sol: R`<p>Com $x = y = 1$: $f(1) = 0$. Com $y = \tfrac1x$: $f(x) + f\!\left(\tfrac1x\right) = 0$. Como $360 = 2^{3} \cdot 3^{2} \cdot 5$: $f(360) = 3 \cdot 2 + 2 \cdot 3 + 5 = 17$, e $f\!\left(\tfrac{360}{7}\right) = 17 - 7 = 10$. (Nos racionais positivos, uma função assim fica determinada pelos valores nos primos, que podem ser escolhidos à vontade: aqui não aparece logaritmo nenhum.)</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Ache todas as funções $f$, dos reais nos reais, que satisfazem ao mesmo tempo $f(x + y) = f(x) + f(y)$ e $f(xy) = f(x) \cdot f(y)$, para todos os reais.</p>`, fig: L(["f(x + y) = f(x) + f(y)", "f(xy) = f(x) · f(y)", "todas as funções"]),
        d1: `Da segunda equação com y = x: f(x²) = f(x)² ≥ 0. O que isso diz sobre o sinal de f nos números não negativos?`, d2: `Todo t ≥ 0 é um quadrado. Aditiva e não negativa nos não negativos ⇒ f(x) = cx. Substitua na segunda equação.`,
        resp: `demonstração abaixo.`, sol: R`<p><b>(1) Sinal.</b> Se $t \geq 0$, então $t = s^{2}$ para $s = \sqrt{t}$, e $f(t) = f(s)^{2} \geq 0$.</p><p><b>(2) Linear.</b> Aditiva e não negativa nos não negativos implica não decrescente (se $a \leq b$, $f(b) - f(a) = f(b - a) \geq 0$), e aditiva e monótona implica $f(x) = cx$ (teoria).</p><p><b>(3) Qual $c$.</b> Na segunda equação: $cxy = c^{2}xy$ para todos $x$, $y$. Logo $c = c^{2}$: $c = 0$ ou $c = 1$.</p><p><b>(4) Conferência.</b> A função nula e a identidade cumprem as duas equações.</p><p><b>Resposta.</b> $f(x) = 0$ e $f(x) = x$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Aditiva e bem-comportada com o inverso",
      enun: R`<p>(Clássico.) Ache todas as funções $f$, dos reais nos reais, tais que $f(x + y) = f(x) + f(y)$ para todos os reais e $f\!\left(\dfrac{1}{x}\right) = \dfrac{f(x)}{x^{2}}$ para todo $x \neq 0$. Não há hipótese de continuidade nem de monotonia.</p>`,
      fig: L(["f(x + y) = f(x) + f(y)", "f(1/x) = f(x) / x²   (x ≠ 0)", "sem continuidade, sem monotonia"]),
      dicas: [R`Use a identidade $\dfrac{1}{x - 1} - \dfrac{1}{x} = \dfrac{1}{x(x - 1)}$ e aplique $f$ aos dois lados. Com $c = f(1)$, o objetivo é chegar a $f(x^{2}) = 2x f(x) - c x^{2}$.`, R`Depois aplique essa relação ao número $x + \dfrac{1}{x}$, cujo quadrado é $x^{2} + 2 + \dfrac{1}{x^{2}}$.`],
      sol: R`<p>Seja $c = f(1)$. Da aditividade: $f(0) = 0$, $f(x - 1) = f(x) - c$, $f(2) = 2c$.</p><p><b>(1) Uma relação para $f(x^{2})$.</b> Para $x \neq 0, 1$, aplique $f$ a $\dfrac{1}{x - 1} - \dfrac{1}{x} = \dfrac{1}{x^{2} - x}$, usando a segunda condição em cada parcela:</p>$$\frac{f(x) - c}{(x - 1)^{2}} - \frac{f(x)}{x^{2}} = \frac{f(x^{2}) - f(x)}{x^{2}(x - 1)^{2}}.$$<p>Multiplicando por $x^{2}(x - 1)^{2}$: $x^{2}(f(x) - c) - (x - 1)^{2} f(x) = f(x^{2}) - f(x)$. Como $x^{2} - (x - 1)^{2} = 2x - 1$, sobra</p>$$f(x^{2}) = 2x\,f(x) - c\,x^{2}. \qquad (\ast)$$<p>Ela vale também em $x = 0$ e $x = 1$ (confira: $0 = 0$ e $c = 2c - c$).</p><p><b>(2) Aplique $(\ast)$ a $t = x + \dfrac1x$</b>, com $x \neq 0$. De um lado, $t^{2} = x^{2} + 2 + \dfrac{1}{x^{2}}$, então</p>$$f(t^{2}) = f(x^{2}) + 2c + \frac{f(x^{2})}{x^{4}}.$$<p>Do outro, $f(t) = f(x) + \dfrac{f(x)}{x^{2}}$, e $(\ast)$ dá $f(t^{2}) = 2\left(x + \dfrac1x\right)\left(f(x) + \dfrac{f(x)}{x^{2}}\right) - c\left(x^{2} + 2 + \dfrac{1}{x^{2}}\right)$.</p><p><b>(3) Compare.</b> Escreva $f$ no lugar de $f(x)$ e troque $f(x^{2})$ por $2xf - cx^{2}$ na primeira expressão: ela vira $2xf + \dfrac{2f}{x^{3}} - cx^{2} - \dfrac{c}{x^{2}} + 2c$. A segunda, aberta, é $2xf + \dfrac{4f}{x} + \dfrac{2f}{x^{3}} - cx^{2} - 2c - \dfrac{c}{x^{2}}$. Igualando e cancelando: $2c = \dfrac{4f}{x} - 2c$, isto é, $f(x) = cx$.</p><p><b>(4) Conferência.</b> $f(x) = cx$ é aditiva, e $f\!\left(\tfrac1x\right) = \dfrac{c}{x} = \dfrac{cx}{x^{2}}$.</p><p><b>Resposta.</b> $f(x) = cx$, com $c$ real qualquer. $\blacksquare$</p><p>O que este problema ensina: a hipótese extra que doma a equação de Cauchy não precisa ser continuidade. Qualquer condição que amarre os valores nos irracionais serve, e aqui foi uma segunda equação.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · equações funcionais</div><div class="q">Se f(x + y) = f(x) + f(y) para todos os reais, a função tem de ser f(x) = cx?</div><p>Parece óbvio que sim, e para os números racionais é verdade, com uma demonstração de poucas linhas. Para os reais, a resposta honesta é: <b>só com uma hipótese a mais</b>. Essa equação, a de Cauchy, é a mais importante das equações funcionais, porque muitas outras se transformam nela com uma troca bem escolhida.</p></div>${F.chute({ q: "Uma função satisfaz f(x + y) = f(x) + f(y) para todos os reais, e f(1) = 2. Sem mais nenhuma informação, quais valores ficam determinados?", ops: ["Todos: f(x) = 2x", "Só os de x racional", "Só os de x inteiro"], certa: 1, exp: "Para x racional, a equação obriga f(x) = 2x. Para x irracional, a equação sozinha não decide: é preciso uma hipótese extra, como monotonia ou continuidade." })}`),
      F.secao("escada", "A escada: dos inteiros aos racionais", R`<p>Uma função é <b>aditiva</b> quando $f(x + y) = f(x) + f(y)$ para todos os $x$, $y$ do domínio.</p>
        ${F.demo("Com números primeiro", R`<p>Suponha $f$ aditiva com $f(1) = 3$. Então $f(2) = f(1) + f(1) = 6$ e $f(3) = f(2) + f(1) = 9$. De $f(0) = f(0) + f(0)$ sai $f(0) = 0$. De $f(3) + f(-3) = f(0)$ sai $f(-3) = -9$. E como $\tfrac32 + \tfrac32 = 3$: $2f\!\left(\tfrac32\right) = 9$, logo $f\!\left(\tfrac32\right) = 4{,}5$. Em todos os casos, o valor é $3$ vezes o número.</p>`)}
        ${F.formula(R`f \text{ aditiva} \;\Longrightarrow\; f(qx) = q\,f(x) \text{ para todo racional } q; \text{ em particular } f(q) = q\,f(1)`, "a escada de Cauchy (clássico)")}
        ${F.demo("Em geral: os quatro degraus", R`<p><b>Degrau 0.</b> Com $x = y = 0$: $f(0) = 2f(0)$, logo $f(0) = 0$.</p><p><b>Degrau 1 (inteiros positivos).</b> Por indução, $f(nx) = n f(x)$: vale em $n = 1$; e $f((n + 1)x) = f(nx) + f(x) = n f(x) + f(x)$.</p><p><b>Degrau 2 (sinal).</b> $f(x) + f(-x) = f(0) = 0$, logo $f(-x) = -f(x)$. Com o degrau 1: $f(nx) = n f(x)$ para todo inteiro $n$.</p><p><b>Degrau 3 (frações).</b> Para $n$ inteiro positivo, $f(x) = f\!\left(n \cdot \tfrac{x}{n}\right) = n f\!\left(\tfrac{x}{n}\right)$, logo $f\!\left(\tfrac{x}{n}\right) = \tfrac1n f(x)$.</p><p><b>Juntando.</b> Para $q = \tfrac{m}{n}$: $f(qx) = f\!\left(m \cdot \tfrac{x}{n}\right) = m f\!\left(\tfrac{x}{n}\right) = \tfrac{m}{n} f(x)$. $\blacksquare$</p>`)}
        <p>Consequência: se o domínio é o conjunto dos <b>racionais</b>, as soluções são exatamente $f(x) = cx$. Nada mais é preciso.</p>
        <div id="lab-escada"></div>`),
      F.secao("reais", "Dos racionais aos reais: a hipótese extra", R`<p>A escada não alcança $\sqrt2$: nenhuma soma de parcelas racionais iguais dá um irracional. Para os reais, é preciso alguma informação a mais sobre $f$.</p>
        ${F.formula(R`f \text{ aditiva e monótona} \;\Longrightarrow\; f(x) = f(1) \cdot x \text{ para todo real } x`, "o teorema que se usa em olimpíada (clássico)")}
        ${F.demo("Demonstração (caso não decrescente)", R`<p>Seja $c = f(1)$. Como $f$ é não decrescente, $c = f(1) \geq f(0) = 0$. Fixe um real $x$ e um inteiro positivo $n$. Existem racionais $p$ e $q$ com $p \leq x \leq q$ e $q - p \leq \tfrac1n$. Pela monotonia e pela escada:</p>$$cp = f(p) \leq f(x) \leq f(q) = cq.$$<p>O número $cx$ também está entre $cp$ e $cq$ (pois $c \geq 0$). Dois números no mesmo intervalo diferem no máximo pelo comprimento dele: $|f(x) - cx| \leq c(q - p) \leq \dfrac{c}{n}$. Isso vale para todo $n$, logo $f(x) = cx$. $\blacksquare$</p><p>(Se $f$ é não crescente, aplique o resultado a $-f$.)</p>`)}
        <p><b>Outras hipóteses que também bastam</b> (qualquer uma delas, junto com a aditividade, dá $f(x) = cx$):</p>
        <ul><li>$f(x) \geq 0$ para todo $x \geq 0$ (isso implica monótona: problema 9);</li><li>$f$ limitada num intervalo (problema 12 demonstra um caso);</li><li>$f$ contínua (ou contínua num único ponto). Enunciado; a demonstração usa limites e segue a mesma ideia de aproximar por racionais.</li></ul>
        ${F.caixa("ideia", R`<p><b>E sem hipótese nenhuma?</b> Existem funções aditivas nos reais que <b>não</b> são da forma $cx$. Este tema não as constrói: a construção usa o axioma da escolha, e nenhuma fórmula explícita as descreve. Para a olimpíada, a consequência prática é uma só: escrever "$f$ aditiva, logo $f(x) = cx$" para os reais, sem citar a hipótese extra, é erro.</p>`, "Enunciado")}`),
      F.secao("variantes", "As variantes: tudo vira Cauchy", R`<p>Muitas equações são a de Cauchy disfarçada. O método é sempre o mesmo: achar a <b>troca</b> que transforma a equação dada na aditiva, resolver, e desfazer a troca.</p>
        <table class="tb"><thead><tr><th>equação</th><th>troca</th><th>soluções (com a hipótese extra)</th></tr></thead><tbody>
        <tr><td>$f(x + y) = f(x) + f(y)$</td><td>—</td><td>$f(x) = cx$</td></tr>
        <tr><td>$f(x + y) = f(x)\,f(y)$</td><td>$g = \ln f$ (depois de mostrar $f > 0$)</td><td>$f(x) = a^{x}$, ou $f = 0$</td></tr>
        <tr><td>$f(xy) = f(x) + f(y)$, $x, y > 0$</td><td>$g(t) = f(e^{t})$</td><td>$f(x) = c \ln x$</td></tr>
        <tr><td>$f(xy) = f(x)\,f(y)$, $x, y > 0$</td><td>$g(t) = \ln f(e^{t})$</td><td>$f(x) = x^{c}$, ou $f = 0$</td></tr>
        <tr><td>$f\!\left(\tfrac{x + y}{2}\right) = \tfrac{f(x) + f(y)}{2}$</td><td>$g = f - f(0)$</td><td>$f(x) = cx + d$</td></tr>
        <tr><td>$f(x + y) = f(x) + f(y) + k$</td><td>$g = f + k$</td><td>$f(x) = cx - k$</td></tr>
        <tr><td>$f(x + y) = f(x) + f(y) + 2xy$</td><td>$g = f - x^{2}$</td><td>$f(x) = x^{2} + cx$</td></tr>
        </tbody></table>
        ${F.demo("A exponencial: por que f > 0", R`<p>Seja $f(x + y) = f(x) f(y)$ para todos os reais. <b>Se $f$ se anula em algum ponto $a$</b>, então $f(x) = f(x - a) f(a) = 0$ para todo $x$: é a função nula. <b>Caso contrário</b>, $f(x) = f\!\left(\tfrac{x}{2}\right)^{2} > 0$ para todo $x$, e pode-se tomar o logaritmo: $g(x) = \ln f(x)$ satisfaz $g(x + y) = g(x) + g(y)$. Com a hipótese extra, $g(x) = cx$ e $f(x) = e^{cx} = a^{x}$, com $a = f(1)$. $\blacksquare$</p>`)}
        ${F.demo("A equação de Jensen", R`<p>Seja $f\!\left(\tfrac{x + y}{2}\right) = \tfrac{f(x) + f(y)}{2}$ e $g(x) = f(x) - f(0)$; $g$ satisfaz a mesma equação e $g(0) = 0$. Com $y = 0$: $g\!\left(\tfrac{x}{2}\right) = \tfrac{g(x)}{2}$. Então $g(x + y) = g\!\left(\tfrac{2x + 2y}{2}\right) = \tfrac{g(2x) + g(2y)}{2} = g(x) + g(y)$, usando $g(2x) = 2g(x)$. Logo $g$ é aditiva. $\blacksquare$</p>`)}
        <div id="lab-variantes"></div>`),
      F.secao("uso", "Como usar", R`<p><b>1. Reconheça a forma:</b> soma dentro e soma fora; soma dentro e produto fora; produto dentro e soma fora; produto dentro e produto fora.</p>
        <p><b>2. Se sobra um termo</b> (uma constante, um $2xy$, um $x + y$), procure uma solução particular que o produza e subtraia: o resto é aditivo.</p>
        <p><b>3. Suba a escada</b> até os racionais.</p>
        <p><b>4. Procure a hipótese extra</b> no enunciado (monótona, contínua, limitada, um sinal) ou <b>fabrique</b> uma a partir de outra condição, como no problema 16 ($f(x^{2}) = f(x)^{2} \geq 0$).</p>
        <p><b>5. Confira</b> as soluções na equação original.</p>
        ${F.caixa("pegadinha", R`<p><b>Pular dos racionais para os reais sem dizer por quê.</b> É o erro clássico: a escada só prova $f(q) = cq$ para $q$ racional.</p><p><b>Tomar logaritmo sem saber o sinal.</b> Em $f(x + y) = f(x) f(y)$, primeiro mostre que $f$ é nula ou sempre positiva.</p><p><b>Esquecer a solução nula</b> nas equações com produto.</p><p><b>Domínio.</b> $f(xy) = f(x) + f(y)$ para todos os reais, inclusive o zero, só tem a solução nula; o logaritmo aparece quando o domínio são os positivos.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>As quatro equações básicas dizem, cada uma, que $f$ <b>respeita uma operação</b>: leva soma em soma (linear), soma em produto (exponencial), produto em soma (logaritmo), produto em produto (potência). Por isso as trocas usam $\ln$ e $e^{t}$: são as funções que traduzem soma em produto e produto em soma.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, Cauchy raramente é o problema inteiro: é o <b>final</b>. O enunciado dá uma equação complicada; depois de algumas substituições, chega-se a "$g$ é aditiva" e a alguma condição extra, e daí $g(x) = cx$. Vale conhecer de cor a lista das hipóteses que bastam, e escrever explicitamente qual delas se está usando.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Na universidade, uma função aditiva é uma transformação linear dos reais vistos como espaço vetorial sobre os racionais. As soluções "selvagens" vêm de uma base desse espaço (base de Hamel), cuja existência depende do axioma da escolha; o gráfico de uma solução dessas é denso no plano. Daí a força das hipóteses extras: basta a função ser limitada num intervalo qualquer para a selvageria ser impossível.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Aditiva:</b> $f(x + y) = f(x) + f(y)$. Escada: $f(0) = 0$, $f(-x) = -f(x)$, $f(qx) = q f(x)$ para $q$ racional.</li><li><b>Nos racionais:</b> $f(x) = cx$, sem mais hipóteses.</li><li><b>Nos reais:</b> $f(x) = cx$ se $f$ for monótona, ou não negativa nos não negativos, ou limitada num intervalo, ou contínua. Sem hipótese extra, há outras soluções.</li><li><b>Variantes:</b> $f(x + y) = f(x)f(y) \to a^{x}$; $f(xy) = f(x) + f(y) \to c\ln x$; $f(xy) = f(x)f(y) \to x^{c}$; Jensen $\to cx + d$.</li><li><b>Termo sobrando:</b> subtraia uma solução particular.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" e "ache todas" sem campo de resposta não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-escada"); e.outerHTML = F.lab("Escada de Cauchy: de f(1) até qualquer racional", "lab-escada"); SIM.olCauchyEscada(document.getElementById("lab-escada"), F);
    e = document.getElementById("lab-variantes"); e.outerHTML = F.lab("Variantes de Cauchy: a troca que leva à equação aditiva", "lab-variantes"); SIM.olCauchyVariantes(document.getElementById("lab-variantes"), F);
  },
});
