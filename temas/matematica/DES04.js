/* Matemática DES04 · Jensen e convexidade (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por varredura numérica (python3 tools/matematica/confere-olim.py):
   P2: f convexa, f(1) = 3, f(5) = 11: f(3) ≤ 7. P3: mín de x² + y² com soma 10: 50. P4: mín de 1/x + 1/y + 1/z com soma 1: 9. P5: máx de √x + √y com soma 8: 4. P7: máx de sen A + sen B com A + B = 60°: 1.
   P9: mín de x³ + y³ com soma 4: 16. P11: f convexa, f(0) = 10, f(6) = 4: f(4) ≤ 6. P12: mín de (x + 1/x)² + (y + 1/y)² com soma 1: 12,5. P14: mín de 2^x + 2^y + 2^z com soma 6: 12. P16: mín de tg A + tg B + tg C no triângulo acutângulo: 3√3 (k = 3).
   Exemplos: máx de √s + √t com soma 18: 6; mín de 1/a + 1/b + 1/c com soma 6: 3/2; (a + b)⁴ ≤ 8(a⁴ + b⁴).
   Demonstrações testadas em massa (amostras aleatórias com semente fixa): identidade t x² + (1 − t) y² − (t x + (1 − t) y)² = t(1 − t)(x − y)²; corda acima da curva para x², 1/x, 2^x, x³ (x ≥ 0), tg (0° a 90°)
   e abaixo para √x, sen (0° a 180°), log; Jensen com pesos para 2 a 6 pontos; soma dos senos no triângulo ≤ 3√3/2; (a + b + c)³ ≤ 9(a³ + b³ + c³); chefão: 1/(1 + x²) ≥ 1 − x/2 e a soma ≥ 3/2.
   Laboratórios (tests/ol/DES04.js): corda × curva em cinco funções, refeitas à parte; soma dos senos em todos os triângulos de ângulos inteiros de uma grade. */
