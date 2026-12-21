/* Japonês JG12 · A forma -te e os verbos auxiliares.
   Nada de memória. Fonte (Wikipedia em inglês): "Japanese conjugation (ren'yōkei base)", seção Gerund: frases te_*, tabela de
   conjugação do gerúndio (os mesmos 27 verbos da tabela do perfectivo do JG10, mais as linhas de adjetivo), tabela das frases de
   exemplo com a função de cada uma e tabela das frases dos verbos auxiliares (subsidiaries). Tudo em SIM.JA.TE (GERADO).
   Do site, ditos na tela: a tradução; a escolha de 18 frases de função e de 12 auxiliares (com 27 frases); o resumo do sentido de
   cada auxiliar; a regra "forma -te = passado com た → て (だ → で)", medida contra a tabela (forma da frente em 18 de 25 verbos
   regulares e uma forma da mesma linha nos outros 7; sem a exceção de 行く, 17) e, à parte, as duas tabelas da fonte comparadas sem
   regra nenhuma (27 de 27); nos adjetivos, "tira o い e junta くて" (9 de 9; 可愛い fica fora porque a fonte escreve a leitura
   "kawaiku/kawayukute").
   Fora: as formas dialetais das tabelas (só como "outras formas"), as contrações além de ちゃう/じゃう, a forma -te seguida de は e
   de も (só citadas), os auxiliares que o site não escolheu (a página diz quantos são). Conferência à parte: tests/ja/JG12.js. */
