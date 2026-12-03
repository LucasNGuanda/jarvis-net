/* Matemática DES02 · Cauchy-Schwarz (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por varredura numérica e por conta exata (python3 tools/matematica/confere-olim.py):
   P1: máx de 3x + 4y com x² + y² = 25: 25. P2: mín de x² + y² com x + 2y = 10: 20. P3: mín de x² + y² + z² com soma 6: 12. P5: máx de x + 2y + 3z com x² + y² + z² = 14: 14.
   P7: mín de 1/x + 4/y com x + y = 1: 9. P9: mín de x² + y² + z² com x + 2y + 2z = 18: 36. P11: máx de 3√x + 4√y com x + y = 4: 10. P12: mín de 1/x + 4/y + 9/z com soma 9: 4.
   P14: máx de x + 2y com x² + 4y² = 18: 6. P16: maior z com x + y + z = 5 e x² + y² + z² = 11: 3.
   Exemplos: máx de 2a + 3b com a² + b² = 52: 26; mín de 4/s + 9/t com s + t = 5: 5; a² + b² + c² ≥ ab + bc + ca. Tabela: (4,1),(2,3): 221 = 121 + 100; (1,2),(3,6): 225 = 225 + 0; (2,−1),(1,2): 25 = 0 + 25.
   Demonstrações testadas em massa (amostras aleatórias com semente fixa): Cauchy-Schwarz para 2 a 6 números reais; identidade de Lagrange; forma de Engel; (a+b+c)² ≤ 3(a²+b²+c²); a²/b + b²/c + c²/a ≥ a + b + c;
   desigualdade triangular; a/(b+2c) + b/(c+2a) + c/(a+2b) ≥ 1; chefão: as duas somas cíclicas são iguais e valem pelo menos 1/2 (203/360 para 1/2, 1/3, 1/6).
   Laboratórios (tests/ol/DES02.js): identidade refeita à parte em todos os vetores inteiros de uma grade; ponto sobre a reta e piso c²/(a² + b²). */
