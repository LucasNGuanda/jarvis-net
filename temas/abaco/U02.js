/* Ábaco U02 · Escrever números e escolher a haste das unidades.
   Fonte: SIM.ABL.NOTAS (Wikipedia em inglês "Soroban"; CC BY-SA 4.0): a haste das unidades é escolhida por quem usa, em geral uma com
   ponto; as hastes com ponto à esquerda marcam os grupos (milhares, milhões); 8036 vira 80,36 pondo o 0 numa haste com ponto; vários
   números ao mesmo tempo. A tradução é do site.
   Do site: os pontos fixos das figuras em A, D, G, J e M (os mesmos do ábaco 3D: a cada três hastes a partir da do meio), o triângulo
   que marca a haste escolhida e a demonstração (mudar a haste das unidades multiplica o valor por uma potência de 10).
   Contas: respostas numéricas com py (tools/confere-py.py). */
F.registrar("abaco/U02", {
  retoma: ["abaco/U01"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, N = SIM.ABL.NOTAS, esc = F.escolha;
    const PTS = [0, 3, 6, 9, 12];
    const fx = (st, uni, o = {}) => Z.fig(st, Object.assign({ D, pontos: PTS, unidade: uni, letras: true }, o));
    const val = (st, uni) => Z.valor(st, uni), fmt = (v) => Z.fmt(v);
    const pyVal = (st, uni) => st.map((d, i) => (d ? `${d}*10**(${uni - i})` : null)).filter(Boolean).join(" + ") || "0";
    const nomeCasa = (k) => ["unidades", "dezenas", "centenas", "milhares", "dezenas de milhar", "centenas de milhar", "milhões", "dezenas de milhão", "centenas de milhão", "bilhões"][k];
    const sorteiaDig = (r, de, n) => { const st = Z.vazio(13); for (let i = 0; i < n; i++) st[de + i] = 1 + Math.floor(r() * 9); return st; };

    const exemplos = F.exemplo({ titulo: "A mesma figura, valores diferentes", casos: [
      { nome: "Ler com a haste das unidades marcada", gerar: (p) => { const r = T.rnd(p, 1), st = sorteiaDig(r, 6, 4), u = 9;
        return { enun: R`<p>As contas mostram os algarismos das hastes G a J. A haste das unidades escolhida é a J (triângulo). Quanto vale o ábaco?</p>`, fig: fx(st, u),
          passos: [R`<p>(i) A haste das unidades é J: ${st[9]} unidades.</p>`, R`<p>(ii) À esquerda, uma casa por haste: I são as dezenas (${st[8]}), H as centenas (${st[7]}), G os milhares (${st[6]}).</p>`, R`<p>(iii) As hastes K, L e M estão em zero e ficam à direita das unidades: não mudam nada num número inteiro.</p>`, R`<p>(iv) Valor: <b>${fmt(val(st, u))}</b>.</p>`], resp: fmt(val(st, u)) }; } },
      { nome: "Trocar a haste das unidades", gerar: (p) => { const r = T.rnd(p, 2), st = sorteiaDig(r, 7, 3), u1 = 9, u2 = 12;
        return { enun: R`<p>Sem mexer nas contas, a haste das unidades passa de J para M. O que acontece com o valor?</p>`, fig: fx(st, u1),
          passos: [R`<p>(i) Com unidades em J: ${fmt(val(st, u1))}.</p>`, R`<p>(ii) Com unidades em M, cada algarismo anda três casas para a esquerda no valor: as unidades viram milhares, as dezenas viram dezenas de milhar…</p>`, R`<p>(iii) Valor novo: ${fmt(val(st, u2))} = ${fmt(val(st, u1))} × 1000.</p>`, R`<p>(iv) Mudar a haste das unidades três hastes para a direita multiplica o valor por 10³.</p>`], resp: `${fmt(val(st, u2))} (× 1000)` }; } },
      { nome: "Pôr um número com vírgula, como a fonte", gerar: (p) => { const r = T.rnd(p, 3), a = T.sorteio(r, 1, 9), b = T.sorteio(r, 1, 9), c = T.sorteio(r, 1, 9), txt = `${a}0,${b}${c}`, st = Z.estadoDec(`${a}0.${b}${c}`, 9);
        return { enun: R`<p>Ponha ${txt} no ábaco, do jeito que a fonte faz com 80,36.</p>`, fig: fx(st, 9),
          passos: [R`<p>(i) A fonte: ${N.wp_8036b.pt}</p>`, R`<p>(ii) O 0 de ${txt} é o algarismo das unidades. Escolha uma haste com ponto para ele: J.</p>`, R`<p>(iii) O ${a} vai na haste da esquerda (I, dezenas); ${b} e ${c} vão nas hastes da direita (K e L, décimos e centésimos).</p>`, R`<p>(iv) ${N.wp_decimais.pt} O ábaco mostra ${txt}.</p>`], resp: `I: ${a}, J: 0, K: ${b}, L: ${c}` }; } },
    ] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 11), st = sorteiaDig(r, 5, 4), u = 8;
        return { enun: R`<p>A haste das unidades é a I (triângulo). Quanto vale o ábaco?</p>`, fig: fx(st, u), num: { v: val(st, u), tol: 0 },
          dicas: [R`<p>As unidades estão em I; leia para a esquerda: H dezenas, G centenas…</p>`, R`<p>O algarismo de F é o dos milhares.</p>`], resp: `${val(st, u)}.`, sol: R`<p>Resolução: F ${st[5]}, G ${st[6]}, H ${st[7]}, I ${st[8]}: ${fmt(val(st, u))}.</p>`, py: pyVal(st, u) }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 12), st = sorteiaDig(r, 8, 2), u = 12;
        return { enun: R`<p>As contas mostram algarismos só nas hastes I e J; a haste das unidades é a M. Quanto vale o ábaco?</p>`, fig: fx(st, u), num: { v: val(st, u), tol: 0 },
          dicas: [R`<p>K, L e M estão em zero, mas ficam entre os algarismos e as unidades: são zeros que contam.</p>`, R`<p>J é a dos milhares.</p>`], resp: `${val(st, u)}.`, sol: R`<p>Resolução: I ${st[8]} (dezenas de milhar), J ${st[9]} (milhares), K, L, M zero: ${fmt(val(st, u))}.</p>`, py: pyVal(st, u) }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 13), st = sorteiaDig(r, 4, 3), u = 6 + Math.floor(r() * 7), v = val(st, u);
        return { enun: R`<p>Sem mexer nas contas, que haste tem de ser a das unidades para o ábaco valer ${fmt(v)}?</p>`, fig: fx(st, null), ...Z.alts(Z.LET[u], "ABCDEFGHIJKLM".split("").slice(6), p),
          dicas: [R`<p>O último algarismo diferente de zero de ${fmt(v)} é o de que casa?</p>`, R`<p>Conte quantos zeros ${fmt(v)} tem no fim: a haste das unidades fica esse tanto à direita da haste F.</p>`], resp: Z.LET[u], sol: R`<p>Os algarismos estão em E, F, G. Para valer ${fmt(v)}, o algarismo de G tem de ser o das ${nomeCasa(u - 6)}: as unidades ficam ${u - 6} ${u - 6 === 1 ? "haste" : "hastes"} à direita de G, na ${Z.LET[u]}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Sem mexer nas contas, a haste das unidades passa uma haste para a <b>esquerda</b>. O valor do ábaco:</p>`, fig: fx(Z.estadoDe(3060, 12), 12), ...Z.alts("fica dividido por 10", ["fica multiplicado por 10", "não muda", "fica dividido por 2", "fica multiplicado por 100"], p),
        dicas: [R`<p>Experimente com a figura: 3060 com unidades em M; e com unidades em L?</p>`, R`<p>Com unidades em L, o 6 de L vira o das unidades.</p>`], resp: "fica dividido por 10", sol: R`<p>Com unidades em M, a figura vale 3060; com unidades em L, vale 306. Cada algarismo perde uma casa: o valor fica dividido por 10.</p>` }) }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const casa = p ? "milhões" : esc(["milhares", "milhões", "bilhões"]), k = { milhares: 9, milhões: 6, bilhões: 3 }[casa];
        return { enun: R`<p>${N.wp_grupos.pt} Num soroban de 13 hastes com pontos em A, D, G, J e M e as unidades em M, qual haste com ponto é a das ${casa}?</p>`, fig: fx(Z.vazio(13), 12), ...Z.alts(Z.LET[k], ["A", "D", "G", "J", "M"], p),
          dicas: [R`<p>Cada ponto, andando para a esquerda, pula três casas.</p>`, R`<p>M unidades, J milhares…</p>`], resp: Z.LET[k], sol: R`<p>Resolução: M unidades, J milhares, G milhões, D bilhões. As ${casa} ficam em ${Z.LET[k]}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 16), n = T.sorteio(r, 10000, 9999999), v = String(n).length;
        return { enun: R`<p>Quantas hastes, no mínimo, são precisas para mostrar ${fmt(n)}?</p>`, fig: fx(Z.estadoDe(n, 12), 12), num: { v, tol: 0 },
          dicas: [R`<p>${N.wp_digito.pt}.</p>`, R`<p>Conte os algarismos.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${fmt(n)} tem ${v} algarismos, um por haste.</p>`, py: `len([j for j in range(15) if ${n} >= 10**j])` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const u = p ? 9 : esc([9, 10, 11]), k = p ? 2 : esc([1, 2, 3]);
        return { enun: R`<p>A haste das unidades é a ${Z.LET[u]}. Em que haste fica o algarismo das ${nomeCasa(k)}?</p>`, fig: fx(Z.vazio(13), u), ...Z.alts(Z.LET[u - k], "ABCDEFGHIJKLM".split("").slice(4), p),
          dicas: [R`<p>${N.wp_casas.pt}</p>`, R`<p>${k} ${k === 1 ? "haste" : "hastes"} à esquerda da ${Z.LET[u]}.</p>`], resp: Z.LET[u - k], sol: R`<p>Resolução: as ${nomeCasa(k)} ficam ${k} ${k === 1 ? "haste" : "hastes"} à esquerda das unidades: ${Z.LET[u - k]}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Seguindo a fonte para pôr 80,36 no ábaco, em que tipo de haste fica o algarismo 0?</p>`, fig: fx(Z.estadoDec("80.36", 9), 9), ...Z.alts("numa haste com ponto, escolhida como a das unidades", ["na primeira haste da esquerda", "numa haste sem ponto, logo depois da vírgula", "em qualquer haste, porque o zero não aparece", "na última haste da direita"], p),
        dicas: [R`<p>${N.wp_unidade.pt}</p>`, R`<p>No número 80,36, o 0 é o algarismo das unidades.</p>`], resp: "numa haste com ponto, escolhida como a das unidades", sol: R`<p>${nota("wp_8036b")} O 0 é o algarismo das unidades, e a haste das unidades costuma ser uma com ponto.</p>` }) }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 19), n = T.sorteio(r, 1000000, 9999999);
        return { enun: R`<p>Que número o ábaco mostra, com as unidades em M? Use os pontos para não se perder nos grupos.</p>`, fig: fx(Z.estadoDe(n, 12), 12), num: { v: n, tol: 0 },
          dicas: [R`<p>Os pontos em J e G marcam os milhares e os milhões.</p>`, R`<p>Leia em grupos de três a partir do ponto de G.</p>`], resp: `${n}.`, sol: R`<p>Resolução: o algarismo dos milhões está em G (com ponto); depois vêm os milhares (H, I, J) e as unidades (K, L, M): ${fmt(n)}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 20), st = sorteiaDig(r, 5, 3), u1 = 9, u2 = 12, v1 = val(st, u1), v2 = val(st, u2), q = Math.round(v2 / v1);
        return { enun: R`<p>Com as unidades em J o ábaco vale ${fmt(v1)}. Sem mexer nas contas, passando as unidades para M, ele vale quantas vezes mais?</p>`, fig: fx(st, u1), num: { v: q, tol: 0 },
          dicas: [R`<p>De J para M são três hastes.</p>`, R`<p>Cada haste para a direita multiplica por 10.</p>`], resp: `${q}.`, sol: R`<p>Resolução: com unidades em M vale ${fmt(v2)} = ${fmt(v1)} × ${q}.</p>`, py: `10**3` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 21), a = T.sorteio(r, 100, 999), b = T.sorteio(r, 100, 999), st = Z.estadoDe(a, 6); Z.estadoDe(b, 12).forEach((d, i) => { if (i > 6) st[i] = d; });
        return { enun: R`<p>${N.wp_varios.pt.replace(/^o que permite/, "A fonte diz que muitas hastes permitem")}. Aqui há dois números: um com as unidades em G e outro com as unidades em M. Qual é a soma dos dois?</p>`, fig: Z.fig(st, { D, pontos: PTS, letras: true }), num: { v: a + b, tol: 0 },
          dicas: [R`<p>O primeiro número ocupa E, F, G; o segundo, K, L, M. As hastes do meio estão vazias e separam os dois.</p>`, R`<p>Leia cada um como um número de três algarismos.</p>`], resp: `${a + b}.`, sol: R`<p>Resolução: E–G mostram ${a}; K–M mostram ${b}. Soma: ${a + b}.</p>`, py: `${a} + ${b}` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 22), st = sorteiaDig(r, 3, 3), u = 12, v = val(st, u);
        return { enun: R`<p>Com as unidades em M, quanto vale o ábaco? (Os algarismos estão longe das unidades.)</p>`, fig: fx(st, u), num: { v, tol: 0 },
          dicas: [R`<p>Entre F e M há seis hastes em zero: cada uma é um zero no fim do número.</p>`, R`<p>Conte as hastes de F até M: cada uma é uma casa a mais.</p>`], resp: `${v}.`, sol: R`<p>Resolução: D, E, F = ${st[3]}${st[4]}${st[5]} seguidos de sete zeros (G a M): ${fmt(v)}.</p>`, py: pyVal(st, u) }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const u = p ? 9 : esc([6, 9]), v = Math.pow(10, u + 1);
        return { enun: R`<p>Com a haste das unidades em ${Z.LET[u]}, quantos números inteiros diferentes (contando o zero) cabem nas hastes A a ${Z.LET[u]}?</p>`, fig: fx(Z.vazio(13), u), num: { v, tol: 0 },
          dicas: [R`<p>São ${u + 1} hastes para a parte inteira, cada uma com 10 posições.</p>`, R`<p>Veja a segunda demonstração do U01.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${u + 1} hastes, 10 posições cada: 10^${u + 1} números, de 0 a ${"9".repeat(u + 1)}.</p>`, py: `10**${u + 1}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 24), st = sorteiaDig(r, 6, 4), u = 9, v = val(st, u), alvo = v * 1000;
        return { enun: R`<p>O ábaco vale ${fmt(v)} com as unidades em J. Sem mexer em conta nenhuma, como fazê-lo valer ${fmt(alvo)}?</p>`, fig: fx(st, u), ...Z.alts("escolhendo a haste M como a das unidades", ["escolhendo a haste G como a das unidades", "escolhendo a haste K como a das unidades", "não dá: é preciso mexer as contas", "escolhendo a haste A como a das unidades"], p),
          dicas: [R`<p>${fmt(alvo)} = ${fmt(v)} × 1000.</p>`, R`<p>Cada haste para a direita multiplica por 10.</p>`], resp: "escolhendo a haste M como a das unidades", sol: R`<p>Multiplicar por 1000 é andar três hastes para a direita com as unidades: de J para M.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Por que é útil a haste das unidades ser uma com ponto?</p>`, fig: fx(Z.estadoDe(4025, 12), 12), ...Z.alts("porque os outros pontos, a cada três hastes, passam a marcar os milhares, os milhões e assim por diante", ["porque só as hastes com ponto mostram algarismos", "porque a conta de 5 só vale nas hastes com ponto", "porque sem ponto o ábaco não lê o zero", "porque as hastes com ponto têm mais contas"], p),
        dicas: [R`<p>${N.wp_grupos.pt}</p>`, R`<p>De quanto em quanto há um ponto?</p>`], resp: "porque os outros pontos, a cada três hastes, passam a marcar os milhares, os milhões e assim por diante", sol: R`<p>${nota("wp_grupos")} Com as unidades num ponto, cada ponto à esquerda cai no começo de um grupo de três algarismos.</p>` }) }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 26), st = sorteiaDig(r, 7, 4), u = 9, v = val(st, u);
        return { enun: R`<p>As contas mostram algarismos de H a K, e a haste das unidades é a J. Quanto vale o ábaco? (Escreva com vírgula.)</p>`, fig: fx(st, u), num: { v, tol: 1e-9 },
          dicas: [R`<p>${N.wp_decimais.pt}</p>`, R`<p>A haste K, à direita das unidades, é a dos décimos.</p>`], resp: `${fmt(v)}.`, sol: R`<p>Resolução: contando a partir de J, J unidades (${st[9]}), I dezenas (${st[8]}), H centenas (${st[7]}); à direita, K décimos (${st[10]}). Valor: ${fmt(v)}.</p>`, py: pyVal(st, u) }; } }),
    ];
    const chefao = F.chefao({ titulo: "Uma figura, cinco valores",
      enun: R`<p>O ábaco mostra os algarismos 3, 0, 0, 7 nas hastes H, I, J, K e nada nas outras. (a) Escreva o valor para cada escolha de haste das unidades com ponto: G, J e M. (b) Qual é a razão entre o maior e o menor desses valores? (c) Mostre que, para qualquer figura e quaisquer duas escolhas de haste das unidades u₁ e u₂, a razão dos valores é 10^(u₂ − u₁).</p>`,
      fig: fx(Z.estadoDe(3007, 10), null),
      dicas: [R`<p>Com unidades em G, os algarismos de H a K ficam todos à direita das unidades.</p>`, R`<p>Em (c), escreva o valor como soma de aᵢ·10^(u − i) e ponha 10^u em evidência.</p>`],
      sol: R`<p><b>(a)</b> Unidades em G: 0,3007; em J: 300,7; em M: 300 700.</p><p><b>(b)</b> 300 700 ÷ 0,3007 = 1 000 000 = 10⁶ (de G para M são seis hastes).</p><p><b>(c)</b> Com unidades em $u$: $V(u) = \sum a_i\cdot 10^{u-i} = 10^{u}\sum a_i\cdot 10^{-i}$. A soma não depende de $u$. Logo $V(u_2)/V(u_1) = 10^{u_2-u_1}$.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Onde fica a vírgula?</div>
        <p class="q">Um soroban não tem vírgula nem marca de "aqui são as unidades". Como saber se uma figura vale 36, 3600 ou 0,36?</p></div>
        ${F.chute({ q: "Com as contas paradas, a haste das unidades passa de M para J (três hastes para a esquerda). O valor:", ops: ["fica 1000 vezes maior", "fica 1000 vezes menor", "não muda"], certa: 1, exp: "Cada algarismo perde três casas: as unidades viram milésimos. O valor fica dividido por 1000." })}`),
      F.secao("escolha", "Quem escolhe a haste das unidades", R`
        ${nota("wp_unidade")}${nota("wp_grupos")}
        <p>Nas figuras deste tema, os pontos ficam fixos em A, D, G, J e M (como no ábaco 3D do site) e o triângulo embaixo marca a haste escolhida para as unidades.</p>${fx(Z.estadoDe(8036, 12), 12)}
        ${F.demo("Mudar a haste das unidades multiplica por uma potência de 10", R`<p><b>Com números primeiro.</b> A figura acima vale 8036 com unidades em M. Com unidades em L, cada algarismo desce uma casa: 803,6, que é 8036 ÷ 10. Com unidades em J: 8,036 = 8036 ÷ 1000.</p>
          <p><b>Em geral.</b> Com os algarismos $a_i$ nas hastes $i$ e as unidades na haste $u$, o valor é $V(u) = \sum a_i\cdot 10^{u-i} = 10^{u}\cdot S$, com $S = \sum a_i\cdot 10^{-i}$, que não depende de $u$. Então $V(u+k) = 10^{k}\,V(u)$: andar $k$ hastes para a direita com as unidades multiplica por $10^{k}$; para a esquerda, divide.</p>`)}
        ${F.formula(R`V(u) = \sum_i a_i\cdot 10^{\,u-i},\qquad V(u+k) = 10^{k}\,V(u)`, "Valor com as unidades na haste u")}
        ${F.caixa("pegadinha", R`<p>Os zeros à <b>direita</b> do último algarismo e até as unidades contam (são as hastes vazias entre o número e o triângulo). Os zeros à <b>esquerda</b> do primeiro algarismo não contam. Quem se esquece disso lê 7 em vez de 7000 quando o número está longe das unidades.</p>`, "Hastes vazias que contam")}`),
      F.secao("virgula", "Números com vírgula: o exemplo da fonte", R`
        ${nota("wp_8036b")}${fx(Z.estadoDec("80.36", 9), 9)}${nota("wp_decimais")}
        ${F.formula(R`80{,}36 = 8\cdot 10^{1} + 0\cdot 10^{0} + 3\cdot 10^{-1} + 6\cdot 10^{-2}`, "As hastes à direita das unidades")}
        <p>Os números com vírgula voltam no U11, com contas. Aqui basta a ideia: a vírgula fica logo depois da haste escolhida como a das unidades.</p>
        ${F.caixa("fisico", R`<p>Antes de começar uma conta, quem usa o ábaco decide onde ficam as unidades, de olho nos pontos, e só então põe os números. É como escolher a escala de um gráfico antes de marcar os pontos: o desenho é o mesmo, a leitura depende da escala.</p>`, "Pense como quem calcula")}`),
      F.secao("varios", "Vários números ao mesmo tempo", R`${nota("wp_varios")}<p>Com hastes vazias no meio, um ábaco de 13 hastes guarda dois ou três números pequenos, cada um com as suas unidades. Os métodos de multiplicar e dividir dos temas U09 e U10 usam isso: um número fica à esquerda e a conta acontece à direita.</p>`),
      F.secao("treino", "Treino: escolher a haste", R`<p>As contas ficam paradas; você só escolhe a haste das unidades (botões A a M) até o ábaco valer o número pedido.</p><div id="lab-uni"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>Pergunta típica de quem treina ordem de grandeza: "esta figura vale quanto, se as unidades estão ali?" Saber passar de uma escolha de unidades para outra multiplicando ou dividindo por potências de 10 é o mesmo que trabalhar com notação científica: o algarismo é o mesmo, muda o expoente.</p>`)}
        ${F.caixa("ponte", R`<p>Na computação, os números de ponto flutuante fazem exatamente isto: guardam os algarismos (a mantissa) e, à parte, onde fica a vírgula (o expoente). Escolher a haste das unidades é escolher o expoente sem mexer na mantissa.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>A haste das unidades é escolhida; em geral, uma com ponto.</li><li>Os pontos à esquerda marcam milhares, milhões, bilhões.</li><li>Mudar a haste das unidades k hastes para a direita multiplica por 10^k.</li><li>Hastes vazias entre o número e as unidades são zeros que contam; à direita das unidades vêm os decimais.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    const e = document.getElementById("lab-uni"); e.outerHTML = F.lab("Escolher a haste das unidades", "lab-uni"); SIM.ablUnidade(document.getElementById("lab-uni"), F);
  },
});
