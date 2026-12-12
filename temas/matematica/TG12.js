/* Matemática TG12 · Hexágono Trigonométrico (secante, cossecante, cotangente e as identidades).
   Pedido do autor (12/12/2026): tema novo, logo depois do TG03, sem renumerar os outros.
   O desenho: 1 no centro; em cima sen e cos; no meio tg e cotg; embaixo sec e cossec. Desenho próprio do site (SIM.tg.hexFig).
   Contas conferidas em Python (tools/matematica/confere-ge.py, bloco TG12): as 24 relações do hexágono (3 inversas, 6 produtos de vizinhos,
   12 quocientes, 3 pitagóricas) em 356 ângulos inteiros e a 0,001° dos pontos em que alguma função não existe; a tabela de 30°, 45° e 60° contra
   as raízes; as 13 expressões de simplificar; os ternos pitagóricos dos exercícios; tg + cotg = k ⇒ sec² + cossec² = k²; sec − tg = d ⇒
   sec = (d + 1/d)/2; a sequência de período 6 do chefão; mínimo de tg² + cotg² = 2.
   Nos exercícios com sorteio, o campo py repete a conta por outro caminho (tests/tvaria.js + tools/confere-py.py). */
F.registrar("matematica/TG12", {
  retoma: ["TG03", "TG02"],
  html(F) {
    const R = String.raw, M = SIM.mb, A = SIM.al, T = SIM.tg, { ri } = A, esc = F.escolha, t = T.hexTex;
    const nt = (v, d = 3) => F.nt(+(+v).toFixed(d)), N = (v, d = 3) => F.n(+(+v).toFixed(d));
    const num = (v) => ({ v, tol: 0.001, un: "", abs: 0.005 });
    const fr = (a, b) => `\\dfrac{${a}}{${b}}`, sf = (s, a, b) => (s < 0 ? "-" : "") + fr(a, b), st = (s, a, b) => (s < 0 ? "−" : "") + a + "/" + b;
    const hx = (o) => T.hexFig(o || {}, D), ciclo = (o) => T.ciclo(o, D), QD = ["sobre um eixo", "1º", "2º", "3º", "4º"];
    const SIN = { sen: [0, 1, 1, -1, -1], cos: [0, 1, -1, -1, 1], tg: [0, 1, -1, 1, -1] };
    SIN.cossec = SIN.sen; SIN.sec = SIN.cos; SIN.cotg = SIN.tg;
    const TER = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [20, 21, 29]];
    /* os seis valores para o terno (a, b, c) no quadrante q: sen = ±a/c, cos = ±b/c */
    const seis = (a, b, c, q) => { const P = { sen: [a, c], cos: [b, c], tg: [a, b], cotg: [b, a], sec: [c, b], cossec: [c, a] }, o = {}; T.HEX.forEach((id) => { const s = SIN[id][q], [n, d] = P[id]; o[id] = { s, n, d, v: s * n / d, tex: sf(s, n, d), txt: st(s, n, d) }; }); return o; };
    const angDe = (a, b, q) => { const al = Math.atan2(a, b) * 180 / Math.PI; return [0, al, 180 - al, 180 + al, 360 - al][q]; };
    const sinal = (s) => (s > 0 ? "positivo" : "negativo"), POOL = T.HEX_POOL;
    const tri = { cima: ["sen", "cos", "um"], esq: ["tg", "um", "sec"], dir: ["um", "cotg", "cossec"] };
    const regraFig = (id, tipo) => { const r = T.hexRegra(id, tipo); return hx({ forte: id, acesos: r.usa, arestas: r.arestas, tris: r.tris }); };
    const E30 = T.hexExato(30), E45 = T.hexExato(45), E60 = T.hexExato(60);

    const exemplos = F.exemplo({ titulo: "O hexágono em uso, passo a passo", casos: [
      { nome: "As outras cinco a partir de uma", gerar: (p) => { const [a, b, c] = p ? [3, 4, 5] : esc(TER.slice(2)), q = p ? 1 : ri(1, 4), S = seis(a, b, c, q);
        return { enun: R`<p>Sabe-se que $${t("tg")} = ${S.tg.tex}$ e que θ está no ${QD[q]} quadrante. Calcule as outras cinco funções.</p>`, fig: hx({ forte: "tg" }),
          passos: [R`<p>(i) <b>Oposta pelo centro</b>: a cotangente é a inversa da tangente. $${t("cotg")} = ${S.cotg.tex}$.</p>`,
            R`<p>(ii) <b>Triângulo da esquerda</b> (tg, 1, sec): $${t("sec", 2)} = ${t("tg", 2)} + 1 = ${fr(a * a, b * b)} + 1 = ${fr(c * c, b * b)}$.</p>`,
            R`<p>(iii) <b>Sinal.</b> Há dois números com esse quadrado. No ${QD[q]} quadrante o cosseno é ${sinal(S.cos.s)}, e a secante tem o sinal do cosseno: $${t("sec")} = ${S.sec.tex}$.</p>`,
            R`<p>(iv) <b>Oposta</b> da secante: $${t("cos")} = ${S.cos.tex}$.</p>`,
            R`<p>(v) <b>Produto dos vizinhos</b>: o seno fica entre a tangente e o cosseno. $${t("sen")} = ${t("tg")} \cdot ${t("cos")} = \left(${S.tg.tex}\right) \cdot \left(${S.cos.tex}\right) = ${S.sen.tex}$.</p>`,
            R`<p>(vi) <b>Oposta</b> do seno: $${t("cossec")} = ${S.cossec.tex}$. Conferindo com o triângulo de cima: $${fr(a * a, c * c)} + ${fr(b * b, c * c)} = 1$.</p>`],
          resp: `cotg = ${S.cotg.txt}; sec = ${S.sec.txt}; cos = ${S.cos.txt}; sen = ${S.sen.txt}; cossec = ${S.cossec.txt}` }; } },
      { nome: "Simplificar uma expressão", gerar: (p) => { const k = p ? 0 : ri(0, 2);
        const C = [
          { e: R`\left(${t("sec")} - ${t("cos")}\right) \cdot ${t("cotg")}`, r: t("sen"), rt: "sen θ", fig: regraFig("sec", "inv"), ps: [
            R`<p>(i) A secante é a oposta do cosseno: $${t("sec")} = \dfrac{1}{${t("cos")}}$.</p>`,
            R`<p>(ii) Junte numa fração só: $${t("sec")} - ${t("cos")} = \dfrac{1 - ${t("cos", 2)}}{${t("cos")}}$.</p>`,
            R`<p>(iii) Triângulo de cima: $1 - ${t("cos", 2)} = ${t("sen", 2)}$. Então a diferença vale $\dfrac{${t("sen", 2)}}{${t("cos")}} = ${t("sen")} \cdot ${t("tg")}$.</p>`,
            R`<p>(iv) Multiplique pela cotangente: $${t("sen")} \cdot ${t("tg")} \cdot ${t("cotg")}$. Tangente e cotangente são opostas, o produto delas é 1.</p>`,
            R`<p>(v) Sobra $${t("sen")}$. Vale onde $${t("sen")} \ne 0$ e $${t("cos")} \ne 0$ (senão a expressão do começo não existe).</p>`] },
          { e: R`\left(${t("cossec")} - ${t("sen")}\right) \cdot ${t("tg")}`, r: t("cos"), rt: "cos θ", fig: regraFig("cossec", "inv"), ps: [
            R`<p>(i) A cossecante é a oposta do seno: $${t("cossec")} = \dfrac{1}{${t("sen")}}$.</p>`,
            R`<p>(ii) Junte numa fração só: $${t("cossec")} - ${t("sen")} = \dfrac{1 - ${t("sen", 2)}}{${t("sen")}}$.</p>`,
            R`<p>(iii) Triângulo de cima: $1 - ${t("sen", 2)} = ${t("cos", 2)}$. Então a diferença vale $\dfrac{${t("cos", 2)}}{${t("sen")}} = ${t("cos")} \cdot ${t("cotg")}$.</p>`,
            R`<p>(iv) Multiplique pela tangente: $${t("cos")} \cdot ${t("cotg")} \cdot ${t("tg")}$. Tangente e cotangente são opostas, o produto delas é 1.</p>`,
            R`<p>(v) Sobra $${t("cos")}$. Vale onde $${t("sen")} \ne 0$ e $${t("cos")} \ne 0$.</p>`] },
          { e: R`\left(${t("tg")} + ${t("cotg")}\right) \cdot ${t("sen")}`, r: t("sec"), rt: "sec θ", fig: regraFig("tg", "quo"), ps: [
            R`<p>(i) Escreva tudo com seno e cosseno: $${t("tg")} = \dfrac{${t("sen")}}{${t("cos")}}$ e $${t("cotg")} = \dfrac{${t("cos")}}{${t("sen")}}$.</p>`,
            R`<p>(ii) Some as frações: $${t("tg")} + ${t("cotg")} = \dfrac{${t("sen", 2)} + ${t("cos", 2)}}{${t("sen")} \cdot ${t("cos")}}$.</p>`,
            R`<p>(iii) Triângulo de cima: o numerador vale 1. A soma é $\dfrac{1}{${t("sen")} \cdot ${t("cos")}}$.</p>`,
            R`<p>(iv) Multiplique pelo seno: o seno de cima cancela o de baixo e sobra $\dfrac{1}{${t("cos")}}$.</p>`,
            R`<p>(v) A oposta do cosseno é a secante: o resultado é $${t("sec")}$. Vale onde $${t("sen")} \ne 0$ e $${t("cos")} \ne 0$.</p>`] }][k];
        return { enun: R`<p>Simplifique $${C.e}$.</p>`, fig: C.fig, passos: C.ps, resp: C.rt }; } },
      { nome: "Provar uma identidade", gerar: (p) => { const k = p ? 0 : ri(0, 2);
        const C = [
          { e: R`${t("tg")} + ${t("cotg")} = ${t("sec")} \cdot ${t("cossec")}`, fig: hx({ acesos: ["tg", "cotg", "sec", "cossec"] }), ps: [
            R`<p>(i) Para provar uma identidade, parta de <b>um lado</b> e chegue ao outro. Aqui, do lado esquerdo.</p>`,
            R`<p>(ii) Com seno e cosseno: $${t("tg")} + ${t("cotg")} = \dfrac{${t("sen")}}{${t("cos")}} + \dfrac{${t("cos")}}{${t("sen")}}$.</p>`,
            R`<p>(iii) Mesmo denominador: $\dfrac{${t("sen", 2)} + ${t("cos", 2)}}{${t("sen")} \cdot ${t("cos")}} = \dfrac{1}{${t("sen")} \cdot ${t("cos")}}$ (triângulo de cima).</p>`,
            R`<p>(iv) Separe em dois fatores: $\dfrac{1}{${t("cos")}} \cdot \dfrac{1}{${t("sen")}} = ${t("sec")} \cdot ${t("cossec")}$ (opostas pelo centro). ∎</p>`,
            R`<p>(v) Conferindo em 45°: $2 = \sqrt{2} \cdot \sqrt{2}$. Um número não prova a identidade, mas acusaria um erro de conta.</p>`] },
          { e: R`${t("sec", 2)} + ${t("cossec", 2)} = ${t("sec", 2)} \cdot ${t("cossec", 2)}`, fig: hx({ acesos: ["sec", "cossec"] }), ps: [
            R`<p>(i) Parta do lado esquerdo e escreva com seno e cosseno: $\dfrac{1}{${t("cos", 2)}} + \dfrac{1}{${t("sen", 2)}}$.</p>`,
            R`<p>(ii) Mesmo denominador: $\dfrac{${t("sen", 2)} + ${t("cos", 2)}}{${t("cos", 2)} \cdot ${t("sen", 2)}}$.</p>`,
            R`<p>(iii) Triângulo de cima: o numerador vale 1.</p>`,
            R`<p>(iv) $\dfrac{1}{${t("cos", 2)}} \cdot \dfrac{1}{${t("sen", 2)}} = ${t("sec", 2)} \cdot ${t("cossec", 2)}$. ∎</p>`,
            R`<p>(v) Conferindo em 45°: $2 + 2 = 2 \cdot 2$.</p>`] },
          { e: R`${t("sec", 4)} - ${t("tg", 4)} = ${t("sec", 2)} + ${t("tg", 2)}`, fig: hx({ tris: [tri.esq], acesos: ["tg", "sec"] }), ps: [
            R`<p>(i) O lado esquerdo é uma diferença de quadrados: $a^2 - b^2 = (a - b)(a + b)$, com $a = ${t("sec", 2)}$ e $b = ${t("tg", 2)}$.</p>`,
            R`<p>(ii) $${t("sec", 4)} - ${t("tg", 4)} = \left(${t("sec", 2)} - ${t("tg", 2)}\right)\left(${t("sec", 2)} + ${t("tg", 2)}\right)$.</p>`,
            R`<p>(iii) Triângulo da esquerda: $${t("tg", 2)} + 1 = ${t("sec", 2)}$, isto é, $${t("sec", 2)} - ${t("tg", 2)} = 1$.</p>`,
            R`<p>(iv) O primeiro fator vale 1, e sobra $${t("sec", 2)} + ${t("tg", 2)}$. ∎</p>`,
            R`<p>(v) Conferindo em 45°: $4 - 1 = 2 + 1$.</p>`] }][k];
        return { enun: R`<p>Prove que $${C.e}$, em todo ângulo em que os dois lados existem.</p>`, fig: C.fig, passos: C.ps, resp: "demonstrado" }; } },
    ] });

    const simp = (n, nivel, lv, p0) => F.exercicio({ n, nivel, gerar: (p) => { const ids = T.HEX_SIMP.map((x, i) => i).filter((i) => T.HEX_SIMP[i][3] === lv), i = p ? ids[p0] : esc(ids), [e, , certa] = T.HEX_SIMP[i];
      return { enun: R`<p>Nos ângulos em que a expressão existe, $${e}$ é igual a:</p>`, fig: hx(lv === 1 ? { tris: [tri.cima, tri.esq, tri.dir] } : {}), ...A.opT(POOL[certa][0], T.hexErradas(i).map((k) => POOL[k][0]), p), resp: `$${POOL[certa][0]}$`,
        dicas: [R`<p>Quando o hexágono não resolve de imediato, escreva tudo com seno e cosseno.</p>`, lv === 1 ? R`<p>Procure um dos três triângulos: $1 - ${t("cos", 2)} = ${t("sen", 2)}$, $${t("sec", 2)} - 1 = ${t("tg", 2)}$, $${t("cossec", 2)} - 1 = ${t("cotg", 2)}$. Produto de três vértices seguidos: o do meio é o produto dos outros dois.</p>` : R`<p>Depois de somar as frações, aparece $${t("sen", 2)} + ${t("cos", 2)} = 1$ ou $1 - ${t("cos", 2)} = ${t("sen", 2)}$.</p>`],
        sol: R`<p>Com seno e cosseno (secante $= \frac{1}{\cos}$, cossecante $= \frac{1}{\operatorname{sen}}$, tangente $= \frac{\operatorname{sen}}{\cos}$, cotangente $= \frac{\cos}{\operatorname{sen}}$), usando $${t("sen", 2)} + ${t("cos", 2)} = 1$ onde aparecer, a expressão se reduz a $${POOL[certa][0]}$. Conferindo em 60°, com sen = √3/2 e cos = 1/2: a expressão vale ${nt(T.HEX_SIMP[i][1](T.hexVal(60)))}, e a resposta também vale ${nt(POOL[certa][1](T.hexVal(60)))}.</p>` }; } });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const id = p ? "sen" : esc(["sen", "cos", "tg"]), op = T.hexOp(id), [a, b, c] = p ? [3, 4, 5] : esc(TER), q = p ? 1 : ri(1, 4), S = seis(a, b, c, q), o = S[op];
        return { enun: R`<p>Sabe-se que $${t(id)} = ${S[id].tex}$. Quanto vale $${t(op)}$?</p>`, fig: hx({ forte: op, acesos: [id], arestas: [[id, "um"], ["um", op]] }), ...A.opT(o.tex, [S[id].tex, sf(-o.s, o.n, o.d), sf(-o.s, o.d, o.n), sf(o.s, o.n + o.d, o.d), sf(o.s, o.d, o.n + o.d)], p), resp: o.txt,
          dicas: [R`<p>No hexágono, ${T.HEXF[op].nome} e ${T.HEXF[id].nome} estão em vértices opostos pelo centro.</p>`, R`<p>Opostos pelo centro são inversos: o produto deles é 1. Inverter uma fração é trocar numerador e denominador; o sinal fica.</p>`],
          sol: R`<p>$${t(op)} = \dfrac{1}{${t(id)}} = ${o.tex}$. O sinal não muda: um número e o inverso dele têm o mesmo sinal.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const id = p ? "sec" : esc(["sec", "cossec", "cotg"]), op = T.hexOp(id), x = p ? 2.5 : esc(id === "cotg" ? [0.5, 0.25, 4, -2, -0.8, 1.6] : [1.25, 2, 2.5, 4, -1.6, 5, -8]), v = 1 / x;
        return { enun: R`<p>Num certo ângulo, $${t(id)} = ${N(x)}$. Calcule $${t(op)}$.</p>`, fig: hx({ forte: op, acesos: [id], arestas: [[id, "um"], ["um", op]] }), num: num(v), py: `1 / (${x})`, resp: nt(v),
          dicas: [R`<p>Onde está a ${T.HEXF[op].nome} no hexágono, em relação à ${T.HEXF[id].nome}?</p>`, R`<p>São opostas pelo centro: $${t(op)} = \dfrac{1}{${t(id)}}$.</p>`], sol: R`<p>Opostas pelo centro são inversas: $${t(op)} = \dfrac{1}{${N(x)}} = ${N(v)}$.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const id = p ? "sec" : esc(T.HEX), [a, b] = T.hexViz(id);
        return { enun: R`<p>Olhando o hexágono: o produto $${t(a)} \cdot ${t(b)}$ é igual a qual função?</p>`, fig: hx(), ...A.opT(t(id), T.HEX.filter((k) => k !== id).map((k) => t(k)), p), resp: `$${t(id)}$`,
          dicas: [R`<p>Ache os dois fatores no hexágono. Que vértice fica entre eles?</p>`, R`<p>Cada função é o produto das duas vizinhas.</p>`],
          sol: R`<p>No hexágono, ${a} e ${b} são as vizinhas de ${id}: $${t(id)} = ${t(a)} \cdot ${t(b)}$. Conferindo com seno e cosseno em 60° (sen = √3/2, cos = 1/2): o produto vale ${nt(T.hexVal(60)[a] * T.hexVal(60)[b])} e $${t(id)}$ vale ${nt(T.hexVal(60)[id])}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const id = p ? "cotg" : esc(T.HEX), tipo = p ? "quo2" : esc(["quo", "quo2"]), r = T.hexRegra(id, tipo), [a, b] = r.usa;
        return { enun: R`<p>Olhando o hexágono: o quociente $\dfrac{${t(a)}}{${t(b)}}$ é igual a qual função?</p>`, fig: hx(), ...A.opT(t(id), T.HEX.filter((k) => k !== id).map((k) => t(k)), p), resp: `$${t(id)}$`,
          dicas: [R`<p>Ache numerador e denominador no hexágono: são vizinhos. Siga do denominador para o numerador e dê mais um passo no mesmo sentido.</p>`, R`<p>Andando em volta, cada função é a próxima dividida pela seguinte.</p>`],
          sol: R`<p>Saindo de ${id} no sentido ${tipo === "quo" ? "horário" : "anti-horário"}, a próxima é ${a} e a seguinte é ${b}: $${r.tex}$. Conferindo em 60°: o quociente vale ${nt(T.hexVal(60)[a] / T.hexVal(60)[b])} e $${t(id)}$ vale ${nt(T.hexVal(60)[id])}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const MOD = [["sen", "tg", "cos", 0.75, 0.8, 1], ["tg", "sec", "sen", 1.25, 0.6, 1], ["cotg", "cos", "cossec", 0.6, 1.25, 2], ["cos", "sen", "cotg", 0.8, 0.75, 1]], [id, a, b, xa, xb, q0] = p ? MOD[0] : esc(MOD), q = p ? 1 : ri(1, 4), va = SIN[a][q] * xa, vb = SIN[b][q] * xb, v = va * vb;
        return { enun: R`<p>Num ângulo θ do ${QD[q]} quadrante, $${t(a)} = ${N(va)}$ e $${t(b)} = ${N(vb)}$. Calcule $${t(id)}$.</p>`, fig: hx({ forte: id, acesos: [a, b], arestas: [[a, id], [id, b]] }), num: num(v), py: `(${va}) * (${vb})`, resp: nt(v),
          dicas: [R`<p>No hexágono, ${id} fica entre ${a} e ${b}.</p>`, R`<p>Cada função é o produto das duas vizinhas: $${t(id)} = ${t(a)} \cdot ${t(b)}$.</p>`], sol: R`<p>Produto dos vizinhos: $${t(id)} = \left(${N(va)}\right) \cdot \left(${N(vb)}\right) = ${N(v)}$. O sinal confere: no ${QD[q]} quadrante, ${id} é ${sinal(SIN[id][q])}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const id = p ? "sec" : esc(["tg", "sec", "cotg", "cossec"]), cz = id === "tg" || id === "sec", certo = p ? 270 : esc(cz ? [90, 270] : [0, 180, 360]), outros = (cz ? [0, 180, 360, 45, 60, 120, 300] : [90, 270, 45, 60, 135, 210, 330]);
        return { enun: R`<p>Para qual destes ângulos $${t(id)}$ <b>não existe</b>?</p>`, fig: ciclo({ pts: [[0, "0°"], [90, "90°"], [180, "180°"], [270, "270°"]], semGraus: true }), ...A.opS(certo + "°.", (p ? outros : SIM.emb(outros.slice())).slice(0, 4).map((g) => g + "°."), p), resp: certo + "°",
          dicas: [R`<p>Escreva a função com seno e cosseno. O que está no denominador?</p>`, R`<p>$${t(id)} = ${{ tg: R`\dfrac{\operatorname{sen}\theta}{\cos\theta}`, sec: R`\dfrac{1}{\cos\theta}`, cotg: R`\dfrac{\cos\theta}{\operatorname{sen}\theta}`, cossec: R`\dfrac{1}{\operatorname{sen}\theta}` }[id]}$: não existe onde o ${cz ? "cosseno" : "seno"} é zero.</p>`],
          sol: R`<p>A ${T.HEXF[id].nome} tem o ${cz ? "cosseno" : "seno"} no denominador, e não se divide por zero. O ${cz ? "cosseno" : "seno"} é zero em ${cz ? "90° e 270°" : "0°, 180° e 360°"}. Dos ângulos dados, só ${certo}° está nesse caso.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const [a, b, c] = p ? [5, 12, 13] : esc(TER), q = p ? 2 : ri(1, 4), S = seis(a, b, c, q), s = S.sec.s;
        return { enun: R`<p>Sabe-se que $${t("tg")} = ${S.tg.tex}$ e que θ está no ${QD[q]} quadrante. Quanto vale $${t("sec")}$?</p>`, fig: hx({ tris: [tri.esq], forte: "sec", acesos: ["tg"] }), ...A.opT(S.sec.tex, [sf(-s, c, b), sf(s, c, a), sf(-s, c, a), sf(s, b, c), sf(s, a + b, b)], p), resp: S.sec.txt,
          dicas: [R`<p>Tangente e secante estão no mesmo triângulo de ponta para baixo, junto com o 1.</p>`, R`<p>$${t("sec", 2)} = ${t("tg", 2)} + 1$. Depois de tirar a raiz, o sinal é o do cosseno naquele quadrante.</p>`],
          sol: R`<p>$${t("sec", 2)} = ${fr(a * a, b * b)} + 1 = ${fr(c * c, b * b)}$. No ${QD[q]} quadrante o cosseno é ${sinal(s)}, e a secante tem o mesmo sinal: $${t("sec")} = ${S.sec.tex}$.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const [a, b, c] = p ? [8, 15, 17] : esc(TER), q = p ? 3 : ri(1, 4), S = seis(a, b, c, q), s = S.cossec.s;
        return { enun: R`<p>Sabe-se que $${t("cotg")} = ${S.cotg.tex}$ e que θ está no ${QD[q]} quadrante. Quanto vale $${t("cossec")}$?</p>`, fig: hx({ tris: [tri.dir], forte: "cossec", acesos: ["cotg"] }), ...A.opT(S.cossec.tex, [sf(-s, c, a), sf(s, c, b), sf(-s, c, b), sf(s, a, c), sf(s, a + b, a)], p), resp: S.cossec.txt,
          dicas: [R`<p>Cotangente e cossecante estão no mesmo triângulo de ponta para baixo, junto com o 1.</p>`, R`<p>$${t("cossec", 2)} = 1 + ${t("cotg", 2)}$. O sinal da cossecante é o do seno naquele quadrante.</p>`],
          sol: R`<p>$${t("cossec", 2)} = 1 + ${fr(b * b, a * a)} = ${fr(c * c, a * a)}$. No ${QD[q]} quadrante o seno é ${sinal(s)}, e a cossecante tem o mesmo sinal: $${t("cossec")} = ${S.cossec.tex}$.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const [a, b, c] = p ? [3, 4, 5] : esc(TER), q = p ? 1 : ri(1, 4), S = seis(a, b, c, q), s = S.sen.s, g = angDe(a, b, q);
        return { enun: R`<p>Sabe-se que $${t("tg")} = ${S.tg.tex}$ e que θ está no ${QD[q]} quadrante. Quanto vale $${t("sen")}$?</p>`, fig: ciclo({ raios: [g], pts: [[g, "P"]] }), ...A.opT(S.sen.tex, [sf(-s, a, c), sf(s, b, c), sf(-s, b, c), sf(s, a, a + b), sf(s, c, a)], p), resp: S.sen.txt,
          dicas: [R`<p>Um caminho pelo hexágono: da tangente para a secante (triângulo), da secante para o cosseno (oposta), e do cosseno para o seno (produto dos vizinhos).</p>`, R`<p>$${t("sec", 2)} = 1 + ${fr(a * a, b * b)} = ${fr(c * c, b * b)}$, e o cosseno é ${sinal(S.cos.s)} no ${QD[q]} quadrante: $${t("cos")} = ${S.cos.tex}$. Agora $${t("sen")} = ${t("tg")} \cdot ${t("cos")}$.</p>`],
          sol: R`<p>$${t("sec", 2)} = 1 + ${t("tg", 2)} = ${fr(c * c, b * b)}$; no ${QD[q]} quadrante, $${t("sec")} = ${S.sec.tex}$ e $${t("cos")} = ${S.cos.tex}$. Produto dos vizinhos: $${t("sen")} = ${t("tg")} \cdot ${t("cos")} = \left(${S.tg.tex}\right) \cdot \left(${S.cos.tex}\right) = ${S.sen.tex}$.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const [a, b, c] = p ? [3, 4, 5] : esc(TER), q = p ? 1 : ri(1, 4), S = seis(a, b, c, q), v = S.sen.v + S.cos.v + S.cotg.v + S.sec.v + S.cossec.v, ang = `math.atan2(${S.sen.s * a}, ${S.cos.s * b})`;
        return { enun: R`<p>Sabe-se que $${t("tg")} = ${S.tg.tex}$ e que θ está no ${QD[q]} quadrante. Calcule a soma das outras cinco funções: $${t("sen")} + ${t("cos")} + ${t("cotg")} + ${t("sec")} + ${t("cossec")}$.</p>`, fig: hx({ forte: "tg", acesos: ["sen", "cos", "cotg", "sec", "cossec"] }), num: num(v),
          py: `math.sin(${ang}) + math.cos(${ang}) + 1 / math.tan(${ang}) + 1 / math.cos(${ang}) + 1 / math.sin(${ang})`, resp: nt(v),
          dicas: [R`<p>Ache as cinco, uma de cada vez: cotangente (oposta), secante (triângulo, com o sinal do quadrante), cosseno (oposta), seno (produto dos vizinhos) e cossecante (oposta).</p>`, R`<p>$${t("cotg")} = ${S.cotg.tex}$, $${t("sec")} = ${S.sec.tex}$, $${t("cos")} = ${S.cos.tex}$. Faltam o seno e a cossecante.</p>`],
          sol: R`<p>$${t("cotg")} = ${S.cotg.tex}$; $${t("sec", 2)} = ${fr(c * c, b * b)}$ e, no ${QD[q]} quadrante, $${t("sec")} = ${S.sec.tex}$; $${t("cos")} = ${S.cos.tex}$; $${t("sen")} = ${t("tg")} \cdot ${t("cos")} = ${S.sen.tex}$; $${t("cossec")} = ${S.cossec.tex}$. Em decimais, na ordem pedida: ${["sen", "cos", "cotg", "sec", "cossec"].map((k) => nt(S[k].v)).join("; ")}. A soma é ${nt(v)}.</p>` }; } }),
      simp(11, "Físico", 1, 0),
      simp(12, "Máximo", 2, 2),
      F.exercicio({ n: 13, nivel: "Físico", gerar: (p) => { const a = p ? 3 : ri(2, 9), b = p ? 5 : ri(2, 9), g = p ? 37 : esc([11, 23, 37, 52, 64, 78, 101, 140, 205, 250, 318]), v = a + b, X = `math.radians(${g})`;
        return { enun: R`<p>Para θ = ${g}°, calcule $${a}\left(${t("sec", 2)} - ${t("tg", 2)}\right) + ${b}\left(${t("cossec", 2)} - ${t("cotg", 2)}\right)$.</p>`, fig: hx({ tris: [tri.esq, tri.dir] }), num: num(v), py: `round(${a} * (1 / math.cos(${X}) ** 2 - math.tan(${X}) ** 2) + ${b} * (1 / math.sin(${X}) ** 2 - 1 / math.tan(${X}) ** 2), 6)`, resp: nt(v),
          dicas: [R`<p>Não é preciso calculadora nem tabela: olhe os dois triângulos de baixo do hexágono.</p>`, R`<p>$${t("tg", 2)} + 1 = ${t("sec", 2)}$ e $1 + ${t("cotg", 2)} = ${t("cossec", 2)}$: cada parêntese vale 1.</p>`],
          sol: R`<p>Pelos triângulos, $${t("sec", 2)} - ${t("tg", 2)} = 1$ e $${t("cossec", 2)} - ${t("cotg", 2)} = 1$ em todo ângulo em que essas funções existem, e ${g}° é um deles. A expressão vale ${a} + ${b} = ${v}, sem depender do ângulo.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const k = p ? 3 : ri(3, 8), v = k * k, rz = `math.sqrt(${k} * ${k} - 4)`;
        return { enun: R`<p>Sabe-se que $${t("tg")} + ${t("cotg")} = ${k}$. Calcule $${t("sec", 2)} + ${t("cossec", 2)}$.</p>`, fig: hx({ tris: [tri.esq, tri.dir], acesos: ["tg", "cotg"] }), num: num(v), py: `2 + ((${k} + ${rz}) / 2) ** 2 + ((${k} - ${rz}) / 2) ** 2`, resp: nt(v),
          dicas: [R`<p>Troque cada quadrado usando os triângulos: $${t("sec", 2)} = ${t("tg", 2)} + 1$ e $${t("cossec", 2)} = 1 + ${t("cotg", 2)}$.</p>`, R`<p>Fica $${t("tg", 2)} + ${t("cotg", 2)} + 2$. Compare com o quadrado de $${t("tg")} + ${t("cotg")}$, lembrando que $${t("tg")} \cdot ${t("cotg")} = 1$.</p>`],
          sol: R`<p>Pelos triângulos, $${t("sec", 2)} + ${t("cossec", 2)} = ${t("tg", 2)} + ${t("cotg", 2)} + 2$. Por outro lado, $\left(${t("tg")} + ${t("cotg")}\right)^2 = ${t("tg", 2)} + 2 \cdot ${t("tg")} \cdot ${t("cotg")} + ${t("cotg", 2)} = ${t("tg", 2)} + ${t("cotg", 2)} + 2$, porque opostas têm produto 1. As duas expressões são iguais: a resposta é ${k}² = ${v}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const d = p ? 0.5 : esc([0.25, 0.2, 0.4, 2, 4, 5]), v = (d + 1 / d) / 2;
        return { enun: R`<p>Sabe-se que $${t("sec")} - ${t("tg")} = ${N(d)}$. Calcule $${t("sec")}$.</p>`, fig: hx({ tris: [tri.esq], acesos: ["tg", "sec"] }), num: num(v), py: `1 / math.cos(math.pi / 2 - 2 * math.atan(${d}))`, resp: nt(v),
          dicas: [R`<p>O triângulo da esquerda diz que $${t("sec", 2)} - ${t("tg", 2)} = 1$. Fatore essa diferença de quadrados.</p>`, R`<p>$\left(${t("sec")} - ${t("tg")}\right)\left(${t("sec")} + ${t("tg")}\right) = 1$, então $${t("sec")} + ${t("tg")} = \dfrac{1}{${N(d)}} = ${N(1 / d)}$. Some as duas equações.</p>`],
          sol: R`<p>De $${t("sec", 2)} - ${t("tg", 2)} = 1$: $\left(${t("sec")} - ${t("tg")}\right)\left(${t("sec")} + ${t("tg")}\right) = 1$, logo $${t("sec")} + ${t("tg")} = ${N(1 / d)}$. Somando com $${t("sec")} - ${t("tg")} = ${N(d)}$: $2 \cdot ${t("sec")} = ${N(d + 1 / d)}$, e $${t("sec")} = ${N(v)}$.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const k = p ? 0 : ri(0, 2);
        const C = [
          [R`\dfrac{${t("sen")}}{${t("cossec")}} + \dfrac{${t("cos")}}{${t("sec")}} = 1`, R`\dfrac{${t("sen")}}{${t("cossec")}} + \dfrac{${t("cos")}}{${t("sec")}} = \boxed{\;?\;} + ${t("cos", 2)} = 1`, "sen", R`<p>Dividir por uma função é multiplicar pela oposta dela no hexágono.</p>`, R`<p>$\dfrac{${t("sen")}}{${t("cossec")}} = ${t("sen")} \cdot ${t("sen")}$. Faça o mesmo com a outra fração.</p>`,
            R`<p>Cossecante e seno são opostas: $\dfrac{1}{${t("cossec")}} = ${t("sen")}$, então a primeira fração vale $${t("sen", 2)}$. Do mesmo modo, $\dfrac{1}{${t("sec")}} = ${t("cos")}$ e a segunda vale $${t("cos", 2)}$. Pelo triângulo de cima, $${t("sen", 2)} + ${t("cos", 2)} = 1$. ∎ (Vale onde seno e cosseno são diferentes de zero, que é onde o lado esquerdo existe.)</p>`],
          [R`\left(1 + ${t("tg", 2)}\right) \cdot ${t("cos", 2)} = 1`, R`\left(1 + ${t("tg", 2)}\right) \cdot ${t("cos", 2)} = \boxed{\;?\;} \cdot ${t("cos", 2)} = 1`, "sec", R`<p>O primeiro fator é um lado de um dos triângulos.</p>`, R`<p>$1 + ${t("tg", 2)} = ${t("sec", 2)}$. E o que a secante é do cosseno?</p>`,
            R`<p>Pelo triângulo da esquerda, $1 + ${t("tg", 2)} = ${t("sec", 2)}$. Secante e cosseno são opostas: $${t("sec")} \cdot ${t("cos")} = 1$. Então $\left(1 + ${t("tg", 2)}\right) \cdot ${t("cos", 2)} = \left(${t("sec")} \cdot ${t("cos")}\right)^2 = 1$. ∎ (Vale onde o cosseno é diferente de zero.)</p>`],
          [R`\dfrac{${t("sec")}}{${t("cos")}} - \dfrac{${t("tg")}}{${t("cotg")}} = 1`, R`\dfrac{${t("sec")}}{${t("cos")}} - \dfrac{${t("tg")}}{${t("cotg")}} = ${t("sec", 2)} - \boxed{\;?\;} = 1`, "tg", R`<p>Dividir por uma função é multiplicar pela oposta dela.</p>`, R`<p>A primeira fração vale $${t("sec", 2)}$ e a segunda vale $${t("tg", 2)}$.</p>`,
            R`<p>Cosseno e secante são opostas: $\dfrac{1}{${t("cos")}} = ${t("sec")}$, e a primeira fração vale $${t("sec", 2)}$. Cotangente e tangente são opostas: a segunda vale $${t("tg", 2)}$. Pelo triângulo da esquerda, $${t("sec", 2)} - ${t("tg", 2)} = 1$. ∎ (Vale onde seno e cosseno são diferentes de zero.)</p>`]][k];
        return { enun: R`<p><b>Demonstração.</b> Quer-se provar que $${C[0]}$ em todo ângulo em que o lado esquerdo existe. A prova passa por $${C[1]}$. O que vai no lugar da caixa? (Depois escreva a prova inteira e compare com a resolução.)</p>`, fig: hx({ tris: [tri.cima, tri.esq, tri.dir] }),
          ...A.opT(t(C[2], 2), T.HEX.filter((id) => id !== C[2]).map((id) => t(id, 2)), p), resp: `$${t(C[2], 2)}$`, dicas: [C[3], C[4]], sol: C[5] }; } }),
    ];

    const chefao = F.chefao({ titulo: "Impossível 99: de onde vem o hexágono",
      enun: R`<p>(a) Defina a sequência $a_1 = ${t("sen")}$, $a_2 = ${t("cos")}$ e, daí em diante, $a_{n+1} = \dfrac{a_n}{a_{n-1}}$. Prove que $a_{n+3} = \dfrac{1}{a_n}$, que a sequência se repete de 6 em 6 e que $a_1, \dots, a_6$ são os vértices do hexágono, em ordem. (b) Explique como as regras 1, 2 e 3 saem do item (a). (c) Prove que $${t("sec", 4)} - ${t("tg", 4)} = 1 + 2 \cdot ${t("tg", 2)}$. (d) Se $${t("sen")} + ${t("cossec")} = 2$, quanto vale $${t("sen", "{10}")} + ${t("cossec", "{10}")}$? (e) Qual é o menor valor de $${t("tg", 2)} + ${t("cotg", 2)}$, e em que ângulo do 1º quadrante ele ocorre?</p>`,
      fig: hx({ tris: [tri.cima, tri.esq, tri.dir] }),
      dicas: [R`<p>(a) Escreva $a_{n+2}$ usando a regra duas vezes. (c) Diferença de quadrados. (d) Chame o seno de $s$: a condição é $s + \frac{1}{s} = 2$.</p>`, R`<p>(a) $a_{n+2} = \dfrac{a_{n+1}}{a_n}$ e $a_{n+1} = \dfrac{a_n}{a_{n-1}}$. (e) Compare com $\left(${t("tg")} - ${t("cotg")}\right)^2 \ge 0$.</p>`],
      sol: R`<p><b>(a)</b> $a_{n+2} = \dfrac{a_{n+1}}{a_n} = \dfrac{a_n / a_{n-1}}{a_n} = \dfrac{1}{a_{n-1}}$. Trocando $n$ por $n + 1$: $a_{n+3} = \dfrac{1}{a_n}$. Aplicando duas vezes: $a_{n+6} = \dfrac{1}{a_{n+3}} = a_n$, período 6. Os termos: $a_3 = \dfrac{\cos\theta}{\operatorname{sen}\theta} = ${t("cotg")}$; $a_4 = \dfrac{1}{a_1} = ${t("cossec")}$; $a_5 = \dfrac{1}{a_2} = ${t("sec")}$; $a_6 = \dfrac{1}{a_3} = ${t("tg")}$. É o hexágono lido no sentido horário: sen, cos, cotg, cossec, sec, tg. ∎</p>
        <p><b>(b)</b> Regra 1 (opostos): $a_{n+3} = \frac{1}{a_n}$, e três passos em volta levam ao vértice oposto. Regra 2 (vizinhos): a definição $a_{n+1} = \frac{a_n}{a_{n-1}}$ é o mesmo que $a_n = a_{n-1} \cdot a_{n+1}$. Regra 3 (quociente): a própria definição, lida no sentido anti-horário; no horário, de $a_{n+1} = a_n \cdot a_{n+2}$ sai $a_n = \frac{a_{n+1}}{a_{n+2}}$.</p>
        <p><b>(c)</b> $${t("sec", 4)} - ${t("tg", 4)} = \left(${t("sec", 2)} - ${t("tg", 2)}\right)\left(${t("sec", 2)} + ${t("tg", 2)}\right) = 1 \cdot \left(1 + ${t("tg", 2)} + ${t("tg", 2)}\right) = 1 + 2 \cdot ${t("tg", 2)}$. ∎</p>
        <p><b>(d)</b> Com $s = ${t("sen")}$: $s + \frac{1}{s} = 2$ dá $s^2 - 2s + 1 = 0$, isto é, $(s - 1)^2 = 0$ e $s = 1$. Então a cossecante também vale 1, e a soma pedida é $1 + 1 = $ <b>2</b>.</p>
        <p><b>(e)</b> $\left(${t("tg")} - ${t("cotg")}\right)^2 \ge 0$ dá $${t("tg", 2)} + ${t("cotg", 2)} \ge 2 \cdot ${t("tg")} \cdot ${t("cotg")} = 2$. O menor valor é <b>2</b>, atingido quando $${t("tg")} = ${t("cotg")}$: no 1º quadrante, em <b>45°</b>, onde as duas valem 1.</p>` });

    const linhaTab = (E) => T.HEX.map((id) => E[id].txt), ordemTab = ["sen", "cos", "tg", "cotg", "sec", "cossec"], col = (g, E) => [g + "°"].concat(ordemTab.map((id) => E[id].txt));

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Trigonometria · Secante, cossecante, cotangente e as identidades</div>
        <div class="q">Seno, cosseno e tangente você já conhece. Com mais três funções, secante, cossecante e cotangente, aparecem 24 relações entre as seis. Dá para guardar todas num desenho só?</div>
        <p>Dá. O desenho é um hexágono com o número 1 no centro. Neste tema você aprende a desenhá-lo, a ler quatro regras nele e, o mais importante, a <b>demonstrar</b> cada regra a partir de seno e cosseno, para o hexágono ser um mapa e não uma decoreba.</p></div>
        ${F.chute({ q: "Antes de ver a teoria: se sen θ = 0,5, a cossecante de θ (o inverso do seno) vale…", ops: ["0,5.", "2.", "−0,5.", "1,5."], certa: 1, exp: "Vale 2. A cossecante é 1 dividido pelo seno: 1 ÷ 0,5 = 2. No hexágono, as duas ficam em vértices opostos." })}`),

      F.secao("laboratorio", "Laboratório: o hexágono ao vivo", R`<p>Mude θ, escolha uma regra e clique num vértice. Clicar de novo no mesmo vértice passa para a regra seguinte; clicar no 1 acende os três triângulos.</p><div id="lab-hex"></div>`),

      F.secao("seis", "Secante, cossecante e cotangente", R`
        <p>No ciclo trigonométrico (${F.ret("matematica/TG03")}), seno e cosseno são as coordenadas do ponto, e a tangente é o quociente delas. As outras três são definidas a partir das mesmas duas:</p>
        ${F.formula(R`\sec\theta = \dfrac{1}{\cos\theta} \qquad \operatorname{cossec}\theta = \dfrac{1}{\operatorname{sen}\theta} \qquad \operatorname{cotg}\theta = \dfrac{\cos\theta}{\operatorname{sen}\theta}`, "Secante, cossecante e cotangente (cada uma existe onde o seu denominador não é zero)")}
        <p>A cossecante também aparece escrita "cosec". É a mesma função.</p>
        <p><b>Com números primeiro.</b> Para 30°, sen = 1/2 e cos = √3/2. Então cossec = 1 ÷ (1/2) = 2; sec = 1 ÷ (√3/2) = 2/√3 = 2√3/3; cotg = (√3/2) ÷ (1/2) = √3. A tabela traz os seis valores nos três ângulos notáveis:</p>
        ${F.fig(M.tabela(["θ", "sen", "cos", "tg", "cotg", "sec", "cossec"], [col(30, E30), col(45, E45), col(60, E60)], D, { larg: 100, w: 110 }), "Os seis valores em 30°, 45° e 60°. Em decimais, para 30°: 0,5; 0,866; 0,577; 1,732; 1,155; 2.")}
        ${F.caixa("pegadinha", R`<p>O nome engana: a <b>sec</b>ante é a inversa do <b>cos</b>seno, e a <b>cossec</b>ante é a inversa do <b>sen</b>o. O "co" troca de lado. Outra: "inversa" aqui quer dizer <b>1 dividido por</b>; não é a função inversa (arco seno, arco cosseno), que desfaz a função e é assunto de ${F.ret("matematica/TG10")}.</p>`)}`),

      F.secao("hexagono", "O hexágono e as identidades trigonométricas", R`
        <p>Desenhe um hexágono e escreva <b>1</b> no centro. Na linha de cima, <b>sen</b> e <b>cos</b>. Na do meio, <b>tg</b> à esquerda e <b>cotg</b> à direita. Na de baixo, <b>sec</b> e <b>cossec</b>.</p>
        ${F.fig(hx(), "O hexágono trigonométrico. Do lado direito ficam as três funções que começam com \"co\": cos, cotg, cossec.")}
        <p>Para lembrar a posição: as três funções com "co" ficam à direita, cada uma na mesma linha da sua parceira (sen e cos, tg e cotg, sec e cossec). O desenho guarda quatro regras, que somam 3 + 6 + 12 + 3 = 24 relações.</p>
        ${F.formula(R`\begin{aligned}&\textbf{1. Opostos:}\ \ \operatorname{sen}\theta \cdot \operatorname{cossec}\theta = 1,\quad \cos\theta \cdot \sec\theta = 1,\quad \operatorname{tg}\theta \cdot \operatorname{cotg}\theta = 1\\[4pt] &\textbf{2. Vizinhos:}\ \ \operatorname{sen}\theta = \operatorname{tg}\theta \cdot \cos\theta,\quad \cos\theta = \operatorname{sen}\theta \cdot \operatorname{cotg}\theta,\quad \sec\theta = \operatorname{tg}\theta \cdot \operatorname{cossec}\theta,\ \dots\\[4pt] &\textbf{3. Quociente:}\ \ \operatorname{tg}\theta = \dfrac{\operatorname{sen}\theta}{\cos\theta},\quad \operatorname{cotg}\theta = \dfrac{\cos\theta}{\operatorname{sen}\theta},\quad \sec\theta = \dfrac{\operatorname{tg}\theta}{\operatorname{sen}\theta},\ \dots\\[4pt] &\textbf{4. Triângulos:}\ \ \operatorname{sen}^2\theta + \cos^2\theta = 1,\quad \operatorname{tg}^2\theta + 1 = \sec^2\theta,\quad 1 + \operatorname{cotg}^2\theta = \operatorname{cossec}^2\theta\end{aligned}`, "As quatro regras do hexágono")}`),

      F.secao("regra1", "Regra 1: opostos pelo centro são inversos", R`
        ${F.fig(regraFig("sen", "inv"), "Seno e cossecante estão em vértices opostos: o produto deles é 1. O mesmo vale para cos e sec, e para tg e cotg.")}
        ${F.demo("Teorema 1: as três inversas", R`<p><b>Afirmação.</b> $${t("sen")} \cdot ${t("cossec")} = 1$, $${t("cos")} \cdot ${t("sec")} = 1$ e $${t("tg")} \cdot ${t("cotg")} = 1$, onde as duas funções de cada par existem.</p>
          <p><b>Com números primeiro</b> (30°). $\frac{1}{2} \cdot 2 = 1$. $\frac{\sqrt{3}}{2} \cdot \frac{2\sqrt{3}}{3} = \frac{2 \cdot 3}{6} = 1$. $\frac{\sqrt{3}}{3} \cdot \sqrt{3} = \frac{3}{3} = 1$.</p>
          <p><b>Em geral.</b> (i) As duas primeiras são a própria definição: $${t("cossec")} = \frac{1}{\operatorname{sen}\theta}$ e $${t("sec")} = \frac{1}{\cos\theta}$. (ii) A terceira: $${t("tg")} \cdot ${t("cotg")} = \dfrac{\operatorname{sen}\theta}{\cos\theta} \cdot \dfrac{\cos\theta}{\operatorname{sen}\theta} = 1$, onde seno e cosseno são diferentes de zero. ∎</p>`)}`),

      F.secao("regra2", "Regra 2: cada função é o produto das duas vizinhas", R`
        ${F.fig(regraFig("sen", "viz"), "O seno fica entre a tangente e o cosseno: sen θ = tg θ · cos θ.")}
        ${F.demo("Teorema 2: o produto dos vizinhos", R`<p><b>Com números primeiro</b> (60°). Seno: $${E60.tg.tex} \cdot ${E60.cos.tex} = ${E60.sen.tex}$. Secante, entre tangente e cossecante: $${E60.tg.tex} \cdot ${E60.cossec.tex} = \frac{2 \cdot 3}{3} = 2$.</p>
          <p><b>Em geral</b>, um vértice de cada vez, sempre com seno e cosseno:</p>
          <p>(i) $${t("tg")} \cdot ${t("cos")} = \dfrac{\operatorname{sen}\theta}{\cos\theta} \cdot \cos\theta = ${t("sen")}$.</p>
          <p>(ii) $${t("sen")} \cdot ${t("cotg")} = \operatorname{sen}\theta \cdot \dfrac{\cos\theta}{\operatorname{sen}\theta} = ${t("cos")}$.</p>
          <p>(iii) $${t("cos")} \cdot ${t("cossec")} = \cos\theta \cdot \dfrac{1}{\operatorname{sen}\theta} = ${t("cotg")}$.</p>
          <p>(iv) $${t("cotg")} \cdot ${t("sec")} = \dfrac{\cos\theta}{\operatorname{sen}\theta} \cdot \dfrac{1}{\cos\theta} = \dfrac{1}{\operatorname{sen}\theta} = ${t("cossec")}$.</p>
          <p>(v) $${t("cossec")} \cdot ${t("tg")} = \dfrac{1}{\operatorname{sen}\theta} \cdot \dfrac{\operatorname{sen}\theta}{\cos\theta} = \dfrac{1}{\cos\theta} = ${t("sec")}$.</p>
          <p>(vi) $${t("sec")} \cdot ${t("sen")} = \dfrac{1}{\cos\theta} \cdot \operatorname{sen}\theta = ${t("tg")}$. ∎</p>
          <p>Cada linha vale onde as três funções dela existem.</p>`)}`),

      F.secao("regra3", "Regra 3: o quociente, andando em volta", R`
        ${F.fig(regraFig("tg", "quo"), "Saindo da tangente no sentido horário: a próxima é o seno e a seguinte é o cosseno. tg θ = sen θ ÷ cos θ.")}
        <p>Escolha um vértice e ande em volta do hexágono, em qualquer dos dois sentidos. A função de partida é a <b>próxima</b> dividida pela <b>seguinte</b>.</p>
        ${F.demo("Teorema 3: o quociente", R`<p><b>Com números primeiro</b> (45°). Tangente, sentido horário: $${E45.sen.tex} \div ${E45.cos.tex} = 1$. Secante, sentido horário (próxima: tg; seguinte: sen): $1 \div ${E45.sen.tex} = \frac{2}{\sqrt{2}} = \sqrt{2}$, que é a secante de 45°.</p>
          <p><b>Em geral.</b> Chame de $f$ a função de partida, de $g$ a próxima e de $h$ a seguinte, num sentido qualquer. (i) Pela regra 2, $g$ é o produto das suas vizinhas: $g = f \cdot h$. (ii) Dividindo os dois lados por $h$ (onde $h \ne 0$): $f = \dfrac{g}{h}$. ∎</p>
          <p>São 6 vértices e 2 sentidos: 12 quocientes, todos saídos de uma conta só.</p>`)}`),

      F.secao("regra4", "Regra 4: os três triângulos de ponta para baixo", R`
        ${F.fig(hx({ tris: [tri.cima, tri.esq, tri.dir] }), "Em cada triângulo pintado: (de cima à esquerda)² + (de cima à direita)² = (de baixo)².")}
        ${F.demo("Teorema 4: as três relações pitagóricas", R`<p><b>Com números primeiro</b> (30°). Triângulo de cima: $\frac{1}{4} + \frac{3}{4} = 1$. Triângulo da esquerda: $${t("tg", 2)} + 1 = \frac{1}{3} + 1 = \frac{4}{3}$, e $${t("sec", 2)} = \left(\frac{2\sqrt{3}}{3}\right)^2 = \frac{12}{9} = \frac{4}{3}$. Triângulo da direita: $1 + ${t("cotg", 2)} = 1 + 3 = 4 = 2^2$.</p>
          <p><b>Em geral.</b> (i) O triângulo de cima é a relação fundamental, que vale para todo ângulo porque o ponto do ciclo está a distância 1 da origem (${F.ret("matematica/TG03")}): $${t("sen", 2)} + ${t("cos", 2)} = 1$.</p>
          <p>(ii) Onde $\cos\theta \ne 0$, divida os dois lados por $${t("cos", 2)}$: $\dfrac{${t("sen", 2)}}{${t("cos", 2)}} + 1 = \dfrac{1}{${t("cos", 2)}}$, isto é, $${t("tg", 2)} + 1 = ${t("sec", 2)}$.</p>
          <p>(iii) Onde $\operatorname{sen}\theta \ne 0$, divida por $${t("sen", 2)}$: $1 + \dfrac{${t("cos", 2)}}{${t("sen", 2)}} = \dfrac{1}{${t("sen", 2)}}$, isto é, $1 + ${t("cotg", 2)} = ${t("cossec", 2)}$. ∎</p>`)}
        ${F.caixa("pegadinha", R`<p>Do triângulo sai o <b>quadrado</b>. De $${t("sec", 2)} = \frac{25}{16}$ saem dois candidatos, $\frac{5}{4}$ e $-\frac{5}{4}$, e o hexágono não diz qual: quem decide é o <b>quadrante</b>. A secante tem o sinal do cosseno, a cossecante o do seno e a cotangente o da tangente.</p>`)}`),

      F.secao("limites", "Regra 5: onde o truque não vale", R`
        <p>O hexágono só fala de ângulos em que as funções existem.</p>
        ${F.fig(M.tabela(["onde", "não existem", "ângulos (de 0° a 360°)"], [["cos θ = 0", "tg e sec", "90° e 270°"], ["sen θ = 0", "cotg e cossec", "0°, 180° e 360°"]], D, { larg: 190, w: 150 }), "Não se divide por zero: tg e sec têm o cosseno no denominador; cotg e cossec têm o seno.")}
        ${F.demo("Teorema 5: quando cada regra pode ser usada", R`<p><b>Afirmação.</b> Uma relação do hexágono vale num ângulo quando todas as funções que ela usa existem ali e nenhum divisor é zero.</p>
          <p><b>Com números primeiro.</b> Em 90°: sen = 1, cos = 0, cotg = 0, cossec = 1; tangente e secante não existem. (i) $${t("sen")} = ${t("tg")} \cdot ${t("cos")}$ não pode ser usada: a tangente não existe. (ii) $${t("sen")} = \dfrac{${t("cos")}}{${t("cotg")}}$ daria $\frac{0}{0}$: as duas funções existem, mas o divisor é zero. (iii) $${t("cos")} = ${t("sen")} \cdot ${t("cotg")}$ vale: $0 = 1 \cdot 0$.</p>
          <p><b>Em geral.</b> Cada demonstração dos teoremas 1 a 4 cancelou ou dividiu por seno, por cosseno ou por uma das funções. Cancelar um fator só é permitido quando ele é diferente de zero, e escrever uma função só faz sentido onde ela existe. Fora desses ângulos a demonstração não se aplica, e a relação não pode ser usada. ∎</p>`)}
        <p>Mais um limite, este de tamanho: como $-1 \le \cos\theta \le 1$, o inverso dele nunca fica entre −1 e 1. O mesmo vale para o seno. Então $|\sec\theta| \ge 1$ e $|\operatorname{cossec}\theta| \ge 1$: uma resposta como "sec θ = 0,5" está errada com certeza.</p>
        ${F.caixa("fisico", R`<p>O hexágono é um <b>índice</b>, não a matéria. Use-o para achar depressa qual relação serve; e, sempre que bater dúvida, volte para seno e cosseno e refaça a conta em uma linha. Três hábitos: (1) antes de usar uma relação, veja se as funções existem naquele ângulo; (2) depois de uma raiz quadrada, pergunte o quadrante; (3) confira o resultado num ângulo notável.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: dada uma das seis funções e o quadrante, achar as outras; simplificar expressões com as seis; provar identidades; usar $${t("sec", 2)} - ${t("tg", 2)} = 1$ fatorado, $\left(${t("sec")} - ${t("tg")}\right)\left(${t("sec")} + ${t("tg")}\right) = 1$, para passar de uma diferença a uma soma; e reconhecer que $${t("tg")} + ${t("cotg")} = ${t("sec")} \cdot ${t("cossec")}$.</p>`)}
        ${F.caixa("ponte", R`<p>No Cálculo, a secante aparece logo: a derivada da tangente é $\sec^2 x$ (${F.ret("matematica/CI04")}), e a relação $${t("tg", 2)} + 1 = ${t("sec", 2)}$ é a que permite trocar uma pela outra dentro de uma integral.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    const e = document.getElementById("lab-hex"); e.outerHTML = F.lab("O hexágono ao vivo: gire θ e clique num vértice", "lab-hex"); SIM.tgHexagono(document.getElementById("lab-hex"), F);
  },
});
