/* Japonês JG03 · Katakana e as palavras estrangeiras.
   Nada de memória: letras, leituras, os usos do katakana, as combinações estendidas e as palavras com leitura vêm de SIM.JA
   (GERADO por tools/japones/gera-japones.py: Wikipedia em inglês, "Katakana" e "Hepburn romanization"; palavras de dicionário: Wiktionary em inglês).
   As frases de regra estão em SIM.JA.NOTAS, com o inglês da fonte ao lado. A regra de leitura, estendida às combinações da tabela
   "Extended katakana", refaz a leitura de todas as palavras em katakana que as fontes escrevem (o gerador não grava se errar uma).
   A classificação do uso de cada palavra segue o exemplo da fonte; nas palavras de dicionário, é do site (dito na tela).
   A tradução é do site. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG03", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const SI = Z.simples(), MAR = JA.KANA.filter((x) => x.tipo === "marca" && !"ぢづ".includes(x.h)), COM = JA.KANA.filter((x) => x.tipo === "comb" && x.de !== "ぢ"), PAR = Z.parecidas();
    const PK = Z.palavrasKata(), le = (w) => w.r.toLowerCase(), EXG = JA.EXT.filter((x) => x.cor === "geral"), comExt = PK.filter((w) => Z.moras(w.k).some((m) => Z.ext(m)));
    const longas = PK.filter((w) => w.k.includes("ー")), semTraco = PK.filter((w) => !/[āīūēō']/.test(w.r)), usoWp = PK.filter((w) => w.de === "wp" && Z.USOS[w.g]);
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const cart = (t, s, o) => Z.cartao(t, s, D, o), lin = (x) => JA.LINHAS[x.lin];
    const viz = (x) => { const v = SI.filter((y) => y !== x && (y.lin === x.lin || y.col === x.col)); return v.length >= 4 ? v : v.concat(PAR.filter((y) => y !== x), SI.filter((y) => y !== x)); };
    const moraTxt = (w) => { const l = Z.leitura(w.k, Z.confere(w, true)), ms = Z.moras(w.k); return ms.map((m, i) => `${jp(m)} ${l.passos[i].r ? `<i>${l.passos[i].r}</i>` : l.passos[i].t === "dobra" ? "(dobra)" : "(alonga)"}`).join(" · "); };
    const tabPal = (l) => `<table class="tb"><tr><th>palavra</th><th>mora por mora</th><th>leitura</th><th>sentido</th></tr>${l.map((w) => `<tr><td>${jp(w.k)}</td><td>${moraTxt(w)}</td><td><b>${w.r}</b></td><td>${w.pt}</td></tr>`).join("")}</table>`;
    const tabExt = `<table class="tb"><tr><th>combinação</th><th>letras</th><th>leitura</th><th>com letras grandes seria</th></tr>${EXG.map((x) => `<tr><td>${jp(x.k)}</td><td>${[...x.k].map((c, i) => `${jp(c)}${i ? " pequeno" : ""}`).join(" + ")}</td><td><b>${x.r}</b></td><td><i>${Z.extIngenua(x.k)}</i></td></tr>`).join("")}</table>`;
    const grade = Z.grade(), tabela = `<table class="tb"><tr><th></th>${Z.VOG.map((v) => `<th>${v}</th>`).join("")}</tr>${grade.map((L) => `<tr><th>${L.so ? "" : L.c || "∅"}</th>${L.casas.map((x) => `<td>${x && x.obs !== "antiga" ? `${jp(x.k)} <small>${jp(x.h, "0.95em")}</small> ${x.r}` : ""}</td>`).join("")}</tr>`).join("")}</table>`;

    const exemplos = F.exemplo({ titulo: "Do katakana à leitura, passo a passo", casos: [
      { nome: "Uma palavra emprestada com vogal longa", gerar: (p) => { const w = pg(longas, p, 1), ms = Z.moras(w.k), l = Z.leitura(w.k), i = ms.indexOf("ー");
        return { enun: R`<p>Leia ${jp(w.k)}.</p>`, fig: Z.figMoras(w.k, D, { esconde: true, marca: [i] }),
          passos: [R`<p>(i) Corte em moras: ${ms.map((m) => jp(m)).join(" · ")}. São ${ms.length}; o traço ${jp("ー")} conta uma.</p>`,
            R`<p>(ii) Leia cada letra como no hiragana: o katakana tem a mesma grade. ${ms.filter((m) => m !== "ー" && m !== "ッ").map((m) => `${jp(m)} = ${jp(Z.paraHira(m))}`).join(", ")}.</p>`,
            R`<p>(iii) O ${jp("ー")} não é letra: ele alonga a vogal da mora de antes, ${jp(ms[i - 1])}. Na leitura, a vogal ganha um traço em cima.</p>`,
            R`<p>(iv) Tudo junto: ${moraTxt(w)}. Leitura: <b>${l.r}</b> (${w.pt}).</p>`], resp: `${l.r}: ${w.pt}` }; } },
      { nome: "Uma combinação que o hiragana não tem", gerar: (p) => { const x = pg(EXG.filter((y) => [...y.k].length === 2), p, 6), cs = [...x.k], b = Z.de(cs[0]);
        return { enun: R`<p>Como se lê ${jp(x.k)}?</p>`, fig: Z.casas([cs[0], cs[1], x.k], D, { leit: [b.r, "pequena", "?"], marca: [2] }),
          passos: [R`<p>(i) São duas letras, e a segunda é <b>menor</b>: ${jp(cs[0])} (<i>${b.r}</i>) e um ${jp(cs[1])} pequeno.</p>`,
            R`<p>(ii) Letra pequena depois de outra = uma mora só, como nos sons combinados do JG02. Mas aqui a pequena é uma <b>vogal</b>, e isso só existe no katakana.</p>`,
            R`<p>(iii) Fica a consoante da primeira letra e a vogal da pequena. A tabela da fonte dá a leitura: <b>${x.r}</b>.</p>`,
            R`<p>(iv) Com as duas letras de tamanho normal seria <i>${Z.extIngenua(x.k)}</i>, em duas moras: outra coisa.</p>`], resp: x.r }; } },
      { nome: "Não confundir as parecidas", gerar: (p) => { const a = pg([PAR[0], PAR[2]], p, 0), b = a === PAR[0] ? PAR[1] : PAR[3];
        return { enun: R`<p>${jp(a.k)} e ${jp(b.k)} parecem a mesma letra. Qual é qual?</p>`, fig: Z.casas([a.k, b.k], D, { leit: ["?", "?"] }),
          passos: [R`<p>(i) A fonte avisa: ${N.kata_parecidas.pt}</p>`, R`<p>(ii) Ponha as duas lado a lado e olhe a direção dos tracinhos pequenos e do traço comprido: é a única diferença.</p>`,
            R`<p>(iii) Volte à grade para conferir: ${jp(a.k)} está na linha do <i>${lin(a).so ? "ん" : lin(a).c}</i> e ${jp(b.k)} na do <i>${lin(b).so ? "ん" : lin(b).c}</i>. No hiragana elas não se parecem nada: ${jp(a.h)} e ${jp(b.h)}.</p>`,
            R`<p>(iv) ${jp(a.k)} = <b>${a.r}</b>; ${jp(b.k)} = <b>${b.r}</b>.</p>`], resp: R`${jp(a.k)} ${a.r}, ${jp(b.k)} ${b.r}` }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(SI, p, 6); return { enun: R`<p>Como se lê a letra ${jp(x.k)}?</p>`, fig: cart(x.k, "katakana"), ...Z.alts(x.r, viz(x).map((y) => y.r), p), resp: x.r,
        dicas: [R`<p>A grade é a mesma do hiragana: linha = consoante, coluna = vogal.</p>`, R`<p>No hiragana, esta letra é ${jp(x.h)}.</p>`], sol: R`<p>${jp(x.k)} = ${jp(x.h)} = <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(SI, p, 19); return { enun: R`<p>Qual destas letras do katakana se lê <b>${x.r}</b>?</p>`, fig: Z.casas(["?"], D, { leit: [x.r] }), ...Z.alts(jp(x.k), viz(x).map((y) => jp(y.k)), p), resp: jp(x.k),
        dicas: [R`<p>Pense na letra do hiragana, ${jp(x.h)}, e procure a parceira dela.</p>`, R`<p>Ela fica na linha do <i>${lin(x).so ? "ん" : lin(x).c || "∅ (vogais)"}</i>.</p>`], sol: R`<p>${jp(x.k)} (no hiragana, ${jp(x.h)}) = <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(SI, p, 33); return { enun: R`<p>Passe para katakana a letra ${jp(x.h)} (<i>${x.r}</i>).</p>`, fig: Z.casas([x.h, "→", "?"], D, { leit: ["hiragana", "", "katakana"], marca: [2] }), ...Z.alts(jp(x.k), viz(x).map((y) => jp(y.k)), p), resp: jp(x.k),
        dicas: [R`<p>Mesma casa da grade, outra escrita.</p>`, R`<p>Linha do <i>${lin(x).so ? "ん" : lin(x).c || "∅"}</i>${lin(x).so ? "" : `, coluna do <i>${Z.VOG[x.col]}</i>`}.</p>`], sol: R`<p>${jp(x.h)} → ${jp(x.k)}, as duas <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(SI, p, 41); return { enun: R`<p>Que letra do hiragana tem o mesmo som de ${jp(x.k)}?</p>`, fig: Z.casas([x.k, "→", "?"], D, { leit: ["katakana", "", "hiragana"], marca: [2] }), ...Z.alts(jp(x.h), viz(x).map((y) => jp(y.h)), p), resp: jp(x.h),
        dicas: [R`<p>Leia a letra primeiro; depois ache o som no hiragana.</p>`, R`<p>${jp(x.k)} lê-se <i>${x.r}</i>.</p>`], sol: R`<p>${jp(x.k)} = <b>${x.r}</b> = ${jp(x.h)}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const x = pg(PAR, p, 1); return { enun: R`<p>Uma das quatro parecidas. Como se lê ${jp(x.k)}?</p>`, fig: cart(x.k, "olhe a direção dos traços"), ...Z.alts(x.r, PAR.map((y) => y.r).concat(["no"]), p), resp: x.r,
        dicas: [R`<p>As quatro são ${PAR.map((y) => jp(y.k)).join(" ")}: <i>${PAR.map((y) => y.r).join(", ")}</i>, nessa ordem.</p>`, R`<p>${N.kata_parecidas.pt}</p>`], sol: R`<p>${jp(x.k)} = <b>${x.r}</b>. As outras: ${PAR.filter((y) => y !== x).map((y) => `${jp(y.k)} ${y.r}`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(PAR, p, 2); return { enun: R`<p>Qual destas é a letra <b>${x.r}</b>?</p>`, fig: Z.casas(PAR.map(() => "?"), D), ...Z.alts(jp(x.k), PAR.map((y) => jp(y.k)).concat([jp("ノ")]), p), resp: jp(x.k),
        dicas: [R`<p>No hiragana ela é ${jp(x.h)}; no katakana, tem três parecidas.</p>`, R`<p>Compare com a ficha da aba Kana, que mostra as quatro lado a lado.</p>`], sol: R`<p><b>${x.r}</b> = ${jp(x.k)}. As quatro: ${PAR.map((y) => `${jp(y.k)} ${y.r}`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const w = pg(longas.filter((y) => Z.erradasKata(y).length >= 4), p, 2); return { enun: R`<p>Qual é a leitura de ${jp(w.k)}?</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), ...Z.alts(le(w), Z.leiturasErradas(w).concat(Z.leiturasTroca(w)), p), resp: le(w),
        dicas: [R`<p>O traço ${jp("ー")} alonga a vogal de antes.</p>`, R`<p>${N.hep_emprest.pt}</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b> (${w.pt}).</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const w = pg(PK.filter((y) => /[ーッァィェォャュョ]/.test(y.k)), p, 3), n = Z.moras(w.k).length, sin = [...w.k].length; return { enun: R`<p>Quantas moras tem ${jp(w.k)}? O traço ${jp("ー")} e o ${jp("ッ")} pequeno contam uma cada um; letra grande + letra pequena é uma só.</p>`, fig: cart(w.k, `${sin} sinais escritos`), ...Z.alts(String(n), [n - 2, n - 1, n + 1, n + 2, sin].filter((y) => y > 0).map(String), p), resp: String(n),
        dicas: [R`<p>Junte cada letra pequena à letra de antes e conte.</p>`, R`<p>O corte: ${Z.moras(w.k).map((m) => jp(m)).join(" · ")}.</p>`], sol: R`<p>${Z.moras(w.k).map((m) => jp(m)).join(" · ")}: <b>${n}</b> moras. Leitura: ${le(w)} (${w.pt}).</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const x = pg(EXG, p, 6), b = Z.de([...x.k][0]); return { enun: R`<p>Como se lê a combinação ${jp(x.k)}?</p>`, fig: cart(x.k, "a segunda letra é pequena"), ...Z.alts(x.r, [Z.extIngenua(x.k), b.r].concat(EXG.filter((y) => [...y.k][0] === [...x.k][0] || y.r.slice(-1) === x.r.slice(-1)).map((y) => y.r), EXG.map((y) => y.r)), p), resp: x.r,
        dicas: [R`<p>A letra grande dá a consoante; a pequena dá a vogal.</p>`, R`<p>${jp([...x.k][0])} é <i>${b.r}</i>; a pequena é a vogal <i>${x.r.slice(-1)}</i>.</p>`], sol: R`<p>${jp(x.k)} = <b>${x.r}</b>, uma mora. Não é <i>${Z.extIngenua(x.k)}</i>: isso seria com as letras de tamanho normal.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const x = pg(EXG, p, 9); return { enun: R`<p>O som <b>${x.r}</b> não tem letra na grade. Com que combinação o katakana o escreve?</p>`, fig: Z.casas(["?"], D, { leit: [x.r] }), ...Z.alts(jp(x.k), EXG.filter((y) => y !== x && ([...y.k][0] === [...x.k][0] || [...y.k][1] === [...x.k][1])).map((y) => jp(y.k)).concat(EXG.filter((y) => y !== x).map((y) => jp(y.k))), p), resp: jp(x.k),
        dicas: [R`<p>Procure uma letra grande com a consoante certa e a vogal pequena <i>${x.r.slice(-1)}</i>.</p>`, R`<p>A vogal pequena é ${jp([...x.k].slice(1).join(""))}.</p>`], sol: R`<p><b>${x.r}</b> = ${jp(x.k)}: ${jp([...x.k][0])} + ${jp([...x.k].slice(1).join(""))} pequeno.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const w = pg(usoWp, p, 2), certo = Z.USOS[w.g]; return { enun: R`<p>A fonte dá ${jp(w.k)} (<i>${le(w)}</i>, ${w.pt}) como exemplo de um dos usos do katakana. Qual?</p>`, fig: cart(w.k, le(w)), ...Z.alts(certo, Object.values(Z.USOS), p), resp: certo,
        dicas: [R`<p>Os usos que a fonte lista: palavras emprestadas, nomes estrangeiros, onomatopeias, termos científicos, placas e anúncios.</p>`, R`<p>O sentido ajuda: "${w.pt}".</p>`], sol: R`<p>${jp(w.k)}: <b>${certo}</b>. A frase da fonte: ${N[{ emprestada: "kt_uso", nome: "kt_nomes", onomatopeia: "kt_onomat", cientifico: "kt_cient", placa: "kt_placas" }[w.g]].pt}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const certo = "As palavras que vieram do chinês em tempos antigos."; return { enun: R`<p>Segundo a fonte, qual destes grupos de palavras <b>não</b> costuma ser escrito em katakana?</p>`, fig: Z.casas(["カ", "タ", "カ", "ナ"], D), ...Z.alts(certo, ["Os nomes de países estrangeiros.", "As onomatopeias.", "Os nomes científicos de animais e plantas.", "As palavras emprestadas de línguas estrangeiras modernas."], p), resp: certo,
        dicas: [R`<p>A frase da fonte sobre os empréstimos abre uma exceção entre parênteses.</p>`, R`<p>${N.kt_uso.pt}</p>`], sol: R`<p>${N.kt_uso.pt} Os outros quatro grupos estão na lista de usos da fonte.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const w = pg(Z.ex("emprest_sep"), p, 0), certo = le(w); return { enun: R`<p>${jp(w.k)} é uma palavra emprestada escrita <b>sem</b> o traço ${jp("ー")}. Como a fonte escreve a leitura?</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), ...Z.alts(certo, Z.erradasKata(w).concat([certo.replace(/ee/, "ē").replace(/ii/, "ī").replace(/ou/, "ō")]), p), resp: certo,
        dicas: [R`<p>No katakana, vogal longa tem sinal próprio. Aqui ele não aparece.</p>`, R`<p>Sem ${jp("ー")}, cada vogal é lida por si: nada de traço em cima.</p>`], sol: R`<p>${moraTxt(w)}: <b>${certo}</b> (${w.pt}). A fonte põe traço na leitura só onde a palavra tem ${jp("ー")}; aqui as vogais vizinhas ficam escritas uma a uma.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const x = pg(MAR.concat(COM), p, 44); return { enun: R`<p>As marcas e as letras pequenas do JG02 valem igual no katakana. Como se lê ${jp(x.k)}?</p>`, fig: cart(x.k, x.tipo === "marca" ? "letra com marca" : "som combinado"), ...Z.alts(x.r, JA.KANA.filter((y) => y.tipo === x.tipo && y !== x && (y.de === x.de || y.col === x.col)).map((y) => y.r).concat([Z.de(x.de).r]), p), resp: x.r,
        dicas: [R`<p>No hiragana é ${jp(x.h)}.</p>`, R`<p>A letra de baixo é ${jp(Z.de(x.de).k)}, <i>${Z.de(x.de).r}</i>.</p>`], sol: R`<p>${jp(x.k)} = ${jp(x.h)} = <b>${x.r}</b>.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = pg(comExt, p, 1), ing = Z.moras(w.k).map((m) => (Z.ext(m) ? Z.extIngenua(m) : null)); const l = Z.leitura(w.k), errIng = l.passos.map((s, i) => (ing[i] ? ing[i] : s.r)).join(""); return { enun: R`<p>Qual é a leitura de ${jp(w.k)}?</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), ...Z.alts(le(w), [errIng].concat(Z.erradasKata(w)), p), resp: le(w),
        dicas: [R`<p>Há uma vogal pequena na palavra: ela se junta à letra de antes.</p>`, R`<p>O corte: ${Z.moras(w.k).map((m) => jp(m)).join(" · ")}.</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b> (${w.pt}).</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const w = pg(semTraco, p, 1); return { enun: R`<p>Escreva, em letras latinas, a leitura de ${jp(w.k)}.</p>`, fig: Z.figMoras(w.k, D, { esconde: true }), txt: { v: [le(w)], rot: "leitura" }, resp: le(w),
        dicas: [R`<p>Mora por mora: ${Z.moras(w.k).map((m) => jp(m)).join(" · ")}.</p>`, R`<p>No hiragana seria ${jp(Z.paraHira(w.k))}.</p>`], sol: R`<p>${moraTxt(w)}: <b>${le(w)}</b> (${w.pt}).</p>` }; } })];

    const cw = ["アイスクリーム", "ファミリー", "バレエ", "バレーボール", "チェンジ"].map((k) => PK.find((w) => w.k === k)), tot = cw.reduce((s, w) => s + Z.moras(w.k).length, 0);
    const chefao = F.chefao({ titulo: "Cinco palavras que vieram de fora",
      enun: R`<p>Cinco palavras das fontes, sem a leitura:</p><p style="text-align:center">${cw.map((w) => jp(w.k, "1.6em")).join(" &nbsp;·&nbsp; ")}</p><p>(a) Corte cada uma em moras e some. (b) Escreva a leitura de cada uma. (c) Em quais aparece uma combinação que não existe no hiragana? (d) A terceira e a quarta começam com as mesmas duas letras. Por que só uma delas leva traço na leitura?</p>`,
      fig: Z.casas(cw.map((w) => w.k), D),
      dicas: [R`<p>Em (a): o ${jp("ー")} conta uma mora; letra grande + vogal pequena conta uma só. Em (b), leia como hiragana e aplique o traço.</p>`, R`<p>Em (d), procure o ${jp("ー")} nas duas palavras.</p>`],
      sol: R`<p><b>(a)</b> ${cw.map((w) => `${Z.moras(w.k).map((m) => jp(m)).join(" · ")} (${Z.moras(w.k).length})`).join("; ")}. Total: <b>${tot}</b>.</p>
        <p><b>(b)</b> ${cw.map((w) => `${jp(w.k)} <b>${le(w)}</b> (${w.pt})`).join("; ")}.</p>
        <p><b>(c)</b> ${cw.filter((w) => Z.moras(w.k).some((m) => Z.ext(m))).map((w) => `${jp(w.k)}: ${Z.moras(w.k).filter((m) => Z.ext(m)).map((m) => `${jp(m)} = ${Z.ext(m)}`).join(", ")}`).join("; ")}.</p>
        <p><b>(d)</b> ${jp("バレーボール")} tem o traço ${jp("ー")} depois de ${jp("レ")}: a vogal é longa, <i>barē…</i>. ${jp("バレエ")} tem uma segunda letra ${jp("エ")} no lugar do traço: as vogais são lidas uma a uma, <i>baree</i>. É a fonte que escreve as duas leituras assim.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "katakana", sub: "a mesma grade", ramos: [
      { nome: "pares", sub: "mesmo som", folhas: [{ rot: "a", forma: "あ ア" }, { rot: "ka", forma: "か カ" }, { rot: "n", forma: "ん ン" }] },
      { nome: "parecidas", sub: "cuidado", folhas: PAR.map((x) => ({ rot: x.r, forma: x.k })) },
      { nome: "usos", sub: "segundo a fonte", folhas: [{ rot: "de fora", forma: "アイスクリーム" }, { rot: "país", forma: "アメリカ" }, { rot: "som", forma: "ピンポン" }, { rot: "espécie", forma: "ヒト" }] },
      { nome: "vogal longa", sub: "o traço ー", folhas: [{ rot: "com ー", forma: "タクシー" }, { rot: "sem ー", forma: "バレエ" }] },
      { nome: "estendidas", sub: "vogal pequena", folhas: [{ rot: "ti", forma: "ティ" }, { rot: "fa", forma: "ファ" }, { rot: "che", forma: "チェ" }, { rot: "di", forma: "ディ" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · A segunda escrita</div>
        <div class="q">O japonês já tem o hiragana, que escreve todos os sons da língua. Para que serve, então, uma segunda tabela com exatamente os mesmos sons, só com outros desenhos?</div>
        <p>Serve para <b>marcar</b> um tipo de palavra. Num texto japonês, o que está em katakana salta aos olhos: quase sempre é uma palavra que veio de outra língua, um nome estrangeiro, um som imitado. Funciona um pouco como o nosso itálico. Para quem está aprendendo, a notícia é boa dos dois lados: não há som novo para aprender (a grade é a do <a href="${F.href("JG01", "japones")}">JG01</a>, e as marcas e letras pequenas são as do <a href="${F.href("JG02", "japones")}">JG02</a>), e muitas palavras em katakana você reconhece pelo som.</p></div>
        ${F.chute({ q: "アイスクリーム lê-se aisukurīmu. O que você acha que é?", ops: ["Uma palavra japonesa antiga, para um tipo de flor.", "Uma palavra que veio do inglês: ice cream, sorvete.", "Uma onomatopeia, o som de alguma coisa."], certa: 1, exp: "É o exemplo que a fonte dá de palavra emprestada: ice cream. Está em katakana justamente porque veio de outra língua; lida em voz alta, a palavra de origem aparece." })}`),

      F.secao("grade", "A mesma grade, outros desenhos", R`
        <p>Cada letra do hiragana tem uma parceira no katakana, na mesma casa da grade e com a mesma leitura. As casas vazias, as leituras que fogem (<i>shi, chi, tsu, fu</i>) e o ${jp("ン")} fora da grade são os mesmos.</p>${tabela}
        <div id="lab-grade"></div>
        ${F.demo("Regra 1: tudo o que vale no hiragana vale no katakana", R`<p><b>Regra.</b> Troque cada letra pela parceira e a palavra continua a mesma: mesma leitura, mesmas moras.</p>
          <p><b>As marcas.</b> ${jp("カ")} <i>ka</i> → ${jp("ガ")} <i>ga</i>; ${jp("ハ")} <i>ha</i> → ${jp("バ")} <i>ba</i> → ${jp("パ")} <i>pa</i>.</p>
          <p><b>Os sons combinados.</b> ${jp("キ")} + ${jp("ャ")} pequeno = ${jp("キャ")} <i>kya</i>; ${jp("シ")} + ${jp("ュ")} = ${jp("シュ")} <i>shu</i>.</p>
          <p><b>A consoante dobrada.</b> O ${jp("ッ")} pequeno dobra a consoante seguinte, como o ${jp("っ")} do hiragana.</p>
          <p><b>A única diferença</b> está na vogal longa, que tem sinal próprio (a Regra 2).</p>`)}
        ${F.formula(R`\text{katakana} \;=\; \text{a grade do hiragana} \;+\; \text{o traço ー} \;+\; \text{as vogais pequenas}`, "O que o katakana acrescenta")}
        <p>O melhor treino para fixar os pares é juntá-los. Seis letras por rodada:</p><div id="lab-pares"></div>`),

      F.secao("parecidas", "As quatro parecidas", R`
        ${nota("kata_parecidas")}
        <p>São elas: ${PAR.map((x) => `${jp(x.k, "1.6em")} <i>${x.r}</i>`).join(" &nbsp; ")}. No hiragana as mesmas quatro são ${PAR.map((x) => jp(x.h)).join(" ")}, e ninguém confunde.</p><div id="lab-parec"></div>
        ${F.caixa("pegadinha", R`<p>(1) <b>Trocar ${jp("シ")} por ${jp("ツ")} e ${jp("ソ")} por ${jp("ン")}</b>: a própria fonte chama a atenção para a semelhança. (2) <b>Ler o traço ${jp("ー")} como letra</b>: ele não tem som próprio, só alonga. (3) <b>Ler a vogal pequena como grande</b>: ${jp("ティ")} é <i>ti</i>, uma mora; ${jp("テイ")} é <i>tei</i>, duas.</p>`, "Três tropeços no katakana")}`),

      F.secao("usos", "Para que serve o katakana", R`
        <p>A fonte lista os usos, do mais comum aos mais específicos:</p>
        ${nota("kt_uso")}${nota("kt_nomes")}${nota("kt_onomat")}${nota("kt_cient")}${nota("kt_empresas")}${nota("kt_placas")}
        <p>Os exemplos que ela dá:</p>${tabPal(PK.filter((w) => w.de === "wp" && Z.USOS[w.g]))}
        <div id="lab-uso"></div>
        ${F.caixa("fisico", R`<p>Diante de uma palavra em katakana, a primeira pergunta não é "o que significa?", é "<b>de que língua veio?</b>". Leia em voz alta, devagar, e tente ouvir a palavra de origem por trás: os sons foram adaptados à grade. Só depois, se não reconhecer, vale pensar nos outros usos da lista.</p>`, "Pense como quem ouve")}`),

      F.secao("longa", "A vogal longa: o traço ー", R`
        ${nota("hep_emprest")}
        ${F.demo("Regra 2: no katakana, a vogal longa tem sinal próprio", R`<p><b>Regra.</b> O traço ${jp("ー")} ocupa uma mora e alonga a vogal da mora de antes. Na leitura em letras latinas, vira um traço em cima da vogal.</p>
          <p><b>As palavras das fontes com o traço:</b></p>${tabPal(longas.filter((w) => w.de === "wp").slice(0, 8))}
          <p><b>E sem o traço</b>, as vogais vizinhas são lidas uma a uma:</p>${tabPal(Z.ex("emprest_sep").map((e) => PK.find((w) => w.k === e.k)))}
          <p>É por isso que, no katakana, não existe a dúvida do JG02 sobre juntar ou não as vogais: quem escreve já decidiu, pondo o traço ou não.</p>`)}`),

      F.secao("estendidas", "Os sons que a grade não tem", R`
        <p>Palavras estrangeiras trazem sons que a grade não escreve: <i>ti</i>, <i>fa</i>, <i>che</i>, <i>di</i>. O katakana resolve com vogais pequenas:</p>${nota("kt_ext")}${nota("hep_ext")}
        ${F.demo("Regra 3: letra grande + vogal pequena = um som de fora", R`<p><b>Regra.</b> A letra grande dá a consoante; a vogal pequena (${jp("ァ ィ ゥ ェ ォ")}) dá a vogal. As duas formam uma mora só.</p>
          <p><b>As de uso geral.</b> A tabela da fonte tem ${JA.EXT.length} combinações; ela destaca ${EXG.length} como as de uso geral em empréstimos e nomes estrangeiros:</p>${tabExt}
          <p><b>Nas palavras:</b></p>${tabPal(comExt)}
          <p>A regra de leitura do site, com essa tabela, refaz a leitura de todas as ${PK.length} palavras em katakana deste tema (o gerador dos dados não grava se errar uma).</p>`)}
        ${F.formula(R`\underbrace{\text{letra grande}}_{\text{consoante}} \;+\; \underbrace{\text{vogal pequena}}_{\text{vogal}} \;=\; \text{uma mora} \qquad \text{ティ} = ti,\;\; \text{ファ} = fa`, "A receita das combinações estendidas")}
        <div id="lab-ext"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança é o de uma prova de leitura: uma palavra em katakana e pede-se a leitura, a contagem de moras ou a palavra estrangeira por trás; ou pares de letras parecidas para distinguir. Num enunciado japonês de física ou de matemática, os nomes de pessoas e de lugares estrangeiros aparecem em katakana (é um dos usos da lista da fonte): vale treinar até ler katakana tão depressa quanto hiragana.</p>`)}
        ${F.caixa("ponte", R`<p>A fonte chama as palavras emprestadas de <i>gairaigo</i>. Como um som estrangeiro é adaptado aos sons de outra língua é assunto da <b>fonologia</b>, a parte da linguística que estuda os sistemas de sons.</p>`)}`),

      F.secao("treino", "Treino: ler palavras em katakana", R`<p>As ${PK.length} palavras em katakana com leitura que as fontes trazem. Primeiro mora por mora, depois escolhendo a leitura, depois escrevendo.</p><div id="lab-moras"></div><div id="lab-quiz"></div><div id="lab-esc"></div>`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>O katakana tem <b>a mesma grade</b> do hiragana: cada letra tem uma parceira de mesmo som.</li>
        <li>Usos, segundo a fonte: palavras emprestadas, nomes estrangeiros, onomatopeias, termos científicos, nomes de empresas, placas.</li>
        <li>As quatro parecidas: ${PAR.map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(", ")}.</li>
        <li>Vogal longa: o traço ${jp("ー")}, que conta uma mora.</li>
        <li>Sons de fora: letra grande + vogal pequena (${EXG.slice(0, 6).map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(", ")}…).</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    const Z = SIM.ja, P = Z.palavrasKata();
    let e = document.getElementById("lab-grade"); e.outerHTML = F.lab("A grade do kana: linha e coluna", "lab-grade"); SIM.jaGrade(document.getElementById("lab-grade"), F, { esc: "k" });
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: hiragana e katakana", "lab-pares"); SIM.jaPares(document.getElementById("lab-pares"), F);
    e = document.getElementById("lab-parec"); e.outerHTML = F.lab("As quatro parecidas: シ ツ ソ ン", "lab-parec"); SIM.jaParecidas(document.getElementById("lab-parec"), F);
    e = document.getElementById("lab-uso"); e.outerHTML = F.lab("Por que esta palavra está em katakana?", "lab-uso"); SIM.jaUsoKata(document.getElementById("lab-uso"), F);
    e = document.getElementById("lab-ext"); e.outerHTML = F.lab("Combinações estendidas: os sons que vieram de fora", "lab-ext"); SIM.jaExtTabela(document.getElementById("lab-ext"), F);
    e = document.getElementById("lab-moras"); e.outerHTML = F.lab("Ler uma palavra, mora por mora", "lab-moras"); SIM.jaMorasLab(document.getElementById("lab-moras"), F, { lista: P });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a leitura?", "lab-quiz"); SIM.jaLeQuiz(document.getElementById("lab-quiz"), F, { lista: P, erradas: Z.erradasKata, ajuda: "Escolha a leitura. As erradas esquecem o traço, leem a letra pequena como grande ou trocam uma letra pela vizinha." });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a leitura em letras latinas", "lab-esc"); SIM.jaEscreveLeitura(document.getElementById("lab-esc"), F, { lista: P });
  },
});
