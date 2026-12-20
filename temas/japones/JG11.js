/* Japonês JG11 · Adjetivos: em -i e em -na.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese adjectives" (frases adj_*, tabelas de flexão de あつい e へん, tabela dos
   advérbios, exemplos; a própria página traz o aviso "Multiple issues", que o tema mostra) e "Japanese grammar" (tabela das conjugações
   comuns de 安い e 静か, frases adj_comp e adj_ii_gr). Linhas de adjetivo das tabelas do JG10 (良い, 無い e os negativos). Tudo em
   SIM.JA.ADJS (GERADO).
   Do site, ditos na tela: a tradução; a regra de flexão (a da fonte por escrito, com as terminações lidas nas tabelas; いい e かっこいい
   voltam a よ), medida contra as formas das fontes (65 de 65 no dia da escrita; o placar é calculado na hora); toda forma que as
   fontes não escrevem é marcada "montada pelo site".
   Fora: o comparativo (a fonte diz que não há flexão; só citado), os adjetivos em -taru (só o advérbio da tabela aparece), as formas
   antigas. Conferência à parte: tests/ja/JG11.js. */
F.registrar("japones/JG11", {
  retoma: ["JG10"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, AD = JA.ADJS, FP = AD.formaPt, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const A = Z.ajs(), AI = A.filter((a) => a.tipo === "i"), ANA = A.filter((a) => a.tipo === "na"), ATT = AD.attr, pl = Z.placarAj();
    const fh = (f) => `${jp(f.k)} (<i>${f.r}</i>)`, ft = (f) => `${f.k} (${f.r})`, ah = (a) => `${jp(a.k)} (<i>${a.r}</i>, "${a.pt}")`;
    const cs = (a, f) => Z.ajCasas(a)[f], de = (c) => (c.fonte ? "forma da fonte" : "montada pelo site");
    const errs = (a, f) => Z.ajErradas(a, f).map(ft);
    const AIs = AI.filter((a) => !a.k.endsWith("いい")), yasui = Z.aj("安い"), atsui = Z.aj("暑い"), hen = Z.aj("変"), shizuka = Z.aj("静か"), yoi = Z.aj("良い");
    const AIsemL = AIs.filter((a) => !/[āīūēō]/.test(a.r));
    const FS = ["pres", "past", "neg", "negpast", "pol", "polpast", "polneg", "polnegpast"];
    const tab = (a, b) => `<table class="tb"><tr><th>forma</th><th>${ah(a)}</th><th>${ah(b)}</th></tr>${Z.AJ_FORMAS.map((f) => { const x = cs(a, f), y = cs(b, f);
      return `<tr><td>${FP[f]}</td><td>${x ? `${fh(x)}${x.fonte ? "" : " <small>(site)</small>"}` : "—"}</td><td>${y ? `${fh(y)}${y.fonte ? "" : " <small>(site)</small>"}` : "—"}</td></tr>`; }).join("")}</table>`;
    const tabAdv = `<table class="tb"><tr><th>tipo (da fonte)</th><th>advérbio</th><th>sentido na fonte</th></tr>${AD.adv.map((x) => `<tr><td>${x.lin}</td><td>${fh(x)}</td><td lang="en">${x.en}</td></tr>`).join("")}</table>`;
    const frh = (f) => `<p>${jp(f.jp, 20)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site; na fonte: "${f.en}")</small></p>`;
    const fr = (jpTxt) => AD.frases.find((f) => f.jp === jpTxt);

    const exemplos = F.exemplo({ titulo: "Adjetivos em ação", casos: [
      { nome: "O passado e o negativo de um adjetivo em -i", gerar: (p) => { const a = pg(AIs, p, 3), b = Z.ajRaiz(a), pa = cs(a, "past"), ng = cs(a, "neg");
        return { enun: R`<p>${ah(a)} é um adjetivo em -i. Escreva o passado e o negativo simples.</p>`, fig: Z.casas([b.k, "い", "→", "かった", "くない"], D, { marca: [3, 4] }),
          passos: [R`<p>(i) A forma de dicionário termina em ${jp("い")}: ${jp(a.k)}. Tire o ${jp("い")}: ${jp(b.k)} (<i>${b.r}</i>).</p>`,
            R`<p>(ii) Passado: junte ${jp("かった")} (<i>katta</i>): <b>${fh(pa)}</b>, ${de(pa)}.</p>`,
            R`<p>(iii) Negativo: junte ${jp("くない")} (<i>ku nai</i>): <b>${fh(ng)}</b>, ${de(ng)}.</p>`,
            R`<p>(iv) O adjetivo flexiona sozinho, sem verbo nenhum: ${jp(a.k)} já é "é ${a.pt}".</p>`], resp: `${pa.k}; ${ng.k}` }; } },
      { nome: "As formas de um adjetivo em -na", gerar: (p) => { const a = pg(ANA, p, 1), x = cs(a, "pres"), y = cs(a, "neg"), z = cs(a, "atr");
        return { enun: R`<p>${ah(a)} é um adjetivo em -na. Como fica "é ${a.pt}", "não é ${a.pt}" e "${a.pt}" antes de um substantivo?</p>`, fig: Z.casas([a.k, "だ", "ではない", "な"], D, { marca: [1, 2, 3] }),
          passos: [R`<p>(i) O adjetivo em -na não flexiona: quem muda é a cópula, que vem logo depois.</p>`,
            R`<p>(ii) "É": <b>${fh(x)}</b> (${de(x)}).</p>`,
            R`<p>(iii) "Não é": <b>${fh(y)}</b> (${de(y)}). ${N.adj_ja.pt}</p>`,
            R`<p>(iv) Antes do substantivo: <b>${fh(z)}</b>, como em ${jp(a.k === "変" ? "変な人" : z.k + "…")}. É dessa forma que vem o nome "adjetivo em -na".</p>`], resp: `${x.k}; ${y.k}; ${z.k}` }; } },
      { nome: "O caso de いい", gerar: (p) => { const f = pg(["past", "neg"], p, 0), c = cs(yoi, f);
        return { enun: R`<p>Qual é a forma <b>${FP[f]}</b> de ${jp("いい")} (<i>ii</i>, "bom")?</p>`, fig: Z.casas(["いい", "→", "よ", f === "past" ? "かった" : "くない"], D, { marca: [2] }),
          passos: [R`<p>(i) ${N.adj_ii.pt}</p>`, R`<p>(ii) Então a raiz é a de ${jp("良い")} (<i>yoi</i>): ${jp("良")} (<i>yo</i>).</p>`,
            R`<p>(iii) Junte a terminação: <b>${fh(c)}</b>, que a tabela do JG10 escreve (${de(c)}).</p>`,
            R`<p>(iv) ${jp("いいかった")} (<i>iikatta</i>) não existe: ${N.adj_ii_gr.pt}</p>`], resp: c.k }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const a = pg(AIs, p, 2), c = cs(a, "past"); return { enun: R`<p>Qual é o passado simples de ${ah(a)}?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, "past"), p), resp: ft(c),
        dicas: [R`<p>${N.adj_i_flex.pt}</p>`, R`<p>Tire o ${jp("い")} e junte ${jp("かった")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). ${Z.ajRegra(a, "past").passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const a = pg(AIs, p, 5), c = cs(a, "neg"); return { enun: R`<p>Qual é o negativo simples de ${ah(a)}?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, "neg"), p), resp: ft(c),
        dicas: [R`<p>O adjetivo em -i não usa じゃ nem では: ele mesmo flexiona.</p>`, R`<p>Tire o ${jp("い")} e junte ${jp("くない")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). ${Z.ajRegra(a, "neg").passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const a = pg(ANA, p, 0), f = pg(["neg", "past"], p, 1), c = cs(a, f); return { enun: R`<p>Qual é a forma <b>${FP[f]}</b> de ${ah(a)}, um adjetivo em -na?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, f), p), resp: ft(c),
        dicas: [R`<p>${N.adj_na_cop.pt}</p>`, R`<p>A palavra fica como está; a cópula ${jp("だ")} é que muda.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). ${N.adj_na_flex.pt}</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const L = A.map((a) => ({ k: a.k, r: a.r, pt: a.pt, t: a.tipo })).concat(ATT.map((a) => ({ k: a.k, r: a.r, pt: a.pt, t: "attr" }))), x = pg(L, p, 7), c = Z.AJ_TIPO[x.t];
        return { enun: R`<p>Segundo as fontes, ${jp(x.k)} (<i>${x.r}</i>, "${x.pt}") é…</p>`, fig: Z.cartao(x.k, x.r, D), ...Z.alts(c, [Z.AJ_TIPO.i, Z.AJ_TIPO.na, Z.AJ_TIPO.attr, "um verbo do grupo 2", "um substantivo comum"], p), resp: c,
          dicas: [R`<p>Termina em ${jp("い")}? Desconfie dos que terminam em ${jp("な")}.</p>`, R`<p>${N.adj_attr.pt}</p>`], sol: R`<p><b>${c}.</b> ${x.t === "i" ? N.adj_i_fim.pt : x.t === "na" ? N.adj_na_cop.pt : N.adj_attr.pt}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const a = pg(AIs, p, 4), c = cs(a, "pol"); return { enun: R`<p>Qual é a forma polida (não passado) de ${ah(a)}?</p>`, fig: Z.cartao(a.k, a.r, D),
        ...Z.alts(ft(c), [`${a.k}だ (${a.r} da)`, `${Z.ajRaiz(a).k}くです (${Z.ajRaiz(a).r}ku desu)`, `${a.k}でした (${a.r} deshita)`, `${a.k}ます (${a.r}masu)`], p), resp: ft(c),
        dicas: [R`<p>${N.adj_desu.pt}</p>`, R`<p>A forma simples fica inteira; só se junta ${jp("です")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). ${N.adj_desu.pt}</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const c = "変な人 (hen na hito)"; return { enun: R`<p>Como se diz "uma pessoa estranha" com ${ah(hen)} e ${jp("人")} (<i>hito</i>, "pessoa")?</p>`, fig: Z.casas(["変", "？", "人"], D, { marca: [1] }),
        ...Z.alts(c, ["変の人 (hen no hito)", "変い人 (hen-i hito)", "変だ人 (hen da hito)", "変く人 (henku hito)"], p), resp: c,
        dicas: [R`<p>${N.adj_na_no.pt}</p>`, R`<p>Antes do substantivo, o adjetivo em -na leva ${jp("な")}.</p>`], sol: R`<p><b>${c}.</b> É a frase da fonte: ${frh(fr("変な人"))}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const a = pg([yasui, shizuka], p, 0), c = cs(a, "adv"); return { enun: R`<p>Qual é o advérbio de ${ah(a)}?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, "adv"), p), resp: ft(c),
        dicas: [R`<p>${N.adj_adv.pt}</p>`, R`<p>Adjetivo em -i: ${jp("く")}; em -na: ${jp("に")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). Tabela da fonte:</p>${tabAdv}` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const c = ft(cs(yoi, "past")); return { enun: R`<p>Qual é o passado de ${jp("いい")} (<i>ii</i>, "bom")?</p>`, fig: Z.cartao("いい", "ii", D),
        ...Z.alts(c, ["いいかった (iikatta)", "いかった (ikatta)", "いいだった (ii datta)", "よいかった (yoikatta)"], p), resp: c,
        dicas: [R`<p>いい vem de outra palavra.</p>`, R`<p>${N.adj_ii.pt}</p>`], sol: R`<p><b>${c}</b>, como a tabela do JG10 escreve. ${N.adj_ii_gr.pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const a = pg([atsui, yasui], p, 1), certas = a.f.polneg.map(ft), c = certas[p ? 0 : Math.floor(Math.random() * certas.length)];
        return { enun: R`<p>Qual destas é uma forma polida negativa (não passado) de ${ah(a)} que a fonte escreve?</p>`, fig: Z.cartao(a.k, a.r, D),
          ...Z.alts(c, [`${a.k.slice(0, -1)}いではありません (${a.r} de wa arimasen)`, `${a.k}じゃないです (${a.r} ja nai desu)`, `${a.k}ません (${a.r}masen)`, `${a.k.slice(0, -1)}くないでした (${a.r.slice(0, -1)}ku nai deshita)`], p), resp: c,
          dicas: [R`<p>A fonte escreve duas formas, uma com ${jp("です")} e outra com ${jp("ありません")}.</p>`, R`<p>As duas partem de ${jp(a.k.slice(0, -1) + "く")}.</p>`], sol: R`<p><b>${c}.</b> As duas da fonte: ${a.f.polneg.map(fh).join(" e ")}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const a = pg(AIs.filter((x) => x.k.length > 2), p, 2), f = pg(["past", "neg", "negpast"], p, 0), x = cs(a, f), c = `${a.k} (${a.r})`, b = Z.ajRaiz(a);
        return { enun: R`<p>Num texto aparece ${fh(x)}. Qual é a forma de dicionário?</p>`, fig: Z.cartao(x.k, x.r, D),
          ...Z.alts(c, [`${b.k}かる (${b.r}karu)`, `${b.k} (${b.r})`, `${b.k}く (${b.r}ku)`, `${b.k}な (${b.r} na)`], p), resp: c,
          dicas: [R`<p>Ache a terminação de adjetivo em -i (${jp("かった")}, ${jp("くない")}, ${jp("くなかった")}).</p>`, R`<p>Tire a terminação e devolva o ${jp("い")}.</p>`], sol: R`<p><b>${c}.</b> ${fh(x)} é a forma ${FP[f]} (${de(x)}); tirando a terminação sobra ${jp(b.k)}, e o dicionário traz ${jp(a.k)}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const a = pg([atsui, hen], p, 0), c = a.tipo === "i" ? "熱くなる / 暑くなる: く + なる" : "変になる: に + なる";
        return { enun: R`<p>Com ${jp("なる")} (<i>naru</i>, "ficar, tornar-se"), como se diz "ficar ${a.pt}" com ${ah(a)}?</p>`, fig: Z.casas([a.k, "？", "なる"], D, { marca: [1] }),
          ...Z.alts(c, [a.tipo === "i" ? "暑いになる: い + に + なる" : "変くなる: く + なる", a.tipo === "i" ? "暑いなる: sem nada no meio" : "変ななる: な + なる", "暑かったなる: passado + なる", "変だなる: だ + なる"], p), resp: c,
          dicas: [R`<p>Antes de um verbo vai o advérbio.</p>`, R`<p>Adjetivo em -i: ${jp("く")}; em -na: ${jp("に")}.</p>`], sol: R`<p><b>${c}.</b> As frases da fonte: ${frh(fr("熱くなる"))}${frh(fr("変になる"))}<small>A fonte escreve 熱くなる com 熱 (quente, de coisa), não com o 暑 (quente, do tempo) do banco: a regra é a mesma.</small></p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const a = pg([yasui, shizuka], p, 1), c = cs(a, "te"); return { enun: R`<p>Qual é a forma -te de ${ah(a)} (a que liga a outra palavra: "${a.pt} e …")?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, "te"), p), resp: ft(c),
        dicas: [R`<p>Olhe a tabela das conjugações comuns.</p>`, R`<p>Em -i: ${jp("くて")}; em -na: ${jp("で")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}).</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const a = pg(AIs, p, 6), c = cs(a, "ba"); return { enun: R`<p>Pela regra da tabela, qual é o condicional em -ba de ${ah(a)}?</p>`, fig: Z.cartao(a.k, a.r, D), ...Z.alts(ft(c), errs(a, "ba"), p), resp: ft(c),
        dicas: [R`<p>Na tabela: ${fh(yasui.f.ba[0])}.</p>`, R`<p>Tire o ${jp("い")} e junte ${jp("ければ")}.</p>`], sol: R`<p><b>${ft(c)}</b> (${de(c)}). ${Z.ajRegra(a, "ba").passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "não existe essa flexão: usa-se uma perífrase, com motto (\"mais\")";
        return { enun: R`<p>Como o adjetivo japonês faz o comparativo ("mais barato que")?</p>`, fig: Z.cartao("安い", "yasui", D),
          ...Z.alts(c, ["com a terminação -ku (安く)", "com a terminação -sa (安さ)", "com a cópula だ depois do adjetivo", "trocando o い por かった"], p), resp: c,
          dicas: [R`<p>Procure em "Japanese grammar" o que a fonte diz de comparativo.</p>`, R`<p>${N.adj_comp.pt.split(";")[0]}.</p>`], sol: R`<p><b>${c}.</b> ${N.adj_comp.pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = "大きい (ōkii)"; return { enun: R`<p>Qual destas palavras pode fechar uma frase sozinha, como predicado ("… é grande")?</p>`, fig: Z.casas(["大きい", "大きな", "小さな", "おかしな"], D),
        ...Z.alts(c, ATT.map((a) => `${a.k} (${a.r})`), p), resp: c,
        dicas: [R`<p>${N.adj_attr.pt}</p>`, R`<p>Só um deles é adjetivo em -i.</p>`], sol: R`<p><b>${c}.</b> ${N.adj_attr.pt} A frase da fonte com o atributivo: ${frh(fr("大きな事"))}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const a = pg(AIsemL, p, 1), c = cs(a, "neg"), v = Z.ajRegra(a, "neg").alts[0].r;
        return { enun: R`<p>Escreva, em letras latinas, o negativo simples de ${ah(a)}.</p>`, fig: Z.cartao(a.k, a.r, D), txt: { v: [v, v.replace(/\s/g, "")], rot: "leitura" }, resp: v,
          dicas: [R`<p>Tire o <i>i</i> final da leitura.</p>`, R`<p>Junte <i>ku nai</i>.</p>`], sol: R`<p><b>${v}</b>: ${fh(c)} (${de(c)}).</p>` }; } }),
    ];

    const ure = Z.aj("嬉しい"), kak = Z.aj("かっこいい"), cu = Z.ajCasas(ure), ck = Z.ajCasas(kak);
    const chefao = F.chefao({ titulo: "Duas famílias e um intruso",
      enun: R`<p>(a) Escreva as oito formas (simples e polido, afirmativo e negativo, não passado e passado) de ${ah(ure)}, que as fontes só dão na forma de dicionário. (b) Faça o mesmo com ${ah(shizuka)} e diga quais delas a fonte escreve. (c) Escreva o passado e o negativo de ${ah(kak)} e explique por que não é ${jp("かっこいかった")}. (d) Por que ${jp("大きな")} não pode fechar a frase, e ${jp("大きい")} pode? (e) A fonte diz que o adjetivo em -na não pode ser sujeito, e o substantivo pode. Que outra diferença ela aponta entre os dois?</p>`,
      fig: Z.casas(["嬉しい", "静か", "かっこいい", "大きな"], D, { leit: ["ureshii", "shizuka", "kakkoii", "ōkina"] }),
      dicas: [R`<p>(a): tire o ${jp("い")}; (b): a palavra fica e muda a cópula.</p>`, R`<p>(c) e (e): ${N.adj_kakko.pt}</p>`],
      sol: R`<p><b>(a)</b> ${FS.map((f) => `${FP[f]}: ${fh(cu[f])}`).join("; ")}. Todas montadas pelo site (a regra refaz as formas das fontes em ${pl.bate} de ${pl.total}).</p>
        <p><b>(b)</b> ${FS.map((f) => { const x = cs(shizuka, f); return `${FP[f]}: ${fh(x)}${x.fonte ? "" : " (site)"}`; }).join("; ")}.</p>
        <p><b>(c)</b> ${fh(ck.past)} e ${fh(ck.neg)}, montadas pelo site. ${N.adj_kakko.pt} ${N.adj_ii.pt}</p>
        <p><b>(d)</b> ${N.adj_attr.pt}</p>
        <p><b>(e)</b> ${N.adj_na_no.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "安い", sub: "yasui, barato", ramos: [
      { nome: "simples", sub: "afirm.", folhas: [{ rot: "agora", forma: "安い" }, { rot: "passado", forma: "安かった" }] },
      { nome: "simples", sub: "neg.", folhas: [{ rot: "agora", forma: "安くない" }, { rot: "passado", forma: "安くなかった" }] },
      { nome: "polido", sub: "afirm.", folhas: [{ rot: "agora", forma: "安いです" }, { rot: "-te", forma: "安くて" }] },
      { nome: "outras", sub: "da tabela", folhas: [{ rot: "adv.", forma: "安く" }, { rot: "-ba", forma: "安ければ" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Adjetivos</div>
        <div class="q">Em português, "barato" precisa do verbo: "é barato", "era barato". Em japonês, ${jp("安い")} (yasui) já quer dizer "é barato", e ${jp("安かった")} (yasukatta) quer dizer "era barato". Como um adjetivo pode ter passado?</div></div>
        <p>O japonês tem dois tipos principais de adjetivo. Os <b>em -i</b> flexionam sozinhos, como verbos. Os <b>em -na</b> ficam parados e quem muda é a cópula ${jp("だ")} (JG05). E há um punhado de palavras que só vão antes de substantivo.</p>
        ${F.chute({ q: "静か (shizuka, \"quieto\") é um adjetivo em -na. Qual é o passado?", ops: ["静かかった (shizukakatta)", "静かだった (shizuka datta)", "静かった (shizukatta)"], certa: 1, exp: "Adjetivo em -na não flexiona: quem vai para o passado é a cópula, だ → だった. 静かだった é o que a tabela da fonte escreve." })}`),

      F.secao("aviso", "Antes: o que a própria fonte avisa", R`
        <p>A página "Japanese adjectives" da Wikipedia, de onde vem parte deste tema, tem no topo um aviso dos próprios editores:</p>${nota("adj_aviso")}
        <p>Por isso o site cruza o que dá: as formas de ${jp("安い")} e ${jp("静か")} vêm de outra página ("Japanese grammar"), as de ${jp("良い")} e dos negativos vêm das tabelas do JG10, e a regra é medida contra tudo isso junto.</p>`),

      F.secao("tipo-i", "Adjetivos em -i: flexionam sozinhos", R`
        ${nota("adj_i_fim")}${nota("adj_i_pred")}${nota("adj_i_flex")}
        ${F.formula(R`\text{安}\underline{\text{い}} \to \text{安} + \text{かった} = \text{安かった}\ (yasukatta) \qquad \text{安}\underline{\text{い}} \to \text{安} + \text{くない} = \text{安くない}\ (yasuku\ nai)`, "Tira o い e junta a terminação")}
        <p>As terminações que o site usa são lidas nas duas tabelas da fonte (${jp("あつい")} e ${jp("安い")}): passado ${jp("かった")}, negativo ${jp("くない")}, passado negativo ${jp("くなかった")}, advérbio ${jp("く")}, forma -te ${jp("くて")}, condicional ${jp("ければ")} e ${jp("かったら")}, suposição ${jp("かろう")}, substantivo ${jp("さ")}.</p>
        ${nota("adj_desu")}
        <div id="lab-tabela"></div>
        ${F.demo("A regra dos adjetivos, medida nas formas das fontes", R`
          <p>(i) <b>Com um adjetivo primeiro.</b> ${jp("あつい")}: tira o ${jp("い")}, sobra ${jp("あつ")}; ${jp("あつ")} + ${jp("かった")} = ${fh(atsui.f.past[0])}, como a tabela escreve.</p>
          <p>(ii) <b>A regra do site.</b> Em -i: forma de dicionário (não passado e antes de substantivo), raiz + terminação (as outras), forma simples + ${jp("です")} (polido); se termina em ${jp("いい")}, a raiz volta a ${jp("よ")}. Em -na: palavra + a forma da cópula.</p>
          <p>(iii) <b>A medida.</b> As fontes escrevem ${pl.total} formas de ${A.length} adjetivos; a regra refaz ${pl.bate} (${pl.foge.length ? "fogem: " + pl.foge.join(", ") : "nenhuma foge"}).</p>
          <p>(iv) <b>O que isso não prova.</b> Só ${A.filter((a) => Object.keys(a.f).length > 2).length} adjetivos têm muitas formas na fonte; nos outros, a regra foi conferida em uma ou duas formas, ou em nenhuma. Toda forma que a fonte não escreve aparece como "montada pelo site".</p>`)}
        ${F.caixa("pegadinha", R`<p><b>${jp("いい")} engana.</b> ${N.adj_ii.pt} ${N.adj_kakko.pt}</p>`)}
        ${nota("adj_shii")}`),

      F.secao("tipo-na", "Adjetivos em -na: quem flexiona é a cópula", R`
        ${nota("adj_na_cop")}${nota("adj_na_flex")}${nota("adj_na_desu")}
        ${F.formula(R`\text{静か} + \text{だ} \to \text{静か} + \text{だった},\ \text{静か} + \text{ではない},\ \text{静か} + \text{な} + \text{substantivo}`, "O adjetivo fica; a cópula muda")}
        <p>As duas famílias lado a lado, com as formas das fontes e as do site marcadas:</p>${tab(yasui, shizuka)}
        ${nota("adj_ja")}
        <p>Na prática, o que separa um adjetivo em -na de um substantivo:</p>${nota("adj_na_no")}${nota("adj_na_sujeito")}
        ${frh(fr("変な人"))}${frh(fr("彼は変だ。"))}
        <div id="lab-tipo"></div>`),

      F.secao("outros", "Atributivos, advérbios e o que não existe", R`
        ${nota("adj_attr")}
        <p>Os que o site traz: ${ATT.map((a) => `${jp(a.k)} (<i>${a.r}</i>, "${a.pt}")`).join(", ")}. ${frh(fr("大きな事"))}</p>
        ${nota("adj_adv")}${tabAdv}
        <p>Com ${jp("なる")} ("ficar"), o advérbio diz em que a coisa se transforma: ${frh(fr("熱くなる"))}${frh(fr("変になる"))}</p>
        ${F.caixa("fisico", R`<p>Pense na flexão como uma <b>função com dois ramos</b>: o tipo do adjetivo decide qual ramo usar, e depois a conta é mecânica. O único jeito de errar é escolher o ramo errado (pôr ${jp("かった")} num adjetivo em -na, ou ${jp("だった")} num em -i). Por isso, ao aprender um adjetivo novo, aprenda o tipo junto.</p>`)}
        ${nota("adj_comp")}`),

      F.secao("treino", "Treino", R`<div id="lab-quiz"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: dado o adjetivo, escrever a forma pedida (aqui o tipo decide tudo); dada uma forma num texto, voltar ao dicionário; e as armadilhas de sempre: ${jp("いい")} → ${jp("よかった")}, adjetivo em -na com ${jp("な")} antes do substantivo e ${jp("だ")} no fim, e atributivo que nunca fecha a frase.</p>`)}
        ${F.caixa("ponte", R`<p>Que um adjetivo tenha tempo parece estranho em português, mas a fonte diz que o adjetivo em -i é predicado sozinho e flexiona para passado e negativo, como um verbo. Nas descrições de línguas, a fronteira entre "adjetivo" e "verbo" muda de uma língua para outra; o ${jp("ない")} do JG10 é um exemplo: a fonte o trata como adjetivo.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Em -i: tira o ${jp("い")} e junta ${jp("かった")}, ${jp("くない")}, ${jp("くなかった")}, ${jp("く")}, ${jp("くて")}, ${jp("ければ")}; polido = forma simples + ${jp("です")}.</li>
        <li>${jp("いい")} → ${jp("よかった")}, ${jp("よくない")} (volta a ${jp("良い")}); ${jp("かっこいい")} também.</li>
        <li>Em -na: a palavra fica, a cópula muda: ${jp("だ")}, ${jp("だった")}, ${jp("ではない")}, ${jp("です")}, ${jp("でした")}; ${jp("な")} antes de substantivo; ${jp("に")} como advérbio.</li>
        <li>Atributivos (${ATT.map((a) => jp(a.k)).join(", ")}): só antes de substantivo.</li>
        <li>Não há comparativo por flexão: usa-se <i>motto</i>, <i>ichiban</i>.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-tabela"); e.outerHTML = F.lab("Todas as formas de um adjetivo", "lab-tabela"); SIM.jaAjTabela(document.getElementById("lab-tabela"), F);
    e = document.getElementById("lab-tipo"); e.outerHTML = F.lab("Em -i, em -na ou atributivo?", "lab-tipo"); SIM.jaAjTipo(document.getElementById("lab-tipo"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a forma do adjetivo?", "lab-quiz"); SIM.jaAjQuiz(document.getElementById("lab-quiz"), F);
  },
});
