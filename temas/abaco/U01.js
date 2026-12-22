/* Ábaco U01 · As partes do soroban e como ler um número.
   Nada de memória: partes, valores das contas, barra, pontos, hastes e o jeito de ler vêm de SIM.ABL.NOTAS (assets/sims/abaco/dados.js,
   GERADO por tools/abaco/gera-abaco.py: Wikipedia em inglês "Soroban" e Wikibooks em inglês "Traditional Abacus and Bead Arithmetic",
   CC BY-SA 4.0), sempre com o inglês da fonte ao lado da tradução do site.
   O que é do site: o lugar dos pontos nas figuras (na haste das unidades e a cada três para a esquerda: a fonte diz "um ponto a cada
   três hastes"), as figuras e as demonstrações (contas de matemática, feitas no próprio texto).
   Contas conferidas: as respostas numéricas sorteadas levam py (tools/confere-py.py); contagens de contas por força bruta no próprio py. */
F.registrar("abaco/U01", {
  retoma: [],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, esc = F.escolha;
    const BEADS = [0, 1, 2, 3, 4, 1, 2, 3, 4, 5], contas = (n) => String(n).split("").reduce((t, c) => t + BEADS[+c], 0);
    const pyB = (k) => `sum([[0,1,2,3,4,1,2,3,4,5][n//10**j%10] for j in range(${k})])`;
    const fig = (n, o) => T.figN(n, D, o), figHaste = (d) => Z.fig([d], { D, larg: 120, digitos: false });
    const tab09 = Z.fig([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { D, digitos: true });
    const partes = Z.fig(Z.estadoDe(8036, 12), { D, uni: 12, letras: true, marca: [12] });

    const exemplos = F.exemplo({ titulo: "Ler, montar e contar contas", casos: [
      { nome: "Ler o número de uma figura", gerar: (p) => { const r = T.rnd(p, 1), n = T.sorteio(r, 1000, 9999), s = String(n);
        return { enun: R`<p>Que número está no ábaco? A haste das unidades é a M (a do ponto mais à direita).</p>`, fig: fig(n),
          passos: s.split("").reverse().map((c, i) => { const [cc, u] = Z.cu(+c); return R`<p>(${T.ROM[i]}) Haste ${Z.LET[12 - i]} (${["unidades", "dezenas", "centenas", "milhares"][i]}): ${cc ? "a conta de 5 encostada" : "a conta de 5 longe da barra"} e ${u} ${u === 1 ? "conta" : "contas"} de 1 encostada${u === 1 ? "" : "s"}: ${cc ? "5 + " + u + " = " : ""}${c}.</p>`; }).concat([R`<p>(${T.ROM[4]}) Da esquerda para a direita: <b>${n}</b>.</p>`]), resp: String(n) }; } },
      { nome: "Montar um número numa haste vazia", gerar: (p) => { const r = T.rnd(p, 2), n = T.sorteio(r, 100, 999), s = String(n);
        return { enun: R`<p>O ábaco está zerado. Que contas mexer para mostrar ${n}, com as unidades na haste M?</p>`, fig: fig(0),
          passos: s.split("").map((c, i) => R`<p>(${T.ROM[i]}) Haste ${Z.LET[10 + i]}, algarismo ${c}: ${+c ? Z.mexe(0, +c).join(" e ") : "nada (o zero é a haste com todas as contas longe da barra)"}.</p>`).concat([R`<p>(iv) Confira lendo de volta: ${fig(n)}</p>`]), resp: s.split("").map((c, i) => `${Z.LET[10 + i]}: ${c}`).join("; ") }; } },
      { nome: "Contar as contas encostadas na barra", gerar: (p) => { const r = T.rnd(p, 3), n = T.sorteio(r, 1000, 9999), s = String(n);
        return { enun: R`<p>Quantas contas ficam encostadas na barra quando o ábaco mostra ${n}?</p>`, fig: fig(n),
          passos: [R`<p>(i) Em cada haste, o algarismo d é 5c + u, com c = 1 se a conta de 5 encosta e u contas de 1 encostadas. Contas encostadas na haste: c + u.</p>`,
            R`<p>(ii) ${s.split("").map((c) => { const [cc, u] = Z.cu(+c); return `${c} → ${cc} + ${u} = ${cc + u}`; }).join("; ")}.</p>`,
            R`<p>(iii) Total: <b>${contas(n)}</b>.</p>`], resp: String(contas(n)) }; } },
    ] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const d = p ? 7 : T.sorteio(Math.random, 1, 9); const [c, u] = Z.cu(d);
        return { enun: R`<p>Que algarismo esta haste mostra? (As contas que valem são as encostadas na barra.)</p>`, fig: figHaste(d), num: { v: d, tol: 0 },
          dicas: [R`<p>A conta de cima vale 5 quando encosta na barra; cada conta de baixo vale 1.</p>`, R`<p>Conta de 5: ${c ? "encostada" : "longe"}. Contas de 1 encostadas: ${u}.</p>`], resp: `${d}.`, sol: R`<p>Resolução: ${c ? "5 + " : ""}${u} = ${d}.</p>`, py: String(5 * c + u) }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Na fonte, a conta separada de cima de cada haste se chama go-dama. Quanto ela vale quando encosta na barra?</p>`, fig: figHaste(5), ...Z.alts("5", ["1", "10", "4", "0"], p),
        dicas: [R`<p>${SIM.ABL.NOTAS.wp_cinco.pt} …</p>`, R`<p>"go" é o número cinco em japonês; a fonte dá a tradução: "five-bead".</p>`], resp: "5", sol: R`<p>Resolução: ${nota("wp_cinco")} Vale 5; as quatro de baixo (ichi-dama) valem 1 cada uma.</p>` }) }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const d = p ? 8 : T.sorteio(Math.random, 1, 9), [c, u] = Z.cu(d);
        return { enun: R`<p>Quantas contas ficam encostadas na barra numa haste que mostra ${d}?</p>`, fig: figHaste(0), num: { v: c + u, tol: 0 },
          dicas: [R`<p>Escreva ${d} como 5c + u, com c igual a 0 ou 1 e u de 0 a 4.</p>`, R`<p>${d} = ${c ? "5 + " : ""}${u}.</p>`], resp: `${c + u}.`, sol: R`<p>Resolução: ${d} = ${c ? "5 + " : ""}${u}: ${c} conta de 5 e ${u} de 1, ${c + u} ao todo.</p>`, py: `${d}//5 + ${d}%5` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const n = p ? 384 : T.sorteio(Math.random, 101, 999);
        return { enun: R`<p>Que número está no ábaco? (Unidades na haste M.)</p>`, fig: fig(n), num: { v: n, tol: 0 },
          dicas: [R`<p>Leia haste por haste, da esquerda para a direita, só as que têm contas encostadas.</p>`, R`<p>A haste K é a das centenas.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${String(n).split("").map((c, i) => `${Z.LET[10 + i]}: ${c}`).join("; ")}. Número: ${n}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 5); let n; do { n = T.sorteio(r, 1001, 9909); } while (!/0/.test(String(n).slice(1)));
        return { enun: R`<p>Que número está no ábaco? Cuidado com as hastes do meio.</p>`, fig: fig(n), num: { v: n, tol: 0 },
          dicas: [R`<p>Uma haste com todas as contas longe da barra mostra 0, e ela conta como algarismo se tiver algarismos dos dois lados.</p>`, R`<p>Comece pela haste J, a dos milhares.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${String(n).split("").map((c, i) => `${Z.LET[9 + i]}: ${c}`).join("; ")}. Número: ${n}. É o mesmo cuidado do exemplo da fonte, 8036.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const i = p ? 2 : T.sorteio(Math.random, 1, 4), nome = ["dezenas", "centenas", "milhares", "dezenas de milhar"][i - 1];
        return { enun: R`<p>Com a haste das unidades em M, que haste é a das ${nome}?</p>`, fig: fig(0), ...Z.alts(Z.LET[12 - i], ["M", "L", "K", "J", "I", "H", "B", "A"], p),
          dicas: [R`<p>${SIM.ABL.NOTAS.wp_casas.pt}</p>`, R`<p>Cada casa a mais é uma haste à esquerda.</p>`], resp: Z.LET[12 - i], sol: R`<p>Resolução: ${nota("wp_casas")} Unidades em M, dezenas em L, centenas em K, milhares em J, dezenas de milhar em I: as ${nome} ficam em ${Z.LET[12 - i]}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const d = p ? 6 : T.sorteio(Math.random, 1, 9), certo = Z.mexe(0, d).join(" e ");
        const err = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== d).map((x) => Z.mexe(0, x).join(" e ")).concat(["suba a conta de 5 e " + Z.mexe(0, d % 5 || 1)[0]]);
        return { enun: R`<p>Numa haste com todas as contas longe da barra, o que fazer para mostrar ${d}?</p>`, fig: figHaste(0), ...Z.alts(certo, err, p),
          dicas: [R`<p>${SIM.ABL.NOTAS.wp_liga2.pt}</p>`, R`<p>${d} = ${d >= 5 ? "5 + " : ""}${d % 5}.</p>`], resp: certo, sol: R`<p>Resolução: ${nota("wp_liga2")} Para ${d}: ${certo}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const n = p ? 50607 : T.sorteio(Math.random, 10000, 99999);
        return { enun: R`<p>Que número está no ábaco?</p>`, fig: fig(n), num: { v: n, tol: 0 },
          dicas: [R`<p>São cinco hastes com algarismos: de I até M.</p>`, R`<p>O ponto em J marca o grupo dos milhares: tudo o que fica à esquerda dele, incluindo ele, são os milhares.</p>`], resp: `${n}.`, sol: R`<p>Resolução: ${String(n).split("").map((c, i) => `${Z.LET[8 + i]}: ${c}`).join("; ")}. Número: ${n}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const n = p ? 2718 : T.sorteio(Math.random, 1000, 9999);
        return { enun: R`<p>Quantas contas, ao todo, ficam encostadas na barra quando o ábaco mostra ${n}?</p>`, fig: fig(0), num: { v: contas(n), tol: 0 },
          dicas: [R`<p>Em cada haste, conte a conta de 5 (se o algarismo for 5 ou mais) e as contas de 1 (o resto da divisão por 5).</p>`, R`<p>${String(n)[0]} usa ${BEADS[+String(n)[0]]}.</p>`], resp: `${contas(n)}.`, sol: R`<p>Resolução: ${String(n).split("").map((c) => `${c} → ${BEADS[+c]}`).join("; ")}. Total: ${contas(n)}.</p>`, py: `sum([[0,1,2,3,4,1,2,3,4,5][${n}//10**j%10] for j in range(4)])` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const c = p ? 1 : T.sorteio(Math.random, 0, 1), u = p ? 3 : T.sorteio(Math.random, c ? 0 : 1, 4), d = 5 * c + u;
        return { enun: R`<p>Uma haste tem a conta de 5 ${c ? "encostada na barra" : "longe da barra"} e ${u} ${u === 1 ? "conta" : "contas"} de 1 encostada${u === 1 ? "" : "s"}. Que algarismo ela mostra?</p>`, fig: figHaste(d), num: { v: d, tol: 0 },
          dicas: [R`<p>Só valem as contas encostadas.</p>`, R`<p>Conta de 5 encostada soma 5.</p>`], resp: `${d}.`, sol: R`<p>Resolução: ${c ? "5 + " : ""}${u} = ${d}.</p>`, py: `5*${c} + ${u}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const k = p ? 3 : T.sorteio(Math.random, 0, 5), v = BEADS.filter((b) => b === k).length;
        return { enun: R`<p>Quantos algarismos, de 0 a 9, se mostram numa haste com exatamente ${k} ${k === 1 ? "conta encostada" : "contas encostadas"} na barra?</p>`, fig: tab09, num: { v, tol: 0 },
          dicas: [R`<p>Para cada algarismo d, as contas encostadas são (d ÷ 5, sem resto) + (resto de d ÷ 5).</p>`, R`<p>A figura mostra os dez algarismos, como a fonte: conte.</p>`], resp: `${v}.`, sol: R`<p>Contas encostadas de 0 a 9: ${BEADS.join(", ")}. Com ${k}: ${BEADS.map((b, i) => (b === k ? i : null)).filter((x) => x !== null).join(" e ") || "nenhum"}, ${v} ao todo.</p>`, py: `len([d for d in range(10) if d//5 + d%5 == ${k}])` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const m = p ? 9 : T.sorteio(Math.random, 3, 16); let best = -1; for (let n = 0; n < 10000; n++) if (contas(n) === m) best = n;
        return { enun: R`<p>Usando só as quatro hastes da direita (J a M), qual é o maior número que se mostra com exatamente ${m} contas encostadas na barra?</p>`, fig: fig(0), num: { v: best, tol: 0 },
          dicas: [R`<p>Para o número ser grande, o algarismo da esquerda tem de ser o maior possível. Quais algarismos gastam poucas contas e valem muito?</p>`, R`<p>O 5 gasta uma conta só; o 9 gasta cinco.</p>`], resp: `${best}.`, sol: R`<p>Escolha haste por haste, da esquerda, o maior algarismo que ainda deixa as contas que faltam caberem nas hastes da direita (cada haste aceita de 0 a 5 contas). Resultado: ${best} (${String(best).split("").map((c) => BEADS[+c]).join(" + ")} = ${m}).</p>`, py: `max([n for n in range(10000) if ${pyB(4)} == ${m}])` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const m = p ? 3 : T.sorteio(Math.random, 2, 6); let c = 0; for (let n = 0; n < 1000; n++) if (contas(n) === m) c++;
        return { enun: R`<p>De 0 a 999, quantos números se mostram com exatamente ${m} contas encostadas na barra (nas hastes K, L e M)?</p>`, fig: fig(0), num: { v: c, tol: 0 },
          dicas: [R`<p>Cada haste dá de 0 a 5 contas. Quantos algarismos dão 0, 1, 2, …? (Veja o exercício 11.)</p>`, R`<p>Conte as maneiras de repartir ${m} entre três hastes e, em cada parte, quantos algarismos servem.</p>`], resp: `${c}.`, sol: R`<p>Algarismos por número de contas: 0 → 1 (só o 0), 1 a 4 → 2 cada, 5 → 1 (o 9). Somando sobre as maneiras de repartir ${m} em três hastes, dá ${c}. (Conferido número a número, de 0 a 999.)</p>`, py: `len([n for n in range(1000) if ${pyB(3)} == ${m}])` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const h = p ? 7 : esc([7, 9, 11, 13]), v = Math.pow(10, h) - 1;
        return { enun: R`<p>${SIM.ABL.NOTAS.wp_impar.pt} Num soroban de ${h} hastes, com as unidades na última haste da direita, qual é o maior número inteiro que se mostra?</p>`, fig: Z.fig(Z.vazio(h).map(() => 9), { D, uni: h - 1, letras: true }), num: { v, tol: 0 },
          dicas: [R`<p>Cada haste mostra no máximo 9.</p>`, R`<p>${h} algarismos 9.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${nota("wp_impar")} Com ${h} hastes, o maior número é ${"9".repeat(h)} = 10^${h} − 1.</p>`, py: `10**${h} - 1` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), a = T.sorteio(r, 1000, 9999), b = T.sorteio(r, 1000, 9999), v = T.contasMexidas(Z.estadoDe(a, 12), Z.estadoDe(b, 12));
        return { enun: R`<p>O ábaco mostra ${a}. Quantas contas é preciso mexer, no mínimo, para ele passar a mostrar ${b}? (Mexer haste por haste, sem regra nenhuma.)</p>`, fig: fig(a), num: { v, tol: 0 },
          dicas: [R`<p>Em cada haste, compare a conta de 5 (encostada ou não) e quantas contas de 1 estão encostadas, antes e depois.</p>`, R`<p>Numa haste que vai de 3 para 6: a de 5 desce (1) e duas de 1 descem (2): 3 contas.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${String(a).split("").map((c, i) => { const x = +c, y = +String(b)[i], [c0, u0] = Z.cu(x), [c1, u1] = Z.cu(y); return `${Z.LET[9 + i]}: ${x} → ${y}, ${Math.abs(c0 - c1) + Math.abs(u0 - u1)}`; }).join("; ")}. Total: ${v}.</p>`,
          py: `sum([abs(${a}//10**j%10//5 - ${b}//10**j%10//5) + abs(${a}//10**j%10%5 - ${b}//10**j%10%5) for j in range(4)])` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const k = p ? 4 : T.sorteio(Math.random, 2, 6), v = Number("5".repeat(k));
        return { enun: R`<p>Nas ${k} hastes da direita, só a conta de 5 de cada haste está encostada na barra; nenhuma conta de 1. Que número o ábaco mostra?</p>`, fig: fig(v), num: { v, tol: 0 },
          dicas: [R`<p>Cada uma dessas hastes mostra o mesmo algarismo.</p>`, R`<p>Esse algarismo é o 5.</p>`], resp: `${v}.`, sol: R`<p>Resolução: ${k} algarismos 5: ${v}.</p>`, py: `sum([5*10**j for j in range(${k})])` }; } }),
    ];
    let c10 = 0, men = null; for (let n = 0; n < 10000; n++) if (contas(n) === 10) { c10++; if (men === null) men = n; }
    const chefao = F.chefao({ titulo: "Dez contas em quatro hastes",
      enun: R`<p>Use só as quatro hastes da direita (J a M). (a) Quantos números de 0 a 9999 se mostram com exatamente 10 contas encostadas na barra? (b) Qual é o menor deles? (c) Mostre que nenhum número dessas quatro hastes usa mais de 20 contas encostadas, e ache o único que usa 20.</p>`,
      fig: fig(0),
      dicas: [R`<p>Cada haste dá 0, 1, 2, 3, 4 ou 5 contas; quantos algarismos dão cada valor? (0 → 1, 1 a 4 → 2, 5 → 1.)</p>`, R`<p>Em (a), some sobre as maneiras de escrever 10 = a + b + c + d com cada parte de 0 a 5, multiplicando os números de algarismos possíveis em cada parte. Em (b), o algarismo da esquerda tem de ser o menor possível.</p>`],
      sol: R`<p><b>(a)</b> ${c10} números (contagem feita número a número, de 0 a 9999, no conferidor).</p><p><b>(b)</b> O menor é ${men}: com a haste J o menor possível, as outras três têm de dar o resto, e cada uma dá no máximo 5.</p><p><b>(c)</b> Cada haste dá no máximo 5 contas (a de 5 e as quatro de 1), e isso só acontece com o algarismo 9: no máximo 4 × 5 = 20, só em 9999.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Antes de qualquer conta</div>
        <p class="q">Um soroban tem cinco contas em cada haste. Como é que cinco contas mostram os dez algarismos, de 0 a 9?</p></div>
        ${F.chute({ q: "Numa haste, a conta de cima está encostada na barra e duas de baixo também. Que algarismo é?", ops: ["3", "7", "5", "2"], certa: 1, exp: "A conta de cima vale 5 e as de baixo valem 1 cada uma, mas só quando encostam na barra: 5 + 1 + 1 = 7." })}`),
      F.secao("partes", "As partes do soroban", R`
        <p>A figura mostra um soroban de 13 hastes, desenhado pelo site, com o número 8036 (o exemplo da fonte). As partes, como a fonte as descreve:</p>${partes}
        <ul><li><b>Hastes</b> (as varetas em pé): ${SIM.ABL.NOTAS.wp_digito.pt}. ${SIM.ABL.NOTAS.wp_13.pt} ${SIM.ABL.NOTAS.wp_impar.pt}</li>
        <li><b>A conta de cima</b>, ${SIM.ABL.NOTAS.wp_nomes.pt}: ${SIM.ABL.NOTAS.wp_cinco.pt} go-dama.</li>
        <li><b>As quatro contas de baixo</b>, ${SIM.ABL.NOTAS.wp_nomes2.pt}: ${SIM.ABL.NOTAS.wp_um.pt} ichi-dama.</li>
        <li><b>A barra</b>: ${SIM.ABL.NOTAS.wp_barra.pt}</li>
        <li><b>Os pontos</b> na barra: ${SIM.ABL.NOTAS.wp_ponto.pt}.</li></ul>
        ${nota("in_41")}
        ${F.caixa("ideia", R`<p>Nas figuras deste capítulo, o ponto fica na haste das unidades e a cada três hastes para a esquerda (escolha do site; a fonte só diz que há um ponto a cada três hastes). As letras A a M em cima das hastes são as da fonte, que nomeia as hastes assim nas tabelas.</p>`, "Pontos e letras")}`),
      F.secao("valer", "Quando uma conta vale", R`
        ${nota("wp_liga")}${nota("wp_liga2")}
        <p>Então o algarismo de uma haste é a soma das contas encostadas: 5 se a de cima encosta, mais 1 para cada uma de baixo encostada. Os dez algarismos, como a fonte os desenha:</p>${tab09}
        ${F.demo("Cada algarismo tem um jeito só de ser mostrado", R`<p><b>Com números primeiro.</b> 7 = 5 + 2: a de cima encosta e duas de baixo encostam. Haveria outro jeito? Sem a de cima, as de baixo dão no máximo 4: não chega a 7. Com a de cima, faltam 2, e só duas de baixo dão 2. Um jeito só.</p>
          <p><b>Em geral.</b> Numa haste, seja c = 1 se a conta de 5 encosta (c = 0 se não) e u o número de contas de 1 encostadas, de 0 a 4. O algarismo é d = 5c + u. Dado d de 0 a 9, a divisão de d por 5 dá quociente c e resto u, e o quociente e o resto da divisão são únicos (com 0 ≤ u ≤ 4). Como d ≤ 9, o quociente é 0 ou 1: cabe numa conta só. São 2 × 5 = 10 posições possíveis para uma haste (c de dois jeitos, u de cinco) e 10 algarismos: cada posição mostra um algarismo diferente, e todos aparecem. ∎</p>`)}
        ${F.formula(R`d = 5c + u,\qquad c \in \{0, 1\},\quad u \in \{0, 1, 2, 3, 4\}`, "O algarismo de uma haste")}
        ${nota("wp_biquinario")}
        ${F.caixa("pegadinha", R`<p>A conta de 5 vale quando <b>desce</b> até a barra; as de 1 valem quando <b>sobem</b>. Ler ao contrário (contar as contas longe da barra) dá o "complemento": quem lê 7 como "a de cima longe e duas de baixo longe" acaba lendo 2. A regra é uma só: vale o que encosta na barra.</p>`, "Contar as contas erradas")}`),
      F.secao("ler", "Ler um número de várias hastes", R`
        ${nota("wp_casas")}${nota("wp_8036")}
        ${fig(8036, { marca: [10] })}
        <p>A haste K, com todas as contas longe da barra, mostra 0. Esse zero conta: sem ele, o número viraria 836.</p>
        ${nota("wp_unidade")}${nota("wp_grupos")}
        ${F.demo("Cada número tem um jeito só de ser mostrado", R`<p><b>Com números primeiro.</b> Em três hastes cabem os números de 000 a 999: são 10 × 10 × 10 = 1000 números, e há 10 × 10 × 10 = 1000 jeitos de arrumar as três hastes (cada uma com 10 posições). Cada jeito mostra um número só, porque cada haste mostra um algarismo só (a demonstração anterior) e um número de três algarismos tem um jeito só de ser escrito em casas.</p>
          <p><b>Em geral.</b> Com n hastes e as unidades na última, a figura mostra a₁a₂…aₙ, isto é, a₁·10ⁿ⁻¹ + … + aₙ. A escrita decimal de um número entre 0 e 10ⁿ − 1 é única, e cada aᵢ tem um jeito só de ser mostrado. Logo o ábaco de n hastes mostra exatamente os 10ⁿ números de 0 a 10ⁿ − 1, cada um de um jeito só. ∎</p>`)}
        ${F.formula(R`\text{valor} = a_1\cdot 10^{n-1} + a_2\cdot 10^{n-2} + \cdots + a_n`, "O número de n hastes (unidades na última)")}
        ${F.caixa("fisico", R`<p>Quem calcula no ábaco não "lê" cada haste somando 5 + 1 + 1: com a prática, a forma das contas vira o algarismo, como uma letra vira um som. Por isso a fonte insiste no "ligado" (encostado) e "desligado": olhar só o que encosta na barra é o que deixa ler rápido. O laboratório abaixo treina exatamente isso, nos dois sentidos.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino: ler e montar", R`<p>No modo "ler", o ábaco mostra um número e você escreve; no modo "montar", você mexe as contas (clique ou arraste; no teclado, setas e algarismos) até mostrar o número pedido.</p><div id="lab-ler"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>O soroban tem um treino próprio, de cabeça: ${SIM.ABL.NOTAS.wp_anzan.pt} (na fonte: "${SIM.ABL.NOTAS.wp_anzan.en}"). Para isso, ler e imaginar as contas sem hesitar é o primeiro passo: é o que este tema treina. Nas questões de contagem (como os exercícios 11 a 13 e o chefão), a pergunta é sempre a mesma por trás: de quantos jeitos as contas se arrumam?</p>`)}
        ${F.caixa("ponte", R`<p>"Decimal codificado em binário" é o nome que a computação dá a guardar cada algarismo decimal em pedacinhos de dois estados (ligado e desligado). O soroban faz isso com duas partes: uma conta de dois estados (a de 5) e um grupo de cinco estados (as de 1), daí o "bi-quinário" da fonte. A ideia de representar números com peças de poucos estados é a base da eletrônica digital.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Cada haste: uma conta de 5 em cima, quatro de 1 embaixo; vale o que encosta na barra.</li><li>Algarismo = 5c + u; cada algarismo tem uma posição só.</li><li>Lê-se da esquerda para a direita; a haste das unidades é escolhida, em geral uma com ponto.</li><li>Zero no meio é haste sem contas encostadas, e conta como algarismo.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    const e = document.getElementById("lab-ler"); e.outerHTML = F.lab("Ler e montar números no ábaco", "lab-ler"); SIM.abLer(document.getElementById("lab-ler"), F);
  },
});