F.registrar("japones/JG12", {
  retoma: ["JG10"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, TE = JA.TE, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const GC = Z.VB_CURTO, L = Z.teTab(), fh = (f) => `${jp(f.k)} (<i>${f.r}</i>)`, ft = (f) => `${f.k} (${f.r})`, vh = (x) => `${jp(x.k)} (<i>${x.rs.join(" / ")}</i>)`;
    const xv = (k) => Z.teVerbo(k), pt = Z.placarTe(), pt0 = Z.placarTe({ semExc: true }), ptt = Z.placarTeTa(), pa = Z.placarTeAdj();
    const god = L.filter((x) => x.grupo === "godan" && Z.teBate(x) === "pri" && x.k !== "行く"), ich = L.filter((x) => x.grupo === "ichidan"), irr = L.filter(Z.paIrreg);
    const uta = L.filter((x) => Z.teBate(x) === "var"), sor = Z.teSorteaveis(), ADJ = TE.adj, SUBS = Z.teSubs(), SF = Z.teSubFrases(), FR = Z.teFrases(), FN = Z.teFuncoes();
    const sub = (k) => Z.teSub(k), frS = (s) => s.frases;
    const altT = (x, p) => Z.alts(ft(x.f), Z.teErradas(x).map(ft), p);
    const frh = (f) => R`<p>${Z.teFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small><br><small>Função, segundo a fonte: <b>${f.fnpt}</b>.</small></p>`;
    const tabT = `<table class="tb"><tr><th>dicionário</th><th>grupo</th><th>passado (JG10)</th><th>forma -te da fonte</th><th>outras formas</th><th>regra do site</th></tr>${L.map((x) => { const b = Z.teBate(x), g = Z.teRegra(x), y = Z.paTab("ta").find((z) => z.k === x.k);
      return `<tr><td>${vh(x)}<br><small>${x.pt}</small></td><td>${GC[x.grupo]}</td><td>${y ? fh(y.f) : "—"}</td><td>${fh(x.f)}</td><td><small>${x.var.length ? x.var.map((v) => `${jp(v.k)} <i>${v.r}</i>`).join("<br>") : "nenhuma"}</small></td><td>${b === null ? "irregular: da tabela" : b === "pri" ? "igual" : b === "var" ? `${jp(g.k)}: outra forma da linha` : `<b>${g.k}</b>`}</td></tr>`; }).join("")}</table>`;
    const tabA = `<table class="tb"><tr><th>adjetivo</th><th>forma -te da fonte</th><th>regra do site</th></tr>${ADJ.map((a) => { const g = Z.teAdjRegra(a); return `<tr><td>${jp(a.k)} <i>${a.r}</i></td><td>${fh(a.f)} <small lang="en">"${a.f.en}"</small></td><td>${g && g.k === a.f.k && g.r === a.f.r ? "igual" : `<b>${g ? g.k : "—"}</b>`}</td></tr>`; }).join("")}</table>`;
    const tabS = `<table class="tb"><tr><th>auxiliar</th><th>vem de</th><th>resumo do site</th><th>frases na fonte</th></tr>${SUBS.map((s) => `<tr><td>${jp(s.k)} <i>${s.r.split(" / ")[0]}</i></td><td>${jp(s.orig)} <i>${s.origR}</i>${s.origEn ? `<br><small lang="en">"${s.origEn}"</small>` : ""}</td><td>${s.pt}</td><td>${s.n}</td></tr>`).join("")}</table>`;
    const fr = (k) => FR.find((f) => f.jp === k) || SF.find((f) => f.jp === k);

    const exemplos = F.exemplo({ titulo: "Montando a forma -te", casos: [
      { nome: "Um verbo do grupo 1", gerar: (p) => { const x = pg(god, p, 6), g = Z.teRegra(x);
        return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 1. Monte a forma -te.</p>`, fig: Z.casas([g.ta.k, "→", g.k], D, { marca: [2] }),
          passos: [R`<p>(i) Faça o passado como no JG10: ${g.ta.passos.join("; ")}: ${jp(g.ta.k)} (<i>${g.ta.r}</i>).</p>`,
            R`<p>(ii) Troque o ${jp(g.ta.k.slice(-1))} final por ${jp(g.k.slice(-1))}: <b>${jp(g.k)}</b> (<i>${g.r}</i>).</p>`,
            R`<p>(iii) A tabela do gerúndio da fonte dá ${fh(x.f)}, "${x.f.en}". Bate.</p>`,
            R`<p>(iv) Quem sabe o passado sabe a forma -te: as duas tabelas da fonte coincidem, trocando た por て, em ${ptt.bate} de ${ptt.total} verbos.</p>`], resp: `${g.k} (${g.r})` }; } },
      { nome: "Um adjetivo", gerar: (p) => { const a = pg(ADJ.filter((y) => y.k !== "無い"), p, 2), g = Z.teAdjRegra(a);
        return { enun: R`<p>Qual é a forma -te de ${jp(a.k)} (<i>${a.r}</i>)?</p>`, fig: Z.casas([a.k.slice(0, -1), "い", "→", "くて"], D, { marca: [3] }),
          passos: [R`<p>(i) ${N.te_adj.pt}</p>`, R`<p>(ii) Tire o ${jp("い")} e junte ${jp("くて")}: <b>${jp(g.k)}</b> (<i>${g.r}</i>).</p>`,
            R`<p>(iii) A tabela da fonte dá ${fh(a.f)}, "${a.f.en}".</p>`, R`<p>(iv) É o mesmo caminho do JG11: o adjetivo em -i flexiona sozinho.</p>`], resp: g.k }; } },
      { nome: "Lendo uma frase com auxiliar", gerar: (p) => { const s = pg(SUBS.filter((y) => ["ている", "てみる", "てしまう"].includes(y.k)), p, 1), f = frS(s)[0];
        return { enun: R`<p>${Z.teFraseHtml(f, 22)}<br><i>${f.ro}</i>. O que o trecho marcado faz na frase?</p>`, fig: Z.cartao(s.k, s.r.split(" / ")[0], D),
          passos: [R`<p>(i) Ache a forma -te: o trecho marcado começa nela.</p>`, R`<p>(ii) Depois dela vem ${jp(s.k.slice(1))}, que sozinho é ${jp(s.orig)} (<i>${s.origR}</i>${s.origEn ? `, "${s.origEn}"` : ""}).</p>`,
            R`<p>(iii) Como auxiliar, a fonte dá a esta frase a função "${f.fnpt}".</p>`, R`<p>(iv) Tradução do site: ${f.pt}</p>`], resp: s.pt }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(god, p, 2); return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 1. Qual é a forma -te que a tabela da fonte escreve?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), ...altT(x, p), resp: ft(x.f),
        dicas: [R`<p>Faça o passado e troque o た.</p>`, R`<p>${Z.teRegra(x).ta.k} → て ou で?</p>`], sol: R`<p><b>${ft(x.f)}.</b> ${Z.teRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(ich, p, 1); return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 2. Qual é a forma -te?</p>`, fig: Z.casas([x.k.slice(0, -1), "る"], D, { marca: [1] }), ...altT(x, p), resp: ft(x.f),
        dicas: [R`<p>No grupo 2, nada de mudança de som.</p>`, R`<p>Tire o ${jp("る")} e junte ${jp("て")}.</p>`], sol: R`<p><b>${ft(x.f)}.</b> ${Z.teRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = xv("行く"); return { enun: R`<p>Qual é a forma -te de ${vh(x)}, "ir"?</p>`, fig: Z.cartao("行く", "iku", D),
        ...Z.alts(ft(x.f), ["行いて (iite)", "行きて (ikite)", "行んで (inde)", "行った (itta)"], p), resp: ft(x.f),
        dicas: [R`<p>${jp("行く")} é a exceção do JG10.</p>`, R`<p>O passado é ${jp("行った")}.</p>`], sol: R`<p><b>${ft(x.f)}.</b> Pela tabela das mudanças, ${jp("行き")} daria ${jp("行いて")}; a fonte escreve ${jp("行って")} na frente e traz ${x.var.map((v) => `${jp(v.k)} <i>${v.r}</i>`).join(", ")} só como outras formas.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(god, p, 7), y = Z.paTab("ta").find((z) => z.k === x.k), c = ft(x.f);
        return { enun: R`<p>O passado de ${jp(x.k)} é ${fh(y.f)}. Qual é a forma -te?</p>`, fig: Z.cartao(y.f.k, y.f.r, D), ...Z.alts(c, Z.teErradas(x).map(ft), p), resp: c,
          dicas: [R`<p>Não precisa voltar ao dicionário.</p>`, R`<p>た → て, だ → で.</p>`], sol: R`<p><b>${c}.</b> As duas tabelas da fonte coincidem assim em ${ptt.bate} de ${ptt.total} verbos.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const a = pg(ADJ.filter((y) => y.k !== "無い"), p, 4), c = ft(a.f), r = a.r.slice(0, -1), b = a.k.slice(0, -1);
        return { enun: R`<p>Qual é a forma -te de ${jp(a.k)} (<i>${a.r}</i>)?</p>`, fig: Z.cartao(a.k, a.r, D),
          ...Z.alts(c, [`${a.k}て (${a.r}te)`, `${b}かって (${r}katte)`, `${a.k}で (${a.r} de)`, `${b}くで (${r}kude)`], p), resp: c,
          dicas: [R`<p>${N.te_adj.pt}</p>`, R`<p>Tire o い.</p>`], sol: R`<p><b>${c}</b>, como a tabela da fonte escreve.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const s = pg(SUBS, p, 3), c = s.pt; return { enun: R`<p>Depois da forma -te, o auxiliar ${jp(s.k.slice(1))} (de ${jp(s.orig)}, <i>${s.origR}</i>) quer dizer…</p>`, fig: Z.cartao(s.k, s.r.split(" / ")[0], D),
        ...Z.alts(c, SUBS.filter((y) => y !== s).map((y) => y.pt), p), resp: c,
        dicas: [R`<p>Pense no sentido do verbo sozinho${s.origEn ? `: "${s.origEn}"` : ""}.</p>`, R`<p>Uma frase da fonte: ${Z.teFraseHtml(frS(s)[0], 18)} (${frS(s)[0].pt})</p>`], sol: R`<p><b>${c}</b> (resumo do site). Na fonte: "${frS(s)[0].fn}".</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const f = pg(FR, p, 5), c = f.fnpt; return { enun: R`<p>${Z.teFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt}</p><p>Que função a fonte dá à forma -te desta frase?</p>`, fig: Z.cartao(f.bjp[0], f.bro[0], D),
        ...Z.alts(c, FN.filter((n) => n !== c), p), resp: c, dicas: [R`<p>${N.te_vago.pt}</p>`, R`<p>Pergunte: a primeira parte é causa, sequência, modo…?</p>`], sol: R`<p><b>${c}.</b> Na fonte: "${f.fn}".</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const x = pg(irr, p, 0); return { enun: R`<p>Qual é a forma -te de ${vh(x)}?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D),
        ...Z.alts(ft(x.f), Z.teErradas(x).map(ft), p), resp: ft(x.f), dicas: [R`<p>Irregular: vem da tabela.</p>`, R`<p>O passado é ${jp(Z.paTab("ta").find((z) => z.k === x.k).f.k)}.</p>`], sol: R`<p><b>${ft(x.f)}</b>, da tabela da fonte.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const f = pg(SF, p, 4), c = `${f.sub} (${sub(f.sub).pt})`;
        return { enun: R`<p>${Z.teFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt}</p><p>Que auxiliar está no trecho marcado?</p>`, fig: Z.cartao(f.bjp[0], f.bro[0], D),
          ...Z.alts(c, SUBS.filter((s) => s.k !== f.sub).map((s) => `${s.k} (${s.pt})`), p), resp: c,
          dicas: [R`<p>Olhe o que vem depois do て ou do で.</p>`, R`<p>Nas contrações, ちゃう e じゃう escondem しまう.</p>`], sol: R`<p><b>${c}.</b> A fonte põe esta frase na linha de ${jp(f.sub)}: "${f.fn}".</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = "Tentar ler"; return { enun: R`<p>${jp("読んでみる")} (com ${jp("みる")} em hiragana) quer dizer…</p>`, fig: Z.casas(["読んで", "みる"], D, { marca: [1] }),
        ...Z.alts(c, ["Ler e ver (dois verbos)", "Ler para alguém", "Ter lido e o resultado continua", "Acabar lendo sem querer"], p), resp: c,
        dicas: [R`<p>${N.te_hira.pt}</p>`, R`<p>Hiragana: auxiliar; kanji 見る: verbo principal.</p>`], sol: R`<p><b>${c}.</b> ${jp("読んでみる")} ${N.te_miru.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = "てある: algo foi feito e o resultado continua"; return { enun: R`<p>A fonte traduz ${jp("窓が閉まっている")} e ${jp("窓が閉めてある")} pelo mesmo "The window is shut". Qual frase põe o foco em alguém ter fechado a janela?</p>`, fig: Z.casas(["閉まっている", "閉めてある"], D),
        ...Z.alts(c, ["ている: estar fazendo algo agora", "ている: fazer algo com regularidade", "as duas, sem diferença nenhuma", "nenhuma das duas fala do resultado"], p), resp: c,
        dicas: [R`<p>Compare as funções que a fonte dá às duas linhas.</p>`, R`<p>${frS(sub("てある"))[1].fn}</p>`], sol: R`<p><b>${c}.</b> Funções da fonte: ${jp("窓が閉まっている")}: "${fr("窓が閉まっている").fnpt}"; ${jp("窓が閉めてある")}: "${fr("窓が閉めてある").fnpt}".</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "読んでしまった (yonde shimatta)"; return { enun: R`<p>Na fonte, ${jp("もう読んじゃった？")} (<i>Mō yonjatta?</i>, "Você já leu tudo?") está na linha de qual forma completa?</p>`, fig: Z.cartao("読んじゃった", "yonjatta", D),
        ...Z.alts(c, ["読んでいた (yonde ita)", "読んでみた (yonde mita)", "読んであった (yonde atta)", "読んでくれた (yonde kureta)"], p), resp: c,
        dicas: [R`<p>じゃった ≈ でしまった.</p>`, R`<p>A função é "fazer algo por completo".</p>`], sol: R`<p><b>${c}.</b> A fonte põe a frase na linha de ${jp("てしまう")}, com a função "${fr("もう読んじゃった？").fnpt}".</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "-nakute (なくて)"; return { enun: R`<p>Para dizer "não (é) … e …" depois de um <b>adjetivo</b>, qual auxiliar negativo a fonte diz que se usa?</p>`, fig: Z.cartao("ないで / なくて", "nai de / nakute", D),
        ...Z.alts(c, ["-nai de (ないで)", "os dois, à vontade", "-nakatta (なかった)", "-masen (ません)"], p), resp: c,
        dicas: [R`<p>${N.te_naide.pt}</p>`, R`<p>Procure o que a fonte diz "depois de adjetivos".</p>`], sol: R`<p><b>${c}.</b> ${N.te_soadj.pt} Depois de verbos, ${N.te_naide.pt.split(";")[0]}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const f = fr("ちょっと待って(ください)"), c = "ください (kudasai): o pedido fica subentendido";
        return { enun: R`<p>${jp("ちょっと待って")} (<i>Chotto matte</i>, "Espere um pouco") termina na forma -te. O que ficou subentendido?</p>`, fig: Z.cartao("待って", "matte", D),
          ...Z.alts(c, ["いる (iru): é um presente contínuo", "しまう (shimau): é uma ação completa", "た (ta): é um passado", "ない (nai): é uma negação"], p), resp: c,
          dicas: [R`<p>${N.te_kudasai.pt.split(".")[0]}.</p>`, R`<p>A fonte escreve a frase com o resto entre parênteses.</p>`], sol: R`<p><b>${c}.</b> ${N.te_kudasai.pt}. A fonte escreve ${jp(f.jp)}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const x = pg(uta, p, 2), c = ft(x.f); return { enun: R`<p>Na tabela do gerúndio, qual forma de ${vh(x)} a fonte escreve na frente?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D),
        ...Z.alts(c, x.var.map(ft).concat(Z.teErradas(x).map(ft)), p), resp: c,
        dicas: [R`<p>É um dos ${uta.length} verbos em -う em que a tabela do passado também punha outra forma na frente (JG10).</p>`, R`<p>Olhe o passado dele: ${fh(Z.paTab("ta").find((z) => z.k === x.k).f)}.</p>`], sol: R`<p><b>${c}.</b> A regra do site dá ${jp(Z.teRegra(x).k)}, que a tabela traz como outra forma da mesma linha.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const x = pg(sor.filter((y) => !/[āīūēō\/]/.test(y.f.r)), p, 3), c = x.f.r;
        return { enun: R`<p>Escreva, em letras latinas, a forma -te de ${vh(x)}, "${x.pt}".</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), txt: { v: [c], rot: "leitura" }, resp: c,
          dicas: [R`<p>Faça o passado e troque.</p>`, R`<p>Passado: <i>${Z.teRegra(x).ta.r}</i>.</p>`], sol: R`<p><b>${c}</b>: ${fh(x.f)}.</p>` }; } }),
    ];

    const kak = xv("書く"), yom = xv("読む"), shi = xv("死ぬ"), mi = xv("見る"), ik = xv("行く"), su = xv("する"), ku = xv("来る");
    const chefao = F.chefao({ titulo: "Uma conversa de -te",
      enun: R`<p>(a) Escreva a forma -te de ${jp("書く")}, ${jp("読む")}, ${jp("死ぬ")}, ${jp("見る")}, ${jp("行く")}, ${jp("する")} e ${jp("来る")}, dizendo de onde vem cada uma. (b) Por que ${jp("読む")} e ${jp("死ぬ")} terminam do mesmo jeito? (c) ${jp("行ってきます")} (<i>Itte kimasu</i>) é o que se diz ao sair de casa: separe a forma -te e o auxiliar e diga o que cada um faz. (d) Em ${jp("本を貸してくれない？")}, quem faz o favor para quem? (e) Por que ${jp("読んでみる")} se escreve com ${jp("みる")} em hiragana?</p>`,
      fig: Z.casas(["書いて", "読んで", "死んで", "見て", "行って", "して", "来て"], D, { leit: ["kaite", "yonde", "shinde", "mite", "itte", "shite", "kite"] }),
      dicas: [R`<p>Em (a), o passado do JG10 com た → て; os irregulares, da tabela.</p>`, R`<p>Em (c) e (d), procure ${jp("てくる")} e ${jp("てくれる")} na tabela dos auxiliares.</p>`],
      sol: R`<p><b>(a)</b> ${[kak, yom, shi, mi].map((x) => `${fh(x.f)} (${Z.teRegra(x).passos.join("; ")})`).join("; ")}; ${fh(ik.f)} (exceção, como no passado); ${fh(su.f)} e ${fh(ku.f)} (irregulares, da tabela).</p>
        <p><b>(b)</b> み e に estão na mesma linha da tabela das mudanças de som (viram ん e o t fica sonoro): ${jp("読んだ")}/${jp("死んだ")} no passado, ${jp("読んで")}/${jp("死んで")} na forma -te.</p>
        <p><b>(c)</b> ${jp("行って")} é a forma -te de ${jp("行く")}; ${jp("きます")} é o polido de ${jp("来る")} como auxiliar. A fonte dá a função: "${fr("行ってきます").fnpt}". Tradução do site: ${fr("行ってきます").pt}</p>
        <p><b>(d)</b> ${jp("くれる")} é "dar (para mim ou nós)": quem empresta é o outro, e o favor é para quem fala. ${N.te_favor.pt}</p>
        <p><b>(e)</b> ${N.te_hira.pt} ${jp("読んでみる")} ${N.te_miru.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "書いて", sub: "forma -te de kaku", ramos: [
      { nome: "como se faz", sub: "passado → te", folhas: [{ rot: "passado", forma: "書いた" }, { rot: "-te", forma: "書いて" }] },
      { nome: "adjetivo", sub: "-kute", folhas: [{ rot: "dic.", forma: "多い" }, { rot: "-te", forma: "多くて" }] },
      { nome: "liga frases", sub: "A e B", folhas: [{ rot: "sequência", forma: "借りて読んだ" }, { rot: "causa", forma: "降って" }] },
      { nome: "auxiliares", sub: "depois do -te", folhas: [{ rot: "estar", forma: "ている" }, { rot: "tentar", forma: "てみる" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · A forma -te</div>
        <div class="q">Em ${jp("本を借りて読んだ")} (Hon o karite yonda), "peguei o livro emprestado e li", não aparece nenhuma palavra para "e". Quem liga as duas ações é o ${jp("て")} no fim de ${jp("借りて")}. Como uma terminação de verbo faz o papel de conjunção?</div></div>
        <p>A forma -te é a mais trabalhadora do verbo japonês: liga orações, pede coisas e, com um segundo verbo logo depois (os auxiliares), diz se a ação está acontecendo, se terminou, se foi uma tentativa ou um favor. E ela se monta quase de graça a partir do passado do ${F.href("JG10", "japones")}.</p>
        ${F.chute({ q: "O passado de 読む (yomu, \"ler\") é 読んだ (yonda). Qual é a forma -te?", ops: ["読んて (yonte)", "読んで (yonde)", "読みて (yomite)"], certa: 1, exp: "Troca-se o だ do passado por で: 読んで. É o que a tabela do gerúndio da fonte escreve." })}`),

      F.secao("forma", "Como se monta: o passado com て no lugar de た", R`
        ${nota("te_def")}${nota("te_regra")}
        ${F.formula(R`\text{書いた}\ (kaita) \to \text{書い}\underline{\text{て}}\ (kaite) \qquad \text{読んだ}\ (yonda) \to \text{読ん}\underline{\text{で}}\ (yonde)`, "Forma -te = passado com た trocado por て (だ por で)")}
        <p>A mudança de som é a mesma do passado (JG10), e a exceção também: ${fh(ik.f)}. Grupo 2: ${fh(mi.f)}. Irregulares: ${fh(su.f)}, ${fh(ku.f)}.</p>
        <div id="lab-regra"></div>
        ${F.demo("A regra, medida na tabela do gerúndio", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${jp("書く")}: passado ${jp("書いた")}; troca た por て: ${fh(kak.f)}, como a tabela escreve.</p>
          <p>(ii) <b>A regra do site.</b> Faça o passado pela regra do JG10 (forma continuativa, mudança de som, た ou だ; ${jp("行く")} → ${jp("行った")}) e troque o た final por て, o だ por で.</p>
          <p>(iii) <b>A medida.</b> Nos ${pt.total} verbos regulares da tabela, a regra dá a forma da frente em ${pt.pri} e uma forma da mesma linha nos outros ${pt.var} (${pt.varLista.map((k) => jp(k)).join("、")}), sem erro (${pt.nao.length}). Sem a exceção de ${jp("行く")}: ${pt0.pri}.</p>
          <p>(iv) <b>Sem regra nenhuma.</b> Comparando só as duas tabelas da fonte, a forma da frente do gerúndio é a forma da frente do perfectivo com た → て em ${ptt.bate} de ${ptt.total} verbos, inclusive os irregulares.</p>
          <p>(v) <b>Os adjetivos.</b> ${nota("te_adj")} "Tira o い e junta くて" refaz ${pa.bate} de ${pa.total} linhas de adjetivo da tabela. ${Object.entries(TE.adjFora).map(([k, m]) => `${jp(k)} ficou fora: ${m}.`).join(" ")}</p>`)}
        ${tabT}
        ${F.caixa("pegadinha", R`<p><b>Os mesmos ${uta.length} verbos do JG10.</b> Em ${uta.map((x) => jp(x.k)).join("、")}, a tabela põe na frente a forma em ${jp("うて")} (${fh(uta[0].f)}), e a regra dá a que vem como segunda (${jp(Z.teRegra(uta[0]).k)}). É o mesmo padrão da tabela do passado.</p>`)}
        <p>Os adjetivos:</p>${tabA}
        <p>E o negativo: a tabela dá ${jp(TE.naide.k)} (<i>${TE.naide.r}</i>, <span lang="en">"${TE.naide.en}"</span>).</p>${nota("te_naide")}${nota("te_soadj")}
        <div id="lab-quiz"></div>`),

      F.secao("funcoes", "Para que serve: ligar orações", R`
        <p>A fonte tem uma tabela de frases de exemplo, cada uma com a função da forma -te. Algumas, com a tradução do site:</p>
        ${["本を借りて読んだ", "雨が降って行けなかった", "アラスカの冬は長くて暗い", "歩いて三十分ぐらいかかる", "電車で来ないで車でやってきた"].map((k) => frh(fr(k))).join("")}
        ${nota("te_vago")}
        ${nota("te_kudasai")}${frh(fr("ちょっと待って(ください)"))}
        ${F.caixa("fisico", R`<p>Pense na forma -te como um <b>operador de ligação</b>: ela não diz <i>como</i> as duas partes se relacionam (sequência, causa, modo); quem diz é o sentido das partes. Por isso a mesma terminação aparece em ${FN.length} funções diferentes na tabela da fonte, e a própria fonte avisa que as fronteiras são vagas.</p>`)}
        <div id="lab-funcao"></div>`),

      F.secao("auxiliares", "Os verbos auxiliares", R`
        <p>Depois da forma -te pode vir um segundo verbo (ou adjetivo) que muda o sentido do primeiro. A tabela da fonte tem ${TE.nSubs} auxiliares e ${TE.nSubFr} frases; o site escolheu ${SUBS.length}:</p>${tabS}
        ${nota("te_hira")}${nota("te_miru", jp("読んでみる") + " ")}
        ${nota("te_cadeia")}${nota("te_favor")}
        <div id="lab-aux"></div>
        ${F.caixa("pegadinha", R`<p><b>${jp("ている")} não é só "estar fazendo".</b> ${frh(fr("猫が魚をくわえている"))}${frh(fr("窓が閉まっている"))}A mesma forma é ação em andamento numa frase e estado que ficou na outra. E ${jp("てある")} também dá "a janela está fechada": ${frh(fr("窓が閉めてある"))}</p>`)}
        ${nota("te_cha")}
        <div id="lab-auxquiz"></div>`),

      F.secao("treino", "Treino", R`<div id="lab-escreve"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: montar a forma -te (o passado resolve quase tudo, menos os irregulares e ${jp("行く")}); reconhecer a função numa frase (sequência, causa, modo); e ler os auxiliares, principalmente ${jp("ている")}, ${jp("てしまう")} e os de favor (${jp("てあげる")}, ${jp("てくれる")}, ${jp("てもらう")}), em que é preciso saber quem faz o favor para quem.</p>`)}
        ${F.caixa("ponte", R`<p>A fonte chama a forma -te de "gerúndio" (também "conjuntiva"). Em muitas línguas, uma forma do verbo faz o papel de conjunção ("tendo lido, …"); o russo do site tem os gerúndios citados no RG18. A fonte também mostra que o japonês encadeia auxiliares: ${N.te_cadeia.pt}</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Forma -te = passado com た → て, だ → で: ${fh(kak.f)}, ${fh(yom.f)}, ${fh(xv("勝つ").f)}, ${fh(xv("貸す").f)}, ${fh(mi.f)}.</li>
        <li>${jp("行く")} → ${jp("行って")}; ${jp("する")} → ${jp("して")}; ${jp("来る")} → ${jp("来て")}.</li>
        <li>Adjetivo em -i: ${jp("くて")}; negativo: ${jp("ないで")} depois de verbo, ${jp("なくて")} depois de adjetivo.</li>
        <li>Liga orações: sequência, causa, contraste, modo, condição…; no fim da frase, um pedido com ${jp("ください")} subentendido.</li>
        <li>Auxiliares: ${SUBS.map((s) => jp(s.k)).join(", ")}.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-regra"); e.outerHTML = F.lab("Do passado à forma -te, contra a tabela da fonte", "lab-regra"); SIM.jaTeRegra(document.getElementById("lab-regra"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a forma -te?", "lab-quiz"); SIM.jaTeQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-funcao"); e.outerHTML = F.lab("Que função tem a forma -te nesta frase?", "lab-funcao"); SIM.jaTeFuncao(document.getElementById("lab-funcao"), F);
    e = document.getElementById("lab-aux"); e.outerHTML = F.lab("Os verbos auxiliares depois da forma -te", "lab-aux"); SIM.jaTeAux(document.getElementById("lab-aux"), F);
    e = document.getElementById("lab-auxquiz"); e.outerHTML = F.lab("Que auxiliar está nesta frase?", "lab-auxquiz"); SIM.jaTeAuxQuiz(document.getElementById("lab-auxquiz"), F);
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-escreve"); SIM.jaVbEscreve(document.getElementById("lab-escreve"), F, { formas: ["te", "ta", "nai"] });
  },
});
