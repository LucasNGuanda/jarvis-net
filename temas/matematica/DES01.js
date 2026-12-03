/* Matemática DES01 · MA-MG-MH: a desigualdade das médias (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por varredura numérica fina e, onde dá, por conta exata (python3 tools/matematica/confere-olim.py):
   P1: mín de x + 9/x = 6 (x = 3). P2: máx de ab com a + b = 10: 25. P3: mín de x + y com xy = 36: 12. P5: mín de 4x + 1/x = 4 (x = 1/2). P6: máx de xyz com soma 12: 64.
   P8: média harmônica de 40 e 60 = 48. P9: mín de x² + 16/x = 12 (x = 2). P11: máx de xy com x + 2y = 12: 18 (x = 6, y = 3). P13: máx de x²(6 − x) = 32 (x = 4). P15: mín de (1 + a)(1 + b)(1 + c) com abc = 8: 27.
   Exemplos: mín de t + 25/t = 10; máx de t(10 − 2t) = 12,5; a³ + b³ + c³ ≥ 3abc. Médias de 2 e 8: 3,2; 4; 5; √34 ≈ 5,83.
   Demonstrações testadas em massa (amostras aleatórias com semente fixa e grades): MQ ≥ MA ≥ MG ≥ MH para 2 a 6 números; a/b + b/a ≥ 2; (a + b)(b + c)(c + a) ≥ 8abc; a² + b² + c² ≥ ab + bc + ca; Nesbitt; n! < ((n + 1)/2)^n; chefão: (1 + 1/n)^n crescente e menor que 4.
   Laboratórios (tests/ol/DES01.js): médias refeitas à parte; mínimo de x + k/x por varredura. */