F.registrar("matematica/DES02", {
  retoma: ["DES01", "GAAL", "MB05"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("DES02", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Um máximo, um mínimo com frações e uma demonstração", casos: [
      { nome: "Soma de quadrados fixa, expressão linear máxima", gerar: () => ({
        enun: R`<p>Os reais $a$ e $b$ cumprem $a^{2} + b^{2} = 52$. Qual é o maior valor de $2a + 3b$?</p>`,
        fig: L(["vetores: (2, 3) e (a, b)", "2² + 3² = 4 + 9", "a² + b² = 52"]),
        passos: [R`<p>(i) <b>Reconheça o produto escalar:</b> $2a + 3b$ é o produto escalar de $(2, 3)$ com $(a, b)$.</p>`,
          R`<p>(ii) <b>Cauchy-Schwarz:</b> $(2a + 3b)^{2} \le (2^{2} + 3^{2})(a^{2} + b^{2}) = (4 + 9) \cdot 52 = 676$.</p>`,
          R`<p>(iii) <b>Tire a raiz:</b> $2a + 3b \le 26$.</p>`,
          R`<p>(iv) <b>A igualdade acontece?</b> Precisa de $(a, b) = k \cdot (2, 3)$: então $4k^{2} + 9k^{2} = 52$, $k = 2$ (o positivo, para o máximo), $(a, b) = (4, 6)$. Confere: $16 + 36 = 52$ e $8 + 18 = 26$.</p>`],
        resp: R`o máximo é $26$, em $(a, b) = (4, 6)$.` }) },
      { nome: "Soma de frações mínima (forma de Engel)", gerar: () => ({
        enun: R`<p>Os positivos $s$ e $t$ cumprem $s + t = 5$. Qual é o menor valor de $\dfrac{4}{s} + \dfrac{9}{t}$?</p>`,
        fig: L(["4/s + 9/t", "4 = 2² e 9 = 3²", "s + t = 5"]),
        passos: [R`<p>(i) <b>Numeradores como quadrados:</b> $\dfrac{2^{2}}{s} + \dfrac{3^{2}}{t}$.</p>`,
          R`<p>(ii) <b>Forma de Engel:</b> $\dfrac{2^{2}}{s} + \dfrac{3^{2}}{t} \ge \dfrac{(2 + 3)^{2}}{s + t} = \dfrac{25}{5} = 5$.</p>`,
          R`<p>(iii) <b>Igualdade:</b> precisa de $\dfrac{2}{s} = \dfrac{3}{t}$; com $s + t = 5$, dá $s = 2$ e $t = 3$. Confere: $\dfrac42 + \dfrac93 = 5$.</p>`],
        resp: R`o mínimo é $5$, em $s = 2$ e $t = 3$.` }) },
      { nome: "Uma desigualdade com três letras", gerar: () => ({
        enun: R`<p>Prove que $a^{2} + b^{2} + c^{2} \ge ab + bc + ca$ para quaisquer reais $a, b, c$.</p>`,
        fig: L(["vetores: (a, b, c) e (b, c, a)", "mesmos números, outra ordem"]),
        passos: [R`<p>(i) <b>Escolha os vetores:</b> $u = (a, b, c)$ e $v = (b, c, a)$. O produto escalar é $ab + bc + ca$.</p>`,
          R`<p>(ii) <b>Os dois têm a mesma soma de quadrados:</b> $a^{2} + b^{2} + c^{2}$.</p>`,
          R`<p>(iii) <b>Cauchy-Schwarz:</b> $(ab + bc + ca)^{2} \le (a^{2} + b^{2} + c^{2})^{2}$. Tirando a raiz: $|ab + bc + ca| \le a^{2} + b^{2} + c^{2}$, e um número nunca passa do seu módulo.</p>`],
        resp: R`$a^{2} + b^{2} + c^{2} \ge ab + bc + ca$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Os reais $x$ e $y$ cumprem $x^{2} + y^{2} = 25$. Qual é o maior valor de $3x + 4y$?</p>`, fig: L(["x² + y² = 25", "3x + 4y máximo = ?"]), num: 25,
        d1: `3x + 4y é o produto escalar de (3, 4) com (x, y).`, d2: `(3x + 4y)² ≤ (9 + 16) · 25.`,
        resp: `25.`, sol: R`<p>Por Cauchy-Schwarz, $(3x + 4y)^{2} \le (3^{2} + 4^{2})(x^{2} + y^{2}) = 25 \cdot 25$, logo $3x + 4y \le 25$. A igualdade pede $(x, y)$ proporcional a $(3, 4)$: o ponto $(3, 4)$ serve, pois $9 + 16 = 25$ e $9 + 16 = 25$. O máximo é $25$.</p>` }),
      P(2, "Físico", { enun: R`<p>Os reais $x$ e $y$ cumprem $x + 2y = 10$. Qual é o menor valor de $x^{2} + y^{2}$?</p>`, fig: L(["x + 2y = 10", "x² + y² mínimo = ?"]), num: 20,
        d1: `Agora o lado linear é o fixo: use a desigualdade no outro sentido.`, d2: `(x + 2y)² ≤ (1 + 4)(x² + y²).`,
        resp: `20.`, sol: R`<p>Por Cauchy-Schwarz, $100 = (x + 2y)^{2} \le (1^{2} + 2^{2})(x^{2} + y^{2})$, logo $x^{2} + y^{2} \ge 20$. Igualdade com $(x, y)$ proporcional a $(1, 2)$: $(2, 4)$, que cumpre $2 + 8 = 10$. O mínimo é $20$.</p>` }),
      P(3, "Físico", { enun: R`<p>Três reais têm soma $6$. Qual é o menor valor possível da soma dos seus quadrados?</p>`, fig: L(["x + y + z = 6", "x² + y² + z² mínimo = ?"]), num: 12,
        d1: `A soma x + y + z é o produto escalar de (x, y, z) com (1, 1, 1).`, d2: `36 ≤ 3 · (x² + y² + z²).`,
        resp: `12.`, sol: R`<p>Com os vetores $(x, y, z)$ e $(1, 1, 1)$: $36 = (x + y + z)^{2} \le 3\,(x^{2} + y^{2} + z^{2})$, logo a soma dos quadrados é pelo menos $12$, com igualdade em $x = y = z = 2$.</p>` }),
      P(4, "Físico", { enun: R`<p>Para dois vetores não nulos $u$ e $v$, quando vale a <b>igualdade</b> $(u \cdot v)^{2} = |u|^{2}\,|v|^{2}$?</p>`, fig: L(["(u · v)² = |u|² |v|²", "quando?"]),
        alts: [`Quando os dois vetores têm o mesmo comprimento.`, `Quando os dois vetores são perpendiculares.`, `Quando todas as coordenadas são positivas.`, `Quando um vetor é múltiplo do outro.`, `Nunca: o lado direito é sempre maior.`], certa: "D",
        d1: `No plano, a sobra é (ad − bc)².`, d2: `ad = bc quer dizer que (a, b) e (c, d) são proporcionais.`,
        resp: `D.`, sol: R`<p>No plano, $|u|^{2}|v|^{2} - (u \cdot v)^{2} = (ad - bc)^{2}$, que é zero só com os vetores proporcionais; em geral, a prova pelo discriminante dá o mesmo. Contraexemplos das outras: $(1, 0)$ e $(0, 1)$ têm o mesmo comprimento e são perpendiculares, com $0 \lt 1$; $(1, 2)$ e $(2, 1)$ têm coordenadas positivas, com $16 \lt 25$; e $(1, 2)$ com $(3, 6)$ dá $225 = 225$.</p>` }),
      P(5, "Físico", { enun: R`<p>Os reais $x, y, z$ cumprem $x^{2} + y^{2} + z^{2} = 14$. Qual é o maior valor de $x + 2y + 3z$?</p>`, fig: L(["x² + y² + z² = 14", "x + 2y + 3z máximo = ?"]), num: 14,
        d1: `Vetores (1, 2, 3) e (x, y, z).`, d2: `1 + 4 + 9 = 14.`,
        resp: `14.`, sol: R`<p>Por Cauchy-Schwarz, $(x + 2y + 3z)^{2} \le (1 + 4 + 9) \cdot 14 = 14^{2}$, logo $x + 2y + 3z \le 14$, com igualdade em $(x, y, z) = (1, 2, 3)$.</p>` }),
      P(6, "Físico", { enun: R`<p>Prove que $(a + b + c)^{2} \le 3\,(a^{2} + b^{2} + c^{2})$ para quaisquer reais $a, b, c$. Quando vale a igualdade?</p>`, fig: M.tabela(["a, b, c", "(a + b + c)²", "3(a² + b² + c²)"], [["2, 2, 2", 36, 36], ["1, 2, 3", 36, 42], ["5, −1, 0", 16, 78]], D, { w: 100 }),
        d1: `De onde pode vir o 3? De 1² + 1² + 1².`, d2: `Vetores (a, b, c) e (1, 1, 1).`,
        resp: `demonstração abaixo.`, sol: R`<p>Aplique Cauchy-Schwarz a $(a, b, c)$ e $(1, 1, 1)$: $(a \cdot 1 + b \cdot 1 + c \cdot 1)^{2} \le (a^{2} + b^{2} + c^{2})(1 + 1 + 1)$. Igualdade quando $(a, b, c)$ é múltiplo de $(1, 1, 1)$, isto é, $a = b = c$. $\blacksquare$</p>` }),
      P(7, "Físico", { enun: R`<p>Os positivos $x$ e $y$ cumprem $x + y = 1$. Qual é o menor valor de $\dfrac{1}{x} + \dfrac{4}{y}$?</p>`, fig: L(["x + y = 1", "1/x + 4/y mínimo = ?"]), num: 9,
        d1: `Numeradores como quadrados: 1² e 2².`, d2: `Forma de Engel: a soma é pelo menos (1 + 2)² ÷ (x + y).`,
        resp: `9.`, sol: R`<p>Pela forma de Engel, $\dfrac{1^{2}}{x} + \dfrac{2^{2}}{y} \ge \dfrac{(1 + 2)^{2}}{x + y} = 9$. Igualdade com $\dfrac1x = \dfrac2y$, isto é, $x = \dfrac13$ e $y = \dfrac23$: de fato $3 + 6 = 9$.</p>` }),
      P(8, "Físico", { enun: R`<p>Para provar $(a + b)^{2} \le 2\,(a^{2} + b^{2})$ com Cauchy-Schwarz, a que par de vetores se aplica a desigualdade?</p>`, fig: L(["(a + b)² ≤ 2(a² + b²)", "que vetores?"]),
        alts: [`(a, b) e (a, b)`, `(a, b) e (1, 1)`, `(a, a) e (b, b)`, `(a, 1) e (b, 1)`, `(a, −b) e (1, 1)`], certa: "B",
        d1: `O produto escalar tem de ser a + b.`, d2: `E o 2 tem de ser a soma de quadrados de um dos vetores.`,
        resp: `B.`, sol: R`<p>Com $(a, b)$ e $(1, 1)$: o produto escalar é $a + b$ e as somas de quadrados são $a^{2} + b^{2}$ e $2$. As outras dão desigualdades verdadeiras, mas diferentes: (A) $(a^{2} + b^{2})^{2} \le (a^{2} + b^{2})^{2}$; (C) $4a^{2}b^{2} \le 4a^{2}b^{2}$; (D) $(ab + 1)^{2} \le (a^{2} + 1)(b^{2} + 1)$; (E) $(a - b)^{2} \le 2(a^{2} + b^{2})$.</p>` }),
      P(9, "Físico", { enun: R`<p>Os reais $x, y, z$ cumprem $x + 2y + 2z = 18$. Qual é o menor valor de $x^{2} + y^{2} + z^{2}$?</p>`, fig: L(["x + 2y + 2z = 18", "x² + y² + z² mínimo = ?"]), num: 36,
        d1: `Vetores (1, 2, 2) e (x, y, z).`, d2: `18² ≤ 9 · (x² + y² + z²).`,
        resp: `36.`, sol: R`<p>Por Cauchy-Schwarz, $324 = (x + 2y + 2z)^{2} \le (1 + 4 + 4)(x^{2} + y^{2} + z^{2})$, logo a soma dos quadrados é pelo menos $36$. Igualdade em $(x, y, z) = 2 \cdot (1, 2, 2) = (2, 4, 4)$: $2 + 8 + 8 = 18$ e $4 + 16 + 16 = 36$.</p>` }),
      P(10, "Físico", { enun: R`<p>Prove que $\dfrac{a^{2}}{b} + \dfrac{b^{2}}{c} + \dfrac{c^{2}}{a} \ge a + b + c$ para $a, b, c$ positivos.</p>`, fig: M.tabela(["a, b, c", "lado esquerdo", "a + b + c"], [["2, 2, 2", "6", 6], ["1, 2, 4", "17,5", 7], ["2, 1, 2", "6,5", 5]], D, { w: 100 }),
        d1: `Numeradores já são quadrados.`, d2: `Forma de Engel: a soma é pelo menos (a + b + c)² ÷ (b + c + a).`,
        resp: `demonstração abaixo.`, sol: R`<p>Pela forma de Engel, $\dfrac{a^{2}}{b} + \dfrac{b^{2}}{c} + \dfrac{c^{2}}{a} \ge \dfrac{(a + b + c)^{2}}{b + c + a} = a + b + c$. $\blacksquare$ (Igualdade com $\dfrac ab = \dfrac bc = \dfrac ca$, isto é, $a = b = c$.)</p>` }),
      P(11, "Máximo", { enun: R`<p>Os reais $x, y \ge 0$ cumprem $x + y = 4$. Qual é o maior valor de $3\sqrt{x} + 4\sqrt{y}$?</p>`, fig: L(["x + y = 4", "3√x + 4√y máximo = ?"]), num: 10,
        d1: `Vetores (3, 4) e (√x, √y).`, d2: `A soma de quadrados do segundo vetor é x + y.`,
        resp: `10.`, sol: R`<p>Por Cauchy-Schwarz, $(3\sqrt x + 4\sqrt y)^{2} \le (9 + 16)(x + y) = 100$, logo a expressão vale no máximo $10$. Igualdade com $(\sqrt x, \sqrt y) = k\,(3, 4)$: $25k^{2} = 4$, $k = \dfrac25$, $x = \dfrac{36}{25}$ e $y = \dfrac{64}{25}$. Confere: $3 \cdot \dfrac65 + 4 \cdot \dfrac85 = 10$.</p>` }),
      P(12, "Máximo", { enun: R`<p>Os positivos $x, y, z$ cumprem $x + y + z = 9$. Qual é o menor valor de $\dfrac{1}{x} + \dfrac{4}{y} + \dfrac{9}{z}$?</p>`, fig: L(["x + y + z = 9", "1/x + 4/y + 9/z mínimo = ?"]), num: 4,
        d1: `Numeradores: 1², 2², 3².`, d2: `Forma de Engel: pelo menos (1 + 2 + 3)² ÷ 9. Ache o ponto de igualdade.`,
        resp: `4.`, sol: R`<p>Pela forma de Engel, a soma é pelo menos $\dfrac{(1 + 2 + 3)^{2}}{x + y + z} = \dfrac{36}{9} = 4$. Igualdade com $\dfrac1x = \dfrac2y = \dfrac3z$: $x = \dfrac32$, $y = 3$, $z = \dfrac92$, de soma $9$. Confere: $\dfrac23 + \dfrac43 + 2 = 4$.</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) Prove que, para quaisquer reais $a, b, c, d$, $$\sqrt{a^{2} + b^{2}} + \sqrt{c^{2} + d^{2}} \ge \sqrt{(a + c)^{2} + (b + d)^{2}}.$$ (É a desigualdade triangular para os vetores $(a, b)$ e $(c, d)$.)</p>`, fig: L(["|u| + |v| ≥ |u + v|", "u = (a, b), v = (c, d)"]),
        d1: `Os dois lados são não negativos: compare os quadrados.`, d2: `O quadrado do lado esquerdo tem o termo 2√((a² + b²)(c² + d²)). Cauchy-Schwarz o compara com 2(ac + bd).`,
        resp: `demonstração abaixo.`, sol: R`<p>O quadrado do lado esquerdo é $a^{2} + b^{2} + c^{2} + d^{2} + 2\sqrt{(a^{2} + b^{2})(c^{2} + d^{2})}$. Por Cauchy-Schwarz, $\sqrt{(a^{2} + b^{2})(c^{2} + d^{2})} \ge |ac + bd| \ge ac + bd$. Então o quadrado do lado esquerdo é pelo menos $a^{2} + b^{2} + c^{2} + d^{2} + 2ac + 2bd = (a + c)^{2} + (b + d)^{2}$, o quadrado do lado direito. Como os dois lados são não negativos, vale a desigualdade entre eles. $\blacksquare$</p>` }),
      P(14, "Máximo", { enun: R`<p>Os reais $x$ e $y$ cumprem $x^{2} + 4y^{2} = 18$. Qual é o maior valor de $x + 2y$?</p>`, fig: L(["x² + 4y² = 18", "x + 2y máximo = ?"]), num: 6,
        d1: `4y² = (2y)². Que vetor tem soma de quadrados x² + 4y²?`, d2: `Vetores (x, 2y) e (1, 1).`,
        resp: `6.`, sol: R`<p>Com os vetores $(x, 2y)$ e $(1, 1)$: $(x + 2y)^{2} \le (x^{2} + 4y^{2})(1 + 1) = 36$, logo $x + 2y \le 6$. Igualdade com $x = 2y$: $2x^{2} = 18$, $x = 3$, $y = \dfrac32$.</p>` }),
      P(15, "Máximo", { enun: R`<p>Prove que, para $a, b, c$ positivos, $$\frac{a}{b + 2c} + \frac{b}{c + 2a} + \frac{c}{a + 2b} \ge 1.$$</p>`, fig: M.tabela(["a, b, c", "lado esquerdo"], [["1, 1, 1", "1"], ["1, 2, 3", "1,125"], ["4, 1, 1", "1,6111…"]], D, { w: 100 }),
        d1: `Os numeradores não são quadrados. Multiplique em cima e embaixo: a/(b + 2c) = a²/(ab + 2ac).`, d2: `Depois da forma de Engel sobra provar (a + b + c)² ≥ 3(ab + bc + ca).`,
        resp: `demonstração abaixo.`, sol: R`<p>Escreva cada fração com numerador quadrado: $\dfrac{a^{2}}{ab + 2ac} + \dfrac{b^{2}}{bc + 2ab} + \dfrac{c^{2}}{ca + 2bc}$. A soma dos denominadores é $3(ab + bc + ca)$. Pela forma de Engel, a soma é pelo menos $\dfrac{(a + b + c)^{2}}{3(ab + bc + ca)}$. Falta ver que isso é pelo menos $1$: $(a + b + c)^{2} - 3(ab + bc + ca) = a^{2} + b^{2} + c^{2} - ab - bc - ca \ge 0$, que é o terceiro exemplo deste tema. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>Os reais $x, y, z$ cumprem $x + y + z = 5$ e $x^{2} + y^{2} + z^{2} = 11$. Qual é o maior valor possível de $z$?</p>`, fig: L(["x + y + z = 5", "x² + y² + z² = 11", "z máximo = ?"]), num: 3,
        d1: `Isole z: x + y = 5 − z e x² + y² = 11 − z².`, d2: `(x + y)² ≤ 2(x² + y²) vira uma inequação do 2º grau em z.`,
        resp: `3.`, sol: R`<p>De $x + y = 5 - z$ e $x^{2} + y^{2} = 11 - z^{2}$, a desigualdade $(x + y)^{2} \le 2(x^{2} + y^{2})$ dá $(5 - z)^{2} \le 2(11 - z^{2})$, isto é, $3z^{2} - 10z + 3 \le 0$, ou $(3z - 1)(z - 3) \le 0$. Logo $\dfrac13 \le z \le 3$. O valor $z = 3$ acontece com $x = y = 1$: $1 + 1 + 3 = 5$ e $1 + 1 + 9 = 11$. O máximo é $3$.</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Uma soma em roda",
      enun: R`<p>(Clássico.) Os números positivos $a_1, a_2, \dots, a_n$ têm soma $1$, e põe-se $a_{n+1} = a_1$ (os números estão em roda).</p><p>(a) Prove que $\displaystyle\sum_{i=1}^{n} \frac{a_i^{2}}{a_i + a_{i+1}} \ge \frac12$.</p><p>(b) Prove que $\displaystyle\sum_{i=1}^{n} \frac{a_{i+1}^{2}}{a_i + a_{i+1}}$ tem exatamente o mesmo valor da soma do item (a).</p><p>(c) Conclua que $\displaystyle\sum_{i=1}^{n} \frac{a_i^{2} + a_{i+1}^{2}}{a_i + a_{i+1}} \ge 1$ e diga quando vale a igualdade.</p>`,
      fig: M.tabela(["a₁, a₂, a₃", "soma do item (a)"], [["1/3, 1/3, 1/3", "1/2"], ["1/2, 1/3, 1/6", "203/360"]], D, { w: 120 }),
      dicas: [R`(a) Forma de Engel. Quanto vale a soma de todos os denominadores?`, R`(b) Subtraia as duas somas, termo a termo: $\dfrac{a_i^{2} - a_{i+1}^{2}}{a_i + a_{i+1}}$ simplifica.`],
      sol: R`<p>(a) Pela forma de Engel, a soma é pelo menos $\dfrac{(a_1 + \dots + a_n)^{2}}{\sum (a_i + a_{i+1})}$. Na soma dos denominadores, cada número aparece duas vezes (uma como $a_i$, outra como $a_{i+1}$), então ela vale $2$. A soma é pelo menos $\dfrac{1}{2}$. $\blacksquare$</p><p>(b) A diferença entre as duas somas é $\displaystyle\sum \frac{a_i^{2} - a_{i+1}^{2}}{a_i + a_{i+1}} = \sum (a_i - a_{i+1})$, e esta última soma, dando a volta na roda, é $a_1 - a_{n+1} = 0$. $\blacksquare$</p><p>(c) A soma pedida é a do item (a) mais a do item (b), isto é, duas vezes a do item (a): pelo menos $1$. Para a igualdade, use $x^{2} + y^{2} \ge \dfrac{(x + y)^{2}}{2}$ em cada termo: $\dfrac{a_i^{2} + a_{i+1}^{2}}{a_i + a_{i+1}} \ge \dfrac{a_i + a_{i+1}}{2}$, com igualdade só se $a_i = a_{i+1}$. Somando, o lado direito dá $1$; então a soma vale $1$ só quando cada termo está na igualdade, isto é, quando todos os números são iguais a $\dfrac1n$. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · desigualdades</div><div class="q">Se x² + y² = 25, até onde 3x + 4y pode chegar?</div><p>Sem cálculo e sem trigonometria, a resposta sai em uma linha de uma desigualdade que compara um produto escalar com os tamanhos dos dois vetores: <b>Cauchy-Schwarz</b>. Em olimpíada, ela é a ferramenta dos problemas com somas de quadrados e com somas de frações.</p></div>${F.chute({ q: "Os reais x e y cumprem x² + y² = 1. O maior valor de x + y é…", ops: ["1", "√2 ≈ 1,41", "2", "não há maior valor"], certa: 1, exp: "Com x = y = √2/2 a soma dá √2. E não passa disso: (x + y)² ≤ (1 + 1)(x² + y²) = 2." })}`),
      F.secao("laboratorio", "Laboratório: dois vetores", R`<p>Mexa nas coordenadas dos dois vetores e tente fazer $(ac + bd)^{2}$ passar de $(a^{2} + b^{2})(c^{2} + d^{2})$. Depois tente fazer a sobra dar zero.</p><div id="lab-cauchy"></div>`),
      F.secao("enunciado", "A desigualdade", R`<p>Para quaisquer reais $a_1, \dots, a_n$ e $b_1, \dots, b_n$ (positivos, negativos ou zero):</p>
        ${F.formula(R`(a_1 b_1 + a_2 b_2 + \dots + a_n b_n)^{2} \;\le\; (a_1^{2} + a_2^{2} + \dots + a_n^{2})\,(b_1^{2} + b_2^{2} + \dots + b_n^{2})`, "Cauchy-Schwarz; igualdade só quando uma lista é múltipla da outra")}
        <p>Na linguagem dos vetores (tema ${F.ret("matematica/GAAL")}): $(u \cdot v)^{2} \le |u|^{2}\,|v|^{2}$, ou $|u \cdot v| \le |u|\,|v|$.</p>
        <table class="tb"><tr><th>u</th><th>v</th><th>|u|² · |v|²</th><th>(u · v)²</th><th>sobra</th></tr><tr><td>(4, 1)</td><td>(2, 3)</td><td>17 · 13 = 221</td><td>11² = 121</td><td>100</td></tr><tr><td>(1, 2)</td><td>(3, 6)</td><td>5 · 45 = 225</td><td>15² = 225</td><td>0</td></tr><tr><td>(2, −1)</td><td>(1, 2)</td><td>5 · 5 = 25</td><td>0² = 0</td><td>25</td></tr></table>
        ${F.demo("Com números primeiro: dois pares", R`<p>Para $(4, 1)$ e $(2, 3)$: $221 = 121 + 100$, e $100 = (4 \cdot 3 - 1 \cdot 2)^{2}$. Não é coincidência. Abrindo os parênteses dos dois lados, confere-se a identidade</p>$$(a^{2} + b^{2})(c^{2} + d^{2}) = (ac + bd)^{2} + (ad - bc)^{2}.$$<p>(Os dois lados dão $a^{2}c^{2} + a^{2}d^{2} + b^{2}c^{2} + b^{2}d^{2}$; os termos $2abcd$ e $-2abcd$ se cancelam.) Como $(ad - bc)^{2} \ge 0$, o lado esquerdo é pelo menos $(ac + bd)^{2}$, e a igualdade pede $ad = bc$: os pares proporcionais. $\blacksquare$</p>`)}
        ${F.demo("Em geral: o truque do discriminante", R`<p>Se todos os $a_i$ são zero, os dois lados são zero. Senão, olhe a função do 2º grau em $t$:</p>$$f(t) = (a_1 t - b_1)^{2} + (a_2 t - b_2)^{2} + \dots + (a_n t - b_n)^{2} = A\,t^{2} - 2B\,t + C,$$<p>com $A = \sum a_i^{2}$, $B = \sum a_i b_i$ e $C = \sum b_i^{2}$. Ela é soma de quadrados: $f(t) \ge 0$ para todo $t$. Uma função do 2º grau com $A \gt 0$ que nunca fica negativa não pode ter duas raízes diferentes: o discriminante é $\le 0$ (tema ${F.ret("matematica/MB05")}). Então $4B^{2} - 4AC \le 0$, isto é, $B^{2} \le AC$. $\blacksquare$</p><p><b>Igualdade:</b> $B^{2} = AC$ quer dizer que $f$ tem uma raiz $t_0$, e $f(t_0) = 0$ obriga cada quadrado a ser zero: $b_i = t_0\,a_i$ para todo $i$.</p>`)}
        ${F.caixa("ideia", R`<p>No plano, $u \cdot v = |u|\,|v|\cos\theta$, em que $\theta$ é o ângulo entre os vetores. Cauchy-Schwarz é a frase "$|\cos\theta| \le 1$", e a igualdade é "$\theta = 0°$ ou $180°$": vetores na mesma reta.</p>`, "Leitura geométrica")}`),
      F.secao("engel", "A forma de Engel (somas de frações)", R`<p>Para reais $x_1, \dots, x_n$ e <b>positivos</b> $y_1, \dots, y_n$:</p>
        ${F.formula(R`\frac{x_1^{2}}{y_1} + \frac{x_2^{2}}{y_2} + \dots + \frac{x_n^{2}}{y_n} \;\ge\; \frac{(x_1 + x_2 + \dots + x_n)^{2}}{y_1 + y_2 + \dots + y_n}`, "forma de Engel; igualdade quando x₁/y₁ = x₂/y₂ = … = xₙ/yₙ")}
        ${F.demo("Com números primeiro, e em geral", R`<p>Com $x = (1, 2)$ e $y = (1, 1)$. Lado esquerdo: $1 + 4 = 5$. Lado direito: $\dfrac{9}{2}$. De fato $5 \ge \dfrac92$.</p><p><b>Em geral:</b> aplique Cauchy-Schwarz às listas $\dfrac{x_i}{\sqrt{y_i}}$ e $\sqrt{y_i}$. Os produtos termo a termo dão $x_i$; as somas de quadrados dão $\sum \dfrac{x_i^{2}}{y_i}$ e $\sum y_i$. Logo $\left(\sum x_i\right)^{2} \le \left(\sum \dfrac{x_i^{2}}{y_i}\right)\left(\sum y_i\right)$; divida por $\sum y_i \gt 0$. $\blacksquare$</p>`)}
        <p>É a mesma desigualdade, escrita do jeito que aparece em problema: uma soma de frações com <b>quadrados em cima</b> vira uma fração só.</p>`),
      F.secao("uso", "Como usar", R`<div id="lab-reta"></div>
        <p><b>1. Linear contra soma de quadrados.</b> Se um dos dois é fixo, o outro fica limitado: $(px + qy)^{2} \le (p^{2} + q^{2})(x^{2} + y^{2})$. No laboratório acima, a reta é o lado linear fixo e o piso de $x^{2} + y^{2}$ é o quadrado da distância da origem à reta.</p>
        <p><b>2. Somas de frações.</b> Faça aparecer quadrados nos numeradores: $\dfrac{4}{s} = \dfrac{2^{2}}{s}$; $\dfrac{a}{b + 2c} = \dfrac{a^{2}}{ab + 2ac}$. Depois, forma de Engel.</p>
        <p><b>3. Escolher os vetores.</b> O produto escalar tem de dar a expressão que você quer limitar; constantes soltas costumam vir de um vetor de uns: $3 = 1^{2} + 1^{2} + 1^{2}$.</p>
        ${F.caixa("pegadinha", R`<p><b>O sentido.</b> Cauchy-Schwarz dá <b>teto</b> para o produto escalar e <b>piso</b> para a soma de quadrados (ou para a soma de frações). Ela não dá piso para $3x + 4y$ além de $-25$, nem teto para $\dfrac1x + \dfrac4y$.</p><p><b>Denominadores positivos.</b> A forma de Engel exige $y_i \gt 0$. Com $y = (1, -2)$ e $x = (1, 1)$: lado esquerdo $1 - \dfrac12 = \dfrac12$, lado direito $\dfrac{4}{-1} = -4$; aqui até vale, mas com $y = (2, -1)$ o esquerdo é $-\dfrac12$ e o direito é $4$.</p><p><b>A igualdade tem de caber no problema.</b> Para $x, y \ge 0$ com $x^{2} + y^{2} = 25$, o <b>menor</b> valor de $3x + 4y$ não é $-25$: o ponto $(-3, -4)$ está fora. Ali o mínimo é $15$, em $(5, 0)$.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Cauchy-Schwarz tem dois lados para escolher, e a arte é <b>decidir o que são as duas listas</b>. Um teste rápido: no ponto em que você acha que está o máximo ou o mínimo, as duas listas ficam proporcionais? Se não ficam, troque as listas antes de fazer conta.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, Cauchy-Schwarz aparece (1) em máximos e mínimos com um vínculo linear e outro quadrático; (2) em somas cíclicas de frações, pela forma de Engel, quase sempre seguida de $a^{2} + b^{2} + c^{2} \ge ab + bc + ca$; (3) para limitar uma variável quando se conhecem a soma e a soma dos quadrados das outras; (4) em geometria, como desigualdade triangular e distância de ponto a reta.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A prova pelo discriminante só usa três propriedades do produto escalar (é simétrico, é linear em cada entrada e $u \cdot u \ge 0$). Por isso a desigualdade vale em qualquer espaço com um produto assim: para funções, $\left(\int f g\right)^{2} \le \int f^{2} \cdot \int g^{2}$. Em estatística, é ela que garante que o coeficiente de correlação fica entre $-1$ e $1$.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Cauchy-Schwarz:</b> $\left(\sum a_i b_i\right)^{2} \le \sum a_i^{2} \cdot \sum b_i^{2}$, para quaisquer reais; igualdade só com as listas proporcionais.</li><li><b>Dois pares:</b> $(a^{2} + b^{2})(c^{2} + d^{2}) = (ac + bd)^{2} + (ad - bc)^{2}$.</li><li><b>Forma de Engel:</b> $\sum \dfrac{x_i^{2}}{y_i} \ge \dfrac{\left(\sum x_i\right)^{2}}{\sum y_i}$, com $y_i \gt 0$.</li><li><b>Vetor de uns:</b> $(a_1 + \dots + a_n)^{2} \le n\,(a_1^{2} + \dots + a_n^{2})$.</li><li><b>Sempre:</b> conferir se o ponto de igualdade cabe no problema.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-cauchy"); e.outerHTML = F.lab("Cauchy-Schwarz no plano: dois vetores, o produto escalar e a sobra", "lab-cauchy"); SIM.olCauchy(document.getElementById("lab-cauchy"), F);
    e = document.getElementById("lab-reta"); e.outerHTML = F.lab("Reta e origem: o menor valor de x² + y² sobre ax + by = c", "lab-reta"); SIM.olRetaOrigem(document.getElementById("lab-reta"), F);
  },
});
