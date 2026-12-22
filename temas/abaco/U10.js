/* Ábaco U10 · Dividir.
   Fonte (SIM.ABL; Wikibooks "Traditional Abacus and Bead Arithmetic", capítulos "Division" e "Modern and traditional division; close
   relatives"; CC BY-SA 4.0): as tabelas "4727 ÷ 72" (divisão moderna) e "1225 ÷ 35" (por subtrações com contador e pela divisão moderna,
   com o algarismo provisório baixado), e as frases sobre o algarismo provisório (dm_*). O gerador confere que o método do site passa pelos
   estados dessas tabelas, e testa 3000 divisões.
   Do site: o lugar do quociente quando o divisor cabe nos primeiros algarismos (duas hastes à esquerda), a estimativa (dois algarismos ÷
   primeiro algarismo do divisor, no máximo 9) e a demonstração de que, com ela, nunca é preciso subir o algarismo (medido também: 20 000
   divisões sorteadas, nenhuma subida). */
F.registrar("abaco/U10", {
  retoma: ["abaco/U08", "abaco/U09"],
  html(F) {
    const R = String.raw, Z = SIM.abl, T = SIM.abT, nota = Z.nota, TAB = SIM.ABL.TAB, L = Z.LET;
    const tabD = (c, de) => T.tabPassos(c.passos, { de: de || 0 });
    const tabFonte = (k, notas) => `<table class="tb" style="font-size:.9em"><tr><th>ábaco na fonte</th><th>nota na fonte</th>${notas ? "<th>tradução do site</th>" : ""}</tr>${TAB[k].map((l, i) => `<tr><td style="font-family:ui-monospace,monospace;white-space:pre">${l.abaco.replace(/[<>&]/g, "")}</td><td lang="en">${l.nota.replace(/[<>&]/g, "")}</td>${notas ? `<td>${notas[i] || ""}</td>` : ""}</tr>`).join("")}</table>`;
    const sorteia = (r, ay, aq, comResto) => { const y = T.sorteio(r, Math.pow(10, ay - 1) + (ay === 1 ? 1 : 0), Math.pow(10, ay) - 1), q = T.sorteio(r, Math.pow(10, aq - 1), Math.pow(10, aq) - 1), rr = comResto ? T.sorteio(r, 1, y - 1) : 0; return [q * y + rr, y]; };
    const conta = (c, k) => c.passos.filter((q) => q.tipo === k).length;
    const d4727 = Z.divide(4727, 72), d1225 = Z.divide(1225, 35), d100 = Z.divide(100, 19);
    const exQ = (n, nivel, ay, aq, comResto) => F.exercicio({ n, nivel, gerar: (p) => { const r = T.rnd(p, n), [x, y] = sorteia(r, ay, aq, comResto), c = Z.divide(x, y);
      return { enun: R`<p>Faça ${x} ÷ ${y} no ábaco, pela divisão moderna. Qual é o quociente?${comResto ? " (Sobra resto.)" : ""}</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: c.q, tol: 0 },
        dicas: [R`<p>Algarismo provisório: os dois primeiros algarismos do que sobra ÷ ${String(y)[0]} (no máximo 9).</p>`, R`<p>Se não der para tirar, baixe o algarismo e devolva o que foi tirado a mais.</p>`], resp: `${c.q}.`, sol: R`<p>Passo a passo:</p>${tabD(c)}<p>Quociente ${c.q}${c.r ? `, resto ${c.r}` : ""}.</p>`, py: `${x} // ${y}` }; } });

    const exemplos = F.exemplo({ titulo: "Dividir no ábaco", casos: [
      { nome: "4727 ÷ 72, como na fonte", gerar: (p) => ({ enun: R`<p>Faça 4727 ÷ 72 pela divisão moderna.</p>`, fig: Z.fig(d4727.passos[0].estado, { D, letras: true, digitos: true }),
        passos: [R`<p>(i) Divisor 72 em AB; dividendo em F a I (duas hastes vazias e uma para o quociente).</p>`, R`<p>(ii) ${nota("dm_provisorio")} Aqui: 47 ÷ 7 ≈ 6, posto em E; tira-se 6 × 7 de FG e 6 × 2 de GH.</p>`, R`<p>(iii) Depois 40 ÷ 7 ≈ 5, em F; tira-se 5 × 7 e 5 × 2. Os passos:</p>${tabD(d4727)}`, R`<p>(iv) Quociente <b>65</b> (E e F), resto <b>47</b> (G a I).</p>`], resp: "65, resto 47" }) },
      { nome: "1225 ÷ 35: o provisório baixa", gerar: (p) => ({ enun: R`<p>Faça 1225 ÷ 35.</p>`, fig: Z.fig(d1225.passos[0].estado, { D, letras: true, digitos: true }),
        passos: [R`<p>(i) 12 ÷ 3 = 4. Tira-se 4 × 3 = 12 de FG; mas 4 × 5 = 20 não dá para tirar de GH (sobrou 02).</p>`, R`<p>(ii) ${nota("dm_baixa")} Baixa-se para 3 e devolve-se 1 × 3 (o que foi tirado a mais). ${nota("dm_corrige")}</p>`, R`<p>(iii) Os passos:</p>${tabD(d1225)}`, R`<p>(iv) Quociente <b>35</b>, resto 0.</p>`], resp: "35" }) },
      { nome: "Um sorteado de 3 algarismos por 1", gerar: (p) => { const r = T.rnd(p, 3), [x, y] = sorteia(r, 1, 2, false), c = Z.divide(x, y);
        return { enun: R`<p>Faça ${x} ÷ ${y}.</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }),
          passos: [R`<p>(i) Divisor em A, dividendo a partir de E.</p>`, R`<p>(ii) Quando o divisor cabe no primeiro algarismo, o site põe o algarismo do quociente duas hastes à esquerda dele (escolha do site, que deixa o quociente terminar sempre na mesma haste).</p>${tabD(c)}`, R`<p>(iii) Quociente <b>${c.q}</b>.</p>`], resp: String(c.q) }; } },
    ] });

    const exs = [
      exQ(1, "Físico", 1, 2, false),
      exQ(2, "Físico", 2, 2, false),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 3), t = T.sorteio(r, 10, 99), d0 = T.sorteio(r, 2, 9), q = Math.min(9, Math.floor(t / d0));
        return { enun: R`<p>Os dois primeiros algarismos do que sobra formam ${t}, e o divisor começa com ${d0}. Qual algarismo provisório o método deste tema tenta?</p>`, fig: Z.fig([d0, 0, 0, 0, Math.floor(t / 10), t % 10], { D, letras: true, digitos: true, larg: 300 }), num: { v: q, tol: 0 },
          dicas: [R`<p>${t} ÷ ${d0}, sem a parte quebrada.</p>`, R`<p>Se der 10 ou mais, tenta-se 9.</p>`], resp: `${q}.`, sol: R`<p>Resolução: ${t} ÷ ${d0} = ${Math.floor(t / d0)}${Math.floor(t / d0) > 9 ? ", que passa de 9: tenta-se 9" : ""}.</p>`, py: `min(9, ${t} // ${d0})` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const m = p ? 2 : 1 + Math.floor(Math.random() * 2);
        return { enun: R`<p>Com um divisor de ${m} ${m === 1 ? "algarismo" : "algarismos"} em A…, em que haste começa o dividendo, nesta arrumação?</p>`, fig: Z.fig(Z.vazio(13), { D, letras: true }), ...Z.alts(L[m + 3], ["B", "C", "D", "E", "F", "G", "H"].filter((x) => x !== L[m + 3]), p),
          dicas: [R`<p>Depois do divisor: duas hastes vazias e uma para o primeiro algarismo do quociente.</p>`, R`<p>Na fonte, 72 em AB e 4727 a partir de F.</p>`], resp: L[m + 3], sol: R`<p>Divisor em ${L.slice(0, m)}; o dividendo começa ${3} hastes depois: ${L[m + 3]}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 5), y = T.sorteio(r, 3, 9), x = T.sorteio(r, 2 * y, 12 * y);
        return { enun: R`<p>Pelo método das subtrações com contador (como na tabela 1225 ÷ 35 da fonte), quantas vezes se tira ${y} de ${x} antes de sobrar menos que ${y}?</p>`, fig: Z.fig(Z.estadoDe(x, 12), { D, letras: true, digitos: true }), num: { v: Math.floor(x / y), tol: 0 },
          dicas: [R`<p>Cada vez que se tira ${y}, o contador soma 1.</p>`, R`<p>Quantos ${y} cabem em ${x}?</p>`], resp: `${Math.floor(x / y)}.`, sol: R`<p>Resolução: ${Math.floor(x / y)} vezes; sobra ${x % y}.</p>`, py: `${x} // ${y}` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Por que a divisão moderna é a que se ensina hoje, segundo a fonte?</p>`, fig: Z.fig(d4727.passos[0].estado, { D, letras: true }), ...Z.alts("porque é a mais parecida com a divisão no papel, e se baseia na tabuada", ["porque dispensa a tabuada", "porque é a única que dá o resto", "porque só funciona com divisores de um algarismo", "porque não precisa de algarismo provisório"], p),
        dicas: [R`<p>${nota("dm_escrita")}</p>`, R`<p>E o que ela usa em cada passo?</p>`], resp: "porque é a mais parecida com a divisão no papel, e se baseia na tabuada", sol: R`<p>${nota("di_md")}</p>` }) }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 7), [x, y] = sorteia(r, 1, 2, true), c = Z.divide(x, y);
        return { enun: R`<p>Fazendo ${x} ÷ ${y} no ábaco, qual é o resto que fica nas últimas hastes?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: c.r, tol: 0 },
          dicas: [R`<p>O resto é o que sobra do dividendo depois de tirar todos os produtos.</p>`, R`<p>Ele é menor que ${y}.</p>`], resp: `${c.r}.`, sol: R`<p>Resolução: quociente ${c.q}, resto ${c.r} (${c.q} × ${y} + ${c.r} = ${x}).</p>`, py: `${x} % ${y}` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const r = T.rnd(p, 8); let x, y, c; do { [x, y] = sorteia(r, 2, 1, false); x = x * 10 + T.sorteio(r, 0, 9); c = Z.divide(x, y); } while (!conta(c, "baixa")); const pq = c.passos.find((q) => q.tipo === "q"), q0 = pq.estado[pq.k];
        return { enun: R`<p>Em ${x} ÷ ${y}, o primeiro algarismo provisório é ${q0}. O que acontece com ele?</p>`, fig: Z.fig(pq.estado, { D, letras: true, digitos: true }), ...Z.alts(`baixa para ${q0 - 1} ou menos`, [`fica ${q0}`, `sobe para ${q0 + 1}`, "vira 0 e o quociente perde um algarismo", `fica ${q0} e o resto passa de ${y}`], p),
          dicas: [R`<p>${q0} × ${y} = ${q0 * y}. Cabe no que há?</p>`, R`<p>${nota("dm_baixa")}</p>`], resp: `baixa para ${q0 - 1} ou menos`, sol: R`<p>${q0} × ${y} = ${q0 * y} não cabe: o algarismo baixa (${conta(c, "baixa")} ${conta(c, "baixa") === 1 ? "vez" : "vezes"} nesta conta).</p>${tabD(c)}` }; } }),
      exQ(9, "Físico", 1, 3, true),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => ({ enun: R`<p>Por que errar o algarismo provisório não é grave no ábaco, segundo a fonte?</p>`, fig: Z.fig(d1225.passos[3].estado, { D, letras: true, digitos: true }), ...Z.alts("porque o ábaco deixa corrigir depressa e sem deixar rastro", ["porque o resto corrige sozinho no fim", "porque o algarismo provisório nunca erra", "porque a divisão moderna não usa algarismo provisório", "porque se apaga tudo e recomeça"], p),
        dicas: [R`<p>No papel, corrigir deixa rabisco.</p>`, R`<p>${nota("dm_corrige")}</p>`], resp: "porque o ábaco deixa corrigir depressa e sem deixar rastro", sol: R`<p>${nota("dm_corrige")} Baixar o algarismo é mexer uma conta, e devolver o que foi tirado a mais é somar.</p>` }) }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 11); let x, y, c; do { [x, y] = sorteia(r, 2, 2, true); c = Z.divide(x, y); } while (!conta(c, "baixa")); const n = conta(c, "baixa");
        return { enun: R`<p>Fazendo ${x} ÷ ${y} pela divisão moderna (com a estimativa deste tema), quantas vezes, ao todo, um algarismo provisório é baixado?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>Faça a conta, algarismo por algarismo.</p>`, R`<p>Cada "não dá para tirar" é uma baixa.</p>`], resp: `${n}.`, sol: R`<p>Passo a passo:</p>${tabD(c)}<p>Baixas: ${n}.</p>`, py: String(n) }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Com a estimativa deste tema (dois primeiros algarismos ÷ primeiro algarismo do divisor), por que o algarismo provisório nunca é pequeno demais?</p>`, fig: Z.fig(d4727.passos[1].estado, { D, letras: true, digitos: true }), ...Z.alts("porque olhar só o primeiro algarismo do divisor faz o divisor parecer menor, e o quociente estimado maior", ["porque o divisor sempre tem dois algarismos", "porque é pequeno demais, sim: por isso se sobe", "porque o resto sempre é zero", "porque o quociente nunca passa de 5"], p),
        dicas: [R`<p>72 "parece" 70 para quem olha só o 7.</p>`, R`<p>Dividir pelo número menor dá resultado maior.</p>`], resp: "porque olhar só o primeiro algarismo do divisor faz o divisor parecer menor, e o quociente estimado maior", sol: R`<p>Divisor y ≥ d₀·10^(m−1); o que sobra é menor que (T + 1)·10^(m−1). Então o algarismo certo é ≤ T ÷ d₀ (sem quebrados) e ≤ 9: a estimativa nunca fica abaixo dele. O site mediu: em 20 000 divisões sorteadas, nenhuma precisou subir.</p>` }) }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 13), [x, y] = sorteia(r, 2, T.sorteio(r, 2, 4), true), n = String(Math.floor(x / y)).length;
        return { enun: R`<p>Quantos algarismos tem o quociente de ${x} ÷ ${y}?</p>`, fig: Z.fig(Z.divide(x, y).passos[0].estado, { D, letras: true, digitos: true }), num: { v: n, tol: 0 },
          dicas: [R`<p>O divisor cabe nos primeiros ${String(y).length} algarismos de ${x}, ou precisa de um a mais?</p>`, R`<p>Algarismos do dividendo − algarismos do divisor, mais 1 se o divisor cabe.</p>`], resp: `${n}.`, sol: R`<p>Resolução: quociente ${Math.floor(x / y)}, ${n} algarismos.</p>`, py: `len([j for j in range(20) if ${x} // ${y} >= 10**j])` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 14), [x, y] = sorteia(r, T.sorteio(r, 1, 2), 2, true), c = Z.divide(x, y), h = c.fim - c.m - 1;
        return { enun: R`<p>Fazendo ${x} ÷ ${y} nesta arrumação, em que haste fica o último algarismo do quociente?</p>`, fig: Z.fig(c.passos[0].estado, { D, letras: true, digitos: true }), ...Z.alts(L[h], L.slice(3, 11).split("").filter((v) => v !== L[h]), p),
          dicas: [R`<p>O resto ocupa as últimas ${String(y).length} hastes do dividendo.</p>`, R`<p>O quociente termina logo à esquerda do resto.</p>`], resp: L[h], sol: R`<p>Dividendo até ${L[c.fim]}; resto nas últimas ${c.m} hastes (${L[c.fim - c.m + 1]}–${L[c.fim]}); quociente termina em ${L[h]}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = T.rnd(p, 15), y = T.sorteio(r, 12, 98), q = T.sorteio(r, 21, 99), rr = T.sorteio(r, 1, y - 1);
        return { enun: R`<p>Uma divisão por ${y} deu quociente ${q} e resto ${rr}. Qual era o dividendo? (Multiplicar e dividir são inversas.)</p>`, fig: Z.fig(Z.estadoDe(q * y + rr, 12), { D, letras: true, uni: 12 }), num: { v: q * y + rr, tol: 0 },
          dicas: [R`<p>${nota("mu_inversas2")}</p>`, R`<p>dividendo = quociente × divisor + resto.</p>`], resp: `${q * y + rr}.`, sol: R`<p>Resolução: ${q} × ${y} + ${rr} = ${q * y + rr}.</p>`, py: `${q} * ${y} + ${rr}` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => ({ enun: R`<p>Faça a conta da fonte, 4727 ÷ 72. Qual é o quociente?</p>`, fig: Z.fig(d4727.passos[0].estado, { D, letras: true, digitos: true }), num: { v: 65, tol: 0 },
        dicas: [R`<p>47 ÷ 7 ≈ 6.</p>`, R`<p>Depois, 40 ÷ 7 ≈ 5.</p>`], resp: "65.", sol: R`<p>Resolução: quociente 65, resto 47, como na tabela da fonte:</p>${tabFonte("div4727")}`, py: "4727 // 72" }) }),
    ];
    const chefao = F.chefao({ titulo: "O algarismo provisório, por dentro",
      enun: R`<p>(a) Mostre que, em todo momento da divisão moderna, vale: dividendo = (quociente já escrito) × divisor × (a potência de 10 do lugar) + (o que sobra). (b) Mostre que a estimativa deste tema nunca é menor que o algarismo certo, então nunca é preciso subir. (c) Em 100 ÷ 19, quantas vezes o algarismo provisório baixa? Por que tantas?</p>`,
      fig: Z.fig(d100.passos[0].estado, { D, letras: true, digitos: true }),
      dicas: [R`<p>(a) Cada passo tira q·dⱼ de um lugar e põe q no lugar correspondente do quociente; cada baixa devolve.</p>`, R`<p>(c) 10 ÷ 1 = 10 → 9; mas 19 está mais perto de 20 que de 10.</p>`],
      sol: R`<p><b>(a)</b> No começo, quociente 0 e sobra = dividendo. Escrever $q$ na casa $10^s$ do quociente e tirar $q \cdot y \cdot 10^s$ (os $q\,d_j$, cada um no seu lugar) não muda "quociente × divisor + sobra"; baixar $q$ para $q - 1$ e devolver $1 \cdot d_j$ também não. Então a igualdade vale sempre.</p><p><b>(b)</b> Seja $T$ o número dos dois primeiros algarismos do que sobra, no lugar certo. O divisor é pelo menos $d_0\cdot 10^{m-1}$ e o que sobra é menor que $(T + 1)\cdot 10^{m-1}$; então o algarismo certo $q^*$ satisfaz $q^* \lt (T + 1)/d_0$, isto é, $q^* \le \lfloor T/d_0 \rfloor$, e $q^* \le 9$. A estimativa $\min(9, \lfloor T/d_0\rfloor)$ é $\ge q^*$.</p><p><b>(c)</b> ${conta(d100, "baixa")} vezes: 10 ÷ 1 dá 10, tenta-se 9, e o certo é ${d100.q} (19 "parece" 10 para quem olha só o 1). Quanto mais o segundo algarismo do divisor pesa, mais baixas.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Ábaco · Dividir com a tabuada</div>
        <p class="q">Dividir é perguntar "quantas vezes cabe". Dá para fazer isso no ábaco sem tirar o divisor centenas de vezes?</p></div>
        ${F.chute({ q: "Em 4727 ÷ 72, a fonte começa tentando qual algarismo?", ops: ["6, porque 47 ÷ 7 ≈ 6", "4, o primeiro algarismo do dividendo", "7, o primeiro algarismo do divisor"], certa: 0, exp: "A fonte simplifica: olha 47 e o 7 do divisor. 47 ÷ 7 ≈ 6. Depois confere tirando 6 × 72." })}`),
      F.secao("subtracoes", "Dividir é tirar de novo e de novo", R`
        <p>A fonte mostra primeiro 1225 ÷ 35 só com subtrações e um contador:</p>${tabFonte("div1225sub")}
        ${F.demo("Dividir por subtrações dá quociente e resto", R`<p><b>Com números primeiro.</b> 23 ÷ 7: 23 → 16 → 9 → 2, três subtrações, e 2 &lt; 7. Quociente 3, resto 2: 3 × 7 + 2 = 23.</p>
          <p><b>Em geral.</b> Tirando $y$ de $x$ enquanto der, depois de $q$ vezes sobra $r = x - qy$, e para-se quando $0 \le r \lt y$. Esse par é único: se $x = qy + r = q'y + r'$ com os dois restos entre 0 e $y - 1$, então $(q - q')y = r' - r$, que tem valor absoluto menor que $y$; logo $q = q'$ e $r = r'$.</p>`)}
        ${F.formula(R`x = q\,y + r,\qquad 0 \le r \lt y`, "Quociente e resto")}`),
      F.secao("moderna", "A divisão moderna", R`
        ${nota("di_md")}${nota("dm_escrita")}
        <p>Arrumação (a da fonte): divisor em A…, duas hastes vazias, uma para o primeiro algarismo do quociente, e o dividendo. ${nota("dm_provisorio")} Depois de pôr o algarismo, tiram-se os produtos dele pelos algarismos do divisor, cada um uma haste mais à direita. Três coisas podem acontecer: ${nota("dm_certo")}${nota("dm_baixa")}${nota("dm_sobe")}</p>
        <p>A tabela da fonte para 1225 ÷ 35, com a baixa:</p>${tabFonte("div1225")}
        ${F.demo("Por que dá certo", R`<p><b>Com números primeiro.</b> 4727 ÷ 72: tirar 6 × 72 = 432 das centenas (4727 − 4320 = 407), escrever 6 nas dezenas do quociente; tirar 5 × 72 = 360 de 407, sobra 47, escrever 5 nas unidades. 65 × 72 + 47 = 4727.</p>
          <p><b>Em geral.</b> É a divisão longa: em cada casa, o algarismo $q$ é o maior com $q \cdot y \cdot 10^s \le$ (o que sobra), e tirar $q\cdot y\cdot 10^s$ é tirar os produtos $q\,d_j$ nos lugares certos. A igualdade "dividendo = quociente × divisor + sobra" vale em todo passo (chefão), e no fim a sobra é menor que o divisor: é o resto.</p>`)}
        ${F.formula(R`q_{\text{provisório}} = \min\Bigl(9,\ \Bigl\lfloor \tfrac{T}{d_0} \Bigr\rfloor\Bigr)\ \ge\ q^*`, "A estimativa do site (T = dois primeiros algarismos do que sobra, d₀ = primeiro algarismo do divisor)")}
        ${F.caixa("pegadinha", R`<p>Quando o algarismo baixa, é preciso devolver o que já foi tirado a mais (1 × cada algarismo do divisor já usado). Quem só baixa o número e segue em frente fica com o resto errado, e a conta "quociente × divisor + resto" não fecha.</p>`, "Baixou? Devolva")}
        ${F.caixa("fisico", R`<p>${nota("dm_corrige")} Por isso quem calcula não perde tempo procurando o algarismo exato: chuta pela estimativa e corrige mexendo duas ou três contas.</p>`, "Pense como quem calcula")}`),
      F.secao("treino", "Treino", R`<p>Primeiro, dividir tirando de novo e de novo (com contador); depois, a divisão moderna guiada no ábaco 3D, com divisor de um e de dois algarismos.</p><div id="lab-subrep"></div><div id="lab-guia-d1"></div><div id="lab-guia-d2"></div>`),
      F.secao("mais", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>Unicidade de quociente e resto (a demonstração acima) é a porta de entrada da teoria dos números: congruências, o algoritmo de Euclides e o teorema chinês dos restos começam todos dela.</p>`)}
        ${F.caixa("ponte", R`<p>Os processadores dividem com algoritmos de "tentar e corrigir" parecidos (divisão com restauração e sem restauração), e alguns usam tabelas para estimar o próximo algarismo, como a estimativa deste tema. Um erro numa dessas tabelas, num processador dos anos 1990, ficou famoso.</p>`)}`),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Dividir = quantas vezes dá para tirar o divisor (quociente e resto únicos).</li><li>Divisão moderna: divisor em A…, duas vazias, quociente, dividendo.</li><li>Provisório = dois primeiros algarismos ÷ primeiro do divisor (no máximo 9); nunca é pequeno demais.</li><li>Não deu para tirar: baixe e devolva o que foi tirado a mais.</li></ul>`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ];
  },
  montar(F) {
    let e = document.getElementById("lab-subrep"); e.outerHTML = F.lab("Dividir tirando de novo e de novo", "lab-subrep"); SIM.ablSubRep(document.getElementById("lab-subrep"), F);
    e = document.getElementById("lab-guia-d1"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-d1"); SIM.abGuia(document.getElementById("lab-guia-d1"), F, { gera: SIM.abGeraConta.div({ y0: 2, y1: 9, q0: 11, q1: 999 }) });
    e = document.getElementById("lab-guia-d2"); e.outerHTML = F.lab("Conta guiada no ábaco", "lab-guia-d2"); SIM.abGuia(document.getElementById("lab-guia-d2"), F, { semente: 5, gera: SIM.abGeraConta.div({ y0: 12, y1: 98, q0: 11, q1: 99, resto: true }) });
  },
});