F.registrar("matematica/DES04", {
  retoma: ["DES01", "DES02", "DES03"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("DES04", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Um máximo com função côncava, um mínimo com função convexa e uma demonstração", casos: [
      { nome: "Soma de raízes", gerar: () => ({
        enun: R`<p>Os reais $s, t \ge 0$ cumprem $s + t = 18$. Qual é o maior valor de $\sqrt{s} + \sqrt{t}$?</p>`,
        fig: L(["s + t = 18", "√s + √t máximo = ?", "a raiz é côncava"]),
        passos: [R`<p>(i) <b>A função:</b> $f(u) = \sqrt{u}$, côncava para $u \ge 0$.</p>`,
          R`<p>(ii) <b>Jensen (côncava):</b> a média dos valores não passa do valor na média: $\dfrac{\sqrt s + \sqrt t}{2} \le \sqrt{\dfrac{s + t}{2}} = \sqrt9 = 3$.</p>`,
          R`<p>(iii) <b>Multiplique por $2$:</b> $\sqrt s + \sqrt t \le 6$.</p>`,
          R`<p>(iv) <b>Igualdade:</b> com $s = t = 9$, que é permitido.</p>`],
        resp: R`o máximo é $6$, em $s = t = 9$.` }) },
      { nome: "Soma de inversos", gerar: () => ({
        enun: R`<p>Os positivos $a, b, c$ cumprem $a + b + c = 6$. Qual é o menor valor de $\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}$?</p>`,
        fig: L(["a + b + c = 6", "soma dos inversos mínima = ?", "o inverso é convexo (positivos)"]),
        passos: [R`<p>(i) <b>A função:</b> $f(u) = \dfrac{1}{u}$, convexa para $u \gt 0$.</p>`,
          R`<p>(ii) <b>Jensen (convexa):</b> a média dos valores é pelo menos o valor na média: $\dfrac{f(a) + f(b) + f(c)}{3} \ge f\!\left(\dfrac{a + b + c}{3}\right) = f(2) = \dfrac12$.</p>`,
          R`<p>(iii) <b>Multiplique por $3$:</b> a soma dos inversos é pelo menos $\dfrac32$.</p>`,
          R`<p>(iv) <b>Igualdade:</b> com $a = b = c = 2$.</p>`],
        resp: R`o mínimo é $\dfrac32$, em $a = b = c = 2$.` }) },
      { nome: "Uma desigualdade de grau 4", gerar: () => ({
        enun: R`<p>Prove que $(a + b)^{4} \le 8\,(a^{4} + b^{4})$ para quaisquer reais $a, b$.</p>`,
        fig: M.tabela(["a, b", "(a + b)⁴", "8(a⁴ + b⁴)"], [["2, 2", 256, 256], ["2, 4", 1296, 2176], ["−2, 3", 1, 776]], D, { w: 90 }),
        passos: [R`<p>(i) <b>A função:</b> $f(u) = u^{4}$ é convexa em toda a reta ($f''(u) = 12u^{2} \ge 0$).</p>`,
          R`<p>(ii) <b>Jensen com dois pontos:</b> $\left(\dfrac{a + b}{2}\right)^{4} \le \dfrac{a^{4} + b^{4}}{2}$.</p>`,
          R`<p>(iii) <b>Multiplique por $16$:</b> $(a + b)^{4} \le 8\,(a^{4} + b^{4})$. Igualdade só com $a = b$.</p>`],
        resp: R`$(a + b)^{4} \le 8\,(a^{4} + b^{4})$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Qual destas funções é <b>convexa</b> para $x \gt 0$?</p>`, fig: L(["convexa: a corda fica", "acima da curva (ou sobre ela)"]),
        alts: [R`$f(x) = \sqrt{x}$`, R`$f(x) = \dfrac{1}{x}$`, R`$f(x) = -x^{2}$`, R`$f(x) = 6 - x^{3}$`, R`$f(x) = x - x^{2}$`], certa: "B",
        d1: `Teste o ponto médio de 1 e 3: compare f(2) com a média de f(1) e f(3).`, d2: `Convexa: f(2) tem de ser MENOR ou igual à média.`,
        resp: `B.`, sol: R`<p>Teste com os pontos $1$ e $3$, de ponto médio $2$. (A) $\sqrt2 \approx 1{,}41$ contra média $\approx 1{,}37$: curva acima da corda. (B) $\dfrac12$ contra $\dfrac{1 + 1/3}{2} = \dfrac23$: curva abaixo, como deve ser. (C) $-4$ contra $-5$; (D) $-2$ contra $-8$; (E) $-2$ contra $-3$: nas três, curva acima. Só $\dfrac1x$ passa no teste, e ela é de fato convexa para $x \gt 0$ (a segunda derivada é $\dfrac{2}{x^{3}} \gt 0$).</p>` }),
      P(2, "Físico", { enun: R`<p>Uma função convexa $f$ tem $f(1) = 3$ e $f(5) = 11$. Qual é o maior valor que $f(3)$ pode ter?</p>`, fig: L(["f convexa", "f(1) = 3, f(5) = 11", "f(3) máximo = ?"]), num: 7,
        d1: `3 é o ponto médio de 1 e 5.`, d2: `Convexa: f no ponto médio não passa da média dos valores.`,
        resp: `7.`, sol: R`<p>Como $3$ é o ponto médio de $1$ e $5$, a convexidade dá $f(3) \le \dfrac{f(1) + f(5)}{2} = 7$. O valor $7$ acontece, por exemplo, com a função $f(x) = 2x + 1$ (uma reta é convexa: a corda fica sobre ela).</p>` }),
      P(3, "Físico", { enun: R`<p>Os reais $x$ e $y$ têm soma $10$. Qual é o menor valor de $x^{2} + y^{2}$?</p>`, fig: L(["x + y = 10", "x² + y² mínimo = ?"]), num: 50,
        d1: `f(u) = u² é convexa.`, d2: `(x² + y²)/2 ≥ ((x + y)/2)² = 25.`,
        resp: `50.`, sol: R`<p>Por Jensen com $f(u) = u^{2}$: $\dfrac{x^{2} + y^{2}}{2} \ge \left(\dfrac{x + y}{2}\right)^{2} = 25$, logo $x^{2} + y^{2} \ge 50$, com igualdade em $x = y = 5$.</p>` }),
      P(4, "Físico", { enun: R`<p>Os positivos $x, y, z$ têm soma $1$. Qual é o menor valor de $\dfrac{1}{x} + \dfrac{1}{y} + \dfrac{1}{z}$?</p>`, fig: L(["x + y + z = 1", "soma dos inversos mínima = ?"]), num: 9,
        d1: `f(u) = 1/u é convexa para u positivo.`, d2: `A média dos três inversos é pelo menos f(1/3) = 3.`,
        resp: `9.`, sol: R`<p>Por Jensen com $f(u) = \dfrac1u$: a média dos três inversos é pelo menos $f\!\left(\dfrac13\right) = 3$, logo a soma é pelo menos $9$, com igualdade em $x = y = z = \dfrac13$.</p>` }),
      P(5, "Físico", { enun: R`<p>Os reais $x, y \ge 0$ têm soma $8$. Qual é o maior valor de $\sqrt{x} + \sqrt{y}$?</p>`, fig: L(["x + y = 8", "√x + √y máximo = ?"]), num: 4,
        d1: `A raiz é côncava: Jensen ao contrário.`, d2: `A média das raízes não passa de √4.`,
        resp: `4.`, sol: R`<p>Como a raiz é côncava, $\dfrac{\sqrt x + \sqrt y}{2} \le \sqrt{\dfrac{x + y}{2}} = 2$, logo $\sqrt x + \sqrt y \le 4$, com igualdade em $x = y = 4$.</p>` }),
      P(6, "Físico", { enun: R`<p>Prove, sem derivada, que $f(x) = x^{2}$ é convexa: para quaisquer reais $x, y$ e todo $t$ com $0 \le t \le 1$, $$\big(t\,x + (1 - t)\,y\big)^{2} \le t\,x^{2} + (1 - t)\,y^{2}.$$</p>`, fig: L(["corda: t x² + (1 − t) y²", "curva: (t x + (1 − t) y)²", "corda − curva = ?"]),
        d1: `Calcule a diferença corda − curva e junte os termos.`, d2: `Ela dá t(1 − t)(x − y)².`,
        resp: `demonstração abaixo.`, sol: R`<p>Abrindo o quadrado: $t x^{2} + (1 - t) y^{2} - t^{2}x^{2} - 2t(1 - t)xy - (1 - t)^{2}y^{2} = t(1 - t)x^{2} - 2t(1 - t)xy + t(1 - t)y^{2} = t(1 - t)(x - y)^{2}$. Com $0 \le t \le 1$, os três fatores são não negativos. $\blacksquare$</p>` }),
      P(7, "Físico", { enun: R`<p>Dois ângulos positivos $A$ e $B$ somam $60°$. Qual é o maior valor de $\operatorname{sen} A + \operatorname{sen} B$?</p>`, fig: L(["A + B = 60°", "sen A + sen B máximo = ?"]), num: 1,
        d1: `O seno é côncavo entre 0° e 180°.`, d2: `A média dos senos não passa do seno da média, sen 30°.`,
        resp: `1.`, sol: R`<p>Como o seno é côncavo entre $0°$ e $180°$, $\dfrac{\operatorname{sen} A + \operatorname{sen} B}{2} \le \operatorname{sen}\dfrac{A + B}{2} = \operatorname{sen} 30° = \dfrac12$. Logo a soma é no máximo $1$, com igualdade em $A = B = 30°$.</p>` }),
      P(8, "Físico", { enun: R`<p>A função $f$ é <b>côncava</b> num intervalo. Para quaisquer $x$ e $y$ do intervalo, qual afirmação é verdadeira sempre?</p>`, fig: L(["f côncava", "f no ponto médio × média dos f"]),
        alts: [R`$f\!\left(\dfrac{x + y}{2}\right) \ge \dfrac{f(x) + f(y)}{2}$`, R`$f\!\left(\dfrac{x + y}{2}\right) \le \dfrac{f(x) + f(y)}{2}$`, R`$f(x + y) = f(x) + f(y)$`, R`$f(x) \ge 0$`, R`$f\!\left(\dfrac{x + y}{2}\right) = \dfrac{f(x) + f(y)}{2}$`], certa: "A",
        d1: `Pense na raiz quadrada, com 4 e 16.`, d2: `√10 ≈ 3,16 contra (2 + 4)/2 = 3.`,
        resp: `A.`, sol: R`<p>Côncava quer dizer: a curva fica acima da corda (ou sobre ela), isto é, $f$ no ponto médio é pelo menos a média dos valores. Com a raiz, $4$ e $16$: $\sqrt{10} \approx 3{,}16 \ge 3$. Esse mesmo exemplo derruba (B) e (E); (C) falha porque $\sqrt{20} \ne 6$; e (D) falha para a função côncava $f(x) = -x^{2}$.</p>` }),
      P(9, "Físico", { enun: R`<p>Os positivos $x$ e $y$ têm soma $4$. Qual é o menor valor de $x^{3} + y^{3}$?</p>`, fig: L(["x + y = 4", "x³ + y³ mínimo = ?"]), num: 16,
        d1: `Para u ≥ 0, f(u) = u³ é convexa.`, d2: `A média dos cubos é pelo menos 2³.`,
        resp: `16.`, sol: R`<p>Para $u \ge 0$ o cubo é convexo; por Jensen, $\dfrac{x^{3} + y^{3}}{2} \ge \left(\dfrac{x + y}{2}\right)^{3} = 8$, logo $x^{3} + y^{3} \ge 16$, com igualdade em $x = y = 2$.</p>` }),
      P(10, "Físico", { enun: R`<p>Prove, sem derivada, que para $a, b \ge 0$ vale $\sqrt{\dfrac{a + b}{2}} \ge \dfrac{\sqrt a + \sqrt b}{2}$.</p>`, fig: M.tabela(["a, b", "raiz da média", "média das raízes"], [["9, 9", "3", "3"], ["4, 16", "3,162…", "3"], ["0, 16", "2,828…", "2"]], D, { w: 100 }),
        d1: `Os dois lados são não negativos: compare os quadrados.`, d2: `Sobra a + b ≥ 2√(ab).`,
        resp: `demonstração abaixo.`, sol: R`<p>Os dois lados são não negativos; basta comparar os quadrados: $\dfrac{a + b}{2} \ge \dfrac{a + b + 2\sqrt{ab}}{4}$ equivale a $a + b \ge 2\sqrt{ab}$, isto é, a $(\sqrt a - \sqrt b)^{2} \ge 0$. $\blacksquare$</p>` }),
      P(11, "Máximo", { enun: R`<p>Uma função convexa $f$ tem $f(0) = 10$ e $f(6) = 4$. Qual é o maior valor que $f(4)$ pode ter?</p>`, fig: L(["f convexa", "f(0) = 10, f(6) = 4", "f(4) máximo = ?"]), num: 6,
        d1: `4 não é o ponto médio: escreva 4 = t · 0 + (1 − t) · 6.`, d2: `t = 1/3. Então f(4) ≤ (1/3) · 10 + (2/3) · 4.`,
        resp: `6.`, sol: R`<p>Escreva $4 = \dfrac13 \cdot 0 + \dfrac23 \cdot 6$. Pela convexidade (com pesos $\dfrac13$ e $\dfrac23$), $f(4) \le \dfrac13 \cdot 10 + \dfrac23 \cdot 4 = 6$. O valor $6$ acontece com a reta $f(x) = 10 - x$.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Os positivos $x$ e $y$ têm soma $1$. Qual é o menor valor de $\left(x + \dfrac1x\right)^{2} + \left(y + \dfrac1y\right)^{2}$?</p>`, fig: L(["x + y = 1", "(x + 1/x)² + (y + 1/y)²", "mínimo = ?"]), num: 12.5,
        d1: `A função g(u) = (u + 1/u)² = u² + 2 + 1/u² é soma de funções convexas (para u positivo).`, d2: `Jensen: a soma é pelo menos 2 · g(1/2).`,
        resp: `12,5.`, sol: R`<p>Seja $g(u) = \left(u + \dfrac1u\right)^{2} = u^{2} + 2 + \dfrac{1}{u^{2}}$. Para $u \gt 0$, as parcelas $u^{2}$ e $\dfrac{1}{u^{2}}$ são convexas, e soma de convexas é convexa. Por Jensen, $g(x) + g(y) \ge 2\,g\!\left(\dfrac12\right) = 2 \cdot \left(\dfrac52\right)^{2} = \dfrac{25}{2}$, com igualdade em $x = y = \dfrac12$. (Cuidado com o atalho errado: "$u + \dfrac1u \ge 2$, logo a soma é pelo menos $8$" é verdade, mas o $8$ nunca é atingido, porque pediria $x = y = 1$.)</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) Prove que, em todo triângulo de ângulos $A, B, C$, $$\operatorname{sen} A + \operatorname{sen} B + \operatorname{sen} C \le \frac{3\sqrt3}{2}.$$</p>`, fig: L(["A + B + C = 180°", "sen A + sen B + sen C ≤ 3√3/2"]),
        d1: `Os três ângulos estão entre 0° e 180°, onde o seno é côncavo.`, d2: `A média dos ângulos é sempre 60°.`,
        resp: `demonstração abaixo.`, sol: R`<p>Os ângulos estão no intervalo de $0°$ a $180°$, em que o seno é côncavo. Por Jensen, $\dfrac{\operatorname{sen} A + \operatorname{sen} B + \operatorname{sen} C}{3} \le \operatorname{sen}\dfrac{A + B + C}{3} = \operatorname{sen} 60° = \dfrac{\sqrt3}{2}$. Multiplicando por $3$, sai o pedido, com igualdade só no triângulo equilátero. $\blacksquare$</p>` }),
      P(14, "Máximo", { enun: R`<p>Os reais $x, y, z$ têm soma $6$. Qual é o menor valor de $2^{x} + 2^{y} + 2^{z}$?</p>`, fig: L(["x + y + z = 6", "2ˣ + 2ʸ + 2ᶻ mínimo = ?"]), num: 12,
        d1: `A exponencial é convexa em toda a reta.`, d2: `A média das três potências é pelo menos 2².`,
        resp: `12.`, sol: R`<p>Como a função exponencial $2^{u}$ é convexa, Jensen dá $\dfrac{2^{x} + 2^{y} + 2^{z}}{3} \ge 2^{(x + y + z)/3} = 2^{2} = 4$. A soma é pelo menos $12$, com igualdade em $x = y = z = 2$. (Também sai da desigualdade das médias: $2^{x} + 2^{y} + 2^{z} \ge 3\sqrt[3]{2^{x + y + z}} = 12$.)</p>` }),
      P(15, "Máximo", { enun: R`<p>Prove que $(a + b + c)^{3} \le 9\,(a^{3} + b^{3} + c^{3})$ para $a, b, c \ge 0$.</p>`, fig: M.tabela(["a, b, c", "(a + b + c)³", "9(a³ + b³ + c³)"], [["2, 2, 2", 216, 216], ["1, 2, 3", 216, 324], ["0, 0, 3", 27, 243]], D, { w: 110 }),
        d1: `Divida os dois lados por 27.`, d2: `Vira ((a + b + c)/3)³ ≤ (a³ + b³ + c³)/3: Jensen para o cubo.`,
        resp: `demonstração abaixo.`, sol: R`<p>Para $u \ge 0$, o cubo é convexo. Por Jensen com três pontos, $\left(\dfrac{a + b + c}{3}\right)^{3} \le \dfrac{a^{3} + b^{3} + c^{3}}{3}$. Multiplicando por $27$: $(a + b + c)^{3} \le 9\,(a^{3} + b^{3} + c^{3})$. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>Num triângulo <b>acutângulo</b> de ângulos $A, B, C$, o menor valor de $\operatorname{tg} A + \operatorname{tg} B + \operatorname{tg} C$ é $k\sqrt3$. Quanto vale $k$?</p>`, fig: L(["A, B, C menores que 90°", "tg A + tg B + tg C ≥ k√3", "k = ?"]), num: 3,
        d1: `Entre 0° e 90° a tangente é convexa.`, d2: `A média das tangentes é pelo menos tg 60°.`,
        resp: `3.`, sol: R`<p>Entre $0°$ e $90°$ a tangente é convexa, e os três ângulos de um triângulo acutângulo estão nesse intervalo. Por Jensen, a média das três tangentes é pelo menos $\operatorname{tg} 60° = \sqrt3$; a soma é pelo menos $3\sqrt3$, com igualdade no equilátero. Logo $k = 3$.</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Quando Jensen não serve: a reta tangente",
      enun: R`<p>(Clássico.) Seja $f(x) = \dfrac{1}{1 + x^{2}}$, e sejam $a, b, c$ positivos com $a + b + c = 3$.</p><p>(a) Calcule $f$ em $\dfrac15$, $\dfrac25$, $\dfrac35$ e em $1$, $2$, $3$, e mostre que $f$ <b>não</b> é convexa nem côncava em todo o intervalo de $0$ a $3$ (logo Jensen não se aplica direto).</p><p>(b) Prove que $f(x) \ge 1 - \dfrac{x}{2}$ para todo $x \gt 0$.</p><p>(c) Conclua que $f(a) + f(b) + f(c) \ge \dfrac32$ e diga quando vale a igualdade.</p>`,
      fig: M.tabela(["x", "f(x)"], [["1/5", "25/26"], ["2/5", "25/29"], ["3/5", "25/34"], ["1", "1/2"], ["2", "1/5"], ["3", "1/10"]], D, { w: 70 }),
      dicas: [R`(a) Compare $f$ no ponto do meio com a média dos valores nas pontas, nos dois trios.`, R`(b) Escreva $1 - f(x) = \dfrac{x^{2}}{1 + x^{2}}$ e use $1 + x^{2} \ge 2x$ no denominador.`],
      sol: R`<p>(a) No trio $\dfrac15, \dfrac25, \dfrac35$: a média das pontas é $\dfrac12\left(\dfrac{25}{26} + \dfrac{25}{34}\right) = \dfrac{375}{442} \approx 0{,}848$, e $f\!\left(\dfrac25\right) = \dfrac{25}{29} \approx 0{,}862$ é <b>maior</b>: ali a curva está acima da corda. No trio $1, 2, 3$: a média das pontas é $\dfrac{3}{10}$, e $f(2) = \dfrac15$ é <b>menor</b>: ali a curva está abaixo da corda. Então $f$ não é convexa nem côncava no intervalo todo.</p><p>(b) Para $x \gt 0$, $1 + x^{2} \ge 2x$ (pois $(x - 1)^{2} \ge 0$), logo $1 - f(x) = \dfrac{x^{2}}{1 + x^{2}} \le \dfrac{x^{2}}{2x} = \dfrac{x}{2}$. $\blacksquare$ (A reta $y = 1 - \dfrac x2$ é a tangente ao gráfico de $f$ no ponto $x = 1$, justamente onde se espera a igualdade.)</p><p>(c) Somando o item (b) para $a$, $b$, $c$: $f(a) + f(b) + f(c) \ge 3 - \dfrac{a + b + c}{2} = \dfrac32$. A igualdade pede $(x - 1)^{2} = 0$ em cada parcela: $a = b = c = 1$. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · desigualdades</div><div class="q">A raiz da média ou a média das raízes: qual é maior?</div><p>A resposta é sempre a mesma, quaisquer que sejam os números, e depende só da <b>forma do gráfico</b> da raiz. Essa é a ideia da desigualdade de <b>Jensen</b>: para uma função de gráfico "em cuia" (convexa) ou "em morro" (côncava), comparar a função da média com a média da função.</p></div>${F.chute({ q: "Para os números 4 e 16, qual é maior?", ops: ["a raiz da média: √10 ≈ 3,16", "a média das raízes: (2 + 4)/2 = 3", "são iguais"], certa: 0, exp: "√10 ≈ 3,16 é maior que 3. Para a raiz quadrada isso acontece com quaisquer dois números diferentes: o gráfico dela fica acima de toda corda." })}`),
      F.secao("laboratorio", "Laboratório: corda e curva", R`<p>Escolha a função, mova os dois pontos e o peso. Em quais funções a bolinha amarela nunca fica abaixo da verde? E em qual delas a ordem muda conforme os pontos?</p><div id="lab-convexa"></div>`),
      F.secao("convexa", "Função convexa e função côncava", R`<p>Uma função $f$ é <b>convexa</b> num intervalo se, para quaisquer $x, y$ do intervalo e todo peso $t$ entre $0$ e $1$:</p>
        ${F.formula(R`f\big(t\,x + (1 - t)\,y\big) \;\le\; t\,f(x) + (1 - t)\,f(y)`, "convexa: a curva fica abaixo da corda (ou sobre ela). Côncava: o sinal invertido")}
        <p>$f$ é <b>côncava</b> quando $-f$ é convexa. Uma reta é as duas coisas ao mesmo tempo.</p>
        <table class="tb"><tr><th>função</th><th>onde</th><th>forma</th></tr><tr><td>x², x⁴</td><td>toda a reta</td><td>convexa</td></tr><tr><td>x³</td><td>x ≥ 0</td><td>convexa</td></tr><tr><td>1/x, 1/x²</td><td>x &gt; 0</td><td>convexa</td></tr><tr><td>2ˣ (exponencial)</td><td>toda a reta</td><td>convexa</td></tr><tr><td>tg x</td><td>de 0° a 90°</td><td>convexa</td></tr><tr><td>√x</td><td>x ≥ 0</td><td>côncava</td></tr><tr><td>logaritmo (base maior que 1)</td><td>x &gt; 0</td><td>côncava</td></tr><tr><td>sen x</td><td>de 0° a 180°</td><td>côncava</td></tr></table>
        <p>As linhas da tabela saem do critério do cálculo, que este tema <b>usa sem demonstrar</b>: se a segunda derivada é $\ge 0$ no intervalo, a função é convexa ali; se é $\le 0$, é côncava. Duas delas dá para conferir à mão:</p>
        ${F.demo("Com números primeiro: o quadrado", R`<p>Para $2$ e $8$, com peso $\dfrac12$: na curva, $5^{2} = 25$; na corda, $\dfrac{4 + 64}{2} = 34$. A diferença, $9$, é $\dfrac12 \cdot \dfrac12 \cdot (8 - 2)^{2}$. Em geral (problema 6):</p>$$t\,x^{2} + (1 - t)\,y^{2} - \big(t\,x + (1 - t)\,y\big)^{2} = t\,(1 - t)\,(x - y)^{2} \ge 0. \;\blacksquare$$`)}
        ${F.demo("O inverso, no ponto médio", R`<p>Para $x, y \gt 0$: $\dfrac{2}{x + y} \le \dfrac12\left(\dfrac1x + \dfrac1y\right) = \dfrac{x + y}{2xy}$ equivale a $4xy \le (x + y)^{2}$, isto é, a $(x - y)^{2} \ge 0$. $\blacksquare$ (Aqui foi conferido só o peso $\dfrac12$; para os outros pesos, vale o critério da segunda derivada.)</p>`)}`),
      F.secao("jensen", "A desigualdade de Jensen", R`<p>Se $f$ é <b>convexa</b> num intervalo, $x_1, \dots, x_n$ estão nele e os pesos $w_1, \dots, w_n$ são não negativos de soma $1$:</p>
        ${F.formula(R`f(w_1 x_1 + w_2 x_2 + \dots + w_n x_n) \;\le\; w_1 f(x_1) + w_2 f(x_2) + \dots + w_n f(x_n)`, "Jensen; para f côncava, o sinal inverte")}
        ${F.formula(R`f\!\left(\frac{x_1 + x_2 + \dots + x_n}{n}\right) \;\le\; \frac{f(x_1) + f(x_2) + \dots + f(x_n)}{n}`, "pesos iguais: a função da média não passa da média da função (convexa)")}
        ${F.demo("Em geral: indução no número de pontos", R`<p>Para $n = 2$ é a definição de convexa. Suponha que vale para $n - 1$ pontos. Se $w_n = 1$, não há o que provar. Senão, ponha $s = 1 - w_n \gt 0$ e $m = \dfrac{w_1}{s}x_1 + \dots + \dfrac{w_{n-1}}{s}x_{n-1}$, que é uma média (os pesos $\dfrac{w_i}{s}$ somam $1$) e por isso está no intervalo. Então</p>$$f\Big(\sum w_i x_i\Big) = f\big(s\,m + w_n x_n\big) \le s\,f(m) + w_n f(x_n) \le s \sum_{i \lt n} \frac{w_i}{s} f(x_i) + w_n f(x_n) = \sum w_i f(x_i).$$<p>A primeira desigualdade é a definição (dois pontos); a segunda é a hipótese de indução aplicada a $m$. $\blacksquare$</p>`)}
        ${F.caixa("ideia", R`<p>Se a função é <b>estritamente</b> convexa (a curva só toca a corda nas pontas, como $x^{2}$, $\dfrac1x$, $2^{x}$) e os pesos são todos positivos, a igualdade em Jensen só acontece com $x_1 = x_2 = \dots = x_n$.</p>`, "Quando vale a igualdade")}`),
      F.secao("uso", "Como usar", R`<div id="lab-senos"></div>
        <p><b>1. Soma fixa.</b> Se $x_1 + \dots + x_n$ é constante, Jensen dá o <b>mínimo</b> de $f(x_1) + \dots + f(x_n)$ quando $f$ é convexa, e o <b>máximo</b> quando $f$ é côncava; nos dois casos, no ponto em que todos são iguais.</p>
        <p><b>2. Conferir o intervalo.</b> A forma tem de valer em todo o intervalo em que as variáveis podem andar: seno, só até $180°$; cubo, só para não negativos.</p>
        <p><b>3. As médias são casos de Jensen.</b> Com $f(u) = u^{2}$: MQ ≥ MA. Com o logaritmo (côncavo): o logaritmo da média aritmética é pelo menos a média dos logaritmos, que é o logaritmo da média geométrica; daí MA ≥ MG (tema ${F.ret("matematica/DES01")}).</p>
        ${F.caixa("pegadinha", R`<p><b>Jensen dá um lado só.</b> Com $x + y = 10$ e $x, y \ge 0$, ele diz que $x^{2} + y^{2} \ge 50$. O máximo ($100$) não vem de Jensen: fica na ponta, em $(10, 0)$.</p><p><b>Fora do intervalo, não vale.</b> O cubo com $-2$ e $0$: no ponto médio, $(-1)^{3} = -1$; a média dos valores é $-4$. A "convexa" ficou acima da corda, porque para negativos o cubo é côncavo.</p><p><b>Função sem forma definida.</b> $\dfrac{1}{1 + x^{2}}$ muda de côncava para convexa no caminho (chefão): Jensen não se aplica, e é preciso outra ideia.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Olhe a soma que o problema pede e pergunte: é a <b>mesma função</b> aplicada a cada variável? Se for ($\sum \sqrt{x_i}$, $\sum \dfrac{1}{x_i}$, $\sum \operatorname{sen} A_i$) e a soma das variáveis for conhecida, desenhe o gráfico da função. A forma dele já diz se o ponto "todos iguais" é o maior ou o menor.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, Jensen aparece (1) em somas da mesma função com a soma das variáveis fixa; (2) em desigualdades com os ângulos de um triângulo (seno, cosseno e tangente, sempre conferindo o intervalo); (3) depois de uma normalização, como "pode-se supor $a + b + c = 1$"; (4) trocado pela técnica da reta tangente quando a função não é convexa no intervalo todo.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Em probabilidade, Jensen se escreve $f(\mathrm{E}[X]) \le \mathrm{E}[f(X)]$ para $f$ convexa: a função do valor esperado não passa do valor esperado da função. Com $f(u) = u^{2}$ isso diz que $\mathrm{E}[X^{2}] - \mathrm{E}[X]^{2} \ge 0$: a variância nunca é negativa.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Convexa:</b> $f(t x + (1 - t) y) \le t f(x) + (1 - t) f(y)$; curva abaixo da corda. <b>Côncava:</b> o contrário.</li><li><b>Critério (do cálculo):</b> segunda derivada $\ge 0$ dá convexa; $\le 0$ dá côncava.</li><li><b>Jensen:</b> para convexa, $f(\text{média}) \le \text{média dos } f$, com pesos quaisquer de soma $1$; para côncava, inverte.</li><li><b>Soma fixa:</b> convexa dá mínimo em "todos iguais"; côncava dá máximo.</li><li><b>Cuidado:</b> conferir o intervalo; Jensen dá um lado só.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-convexa"); e.outerHTML = F.lab("Corda e curva: a função no ponto médio contra a média da função", "lab-convexa"); SIM.olConvexa(document.getElementById("lab-convexa"), F);
    e = document.getElementById("lab-senos"); e.outerHTML = F.lab("Triângulo: a soma dos senos dos três ângulos", "lab-senos"); SIM.olTriSenos(document.getElementById("lab-senos"), F);
  },
});
