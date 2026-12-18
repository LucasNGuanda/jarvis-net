/* Japonês JG01 · Hiragana: as 46 letras e os sons.
   Nada de memória: letras, leituras (Hepburn), pronúncia (entre colchetes), a arrumação em linhas e colunas e as frases de regra vêm de SIM.JA
   (GERADO por tools/japones/gera-japones.py: Wikipedia em inglês, "Hepburn romanization" e "Hiragana"). As casas que fogem da conta
   "consoante da linha + vogal da coluna" não são listadas à mão: são achadas na hora (Z.foge), comparando a leitura da fonte com a conta.
   Palavras de treino: leituras on e kun dos kanji do primeiro ano (Wikipedia "Kyōiku kanji", com a leitura em kana do Wiktionary, só quando as
   duas fontes concordam) e palavras da "Hepburn romanization". Numa leitura de kanji, o sentido mostrado é o do KANJI na tabela da fonte.
   A tradução é do site. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG01", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, esc = F.escolha, jp = Z.jp, VOG = Z.VOG;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const G = Z.grade(), O = Z.ordemTabela(), FOG = O.filter(Z.foge), REG = O.filter((x) => !Z.foge(x) && !JA.LINHAS[x.lin].so), ANT = JA.KANA.filter((x) => x.obs === "antiga");
    const lin = (x) => JA.LINHAS[x.lin], cDe = (x) => (lin(x).so ? "ん" : lin(x).c || "∅");
    const P = Z.palavras("simples").filter((w) => !/[āīūēō']/.test(w.r) && Z.romaji(w.k, false) === w.r.toLowerCase()), P2 = P.filter((w) => [...w.k].length >= 2), PN = P2.filter((w) => w.k.includes("ん"));
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const cart = (t, s, o) => Z.cartao(t, s, D, o), le = (w) => w.r.toLowerCase(), vazias = G.filter((L) => !L.so).flatMap((L) => L.casas.map((x, c) => (x ? null : L.c + VOG[c])).filter(Boolean));
    const tabela = `<table class="tb"><tr><th></th>${VOG.map((v) => `<th>${v}</th>`).join("")}</tr>${G.map((L) => `<tr><th>${L.so ? "" : L.c || "∅"}</th>${L.casas.map((x) => `<td>${x ? `${jp(x.h)} ${Z.foge(x) && !L.so && x.obs !== "antiga" ? `<b>${x.r}</b>` : x.r}${x.obs === "antiga" ? " †" : ""}` : ""}</td>`).join("")}</tr>`).join("")}</table>`;
    const contagem = G.map((L) => L.casas.filter((x) => x && x.obs !== "antiga").length);
    const mesmaLinha = (x) => O.filter((y) => y.lin === x.lin && y !== x), mesmaCol = (x) => O.filter((y) => y.col === x.col && y !== x && !lin(y).so);
    const moraTxt = (w) => Z.moras(w.k).map((m) => `${jp(m)} <i>${Z.de(m).r}</i>`).join(" · ");

    const exemplos = F.exemplo({ titulo: "Achar, ler e ordenar, passo a passo", casos: [
      { nome: "Achar uma letra pela linha e pela coluna", gerar: (p) => { const x = pg(REG.filter((y) => lin(y).c), p, 12), L = G.find((l) => l.i === x.lin);
        return { enun: R`<p>Que letra escreve o som <b>${x.r}</b>?</p>`, fig: Z.casas(L.casas.map((y) => (y === x ? "?" : y ? y.h : "·")), D, { leit: L.casas.map((y, c) => (y ? (y === x ? x.r : y.r) : "vazia")), marca: [x.col] }),
          passos: [R`<p>(i) Separe o som: consoante <i>${lin(x).c}</i> + vogal <i>${VOG[x.col]}</i>.</p>`, R`<p>(ii) A consoante dá a <b>linha</b>: a do <i>${lin(x).c}</i>, que é ${L.casas.filter(Boolean).map((y) => jp(y.h)).join(" ")}.</p>`,
            R`<p>(iii) A vogal dá a <b>coluna</b>. A ordem é sempre <i>a, i, u, e, o</i>: <i>${VOG[x.col]}</i> é a ${["primeira", "segunda", "terceira", "quarta", "quinta"][x.col]}.</p>`, R`<p>(iv) Linha do <i>${lin(x).c}</i>, ${["primeira", "segunda", "terceira", "quarta", "quinta"][x.col]} casa: ${jp(x.h)}.</p>`], resp: R`${jp(x.h)}` }; } },
      { nome: "Ler uma palavra, letra por letra", gerar: (p) => { const w = pg(P2.filter((y) => [...y.k].length >= 3), p, 0), ms = Z.moras(w.k);
        return { enun: R`<p>Leia ${jp(w.k)}.</p>`, fig: Z.figMoras(w.k, D, { esconde: true }),
          passos: ms.map((m, i) => { const x = Z.de(m); return R`<p>(${["i", "ii", "iii", "iv", "v", "vi"][i]}) ${jp(m)}: linha do <i>${cDe(x)}</i>${lin(x).so ? "" : `, coluna do <i>${VOG[x.col]}</i>`}. ${Z.foge(x) && !lin(x).so ? `Pela grade seria "${Z.esperada(x)}", mas esta casa foge: lê-se <b>${x.r}</b>.` : `Lê-se <b>${x.r}</b>.`}</p>`; }).concat([R`<p>(${["i", "ii", "iii", "iv", "v", "vi", "vii"][ms.length]}) Juntando: <b>${le(w)}</b>. É a ${w.pt}.</p>`]), resp: le(w) }; } },
      { nome: "Pôr em ordem de tabela", gerar: (p) => { const base = p ? [O[26], O[7], O[40], O[13]] : [...new Set([0, 1, 2, 3].map(() => esc(O)))], ord = base.slice().sort((a, b) => O.indexOf(a) - O.indexOf(b));
        return { enun: R`<p>Ponha na ordem da tabela: ${base.map((x) => jp(x.h)).join(", ")}.</p>`, fig: Z.casas(base.map((x) => x.h), D, { leit: base.map((x) => x.r) }),
          passos: [R`<p>(i) Ache a linha de cada uma: ${base.map((x) => `${jp(x.h)} (${cDe(x)})`).join(", ")}.</p>`, R`<p>(ii) A ordem das linhas é: vogais, <i>k, s, t, n, h, m, y, r, w</i> e, no fim, ${jp("ん")}.</p>`,
            R`<p>(iii) Dentro da mesma linha, desempata a vogal: <i>a, i, u, e, o</i>.</p>`, R`<p>(iv) Resultado: ${ord.map((x) => `${jp(x.h)} <i>${x.r}</i>`).join(" → ")}.</p>`], resp: ord.map((x) => jp(x.h)).join(" ") }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(REG, p, 8); return { enun: R`<p>Como se lê a letra ${jp(x.h)}?</p>`, fig: cart(x.h, "hiragana"), ...Z.alts(x.r, mesmaLinha(x).concat(mesmaCol(x)).map((y) => y.r), p), resp: x.r,
        dicas: [R`<p>Em que linha ela está? A vizinhança é ${G.find((l) => l.i === x.lin).casas.filter(Boolean).map((y) => jp(y.h)).join(" ")}.</p>`, R`<p>Linha do <i>${cDe(x)}</i>; é a ${["primeira", "segunda", "terceira", "quarta", "quinta"][x.col]} casa (<i>a, i, u, e, o</i>).</p>`], sol: R`<p>${jp(x.h)}: linha do <i>${cDe(x)}</i>, coluna do <i>${VOG[x.col]}</i>. Lê-se <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(REG, p, 21); return { enun: R`<p>Qual destas letras se lê <b>${x.r}</b>?</p>`, fig: Z.casas(["?"], D, { leit: [x.r] }), ...Z.alts(jp(x.h), mesmaLinha(x).concat(mesmaCol(x)).map((y) => jp(y.h)), p), resp: jp(x.h),
        dicas: [R`<p>Consoante <i>${lin(x).c || "nenhuma"}</i>, vogal <i>${VOG[x.col]}</i>: ache a linha e depois a coluna.</p>`, R`<p>A linha é ${G.find((l) => l.i === x.lin).casas.filter(Boolean).map((y) => jp(y.h)).join(" ")}.</p>`], sol: R`<p>${jp(x.h)} = <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(FOG.filter((y) => y.obs !== "rara"), p, 1); return { enun: R`<p>A letra ${jp(x.h)} fica na linha do <i>${lin(x).c}</i>, na coluna do <i>${VOG[x.col]}</i>. Qual é a leitura que a tabela da fonte dá?</p>`, fig: Z.casas(G.find((l) => l.i === x.lin).casas.map((y) => y.h), D, { marca: [x.col] }), ...Z.alts(x.r, [Z.esperada(x)].concat(FOG.map((y) => y.r), mesmaLinha(x).map((y) => y.r)), p), resp: x.r,
        dicas: [R`<p>Cuidado: esta é uma das casas em que a conta consoante + vogal não vale.</p>`, R`<p>As que fogem são ${FOG.filter((y) => y.obs !== "rara").map((y) => jp(y.h)).join(", ")}.</p>`], sol: R`<p>Pela grade seria "${Z.esperada(x)}", mas a leitura é <b>${x.r}</b>, pronúncia [${x.ipa}]. As casas que fogem: ${FOG.map((y) => `${jp(y.h)} ${y.r}`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(O.filter((y) => !lin(y).so && lin(y).c), p, 30); return { enun: R`<p>Em que linha da tabela fica a letra ${jp(x.h)} (<i>${x.r}</i>)?</p>`, fig: cart(x.h, x.r), ...Z.alts("linha do " + lin(x).c, G.filter((l) => !l.so && l.c && l.c !== lin(x).c).map((l) => "linha do " + l.c), p), resp: "linha do " + lin(x).c,
        dicas: [R`<p>A linha é dada pela consoante. Mas atenção às leituras que fogem (${FOG.map((y) => y.r).join(", ")}).</p>`, R`<p>As vizinhas de linha são ${mesmaLinha(x).map((y) => jp(y.h)).join(" ")}.</p>`], sol: R`<p>${jp(x.h)} está na <b>linha do ${lin(x).c}</b>, com ${mesmaLinha(x).map((y) => `${jp(y.h)} ${y.r}`).join(", ")}.${Z.foge(x) ? ` A leitura <i>${x.r}</i> esconde a linha: é uma casa que foge.` : ""}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const x = pg(O.filter((y) => !lin(y).so), p, 17); return { enun: R`<p>Qual é a vogal da letra ${jp(x.h)}?</p>`, fig: cart(x.h, "em que coluna?"), ...Z.alts(VOG[x.col], VOG, p), resp: VOG[x.col],
        dicas: [R`<p>A vogal é o fim da leitura.</p>`, R`<p>${jp(x.h)} lê-se <i>${x.r}</i>.</p>`], sol: R`<p>${jp(x.h)} = <i>${x.r}</i>: vogal <b>${VOG[x.col]}</b>, a ${["primeira", "segunda", "terceira", "quarta", "quinta"][x.col]} coluna.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const v = pg(vazias, p, 1), cheias = REG.filter((y) => "ywr".includes(lin(y).c)).map((y) => y.r); return { enun: R`<p>Qual destes sons <b>não</b> tem letra na tabela do hiragana em uso hoje?</p>`, fig: Z.casas(G.filter((l) => l.c === "y" || l.c === "w").flatMap((l) => l.casas.map((y) => (y && y.obs !== "antiga" ? y.h : "·"))), D), ...Z.alts(v, cheias, p), resp: v,
        dicas: [R`<p>As linhas do <i>y</i> e do <i>w</i> não têm as cinco casas.</p>`, R`<p>Linha do <i>y</i>: só ${G.find((l) => l.c === "y").casas.filter(Boolean).map((y) => y.r).join(", ")}.</p>`], sol: R`<p><b>${v}</b> é casa vazia. As casas vazias da grade são ${vazias.join(", ")}; além delas, ${ANT.map((y) => jp(y.h)).join(" e ")} são letras históricas, fora de uso.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const i = p ? 9 : Math.floor(Math.random() * (O.length - 1)), a = O[i], c = O[i + 1]; return { enun: R`<p>Na ordem da tabela, que letra vem logo depois de ${jp(a.h)} (<i>${a.r}</i>)?</p>`, fig: Z.casas([O[Math.max(0, i - 1)].h, a.h, "?"].slice(i ? 0 : 1), D, { marca: [i ? 2 : 1] }), ...Z.alts(jp(c.h), O.filter((y) => y !== c && y !== a && (y.lin === c.lin || y.lin === a.lin || y.col === c.col)).map((y) => jp(y.h)), p), resp: jp(c.h),
        dicas: [R`<p>Dentro da linha: <i>a, i, u, e, o</i>. Acabou a linha, começa a seguinte.</p>`, R`<p>Linhas, na ordem: vogais, k, s, t, n, h, m, y, r, w, ん.</p>`], sol: R`<p>Depois de ${jp(a.h)} vem ${jp(c.h)} (<b>${c.r}</b>)${c.lin !== a.lin ? ": muda a linha" : ""}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const w = pg(P2.filter((y) => Z.leiturasTroca(y).length >= 4), p, 3); return { enun: R`<p>Qual é a leitura de ${jp(w.k)}?</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), ...Z.alts(le(w), Z.leiturasTroca(w), p), resp: le(w),
        dicas: [R`<p>Uma letra de cada vez; cada letra é uma sílaba pronta.</p>`, R`<p>A primeira é ${jp([...w.k][0])}, <i>${Z.de([...w.k][0]).r}</i>.</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b>. É a ${w.pt}.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const w = pg(P2.filter((y) => Z.escritasTroca(y).length >= 4), p, 8); return { enun: R`<p>Qual destas escritas se lê <b>${le(w)}</b>?</p>`, fig: Z.casas(["?"], D, { leit: [le(w)] }), ...Z.alts(jp(w.k), Z.escritasTroca(w).map((k) => jp(k)), p), resp: jp(w.k),
        dicas: [R`<p>Corte a leitura em sílabas e procure a letra de cada uma.</p>`, R`<p>São ${Z.moras(w.k).length} letras: ${Z.moras(w.k).map((m) => `<i>${Z.de(m).r}</i>`).join(" · ")}.</p>`], sol: R`<p>${moraTxt(w)} = ${jp(w.k)}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const w = pg(PN.length ? PN : P2, p, 0); return { enun: R`<p>Qual é a leitura de ${jp(w.k)}?</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), ...Z.alts(le(w), Z.leiturasTroca(w).concat([le(w).replace(/n$/, ""), le(w).replace(/n$/, "nu"), le(w).replace(/n$/, "mu"), le(w).replace(/n$/, "na")]), p), resp: le(w),
        dicas: [R`<p>A última letra é ${jp("ん")}: a única que não termina em vogal.</p>`, R`<p>${jp("ん")} lê-se <i>n</i>.</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b>. É a ${w.pt}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const x = pg([["は", "ha", "wa", "ha"], ["へ", "he", "e", "he"]], p, 0), certo = `${x[2]}, quando é partícula; ${x[1]}, nos outros casos`; return { enun: R`<p>Segundo a fonte, como se pronuncia a letra ${jp(x[0])}?</p>`, fig: cart(x[0], "depende do papel na frase"), ...Z.alts(certo, [`sempre ${x[1]}`, `sempre ${x[2]}`, `${x[1]}, quando é partícula; ${x[2]}, nos outros casos`, "não se pronuncia quando é partícula"], p), resp: certo,
        dicas: [R`<p>Esta letra tem uma segunda leitura, que só vale quando ela trabalha como partícula (palavrinha de gramática).</p>`, R`<p>${N[x[3]].pt}</p>`], sol: R`<p>${N[x[3]].pt} As partículas são assunto do JG06; por enquanto, basta saber que a exceção existe.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const certo = "Quase só como partícula."; return { enun: R`<p>A letra ${jp("を")} fica na linha do <i>w</i>. Segundo a fonte, onde ela aparece no japonês de hoje?</p>`, fig: Z.casas(G.find((l) => l.c === "w").casas.map((y) => (y ? y.h : "·")), D, { marca: [4] }), ...Z.alts(certo, ["Em qualquer palavra que tenha o som o.", "Só em nomes de pessoas.", "Em lugar nenhum: é uma letra obsoleta.", "Só no começo das palavras."], p), resp: certo,
        dicas: [R`<p>A tabela da fonte a pinta de outra cor, com uma nota.</p>`, R`<p>${N.hep_wo.pt}</p>`], sol: R`<p>${N.hep_wo.pt} E a leitura: ${N.wo.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const x = pg(ANT, p, 0); return { enun: R`<p>Qual destas letras a fonte marca como histórica, obsoleta no japonês moderno?</p>`, fig: Z.casas(G.find((l) => l.c === "w").casas.map((y) => (y ? "?" : "·")), D), ...Z.alts(jp(x.h), O.filter((y) => "wyr".includes(lin(y).c) || lin(y).so).map((y) => jp(y.h)), p), resp: jp(x.h),
        dicas: [R`<p>Ela fica na linha do <i>w</i>.</p>`, R`<p>${N.hep_antigas.pt}</p>`], sol: R`<p>${jp(x.h)} (linha do <i>w</i>, coluna do <i>${VOG[x.col]}</i>; a tabela a lê <i>${x.r}</i>). ${N.hep_antigas.pt}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const x = pg(O.filter((y) => y.ipa && !lin(y).so && y.ipa !== y.r && O.filter((z) => z.ipa === y.ipa).length === 1), p, 2); return { enun: R`<p>A fonte dá, para uma letra, a pronúncia <b>[${x.ipa}]</b> (no alfabeto fonético internacional). Que letra é?</p>`, fig: Z.casas(["?"], D, { leit: ["[" + x.ipa + "]"] }), ...Z.alts(jp(x.h), mesmaLinha(x).concat(mesmaCol(x)).map((y) => jp(y.h)), p), resp: jp(x.h),
        dicas: [R`<p>A vogal do fim diz a coluna. Na coluna do <i>u</i>, a fonte escreve a vogal como [ɯ].</p>`, R`<p>A letra é da linha do <i>${lin(x).c || "∅ (vogais)"}</i>.</p>`], sol: R`<p>${jp(x.h)}, leitura <b>${x.r}</b>, pronúncia [${x.ipa}].</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const L = pg(G.filter((l) => !l.so), p, 7), n = L.casas.filter((x) => x && x.obs !== "antiga").length; return { enun: R`<p>Quantas letras em uso hoje tem a linha do <i>${L.c || "∅ (as vogais)"}</i>?</p>`, fig: Z.casas(L.casas.map(() => "?"), D), ...Z.alts(String(n), ["1", "2", "3", "4", "5"], p), resp: String(n),
        dicas: [R`<p>Quase todas as linhas têm cinco. Duas não têm.</p>`, R`<p>A linha: ${L.casas.map((x) => (x ? (x.obs === "antiga" ? "(histórica)" : x.r) : "(vazia)")).join(", ")}.</p>`], sol: R`<p><b>${n}</b>: ${L.casas.filter((x) => x && x.obs !== "antiga").map((x) => `${jp(x.h)} ${x.r}`).join(", ")}. No total: ${contagem.join(" + ")} = ${contagem.reduce((a, b) => a + b, 0)}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const w = pg(P2.filter((y) => [...y.k].length >= 3), p, 5); return { enun: R`<p>Escreva, em letras latinas, a leitura de ${jp(w.k)}.</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), txt: { v: [le(w)], rot: "leitura" }, resp: le(w),
        dicas: [R`<p>Letra por letra: ${Z.moras(w.k).map((m) => jp(m)).join(" · ")}.</p>`, R`<p>Cuidado com as casas que fogem: ${FOG.filter((y) => y.obs !== "rara").map((y) => `${jp(y.h)} ${y.r}`).join(", ")}.</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b>. É a ${w.pt}.</p>` }; } })];

    const cw = P2.filter((w) => [...w.k].some((c) => Z.foge(Z.de(c)))).slice(0, 2).concat(P2.filter((w) => ![...w.k].some((c) => Z.foge(Z.de(c)))).slice(0, 3));
    const chefao = F.chefao({ titulo: "A tabela de cabeça",
      enun: R`<p>Sem olhar a tabela: (a) escreva as linhas na ordem e diga quantas letras em uso cada uma tem; some. (b) A fonte fala numa grade de "cinquenta sons". Por que o total não dá 50? (c) Leia: ${cw.map((w) => jp(w.k, "1.5em")).join(" &nbsp;·&nbsp; ")}. (d) Em quais dessas palavras aparece uma casa que foge da conta consoante + vogal?</p>`,
      fig: Z.casas(cw.map((w) => w.k), D),
      dicas: [R`<p>Em (a), a ordem das linhas é: vogais, k, s, t, n, h, m, y, r, w, ん. Em (b), procure casas vazias e letras históricas.</p>`, R`<p>Em (d), as casas que fogem são as de leitura ${FOG.map((y) => y.r).join(", ")}.</p>`],
      sol: R`<p><b>(a)</b> ${G.map((L, i) => `${L.so ? "ん" : L.c || "vogais"}: ${contagem[i]}`).join("; ")}. Soma: <b>${contagem.reduce((a, b) => a + b, 0)}</b>.</p>
        <p><b>(b)</b> ${N.grade.pt} Das 50 casas, ${vazias.length} estão vazias (${vazias.join(", ")}) e ${ANT.length} têm letras históricas (${ANT.map((y) => jp(y.h)).join(", ")}); sobram ${50 - vazias.length - ANT.length}, e com o ${jp("ん")}, que fica fora da grade, dá ${50 - vazias.length - ANT.length + 1}.</p>
        <p><b>(c)</b> ${cw.map((w) => `${jp(w.k)} <b>${le(w)}</b>`).join("; ")}.</p>
        <p><b>(d)</b> ${cw.filter((w) => [...w.k].some((c) => Z.foge(Z.de(c)))).map((w) => `${jp(w.k)} (${[...w.k].filter((c) => Z.foge(Z.de(c))).map((c) => `${jp(c)} = ${Z.de(c).r}`).join(", ")})`).join("; ")}.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "hiragana", sub: "46 letras", ramos: [
      { nome: "a grade", sub: "linha × coluna", folhas: [{ rot: "linha", forma: "consoante" }, { rot: "coluna", forma: "a i u e o" }, { rot: "casa", forma: "か = k + a" }] },
      { nome: "linhas", sub: "na ordem", folhas: [{ rot: "1ª", forma: "あ か さ た な" }, { rot: "2ª", forma: "は ま や ら わ" }, { rot: "fim", forma: "ん" }] },
      { nome: "fogem", sub: "leitura própria", folhas: FOG.filter((y) => y.obs !== "rara").map((y) => ({ rot: Z.esperada(y) + " não", forma: `${y.h} ${y.r}` })) },
      { nome: "faltam", sub: "casas vazias", folhas: [{ rot: "linha y", forma: "や ゆ よ" }, { rot: "linha w", forma: "わ を" }, { rot: "históricas", forma: ANT.map((y) => y.h).join(" ") }] },
      { nome: "partícula", sub: "outra leitura", folhas: [{ rot: "は", forma: "wa" }, { rot: "へ", forma: "e" }, { rot: "を", forma: "o" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · A primeira escrita</div>
        <div class="q">O hiragana tem ${O.length} letras, quase o dobro do nosso alfabeto, e à primeira vista são 46 desenhos sem relação entre si. O que essa tabela tem que a torna mais fácil do que parece?</div>
        <p>Duas coisas. A primeira: cada letra já é uma <b>sílaba inteira</b> (<i>ka</i>, <i>mi</i>, <i>to</i>), e não um som solto; lê-se como se escreve. A segunda: as letras não estão em fila, estão numa <b>grade</b>. A linha diz a consoante, a coluna diz a vogal. Quem sabe as cinco vogais e a ordem das dez linhas sabe onde mora cada letra. A tabela inteira, com ficha e treino de reconhecimento, está na aba <a href="#/japones-kana">Kana</a>; este tema ensina a <b>usar a grade</b> e a <b>ler palavras</b>.</p></div>
        ${F.chute({ q: "Pela grade, a letra da linha do t com a vogal i deveria ser lida ti. É assim?", ops: ["Sim: a grade não tem exceção.", "Não: lê-se chi. Algumas casas fogem da conta.", "Não: essa casa está vazia."], certa: 1, exp: "A casa existe (ち), mas lê-se chi. A tabela da fonte dá leitura própria a poucas casas: shi, chi, tsu e fu. O resto da grade é regular." })}`),

      F.secao("grade", "A grade: linha é consoante, coluna é vogal", R`
        <p>A fonte descreve a arrumação assim:</p>${nota("grade")}
        <p>Escolha uma linha e uma coluna e veja a casa. Passe pelas linhas do <i>s</i>, do <i>t</i>, do <i>h</i>, do <i>y</i> e do <i>w</i>: é nelas que a grade tem surpresas.</p><div id="lab-grade"></div>
        ${F.demo("Regra 1: consoante da linha + vogal da coluna", R`<p><b>Regra.</b> A leitura de uma letra é a consoante da sua linha seguida da vogal da sua coluna. As colunas vêm sempre na ordem <i>a, i, u, e, o</i>.</p>
          <p><b>Com letras primeiro.</b> Linha do <i>k</i>: ${G[1].casas.map((x) => `${jp(x.h)} <i>${x.r}</i>`).join(", ")}. Linha do <i>m</i>: ${G.find((l) => l.c === "m").casas.map((x) => `${jp(x.h)} <i>${x.r}</i>`).join(", ")}.</p>
          <p><b>A tabela inteira</b>, como a fonte a traz. Em negrito, as leituras que não seguem a conta; † marca as letras históricas.</p>${tabela}
          <p>Contando na tabela: das ${O.filter((x) => !lin(x).so).length} letras da grade em uso, <b>${REG.length}</b> seguem a regra ao pé da letra e ${FOG.length} não (${FOG.map((x) => `${jp(x.h)} ${x.r}`).join(", ")}).</p>`)}
        ${F.formula(R`\text{leitura} \;=\; \underbrace{\text{consoante}}_{\text{linha}} \;+\; \underbrace{\text{vogal}}_{\text{coluna: } a,\, i,\, u,\, e,\, o}`, "A conta da grade")}
        ${F.demo("Regra 2: as casas que fogem", R`<p><b>Regra.</b> Poucas casas têm leitura própria, e são sempre as mesmas: ${FOG.filter((x) => x.obs !== "rara").map((x) => `${jp(x.h)} é <b>${x.r}</b>, e não "${Z.esperada(x)}"`).join("; ")}.</p>
          <p><b>Onde estão.</b> Todas nas colunas do <i>i</i> e do <i>u</i>. A pronúncia que a fonte dá mostra que a consoante muda mesmo: ${FOG.filter((x) => x.obs !== "rara").map((x) => `${jp(x.h)} [${x.ipa}]`).join(", ")}.</p>
          <p><b>E a vogal <i>u</i>.</b> Em toda a coluna do <i>u</i>, a fonte escreve a vogal como [ɯ] (por exemplo ${jp("く")} [${Z.de("く").ipa}]), um símbolo diferente do [u] do alfabeto fonético.</p>`)}
        ${F.caixa("pegadinha", R`<p>(1) <b>Ler pela grade as casas que fogem</b>: "si", "ti", "tu", "hu" não são as leituras da tabela. (2) <b>Procurar letra nas casas vazias</b>: não existe letra para ${vazias.join(", ")}. (3) <b>Pôr vogal no ${jp("ん")}</b>: ele é só <i>n</i>.</p>`, "Três tropeços na grade")}`),

      F.secao("ordem", "A ordem da tabela", R`
        <p>A grade se lê numa ordem fixa, e é nessa ordem que este site lista as letras: linha por linha, e dentro da linha de <i>a</i> a <i>o</i>.</p>
        ${F.formula(R`\text{vogais} \to k \to s \to t \to n \to h \to m \to y \to r \to w \to \text{ん}`, "A ordem das linhas")}
        <p>Na linha de cima de cada uma: ${G.map((L) => jp(L.casas[0].h)).join(" ")}.</p><div id="lab-ordem"></div>
        ${F.caixa("fisico", R`<p>Não decore 46 desenhos soltos. Decore <b>duas listas curtas</b>: as cinco vogais na ordem (<i>a, i, u, e, o</i>) e as dez consoantes na ordem (∅, <i>k, s, t, n, h, m, y, r, w</i>). Depois, diante de uma letra, faça duas perguntas: "em que linha?" e "em que coluna?". As exceções cabem numa mão: ${FOG.map((x) => x.r).join(", ")}, as casas vazias do <i>y</i> e do <i>w</i>, e o ${jp("ん")}.</p>`, "Pense como quem monta uma tabela")}`),

      F.secao("especiais", "O ん, o を e as duas leituras de は e へ", R`
        <p>Quatro letras pedem uma palavra a mais.</p>
        <p><b>${jp("ん")}</b> é a única letra sem vogal. Fica fora da grade, no fim. A fonte lista várias pronúncias para ela ([${Z.de("ん").ipa}]), mas a leitura em letras latinas é sempre <i>n</i> (com um detalhe, o apóstrofo, que fica para o <a href="${F.href("JG02", "japones")}">JG02</a>).</p>
        <p><b>${jp("を")}</b>:</p>${nota("wo")}${nota("hep_wo")}
        <p><b>${jp("は")} e ${jp("へ")}</b> têm uma segunda leitura quando trabalham como partícula (as palavrinhas de gramática do JG06):</p>${nota("ha")}${nota("he")}
        ${F.caixa("ideia", R`<p>${N.hep_antigas.pt} Elas ocupam duas casas da linha do <i>w</i>; por isso a tabela da fonte tem 48 letras simples, e as tabelas de quem aprende hoje têm ${O.length}.</p>`, "As duas letras históricas")}`),

      F.secao("palavras", "Ler palavras", R`
        <p>Agora palavras de verdade, escritas só com as ${O.length} letras. São leituras dos kanji do primeiro ano (a aba <a href="#/japones-kanji">Kanji</a> mostra cada um) e palavras da página de romanização. Onde a tela diz "leitura do kanji", o sentido mostrado é o do kanji na tabela da fonte.</p>
        <div id="lab-moras"></div><div id="lab-quiz"></div><div id="lab-esc"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança, aqui, é o de uma prova de leitura: uma letra ou uma palavra em hiragana e pede-se a leitura; ou a leitura, e pede-se a escrita; ou a posição na tabela. A meta é ler sem consultar a grade. O treino de reconhecimento da aba Kana tem três modos e placar: vale usar todo dia, até as ${O.length} saírem sem pensar.</p>`)}
        ${F.caixa("ponte", R`<p>A unidade que cada letra escreve tem nome, <b>mora</b>, e é dela que o JG02 parte. A fonte diz: ${N.mora.pt} As pronúncias entre colchetes usam o alfabeto fonético internacional, a notação da fonética.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Cada letra é uma sílaba pronta. <b>Linha = consoante, coluna = vogal</b> (<i>a, i, u, e, o</i>).</li>
        <li>Linhas, na ordem: vogais, <i>k, s, t, n, h, m, y, r, w</i>, e o ${jp("ん")} no fim.</li>
        <li>Fogem da conta: ${FOG.filter((x) => x.obs !== "rara").map((x) => `${jp(x.h)} <i>${x.r}</i>`).join(", ")}.</li>
        <li>A linha do <i>y</i> tem 3 letras e a do <i>w</i> tem 2 em uso; ${jp("ん")} é só <i>n</i>.</li>
        <li>${jp("は")} e ${jp("へ")} leem-se <i>wa</i> e <i>e</i> quando são partícula; ${jp("を")} lê-se <i>o</i>.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    const Z = SIM.ja, P = Z.palavras("simples").filter((w) => !/[āīūēō']/.test(w.r) && Z.romaji(w.k, false) === w.r.toLowerCase() && [...w.k].length >= 2);
    let e = document.getElementById("lab-grade"); e.outerHTML = F.lab("A grade do kana: linha e coluna", "lab-grade"); SIM.jaGrade(document.getElementById("lab-grade"), F);
    e = document.getElementById("lab-ordem"); e.outerHTML = F.lab("A ordem da tabela: qual vem depois?", "lab-ordem"); SIM.jaOrdem(document.getElementById("lab-ordem"), F);
    e = document.getElementById("lab-moras"); e.outerHTML = F.lab("Ler uma palavra, mora por mora", "lab-moras"); SIM.jaMorasLab(document.getElementById("lab-moras"), F, { lista: P });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a leitura?", "lab-quiz"); SIM.jaLeQuiz(document.getElementById("lab-quiz"), F, { lista: P, erradas: Z.leiturasTroca, ajuda: "Escolha a leitura. As erradas trocam uma letra pela vizinha de linha ou de coluna." });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a leitura em letras latinas", "lab-esc"); SIM.jaEscreveLeitura(document.getElementById("lab-esc"), F, { lista: P });
  },
});
