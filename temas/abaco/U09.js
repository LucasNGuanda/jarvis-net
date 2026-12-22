/* Ábaco U09 · Multiplicar.
   Fonte (SIM.ABL; Wikibooks "Traditional Abacus and Bead Arithmetic", capítulo "Multiplication", e Wikipedia "Soroban"; CC BY-SA 4.0):
   a multiplicação 345 × 6789 = 2342205 pelos 12 produtos parciais da expansão (SIM.ABL.MUL, mu_parciais); multiplicar e dividir são
   inversas (mu_inversas2); os métodos padrão só exigem a tabuada (wp_tabuada); a tabela "65 × 72 + 47", lida de trás para a frente,
   dá a arrumação usada aqui (o gerador tools/abaco/gera-abaco.py confere que o método do site passa pelos estados dessa tabela).
   Do site: a arrumação (multiplicador em A…, multiplicando a partir da haste "algarismos do multiplicador + 2", algarismos do
   multiplicando da direita para a esquerda), a fórmula da haste das unidades e as demonstrações. */
F.registrar("abaco/U09", {
  retoma: ["abaco/U05"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, MUL = SIM.ABL.MUL;
    const L = Z.LET, tabM = (c, de) => T.tabPassos(c.passos, { de: de || 0 });
    const sorteiaMul = (r, ax, ay) => [T.sorteio(r, Math.pow(10, ax - 1), Math.pow(10, ax) - 1), T.sorteio(r, Math.pow(10, ay - 1), Math.pow(10, ay) - 1)];
    const exNum = (n, nivel, ax, ay, extra = {}) => F.exercicio({ n, nivel, gerar: (p) => { const r = T.rnd(p, n), [x, y] = sorteiaMul(r, ax, ay), c = Z.multiplica(x, y);
      return { enun: R`<p>Faça ${x} × ${y} no ábaco (multiplicador ${y} em ${L.slice(0, String(y).length)}, multiplicando ${x} a partir da haste ${L[String(y).length + 2]}). Quanto dá?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: x * y, tol: 0 },
        dicas: [R`<p>Comece pelo último algarismo de ${x}: multiplique-o por cada algarismo de ${y} e some os produtos de dois algarismos nas hastes certas.</p>`, R`<p>O produto termina na haste ${L[c.ult]}.</p>`], resp: `${x * y}.`, sol: R`<p>Passo a passo:</p>${tabM(c)}<p>Lendo de ${L[c.ult - String(x * y).length + 1]} a ${L[c.ult]}: ${x * y}.</p>`, py: `${x} * ${y}` }; } });

    const ex65 = Z.multiplica(65, 72);
    const exemplos = F.exemplo({ titulo: "Multiplicar no ábaco", casos: [
      { nome: "65 × 72, a arrumação da fonte", gerar: (p) => ({ enun: R`<p>Faça 65 × 72.</p>`, fig: Z.fig(ex65.passos[0].estado, { D, letras: true, digitos: true }),
        passos: [R`<p>(i) Multiplicador 72 em AB; multiplicando 65 em EF (duas hastes vazias no meio).</p>`, R`<p>(ii) Começa pelo 5 (o último): 5 × 7 = 35 em GH, 5 × 2 = 10 em HI; zera F. Depois o 6: 6 × 7 = 42 em FG, 6 × 2 = 12 em GH; zera E.</p>${tabM(ex65)}`, R`<p>(iii) O produto fica em F a I: <b>4680</b>.</p>`], resp: "4680" }) },
      { nome: "Um sorteado de 3 por 1", gerar: (p) => { const r = T.rnd(p, 2), [x, y] = sorteiaMul(r, 3, 1), c = Z.multiplica(x, y);
        return { enun: R`<p>Faça ${x} × ${y}.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }),
          passos: [R`<p>(i) ${y} em A; ${x} a partir de D.</p>`, R`<p>(ii) Da direita para a esquerda, cada algarismo de ${x} vezes ${y}, com as unidades duas hastes à direita dele:</p>${tabM(c)}`, R`<p>(iii) Resultado: <b>${x * y}</b> (unidades na haste ${L[c.ult]}).</p>`], resp: String(x * y) }; } },
      { nome: "345 × 6789: os 12 produtos parciais", gerar: (p) => ({ enun: R`<p>A fonte faz ${MUL[0]} × ${MUL[1]}.</p>`, fig: Z.fig(Z.estadoDe(MUL[2], 12), { D, letras: true, digitos: true, uni: 12 }),
        passos: [R`<p>(i) ${nota("mu_parciais")}</p>`, R`<p>(ii) São 3 × 4 = 12 produtos de um algarismo por um algarismo, cada um com o seu lugar: o de 3 (centenas) por 6 (milhares) vale 18 × 10⁵.</p>`, R`<p>(iii) A soma dos 12 dá <b>${Z.fmt(MUL[2])}</b>, como na fonte (o site conferiu: ${Z.fmt(MUL[0] * MUL[1])}).</p>`], resp: Z.fmt(MUL[2]) }) },
    ] });

    const exs = [
      exNum(1, "Físico", 2, 1),
      exNum(2, "Físico", 2, 2),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 3), a = T.sorteio(r, 2, 5), b = T.sorteio(r, 2, 4);
        return { enun: R`<p>Quantos produtos parciais (algarismo × algarismo) há ao multiplicar um número de ${a} algarismos por um de ${b}?</p>`, fig: Z.fig(Z.vazio(13), { D, letras: true }), num: { v: a * b, tol: 0 },
          dicas: [R`<p>Cada algarismo de um vezes cada algarismo do outro.</p>`, R`<p>A fonte: 345 × 6789 tem 12.</p>`], resp: `${a * b}.`, sol: R`<p>Resolução: ${a} × ${b} = ${a * b} produtos parciais.</p>`, py: `${a} * ${b}` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const m = p ? 2 : 1 + Math.floor(Math.random() * 3);
        return { enun: R`<p>Com um multiplicador de ${m} ${m === 1 ? "algarismo" : "algarismos"} posto a partir da haste A, em que haste começa o multiplicando, na arrumação deste tema?</p>`, fig: Z.fig(Z.vazio(13), { D, letras: true }), ...Z.alts(L[m + 2], ["A", "B", "C", "D", "E", "F", "G"].filter((x) => x !== L[m + 2]), p),
          dicas: [R`<p>Depois do multiplicador ficam duas hastes vazias.</p>`, R`<p>O multiplicador ocupa ${L.slice(0, m)}.</p>`], resp: L[m + 2], sol: R`<p>Multiplicador em ${L.slice(0, m)}, duas vazias (${L[m]}, ${L[m + 1]}), multiplicando a partir de ${L[m + 2]}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 5), [x, y] = sorteiaMul(r, 2, 2), c = Z.multiplica(x, y);
        return { enun: R`<p>Fazendo ${x} × ${y} nesta arrumação, em que haste ficam as unidades do produto?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), ...Z.alts(L[c.ult], L.slice(4, 12).split("").filter((x) => x !== L[c.ult]), p),
          dicas: [R`<p>O produto do último algarismo do multiplicando pelo último do multiplicador tem as unidades na haste "último do multiplicando + algarismos do multiplicador + 1".</p>`, R`<p>Último algarismo de ${x} está em ${L[c.ult - 3]}.</p>`], resp: L[c.ult], sol: R`<p>Último algarismo do multiplicando em ${L[c.ult - 3]}; mais 2 + 1 = 3 hastes: ${L[c.ult]}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Para a Wikipedia, os métodos padrão de multiplicar e dividir no soroban exigem:</p>`, fig: Z.fig(Z.multiplica(65, 72).passos[0].estado, { D, letras: true }), ...Z.alts("só a tabuada", ["decorar 150 regras de multiplicar", "um ábaco com mais de 13 hastes", "fazer a conta antes no papel", "as tabelas de logaritmos"], p),
        dicas: [R`<p>Cada passo é um produto de dois algarismos.</p>`, R`<p>${nota("wp_tabuada")}</p>`], resp: "só a tabuada", sol: R`<p>${nota("wp_tabuada")} Cada passo soma um produto de dois algarismos, que vem da tabuada.</p>` }) }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 7), [x, y] = sorteiaMul(r, 2, 2), a = x % 10, b = Math.floor(y / 10);
        return { enun: R`<p>Fazendo ${x} × ${y}, qual é o primeiro produto de dois algarismos que se soma no ábaco?</p>`, fig: Z.fig(Z.multiplica(x, y).passos[0].estado, { D, letras: true, digitos: true }), num: { v: a * b, tol: 0 },
          dicas: [R`<p>Começa-se pelo último algarismo do multiplicando.</p>`, R`<p>E pelo primeiro do multiplicador.</p>`], resp: `${a * b}.`, sol: R`<p>Resolução: ${a} × ${b} = ${a * b}.</p>`, py: `${a} * ${b}` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 8), [x, y] = sorteiaMul(r, T.sorteio(r, 2, 3), 2), c = Z.multiplica(x, y), n = c.passos.length - 1;
        return { enun: R`<p>Na conta guiada de ${x} × ${y}, quantos passos há (cada produto somado é um passo, e zerar um algarismo do multiplicando também)?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>Para cada algarismo de ${x}: ${String(y).length} produtos e um "zerar".</p>`, R`<p>${String(x).length} algarismos.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${String(x).length} × (${String(y).length} + 1) = ${n}.</p>`, py: `${String(x).length} * (${String(y).length} + 1)` }; } }),
      exNum(9, "Físico", 3, 1),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => ({ enun: R`<p>A fonte diz que multiplicar e dividir são operações inversas. O que isso permite?</p>`, fig: Z.fig(Z.multiplica(65, 72).estado, { D, letras: true, digitos: true }), ...Z.alts("conferir uma multiplicação dividindo o produto pelo multiplicador (e vice-versa)", ["multiplicar só com subtrações", "trocar a ordem das hastes", "dividir sem a tabuada", "pular os produtos parciais"], p),
        dicas: [R`<p>Inversa = uma desfaz a outra.</p>`, R`<p>${nota("mu_inversas2")}</p>`], resp: "conferir uma multiplicação dividindo o produto pelo multiplicador (e vice-versa)", sol: R`<p>${nota("mu_inversas2")} A tabela da fonte com 65 × 72 + 47 é, lida ao contrário, uma divisão: é daí que o site tirou a arrumação.</p>` }) }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Faça a conta da fonte: ${MUL[0]} × ${MUL[1]}.</p>`, fig: Z.fig(Z.multiplica(MUL[0], MUL[1]).passos[0].estado, { D, letras: true, digitos: true }), num: { v: MUL[2], tol: 0 },
        dicas: [R`<p>12 produtos parciais.</p>`, R`<p>Comece por 5 × 6, 5 × 7, 5 × 8, 5 × 9.</p>`], resp: `${MUL[2]}.`, sol: R`<p>Resolução: soma dos 12 produtos, ${Z.fmt(MUL[2])}, como a fonte escreve.</p>`, py: `${MUL[0]} * ${MUL[1]}` }) }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 12), [x, y] = sorteiaMul(r, T.sorteio(r, 2, 4), T.sorteio(r, 2, 3)), n = String(x * y).length;
        return { enun: R`<p>Quantos algarismos tem ${x} × ${y}? (Sem fazer a conta inteira: pense nos limites.)</p>`, fig: Z.fig(Z.multiplica(x, y).passos[0].estado, { D, letras: true, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>Um número de a algarismos está entre 10^(a−1) e 10^a.</p>`, R`<p>O produto tem a + b ou a + b − 1 algarismos; olhe os primeiros algarismos.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${x} × ${y} = ${x * y}: ${n} algarismos (entre ${String(x).length + String(y).length - 1} e ${String(x).length + String(y).length}).</p>`, py: `len([j for j in range(20) if ${x} * ${y} >= 10**j])` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13), a = T.sorteio(r, 2, 9), b = T.sorteio(r, 2, 9), ea = T.sorteio(r, 1, 3), eb = T.sorteio(r, 1, 3), x = a * Math.pow(10, ea), y = b * Math.pow(10, eb);
        return { enun: R`<p>Para fazer ${Z.fmt(x)} × ${Z.fmt(y)}, multiplica-se ${a} × ${b} no ábaco e depois escolhe-se a haste das unidades (U02). Quanto dá?</p>`, fig: Z.fig(Z.estadoDe(a * b, 12), { D, letras: true, uni: 12 }), num: { v: x * y, tol: 0 },
          dicas: [R`<p>${a} × ${b} = ${a * b}.</p>`, R`<p>Os zeros: ${ea} + ${eb}. Basta mudar a haste das unidades ${ea + eb} hastes para a direita.</p>`], resp: `${x * y}.`, sol: R`<p>Resolução: ${a * b} seguido de ${ea + eb} zeros: ${Z.fmt(x * y)}.</p>`, py: `${x} * ${y}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 14), [x, y] = sorteiaMul(r, 3, 2), X = String(x), i = T.sorteio(r, 0, 2), j = T.sorteio(r, 0, 1), pi = String(y).length + 2 + i, h = pi + 2 + j;
        return { enun: R`<p>Fazendo ${x} × ${y}, o algarismo ${X[i]} de ${x} (na haste ${L[pi]}) vezes o algarismo ${String(y)[j]} de ${y}: em que haste ficam as unidades desse produto parcial?</p>`, fig: Z.fig(Z.multiplica(x, y).passos[0].estado, { D, letras: true, digitos: true }), ...Z.alts(L[h], L.slice(4, 13).split("").filter((c) => c !== L[h]), p),
          dicas: [R`<p>Com o 1º algarismo do multiplicador, as unidades ficam 2 hastes à direita do algarismo do multiplicando.</p>`, R`<p>Cada algarismo seguinte do multiplicador anda uma haste.</p>`], resp: L[h], sol: R`<p>Haste ${L[pi]} + 2 + ${j} = ${L[h]}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), [x, y] = sorteiaMul(r, 3, 2), d = x % 10, c = Z.multiplica(x, y), st = c.passos[String(y).length + 1].estado, v = d * y;
        return { enun: R`<p>Na conta de ${x} × ${y}, a figura mostra o ábaco logo depois de zerar o último algarismo do multiplicando. Que número está na parte do produto (lendo com as unidades na haste ${L[c.ult]})?</p>`, fig: Z.fig(st, { D, letras: true, digitos: true }), num: { v, tol: 0 },
          dicas: [R`<p>Até aqui só se usou o algarismo ${d}.</p>`, R`<p>${d} × ${y}.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${d} × ${y} = ${v}, com as unidades em ${L[c.ult]}.</p>`, py: `${d} * ${y}` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Faça 12345679 × 9 no papel ou no ábaco (o multiplicando tem 8 algarismos: em 13 hastes, ele cabe com o 9 em A). Quanto dá?</p>`, fig: Z.fig(Z.multiplica(12345679, 9).passos[0].estado, { D, letras: true, digitos: true }), num: { v: 12345679 * 9, tol: 0 },
        dicas: [R`<p>12345679 × 9 = 12345679 × 10 − 12345679.</p>`, R`<p>Compare com o exercício 123456789 do U06.</p>`], resp: `${12345679 * 9}.`, sol: R`<p>Resolução: 123456790 − 12345679 = 111111111.</p>`, py: "12345679 * 9" }) }),
    ];
    const chefao = F.chefao({ titulo: "Por que a arrumação nunca atropela",
      enun: R`<p>Na arrumação deste tema (multiplicador de m algarismos em A…, multiplicando nas hastes p₀, p₀ + 1, …, p₁, com p₀ = m + 2), mostre que: (a) depois de usar os algarismos das hastes p, p + 1, …, p₁, o número na parte do produto é (o pedaço do multiplicando dessas hastes) × multiplicador, com as unidades em p₁ + m + 1; (b) esse número cabe nas hastes p + 1 a p₁ + m + 1, então nunca encosta no algarismo da haste p, que ainda vai ser usado; (c) no fim, o produto inteiro fica nas hastes p₀ + 1 a p₁ + m + 1.</p>`,
      fig: Z.fig(ex65.passos[0].estado, { D, letras: true, digitos: true }),
      dicas: [R`<p>Use a distributiva e o lugar de cada produto parcial: algarismo da haste q vezes algarismo j do multiplicador tem as unidades em q + 2 + j.</p>`, R`<p>Um número de k algarismos vezes um de m tem no máximo k + m algarismos.</p>`],
      sol: R`<p><b>(a)</b> O algarismo da haste $q$ vale $a_q\cdot 10^{p_1 - q}$; o $j$-ésimo do multiplicador (de $m$) vale $b_j\cdot 10^{m - 1 - j}$. O produto vale $a_q b_j\cdot 10^{(p_1 - q) + (m - 1 - j)}$ e tem as unidades na haste $p_1 + m + 1 - (p_1 - q) - (m - 1 - j) = q + 2 + j$, que é onde o método o soma. Somando todos os $q \ge p$: (pedaço) × multiplicador, com unidades em $p_1 + m + 1$.</p><p><b>(b)</b> O pedaço tem $k = p_1 - p + 1$ algarismos; vezes $m$ algarismos, no máximo $k + m$ algarismos, que ocupam no máximo as hastes de $p_1 + m + 1 - (k + m) + 1 = p + 1$ até $p_1 + m + 1$. Nada chega à haste $p$, nem por vai-um.</p><p><b>(c)</b> Com $p = p_0$: o produto inteiro está em $p_0 + 1$ a $p_1 + m + 1$. (Para 65 × 72: F a I.)</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Multiplicar com a tabuada</div>
        <p class="q">O ábaco só sabe somar e tirar. Como se multiplica nele?</p></div>
        ${F.chute({ q: "Para fazer 65 × 72 no ábaco, o que se soma?", ops: ["os 4 produtos 5×7, 5×2, 6×7, 6×2, cada um no seu lugar", "72 sessenta e cinco vezes", "65 + 72 e depois se multiplica"], certa: 0, exp: "(60 + 5)(70 + 2) tem 4 produtos de um algarismo por um algarismo; cada um entra nas hastes do seu valor. Só a tabuada e somas." })}`),
      F.secao("parciais", "Multiplicar = somar produtos parciais", R`
        ${nota("so_so")}${nota("mu_parciais")}
        ${F.demo("A multiplicação é a soma dos produtos de algarismos", R`<p><b>Com números primeiro.</b> 65 × 72 = (60 + 5)(70 + 2) = 60·70 + 60·2 + 5·70 + 5·2 = 4200 + 120 + 350 + 10 = 4680.</p>
          <p><b>Em geral.</b> Com $x = \sum_i a_i\,10^{i}$ e $y = \sum_j b_j\,10^{j}$, a distributiva dá $xy = \sum_i\sum_j a_i b_j\,10^{i+j}$: um produto de dois algarismos (tabuada) para cada par, posto na casa $10^{i+j}$. Somar todos, cada um no seu lugar, é só soma no ábaco.</p>`)}
        ${F.formula(R`\Bigl(\sum_i a_i\,10^{i}\Bigr)\Bigl(\sum_j b_j\,10^{j}\Bigr) = \sum_{i,j} a_i b_j\,10^{\,i+j}`, "Produtos parciais")}
        ${nota("wp_tabuada")}`),
      F.secao("arrumacao", "A arrumação no ábaco", R`
        <p>A fonte faz 65 × 72 + 47 numa tabela e depois a desfaz (dividindo). Lendo essa tabela de trás para a frente, o site tirou esta arrumação: multiplicador em A…, duas hastes vazias, multiplicando; cada algarismo do multiplicando, da direita para a esquerda, vezes cada algarismo do multiplicador, somado com as unidades 2 + j hastes à direita dele; depois, o algarismo é zerado. (A arrumação é leitura do site, e o gerador confere que o método passa pelos estados da tabela da fonte.)</p>${Z.fig(ex65.passos[0].estado, { D, letras: true, digitos: true })}
        ${F.formula(R`\text{unidades do produto na haste } p_1 + m + 1`, "Onde termina o produto (p₁ = último algarismo do multiplicando, m = algarismos do multiplicador)")}
        ${F.caixa("pegadinha", R`<p>O produto parcial tem sempre <b>dois</b> algarismos no ábaco: 5 × 2 = 10 entra como "1" e "0" em duas hastes, e 2 × 3 = 06 entra como "0" e "6". Quem põe o 6 na haste do "0" desloca tudo uma casa e erra o produto por um fator 10.</p>`, "Dois algarismos, sempre")}
        ${F.caixa("fisico", R`<p>Quem calcula diz a tabuada baixinho ("cinco sete, trinta e cinco") e a mão já vai às duas hastes. A ordem fixa (último algarismo do multiplicando primeiro, multiplicador da esquerda para a direita) faz cada produto cair uma haste à direita do anterior.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Os produtos parciais numa tabela, e multiplicações guiadas no ábaco 3D (o laboratório anda quando você chega em cada passo).</p><div id="lab-parc"></div><div id="lab-guia-x"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>A conta 12345679 × 9 = 111111111 (exercício 16) e outras parecidas aparecem em problemas de "achar o número": por que 12345679 × 18 = 222222222? Pensar em produtos parciais e em × 10 − 1 resolve todos.</p>`)}
        ${F.caixa("ponte", R`<p>Os produtos parciais são a multiplicação de polinômios: trocando 10 por uma variável t, $(\sum a_i t^i)(\sum b_j t^j)$ tem os coeficientes $\sum a_i b_{k-i}$ (a convolução). Os computadores multiplicam números enormes exatamente assim, com truques (Karatsuba, transformada de Fourier) para fazer menos produtos parciais.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Multiplicar = somar os produtos de algarismos, cada um no seu lugar.</li><li>Arrumação: multiplicador em A…, duas vazias, multiplicando.</li><li>Último algarismo do multiplicando primeiro; produto com unidades 2 + j hastes à direita; depois, zere.</li><li>O produto termina na haste p₁ + m + 1.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-parc"); e.outerHTML = F.lab("Os produtos parciais", "lab-parc"); SIM.ablParciais(document.getElementById("lab-parc"), F);
    e = document.getElementById("lab-guia-x"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-x"); SIM.abGuia(document.getElementById("lab-guia-x"), F, { gera: SIM.abGeraConta.mul({ x0: 12, x1: 999, y0: 2, y1: 99 }) });
  },
});