F.registrar("matematica/DES01", {
  retoma: ["EF04", "MB03", "DM03"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("DES01", F);
    const L = (ls, o) => O.linhas(ls, D, o);

    const exemplos = F.exemplo({ titulo: "Mínimo de uma soma, máximo de um produto e uma demonstração", casos: [
      { nome: "Produto fixo, soma mínima", gerar: () => ({
        enun: R`<p>Para $t \gt 0$, qual é o menor valor de $t + \dfrac{25}{t}$?</p>`,
        fig: L(["dois termos: t e 25/t", "produto: 25 (fixo)"]),
        passos: [R`<p>(i) <b>Veja o produto:</b> $t \cdot \dfrac{25}{t} = 25$, que não depende de $t$.</p>`,
          R`<p>(ii) <b>MA ≥ MG:</b> $\dfrac{t + 25/t}{2} \ge \sqrt{25} = 5$, isto é, $t + \dfrac{25}{t} \ge 10$.</p>`,
          R`<p>(iii) <b>A igualdade acontece?</b> Só com os termos iguais: $t = \dfrac{25}{t}$, ou $t = 5$. Como $t = 5$ é permitido, o piso é atingido.</p>`],
        resp: R`o mínimo é $10$, em $t = 5$.` }) },
      { nome: "Soma fixa, produto máximo (com ajuste)", gerar: () => ({
        enun: R`<p>Para $0 \lt t \lt 5$, qual é o maior valor de $t\,(10 - 2t)$?</p>`,
        fig: L(["fatores: t e 10 − 2t", "a soma deles NÃO é fixa", "troque t por 2t"]),
        passos: [R`<p>(i) <b>O problema:</b> $t + (10 - 2t) = 10 - t$ depende de $t$. A desigualdade das médias só dá um teto fixo quando a soma é constante.</p>`,
          R`<p>(ii) <b>O ajuste:</b> use os fatores $2t$ e $10 - 2t$, de soma $10$. Então $2t\,(10 - 2t) \le \left(\dfrac{10}{2}\right)^{2} = 25$.</p>`,
          R`<p>(iii) <b>Volte:</b> $t\,(10 - 2t) \le \dfrac{25}{2}$.</p>`,
          R`<p>(iv) <b>Igualdade:</b> $2t = 10 - 2t$, ou $t = \dfrac{5}{2}$, que está no intervalo.</p>`],
        resp: R`o máximo é $\dfrac{25}{2}$, em $t = \dfrac{5}{2}$.` }) },
      { nome: "Uma desigualdade com três letras", gerar: () => ({
        enun: R`<p>Prove que $a^{3} + b^{3} + c^{3} \ge 3abc$ para $a, b, c$ positivos.</p>`,
        fig: M.tabela(["a, b, c", "a³ + b³ + c³", "3abc"], [["2, 2, 2", 24, 24], ["2, 3, 4", 99, 72], ["5, 2, 2", 141, 60]], D, { w: 100 }),
        passos: [R`<p>(i) <b>Escolha os três números:</b> aplique MA ≥ MG a $a^{3}$, $b^{3}$, $c^{3}$.</p>`,
          R`<p>(ii) <b>Escreva:</b> $\dfrac{a^{3} + b^{3} + c^{3}}{3} \ge \sqrt[3]{a^{3} b^{3} c^{3}} = abc$.</p>`,
          R`<p>(iii) <b>Multiplique por $3$.</b> Igualdade só com $a^{3} = b^{3} = c^{3}$, isto é, $a = b = c$.</p>`],
        resp: R`$a^{3} + b^{3} + c^{3} \ge 3abc$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Para $x \gt 0$, qual é o menor valor de $x + \dfrac{9}{x}$?</p>`, fig: L(["termos: x e 9/x", "produto fixo: 9"]), num: 6,
        d1: `O produto dos dois termos é constante.`, d2: `MA ≥ MG: a soma é pelo menos 2√9.`,
        resp: `6.`, sol: R`<p>Pela desigualdade das médias, $x + \dfrac9x \ge 2\sqrt{x \cdot \dfrac9x} = 6$, com igualdade em $x = \dfrac9x$, isto é, $x = 3$. O mínimo é $6$.</p>` }),
      P(2, "Físico", { enun: R`<p>Dois números positivos têm soma $10$. Qual é o maior valor possível do produto?</p>`, fig: L(["a + b = 10", "ab máximo = ?"]), num: 25,
        d1: `MG ≤ MA: √(ab) ≤ (a + b)/2.`, d2: `√(ab) ≤ 5.`,
        resp: `25.`, sol: R`<p>De $\sqrt{ab} \le \dfrac{a + b}{2} = 5$ vem $ab \le 25$, com igualdade em $a = b = 5$.</p>` }),
      P(3, "Físico", { enun: R`<p>Um retângulo tem área $36$. Qual é o menor valor possível da soma de dois lados vizinhos?</p>`, fig: L(["xy = 36", "x + y mínimo = ?"]), num: 12,
        d1: `Produto fixo: a soma é mínima quando…`, d2: `x + y ≥ 2√36.`,
        resp: `12.`, sol: R`<p>Pela desigualdade das médias, $x + y \ge 2\sqrt{xy} = 12$, com igualdade no quadrado de lado $6$.</p>` }),
      P(4, "Físico", { enun: R`<p>Para números positivos, em que caso vale a <b>igualdade</b> entre a média aritmética e a média geométrica?</p>`, fig: L(["MA = MG", "quando?"]),
        alts: [`Sempre que o produto dos números é 1.`, `Sempre que a soma dos números é par.`, `Somente quando todos os números são iguais.`, `Somente quando os números são inteiros.`, `Nunca: a aritmética é sempre maior.`], certa: "C",
        d1: `Olhe a prova para dois números: (√a − √b)² ≥ 0.`, d2: `Um quadrado só é zero quando a base é zero.`,
        resp: `C.`, sol: R`<p>Para dois números, $\text{MA} - \text{MG} = \dfrac{(\sqrt a - \sqrt b)^{2}}{2}$, que é zero só com $a = b$; para $n$ números vale o mesmo. Contraexemplos das outras: $2$ e $\dfrac12$ têm produto $1$ e médias $\dfrac54$ e $1$; e $3, 3$ mostra que a igualdade acontece.</p>` }),
      P(5, "Físico", { enun: R`<p>Para $x \gt 0$, qual é o menor valor de $4x + \dfrac{1}{x}$?</p>`, fig: L(["termos: 4x e 1/x", "produto fixo: 4"]), num: 4,
        d1: `Os termos são 4x e 1/x. O produto deles é constante?`, d2: `2√4 = 4. Confira que a igualdade acontece.`,
        resp: `4.`, sol: R`<p>Como $4x \cdot \dfrac1x = 4$, a soma é pelo menos $2\sqrt4 = 4$, com igualdade em $4x = \dfrac1x$, isto é, $x = \dfrac12$. O mínimo é $4$.</p>` }),
      P(6, "Físico", { enun: R`<p>Três números positivos têm soma $12$. Qual é o maior valor possível do produto?</p>`, fig: L(["x + y + z = 12", "xyz máximo = ?"]), num: 64,
        d1: `MG ≤ MA para três números.`, d2: `∛(xyz) ≤ 4.`,
        resp: `64.`, sol: R`<p>De $\sqrt[3]{xyz} \le \dfrac{x + y + z}{3} = 4$ vem $xyz \le 64$, com igualdade em $x = y = z = 4$.</p>` }),
      P(7, "Físico", { enun: R`<p>Prove que $\dfrac{a}{b} + \dfrac{b}{a} \ge 2$ para $a, b$ positivos. Quando vale a igualdade?</p>`, fig: M.tabela(["a, b", "a/b + b/a"], [["1, 1", "2"], ["2, 1", "2,5"], ["3, 2", "2,1666…"]], D, { w: 90 }),
        d1: `Os dois termos têm produto 1.`, d2: `MA ≥ MG: a soma é pelo menos 2√1.`,
        resp: `demonstração abaixo.`, sol: R`<p>Os números $\dfrac ab$ e $\dfrac ba$ são positivos e têm produto $1$; pela desigualdade das médias, a soma é pelo menos $2\sqrt1 = 2$. Igualdade quando $\dfrac ab = \dfrac ba$, isto é, $a = b$. $\blacksquare$ (Outra prova: $a^{2} + b^{2} - 2ab = (a - b)^{2} \ge 0$; divida por $ab$.)</p>` }),
      P(8, "Físico", { enun: R`<p>Um carro vai de uma cidade a outra a $40$ km/h e volta pelo mesmo caminho a $60$ km/h. Qual é a velocidade média do percurso todo, em km/h?</p>`, fig: L(["ida: 40 km/h", "volta: 60 km/h", "mesma distância"]), num: 48, un: "km/h",
        d1: `Não é 50. Velocidade média = distância total ÷ tempo total.`, d2: `Com distância d em cada trecho: 2d ÷ (d/40 + d/60). É a média harmônica.`,
        resp: `48 km/h.`, sol: R`<p>Com distância $d$ em cada trecho, o tempo total é $\dfrac{d}{40} + \dfrac{d}{60} = \dfrac{d}{24}$, e a velocidade média é $\dfrac{2d}{d/24} = 48$ km/h: a média <b>harmônica</b> de $40$ e $60$, menor que a aritmética ($50$).</p>` }),
      P(9, "Físico", { enun: R`<p>Para $x \gt 0$, qual é o menor valor de $x^{2} + \dfrac{16}{x}$?</p>`, fig: L(["x² + 16/x", "quebre: 16/x = 8/x + 8/x"]), num: 12,
        d1: `Com dois termos o produto x² · 16/x = 16x não é fixo. Quebre um termo em dois.`, d2: `x² + 8/x + 8/x: três termos de produto 64.`,
        resp: `12.`, sol: R`<p>Escreva $x^{2} + \dfrac8x + \dfrac8x$: três termos positivos de produto $64$. Pela desigualdade das médias, a soma é pelo menos $3\sqrt[3]{64} = 12$, com igualdade em $x^{2} = \dfrac8x$, isto é, $x = 2$. O mínimo é $12$.</p>` }),
      P(10, "Físico", { enun: R`<p>Prove que $(a + b)(b + c)(c + a) \ge 8abc$ para $a, b, c$ positivos.</p>`, fig: M.tabela(["a, b, c", "(a+b)(b+c)(c+a)", "8abc"], [["1, 1, 1", 8, 8], ["1, 2, 3", 60, 48]], D, { w: 110 }),
        d1: `Aplique MA ≥ MG a cada parêntese.`, d2: `a + b ≥ 2√(ab), e os outros dois. Multiplique as três.`,
        resp: `demonstração abaixo.`, sol: R`<p>Temos $a + b \ge 2\sqrt{ab}$, $b + c \ge 2\sqrt{bc}$ e $c + a \ge 2\sqrt{ca}$. Todos os lados são positivos; multiplicando: $(a + b)(b + c)(c + a) \ge 8\sqrt{a^{2}b^{2}c^{2}} = 8abc$. Igualdade em $a = b = c$. $\blacksquare$</p>` }),
      P(11, "Máximo", { enun: R`<p>Os números positivos $x$ e $y$ satisfazem $x + 2y = 12$. Qual é o maior valor possível de $xy$?</p>`, fig: L(["x + 2y = 12", "use os termos x e 2y"]), num: 18,
        d1: `Os termos cuja soma é fixa são x e 2y, não x e y.`, d2: `x · 2y ≤ (12/2)² = 36.`,
        resp: `18.`, sol: R`<p>Aplicando a desigualdade a $x$ e $2y$, de soma $12$: $x \cdot 2y \le 6^{2} = 36$, logo $xy \le 18$. Igualdade em $x = 2y = 6$, isto é, $x = 6$ e $y = 3$.</p>` }),
      P(12, "Máximo", { enun: R`<p>Prove que $a^{2} + b^{2} + c^{2} \ge ab + bc + ca$ para quaisquer reais $a, b, c$.</p>`, fig: M.tabela(["a, b, c", "a² + b² + c²", "ab + bc + ca"], [["1, 2, 3", 14, 11], ["2, 2, 2", 12, 12], ["−1, 4, 0", 17, "−4"]], D, { w: 110 }),
        d1: `Para dois: a² + b² ≥ 2ab. Escreva as três versões.`, d2: `Some as três e divida por 2.`,
        resp: `demonstração abaixo.`, sol: R`<p>De $(a - b)^{2} \ge 0$: $a^{2} + b^{2} \ge 2ab$; do mesmo modo $b^{2} + c^{2} \ge 2bc$ e $c^{2} + a^{2} \ge 2ca$. Somando as três e dividindo por $2$ sai o resultado. Igualdade em $a = b = c$. $\blacksquare$ (Vale para reais quaisquer, porque só se usou "quadrado é não negativo".)</p>` }),
      P(13, "Máximo", { enun: R`<p>Para $0 \lt x \lt 6$, qual é o maior valor de $x^{2}(6 - x)$?</p>`, fig: L(["fatores: x, x, 6 − x", "soma: 6 + x (não é fixa)"]), num: 32,
        d1: `Ajuste o terceiro fator para a soma ficar constante: use x, x e 12 − 2x.`, d2: `x · x · (12 − 2x) ≤ (12/3)³ = 64.`,
        resp: `32.`, sol: R`<p>Os fatores $x$, $x$ e $12 - 2x$ são positivos e têm soma $12$; logo $x \cdot x \cdot (12 - 2x) \le 4^{3} = 64$, isto é, $x^{2}(6 - x) \le 32$. Igualdade em $x = 12 - 2x$, ou $x = 4$. O máximo é $32$.</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico: desigualdade de Nesbitt.) Prove que, para $a, b, c$ positivos, $\dfrac{a}{b + c} + \dfrac{b}{c + a} + \dfrac{c}{a + b} \ge \dfrac{3}{2}$.</p>`, fig: M.tabela(["a, b, c", "soma"], [["1, 1, 1", "1,5"], ["1, 2, 3", "1,7"], ["1, 1, 4", "2,4"]], D, { w: 90 }),
        d1: `Some 1 a cada fração: os três numeradores viram a + b + c.`, d2: `Com x = b + c, y = c + a, z = a + b: falta provar (x + y + z)(1/x + 1/y + 1/z) ≥ 9, que é MA ≥ MH.`,
        resp: `demonstração abaixo.`, sol: R`<p>Sejam $x = b + c$, $y = c + a$, $z = a + b$, de modo que $x + y + z = 2(a + b + c)$. Somando $1$ a cada fração: $\dfrac{a}{b+c} + 1 = \dfrac{a + b + c}{x}$, e a soma pedida mais $3$ vale $(a + b + c)\left(\dfrac1x + \dfrac1y + \dfrac1z\right) = \dfrac12 (x + y + z)\left(\dfrac1x + \dfrac1y + \dfrac1z\right)$. Por MA ≥ MH, $(x + y + z)\left(\dfrac1x + \dfrac1y + \dfrac1z\right) \ge 9$. Logo a soma pedida é pelo menos $\dfrac92 - 3 = \dfrac32$. $\blacksquare$</p>` }),
      P(15, "Máximo", { enun: R`<p>Os números positivos $a, b, c$ têm produto $abc = 8$. Qual é o menor valor possível de $(1 + a)(1 + b)(1 + c)$?</p>`, fig: L(["abc = 8", "(1 + a)(1 + b)(1 + c) = ?", "abra o produto"]), num: 27,
        d1: `Abrindo: 1 + (a + b + c) + (ab + bc + ca) + abc.`, d2: `a + b + c ≥ 3∛8 = 6 e ab + bc + ca ≥ 3∛64 = 12.`,
        resp: `27.`, sol: R`<p>Abrindo o produto: $1 + (a + b + c) + (ab + bc + ca) + abc$. Pela desigualdade das médias, $a + b + c \ge 3\sqrt[3]{abc} = 6$ e $ab + bc + ca \ge 3\sqrt[3]{(abc)^{2}} = 12$. Então o produto é pelo menos $1 + 6 + 12 + 8 = 27$, valor atingido em $a = b = c = 2$.</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove que $n! \lt \left(\dfrac{n + 1}{2}\right)^{n}$ para todo inteiro $n \ge 2$.</p>`, fig: M.tabela(["n", "n!", "((n + 1)/2)ⁿ"], [[2, 2, "2,25"], [3, 6, "8"], [4, 24, "39,0625"]], D, { w: 90 }),
        d1: `Aplique MG ≤ MA aos números 1, 2, …, n.`, d2: `A média aritmética de 1, …, n é (n + 1)/2. A desigualdade é estrita porque os números não são todos iguais.`,
        resp: `demonstração abaixo.`, sol: R`<p>A média aritmética de $1, 2, \dots, n$ é $\dfrac{1 + 2 + \dots + n}{n} = \dfrac{n + 1}{2}$, e a geométrica é $\sqrt[n]{n!}$. Como os números não são todos iguais (pois $n \ge 2$), $\sqrt[n]{n!} \lt \dfrac{n + 1}{2}$. Elevando a $n$: $n! \lt \left(\dfrac{n+1}{2}\right)^{n}$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "A sequência (1 + 1/n)ⁿ cresce e nunca chega a 4",
      enun: R`<p>(Clássico.) Seja $e_n = \left(1 + \dfrac{1}{n}\right)^{n}$, para $n \ge 1$.</p><p>(a) Prove que $e_n \lt e_{n+1}$.</p><p>(b) Prove que $e_n \lt 4$ para todo $n$.</p><p>Use só a desigualdade das médias.</p>`,
      fig: M.tabela(["n", "eₙ"], [[1, "2"], [2, "2,25"], [3, "2,370…"], [10, "2,593…"], [100, "2,704…"]], D, { w: 60 }),
      dicas: [R`(a) Aplique MG &lt; MA a $n + 1$ números: $n$ cópias de $1 + \dfrac1n$ e mais o número $1$.`, R`(b) Aplique a $n + 2$ números: $n$ cópias de $1 + \dfrac1n$ e duas cópias de $\dfrac12$. Qual é a média aritmética deles?`],
      sol: R`<p>(a) Tome $n$ cópias de $1 + \dfrac1n$ e uma cópia de $1$. A soma é $n + 1 + 1 = n + 2$, e a média aritmética é $\dfrac{n+2}{n+1} = 1 + \dfrac{1}{n+1}$. O produto é $e_n$. Como os números não são todos iguais, $\sqrt[n+1]{e_n} \lt 1 + \dfrac{1}{n+1}$; elevando a $n + 1$: $e_n \lt e_{n+1}$. $\blacksquare$</p><p>(b) Tome $n$ cópias de $1 + \dfrac1n$ e duas cópias de $\dfrac12$. A soma é $(n + 1) + 1 = n + 2$, e a média aritmética é exatamente $1$. O produto é $\dfrac{e_n}{4}$. Logo $\dfrac{e_n}{4} \lt 1^{\,n+2} = 1$. $\blacksquare$</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · desigualdades</div><div class="q">Ida a 40 km/h, volta a 60 km/h: a média é 50?</div><p>Não é. E a razão é que existe mais de uma "média", cada uma certa para um tipo de pergunta, e elas vêm sempre na mesma ordem. Essa ordem, <b>MH ≤ MG ≤ MA</b>, é a desigualdade mais usada em olimpíada: metade dos problemas de máximo e mínimo se resolve com ela, sem cálculo.</p></div>${F.chute({ q: "Dois números positivos têm soma 20. O produto deles é o maior possível quando os números são…", ops: ["1 e 19", "5 e 15", "10 e 10", "tanto faz"], certa: 2, exp: "Os produtos são 19, 75 e 100. Com soma fixa, o produto cresce quando os números se aproximam e é máximo quando são iguais." })}`),
      F.secao("laboratorio", "Laboratório: as quatro médias", R`<p>Espalhe os números e depois aproxime-os. Tente fazer duas médias trocarem de ordem.</p><div id="lab-medias"></div>`),
      F.secao("medias", "As médias e a ordem entre elas", R`<p>Para $n$ números <b>positivos</b> $a_1, \dots, a_n$:</p>
        <table class="tb"><tr><th>média</th><th>definição</th><th>para 2 e 8</th></tr><tr><td>harmônica (MH)</td><td>n ÷ (soma dos inversos)</td><td>3,2</td></tr><tr><td>geométrica (MG)</td><td>raiz n-ésima do produto</td><td>4</td></tr><tr><td>aritmética (MA)</td><td>soma ÷ n</td><td>5</td></tr><tr><td>quadrática (MQ)</td><td>raiz da média dos quadrados</td><td>5,83…</td></tr></table>
        ${F.formula(R`\frac{n}{\frac{1}{a_1} + \dots + \frac{1}{a_n}} \;\le\; \sqrt[n]{a_1 \cdots a_n} \;\le\; \frac{a_1 + \dots + a_n}{n} \;\le\; \sqrt{\frac{a_1^{2} + \dots + a_n^{2}}{n}}`, "MH ≤ MG ≤ MA ≤ MQ, com igualdade só quando todos os números são iguais")}
        ${F.demo("Com números primeiro: dois números", R`<p>Para $2$ e $8$: $\text{MA} = 5$ e $\text{MG} = \sqrt{16} = 4$. A diferença é $\dfrac{2 + 8}{2} - \sqrt{16} = \dfrac{(\sqrt8 - \sqrt2)^{2}}{2}$. Em geral: $\dfrac{a + b}{2} - \sqrt{ab} = \dfrac{(\sqrt a - \sqrt b)^{2}}{2} \ge 0$, e só é zero com $a = b$. $\blacksquare$</p>`)}
        ${F.demo("Em geral: MA ≥ MG para n números (indução de Cauchy)", R`<p><b>Passo 1, dobrar:</b> se vale para $n$ números, vale para $2n$. Separe os $2n$ números em duas metades, com médias aritméticas $A_1$ e $A_2$ e geométricas $G_1$ e $G_2$. Então a MA dos $2n$ é $\dfrac{A_1 + A_2}{2} \ge \dfrac{G_1 + G_2}{2} \ge \sqrt{G_1 G_2}$, que é a MG dos $2n$. Como vale para $2$, vale para $4, 8, 16, \dots$</p><p><b>Passo 2, descer:</b> se vale para $n$, vale para $n - 1$. Dados $a_1, \dots, a_{n-1}$ com média aritmética $A$, junte o próprio $A$ como $n$-ésimo número. A média dos $n$ continua $A$; logo $A^{n} \ge a_1 \cdots a_{n-1} \cdot A$, e cancelando $A$: $A^{n-1} \ge a_1 \cdots a_{n-1}$.</p><p>Todo $n$ está abaixo de alguma potência de $2$: sobe-se com o passo 1 e desce-se com o passo 2. $\blacksquare$ (A igualdade só com todos iguais sai acompanhando os dois passos.)</p>`)}
        ${F.demo("As outras duas", R`<p><b>MG ≥ MH:</b> aplique MA ≥ MG aos inversos $\dfrac{1}{a_1}, \dots, \dfrac{1}{a_n}$ e inverta os dois lados (são positivos, a desigualdade vira). <b>MQ ≥ MA:</b> seja $A$ a média aritmética; então $0 \le \sum (a_i - A)^{2} = \sum a_i^{2} - 2A \sum a_i + nA^{2} = \sum a_i^{2} - nA^{2}$, isto é, a média dos quadrados é pelo menos $A^{2}$. $\blacksquare$</p>`)}`),
      F.secao("uso", "Como usar", R`<div id="lab-somainv"></div>
        <p><b>1. Produto fixo → soma mínima. Soma fixa → produto máximo.</b> As duas leituras de MA ≥ MG.</p>
        ${F.formula(R`a + b \ge 2\sqrt{ab}, \qquad ab \le \left(\frac{a + b}{2}\right)^{2}, \qquad a + b + c \ge 3\sqrt[3]{abc}`, "as formas de bolso")}
        <p><b>2. Ajustar os termos.</b> Se a soma (ou o produto) não é constante, multiplique um fator por uma constante ou quebre um termo em pedaços iguais até ficar: $t(10 - 2t)$ vira $\dfrac12 \cdot 2t(10 - 2t)$; $x^{2} + \dfrac{16}{x}$ vira $x^{2} + \dfrac8x + \dfrac8x$.</p>
        <p><b>3. MA ≥ MH em forma de produto:</b> $(x_1 + \dots + x_n)\left(\dfrac{1}{x_1} + \dots + \dfrac{1}{x_n}\right) \ge n^{2}$.</p>
        ${F.caixa("pegadinha", R`<p><b>Só para positivos.</b> Com $-2$ e $-8$, "MG" seria $4$ e a aritmética $-5$.</p><p><b>O piso tem de ser atingido.</b> Para $x \ge 3$, é verdade que $x + \dfrac1x \ge 2$, mas o mínimo não é $2$: a igualdade pediria $x = 1$, fora do domínio. O mínimo ali é $\dfrac{10}{3}$, em $x = 3$. Sempre confira o caso de igualdade.</p><p><b>O lado "fixo" tem de ser constante mesmo.</b> $x + \dfrac{9}{x} \ge 2\sqrt9$ serve; $x^{2} + \dfrac{16}{x} \ge 2\sqrt{16x}$ é verdade, mas o lado direito depende de $x$ e não dá mínimo nenhum.</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Antes de escrever a desigualdade, <b>adivinhe onde está a igualdade</b> (quase sempre em "tudo igual" ou num ponto simétrico) e monte os termos para que fiquem iguais justamente ali. Se no ponto ótimo os termos que você escolheu são diferentes, a desigualdade vai ser verdadeira e inútil.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, a desigualdade das médias aparece (1) em máximos e mínimos com vínculo ("soma $12$", "produto $8$"); (2) em desigualdades simétricas com três letras, aplicada parêntese a parêntese e depois multiplicada ou somada; (3) com pesos escondidos, em que é preciso quebrar um termo em $2$ ou $3$ pedaços iguais; (4) como passo dentro de problemas de outras áreas (geometria: área máxima; teoria dos números: limitar uma incógnita).</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A função logaritmo é côncava, e a desigualdade MA ≥ MG é exatamente a desigualdade de Jensen para ela: o logaritmo da média é pelo menos a média dos logaritmos (tema ${F.ret("matematica/DES04")}). As quatro médias são casos da "média de potência" $\left(\dfrac{a_1^{p} + \dots + a_n^{p}}{n}\right)^{1/p}$, com $p = -1$, $p \to 0$, $p = 1$ e $p = 2$, e ela cresce com $p$.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Ordem:</b> MH ≤ MG ≤ MA ≤ MQ, para números positivos; igualdade só com todos iguais.</li><li><b>Dois números:</b> $a + b \ge 2\sqrt{ab}$.</li><li><b>Produto fixo:</b> soma mínima com termos iguais. <b>Soma fixa:</b> produto máximo com termos iguais.</li><li><b>Ajuste:</b> multiplique fatores por constantes ou quebre termos até a soma (ou o produto) ficar constante.</li><li><b>MA–MH:</b> $(x_1 + \dots + x_n)\left(\dfrac{1}{x_1} + \dots + \dfrac{1}{x_n}\right) \ge n^{2}$.</li><li><b>Sempre:</b> conferir se a igualdade é atingida.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-medias"); e.outerHTML = F.lab("Quatro médias na reta: harmônica, geométrica, aritmética e quadrática", "lab-medias"); SIM.olMedias(document.getElementById("lab-medias"), F);
    e = document.getElementById("lab-somainv"); e.outerHTML = F.lab("x + k/x: a soma de dois termos de produto fixo", "lab-somainv"); SIM.olSomaInv(document.getElementById("lab-somainv"), F);
  },
});
